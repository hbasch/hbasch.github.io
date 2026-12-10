import * as THREE from 'three';
import { Peer } from 'peerjs';
import * as A from './audio.js';
import * as R from './rendu.js';
import * as P3 from './papier.js';
import { plan, departs, surAllee, lieu, RAYON, hasard } from './plan.js';

const $ = (s) => document.querySelector(s), $$ = (s) => [...document.querySelectorAll(s)], q = new URLSearchParams(location.search);
const COUL = ['#e4472f', '#2e6fd0', '#f0b429', '#2c9a68', '#9450b8', '#ee7fa8'];
const VUES = { brouillard: 13, puree: 6, noir: 6 }, PRES = 3.2, MAX = 6;
const mem = { lire(k, d) { try { return localStorage.getItem('tesou_' + k) ?? d; } catch { return d; } }, ecrire(k, v) { try { localStorage.setItem('tesou_' + k, v); } catch { /* stockage indisponible */ } } };
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);
const mmss = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
const tactile = matchMedia('(pointer: coarse)').matches;
// Papier découpé sur téléphone, 3D complète sur ordinateur ; modifiable dans les réglages.
const decor = q.get('decor') || mem.lire('decor', tactile ? 'papier' : 'blender'), V = decor === 'papier' ? P3 : R;
document.body.classList.toggle('tactile', tactile); document.body.dataset.decor = decor;

// ---------- État ----------
let peer, hote = false, code = '', monId = '', versHote = null;
const invites = new Map();
let salon = [], opts = { vue: 'brouillard', merle: false, aide: true }, partie = null, pings = {}, enJeu = null;
const moi = { x: 0, z: 0, cap: 0, tang: 0, course: false, bouge: false };
let dernierCri = -9e9, dernierMot = 0, sens = +mem.lire('sens', 1);

// ---------- Réseau : étoile autour de l'hôte, voix en direct entre joueurs ----------
const PREF = 'tesou-v2-';
function creerPeer(id) { const s = q.get('serveur'), o = s ? { host: s.split(':')[0], port: +s.split(':')[1], path: '/', secure: false } : {}; return id ? new Peer(id, o) : new Peer(o); }
const ouvrir = (p) => new Promise((ok, ko) => { p.once('open', ok); p.once('error', ko); });
function versTous(m) { for (const c of invites.values()) if (c.open) c.send(m); }
function diffuser(m) { versTous(m); recevoir(m); }
function demander(m) { if (hote) traiter(monId, m); else if (versHote?.open) versHote.send(m); }

async function heberger() {
  for (let e = 0; e < 4; e++) {
    code = Array.from({ length: 4 }, () => 'ABCDEFGHJKLMNPRSTUVWXYZ'[Math.floor(Math.random() * 23)]).join(''); peer = creerPeer(PREF + code);
    try { monId = await ouvrir(peer); break; } catch (err) { peer.destroy(); if (err.type !== 'unavailable-id' || e === 3) throw err; }
  }
  hote = true; brancherPeer();
  peer.on('connection', (c) => {
    const fin = () => { if (!invites.delete(c.peer)) return; const j = salon.find((x) => x.id === c.peer); salon = salon.filter((x) => x.id !== c.peer); delete pings[c.peer]; if (partie) { const p = partie.joueurs.find((x) => x.id === c.peer); if (p) diffuser({ t: 'parti', id: c.peer }); } else if (j) diffuser({ t: 'avis', x: `${j.nom} est parti` }); envoyerSalon(); };
    c.vu = performance.now(); c.fin = fin; c.on('data', (m) => { c.vu = performance.now(); traiter(c.peer, m); }); c.on('close', fin); c.on('error', fin);
    c.on('open', () => { if (salon.length >= MAX) { c.send({ t: 'plein' }); setTimeout(() => c.close(), 300); } else invites.set(c.peer, c); });
  });
  ajouter(monId, pseudo()); envoyerSalon();
}
async function rejoindre(c) {
  code = c.toUpperCase(); peer = creerPeer(); monId = await ouvrir(peer); hote = false; brancherPeer();
  await new Promise((ok, ko) => {
    versHote = peer.connect(PREF + code, { reliable: true }); const delai = setTimeout(() => ko(new Error('delai')), 12000);
    versHote.on('open', () => { clearTimeout(delai); versHote.send({ t: 'salut', nom: pseudo() }); ok(); });
    versHote.on('data', recevoir); versHote.on('close', () => { if (versHote) { quitter(); dire("L'hôte est parti, la partie s'arrête."); } });
    peer.on('error', (e) => { clearTimeout(delai); ko(e); });
  });
}
function brancherPeer() {
  peer.on('call', (appel) => { appel.answer(); appel.on('stream', (f) => voixRecue(appel.peer, f)); appel.on('close', () => voixFinie(appel.peer)); });
  peer.on('disconnected', () => { if (!peer.destroyed) setTimeout(() => { try { peer.reconnect(); } catch { /* déjà reconnecté */ } }, 1500); });
  peer.on('error', (e) => console.warn('réseau', e.type));
}
const libre = (cle, l) => Array.from({ length: 6 }, (_, i) => i).find((i) => !l.some((j) => j[cle] === i));
function ajouter(id, nom) { if (salon.some((j) => j.id === id)) return; salon.push({ id, nom: String(nom).slice(0, 14) || 'Anonyme', c: libre('c', salon), i: libre('i', salon), pret: false, micro: false, tel: false }); }
function envoyerSalon() { diffuser({ t: 'salon', salon, opts, enJeu: partie ? { s: (performance.now() - partie.debut) / 1000, n: partie.joueurs.length } : null }); }

