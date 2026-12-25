// Réseau : un PC héberge (il calcule tout), les autres envoient leurs commandes et reçoivent l'état.
// Connexion directe entre machines (WebRTC) ; un serveur public de rendez-vous, PeerJS, sert seulement à se trouver.
export const VERSION = 1, SITE = 'https://hadrienbasch.com/fuite-en-avant/', PREFIX = 'fuite-en-avant-' + VERSION + '-';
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

export async function host({ onJoin, onLeave, onMsg, onFast, onState }) {
  const Peer = await lib(); let code, peer, tries = 0;
  for (;;) { code = newCode(); try { peer = await new Promise((ok, ko) => { const p = new Peer(PREFIX + code, opts()), t = setTimeout(() => { p.destroy(); ko({ type: 'server-error' }); }, 12000); p.on('open', () => { clearTimeout(t); ok(p); }); p.on('error', e => { clearTimeout(t); p.destroy(); ko(e); }); }); break; } catch (e) { if (e.type != 'unavailable-id' || ++tries > 4) throw e; } }
  const H = { code, peer, players: new Set(), closed: false };
  peer.on('error', () => { }); peer.on('disconnected', () => { if (!H.closed) { onState?.('Reconnexion au serveur de rendez-vous…'); setTimeout(() => !H.closed && !peer.destroyed && peer.reconnect(), 1500); } }); peer.on('open', () => onState?.(''));
  peer.on('connection', conn => {
    const P = { conn, seen: performance.now(), id: -1, dc: null, send: o => { try { conn.open && conn.send(o); } catch { } } }; let hi = false;
    const vite = b => { P.seen = performance.now(); if (hi && b instanceof ArrayBuffer) onFast(P, b); }; conn.on('open', () => { P.dc = fast(conn, vite); });
    conn.on('data', m => { if (!m || typeof m != 'object') return; P.seen = performance.now();
      if (!hi) { if (m.t != 'hello') return; if (m.v !== VERSION) return P.send({ t: 'non', m: 'Recharge la page : vous n\'avez pas la même version.' }); hi = true; P.name = cleanName(m.name) || 'Invité'; P.tok = String(m.tok || '').slice(0, 40); const r = onJoin(P); if (r) { P.send({ t: 'non', m: r }); hi = false; return setTimeout(() => conn.close(), 800); } H.players.add(P); return; }
      if (m.t == 'r' && Array.isArray(m.d) && m.d.length < 40) vite(new Uint8Array(m.d).buffer); else onMsg(P, m); });
    const bye = () => { if (H.players.delete(P)) onLeave(P); }; conn.on('close', bye); conn.on('error', bye); P.bye = bye;
  });
  // téléphone éteint, wifi coupé : la place redevient un bot
  const iv = setInterval(() => { for (const P of H.players) P.send({ t: 'p' }); for (const P of [...H.players]) if (performance.now() - P.seen > 14000) { P.conn.close(); P.bye(); } }, 2000);
  H.all = o => H.players.forEach(P => P.send(o)); H.fast = buf => H.players.forEach(P => { if (P.dc?.readyState == 'open') { if (P.dc.bufferedAmount < 60000) try { P.dc.send(buf); } catch { } } else if (P.alt = !P.alt) P.send({ t: 'r', d: [...new Uint8Array(buf)] }); });
  H.close = () => { H.closed = true; clearInterval(iv); H.all({ t: 'fini' }); setTimeout(() => peer.destroy(), 300); };
  return H;
}
export async function join(code, { name, onMsg, onFast, onLost }) {
  const Peer = await lib(); let tok; try { tok = sessionStorage.getItem('fuite-tok') || Math.random().toString(36).slice(2) + Date.now().toString(36); sessionStorage.setItem('fuite-tok', tok); } catch { tok = Math.random().toString(36).slice(2); }
  return new Promise((ok, ko) => {
    const peer = new Peer(opts()); let done = false, dead = false; const C = { peer, send: () => { }, close: () => { dead = true; clearInterval(iv); peer.destroy(); } }, fail = e => { if (done || dead) return; dead = true; clearTimeout(to); peer.destroy(); ko(e); }, to = setTimeout(() => fail({ type: 'lent' }), 40000); let iv, seen = performance.now();
    peer.on('error', fail); peer.on('open', () => {
      const conn = peer.connect(PREFIX + code, { reliable: true, serialization: 'json' }); C.send = o => { try { conn.open && conn.send(o); } catch { } };
      C.fast = b => { if (C.dc?.readyState == 'open') { try { C.dc.send(b); } catch { } } else if (C.alt = !C.alt) C.send({ t: 'r', d: [...new Uint8Array(b)] }); };
      conn.on('open', () => { C.dc = fast(conn, onFast && (b => { seen = performance.now(); onFast(b); })); C.send({ t: 'hello', v: VERSION, name, tok }); });
      conn.on('data', m => { seen = performance.now(); if (!m || typeof m != 'object') return; if (m.t == 'non') { return fail({ type: 'refus', m: m.m }); } if (m.t == 'r' && Array.isArray(m.d)) return onFast?.(new Uint8Array(m.d).buffer); if (!done) { done = true; clearTimeout(to); ok(C); iv = setInterval(() => { C.send({ t: 'p' }); if (performance.now() - seen > 14000) lost(); }, 1500); } onMsg(m); });
      conn.on('close', () => done ? lost() : fail({ type: 'lent' }));
    });
    const lost = () => { if (dead) return; C.close(); onLost(); };
  });
}

