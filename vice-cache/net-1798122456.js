// Réseau : un PC héberge (il calcule tout), les autres envoient leurs commandes et reçoivent l'état.
// Connexion directe entre machines (WebRTC) ; un serveur public de rendez-vous, PeerJS, sert seulement à se trouver.
export const VERSION = 4, SITE = 'https://hadrienbasch.com/vice-cache/', PREFIX = 'vice-cache-' + VERSION + '-';
const ABC = 'ABCDEFGHJKLMNPQRSTUVWXYZ', local = /^(localhost|127\.)/.test(location.hostname), ps = local && new URLSearchParams(location.search).get('ps');
export const newCode = () => Array.from(crypto.getRandomValues(new Uint32Array(4)), n => ABC[n % ABC.length]).join('');
export const cleanCode = s => String(s || '').toUpperCase().replace(/[^A-Z]/g, '').slice(0, 4);
export const cleanName = s => String(s || '').normalize('NFC').replace(/[^\p{L}\p{N} '-]/gu, '').trim().slice(0, 12);
export const link = code => (local ? location.origin + location.pathname.replace(/[^/]*$/, '') : SITE) + '#' + code;
async function lib() { if (!window.Peer) await import('./lib/peerjs.min.js'); return window.Peer; }
const opts = () => ps ? { host: ps.split(':')[0], port: +ps.split(':')[1], path: '/', secure: false } : {};
const ERR = { 'peer-unavailable': 'Aucune partie avec ce code. Vérifie-le, ou demande à l\'hôte si sa page est toujours ouverte.', 'network': 'Pas de réseau, ou serveur de rendez-vous injoignable.', 'server-error': 'Le serveur de rendez-vous ne répond pas. Réessaie dans un instant.', 'browser-incompatible': 'Ce navigateur ne permet pas le jeu en ligne.' };
export const why = e => ERR[e?.type] || 'La connexion n\'a pas abouti. Certains réseaux (entreprise, 4G) bloquent les liaisons directes : essayez sur le même wifi.';
// canal rapide : on préfère perdre une image que d'attendre
const fast = (conn, on) => { try { const d = conn.peerConnection.createDataChannel('vite', { negotiated: true, id: 200, ordered: false, maxRetransmits: 0 }); d.binaryType = 'arraybuffer'; if (on) d.onmessage = e => on(e.data); return d; } catch { return null; } };

export async function host({ onJoin, onLeave, onMsg, onState }) {
  const Peer = await lib(); let code, peer, tries = 0;
  for (;;) { code = newCode(); try { peer = await new Promise((ok, ko) => { const p = new Peer(PREFIX + code, opts()), t = setTimeout(() => { p.destroy(); ko({ type: 'server-error' }); }, 12000); p.on('open', () => { clearTimeout(t); ok(p); }); p.on('error', e => { clearTimeout(t); p.destroy(); ko(e); }); }); break; } catch (e) { if (e.type != 'unavailable-id' || ++tries > 4) throw e; } }
  const H = { code, players: new Set(), closed: false };
  peer.on('error', () => { }); peer.on('disconnected', () => { if (!H.closed) { onState?.('Reconnexion au serveur de rendez-vous…'); setTimeout(() => !H.closed && !peer.destroyed && peer.reconnect(), 1500); } }); peer.on('open', () => onState?.(''));
  peer.on('connection', conn => {
    const P = { conn, x: 0, z: 0, fh: 0, sh: 0, e: {}, seen: performance.now(), last: {}, id: -1, dc: null, send: o => { try { conn.open && conn.send(o); } catch { } } }; let hi = false;
    conn.on('open', () => { P.dc = fast(conn); });
    conn.on('data', m => { if (!m || typeof m != 'object') return; P.seen = performance.now();
      if (!hi) { if (m.t != 'hello') return; if (m.v !== VERSION) return P.send({ t: 'non', m: 'Recharge la page : vous n\'avez pas la même version.' }); hi = true; P.name = cleanName(m.name) || 'Invité'; P.kind = m.kind == 'pad' ? 'pad' : 'pc'; P.tok = String(m.tok || '').slice(0, 40); const r = onJoin(P); if (r) { P.send({ t: 'non', m: r }); hi = false; return setTimeout(() => conn.close(), 800); } H.players.add(P); return; }
      if (m.t == 'i') { P.x = Math.max(-1, Math.min(1, +m.x || 0)); P.z = Math.max(-1, Math.min(1, +m.z || 0)); P.fh = m.h & 1; P.sh = m.h >> 1 & 1; for (const k of 'abcf') if (typeof m.e == 'string' && m.e.includes(k)) P.e[k] = 1; } else onMsg(P, m); });
    const bye = () => { if (H.players.delete(P)) onLeave(P); }; conn.on('close', bye); conn.on('error', bye); P.bye = bye;
  });
  // téléphone éteint, wifi coupé : la place redevient un bot
  const iv = setInterval(() => { for (const P of H.players) P.send({ t: 'p' }); for (const P of [...H.players]) if (performance.now() - P.seen > 14000) { P.conn.close(); P.bye(); } }, 2000);
  H.all = o => H.players.forEach(P => P.send(o)); H.fast = (buf, f) => H.players.forEach(P => { if (P.kind == 'pc' && P.dc?.readyState == 'open' && P.dc.bufferedAmount < 60000 && (!f || f(P))) try { P.dc.send(buf); } catch { } });
  H.close = () => { H.closed = true; clearInterval(iv); H.all({ t: 'fini' }); setTimeout(() => peer.destroy(), 300); };
  return H;
}
export async function join(code, { name, kind, onMsg, onFast, onLost }) {
  const Peer = await lib(); let tok; try { tok = sessionStorage.getItem('vice-tok') || Math.random().toString(36).slice(2) + Date.now().toString(36); sessionStorage.setItem('vice-tok', tok); } catch { tok = Math.random().toString(36).slice(2); }
  return new Promise((ok, ko) => {
    const peer = new Peer(opts()); let done = false, dead = false; const C = { send: () => { }, close: () => { dead = true; clearInterval(iv); peer.destroy(); } }, fail = e => { if (done || dead) return; dead = true; clearTimeout(to); peer.destroy(); ko(e); }, to = setTimeout(() => fail({ type: 'lent' }), 40000); let iv, seen = performance.now();
    peer.on('error', fail); peer.on('open', () => {
      const conn = peer.connect(PREFIX + code, { reliable: true, serialization: 'json' }); C.send = o => { try { conn.open && conn.send(o); } catch { } };
      conn.on('open', () => { C.dc = fast(conn, onFast && (b => { seen = performance.now(); onFast(b); })); C.send({ t: 'hello', v: VERSION, name, kind, tok }); });
      conn.on('data', m => { seen = performance.now(); if (!m || typeof m != 'object') return; if (m.t == 'non') { return fail({ type: 'refus', m: m.m }); } if (!done) { done = true; clearTimeout(to); ok(C); iv = setInterval(() => { C.send({ t: 'p' }); if (performance.now() - seen > 14000) lost(); }, 1500); } onMsg(m); });
      conn.on('close', () => done ? lost() : fail({ type: 'lent' }));
    });
    const lost = () => { if (dead) return; C.close(); onLost(); };
  });
}

// ---------- état compact, envoyé 20 à 30 fois par seconde
const ST = ['walk', 'ride', 'push', 'fall', 'chase'], q16 = v => Math.max(-32767, Math.min(32767, Math.round(v * 32767))), i8 = v => Math.max(-127, Math.min(127, Math.round(v)));
const buf = new ArrayBuffer(8192), D = new DataView(buf); let seq = 0;
export function pack(G, focus, T) {
  let o = 0; const f = v => { D.setFloat32(o, v); o += 4; }, u = v => { D.setUint8(o, v); o++; }, i = v => { D.setInt8(o, i8(v)); o++; }, q = r => { for (let k = 0; k < 4; k++) { D.setInt16(o, q16(r[k])); o += 2; } }, now = performance.now();
  u(1); D.setUint32(o, ++seq); o += 4; f((T ?? now / 1000) % 65536); f(G.t); f(G.phase == 'build' ? G.left : G.dist); f(G.v || 0); f(G.steer || 0); f(G.air || 0); f((G.bees || 0) - G.t); f(G.bestv || 0);
  for (const c of G.chars) { for (const v of c.p) f(v); f(c.a); u(ST.indexOf(c.st)); i((c.v || 0) * 12); i((c.lean || 0) * 100); u(Math.max(0, c.push || 0) * 25); u((c.duck ? 1 : 0) | (c.q ? 2 : 0)); if (c.q) q(c.q); }
  const L = [], n = G.pieces.length; for (const p of G.pieces) { const s = p.ns ??= { p: [1e9, 0, 0], q: [0, 0, 0, 1], t: 0 }; if (Math.abs(p.p[0] - s.p[0]) + Math.abs(p.p[1] - s.p[1]) + Math.abs(p.p[2] - s.p[2]) > .002 || Math.abs(p.q[0] - s.q[0]) + Math.abs(p.q[1] - s.q[1]) + Math.abs(p.q[2] - s.q[2]) + Math.abs(p.q[3] - s.q[3]) > .002) { s.p = [...p.p]; s.q = [...p.q]; s.t = now; } if (now - s.t < 500 || (p.id + seq) % n < 3) L.push(p); }
  u(Math.min(255, L.length)); for (const p of L.slice(0, 255)) { u(p.id); for (const v of p.p) f(v); q(p.q); f(p.spin || 0); }
  const S = []; G.sheep.forEach(e => { if (!e.off && (!e.o || e.mv) && Math.abs(e.p[2] - focus[2]) < 90) S.push(e); }); u(Math.min(60, S.length)); for (const e of S.slice(0, 60)) { u(e.k); for (const v of e.p) f(v); q(e.q); }
  return buf.slice(0, o);
}
export function unpack(b) {
  const D = new DataView(b); let o = 0; const f = () => { o += 4; return D.getFloat32(o - 4); }, u = () => D.getUint8(o++), i = () => D.getInt8(o++), q = () => { const r = []; for (let k = 0; k < 4; k++) { r.push(D.getInt16(o) / 32767); o += 2; } return r; }, v3 = () => [f(), f(), f()];
  if (u() != 1) return null; const seq = D.getUint32(o); o += 4; const s = { seq, T: f(), t: f(), d: f(), v: f(), steer: f(), air: f(), bees: f(), x: f(), chars: [], pieces: [], sheep: [] };
  for (let k = 0; k < 6; k++) { const c = { p: v3(), a: f(), st: ST[u()], v: i() / 12, lean: i() / 100, push: u() / 25 }, g = u(); c.duck = !!(g & 1); c.q = g & 2 ? q() : null; s.chars.push(c); }
  for (let n = u(); n--;) s.pieces.push({ id: u(), p: v3(), q: q(), spin: f() }); for (let n = u(); n--;) s.sheep.push({ k: u(), p: v3(), q: q() }); return s;
}
// ---------- état lent : envoyé seulement quand il change
const r2 = v => Math.round(v * 100) / 100;
export const slow = (G, NAMES) => ({
  m: { phase: G.phase, mode: G.mode, round: G.round, best: G.best, run: G.run, lost: G.lost || 0, n0: G.n0 || 0, pil: G.pil ?? -1, rot: Math.max(0, Math.ceil(G.rotT || 0)), got: [...(G.got || [])], cas: [...(G.cas || [])], prime: G.prime || 0, total: G.total || 0, brake: G.brake ? 1 : 0, posts: (G.posts || []).map(o => o.id), anc: G.anc?.id ?? 0, main: G.phase == 'build' ? [] : G.main?.l.map(o => o.id) || [], names: [...NAMES], hum: G.chars.map(c => c.bot ? 0 : 1) },
  p: G.pieces.map(o => [o.id, o.k, (o.on ? 1 : 0) | (o.gone ? 2 : 0) | (o.lit && o.fuel > 0 || o.act ? 4 : 0) | (o.out ? 8 : 0) | (o.fuel > 0 ? 16 : 0) | (o.fuse != null && o.fuse < 1.1 ? 32 : 0) | (o.sky ? 64 : 0), o.held ?? -1, Math.max(0, Math.ceil((o.fuel ?? 1) * 10))]),
  g: G.glue.map(g => [g.a.id, g.b.id, Math.ceil(g.hp * 10), r2(g.pt[0]), r2(g.pt[1]), r2(g.pt[2])]),
  c: G.chars.map(c => [c.seat ? c.seat.sit : -1, c.mit ? 1 : 0, c.work ? 1 : 0, c.fixing ? c.fixing.b.id : -1, c.post ? c.post.id : -1])
});
export const mine = c => ({ t: 'moi', near: c.near?.id ?? -1, fix: c.fix?.id ?? -1, fl: c.fixl ? 1 : 0, ori: c.ori, lvl: c.lvl, gh: c.ghost && c.hold ? [c.ghost.p.map(r2), c.ghost.q.map(v => Math.round(v * 1e3) / 1e3)] : null });