// ---------- L'hôte arbitre ----------
function traiter(id, m) {
  const s = salon.find((x) => x.id === id);
  if (m.t === 'salut') { ajouter(id, m.nom); diffuser({ t: 'avis', x: `${salon.at(-1).nom} est arrivé` }); envoyerSalon(); }
  if (m.t === 'pong') { pings[id] = Math.max(1, Math.round(performance.now() - m.n)); return; }
  if (m.t === 'instr' && s) { const pris = salon.find((x) => x.i === m.i); if (pris && pris !== s) pris.i = s.i; s.i = m.i; envoyerSalon(); }
  if (m.t === 'etatJ' && s) { for (const k of ['pret', 'micro', 'tel']) if (k in m) s[k] = !!m[k]; envoyerSalon(); }
  if (!partie) return; const j = partie.joueurs.find((x) => x.id === id); if (!j) return;
  if (m.t === 'p' && id !== monId) Object.assign(j, { tx: +m.x, tz: +m.z, tcap: +m.c, bouge: m.b });
  if (m.t === 'mot') diffuser({ t: 'mot', id, k: m.k | 0, l: m.l });
  if (m.t === 'cri') {
    diffuser({ t: 'cri', id }); const now = performance.now();
    // un seul personnage répond, le plus proche, pour ne pas noyer l'oreille
    const b = partie.joueurs.filter((x) => x.bot && !x.suit && now - (x.rep || -9e9) > 3000).sort((a, c) => Math.hypot(a.x - j.x, a.z - j.z) - Math.hypot(c.x - j.x, c.z - j.z))[0];
    if (b) { b.rep = now; setTimeout(() => partie && !b.suit && diffuser({ t: 'cri', id: b.id }), 1100 + Math.random() * 900); }
    if (opts.merle && Math.random() < 0.4) { const a = Math.random() * 6.28, d = 14 + Math.random() * 14; setTimeout(() => partie && diffuser({ t: 'merle', i: j.i, x: j.x + Math.cos(a) * d, z: j.z + Math.sin(a) * d }), 2200 + Math.random() * 2500); }
  }
}
function lancer() {
  const joueurs = salon.map((j) => ({ ...j })); if (joueurs.length === 1) ['Gisèle', 'Momo', 'Pépito'].forEach((nom, k) => joueurs.push({ id: 'bot' + k, nom, c: libre('c', joueurs), i: libre('i', joueurs), bot: true }));
  salon.forEach((j) => { j.pret = false; }); diffuser({ t: 'go', graine: +q.get('graine') || Math.floor(Math.random() * 1e9), joueurs, opts });
}
let tic = 0;
function arbitre() {
  if (!partie) return;
  if (!hote) { demander({ t: 'p', x: +moi.x.toFixed(2), z: +moi.z.toFixed(2), c: +moi.cap.toFixed(2), b: moi.bouge ? (moi.course ? 2 : 1) : 0 }); return; }
  const P = partie, js = P.joueurs.filter((j) => !j.parti), s = (performance.now() - P.debut) / 1000;
  versTous({ t: 'etat', e: js.map((j) => [P.joueurs.indexOf(j), +j.x.toFixed(2), +j.z.toFixed(2), +j.cap.toFixed(2), j.bouge | 0]) });
  if (++tic % 5 === 0) js.forEach((j) => P.traces[P.joueurs.indexOf(j)].push([+s.toFixed(1), +j.x.toFixed(1), +j.z.toFixed(1)]));
  for (const b of js) if (b.bot && !b.suit) { const ami = js.find((j) => (!j.bot || j.suit) && Math.hypot(j.x - b.x, j.z - b.z) < PRES); if (ami) b.suit = ami.id; else if (performance.now() > (b.pro ||= performance.now() + 9000 + P.joueurs.indexOf(b) * 9000)) { b.pro = performance.now() + 27000 + Math.random() * 9000; b.rep = performance.now(); diffuser({ t: 'cri', id: b.id }); } }
  for (let a = 0; a < js.length; a++) for (let b = a + 1; b < js.length; b++) {
    const A1 = js[a], B1 = js[b], d = Math.hypot(A1.x - B1.x, A1.z - B1.z), k = A1.id + '|' + B1.id;
    if (d < PRES && !P.contacts.has(k)) { P.contacts.add(k); for (const j of [A1, B1]) j.trouveA ??= s; diffuser({ t: 'contact', a: A1.id, b: B1.id }); }
    if (!P.contacts.has(k)) { const r = (P.rates[k] ||= { d: 1e9 }); if (d < r.d && d < 9) { r.d = d; r.s = s; } else if (d > r.d + 8 && r.s !== undefined) { P.rateListe.push({ a: A1.nom, b: B1.nom, d: +r.d.toFixed(1), s: r.s }); P.rates[k] = { d: 1e9 }; } }
  }
  if (js.length > 1 && s > 2 && groupes(js).length === 1) { const m = { t: 'gagne', s, traces: P.traces, rates: P.rateListe.sort((x, y) => x.d - y.d).slice(0, 3), cris: P.joueurs.map((j) => j.cris || 0), trouve: P.joueurs.map((j) => j.trouveA ?? s) }; diffuser(m); envoyerSalon(); }
}
// Qui est avec qui : deux joueurs proches sont dans le même groupe
function groupes(js) { const r = [], vu = new Set(); for (const d of js) { if (vu.has(d)) continue; const g = [d], f = [d]; vu.add(d); while (f.length) { const c = f.pop(); for (const o of js) if (!vu.has(o) && Math.hypot(o.x - c.x, o.z - c.z) < PRES) { vu.add(o); g.push(o); f.push(o); } } r.push(g); } return r; }
setInterval(arbitre, 80);
setInterval(() => { // signes de vie et temps de réponse
  if (!hote) { if (versHote?.open) versHote.send({ t: 'vie' }); return; }
  for (const c of [...invites.values()]) if (performance.now() - c.vu > 9000) { c.close(); c.fin(); }
  if (invites.size) { versTous({ t: 'ping', n: performance.now() }); diffuser({ t: 'pings', p: pings }); }
}, 2000);
addEventListener('pagehide', () => peer?.destroy());

// ---------- Messages reçus par tout le monde ----------
const MOTS = [(l) => l, () => 'Je ne bouge plus, viens !', () => "J'arrive vers toi", () => 'Continue de m\'appeler'];
function ouSuisJe() { const l = lieu(partie.p, moi.x, moi.z); return l ? l.cle : surAllee(partie.p, moi.x, moi.z) ? '*allee' : '*herbe'; }
const phraseLieu = (k) => k === '*allee' ? 'Je suis sur une allée' : k === '*herbe' ? "Je suis dans l'herbe" : `Je suis près ${partie.p.reperes.find((r) => r.cle === k)?.le ?? 'de quelque chose'}`;
function recevoir(m) {
  if (m.t === 'ping') { versHote?.send({ t: 'pong', n: m.n }); return; }
  if (m.t === 'pings') { pings = m.p; majPings(); return; }
  if (m.t === 'plein') { versHote = null; quitter(); dire('Ce salon est complet (6 joueurs).'); return; }
  if (m.t === 'avis') { if (partie) journal(esc(m.x)); else if (salon.length > 1 || hote) dire(m.x); }
  if (m.t === 'salon') { salon = m.salon; opts = m.opts; enJeu = m.enJeu; if (!partie && !$('#fin.actif')) ecran('salon'); dessinerSalon(); appelerTous(); }
  if (m.t === 'go') demarrer(m);
  if (!partie) return; const j = partie.joueurs.find((x) => x.id === m.id);
  if (m.t === 'etat') for (const [i, x, z, c, b] of m.e) { const o = partie.joueurs[i]; if (o && o.id !== monId) Object.assign(o, { tx: x, tz: z, tcap: c, bouge: b }); }
  if (m.t === 'cri' && j) { j.cris = (j.cris || 0) + 1; crier(j); }
  if (m.t === 'mot' && j) { const t = m.k === 0 ? phraseLieu(m.l) : MOTS[m.k]?.(); if (t) { journal(`${pastille(j)}<b>${esc(j.nom)}</b> ${esc(t)}`); j.mot = t; j.motA = performance.now(); majAmis(); } }
  if (m.t === 'merle') { const s = new A.Source(m.x, 4, m.z, { ref: 5, pente: 0.8 }); A.effacer(); s.jouer(A.INSTRUMENTS[m.i].cle, { vitesse: 1.16 }); setTimeout(() => s.couper(), 4000); }
  if (m.t === 'contact') { const a = partie.joueurs.find((x) => x.id === m.a), b = partie.joueurs.find((x) => x.id === m.b), c = a.id === monId ? b : b.id === monId ? a : null; for (const o of [a, b]) if (o.corps) o.corps.userData.salut = 2.2; if (c) { c.trouve = true; A.direct('retrouve', 0.4); annoncer(`${c.nom}, te voilà !`, partie.joueurs.length > 2 ? 'Restez ensemble et cherchez les autres' : ''); } journal(`${pastille(a)}${pastille(b)}<b>${esc(a.nom)}</b> et <b>${esc(b.nom)}</b> se sont trouvés`); majAmis(); }
  if (m.t === 'parti' && j) { j.parti = true; journal(`<b>${esc(j.nom)}</b> a quitté la partie`); if (j.corps) R.scene.remove(j.corps); j.src?.couper(); majAmis(); }
  if (m.t === 'gagne') finir(m);
}

