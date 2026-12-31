// Réseau des parties à plusieurs : liaisons directes entre navigateurs (WebRTC), reprises de Feu vert.
// Le serveur public de PeerJS sert seulement à se trouver. La page qui crée la partie fait le relais.
export const VERSION = 4;
const PREFIXE = 'hors-carte-' + VERSION + '-', ABC = 'ABCDEFGHJKLMNPQRSTUVWXYZ', SILENCE = 25000;
const local = /^(localhost|127\.)/.test(location.hostname), ps = local && new URLSearchParams(location.search).get('ps');
const opts = () => ps ? {host: 'localhost', port: +ps, path: '/', secure: false} : {};
const nouveau = () => Array.from(crypto.getRandomValues(new Uint32Array(4)), n => ABC[n % ABC.length]).join('');
let charge; const lib = () => window.Peer ? Promise.resolve(window.Peer) : charge ||= new Promise((ok, ko) => { const s = document.createElement('script'); s.src = 'lib/peerjs.min.js'; s.onload = () => ok(window.Peer); s.onerror = () => { charge = null; ko({type: 'network'}); }; document.head.append(s); });
const MOTIFS = {'peer-unavailable': 'Aucune partie avec ce code. Vérifie-le, et que la page de l’hôte est toujours ouverte.', network: 'Pas de réseau, ou serveur de rendez-vous injoignable.', 'server-error': 'Le serveur de rendez-vous ne répond pas. Réessaie dans un instant.', 'browser-incompatible': 'Ce navigateur ne permet pas le jeu en ligne.'};
export const pourquoi = e => e?.type === 'refus' ? e.m : MOTIFS[e?.type] || 'La connexion n’a pas abouti. Certains réseaux (entreprise, 4G) bloquent les liaisons directes : essayez sur le même wifi.';

export async function creer({arrive, part, recoit}) {
  const Peer = await lib(); let code, peer, n = 0;
  for (;;) {
    code = nouveau();
    try { peer = await new Promise((ok, ko) => { const p = new Peer(PREFIXE + code, opts()), t = setTimeout(() => { p.destroy(); ko({type: 'server-error'}); }, 12000); p.on('open', () => { clearTimeout(t); ok(p); }); p.on('error', e => { clearTimeout(t); p.destroy(); ko(e); }); }); break; }
    catch (e) { if (e.type !== 'unavailable-id' || ++n > 4) throw e; }
  }
  const liens = new Set(), H = {code, fermer() { H.fini = true; clearInterval(iv); liens.forEach(L => L.envoyer({t: 'ferme'})); setTimeout(() => peer.destroy(), 400); }};
  peer.on('error', () => {}); peer.on('disconnected', () => { if (!H.fini) setTimeout(() => !H.fini && !peer.destroyed && peer.reconnect(), 1500); });
  peer.on('connection', conn => {
    const L = {vu: Date.now(), envoyer: o => { try { if (conn.open) conn.send(o); } catch {} }}; let entre = false;
    const adieu = () => { if (liens.delete(L)) part(L); }; L.couper = () => { adieu(); setTimeout(() => conn.close(), 600); };
    conn.on('data', m => {
      if (!m || typeof m !== 'object') return; L.vu = Date.now();
      if (!entre) { if (m.t !== 'salut') return; const non = m.v !== VERSION ? 'Rechargez la page des deux côtés : vous n’avez pas la même version.' : arrive(L, m); if (non) { L.envoyer({t: 'non', m: non}); setTimeout(() => conn.close(), 800); return; } entre = true; liens.add(L); recoit(L, {t: 'la'}); return; }
      if (m.t !== 'p' && liens.has(L)) recoit(L, m);
    });
    conn.on('close', adieu); conn.on('error', adieu);
  });
  const iv = setInterval(() => { for (const L of [...liens]) { L.envoyer({t: 'p'}); if (Date.now() - L.vu > SILENCE) L.couper(); } }, 2000);
  return H;
}

export async function rejoindre(code, {nom, cle, recoit, perdu}) {
  const Peer = await lib();
  return new Promise((ok, ko) => {
    const peer = new Peer(opts()); let pret = false, mort = false, iv, vu = Date.now(), conn;
    const C = {code, envoyer: o => { try { if (conn?.open) conn.send(o); } catch {} }, fermer: () => { mort = true; clearInterval(iv); peer.destroy(); }};
    const rate = e => { if (pret || mort) return; clearTimeout(to); C.fermer(); ko(e); }, to = setTimeout(() => rate({type: 'lent'}), 20000), perte = m => { if (!mort) { C.fermer(); perdu(m); } };
    peer.on('error', rate); peer.on('open', () => {
      if (conn) return; conn = peer.connect(PREFIXE + code, {reliable: true, serialization: 'json'}); conn.on('open', () => C.envoyer({t: 'salut', v: VERSION, nom, cle}));
      conn.on('data', m => {
        if (!m || typeof m !== 'object') return; vu = Date.now(); if (m.t === 'non') return rate({type: 'refus', m: String(m.m).slice(0, 160)}); if (m.t === 'ferme') return perte('L’hôte a fermé la partie.');
        if (!pret) { pret = true; clearTimeout(to); ok(C); iv = setInterval(() => { C.envoyer({t: 'p'}); if (Date.now() - vu > SILENCE) perte(); }, 2000); } if (m.t !== 'p') setTimeout(() => recoit(m));
      });
      conn.on('close', () => pret ? perte() : rate({type: 'lent'}));
    });
  });
}