// ---------- Voix de proximité ----------
let monFlux = null, monNiveau = null, muet = false; const appels = new Map(), voix = new Map();
async function micro() {
  if (monFlux) { monFlux.getTracks().forEach((t) => t.stop()); monFlux = monNiveau = null; appels.forEach((a) => a.close()); appels.clear(); }
  else try { sessionAudio('play-and-record'); monFlux = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true } }); muet = false; monNiveau = A.niveau(A.contexte().createMediaStreamSource(monFlux)); appelerTous(); } catch { dire("Le navigateur refuse l'accès au micro. Le jeu marche sans."); }
  demander({ t: 'etatJ', micro: !!monFlux }); majMicro();
}
function basculerMuet() { if (!monFlux) return micro(); muet = !muet; monFlux.getAudioTracks().forEach((t) => { t.enabled = !muet; }); demander({ t: 'etatJ', micro: !muet }); majMicro(); }
function majMicro() { for (const b of $$('.micro')) { b.setAttribute('aria-pressed', !!monFlux && !muet); b.querySelector('span').textContent = !monFlux ? (b.id === 'microJeu' ? 'Activer le micro' : 'Activer mon micro') : muet ? 'Micro coupé' : 'Micro ouvert'; } }
function appelerTous() { for (const [id, a] of appels) if (!salon.some((j) => j.id === id)) { a.close(); appels.delete(id); } if (monFlux && peer) for (const j of salon) if (j.id !== monId && !appels.has(j.id)) { const a = peer.call(j.id, monFlux); if (a) appels.set(j.id, a); } }
function voixRecue(id, flux) {
  voixFinie(id); const el = new Audio(); el.srcObject = flux; el.muted = true; el.play().catch(() => {}); // Chrome l'exige pour faire passer le flux dans Web Audio
  const s = new A.Source(moi.x, 1.6, moi.z, { ref: 2, pente: 1.9, gain: 1.5, rev: 0.5 }), n = A.contexte().createMediaStreamSource(flux); n.connect(s.entree); voix.set(id, { s, n, el, niv: A.niveau(n) });
}
function voixFinie(id) { const v = voix.get(id); if (v) { v.n.disconnect(); v.s.couper(); v.el.srcObject = null; voix.delete(id); } }
function sessionAudio(t) { try { if (navigator.audioSession) navigator.audioSession.type = t; } catch { /* iPhone ancien */ } } // permet le son même en mode silencieux

// ---------- Scène d'accueil et de salon ----------
let vitrine = null, figurants = new Map(), pretScene = false;
function planVitrine() {
  const D = (type, x, z, r, rot, teinte = 0.1) => ({ type, x, z, r, rot, teinte }), reperes = [{ cle: 'enseigne', x: 0, z: -3.4, r: 1.2, rot: 0 }, { cle: 'manege', x: -13, z: -13, r: 5.2, rot: 0.5 }, { cle: 'roue', x: 12.5, z: -17, r: 2.9, rot: -0.35 }, { cle: 'fontaine', x: 1, z: 22, r: 2.6, rot: 0 }];
  const decors = [D('lampe', -6.6, -1.2, 0.25, 2.8), D('lampe', 6.6, -1.2, 0.25, 0.3), D('tente', -10.5, -4, 2.75, 0.9, 0.5), D('stand', 10, -3.6, 1.9, -0.6, 0.5), D('arbre', -16, -2, 0.5, 1, 0.1), D('arbre', 16.5, -7, 0.5, 2, 0.1), D('arbre', 5.8, -9.5, 0.5, 2, 0.9), D('arbre', -6, -10, 0.5, 2, 0.45), D('caisses', 5.2, -2.9, 0.95, 0.5), D('ballot', -5.2, -3, 1, 0.4), D('fleurs', -3.4, -2.6, 0.01, 0), D('fleurs', 3.6, -2.4, 0.01, 2), D('lampe', 2.5, -13, 0.25, 0)];
  return { reperes, decors, centre: reperes[0], etang: { x: 0, z: 99, r: 1 }, obstacles: [] };
}
function monterVitrine() {
  if (vitrine || partie || !pretScene) return; vitrine = V.construire(planVitrine(), { cloture: false }); R.scene.add(vitrine.monde); R.U.uVue.value = 27; document.body.classList.remove('noir'); majFigurants(); cadrer();
}
function demonterVitrine() { if (!vitrine) return; R.scene.remove(vitrine.monde); vitrine.liberer(); vitrine = null; figurants.forEach((f) => R.scene.remove(f)); figurants.clear(); R.cam.clearViewOffset(); }
function majFigurants() {
  if (!vitrine) return; const l = $('#salon.actif') ? salon : [];
  for (const [id, f] of figurants) if (!l.some((j) => j.id === id && j.c === f.c)) { R.scene.remove(f); figurants.delete(id); }
  l.forEach((j, k) => { let f = figurants.get(j.id); if (!f) { f = V.bonhomme(COUL[j.c], j.nom, j.i); f.c = j.c; f.userData.salut = 1.6; f.userData.etiq.scale.multiplyScalar(0.8); f.userData.etiq.position.y = 2.72; figurants.set(j.id, f); R.scene.add(f); } if (f.i !== undefined && f.i !== j.i) f.userData.cri = 0.9; f.i = j.i; f.userData.instrument(j.i); if (j.pret && !f.pret) f.userData.salut = 1.6; f.pret = j.pret; const n = l.length; f.position.set((k - (n - 1) / 2) * 1.5, 0, -0.6 + Math.abs(k - (n - 1) / 2) * 0.12); f.rotation.y = Math.PI + (k - (n - 1) / 2) * 0.1; });
}
function cadrer() { // place l'enseigne ou les joueurs dans la partie libre de l'écran
  if (!vitrine) return; const L = innerWidth, H = innerHeight, s = $('#salon.actif'), bloc = (s ? $('#salon .panneau') : $('#accueil .billet')).getBoundingClientRect(), cote = !s && bloc.right < L * 0.62;
  const z = cote ? { x: bloc.right, y: 0, w: L - bloc.right, h: H } : { x: 0, y: s ? 64 : 0, w: L, h: Math.max(140, bloc.top - (s ? 64 : 0)) }, n = Math.max(3, salon.length), c = s ? { w: Math.max(n * 1.55 + 0.6, 5), h: 3.3, y: 1.45, z: -0.6 } : { w: 9.4, h: 6.2, y: 3.3, z: -3.4 };
  const t = Math.tan(R.cam.fov * Math.PI / 360), D = Math.max(c.h / (2 * t * z.h / H), c.w / (2 * t * (L / H) * z.w / L)); R.cam.position.set(0, s ? 1.7 : 2.1, c.z + D); R.cam.rotation.set(Math.atan2(c.y - R.cam.position.y, D), 0, 0); R.cam.setViewOffset(L, H, L / 2 - (z.x + z.w / 2), H / 2 - (z.y + z.h / 2), L, H); vitrine.base = { x: 0, y: R.cam.position.y };
}

// ---------- Partie ----------
let maMain = null;
function demarrer(m) {
  nettoyer(); demonterVitrine(); opts = m.opts;
  const p = plan(m.graine), pts = departs(p, m.joueurs.length), w = V.construire(p); R.scene.add(w.monde);
  const joueurs = m.joueurs.map((j, i) => ({ ...j, x: pts[i][0], z: pts[i][1], tx: pts[i][0], tz: pts[i][1], cap: 0, tcap: 0, bouge: 0 }));
  partie = { p, w, joueurs, debut: performance.now(), contacts: new Set(), traces: joueurs.map(() => []), rates: {}, rateListe: [], fonds: [] };
  for (const j of joueurs) if (j.id !== monId) { j.corps = V.bonhomme(COUL[j.c], j.nom, j.i); R.scene.add(j.corps); j.src = new A.Source(j.x, 1.4, j.z, { ref: 5, pente: 0.8 }); j.pieds = new A.Source(j.x, 0.1, j.z, { ref: 1.2, pente: 2, gain: 0.45, rev: 0.3 }); }
  const je = joueurs.find((j) => j.id === monId); Object.assign(moi, { x: je.x, z: je.z, cap: hasard(m.graine + joueurs.indexOf(je))() * 6.28, tang: 0 });
  for (const o of p.reperes) if (o.son) { const s = new A.Source(o.x, o.y, o.z, { ref: 3, pente: 0.9, gain: o.son.gain, portee: o.son.portee }); if (o.son.boucle) s.jouer(o.cle, { boucle: true }); else s.proch = 4 + Math.random() * o.son.toutes[0]; partie.fonds.push({ s, o }); }
  maMain = V.main(COUL[je.c], je.i); R.cam.add(maMain); R.cam.clearViewOffset(); R.U.uVue.value = VUES[opts.vue]; document.body.classList.toggle('noir', opts.vue === 'noir'); $('#maVignette').src = vign[je.i];
  ecran('jeu'); construireAmis(); $('#journal').innerHTML = ''; $('#clic').hidden = tactile; dernierCri = -9e9; annoncer(joueurs.length > 2 ? `Retrouvez-vous tous les ${joueurs.length} au même endroit` : 'Retrouvez-vous', 'Appelle, écoute la réponse, marche vers le son');
}
function nettoyer() {
  if (!partie) return; R.scene.remove(partie.w.monde); partie.w.liberer(); if (maMain) R.cam.remove(maMain); maMain = null;
  partie.joueurs.forEach((j) => { if (j.corps) R.scene.remove(j.corps); if (!j.parti) j.src?.couper(); j.pieds?.couper(); }); partie.fonds.forEach((f) => f.s.couper()); partie = null;
}
const loin = (d) => d < 8 ? 'tout près' : d < 20 ? 'proche' : d < 40 ? 'assez loin' : 'loin';
function crier(j) {
  const cle = A.INSTRUMENTS[j.i].cle; A.effacer(); j.criA = performance.now(); j.mot = null;
  if (j.id === monId) A.direct(cle, 0.28); else { j.src.jouer(cle); j.corps.userData.cri = 1; j.criD = loin(Math.hypot(j.x - moi.x, j.z - moi.z)); }
  const el = $(`[data-ami="${CSS.escape(j.id)}"]`); if (el) { el.classList.remove('crie'); void el.offsetWidth; el.classList.add('crie'); } majAmis();
}
function appeler() { if (!partie || performance.now() - dernierCri < 1500) return; dernierCri = performance.now(); demander({ t: 'cri' }); const b = $('#cri'); b.classList.remove('charge'); void b.offsetWidth; b.classList.add('charge'); }
function envoyerMot(k) { if (!partie || performance.now() - dernierMot < 1200) return; dernierMot = performance.now(); demander({ t: 'mot', k, l: k === 0 ? ouSuisJe() : undefined }); $('#mots').classList.remove('ouvert'); }

// ---------- Commandes ----------
const touches = new Set(); let joy = null, regard = null;
addEventListener('keydown', (e) => {
  if (e.target.matches('input,select')) return; touches.add(e.code); if (!partie) return;
  if (['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.code)) e.preventDefault(); if (e.repeat) return;
  if (e.code === 'Space') appeler(); if (e.code === 'KeyM' || e.key === 'm') basculerMuet(); const n = ['Digit1', 'Digit2', 'Digit3', 'Digit4'].indexOf(e.code); if (n >= 0) envoyerMot(n);
});
addEventListener('keyup', (e) => touches.delete(e.code)); addEventListener('blur', () => touches.clear());
const toile = $('#vue'), hors = (e) => e.target.closest('button,input,label,#clic a');
$('#jeu').addEventListener('mousedown', (e) => { if (!partie || tactile || hors(e)) return; if (document.pointerLockElement !== toile) { try { toile.requestPointerLock()?.catch?.(() => {}); } catch { /* refusé : les flèches suffisent */ } } else appeler(); });
document.addEventListener('pointerlockchange', () => { $('#clic').hidden = tactile || document.pointerLockElement === toile; });
document.addEventListener('mousemove', (e) => { if (document.pointerLockElement === toile) tourner(e.movementX * 0.0022, e.movementY * 0.0022); });
function tourner(a, b) { moi.cap -= a * sens; moi.tang = Math.max(-0.9, Math.min(1.1, moi.tang - b * sens)); }
$('#jeu').addEventListener('touchstart', (e) => { if (hors(e)) return; for (const t of e.changedTouches) if (t.clientX < innerWidth / 2 && !joy) { joy = { id: t.identifier, x0: t.clientX, y0: t.clientY, x: 0, y: 0 }; const m = $('#manche'); m.style.left = t.clientX + 'px'; m.style.top = t.clientY + 'px'; m.classList.add('la'); } else if (!regard) regard = { id: t.identifier, x: t.clientX, y: t.clientY }; e.preventDefault(); }, { passive: false });
$('#jeu').addEventListener('touchmove', (e) => { for (const t of e.changedTouches) { if (joy?.id === t.identifier) { const dx = t.clientX - joy.x0, dy = t.clientY - joy.y0, l = Math.hypot(dx, dy), k = Math.min(1, 56 / (l || 1)); joy.x = dx * k / 56; joy.y = dy * k / 56; joy.fond = l > 74; $('#manche i').style.transform = `translate(${dx * k}px,${dy * k}px)`; } if (regard?.id === t.identifier) { tourner((t.clientX - regard.x) * 0.0062, (t.clientY - regard.y) * 0.004); regard.x = t.clientX; regard.y = t.clientY; } } if (!hors(e)) e.preventDefault(); }, { passive: false });
for (const n of ['touchend', 'touchcancel']) $('#jeu').addEventListener(n, (e) => { for (const t of e.changedTouches) { if (joy?.id === t.identifier) { joy = null; $('#manche').classList.remove('la'); $('#manche i').style.transform = ''; } if (regard?.id === t.identifier) regard = null; } });
$('#cri').onclick = appeler; $('#ouvrirMots').onclick = () => $('#mots').classList.toggle('ouvert'); $$('[data-mot]').forEach((b) => { b.onclick = () => envoyerMot(+b.dataset.mot); }); $('#pause').onclick = () => { $('#clic').hidden = !$('#clic').hidden; }; $('#reprendre').onclick = () => { if (tactile) $('#clic').hidden = true; else try { toile.requestPointerLock()?.catch?.(() => { $('#clic').hidden = true; }); } catch { $('#clic').hidden = true; } };

let avant = performance.now(), foulee = 0, dernEtouffe = 0, dernHud = 0, lents = 0, vus = 0;
function bouger(dt) {
  const T = (...k) => k.some((c) => touches.has(c)) ? 1 : 0; let dx = T('KeyD') - T('KeyA'), dz = T('KeyS', 'ArrowDown') - T('KeyW', 'ArrowUp'); moi.cap += (T('ArrowLeft') - T('ArrowRight')) * 2 * dt; if (joy) { dx = joy.x; dz = joy.y; }
  const l = Math.hypot(dx, dz); moi.bouge = l > 0.15; moi.course = !!T('ShiftLeft', 'ShiftRight') || !!joy?.fond; if (!moi.bouge) return;
  const e = partie.p.etang, eau = Math.hypot(moi.x - e.x, moi.z - e.z) < e.r, v = (moi.course ? 5.6 : 3.5) * (eau ? 0.55 : 1) * Math.min(1, l) / l, s = Math.sin(moi.cap), c = Math.cos(moi.cap);
  moi.x += (dx * c + dz * s) * v * dt; moi.z += (-dx * s + dz * c) * v * dt;
  for (const o of partie.p.obstacles) { const a = moi.x - o.x, b = moi.z - o.z, d = Math.hypot(a, b), r = o.r + 0.4; if (d < r && d > 0) { moi.x = o.x + a / d * r; moi.z = o.z + b / d * r; } }
  const d = Math.hypot(moi.x, moi.z); if (d > RAYON - 0.6) { moi.x *= (RAYON - 0.6) / d; moi.z *= (RAYON - 0.6) / d; }
  foulee += v * l * dt; if (foulee > 1.8) { foulee = 0; A.direct(solSous(moi.x, moi.z), 0.045, false, 0.9 + Math.random() * 0.2); }
}
function solSous(x, z) { const e = partie.p.etang; return Math.hypot(x - e.x, z - e.z) < e.r ? 'eau' : surAllee(partie.p, x, z) ? 'gravier' : 'herbe'; }

function image(now) {
  requestAnimationFrame(image); if (now - avant < (partie ? 15 : 31)) return; // 60 images/s en jeu, 30 au salon : évite de faire chauffer la machine
  const brut = now - avant, dt = Math.min(0.1, brut / 1000); avant = now; if (!partie) { if (vitrine && !$('#fin.actif')) { const t = now / 1000; R.cam.position.x = Math.sin(t * 0.25) * 0.35; vitrine.animer(t, 0, 0); figurants.forEach((f) => { f.updateMatrixWorld(); f.userData.animer(dt, t, 0, R.cam); }); R.dessiner(); } return; }
  if (decor !== 'papier' && R.qualite === 'beau' && !document.hidden && !q.has('test')) { vus++; if (brut > 36) lents++; if (vus > 240) { if (lents > 150) { R.regler('leger'); mem.ecrire('qualite', 'leger'); journal('Image allégée pour rester fluide'); } vus = lents = 0; } }
  bouger(dt); const s = (now - partie.debut) / 1000, P = partie, je = P.joueurs.find((j) => j.id === monId); Object.assign(je, { x: moi.x, z: moi.z, cap: moi.cap, bouge: moi.bouge ? (moi.course ? 2 : 1) : 0 });
  P.joueurs.forEach((j, i) => {
    if (j.id === monId || j.parti) return;
    if (hote && j.bot && j.suit) { const a = P.joueurs.find((x) => x.id === j.suit), d = Math.hypot(a.x - j.x, a.z - j.z), vise = 1.6 + (i % 3) * 0.3; j.bouge = d > vise + 0.2 ? 2 : 0; if (j.bouge) { const k = Math.min(1, dt * 5.8 / d); j.tx = j.x + (a.x - j.x) * k; j.tz = j.z + (a.z - j.z) * k; j.x = j.tx; j.z = j.tz; } j.tcap = Math.atan2(-(a.x - j.x), -(a.z - j.z)); }
    const k = 1 - Math.exp(-dt * 12); j.x += (j.tx - j.x) * k; j.z += (j.tz - j.z) * k; let dc = (j.tcap - j.cap) % 6.2832; if (dc > Math.PI) dc -= 6.2832; if (dc < -Math.PI) dc += 6.2832; j.cap += dc * k;
    const u = j.corps.userData, d = Math.hypot(j.x - moi.x, j.z - moi.z); j.corps.position.set(j.x, 0, j.z); j.corps.rotation.y = j.cap; j.corps.visible = d < R.U.uVue.value; u.etiq.material.opacity = Math.max(0, Math.min(1, (R.U.uVue.value * 0.7 - d) / 2)); if (j.corps.visible) { j.corps.updateMatrixWorld(); u.animer(dt, s, j.bouge, R.cam); }
    if (j.bouge) { j.foulee = (j.foulee || 0) + dt * (j.bouge === 2 ? 3.1 : 1.95); if (j.foulee > 1) { j.foulee = 0; if (d < 12) j.pieds.jouer(solSous(j.x, j.z), { v: j.bouge === 2 ? 1 : 0.5 }); } }
    if (Math.abs(j.x - j.src.x) + Math.abs(j.z - j.src.z) > 0.01) { j.src.placer(j.x, j.z); j.pieds.placer(j.x, j.z); } voix.get(j.id)?.s.placer(j.x, j.z);
  });
  for (const f of P.fonds) if (f.s.proch && s > f.s.proch) { const [a, b] = f.o.son.toutes; f.s.proch = s + a + Math.random() * (b - a); f.s.jouer(f.o.cle); }
  A.oreilles(moi.x, 1.6, moi.z, moi.cap); if (now - dernEtouffe > 90) { dernEtouffe = now; A.etouffer(moi.x, moi.z, moi.cap, P.p.obstacles); }
  const pas = moi.bouge ? Math.sin(now * (moi.course ? 0.016 : 0.011)) : 0; R.cam.position.set(moi.x, 1.65 + pas * 0.035, moi.z); R.cam.rotation.set(moi.tang, moi.cap, 0);
  if (opts.vue !== 'noir') { const c = Math.max(0, 1 - (now - dernierCri) / 900), l = innerWidth < innerHeight ? 0.06 : tactile ? 0.24 : 0.46; maMain.position.set(l - c * 0.14, -0.4 + c * 0.14 + Math.abs(pas) * 0.012 + Math.sin(s * 1.5) * 0.004, -0.72); maMain.rotation.set(c * 0.5 + Math.sin(now * 0.03) * c * 0.1, 0.25, 0); P.w.animer(s, moi.x, moi.z); R.dessiner(); }
  if (now - dernHud > 400) { dernHud = now; majHud(s); }
}

// ---------- Infos en jeu ----------
const pastille = (j) => `<i class="jeton" style="--c:${COUL[j.c]}"></i>`;
function construireAmis() { $('#amis').innerHTML = partie.joueurs.filter((j) => j.id !== monId).map((j) => `<li data-ami="${esc(j.id)}" style="--c:${COUL[j.c]}"><img src="${vign[j.i]}" alt="${A.INSTRUMENTS[j.i].nom}"><div><b>${esc(j.nom)}</b><span></span></div></li>`).join(''); majHud(0); }
function majAmis() {
  if (!partie) return; const js = partie.joueurs.filter((j) => !j.parti), g = groupes(js), now = performance.now();
  for (const j of partie.joueurs) { if (j.id === monId) continue; const el = $(`[data-ami="${CSS.escape(j.id)}"]`); if (!el) continue; const mon = g.find((x) => x.includes(j)), avec = mon?.filter((x) => x !== j) ?? []; let t, e = '';
    if (j.parti) { t = 'parti'; e = 'parti'; } else if (avec.some((x) => x.id === monId)) { t = 'avec toi'; e = 'ici'; } else if (j.mot && now - j.motA < 9000) t = j.mot; else if (j.criA && now - j.criA < 45000) { const d = Math.round((now - j.criA) / 1000); t = `${d < 3 ? "t'appelle" : `a appelé il y a ${d} s`}${opts.aide ? `, ${j.criD}` : ''}`; } else t = A.INSTRUMENTS[j.i].nom; if (!e && avec.length && !(j.mot && now - j.motA < 9000)) t = `avec ${avec.map((x) => x.nom).join(', ')}`;
    const sp = el.querySelector('span'); if (sp.textContent !== t) sp.textContent = t; el.classList.toggle('ici', e === 'ici'); el.classList.toggle('parti', e === 'parti'); el.classList.toggle('parle', (voix.get(j.id)?.niv() ?? 0) > 0.03); }
  const h = g.sort((a, b) => b.length - a.length).map((x) => `<span class="${x.some((j) => j.id === monId) ? 'moi' : ''}">${x.map(pastille).join('')}</span>`).join(''); if ($('#groupes').innerHTML !== h) $('#groupes').innerHTML = h; $('#compte').textContent = `${g[0]?.length > 1 ? g[0].length : 0} sur ${js.length} réunis`;
}
function majHud(s) { if (!partie) return; $('#chrono').textContent = mmss(s); const k = ouSuisJe(); $('#lieu').textContent = k === '*allee' ? 'Sur une allée' : k === '*herbe' ? "Dans l'herbe" : 'Près ' + partie.p.reperes.find((r) => r.cle === k).le; $('#moiCarte').classList.toggle('parle', !muet && (monNiveau?.() ?? 0) > 0.03); majAmis(); }
function journal(h) { const l = document.createElement('li'); l.innerHTML = h; const u = $('#journal'); u.append(l); while (u.children.length > 4) u.firstChild.remove(); setTimeout(() => l.classList.add('vieux'), 7000); setTimeout(() => l.remove(), 8000); }

// ---------- Écrans ----------
function ecran(n) { $$('.ecran').forEach((e) => e.classList.toggle('actif', e.id === n)); document.body.dataset.ecran = n; if (n !== 'jeu' && document.pointerLockElement) document.exitPointerLock(); if (n === 'accueil' || n === 'salon') { monterVitrine(); majFigurants(); cadrer(); } }
let tDire; function dire(t) { const d = $('#dire'); d.textContent = t; d.hidden = false; clearTimeout(tDire); tDire = setTimeout(() => { d.hidden = true; }, 5000); }
let tAnn; function annoncer(t, s = '') { const d = $('#annonce'); d.innerHTML = `${esc(t)}<small>${esc(s)}</small>`; d.classList.add('la'); clearTimeout(tAnn); tAnn = setTimeout(() => d.classList.remove('la'), 3800); }
const pseudo = () => $('#nom').value.trim() || 'Anonyme';
function majPings() { for (const e of $$('[data-ping]')) { const p = pings[e.dataset.ping]; e.textContent = p ? `${p} ms` : ''; e.classList.toggle('lent', p > 180); } }
function dessinerSalon() {
  $('#code').textContent = code || 'SOLO'; $('#codeT').hidden = $('#copier').hidden = !code; const je = salon.find((j) => j.id === monId), prets = salon.filter((j, i) => i && j.pret).length;
  $('#joueurs').innerHTML = Array.from({ length: MAX }, (_, k) => { const j = salon[k]; if (!j) return code ? '<li class="vide">Place libre</li>' : ''; const et = [k === 0 && code && 'hôte', j.id === monId && 'toi', j.micro && 'micro', j.tel && 'téléphone'].filter(Boolean).join(', '); return `<li style="--c:${COUL[j.c]}"><img src="${vign[j.i]}" alt=""><div><b>${esc(j.nom)}</b><span>${et || A.INSTRUMENTS[j.i].nom}</span></div><em data-ping="${k ? esc(j.id) : ''}"></em>${k ? `<strong class="${j.pret ? 'oui' : ''}">${j.pret ? 'Prêt' : 'Pas prêt'}</strong>` : ''}</li>`; }).join(''); majPings();
  $('#instr').innerHTML = A.INSTRUMENTS.map((n, i) => { const p = salon.find((j) => j.i === i && j.id !== monId); return `<button data-i="${i}" aria-pressed="${je?.i === i}" ${p ? `disabled title="Pris par ${esc(p.nom)}"` : ''}><img src="${vign[i]}" alt=""><span>${n.nom}</span></button>`; }).join('');
  $$('[data-vue]').forEach((b) => { b.setAttribute('aria-pressed', opts.vue === b.dataset.vue); b.disabled = !hote; }); for (const k of ['merle', 'aide']) { $('#' + k).checked = opts[k]; $('#' + k).disabled = !hote; } $('#quiRegle').textContent = hote ? '' : `Réglé par ${salon[0]?.nom ?? "l'hôte"}`;
  const g = $('#go'), n = salon.length; g.textContent = hote ? (n > 1 ? `Se perdre à ${n}` : 'Jouer seul') : je?.pret ? 'Prêt !' : 'Je suis prêt'; g.setAttribute('aria-pressed', !hote && !!je?.pret); g.disabled = !hote && !!enJeu;
  $('#attente').textContent = enJeu && !partie ? `Partie en cours depuis ${mmss(enJeu.s)} à ${enJeu.n}. Tu joueras la prochaine.` : hote ? (n > 1 ? `${prets} prêt${prets > 1 ? 's' : ''} sur ${n - 1}` : code ? 'Envoie le lien à tes amis, ou entraîne-toi avec trois personnages.' : 'Tu cherches trois personnages qui répondent à tes appels.') : `${salon[0]?.nom ?? "L'hôte"} lance la partie.`; majFigurants(); cadrer();
}
function finir(m) {
  const P = partie, js = P.joueurs, p = P.p; A.direct('fini', 0.4); ecran('fin'); $('#temps').textContent = mmss(m.s);
  const cleR = `${opts.vue}_${js.length}`, rec = +mem.lire('rec_' + cleR, 1e9); $('#record').textContent = m.s < rec ? (rec < 1e9 ? `Record battu, avant c'était ${mmss(rec)}` : 'Premier temps avec ce réglage') : `Votre record : ${mmss(rec)}`; if (m.s < rec) mem.ecrire('rec_' + cleR, m.s);
  const long = m.traces.map((t) => t.reduce((s, a, i) => i ? s + Math.hypot(a[1] - t[i - 1][1], a[2] - t[i - 1][2]) : 0, 0)), hum = js.map((j, i) => i).filter((i) => !js[i].bot), top = (f) => { const l = hum.map(f), x = Math.max(...l); return hum.length > 1 && x > 0 && l.filter((v) => v === x).length === 1 ? hum[l.indexOf(x)] : -1; }, tL = top((i) => Math.round(long[i])), tC = top((i) => m.cris[i]), tT = top((i) => -m.trouve[i] + 1e6);
  $('#bilan').innerHTML = `<tr><th></th><th>Marché</th><th>Appels</th><th>Premier ami</th></tr>` + js.map((j, i) => `<tr><td>${pastille(j)}<b>${esc(j.nom)}</b></td><td class="${i === tL ? 'top' : ''}">${Math.round(long[i])} m</td><td class="${i === tC ? 'top' : ''}">${m.cris[i]}</td><td class="${i === tT ? 'top' : ''}">${mmss(m.trouve[i])}</td></tr>`).join('');
  $('#rates').innerHTML = m.rates.map((r) => `<li>À ${mmss(r.s)}, <b>${esc(r.a)}</b> et <b>${esc(r.b)}</b> se sont croisés à ${String(r.d).replace('.', ',')} m sans se trouver.</li>`).join(''); nettoyer(); $('#rejouer').hidden = !hote; $('#retour').textContent = hote ? 'Changer les réglages' : 'Revenir au salon'; rejouerCarte(p, js, m.traces, m.s);
}
let anim = 0;
function rejouerCarte(p, js, traces, duree) {
  const c = $('#carte'), x = c.getContext('2d'), T = c.width, k = T / 2 / (RAYON + 2), X = (v) => T / 2 + v * k, n = ++anim, t0 = performance.now();
  const pas = (now) => {
    if (n !== anim || !$('#fin.actif')) return; const f = Math.min(1, (now - t0) / 6000) * duree;
    x.fillStyle = '#7fae74'; x.fillRect(0, 0, T, T); x.strokeStyle = '#dcc7a4'; x.lineWidth = 3 * k; x.lineCap = 'round'; for (const o of p.reperes) { x.beginPath(); x.moveTo(X(p.centre.x), X(p.centre.z)); x.lineTo(X(o.x), X(o.z)); x.stroke(); }
    const D = { arbre: '#4c8450', tente: '#d8604a', stand: '#e0a458', lampe: '#f6dc8a', caisses: '#a9805c', ballot: '#e0bd62', banc: '#a9805c' }; for (const o of p.decors) { if (!D[o.type]) continue; x.fillStyle = D[o.type]; x.beginPath(); x.arc(X(o.x), X(o.z), (o.type === 'arbre' ? 1.1 : o.r) * k + 1, 0, 7); x.fill(); }
    x.font = '600 20px "Atkinson Hyperlegible", sans-serif'; x.textAlign = 'center'; for (const o of p.reperes) { x.fillStyle = o.cle === 'etang' ? '#4d9fb0' : '#16243b'; x.beginPath(); x.arc(X(o.x), X(o.z), o.r * k, 0, 7); x.fill(); }
    js.forEach((j, i) => { const t = traces[i].filter((a) => a[0] <= f); if (!t.length) return; x.lineJoin = 'round'; for (const [c2, l] of [['#fff', 9], [COUL[j.c], 5]]) { x.strokeStyle = c2; x.lineWidth = l; x.beginPath(); t.forEach((a, z) => z ? x.lineTo(X(a[1]), X(a[2])) : x.moveTo(X(a[1]), X(a[2]))); x.stroke(); } const d = t.at(-1); x.fillStyle = COUL[j.c]; x.strokeStyle = '#fff'; x.lineWidth = 3; x.beginPath(); x.arc(X(d[1]), X(d[2]), 10, 0, 7); x.fill(); x.stroke(); const s0 = traces[i][0]; x.fillStyle = '#fff'; x.beginPath(); x.arc(X(s0[1]), X(s0[2]), 6, 0, 7); x.fill(); });
    for (const o of p.reperes) { const y = Math.min(T - 60, X(o.z) + o.r * k + 21); x.lineWidth = 5; x.strokeStyle = '#7fae74'; x.strokeText(o.nom, X(o.x), y); x.fillStyle = '#16243b'; x.fillText(o.nom, X(o.x), y); } if (f < duree) requestAnimationFrame(pas);
  }; requestAnimationFrame(pas);
}
function quitter() { nettoyer(); const p = peer; peer = null; versHote = null; invites.clear(); salon = []; hote = false; enJeu = null; [...voix.keys()].forEach(voixFinie); appels.clear(); if (monFlux) { monFlux.getTracks().forEach((t) => t.stop()); monFlux = null; majMicro(); } p?.destroy(); const u = new URL(location.href); u.searchParams.delete('salon'); q.delete('salon'); history.replaceState(null, '', u); accueil(); ecran('accueil'); }
async function entrer(f, b) {
  mem.ecrire('nom', $('#nom').value.trim()); const t = b.textContent; b.disabled = true; b.textContent = 'Connexion...'; sessionAudio('playback');
  try { await A.initAudio(); A.volumeAmbiance(+mem.lire('amb', 0.5)); await charge; await f(); if (tactile) demander({ t: 'etatJ', tel: true }); } catch (e) { console.warn(e); peer?.destroy(); dire(e.type === 'peer-unavailable' ? "Ce salon n'existe pas ou l'hôte est parti." : 'Connexion impossible. Vérifie le réseau et réessaie.'); } b.disabled = false; b.textContent = t;
}
function accueil() { const s = q.get('salon'); $('#creer').hidden = $('#seul').hidden = $('#champCode').hidden = !!s; $('#codeSaisi').value = s || ''; $('#rejoindre').textContent = s ? `Rejoindre ${s.toUpperCase()}` : 'Rejoindre'; $('#rejoindre').classList.toggle('r', !!s); }

// ---------- Branchements ----------
$('#nom').value = mem.lire('nom', ''); accueil(); document.body.dataset.ecran = 'accueil';
$('#creer').onclick = (e) => entrer(heberger, e.currentTarget);
$('#seul').onclick = (e) => entrer(async () => { hote = true; monId = 'seul'; code = ''; salon = []; ajouter(monId, pseudo()); envoyerSalon(); }, e.currentTarget);
$('#formRejoindre').onsubmit = (e) => { e.preventDefault(); const c = $('#codeSaisi').value.trim(); if (c.length !== 4) return dire('Le code fait 4 lettres.'); entrer(() => rejoindre(c), $('#rejoindre')); };
$('#instr').onclick = (e) => { const b = e.target.closest('[data-i]'); if (!b || b.disabled) return; A.direct(A.INSTRUMENTS[b.dataset.i].cle, 0.35); demander({ t: 'instr', i: +b.dataset.i }); };
$$('[data-vue]').forEach((b) => { b.onclick = () => { opts.vue = b.dataset.vue; envoyerSalon(); }; }); for (const k of ['merle', 'aide']) $('#' + k).onchange = (e) => { opts[k] = e.target.checked; envoyerSalon(); };
$('#copier').onclick = async (e) => { const u = new URL(location.href); u.searchParams.set('salon', code); u.searchParams.delete('decor'); const b = e.currentTarget, t = b.textContent; if (tactile && navigator.share) { try { await navigator.share({ title: "T'es où ?", text: `Rejoins-moi dans le brouillard, salon ${code}`, url: u.href }); } catch { /* partage annulé */ } return; } try { await navigator.clipboard.writeText(u); b.textContent = 'Lien copié'; } catch { prompt('Copie ce lien :', u); } setTimeout(() => { b.textContent = t; }, 2000); }; if (tactile) $('#copier').textContent = 'Inviter';
$('#micro').onclick = micro; $('#microJeu').onclick = basculerMuet; $('#go').onclick = () => { if (hote) lancer(); else demander({ t: 'etatJ', pret: !salon.find((j) => j.id === monId)?.pret }); }; $('#rejouer').onclick = lancer; $('#retour').onclick = () => { ecran('salon'); dessinerSalon(); }; $$('.quitter').forEach((b) => { b.onclick = quitter; });
$('#sens').value = sens; $('#sens').oninput = (e) => { sens = +e.target.value; mem.ecrire('sens', sens); }; $('#amb').value = mem.lire('amb', 0.5); $('#amb').oninput = (e) => { mem.ecrire('amb', e.target.value); A.volumeAmbiance(+e.target.value); };
$$('[data-decor]').forEach((b) => { b.setAttribute('aria-pressed', b.dataset.decor === decor); if (b.tagName === 'BUTTON') b.onclick = () => { mem.ecrire('decor', b.dataset.decor); mem.ecrire('qualite', 'beau'); const u = new URL(location.href); u.searchParams.delete('decor'); location.href = u; }; });
$('#test').onclick = async () => { const b = $('#test'), t0 = b.textContent; sessionAudio('playback'); await A.initAudio(); b.disabled = true; A.oreilles(0, 1.6, 0, 0); for (const [x, t] of [[-4, 'À gauche'], [4, 'À droite']]) { b.textContent = t; const s = new A.Source(x, 1.6, -0.5, { ref: 3 }); s.jouer('canard'); await new Promise((r) => setTimeout(r, 1300)); s.couper(); } b.disabled = false; b.textContent = t0; };
addEventListener('resize', () => { R.taille(); cadrer(); });

// ---------- Chargement du décor ----------
let vign = Array(6).fill('data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==');
const charge = (async () => {
  R.demarrer(toile); if (decor === 'papier' || mem.lire('qualite') === 'leger') R.regler('leger'); else R.taille();
  if (decor === 'papier') { R.U.uHaut.value.set('#5b7fb5'); R.U.uBas.value.set('#a7bbd6'); R.densite(Math.min(devicePixelRatio, 1.75)); const [f, b] = await Promise.all([fetch('papier.json').then((r) => r.json()), fetch('papier.webp').then((r) => r.blob())]); const im = await createImageBitmap(b); P3.lireCartes(im, f); vign = P3.vignettes(im); }
  else { R.lireModeles(new Uint8Array(await (await fetch('modeles.bin')).arrayBuffer())); vign = R.vignettes(); }
  await document.fonts.ready; pretScene = true; document.body.classList.add('charge'); if (!partie && document.body.dataset.ecran !== 'fin') monterVitrine(); if (salon.length) dessinerSalon();
})().catch((e) => { console.error(e); dire("Le décor n'a pas pu se charger. Recharge la page."); });
requestAnimationFrame(image);
if (q.has('test')) window.__jeu = { moi, get partie() { return partie; }, get salon() { return salon; }, get pings() { return pings; }, appeler, envoyerMot, A, R, voix };
