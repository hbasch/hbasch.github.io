import * as THREE from 'three';
import { Peer } from 'peerjs';
import * as A from './audio.js';
import * as R from './rendu.js';
import * as P3 from './papier.js';
import { plan, departs, degage, surAllee, lieu, RAYON, hasard, MONDES, SOUVENIRS, vers } from './plan.js';
import { viserGrappin } from './relief.js';
import { L, langue, changerLangue, traduirePage } from './langue.js';
import { Regles, action, article, paire, estPiece, RECETTES, NOMS } from './regles.js';

const $ = (s) => document.querySelector(s), $$ = (s) => [...document.querySelectorAll(s)], q = new URLSearchParams(location.search);
const COUL = ['#e4472f', '#2e6fd0', '#f0b429', '#2c9a68', '#9450b8', '#ee7fa8'];
const VUES = { brouillard: 17, puree: 8, noir: 6 }, PRES = 3.2, MAX = 6;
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
let salon = [], opts = { mode: 'machine', monde: 'foire', vue: 'brouillard', controleur: true, variante: 'aucune', voleur: false, traitre: false, merle: false, aide: false }, partie = null, pings = {}, enJeu = null;
const moi = { x: 0, z: 0, cap: 0, tang: 0, course: false, discret: false, bouge: false, mort: false, traitre: false, porte: null, bocaux: 1, y: 0, vy: 0, rail: null, ressort: 0, sur: null, tombe: false, grapA: 0 };
let dernierCri = -9e9, dernierMot = 0, sens = +mem.lire('sens', 1);

// ---------- Réseau : étoile autour de l'hôte, voix en direct entre joueurs ----------
const PREF = 'tesou-v7-';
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
    const fin = () => { if (!invites.delete(c.peer)) return; const j = salon.find((x) => x.id === c.peer); salon = salon.filter((x) => x.id !== c.peer); delete pings[c.peer]; if (partie) { const p = partie.joueurs.find((x) => x.id === c.peer); if (p) { diffuser({ t: 'parti', id: c.peer }); partie?.regles?.parti(p); } } else if (j) diffuser({ t: 'avis', x: `${j.nom} est parti` }); envoyerSalon(); };
    c.vu = performance.now() + 15000; c.fin = fin; c.on('data', (m) => { c.vu = performance.now(); traiter(c.peer, m); }); c.on('close', fin); c.on('error', fin);
    c.on('open', () => { if (salon.length >= MAX) { c.send({ t: 'plein' }); setTimeout(() => c.close(), 300); } else invites.set(c.peer, c); });
  });
  ajouter(monId, pseudo()); envoyerSalon();
}
async function rejoindre(c) {
  code = c.toUpperCase(); peer = creerPeer(); monId = await ouvrir(peer); hote = false; brancherPeer();
  await new Promise((ok, ko) => {
    versHote = peer.connect(PREF + code, { reliable: true }); const delai = setTimeout(() => ko(new Error('delai')), 25000);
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
function envoyerSalon() { diffuser({ t: 'salon', salon, opts, enJeu: partie && !partie.finie ? { s: (performance.now() - partie.debut) / 1000, n: partie.joueurs.length } : null }); }

// ---------- L'hôte arbitre ----------
function traiter(id, m) {
  const s = salon.find((x) => x.id === id);
  if (m.t === 'salut') { ajouter(id, m.nom); diffuser({ t: 'avis', x: `${salon.at(-1).nom} est arrivé` }); envoyerSalon(); }
  if (m.t === 'pong') { pings[id] = Math.max(1, Math.round(performance.now() - m.n)); return; }
  if (m.t === 'instr' && s) { const pris = salon.find((x) => x.i === m.i); if (pris && pris !== s) pris.i = s.i; s.i = m.i; envoyerSalon(); }
  if (m.t === 'etatJ' && s) { for (const k of ['pret', 'micro', 'tel']) if (k in m) s[k] = !!m[k]; envoyerSalon(); }
  if (!partie || partie.finie) return; const j = partie.joueurs.find((x) => x.id === id); if (!j) return;
  if (m.t === 'p' && id !== monId) Object.assign(j, { tx: +m.x, tz: +m.z, tcap: +m.c, bouge: m.b, parle: !!m.v, y: +m.y || 0, bas: !!m.d });
  if (m.t === 'bond') partie.regles.bond(j);
  if (m.t === 'chute') partie.regles.chute(j, +m.x, +m.z);
  if (m.t === 'grap' && Array.isArray(m.b) && !j.mort) { partie.regles.bruit(j.x, j.z, 14, j); diffuser({ t: 'grap', id, b: m.b.slice(0, 3).map(Number) }); }
  const G = partie.regles; if (m.t === 'agir') G.agir(j, !!m.d); if (m.t === 'faux') G.faux(j); if (m.t === 'ouvrir') G.ouvrirLeMien(j);
  if (m.t === 'bocal') G.bocal(j, typeof m.s === 'string' && m.s.length < 80000 ? m.s : null); if (m.t === 'voix' && opts.voleur && typeof m.s === 'string' && m.s.length < 60000) { G.voix.push({ id, s: m.s }); if (G.voix.length > 18) G.voix.shift(); }
  if (m.t === 'mot') diffuser({ t: 'mot', id, k: m.k | 0, l: m.l });
  if (m.t === 'cri') {
    diffuser({ t: 'cri', id }); const now = performance.now(); if (j.mort) return; G.cri(j, groupes(presents(partie)).find((g) => g.includes(j))?.length ?? 1);
    // un seul personnage répond, le plus proche, pour ne pas noyer l'oreille
    const b = partie.joueurs.filter((x) => x.bot && !x.suit && now - (x.rep || -9e9) > 3000).sort((a, c) => Math.hypot(a.x - j.x, a.z - j.z) - Math.hypot(c.x - j.x, c.z - j.z))[0];
    if (b) { b.rep = now; setTimeout(() => partie && !b.suit && diffuser({ t: 'cri', id: b.id }), 1100 + Math.random() * 900); }
    if (opts.merle && Math.random() < 0.4) { const a = Math.random() * 6.28, d = 14 + Math.random() * 14; setTimeout(() => partie && diffuser({ t: 'merle', i: j.i, x: j.x + Math.cos(a) * d, z: j.z + Math.sin(a) * d }), 2200 + Math.random() * 2500); }
  }
}
function lancer() {
  const joueurs = salon.map((j) => ({ ...j })); if (joueurs.length === 1) ['Gisèle', 'Momo', 'Pépito'].forEach((nom, k) => joueurs.push({ id: 'bot' + k, nom, c: libre('c', joueurs), i: libre('i', joueurs), bot: true }));
  let o = { ...opts }; if (o.variante === 'hasard') o.variante = ['aucune', 'oreilles', 'bernard', 'retard'][Math.floor(Math.random() * 4)]; if (o.variante === 'bernard') { if (joueurs.length >= MAX) o.variante = 'retard'; else joueurs.splice(1 + Math.floor(Math.random() * joueurs.length), 0, { id: 'b' + Math.random().toString(36).slice(2, 9), nom: 'Bernard', c: libre('c', joueurs), i: libre('i', joueurs), bernard: true }); }
  salon.forEach((j) => { j.pret = false; }); diffuser({ t: 'go', graine: +q.get('graine') || Math.floor(Math.random() * 1e9), joueurs, opts: o, variante: opts.variante });
}
let tic = 0;
function arbitre() {
  if (!partie || partie.finie) return;
  if (!hote) { demander({ t: 'p', x: +moi.x.toFixed(2), z: +moi.z.toFixed(2), c: +moi.cap.toFixed(2), b: allure(), v: parle(), y: +moi.y.toFixed(2), d: moi.discret && !moi.mort ? 1 : 0 }); return; }
  const P = partie, G = P.regles, tousJ = P.joueurs.filter((j) => !j.parti), js = presents(P), s = (performance.now() - P.debut) / 1000, je = P.joueurs.find((j) => j.id === monId); je.parle = parle();
  // position reçue : l'hôte arbitre sur la dernière position connue, pas sur celle qui est lissée à l'écran
  G.tic(Math.min(0.25, (performance.now() - (P.avant ?? performance.now() - 80)) / 1000)); P.avant = performance.now(); if (partie !== P) return; const c = G.c;
  versTous({ t: 'etat', e: tousJ.map((j) => [P.joueurs.indexOf(j), +j.x.toFixed(2), +j.z.toFixed(2), +j.cap.toFixed(2), j.bouge | 0, +(j.y || 0).toFixed(2), j.bas ? 1 : 0]), c: c && [+c.x.toFixed(2), +c.z.toFixed(2), +c.cap.toFixed(2), c.dort > 0 ? 3 : c.e] }); if (c) P.ctl.but = [c.x, c.z, c.cap, c.dort > 0 ? 3 : c.e];
  if (++tic % 5 === 0) { tousJ.forEach((j) => !j.bernard && P.traces[P.joueurs.indexOf(j)].push([+s.toFixed(1), +j.x.toFixed(1), +j.z.toFixed(1)])); if (c) P.traceC.push([+s.toFixed(1), +c.x.toFixed(1), +c.z.toFixed(1)]); }
  for (const b of js) if (b.bot && !b.suit) { const ami = js.find((j) => (!j.bot || j.suit) && Math.hypot(j.x - b.x, j.z - b.z) < PRES); if (ami) b.suit = ami.id; else if (performance.now() > (b.pro ||= performance.now() + 15000 + P.joueurs.indexOf(b) * 16000)) { b.pro = performance.now() + 50000 + Math.random() * 15000; b.rep = performance.now(); diffuser({ t: 'cri', id: b.id }); } }
  for (let a = 0; a < js.length; a++) for (let b = a + 1; b < js.length; b++) {
    const A1 = js[a], B1 = js[b], d = Math.hypot(A1.x - B1.x, A1.z - B1.z), k = A1.id + '|' + B1.id;
    if (d < PRES && !P.contacts.has(k)) { P.contacts.add(k); for (const j of [A1, B1]) j.trouveA ??= s; diffuser({ t: 'contact', a: A1.id, b: B1.id }); }
    if (!P.contacts.has(k)) { const r = (P.rates[k] ||= { d: 1e9 }); if (d < r.d && d < 9) { r.d = d; r.s = s; } else if (d > r.d + 8 && r.s !== undefined) { P.rateListe.push({ a: A1.nom, b: B1.nom, d: +r.d.toFixed(1), s: r.s }); P.rates[k] = { d: 1e9 }; } }
  }
  if (opts.mode !== 'machine' && js.length > 1 && s > 2 && groupes(js).length === 1) clore({});
}
// Ceux qui comptent : ni partis, ni morts, ni Bernard
const presents = (P) => P.joueurs.filter((j) => !j.parti && !j.mort && !j.bernard);
function clore({ perdu = false }) { const P = partie, s = (performance.now() - P.debut) / 1000; diffuser({ t: 'gagne', perdu, s, traces: P.traces, traceC: P.traceC, rates: P.rateListe.sort((x, y) => x.d - y.d).slice(0, 3), cris: P.joueurs.map((j) => j.cris || 0), trouve: P.joueurs.map((j) => j.trouveA ?? null), rapport: P.joueurs.map((j) => j.rapport || 0), morts: P.joueurs.map((j) => j.morts || 0), traitre: P.regles.traitre?.id ?? null }); envoyerSalon(); }
const allure = () => !moi.bouge ? 0 : moi.discret ? 3 : moi.course ? 2 : 1, parle = () => !!monFlux && !muet && (monNiveau?.() ?? 0) > 0.06;
// Qui est avec qui : deux joueurs proches sont dans le même groupe
function groupes(js) { const r = [], vu = new Set(); for (const d of js) { if (vu.has(d)) continue; const g = [d], f = [d]; vu.add(d); while (f.length) { const c = f.pop(); for (const o of js) if (!vu.has(o) && Math.hypot(o.x - c.x, o.z - c.z) < PRES) { vu.add(o); g.push(o); f.push(o); } } r.push(g); } return r; }
setInterval(arbitre, 80);
setInterval(() => { // signes de vie et temps de réponse
  if (!hote) { if (versHote?.open) versHote.send({ t: 'vie' }); return; }
  for (const c of [...invites.values()]) if (performance.now() - c.vu > 12000) { c.close(); c.fin(); }
  if (invites.size) { versTous({ t: 'ping', n: performance.now() }); diffuser({ t: 'pings', p: pings }); }
}, 2000);
addEventListener('pagehide', () => peer?.destroy());

// ---------- Messages reçus par tout le monde ----------
const MOTS = [null, () => 'Je ne bouge plus, viens !', () => "J'arrive vers toi", () => 'Continue de m\'appeler', () => 'Attention, il est là !'];
const OU = { falaise: 'Je suis en haut d\'un rocher', vide: 'Je suis au bord du vide' };
function ouSuisJe() { const b = moi.mort && partie.S?.objets.find((o) => o.t === 'billet' && o.de === monId), x = b ? b.x : moi.x, z = b ? b.z : moi.z, l = lieu(partie.p, x, z), zo = partie.p.zone(x, z); if (!l && zo) return zo; return l ? l.cle : surAllee(partie.p, x, z) ? '*allee' : '*herbe'; }
const enAllee = () => MONDES[partie.monde].allee, enHerbe = () => MONDES[partie.monde].herbe;
const phraseLieu = (k) => OU[k] ? OU[k] : k === '*allee' ? `Je suis sur ${enAllee()}` : k === '*herbe' ? `Je suis dans ${enHerbe()}` : `Je suis près ${partie.p.reperes.find((r) => r.cle === k)?.le ?? 'de quelque chose'}`;
let attente = null; // messages reçus pendant la mise en place du décor
function recevoir(m) {
  if (attente && !['go', 'ping', 'pings', 'salon', 'avis'].includes(m.t) && !partie?.regles) { attente.push(m); return; }
  if (m.t === 'ping') { versHote?.send({ t: 'pong', n: m.n }); return; }
  if (m.t === 'pings') { pings = m.p; majPings(); return; }
  if (m.t === 'plein') { versHote = null; quitter(); dire('Ce salon est complet (6 joueurs).'); return; }
  if (m.t === 'avis') { if (partie) journal(esc(m.x)); else if (salon.length > 1 || hote) dire(m.x); }
  if (m.t === 'salon') { salon = m.salon; opts = m.opts; enJeu = m.enJeu; if (!partie && !$('#fin.actif')) ecran('salon'); dessinerSalon(); appelerTous(); }
  if (m.t === 'go') { attente = [m]; demarrer(m).catch((e) => console.error(e)).finally(() => { const l = attente; attente = null; l?.slice(1).forEach(recevoir); }); return; }
  if (!partie) return; const j = partie.joueurs.find((x) => x.id === m.id);
  if (m.t === 'etat') for (const [i, x, z, c, b, y, d] of m.e) { const o = partie.joueurs[i]; if (o && o.id !== monId) Object.assign(o, { tx: x, tz: z, tcap: c, bouge: b, y, bas: !!d }); if (m.c && partie.ctl) partie.ctl.but = m.c; }
  if (m.t === 'cri' && j) { if (!m.de) j.cris = (j.cris || 0) + 1; recevoirCri(j, m.de); }
  evenement(m, j);
  if (m.t === 'mot' && j) { const t = m.k === 0 ? (j.mort ? phraseLieu(m.l).replace(/^Je suis/, 'Mon billet est') : phraseLieu(m.l) + (j.porte ? ` avec ${NOMS[j.porte] ?? 'un objet'}` : '')) : MOTS[m.k]?.(); if (t) { journal(`${pastille(j)}<b>${esc(j.nom)}</b> ${esc(t)}`); j.mot = t; j.motA = performance.now(); majAmis(); } }
  if (m.t === 'merle') { const im = partie.joueurs.find((x) => x.i === m.i); if (im && im.id !== monId) sousTitre('cri', `<img src="${vign['inst' + m.i]}" alt="">`, `${im.nom} t'appelle`); const s = new A.Source(m.x, 4, m.z, { ref: 5, pente: 0.8 }); A.effacer(); s.jouer(A.INSTRUMENTS[m.i].cle, { vitesse: 1.16 }); setTimeout(() => s.couper(), 4000); }
  if (m.t === 'contact') { const a = partie.joueurs.find((x) => x.id === m.a), b = partie.joueurs.find((x) => x.id === m.b), c = a?.id === monId ? b : b.id === monId ? a : null; if (!a || !b) return; for (const o of [a, b]) if (o.corps) o.corps.userData.salut = 2.2; if (c) { c.trouve = true; A.direct('retrouve', 0.4); annoncer(`${c.nom}, te voilà !`, opts.mode === 'machine' ? '' : partie.joueurs.length > 2 ? 'Restez ensemble et cherchez les autres' : ''); } journal(`${pastille(a)}${pastille(b)}<b>${esc(a.nom)}</b> et <b>${esc(b.nom)}</b> se sont trouvés`); majAmis(); }
  if (m.t === 'parti' && j) { j.parti = true; journal(`<b>${esc(j.nom)}</b> a quitté la partie`); if (j.corps) R.scene.remove(j.corps); j.src?.couper(); majAmis(); }
  if (m.t === 'gagne' && !partie.banquet) m.perdu ? finir(m) : banqueter(m);
}

// ---------- Voix de proximité ----------
let monFlux = null, monNiveau = null, monCarnet = null, muet = false, dernVoix = 0; const appels = new Map(), voix = new Map();
async function micro() {
  if (monFlux) { monFlux.getTracks().forEach((t) => t.stop()); monFlux = monNiveau = null; monCarnet?.couper(); monCarnet = null; appels.forEach((a) => a.close()); appels.clear(); }
  else try { sessionAudio('play-and-record'); monFlux = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true } }); muet = false; { const n = A.contexte().createMediaStreamSource(monFlux); monNiveau = A.niveau(n); monCarnet = A.carnet(n); } appelerTous(); } catch { dire("Le navigateur refuse l'accès au micro. Le jeu marche sans."); }
  demander({ t: 'etatJ', micro: !!monFlux }); majMicro();
}
function basculerMuet() { if (!monFlux) return micro(); muet = !muet; monFlux.getAudioTracks().forEach((t) => { t.enabled = !muet; }); demander({ t: 'etatJ', micro: !muet }); majMicro(); }
function majMicro() { for (const b of $$('.micro')) { b.setAttribute('aria-pressed', !!monFlux && !muet); b.querySelector('span').textContent = L(!monFlux ? (b.id === 'microJeu' ? 'Activer le micro' : 'Activer mon micro') : muet ? 'Micro coupé' : 'Micro ouvert'); } }
function appelerTous() { for (const [id, a] of appels) if (!salon.some((j) => j.id === id)) { a.close(); appels.delete(id); } if (monFlux && peer) for (const j of salon) if (j.id !== monId && !appels.has(j.id)) { const a = peer.call(j.id, monFlux); if (a) appels.set(j.id, a); } }
function voixRecue(id, flux) {
  voixFinie(id); const el = new Audio(); el.srcObject = flux; el.muted = true; el.play().catch(() => {}); // Chrome l'exige pour faire passer le flux dans Web Audio
  const s = new A.Source(moi.x, 1.6, moi.z, { ref: 2, pente: 1.9, gain: 1.5, rev: 0.5 }), n = A.contexte().createMediaStreamSource(flux); n.connect(s.entree); voix.set(id, { s, n, el, niv: A.niveau(n) });
}
function voixFinie(id) { const v = voix.get(id); if (v) { v.n.disconnect(); v.s.couper(); v.el.srcObject = null; voix.delete(id); } }
function sessionAudio(t) { try { if (navigator.audioSession) navigator.audioSession.type = t; } catch { /* iPhone ancien */ } } // permet le son même en mode silencieux

// ---------- Scène d'accueil et de salon ----------
let vitrine = null, figurants = new Map(), pretScene = false;
function planVitrine(monde) {
  const ab = monde === 'abysse', X = { manege: 'poulpe', roue: 'phare', fontaine: 'source', lampe: 'meduse', tente: 'rocher', stand: 'corail', arbre: 'algues', caisses: 'amphores', ballot: 'ancre', fleurs: 'etoiles' }, N = (c) => ab ? X[c] ?? c : c;
  const D = (type, x, z, r, rot, teinte = 0.1) => ({ type: N(type), x, z, r, rot, teinte }), reperes = [{ cle: 'enseigne', x: 0, z: -3.4, r: 1.2, rot: 0 }, { cle: N('manege'), x: -13, z: -13, r: 5.2, rot: 0.5 }, { cle: N('roue'), x: 12.5, z: -17, r: 2.9, rot: -0.35 }, { cle: N('fontaine'), x: 1, z: 22, r: 2.6, rot: 0 }];
  const decors = [D('lampe', -6.6, -1.2, 0.25, 2.8), D('lampe', 6.6, -1.2, 0.25, 0.3), D('tente', -10.5, -4, 2.75, 0.9, 0.5), D('stand', 10, -3.6, 1.9, -0.6, 0.5), D('arbre', -16, -2, 0.5, 1, 0.1), D('arbre', 16.5, -7, 0.5, 2, 0.1), D('arbre', 5.8, -9.5, 0.5, 2, 0.9), D('arbre', -6, -10, 0.5, 2, 0.45), D('caisses', 5.2, -2.9, 0.95, 0.5), D('ballot', -5.2, -3, 1, 0.4), D('fleurs', -3.4, -2.6, 0.01, 0), D('fleurs', 3.6, -2.4, 0.01, 2), D('lampe', 2.5, -13, 0.25, 0)];
  return { monde, reperes, decors, allees: [[reperes[0], reperes[3]], [reperes[0], reperes[1]], [reperes[0], reperes[2]]], centre: reperes[0], etang: { x: 0, z: 99, r: 1 }, obstacles: [] };
}
async function monterVitrine() {
  if (partie || !pretScene) return; const monde = opts.monde; if (vitrine?.monde0 === monde) return; if (V.charger) await V.charger(monde); if (partie || opts.monde !== monde) return; demonterVitrine(); vitrine = V.construire(planVitrine(monde), { cloture: false }); vitrine.monde0 = monde; R.scene.add(vitrine.monde); R.U.uVue.value = 27; R.U.uMer.value = 0; document.body.classList.remove('noir'); document.body.dataset.monde = monde; majFigurants(); cadrer();
}
function demonterVitrine() { if (!vitrine) return; R.scene.remove(vitrine.monde); vitrine.liberer(); vitrine = null; figurants.forEach((f) => R.scene.remove(f)); figurants.clear(); R.cam.clearViewOffset(); }
function majFigurants() {
  if (!vitrine) return; const l = $('#salon.actif') ? salon : [];
  for (const [id, f] of figurants) if (!l.some((j) => j.id === id && j.c === f.c)) { R.scene.remove(f); figurants.delete(id); }
  l.forEach((j, k) => { let f = figurants.get(j.id); if (!f) { f = V.bonhomme(COUL[j.c], j.nom, j.i, opts.monde === 'abysse'); f.c = j.c; f.userData.salut = 1.6; f.userData.etiq.scale.multiplyScalar(0.8); f.userData.etiq.position.y = 2.72; figurants.set(j.id, f); R.scene.add(f); } if (f.i !== undefined && f.i !== j.i) f.userData.cri = 0.9; f.i = j.i; f.userData.instrument(j.i); if (j.pret && !f.pret) f.userData.salut = 1.6; f.pret = j.pret; const n = l.length; f.position.set((k - (n - 1) / 2) * 1.5, 0, -0.6 + Math.abs(k - (n - 1) / 2) * 0.12); f.rotation.y = Math.PI + (k - (n - 1) / 2) * 0.1; });
}
function cadrer() { // place l'enseigne ou les joueurs dans la partie libre de l'écran
  if (!vitrine) return; const L = innerWidth, H = innerHeight, s = $('#salon.actif'), bloc = (s ? $('#salon .panneau') : $('#accueil .billet')).getBoundingClientRect(), cote = !s && bloc.right < L * 0.62;
  const z = cote ? { x: bloc.right, y: 0, w: L - bloc.right, h: H } : { x: 0, y: s ? 64 : 0, w: L, h: Math.max(140, bloc.top - (s ? 64 : 0)) }, n = Math.max(3, salon.length), c = s ? { w: Math.max(n * 1.55 + 0.6, 5), h: 3.3, y: 1.45, z: -0.6 } : { w: 9.4, h: 6.2, y: 3.3, z: -3.4 };
  const t = Math.tan(R.cam.fov * Math.PI / 360), D = Math.max(c.h / (2 * t * z.h / H), c.w / (2 * t * (L / H) * z.w / L)); R.cam.position.set(0, s ? 1.7 : 2.1, c.z + D); R.cam.rotation.set(Math.atan2(c.y - R.cam.position.y, D), 0, 0); R.cam.setViewOffset(L, H, L / 2 - (z.x + z.w / 2), H / 2 - (z.y + z.h / 2), L, H); vitrine.base = { x: 0, y: R.cam.position.y };
}

// ---------- Partie ----------
let maMain = null;
async function demarrer(m) {
  if ($('#regles').open) $('#regles').close();
  const monde = m.opts.monde; if (V.charger) await V.charger(monde); nettoyer(); demonterVitrine(); opts = { ...m.opts, variante: m.variante };
  const p = plan(m.graine, monde), pts = departs(p, m.joueurs.length), w = V.construire(p); R.scene.add(w.monde); A.lieu(monde); document.body.dataset.monde = monde;
  const joueurs = m.joueurs.map((j, i) => ({ ...j, x: pts[i][0], z: pts[i][1], tx: pts[i][0], tz: pts[i][1], cap: 0, tcap: 0, bouge: 0, bocaux: 1, y: p.H(pts[i][0], pts[i][1]), ys: p.H(pts[i][0], pts[i][1]) }));
  partie = { p, w, joueurs, monde, variante: m.opts.variante, debut: performance.now(), contacts: new Set(), traces: joueurs.map(() => []), traceC: [], rates: {}, rateListe: [], fonds: [], S: null, objets: new Map(), struct: new Map(), bulles: [], cables: [], trav: [0, 0, 0, 0], ctl: null, oreilles: null, effet: null, petits: new Set() };
  for (const j of joueurs) if (j.id !== monId) { if (!j.bernard) { j.corps = V.bonhomme(COUL[j.c], j.nom, j.i, monde === 'abysse'); R.scene.add(j.corps); j.pieds = new A.Source(j.x, 0.1, j.z, { ref: 1.2, pente: 2, gain: 0.45, rev: 0.3 }); } j.src = new A.Source(j.x, 1.4, j.z, { ref: 5, pente: 0.8 }); }
  const je = joueurs.find((j) => j.id === monId); Object.assign(moi, { x: je.x, z: je.z, cap: hasard(m.graine + joueurs.indexOf(je))() * 6.28, tang: 0, mort: false, traitre: false, discret: false, porte: null, bocaux: 1, y: je.y, vy: 0, rail: null, ressort: 0, sur: [je.x, je.z], tombe: false, grapA: 0 }); altitude = je.y;
  for (const o of p.reperes) if (o.son) { const s = new A.Source(o.x, o.y, o.z, { ref: 3, pente: 0.9, gain: o.son.gain, portee: o.son.portee }); if (o.son.boucle) s.jouer(o.cle, { boucle: true }); else s.proch = 4 + Math.random() * o.son.toutes[0]; partie.fonds.push({ s, o }); }
  if (opts.controleur) { const c = partie.ctl = { g: V.controleur(monde), but: null, x: 999, z: 999, cap: 0, pas: 0, s: new A.Source(999, 1.5, 999, { ref: 3.5, pente: 1.3, rev: 0.7 }) }; c.g.visible = false; R.scene.add(c.g); }
  maMain = V.main(COUL[je.c], je.i); R.cam.add(maMain); R.cam.clearViewOffset(); R.U.uVue.value = VUES[opts.vue]; R.U.uMer.value = 0; partie.cible = V.cible(); partie.cible.visible = false; R.scene.add(partie.cible); document.body.classList.toggle('noir', opts.vue === 'noir'); document.body.classList.remove('fantome', 'traitre', 'discret'); $('#maVignette').src = vign['inst' + je.i];
  tientE = false; ecran('jeu'); $('#journal').innerHTML = ''; $('#effet').hidden = true; $('#clic').hidden = tactile; $('#machine').hidden = opts.mode !== 'machine'; dernierCri = -9e9;
  if (hote) partie.regles = new Regles({ p, joueurs, opts: { ...opts, variante: m.opts.variante }, diffuser, prive: (id, x) => id === monId ? recevoir(x) : invites.get(id)?.send(x), finir: clore });
  partie.orch = A.orchestre(); for (const j of joueurs) if (!j.bernard) j.mus = partie.orch.partie(j.i, j.id === monId ? null : j.src);
  $('#souvenir').classList.remove('la'); if (q.has('conte') || !q.has('test') && !mem.lire('conte7_' + monde, '')) setTimeout(() => partie?.w === w && !partie.banquet && lancerConte(), 60);
  construireAmis(); annoncer(opts.mode === 'machine' ? 'Réparez la Souffleuse' : 'Retrouvez-vous tous', opts.mode === 'machine' ? 'Il faut retrouver ses pièces. Attention où tu marches : la fumée cache des gouffres.' : 'Appelle, écoute la réponse, marche vers le son');
  if (opts.controleur) setTimeout(() => partie?.w === w && !moi.mort && annoncer('Le Contrôleur est réveillé', 'Il est aveugle et marche vers le bruit, même au-dessus du vide. Ne bouge plus, ou grimpe.'), 59000); document.body.classList.remove('troue');
}
function nettoyer() {
  if (!partie) return; R.scene.remove(partie.w.monde); partie.w.liberer(); if (maMain) R.cam.remove(maMain); maMain = null; A.volumeAmbiance(+mem.lire('amb4', 0));
  partie.joueurs.forEach((j) => { if (j.corps) R.scene.remove(j.corps); if (!j.parti) j.src?.couper(); j.pieds?.couper(); }); partie.fonds.forEach((f) => f.s.couper()); partie.objets.forEach((o) => R.scene.remove(o)); partie.struct.forEach((o) => R.scene.remove(o)); if (partie.fil) R.scene.remove(partie.fil); partie.cables.forEach((c) => R.scene.remove(c.g)); if (partie.cible) R.scene.remove(partie.cible); partie.bulles.forEach((b) => b && R.scene.remove(b)); if (partie.ctl) { R.scene.remove(partie.ctl.g); partie.ctl.s.couper(); } partie.petits.forEach((s) => s.couper()); partie.orch?.couper(); if (partie.banquet) { R.scene.remove(partie.banquet.table); if (partie.banquet.chaise) R.scene.remove(partie.banquet.chaise); } document.body.classList.remove('fantome', 'traitre', 'discret'); partie = null; document.body.classList.remove('conte');
}
const loin = (d) => d < 8 ? 'tout près' : d < 20 ? 'proche' : d < 40 ? 'assez loin' : 'loin';
// Son joué une fois à un endroit fixe
function ici(nom, x, z, o = {}, y = 1.2) { const P = partie, s = new A.Source(x, y, z, { ref: 4, pente: 0.9, ...o }); P.petits.add(s); const b = s.jouer(nom, { v: o.v ?? 1, vitesse: o.vitesse ?? 1 }); setTimeout(() => { if (P.petits.delete(s)) s.couper(); }, (b.buffer.duration / (o.vitesse ?? 1)) * 1000 + 600); }
function recevoirCri(j, de) { // `de` : appel venu d'ailleurs (Bernard, ou le traître qui imite)
  const P = partie, x = de ? de[0] : j.x, z = de ? de[1] : j.z; if (P.variante === 'retard' && j.id !== monId) setTimeout(() => partie === P && crier(j, x, z, true), 8000); else crier(j, x, z, !!de);
}
function crier(j, x, z, fixe) {
  const cle = A.INSTRUMENTS[j.i].cle, o = oreille(), d = Math.hypot(x - o.x, z - o.z), moiMeme = j.id === monId; if (j.mort && !moiMeme && !moi.mort && d > 12) return; // un fantôme ne s'entend que de tout près
  A.effacer(); j.criA = performance.now(); j.mot = null; const v = j.mort ? 0.3 : 1;
  if (moiMeme) A.direct(cle, 0.28 * v); else { if (fixe) ici(cle, x, z, { ref: 5, pente: 0.8, v }); else j.src.jouer(cle, { v }); if (j.corps && !fixe) j.corps.userData.cri = 1; j.criD = loin(d); }
  if (!moiMeme) sousTitre('cri', `<img src="${vign['inst' + j.i]}" alt="">`, `${j.nom} t'appelle`);
  const el = $(`[data-ami="${CSS.escape(j.id)}"]`); if (el) { el.classList.remove('crie'); void el.offsetWidth; el.classList.add('crie'); } majAmis();
}
function appeler() { if (!partie || partie.banquet || performance.now() - dernierCri < 1500) return; dernierCri = performance.now(); demander({ t: 'cri' }); const b = $('#cri'); b.classList.remove('charge'); void b.offsetWidth; b.classList.add('charge'); }

// ---------- Machine, objets, Contrôleur, étrangetés ----------
function oreille() { const o = partie.oreilles; if (o) { if (performance.now() < o.fin) { const j = partie.joueurs.find((x) => x.id === o.id); if (j && !j.parti) return j; } partie.oreilles = null; } return moi; }
function effet(titre, texte, s) { partie.effet = { titre, texte, fin: performance.now() + s * 1000 }; majEffet(); }
function majEffet() { const e = partie?.effet, r = e ? Math.ceil((e.fin - performance.now()) / 1000) : 0; $('#effet').hidden = r <= 0; if (r > 0) $('#effet').innerHTML = `<b>${esc(L(e.titre))}</b><span>${esc(L(e.texte))}</span><i>${r}</i>`; }
const qui = (j) => j.id === monId ? 'Tu as' : `<b>${esc(j.nom)}</b> a`;
function evenement(m, j) {
  const P = partie, toi = m.id === monId, E = P.p.etabli;
  if (m.t === 'objets') majObjets(m.S);
  if (m.t === 'travail') P.trav = m.v;
  if (m.t === 'role') { moi.traitre = true; document.body.classList.add('traitre'); setTimeout(() => partie === P && annoncer('Tu es le traître', 'Le Contrôleur te laisse tranquille. Fais composter tous les autres.'), 4200); }
  if (m.t === 'geste' && j) { if (m.g === 'prendre') { toi ? A.direct('prendre', 0.3) : ici('prendre', j.x, j.z, { v: 0.7 }); } else if (m.g === 'pose') { ici('poser', j.x, j.z, { ref: 4 }); journal(`${pastille(j)}<span>${qui(j)} posé ${esc(NOMS[m.o])}</span>`); } else if (m.g === 'inserer') { ici('installe', 0, 0, { ref: 8 }); journal(`${pastille(j)}<span>${qui(j)} installé ${esc(NOMS[m.o])}</span>`); } else { ici(m.g === 'assemble' ? 'ranime' : 'poser', E.x, E.z, { ref: 5 }); journal(`${pastille(j)}<span>${qui(j)} ${m.g === 'assemble' ? 'assemblé' : 'rapporté'} ${esc(NOMS[m.o])}</span>`); } }
  if (m.t === 'reveil' && j) {
    const l = P.p.reperes.find((x) => x.cle === m.cle), ab = P.monde === 'abysse', n = P.S.reveils.length + (P.S.reveils.includes(m.cle) ? 0 : 1), tot = P.p.reperes.length - 2; ici('ranime', l.x, l.z, { ref: 7 });
    for (let k = 0; k < 14; k++) { const a = k / 14 * 6.28 + Math.random() * 0.3, gros = k % 5 === 4, r = l.r + (gros ? 5.5 : 1.8 + Math.random() * 2.4), x = l.x + Math.cos(a) * r, z = l.z + Math.sin(a) * r; if (!gros || degage(P.p, x, z, 1) && !surAllee(P.p, x, z, 2.5)) P.w.planter(gros ? (ab ? 'algues' : 'arbre') : ab ? (k % 2 ? 'etoiles' : 'corail') : 'fleurs', x, z, gros ? 0.7 : ab && k % 2 === 0 ? 0.4 : 1, k * 0.12); }
    const o = P.S.objets.find((x) => x.i === m.i); if (o) P.indice = { i: m.i, fin: performance.now() + 45000 };
    $('#souvenir').innerHTML = `<b>${esc(L(l.nom))}<i>${n}/${tot}</i></b><p>${esc(L(SOUVENIRS[m.cle]))}</p>${o ? `<span>${esc(L(toi ? `Tu aperçois ${NOMS[o.t]}. Suis la flèche.` : `${j.nom} aperçoit ${NOMS[o.t]}. Suis la flèche.`))}</span>` : ''}`; $('#souvenir').classList.add('la'); clearTimeout(P.tSouv); P.tSouv = setTimeout(() => $('#souvenir').classList.remove('la'), 11000); journal(`${pastille(j)}<span>${qui(j)} réveillé ${esc(article(l))}</span>`);
  }
  if (m.t === 'coup') sousTitre('coup', `<img src="${vign.m_rouage}" alt="">`, m.m ? 'La Souffleuse démarre' : 'On assemble à l\'établi'); if (m.t === 'coup') m.m ? ici('manivelle', 0, 0, { ref: 8 }) : ici('marteau', E.x, E.z, { ref: 6 });
  if (m.t === 'troue' && j) { if (P.ctl) P.ctl.g.userData.frappe = 0.35; j.troue = true; if (toi) { document.body.classList.add('troue'); A.direct('pince', 0.8); annoncer('Il t\'a attrapé', 'Ton billet est troué. La prochaine fois, tu meurs. Éloigne-toi.'); } journal(`${pastille(j)}<span>${toi ? 'Ton billet est troué' : `Le billet de <b>${esc(j.nom)}</b> est troué`}</span>`); }
  if (m.t === 'repeche' && j) { j.x = j.tx = m.x; j.z = j.tz = m.z; j.ys = j.y = P.p.H(m.x, m.z); if (toi) { remonter(m.x, m.z); moi.fige = performance.now() + 900; A.direct('tampon', 0.5); if (!moi.traitre) { document.body.classList.add('troue'); annoncer('Tu es tombé', 'Tu remontes, pour cette fois. La prochaine chute te tue.'); } } }
  if (m.t === 'grap' && j && !toi && j.corps) lancerCable([j.x, (j.ys ?? j.y) + 1.2, j.z], m.b, () => [j.x, (j.ys ?? j.y) + 1.2, j.z]);
  if (m.t === 'mort' && j) { j.mort = true; j.porte = null; j.bocaux ??= 1; if (P.ctl && !m.chute) P.ctl.g.userData.frappe = 0.35; if (toi) { if (m.chute) remonter(...(moi.sur ?? [moi.x, moi.z])); moi.mort = true; moi.discret = false; document.body.classList.add('fantome'); A.direct('tampon', 0.8); annoncer(m.chute ? 'Tu es tombé. Tu es mort.' : 'Tu es mort', P.joueurs.filter((x) => !x.bot && !x.bernard).length > 1 ? 'Un ami peut te ranimer : il doit porter ton billet à l\'établi.' : ''); } else { ici('tampon', j.x, j.z, { ref: 9 }); j.corps?.userData.fantome(true); annoncer(m.chute ? `${j.nom} est tombé dans le vide` : `${j.nom} est mort`, m.chute ? 'Son billet est resté au bord. Porte-le à l\'établi pour le ranimer.' : 'Son billet est par terre. Porte-le à l\'établi pour le ranimer.'); } journal(`${pastille(j)}<span>${toi ? (m.chute ? 'Tu es tombé dans le vide' : 'Tu es mort') : `<b>${esc(j.nom)}</b> ${m.chute ? 'est tombé dans le vide' : 'est mort'}`}</span>`); majAmis(); }
  if (m.t === 'ranime' && j) { j.mort = false; if (toi) { moi.mort = false; moi.x = E.x * 0.8; moi.z = E.z * 0.8; document.body.classList.remove('fantome', 'troue'); } else { Object.assign(j, { x: E.x * 0.8, z: E.z * 0.8, tx: E.x * 0.8, tz: E.z * 0.8 }); j.corps?.userData.fantome(false); } ici('ranime', E.x, E.z, { ref: 8 }); annoncer(toi ? 'Tu es revenu' : `${j.nom} est de retour`, toi ? 'Un ami t\'a ranimé' : ''); majAmis(); }
  if (m.t === 'bulle' && j) { j.bocaux = m.b; ici('bulle', j.x, j.z, { v: 0.8 }); if (toi) { moi.bocaux = m.b; if (m.e === 'souffle') { document.body.classList.remove('troue'); effet('Un bol d\'air', 'Ton billet est réparé', 6); } const a = P.joueurs.find((x) => x.id === m.a); if (m.e === 'oreilles' && a) { P.oreilles = { id: a.id, fin: performance.now() + 20000 }; A.direct('oreilles', 0.3); effet('Oreilles échangées', `Tu entends depuis les oreilles de ${a.nom}`, 20); } if (m.e === 'bocal') effet('Un bocal de plus', 'Enferme un son dedans, il sortira plus tard', 5); if (m.e === 'silence') effet('Silence', 'Le Contrôleur ne t\'entend plus', 15); if (m.e === 'eclaircie') { P.clair = performance.now() + 16000; if (m.i) P.indice = { i: m.i, fin: performance.now() + 20000 }; effet('Éclaircie', 'On voit loin, et une pièce se montre', 16); } if (m.e === 'ressort') { moi.ressort = performance.now() + 25000; effet('Grand souffle', 'Tu sautes deux fois et demie plus haut', 25); } } }
  if (m.t === 'oreilles') { const a = P.joueurs.find((x) => x.id === m.a[monId]); if (a) { P.oreilles = { id: a.id, fin: performance.now() + 20000 }; A.direct('oreilles', 0.3); effet('Oreilles échangées', `Tu entends depuis les oreilles de ${a.nom}`, 20); } }
  if (m.t === 'ouvre') { sousTitre('bocal', `<img src="${vign.bocal}" alt="">`, 'Un bocal s\'ouvre'); ici('bocalOuvre', m.x, m.z); const b = m.son && A.decoder(m.son); setTimeout(() => partie === P && ici(b || A.INSTRUMENTS[m.a].cle, m.x, m.z, { ref: 6, pente: 0.8, v: 1.1 }), 260); }
  if (m.t === 'echo') { sousTitre('echo', '', 'Une voix volée dans le brouillard'); const b = A.decoder(m.s); if (b) ici(b, m.x, m.z, { ref: 4, pente: 0.9, vitesse: 0.94 }); }
}
function majObjets(S) {
  const P = partie; P.S = S; const la = new Set(), je = P.joueurs.find((x) => x.id === monId), mettre = (cle, t, x, z, f) => { la.add(cle); let g = P.objets.get(cle); if (!g) { g = f ? f() : V.objet(t); P.objets.set(cle, g); R.scene.add(g); } g.position.set(x, g.userData.y0 ?? P.p.H(x, z), z); return g; };
  for (const j of P.joueurs) { const o = S.objets.find((x) => x.q === j.id); j.porte = o?.t ?? null; j.corps?.userData.porter(j.porte); } if (moi.porte !== je.porte) { moi.porte = je.porte; maMain?.userData.tenir(moi.porte ?? 'inst' + je.i); }
  for (const o of S.objets) if (!o.q) mettre('o' + o.i, o.t, o.x, o.z).userData.t = o.t; for (const b of S.bocaux) mettre('b' + b.i, 'bocal', b.x, b.z);
  S.etabli.forEach((t, k) => { const a = P.p.etabli.rot, u = -0.35 + k * 0.5 - 0.1, g = mettre('e' + t, t, P.p.etabli.x + Math.cos(a) * u + Math.sin(a) * 0.15, P.p.etabli.z - Math.sin(a) * u + Math.cos(a) * 0.15); g.userData.pose = true; g.userData.y0 = 1.03; g.position.y = 1.03; });
  for (const [k, g] of P.objets) if (!la.has(k)) { R.scene.remove(g); P.objets.delete(k); } S.faits.forEach((t, k) => P.w.machine?.poser(k, t)); const ls = new Set(S.struct.map((q) => q.i)); for (const q of S.struct) if (!P.struct.has(q.i)) { const g = q.m === 'corde' ? V.corde(q.a, q.b) : V.echelle(q.a, q.b); P.struct.set(q.i, g); R.scene.add(g); } for (const [i, g] of P.struct) if (!ls.has(i)) { R.scene.remove(g); P.struct.delete(i); if (moi.rail) moi.rail = null; }
  S.bulles.forEach((b, i) => { const g = P.bulles[i]; if (!b) { if (g) R.scene.remove(g); P.bulles[i] = null; } else if (!g) { P.bulles[i] = V.bulle(); P.bulles[i].position.set(b[0], P.p.H(b[0], b[1]), b[1]); R.scene.add(P.bulles[i]); } }); majMachine();
}
function majMachine() {
  const S = partie?.S; if (!S || opts.mode !== 'machine') return; const p = (t) => S.etabli.includes(t) ? 'la' : S.objets.some((o) => o.t === t && o.q) ? 'main' : '';
  const h = S.besoin.map((m) => { const f = S.faits.includes(m), pret = S.objets.some((o) => o.t === m); return `<div class="${f ? 'fait' : pret ? 'pret' : ''}" title="${esc(NOMS[m])}">${f || pret ? `<img src="${vign[m]}" alt="${esc(NOMS[m])}">` : RECETTES[m].map((t) => `<img class="${p(t)}" src="${vign[t]}" alt="${esc(NOMS[t])}">`).join('<i>+</i>')}</div>`; }).join(''); if ($('#machine').innerHTML !== h) $('#machine').innerHTML = h;
}
// Ce qu'il faut faire maintenant, en une phrase
const ETAPES = ['Trouver', 'Assembler', 'Installer', 'Démarrer'];
function objectif() {
  const P = partie, S = P.S, p = P.p; if (moi.mort) return { t: 'Tu es mort', s: `Un ami peut te ranimer : il doit porter ton billet à l'établi. ${tactile ? 'Bouton Message' : 'Touche 1'} : lui dire où il est.`, k: -1 };
  if (opts.mode !== 'machine' || !S) return { t: 'Retrouvez-vous tous', s: tactile ? 'Appelle, écoute qui répond, marche vers le son.' : 'Touche A pour appeler. Écoute qui répond, marche vers le son.', k: -1 };
  if (moi.traitre) return { t: 'Fais tuer les autres', s: 'Attire le Contrôleur vers eux, ou regarde-les tomber. Si la Souffleuse repart, tu perds.', k: -1 };
  const o = moi.porte, E = tactile ? 'le bouton' : 'E', m = paire(S.etabli); if (o === 'billet') return { t: 'Porte le billet à l\'établi', s: `Puis maintiens ${E} : ton ami revient.`, k: -1, v: p.etabli };
  if (o?.startsWith('m_')) return { t: `Porte ${NOMS[o]} à la Souffleuse`, s: `Elle est au centre. Appuie sur ${E} pour l'installer.`, k: 2, v: p.centre };
  const ind = P.indice && performance.now() < P.indice.fin && S.objets.find((x) => x.i === P.indice.i && !x.q);
  if (moi.rail?.t === 'corde') return { t: 'Avance le long de la corde', s: tactile ? 'Pousse le manche vers l\'avant. Sauter : lâcher, et tomber.' : 'Avance et recule normalement. Espace : lâcher, et tomber.', k: 0 };
  if (o === 'echelle') return { t: 'Tu portes une échelle', s: `Face au vide ou à un rocher, ${E} pour la poser. Tout le monde peut s'en servir.`, k: 0 };
  if (o === 'corde') return { t: 'Tu portes une corde', s: S.objets.find((x) => x.q === monId)?.anc ? `Va de l'autre côté, puis ${E} pour la tendre.` : `${E} pour l'attacher en hauteur. Puis tends-la jusqu'en face.`, k: 0 };
  if (o) return { t: `Porte ${NOMS[o]} à l'établi`, s: 'C\'est là qu\'on assemble les pièces, deux par deux.', k: 1, v: p.etabli };
  if (S.faits.length === S.besoin.length) return { t: 'Tous à la Souffleuse !', s: `Seul, on n'a pas la force. Maintenez ${E} en même temps.${P.joueurs.some((j) => j.bot) ? ' Trouve au moins un ami : appelle.' : ''}`, k: 3, v: p.centre };
  if (m) return { t: `Assemble ${NOMS[m]}`, s: `Les deux pièces sont sur l'établi. Maintiens ${E}.`, k: 1, v: p.etabli };
  const l = S.objets.filter((x) => !x.q && estPiece(x)).map((x) => ({ x, d: Math.hypot(x.x - moi.x, x.z - moi.z) })).sort((a, b) => a.d - b.d)[0]; if (!l) return { t: 'Aide tes amis', s: 'Ils portent les dernières pièces. Retrouve-les à l\'établi.', k: 0, v: p.etabli };
  if (l.x.t.startsWith('m_')) return { t: `Ramasse ${NOMS[l.x.t]}`, s: 'Il faut l\'installer sur la Souffleuse.', k: 2, v: l.x };
  if (ind) { const li = lieu(p, ind.x, ind.z); return { t: `Va chercher ${NOMS[ind.t]}`, s: `La fumée s'est écartée un instant${li ? `, près ${li.le}` : ''}.`, k: 0, v: ind }; }
  const r = lieu(p, l.x.x, l.x.z), ou = { falaise: ', en haut d\'un rocher', ilot: ', de l\'autre côté du vide' }[l.x.ou] ?? '', ss = `${NOMS[l.x.t]}${ou}${r ? `, près ${r.le}` : ou ? `, vers ${article(vers(p, l.x.x, l.x.z))}` : ''}`; if (l.d < 30) return { t: `${NOMS[l.x.t][0].toUpperCase() + NOMS[l.x.t].slice(1)} est tout près`, s: l.x.ou === 'falaise' ? 'En haut du rocher. Grappin, échelle, ou monte sur un ami accroupi.' : l.x.ou === 'ilot' ? 'De l\'autre côté du vide. Grappin, échelle ou corde.' : 'Suis la flèche. Les pièces brillent dans l\'herbe.', k: 0, v: l.x };
  return { t: 'Trouve une pièce de la Souffleuse', s: `La plus proche : ${ss}. Suis les panneaux, ou réveille un lieu.`, k: 0, c: l.d < 45 ? ['Chaud', 2] : l.d < 75 ? ['Tiède', 1] : ['Froid', 0] };
}
function majObjectif() {
  const o = objectif(), pl = (id, t) => { const e = $(id); if (e.textContent !== t) e.textContent = t; }; pl('#titre', L(eau(o.t))); pl('#sous', L(eau(o.s))); $('#temp').hidden = !o.c; if (o.c) { pl('#temp', L(o.c[0])); $('#temp').dataset.n = o.c[1]; }
  const et = $('#etapes'); et.hidden = o.k < 0; if (o.k >= 0 && et.dataset.k !== String(o.k)) { et.dataset.k = o.k; et.innerHTML = ETAPES.map((e, i) => `<li class="${i === o.k ? 'ici' : ''}">${i + 1}. ${L(e)}</li>`).join(''); }
  const f = $('#fleche'); f.hidden = !o.v; if (o.v) { const dx = o.v.x - moi.x, dz = o.v.z - moi.z, c = Math.cos(moi.cap), s = Math.sin(moi.cap); f.querySelector('svg').style.transform = `rotate(${Math.atan2(dx * c - dz * s, -(dx * s + dz * c))}rad)`; pl('#fleche b', `${Math.max(0, Math.round(Math.hypot(dx, dz) - (o.v.r || 0)))} m`); }
}
// Sous-titres : chaque son important dit qui le fait
const sts = new Map(); function sousTitre(cle, img, t, rouge) { const u = $('#sons'); let e = sts.get(cle); if (!e) { e = { li: document.createElement('li') }; sts.set(cle, e); u.append(e.li); } const h = `${img}<span>${esc(L(t))}</span>`; if (e.h !== h) { e.h = h; e.li.innerHTML = h; } e.li.classList.toggle('rouge', !!rouge); clearTimeout(e.m); e.m = setTimeout(() => { e.li.remove(); sts.delete(cle); }, 3200); }

// ---------- L'orchestre : chaque joueur a sa partie, elle se joue quand il est avec quelqu'un ----------
// Le Contrôleur approche d'un groupe : tout le monde pose son instrument
const danger = (g) => { const c = partie.ctl?.but; return !!c && c[3] < 3 && g.some((j) => Math.hypot(j.x - c[0], j.z - c[1]) < (partie.chut ? 30 : 25)); };
function majOrchestre() {
  const P = partie; if (!P.orch) return; const js = presents(P), g = P.banquet ? [js] : groupes(js), je = P.joueurs.find((j) => j.id === monId), mien = g.find((l) => l.includes(je)), tous = js.length > 1 && g.length === 1;
  for (const j of P.joueurs) { if (!j.mus) continue; const gr = g.find((l) => l.includes(j)), n = gr?.length ?? 0; j.mus.regler(P.banquet ? (j.bernard || j.parti ? 0 : 1) : n > 1 && !danger(gr) ? 1 : 0); } const chut = !P.banquet && mien?.length > 1 && danger(mien); if (chut && !P.chut) sousTitre('orch', '<i class="rond"></i>', 'Chut ! L\'orchestre se tait', true); P.chut = chut; P.orch.tambour(P.banquet || !chut && (mien?.length ?? 0) >= Math.min(3, js.length) && mien?.length > 1 ? 1 : 0);
  const n = mien?.length ?? 0; if (n !== P.nOrch) { if (n > 1 && n > (P.nOrch ?? 0) && !P.banquet) sousTitre('orch', mien.map((j) => `<img src="${vign['inst' + j.i]}" alt="">`).join(''), tous ? 'L\'orchestre est au complet' : `Vous jouez à ${n}`); P.nOrch = n; }
}
// ---------- L'ouverture : la fable, en quatre plans dans le vrai décor ----------
const FABLE = {
  foire: ['Cette machine s\'appelle la Souffleuse. Réparée, elle chasse la fumée. Il lui manque des pièces.', 'Lui, c\'est le Contrôleur. Il est aveugle et marche vers le bruit. S\'il t\'attrape deux fois, tu meurs.', 'Ici, c\'était une fête foraine. Elle marchait au charbon, et la fumée a tout recouvert.', 'Trouve tes amis. Trouvez les pièces. Réparez la Souffleuse ensemble.', 'Pour le charbon, on a creusé des gouffres. La fumée les cache. Si tu tombes, tu meurs.', 'Trouve tes amis. Vous gagnez quand vous êtes tous ensemble.'],
  abysse: ['Cette machine s\'appelle la Souffleuse. Réparée, elle rend l\'eau claire. Il lui manque des pièces.', 'Lui, c\'est le Contrôleur. Il est aveugle et marche vers le bruit. S\'il t\'attrape deux fois, tu meurs.', 'Ici, c\'était une fête foraine. Elle a brûlé tant de charbon que la mer est montée dessus.', 'Trouve tes amis. Trouvez les pièces. Réparez la Souffleuse ensemble.', 'Pour le charbon, on a creusé des gouffres. L\'eau trouble les cache. Si tu tombes, tu meurs.', 'Trouve tes amis. Vous gagnez quand vous êtes tous ensemble.'],
};
function lancerConte() { const P = partie, F = FABLE[P.monde]; P.conte = { t0: performance.now(), k: -1, l: [2, 4, ...(opts.mode === 'machine' ? [0] : []), ...(P.ctl ? [1] : []), 3].map((k) => [k, F[k === 3 && opts.mode !== 'machine' ? 5 : k]]) }; document.body.classList.add('conte'); $('#annonce').classList.remove('la'); $('#clic').hidden = true; mem.ecrire('conte7_' + P.monde, 1); }
function finirConte() { const P = partie; if (!P?.conte || performance.now() - P.conte.t0 < 500) return; P.conte = null; R.U.uMer.value = 0; document.body.classList.remove('conte'); R.cam.add(maMain); $('#clic').hidden = tactile || document.pointerLockElement === toile; }
function pointLibre(x, z, r) { for (let k = 0; k < 24; k++) { const a = k * 2.4 + 0.7, X = x + Math.cos(a) * r, Z = z + Math.sin(a) * r; if (Math.abs(partie.p.H(X, Z) - partie.p.H(x, z)) < 0.9 && degage(partie.p, X, Z, 0.7) && degage(partie.p, (X + x) / 2, (Z + z) / 2, 0.2)) return [X, Z]; } return [x + r, z]; }
function animerConte(now, dt) {
  const P = partie, C = P.conte, p = P.p, t = Math.max(0, now - C.t0) / 1000, DUR = 6, k = Math.floor(t / DUR); if (k >= C.l.length) { C.t0 = -1e9; return finirConte(); } const u = t / DUR - k, [plan0, txt] = C.l[k], s = (now - P.debut) / 1000, a = p.centre.rot, f = [Math.sin(a), Math.cos(a)];
  if (k !== C.k) { C.k = k; R.cam.remove(maMain); $('#conteur p').textContent = L(txt); $('#conteur').classList.remove('la'); void $('#conteur').offsetWidth; $('#conteur').classList.add('la'); R.U.uVue.value = plan0 === 0 ? 10 : 12; R.U.uMer.value = 0;
    if (plan0 === 1) { const l = p.decors.find((o) => ['lampe', 'meduse'].includes(o.type)), [x, z] = pointLibre(l.x, l.z, 1.9), [cx, cz] = pointLibre(x, z, 4.6); C.o = { x, z, cx, cz }; P.ctl.g.position.set(x, p.H(x, z), z); P.ctl.g.rotation.y = Math.atan2(-(cx - x), -(cz - z)); P.ctl.g.visible = true; }
    if (plan0 === 2) { const o = ['manege', 'roue', 'carillon', 'epave', 'phare', 'baleine'].map((c) => p.reperes.find((r) => r.cle === c)).find(Boolean) ?? p.reperes[2], v = p.allees.find(([, b]) => b === o)?.[0] ?? p.centre, l = Math.hypot(v.x - o.x, v.z - o.z) || 1; C.o = { x: o.x, z: o.z, dx: (v.x - o.x) / l, dz: (v.z - o.z) / l, r: o.r }; }
    if (plan0 === 4) { const g = p.passages.find((x) => x.rives && x.type === 'pont') ?? p.passages.find((x) => x.rives), a1 = g.rives[0]; C.o = { x: a1[0], z: a1[2], dx: g.dir[0], dz: g.dir[1], w: Math.hypot(g.rives[1][0] - a1[0], g.rives[1][2] - a1[2]) }; }
    if (plan0 === 3) { const j = P.joueurs.find((q) => q.corps) ?? { x: moi.x, z: moi.z }, [cx, cz] = pointLibre(j.x, j.z, 4.4); C.o = { x: j.x, z: j.z, cx, cz }; if (j.corps) { j.corps.position.set(j.x, p.H(j.x, j.z), j.z); j.corps.rotation.y = Math.atan2(-(cx - j.x), -(cz - j.z)) + 0.5; j.corps.visible = true; j.corps.userData.etiq.material.opacity = 0; C.j = j; } } }
  const H = p.H, viser = (x, y, z, X, Y, Z) => { y += p.HC(x, z); Y += p.HC(X, Z); R.cam.position.set(x, y, z); R.cam.rotation.set(Math.atan2(Y - y, Math.hypot(X - x, Z - z)), Math.atan2(-(X - x), -(Z - z)), 0); R.cam.updateMatrixWorld(); }, o = C.o, l = (g) => 1 - u * g;
  if (plan0 === 0) { const d = 15 - u * 3, c = -3 + u * 5; R.U.uVue.value = 11 + u * 7; viser(f[0] * d + f[1] * c, 2, f[1] * d - f[0] * c, 0, 3.1, 0); }
  else if (plan0 === 1) { viser(o.x + (o.cx - o.x) * l(0.18), 1.15, o.z + (o.cz - o.z) * l(0.18), o.x, 2.2, o.z); if (u > 0.55 && !C.troue) { C.troue = 1; P.ctl.g.userData.frappe = 0.35; A.direct('pince', 0.25); } P.ctl.g.updateMatrixWorld(); P.ctl.g.userData.animer(dt, s, 0, R.cam); }
  else if (plan0 === 2) { const d = o.r + 9 - u * 2.5, c = -2 + u * 4; R.U.uVue.value = 22 - u * 8; viser(o.x + o.dx * d - o.dz * c, 2, o.z + o.dz * d + o.dx * c, o.x, 2.6, o.z); }
  else if (plan0 === 4) { const d = -1.9 + u * 1.2, c = 2.8; R.U.uVue.value = 34 - u * 12; R.U.uMer.value = 30 * Math.max(0, 1 - Math.max(0, u - 0.18) * 1.7) ** 2; viser(o.x + o.dx * d - o.dz * c, 2.1, o.z + o.dz * d + o.dx * c, o.x + o.dx * (o.w * 0.5) - o.dz * 1.2, -4.5 + u * 1.5, o.z + o.dz * (o.w * 0.5) + o.dx * 1.2); }
  else { viser(o.x + (o.cx - o.x) * (1 + u * 0.5), 1.6, o.z + (o.cz - o.z) * (1 + u * 0.5), o.x, 1.3, o.z); R.U.uVue.value = 12 - u * 5; if (C.j) { C.j.corps.updateMatrixWorld(); if (u > 0.3 && !C.cri) { C.cri = 1; C.j.corps.userData.cri = 1.2; A.direct(A.INSTRUMENTS[C.j.i].cle, 0.16); } C.j.corps.userData.animer(dt, s, 0, R.cam); } }
  P.w.animer(s, R.cam.position.x, R.cam.position.z); R.dessiner();
}
// Sous l'eau, la fumée devient eau trouble et bulles
const eau = (t) => (partie?.monde ?? opts.monde) !== 'abysse' ? t : t.replace(/en fumée/g, 'en bulles').replace("la fumée cache", "l'eau trouble cache").replace('La fumée les cache', "L'eau trouble les cache").replace("L'air redevient clair", "L'eau redevient claire").replace("l'air redeviendra clair", "l'eau redeviendra claire").replace('peut chasser la fumée', "peut rendre l'eau claire").replace('et la fumée a tout recouvert', 'et la mer est montée dessus').replace("La fumée s'est écartée", "L'eau s'est éclaircie").replace("dans la fumée qui s'écarte", "dans l'eau qui s'éclaircit").replace("La fumée s'en va", "L'eau s'éclaircit").replace('Fumée chassée en', 'Eau éclaircie en').replace('Elle chassera la fumée.', "Elle éclaircira l'eau.").replace('perdues dedans', 'au fond').replace('éclaircit la fumée', "éclaircit l'eau").replace('La fumée l', "L'eau trouble l").replace('souffler la fumée', 'remuer la vase');
// ---------- Le banquet : tout le monde à table devant la machine ----------
function banqueter(m) {
  const P = partie, p = P.p, a = p.centre.rot, f = { x: Math.sin(a), z: Math.cos(a) }, c = { x: f.z, z: -f.x }, js = P.joueurs.filter((j) => !j.parti), n = js.length, pos = (d, k) => [f.x * d + c.x * k, f.z * d + c.z * k];
  P.finie = true; P.banquet = { t0: performance.now() + (opts.mode === 'machine' ? 10500 : 0), env: opts.mode === 'machine' ? performance.now() : 0, a, pos, n, m }; if (P.cible) P.cible.visible = false; moi.mort = false; document.body.classList.remove('fantome', 'noir', 'discret', 'troue'); $('#danger').style.opacity = 0; P.w.machine.marche = true; P.w.machine.p = 1; R.cam.remove(maMain); P.objets.forEach((o) => R.scene.remove(o)); P.bulles.forEach((b) => b && R.scene.remove(b));
  const t = P.banquet.table = V.banquet(); t.position.set(...((q) => [q[0], 0, q[1]])(pos(8, 0))); moi.rail = null; P.struct.forEach((g, i) => { const q = P.S.struct.find((x) => x.i === i); if (q && Math.hypot(q.a[0], q.a[2]) < 26) g.visible = false; }); t.rotation.y = a; R.scene.add(t);
  js.forEach((j, k) => { const [x, z] = pos(6.75, (k - (n - 1) / 2) * 1.42); if (!j.corps) { if (j.bernard) { const e = V.chaise(j.nom, COUL[j.c]); e.position.set(x, 0, z); e.rotation.y = a; R.scene.add(e); P.banquet.chaise = e; return; } j.corps = V.bonhomme(COUL[j.c], j.nom, j.i, P.monde === 'abysse'); R.scene.add(j.corps); } const u = j.corps.userData; u.fantome(!!j.mort); u.porter(null); j.corps.visible = true; j.corps.position.set(x, 0, z); j.corps.rotation.y = a + Math.PI; u.etiq.material.opacity = 1; u.salut = 2.5; });
  if (P.ctl) { const [x, z] = pos(4.6, (n / 2 + 0.4) * 1.42 + 0.9); P.ctl.g.position.set(x, 0, z); P.ctl.g.rotation.y = a + Math.PI - 0.5; P.ctl.g.visible = true; }
  const ab = P.monde === 'abysse'; for (let k = 0; k < 44; k++) { const cote = k % 2 ? 1 : -1, loin = k % 3 === 0, lat = cote * (loin ? 8.5 + Math.random() * 9 : 6 + Math.random() * 9), d = loin ? -4 + Math.random() * 16 : 5 + Math.random() * 10, [x, z] = pos(d, lat); if (!loin || degage(p, x, z, 1)) P.w.planter(loin ? (ab ? (k % 2 ? 'corail' : 'algues') : 'arbre') : ab ? 'etoiles' : 'fleurs', x, z, loin ? 0.95 : 1.1, 1.5 + k * 0.13); } P.w.machine.marche = true;
  if (P.banquet.env) { P.w.clair(); $('#banquet').classList.add('envol'); $('#titreB').textContent = L('La Souffleuse repart\u00a0!'); $('#sousB').textContent = L(eau('L\'air redevient clair.')); ecran('banquet'); majOrchestre(); setTimeout(() => partie === P && titreBanquet(P, n), 10500); } else titreBanquet(P, n);
}
function titreBanquet(P, n) {
  $('#banquet').classList.remove('envol'); majOrchestre(); $('#titreB').textContent = L('À table !'); $('#sousB').textContent = L(P.joueurs.some((j) => j.bernard) ? `Vous étiez ${n - 1}. La chaise de Bernard est vide.` : P.ctl ? 'Même le Contrôleur est invité.' : 'Vous êtes tous là.'); ecran('banquet');
}
function animerBanquet(now, dt) {
  if (now < partie.banquet.t0) return animerEnvol(now, dt); const P = partie, B = P.banquet, t = (now - B.t0) / 1000, s = (now - P.debut) / 1000, T = Math.tan(R.cam.fov * Math.PI / 360), A0 = innerWidth / innerHeight, large = Math.max(3.6, B.n * 0.71 + (A0 < 0.8 ? 0.7 : 1.9)), D = Math.max(large / (T * A0), 5.2) + Math.max(0, 5 - t) * 0.9, o = Math.sin(t * 0.18) * 0.9, [x, z] = B.pos(8 + D, o);
  V.aube(P.monde, B.env ? 0.9 : Math.max(0, Math.min(0.9, (t - 1.2) / 7))); R.U.uVue.value += ((B.env ? 120 : Math.max(44, D * 2.4)) - R.U.uVue.value) * (1 - Math.exp(-dt * 0.45)); R.cam.position.set(x, 2.3 + D * 0.07, z); R.cam.rotation.set(-0.02 - 0.07 + (A0 < 0.8 ? 0.03 : 0.05), B.a + Math.atan2(o, D) * 0.9, 0); R.cam.updateMatrixWorld();
  P.joueurs.forEach((j, i) => { if (!j.corps || j.parti) return; const u = j.corps.userData, b = (t / 0.9 + i * 0.37) % 4; if (b < 1.6) u.cri = Math.max(u.cri, 0.3); j.corps.updateMatrixWorld(); u.animer(dt, s, 0, R.cam); j.corps.position.y = 0.42 + Math.abs(Math.sin(t * Math.PI / 0.9 + i)) * 0.09; });
  B.table.updateMatrixWorld(); B.table.userData.animer?.(s); B.chaise?.updateMatrixWorld(); B.chaise?.userData.animer?.(s); if (P.ctl) { P.ctl.g.updateMatrixWorld(); P.ctl.g.userData.animer(dt, s, 0, R.cam); P.ctl.g.rotation.z = Math.sin(t * Math.PI / 0.9) * 0.05; }
  P.w.animer(s, x, z); R.dessiner();
}
// La Souffleuse repart : on monte au-dessus d'elle et tout le pays apparaît
function animerEnvol(now, dt) {
  const P = partie, B = P.banquet, u = Math.min(1, (now - B.env) / 10000), s = (now - P.debut) / 1000, e = u * u * (3 - 2 * u), c = Math.max(0, Math.min(1, (u - 0.12) / 0.6)), cl = c * c * (3 - 2 * c), d = 9 + 34 * e, an = B.a + 0.5 - 1.5 * e, x = Math.sin(an) * d, z = Math.cos(an) * d, y = 2.4 + 27 * e;
  R.U.uVue.value = 13 + 122 * cl * cl; R.U.uMer.value = 46 * cl; V.aube(P.monde, 0.9 * cl); R.cam.position.set(x, y, z); R.cam.rotation.set(Math.atan2(3 - y - 3 * e, d) * (1 - 0.18 * e), an, 0); R.cam.updateMatrixWorld();
  P.joueurs.forEach((j) => { if (j.corps && !j.parti) { j.corps.updateMatrixWorld(); j.corps.userData.animer(dt, s, 0, R.cam); } }); B.table.updateMatrixWorld(); B.table.userData.animer?.(s); B.chaise?.updateMatrixWorld(); B.chaise?.userData.animer?.(s); if (P.ctl) { P.ctl.g.updateMatrixWorld(); P.ctl.g.userData.animer(dt, s, 0, R.cam); } P.w.animer(s, x, z); R.dessiner();
}
let tientE = false, enregistre = 0;
function agir(d) { if (!partie || d === tientE || d && moi.rail) return; if (d) { const a = action(partie.p, partie.S, moiJ(), opts.mode); if (a?.a === 'accrocher') return accrocher(a.c); } tientE = d; demander({ t: 'agir', d }); }
function bocal() {
  if (!partie || partie.banquet || moi.mort || enregistre) return; if (partie.S?.bocaux.some((b) => b.q === monId)) return demander({ t: 'ouvrir' }); if (moi.bocaux < 1) return effet('Plus de bocal', 'Marche dans une bulle pour en trouver', 4);
  const P = partie, poser = (s) => { moi.bocaux--; A.direct('bocalPose', 0.4); demander({ t: 'bocal', s }); journal('<span>Ton bocal est posé. Rappuie pour l\'ouvrir à distance.</span>'); }; if (!monCarnet || muet) { A.direct(A.INSTRUMENTS[P.joueurs.find((j) => j.id === monId).i].cle, 0.12); return poser(null); }
  enregistre = 1; effet('Parle dans le bocal', 'Ta voix restera dedans', 3); setTimeout(() => { enregistre = 0; if (partie === P && !moi.mort && monCarnet) poser(monCarnet.prendre(3)); }, 3000);
}
function volerVoix(now) { // seulement si l'hôte a activé l'option, affichée à tous dans le salon
  if (!opts.voleur || !monCarnet || muet || now - dernVoix < 400) return; dernVoix = now; const P = partie; if (parle()) P.parole = (P.parole || 0) + 1; if (P.parole >= 3 && now > (P.vole || 0)) { P.parole = 0; P.vole = now + 20000; setTimeout(() => partie === P && monCarnet && demander({ t: 'voix', s: monCarnet.prendre(2.5) }), 700); }
}
const moiJ = () => ({ id: monId, x: moi.x, z: moi.z, y: moi.y, cap: moi.cap, mort: moi.mort, bas: moi.discret });
function majAction() {
  const a = moi.rail ? null : action(partie.p, partie.S, moiJ(), opts.mode), el = $('#agir'), t = partie.trav; el.hidden = !a; if (!a) return;
  if (a.a === 'reveiller') { moi.souf = tientE ? Math.min(1, (moi.souf || 0) + 0.035) : 0; } else moi.souf = 0; const v = a.a === 'demarrer' ? t[1] : a.a === 'reveiller' ? moi.souf : a.tenir ? t[0] : 0, x = a.a === 'demarrer' && t[2] < t[3] && tientE ? `Il manque des bras : ${t[2]} sur ${t[3]}` : a.x; if (el.dataset.x !== x) { el.dataset.x = x; el.querySelector('span').textContent = L(x); el.querySelector('kbd').textContent = a.tenir ? L('Maintiens E') : 'E'; el.classList.toggle('faible', !!a.faible); } el.style.setProperty('--p', `${v * 100}%`);
}
function envoyerMot(k) { if (!partie || performance.now() - dernierMot < 1200) return; dernierMot = performance.now(); demander({ t: 'mot', k, l: k === 0 ? ouSuisJe() : undefined }); $('#mots').classList.remove('ouvert'); }

// ---------- Commandes ----------
const touches = new Set(); let joy = null, regard = null;
addEventListener('keydown', (e) => {
  if (e.target.matches('input,select')) return; touches.add(e.code); if (!partie) return;
  if (['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.code)) e.preventDefault(); if (e.repeat) return;
  if (partie.conte) return finirConte(); if (e.code === 'Space') sauter(); if (e.code === 'KeyQ') appeler(); if (e.code === 'KeyE') agir(true); if (e.key === 'n' || e.key === 'N') basculerMusique(); if (e.code === 'KeyR') lancerGrappin(); if (e.code === 'KeyC') { moi.discret = !moi.discret; } if (e.code === 'KeyF' && moi.traitre) demander({ t: 'faux' }); if (e.code === 'KeyM' || e.key === 'm') basculerMuet(); const n = ['Digit1', 'Digit2', 'Digit3', 'Digit4', 'Digit5'].indexOf(e.code); if (n >= 0) envoyerMot(n);
});
addEventListener('keyup', (e) => { touches.delete(e.code); if (e.code === 'KeyE') agir(false); }); addEventListener('blur', () => { touches.clear(); agir(false); });
for (const [n, d] of [['pointerdown', true], ['pointerup', false], ['pointercancel', false], ['pointerleave', false]]) $('#agir').addEventListener(n, () => agir(d)); $('#agir').addEventListener('contextmenu', (e) => e.preventDefault()); $('#faux').onclick = () => demander({ t: 'faux' });
const toile = $('#vue'), hors = (e) => e.target.closest('#conteur,button,input,label,select,details,dialog,#clic a');
$('#jeu').addEventListener('contextmenu', (e) => e.preventDefault());
$('#jeu').addEventListener('mousedown', (e) => { if (!partie || tactile || hors(e)) return; if (e.button === 2) return lancerGrappin(); if (e.button) return; if (document.pointerLockElement !== toile) { try { toile.requestPointerLock()?.catch?.(() => {}); } catch { /* refusé : les flèches suffisent */ } } else appeler(); });
document.addEventListener('pointerlockchange', () => { $('#clic').hidden = tactile || document.pointerLockElement === toile; });
document.addEventListener('mousemove', (e) => { if (document.pointerLockElement === toile) tourner(e.movementX * 0.0022, e.movementY * 0.0022); });
function tourner(a, b) { moi.cap -= a * sens; moi.tang = Math.max(-0.9, Math.min(1.1, moi.tang - b * sens)); }
$('#jeu').addEventListener('touchstart', (e) => { if (hors(e)) return; for (const t of e.changedTouches) if (t.clientX < innerWidth / 2 && !joy) { joy = { id: t.identifier, x0: t.clientX, y0: t.clientY, x: 0, y: 0 }; const m = $('#manche'); m.style.left = t.clientX + 'px'; m.style.top = t.clientY + 'px'; m.classList.add('la'); } else if (!regard) regard = { id: t.identifier, x: t.clientX, y: t.clientY }; e.preventDefault(); }, { passive: false });
$('#jeu').addEventListener('touchmove', (e) => { for (const t of e.changedTouches) { if (joy?.id === t.identifier) { const dx = t.clientX - joy.x0, dy = t.clientY - joy.y0, l = Math.hypot(dx, dy), k = Math.min(1, 56 / (l || 1)); joy.x = dx * k / 56; joy.y = dy * k / 56; joy.fond = l > 74; $('#manche i').style.transform = `translate(${dx * k}px,${dy * k}px)`; } if (regard?.id === t.identifier) { tourner((t.clientX - regard.x) * 0.0062, (t.clientY - regard.y) * 0.004); regard.x = t.clientX; regard.y = t.clientY; } } if (!hors(e)) e.preventDefault(); }, { passive: false });
for (const n of ['touchend', 'touchcancel']) $('#jeu').addEventListener(n, (e) => { for (const t of e.changedTouches) { if (joy?.id === t.identifier) { joy = null; $('#manche').classList.remove('la'); $('#manche i').style.transform = ''; } if (regard?.id === t.identifier) regard = null; } });
$('#cri').onclick = appeler; $('#ouvrirMots').onclick = () => $('#mots').classList.toggle('ouvert'); $$('[data-mot]').forEach((b) => { b.onclick = () => envoyerMot(+b.dataset.mot); }); $('#pause').onclick = () => { $('#clic').hidden = !$('#clic').hidden; }; $('#reprendre').onclick = () => { if (tactile) $('#clic').hidden = true; else try { toile.requestPointerLock()?.catch?.(() => { $('#clic').hidden = true; }); } catch { $('#clic').hidden = true; } };

let hauteur = 1.65, avant = performance.now(), foulee = 0, dernEtouffe = 0, dernHud = 0, lents = 0, vus = 0;
let altitude = 0;
function sauter() { if (!partie || partie.banquet || moi.mort) return; if (moi.rail) { moi.rail = null; moi.vy = 3; return; } if (moi.y > solA(moi.x, moi.z) + 0.04) return; moi.vy = performance.now() < moi.ressort ? 9.6 : 5.7; moi.y += 0.05; if (performance.now() < moi.ressort) A.direct('bulle', 0.25, false, 0.8); }
// Hauteur de ce sur quoi on peut être posé : terrain, caisses, ponts, et la tête d'un ami accroupi (courte échelle)
function solA(x, z) {
  const P = partie; let h = P.p.H(x, z); if (moi.mort) return P.p.HC(x, z);
  for (const o of P.p.obstacles) if (o.h) { const t = o.y0 + o.h; if (t > h && moi.y >= t - 0.22 && Math.hypot(x - o.x, z - o.z) < o.r + 0.12) h = t; }
  for (const o of [...P.p.ponts, ...(P.S?.struct ?? [])]) if (o.m === 'pont') { const dx = o.b[0] - o.a[0], dz = o.b[2] - o.a[2], l = dx * dx + dz * dz, k = ((x - o.a[0]) * dx + (z - o.a[2]) * dz) / l; if (k < -0.04 || k > 1.04) continue; if (Math.hypot(x - o.a[0] - dx * k, z - o.a[2] - dz * k) > (o.l ?? 0.62)) continue; const t = o.a[1] + (o.b[1] - o.a[1]) * Math.max(0, Math.min(1, k)) + 0.1; if (t > h && moi.y >= t - 0.6) h = t; }
  for (const j of P.joueurs) if (j.id !== monId && j.bas && !j.mort && !j.parti) { const t = (j.y ?? 0) + 1.25; if (t > h && moi.y >= t - 0.3 && Math.hypot(x - j.x, z - j.z) < 0.55) h = t; }
  return h;
}
// Sur une pente trop raide, on glisse jusqu'en bas
// Le vide est-il sous ce point, sans pont ni échelle ?
const surVide = (x, z) => { const p = partie.p; return p.H(x, z) < p.dessus(x, z) - 0.35 && solA(x, z) < p.dessus(x, z) - 0.35; };
function remonter(x, z) { const H = partie.p.H(x, z); Object.assign(moi, { x, z, y: H, vy: 0, rail: null, tombe: false, chute: -99 }); altitude = H; }
function surveiller() { // retient le dernier endroit sûr, et déclare la chute
  if (moi.mort) return; const p = partie.p; if (!moi.rail && moi.vy === 0 && !p.bord(moi.x, moi.z, 0.7)) moi.sur = [moi.x, moi.z];
  if (!moi.rail && !moi.tombe && moi.y < p.dessus(moi.x, moi.z) - 9) { moi.tombe = performance.now(); demander({ t: 'chute', x: moi.sur?.[0], z: moi.sur?.[1] }); } else if (moi.tombe && performance.now() - moi.tombe > 2500) moi.tombe = false;
}
function glisser(dt) { if (moi.rail || moi.mort || moi.vy !== 0 || moi.discret && partie.p.bord(moi.x, moi.z, 1.2)) return; const H = partie.p.H, e = 0.3, gx = (H(moi.x + e, moi.z) - H(moi.x - e, moi.z)) / (2 * e), gz = (H(moi.x, moi.z + e) - H(moi.x, moi.z - e)) / (2 * e), g = Math.hypot(gx, gz); if (g < 1.25 || moi.y > H(moi.x, moi.z) + 0.06) return; const v = 2.6 * dt; moi.x -= gx / g * v; moi.z -= gz / g * v; moi.y = Math.min(moi.y, solA(moi.x, moi.z) + 0.02); }
function tomber(dt) {
  glisser(dt); surveiller(); if (moi.rail) return; const h = solA(moi.x, moi.z); if (moi.mort) { moi.y = h; moi.vy = 0; return; }
  if (moi.vy > 0 || moi.y > h + (moi.vy === 0 ? 0.42 : 0.001)) { const av = moi.y; moi.vy -= 15 * dt; moi.y += moi.vy * dt; moi.chute = Math.max(moi.chute ?? -99, av); if (moi.vy <= 0 && moi.y <= h) { const d = (moi.chute ?? h) - h; moi.y = h; moi.vy = 0; moi.chute = -99; if (!moi.discret || d > 1.6) { A.direct(A.pas(solSous(moi.x, moi.z)), d > 2 ? 0.09 : 0.03); demander({ t: 'bond' }); } if (d > 2) moi.sonne = performance.now() + Math.min(900, d * 170); } } else { moi.y = h; moi.vy = 0; }
}
// Accroché à un câble ou sur une échelle : on avance le long d'une ligne
function accrocher(c) { const d = Math.hypot(c.a[0] - moi.x, c.a[2] - moi.z) < Math.hypot(c.b[0] - moi.x, c.b[2] - moi.z), a = d ? c.a : c.b, b = d ? c.b : c.a, l = Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]); moi.rail = { t: 'corde', a, b, u: 0.3 / l, l, v: 0 }; moi.discret = false; moi.vy = 0; agirFin(); }
// ---------- Grappin : on vise, on tire, on se fait hisser ----------
const GRAP = 3000;
function viser(now) {
  const P = partie, p = P.p, pret = !moi.mort && !P.conte && !(moi.rail && moi.rail.t === 'grappin') && !moi.tombe; P.vise = pret ? viserGrappin(p, moi.x, moi.y + hauteur, moi.z, moi.cap, moi.tang) : null; const ok = !!P.vise && now > moi.grapA;
  P.cible.visible = ok; if (ok) { P.cible.position.set(...P.vise.o); P.cible.lookAt(R.cam.position); const d = R.cam.position.distanceTo(P.cible.position); P.cible.scale.setScalar(0.5 + d * 0.09); } const v = $('#visee'); v.classList.toggle('ok', ok); v.hidden = moi.mort; $('#grap').classList.toggle('ok', ok);
}
function lancerGrappin() {
  if (!partie || partie.banquet || partie.conte || moi.mort || moi.rail?.t === 'grappin') return; const now = performance.now(); if (now < moi.grapA) return; viser(now); const q = partie.vise; if (!q) return sousTitre('grap', '<i class="rond"></i>', 'Rien à accrocher par là');
  moi.grapA = now + GRAP; const a = [moi.x, moi.y, moi.z], l = Math.max(2, Math.hypot(q.b[0] - a[0], q.b[1] - a[1], q.b[2] - a[2])); moi.rail = { t: 'grappin', a, b: q.b, u: 0, l, att: 0.16 }; moi.discret = false; moi.vy = 0; A.direct('barreau', 0.08, false, 0.7); demander({ t: 'grap', b: q.o.map((v) => +v.toFixed(2)) }); lancerCable(null, q.o, () => [moi.x - Math.sin(moi.cap) * 0.45 + Math.cos(moi.cap) * 0.25, moi.y + hauteur - 0.35, moi.z - Math.cos(moi.cap) * 0.45 - Math.sin(moi.cap) * 0.25], moi.rail);
}
function lancerCable(a, b, de, rail) { const g = V.grappin(); R.scene.add(g); partie.cables.push({ g, b, de, rail, t0: performance.now() }); }
function majCables(now) { const P = partie; P.cables = P.cables.filter((c) => { const t = (now - c.t0) / 1000; if (c.rail ? moi.rail !== c.rail : t > 1.1) { R.scene.remove(c.g); return false; } const a = c.de(), k = Math.min(1, t / 0.16); c.g.userData.tendre(a, a.map((v, i) => v + (c.b[i] - v) * k)); return true; }); }
function agirFin() { tientE = true; agir(false); }
function surRail(dt, dx, dz, s, c) {
  const r = moi.rail, f = [r.b[0] - r.a[0], r.b[1] - r.a[1], r.b[2] - r.a[2]], p = (u) => [r.a[0] + f[0] * u, r.a[1] + f[1] * u, r.a[2] + f[2] * u];
  if (r.t === 'grappin') { r.att -= dt; if (r.att > 0) return; moi.bouge = moi.course = true; r.u = Math.min(1, r.u + 13 * dt / r.l); const q = p(r.u), m = 1 - (1 - r.u) ** 2; moi.x = q[0]; moi.z = q[2]; moi.y = Math.max(r.a[1] + f[1] * m + Math.sin(Math.PI * r.u) * 1.2, partie.p.H(q[0], q[2])); if (r.u >= 1) { moi.rail = null; moi.vy = 0; moi.y = Math.max(r.b[1], partie.p.H(moi.x, moi.z)); moi.chute = -99; A.direct(A.pas(solSous(moi.x, moi.z)), 0.05); } return; }
  // sur une corde, on avance à la main, dans le sens où l'on regarde
  if (r.t === 'corde') { const h = Math.hypot(f[0], f[2]) || 1, w = (-s * f[0] - c * f[2]) / h, sens2 = Math.abs(w) < 0.12 ? (r.sens ?? 1) : Math.sign(w); r.sens = sens2; const av = -dz * sens2, pe = f[1] / r.l * Math.sign(av || 1), but = av * (moi.course ? 5 : 3.4) * (1 - Math.max(-0.5, Math.min(0.5, pe * 1.6))); r.v += (but - r.v) * Math.min(1, dt * 7); r.u += r.v * dt / r.l; moi.bouge = Math.abs(av) > 0.15; foulee += Math.abs(r.v) * dt; const q = p(Math.max(0, Math.min(1, r.u))); moi.x = q[0]; moi.z = q[2]; moi.y = q[1] - 2.25 + Math.sin(foulee * 3) * 0.035; if (r.u >= 1 || r.u <= 0) { const k = r.u >= 1 ? 1 : -1; moi.x += f[0] / h * 0.6 * k; moi.z += f[2] / h * 0.6 * k; if (partie.p.vide(moi.x, moi.z)) { moi.x = q[0]; moi.z = q[2]; } moi.rail = null; moi.vy = 0; moi.chute = -99; moi.y = Math.max(moi.y, partie.p.H(moi.x, moi.z)); } return; }
  const wx = dx * c + dz * s, wz = -dx * s + dz * c, n = Math.hypot(f[0], f[2]) || 1, av = (wx * f[0] + wz * f[2]) / n; moi.bouge = Math.abs(av) > 0.15; r.u += av * (moi.course ? 3 : 2.2) * dt / r.l; foulee += Math.abs(av) * dt * 2.4; if (foulee > 1) { foulee = 0; A.direct('barreau', 0.07, false, 0.9 + Math.random() * 0.2); }
  if (r.u >= 1) { moi.x = r.b[0] + f[0] / n * 0.45; moi.z = r.b[2] + f[2] / n * 0.45; moi.y = Math.max(r.b[1], partie.p.H(moi.x, moi.z)); moi.rail = null; moi.vy = 0; } else if (r.u <= 0) { moi.x = r.a[0] - f[0] / n * 0.4; moi.z = r.a[2] - f[2] / n * 0.4; moi.y = partie.p.H(moi.x, moi.z); moi.rail = null; moi.vy = 0; } else { const q = p(r.u); moi.x = q[0]; moi.z = q[2]; moi.y = q[1]; }
}
// On grimpe une échelle simplement en marchant dedans
function prendreEchelle(wx, wz) { for (const o of partie.S?.struct ?? []) { if (o.m !== 'mur') continue; const fx = o.b[0] - o.a[0], fz = o.b[2] - o.a[2], n = Math.hypot(fx, fz) || 1, av = (wx * fx + wz * fz) / n, l = Math.hypot(fx, o.b[1] - o.a[1], fz); if (av > 0.5 && Math.hypot(o.a[0] - moi.x, o.a[2] - moi.z) < 0.95 && Math.abs(o.a[1] - moi.y) < 0.8) { moi.rail = { t: 'mur', a: o.a, b: o.b, u: 0.01, l }; return true; } if (av < -0.5 && Math.hypot(o.b[0] - moi.x, o.b[2] - moi.z) < 0.9 && Math.abs(o.b[1] - moi.y) < 0.8) { moi.rail = { t: 'mur', a: o.a, b: o.b, u: 0.99, l }; return true; } } return false; }
function bouger(dt) {
  const T = (...k) => k.some((c) => touches.has(c)) ? 1 : 0; let dx = T('KeyD') - T('KeyA'), dz = T('KeyS', 'ArrowDown') - T('KeyW', 'ArrowUp'); moi.cap += (T('ArrowLeft') - T('ArrowRight')) * 2 * dt; if (joy) { dx = joy.x; dz = joy.y; }
  const l = Math.hypot(dx, dz), s = Math.sin(moi.cap), c = Math.cos(moi.cap); if (moi.rail) { moi.course = !!T('ShiftLeft', 'ShiftRight') || !!joy?.fond; return surRail(dt, l > 1 ? dx / l : dx, l > 1 ? dz / l : dz, s, c); }
  moi.bouge = l > 0.15 && !tientE && performance.now() > (moi.fige || 0); moi.course = !!T('ShiftLeft', 'ShiftRight') || !!joy?.fond; if (moi.course && moi.bouge) moi.discret = false; if (joy) moi.discret = l < 0.6; else if (tactile && !moi.accroupi) moi.discret = false; if (!moi.bouge) return;
  const e = partie.p.etang, eau = Math.hypot(moi.x - e.x, moi.z - e.z) < e.r, long = moi.porte === 'echelle', v = (moi.mort ? (moi.course ? 8 : 5.5) : moi.course ? (long ? 5 : moi.porte ? 5.6 : 6.6) : moi.discret ? 1.9 : 4) * (eau && !moi.mort ? 0.55 : 1) * (performance.now() < (moi.sonne || 0) ? 0.35 : 1) * (joy && moi.discret ? 1 : Math.min(1, l)) / l;
  const wx = dx * c + dz * s, wz = -dx * s + dz * c; if (!moi.mort && prendreEchelle(wx / l, wz / l)) return; const H = partie.p.H, total = v * l * dt, n = Math.max(1, Math.ceil(total / 0.14));
  const passe = (x, z) => { if (moi.mort) return true; if (moi.discret && moi.vy === 0 && surVide(x, z) && solA(x, z) < moi.y - 0.005) return false; const L1 = Math.hypot(x - moi.x, z - moi.z), y = solA(x, z); return y - moi.y <= (y > H(x, z) + 0.03 ? 0.34 : 0.015 + L1 * 1.05); }; // au-delà de 45 degrés, c'est une falaise
  for (let k = 0; k < n; k++) { const ax = wx * v * dt / n, az = wz * v * dt / n; if (passe(moi.x + ax, moi.z + az)) { moi.x += ax; moi.z += az; } else if (passe(moi.x + ax, moi.z)) moi.x += ax; else if (passe(moi.x, moi.z + az)) moi.z += az; else break; if (moi.vy === 0) { const y = solA(moi.x, moi.z); if (y > moi.y || moi.y - y < 0.3) moi.y = y; } }
  for (const o of partie.p.obstacles) { if (moi.mort || o.h && moi.y >= o.y0 + o.h - 0.22) continue; const a = moi.x - o.x, b = moi.z - o.z, d = Math.hypot(a, b), r = o.r + 0.4; if (d < r && d > 0) { const x = o.x + a / d * r, z = o.z + b / d * r; moi.x = x; moi.z = z; if (H(x, z) > moi.y && moi.vy === 0) moi.y = H(x, z); } }
  const d = Math.hypot(moi.x, moi.z); if (d > RAYON - 0.6) { moi.x *= (RAYON - 0.6) / d; moi.z *= (RAYON - 0.6) / d; }
  foulee += total; if (foulee > 1.8 && !moi.mort) { foulee = 0; if (moi.course) A.direct(A.pas(solSous(moi.x, moi.z)), 0.022, false, 0.9 + Math.random() * 0.2); }
}
function solSous(x, z) { const e = partie.p.etang; return Math.hypot(x - e.x, z - e.z) < e.r ? 'eau' : partie.monde === 'abysse' ? 'sable' : surAllee(partie.p, x, z) ? 'gravier' : 'herbe'; }

function image(now) {
  requestAnimationFrame(image); if (now - avant < (partie ? 15 : 31)) return; // 60 images/s en jeu, 30 au salon : évite de faire chauffer la machine
  const brut = now - avant, dt = Math.min(0.1, brut / 1000); avant = now; if (!partie) { if (vitrine && !$('#fin.actif')) { const t = now / 1000; R.cam.position.x = Math.sin(t * 0.25) * 0.35; vitrine.animer(t, 0, 0); figurants.forEach((f) => { f.updateMatrixWorld(); f.userData.animer(dt, t, 0, R.cam); }); R.dessiner(); } return; }
  if (decor !== 'papier' && R.qualite === 'beau' && !document.hidden && !q.has('test')) { vus++; if (brut > 36) lents++; if (vus > 240) { if (lents > 150) { R.regler('leger'); mem.ecrire('qualite', 'leger'); journal('Image allégée pour rester fluide'); } vus = lents = 0; } }
  if (partie.banquet) { animerBanquet(now, dt); return; }
  if (partie.conte) { animerConte(now, dt); return; }
  bouger(dt); tomber(dt); const s = (now - partie.debut) / 1000, P = partie, je = P.joueurs.find((j) => j.id === monId); Object.assign(je, { x: moi.x, z: moi.z, cap: moi.cap, bouge: allure(), mort: moi.mort, y: moi.y, bas: moi.discret && !moi.mort }); const O = oreille(), vueB = VUES[opts.vue] * (moi.mort ? 2 : now < (P.clair || 0) ? 2.8 : 1) * (moi.traitre ? 1.25 : 1) * (1 + 0.22 * (P.S?.faits.length ?? 0)) * (P.S?.reveils.some((c) => { const l = P.p.reperes.find((x) => x.cle === c); return Math.hypot(l.x - moi.x, l.z - moi.z) < l.r + 22; }) ? 1.7 : 1) * (moi.rail?.t === 'corde' ? 1.9 : 1 + 0.16 * Math.max(0, Math.min(5, moi.y - 0.6)) + 0.45 * Math.max(0, Math.min(1.3, moi.y - P.p.H(moi.x, moi.z)))); const fond = moi.mort ? 0 : P.p.dessus(moi.x, moi.z) - moi.y; if (fond > 1.5) R.U.uVue.value += (Math.max(3, 9 - fond) - R.U.uVue.value) * (1 - Math.exp(-dt * 9)); else R.U.uVue.value += (vueB - R.U.uVue.value) * (1 - Math.exp(-dt * 2.5)); R.U.uMer.value += ((P.S?.faits.length ?? 0) * 0.9 + (now < (P.clair || 0) ? 5 : 0) - R.U.uMer.value) * (1 - Math.exp(-dt * 1.2)); majCables(now);
  P.joueurs.forEach((j, i) => {
    if (j.id === monId || j.parti) return; if (j.bernard) { j.x = j.tx; j.z = j.tz; j.src.placer(j.x, j.z); return; }
    if (hote && j.bot && j.suit) { const a = P.joueurs.find((x) => x.id === j.suit), d = Math.hypot(a.x - j.x, a.z - j.z), vise = 1.6 + (i % 3) * 0.3; j.bouge = d > vise + 0.2 ? 2 : 0; if (j.bouge) { const k = Math.min(1, dt * 5.8 / d); j.tx = j.x + (a.x - j.x) * k; j.tz = j.z + (a.z - j.z) * k; j.x = j.tx; j.z = j.tz; } j.tcap = Math.atan2(-(a.x - j.x), -(a.z - j.z)); j.y = P.p.HC(j.x, j.z) + (P.p.vide(j.x, j.z) ? 0.7 : 0); }
    const k = 1 - Math.exp(-dt * 12); j.x += (j.tx - j.x) * k; j.z += (j.tz - j.z) * k; let dc = (j.tcap - j.cap) % 6.2832; if (dc > Math.PI) dc -= 6.2832; if (dc < -Math.PI) dc += 6.2832; j.cap += dc * k;
    const u = j.corps.userData, d = Math.hypot(j.x - moi.x, j.z - moi.z), dO = Math.hypot(j.x - O.x, j.z - O.z); if (j.bot) j.y = P.p.HC(j.x, j.z) + (P.p.vide(j.x, j.z) ? 0.7 : 0); j.ys = (j.ys ?? j.y) + (j.y - (j.ys ?? j.y)) * Math.min(1, dt * 14); j.corps.position.set(j.x, j.ys, j.z); j.corps.rotation.y = j.cap; j.corps.visible = d < R.U.uVue.value && d > 0.75; u.etiq.material.opacity = Math.max(0, Math.min(1, (R.U.uVue.value * 0.7 - d) / 2)); if (j.corps.visible) { j.corps.updateMatrixWorld(); u.animer(dt, s, j.bouge, R.cam); }
    if (j.bouge) { j.foulee = (j.foulee || 0) + dt * (j.bouge === 2 ? 3.1 : 1.95); if (j.foulee > 1) { j.foulee = 0; if (dO < 6 && j.bouge < 3 && !j.mort) j.pieds.jouer(A.pas(solSous(j.x, j.z)), { v: j.bouge === 2 ? 0.5 : 0.28, vitesse: 0.94 + Math.random() * 0.12 }); } }
    if (Math.abs(j.x - j.src.x) + Math.abs(j.z - j.src.z) > 0.01) { j.src.placer(j.x, j.z); j.pieds.placer(j.x, j.z); } voix.get(j.id)?.s.placer(j.x, j.z);
  });
  for (const f of P.fonds) if (f.s.proch && s > f.s.proch) { const [a, b] = f.o.son.toutes; f.s.proch = s + a + Math.random() * (b - a); f.s.jouer(f.o.cle); }
  for (const g of P.objets.values()) { const u = g.userData, d = Math.hypot(g.position.x - O.x, g.position.z - O.z); g.visible = Math.hypot(g.position.x - moi.x, g.position.z - moi.z) < R.U.uVue.value; if (g.visible) u.animer(s, u.pose); }
  const po = P.S?.objets.find((x) => x.q === monId); if (P.fil) { R.scene.remove(P.fil); P.fil = null; } if (po?.anc && now - (P.tFil || 0) > 0) { P.fil = V.corde(po.anc, [moi.x - Math.sin(moi.cap) * 0.5, moi.y + 1.25, moi.z - Math.cos(moi.cap) * 0.5]); P.fil.children[0].visible = false; R.scene.add(P.fil); } // la corde qu'on déroule derrière soi
  for (const g of P.bulles) if (g) { g.visible = Math.hypot(g.position.x - moi.x, g.position.z - moi.z) < R.U.uVue.value; if (g.visible) g.userData.animer(s); }
  const C = P.ctl; if (C?.but) {
    const [x, z, c, e] = C.but, k = C.x > 900 ? 1 : 1 - Math.exp(-dt * 9); const ax = C.x; C.x += (x - C.x) * k; C.z += (z - C.z) * k; let dc = (c - C.cap) % 6.2832; if (dc > Math.PI) dc -= 6.2832; if (dc < -Math.PI) dc += 6.2832; C.cap += dc * k; const d = Math.hypot(C.x - moi.x, C.z - moi.z), dO = Math.hypot(C.x - O.x, C.z - O.z);
    C.ys = (C.ys ?? 0) + (P.p.HC(C.x, C.z) - (C.ys ?? 0)) * Math.min(1, dt * 10); C.g.position.set(C.x, C.ys, C.z); C.g.rotation.y = C.cap; C.g.visible = d < R.U.uVue.value * 1.05; if (C.g.visible) { C.g.updateMatrixWorld(); C.g.userData.animer(dt, s, e === 1 ? 1 : 0, R.cam, e); } C.s.placer(C.x, C.z);
    if (e < 3 && s > C.pas) { C.n = (C.n || 0) + 1; if (e === 2) C.pas = s + 0.5; else { C.pas = s + (e === 1 ? 0.6 : 1.1); if (dO < 24) { C.s.jouer(A.pas('pasC'), { v: e === 1 ? 0.5 : 0.34, vitesse: 0.95 + Math.random() * 0.1 }); if (C.n % 2 === 0) C.s.jouer('pince', { v: 0.34, quand: 0.16 }); sousTitre('ctl', '<i class="rond"></i>', `Contrôleur ${dO < 8 ? 'tout près' : dO < 16 ? 'proche' : 'au loin'}`, dO < 16); } } }
    $('#danger').style.opacity = !moi.mort && !moi.traitre && e < 3 ? Math.max(0, Math.min(1, (13 - d) / 9)).toFixed(2) : 0;
  }
  if (P.w.machine) { P.w.machine.p = P.trav[1]; } volerVoix(now); if (now - (P.act || 0) > 70) { P.act = now; majAction(); majObjectif(); viser(now); if (!moi.mort && !moi.rail && moi.vy === 0 && opts.vue !== 'noir') { const sx = -Math.sin(moi.cap), sz = -Math.cos(moi.cap); if ([0.7, 1.4, 2.1].some((r) => surVide(moi.x + sx * r, moi.z + sz * r) && P.p.vide(moi.x + sx * r, moi.z + sz * r))) sousTitre('vide', '<i class="rond"></i>', 'Attention, le vide', true); } }
  A.oreilles(O.x, 1.6, O.z, moi.cap); if (now - dernEtouffe > 90) { dernEtouffe = now; A.etouffer(O.x, O.z, moi.cap, P.p.obstacles); }
  const pas = moi.bouge ? Math.sin(now * (moi.course ? 0.016 : 0.011)) : 0; hauteur += ((moi.discret ? 1.2 : moi.mort ? 2 : 1.65) - hauteur) * Math.min(1, dt * 7); altitude += (moi.y - altitude) * (moi.rail || moi.vy !== 0 ? 1 : 1 - Math.exp(-dt * 16)); R.cam.position.set(moi.x, hauteur + altitude + (moi.mort ? Math.sin(s * 1.4) * 0.08 : pas * 0.035), moi.z); R.cam.rotation.set(moi.tang, moi.cap, 0);
  if (opts.vue !== 'noir') { const c = Math.max(0, 1 - (now - dernierCri) / 900), l = innerWidth < innerHeight ? 0.06 : tactile ? 0.24 : 0.46; maMain.position.set(l - c * 0.14, -0.4 + c * 0.14 + Math.abs(pas) * 0.012 + Math.sin(s * 1.5) * 0.004, -0.72); maMain.rotation.set(c * 0.5 + Math.sin(now * 0.03) * c * 0.1, 0.25, 0); maMain.visible = !moi.mort; P.w.animer(s, moi.x, moi.z); R.dessiner(); }
  if (now - dernHud > 400) { dernHud = now; majHud(s); }
}

// ---------- Infos en jeu ----------
const pastille = (j) => `<i class="jeton" style="--c:${COUL[j.c]}"></i>`;
function construireAmis() { $('#amis').innerHTML = partie.joueurs.filter((j) => j.id !== monId).map((j) => `<li data-ami="${esc(j.id)}" style="--c:${COUL[j.c]}"><img src="${vign['inst' + j.i]}" alt="${A.INSTRUMENTS[j.i].nom}"><div><b>${esc(j.nom)}</b><span></span></div></li>`).join(''); majHud(0); }
function majAmis() {
  if (partie?.banquet) return; if (partie) majOrchestre();
  if (!partie) return; const js = partie.joueurs.filter((j) => !j.parti), g = groupes(presents(partie)), now = performance.now();
  for (const j of partie.joueurs) { if (j.id === monId) continue; const el = $(`[data-ami="${CSS.escape(j.id)}"]`); if (!el) continue; const mon = g.find((x) => x.includes(j)), avec = mon?.filter((x) => x !== j) ?? []; let t, e = '';
    if (j.parti) { t = 'parti'; e = 'parti'; } else if (j.mort) { t = 'mort, à ranimer'; e = 'mort'; } else if (avec.some((x) => x.id === monId)) { t = 'avec toi'; e = 'ici'; } else if (j.mot && now - j.motA < 9000) t = j.mot; else if (j.criA && now - j.criA < 45000) { const d = Math.round((now - j.criA) / 1000); t = `${d < 3 ? "t'appelle" : `a appelé il y a ${d} s`}${opts.aide ? `, ${j.criD}` : ''}`; } else t = A.INSTRUMENTS[j.i].nom; if (!e && avec.length && !(j.mot && now - j.motA < 9000)) t = `avec ${avec.map((x) => x.nom).join(', ')}`; if (j.porte && !e && !(j.mot && now - j.motA < 9000)) t = `porte ${NOMS[j.porte]}`;
    const sp = el.querySelector('span'); t = L(eau(t)); if (sp.textContent !== t) sp.textContent = t; el.classList.toggle('ici', e === 'ici'); el.classList.toggle('parti', e === 'parti' || e === 'mort'); el.classList.toggle('parle', (voix.get(j.id)?.niv() ?? 0) > 0.03); }
  const h = g.sort((a, b) => b.length - a.length).map((x) => `<span class="${x.some((j) => j.id === monId) ? 'moi' : ''}">${x.map(pastille).join('')}</span>`).join(''); if ($('#groupes').innerHTML !== h) $('#groupes').innerHTML = h; const S = partie.S; $('#compte').textContent = L(opts.mode === 'machine' && S ? `Pièces posées : ${S.faits.length} sur ${S.besoin.length}` : `${g[0]?.length > 1 ? g[0].length : 0} sur ${js.length} réunis`); $('#groupes').hidden = opts.mode === 'machine';
}
function majHud(s) { if (!partie) return; $('#chrono').textContent = mmss(s); const k = ouSuisJe(); $('#lieu').textContent = L(moi.mort ? 'Mort' : moi.discret ? 'À pas de loup' : k === '*allee' ? `Sur ${enAllee()}` : k === '*herbe' ? `Dans ${enHerbe()}` : k === 'falaise' ? 'En haut d\'un rocher' : k === 'vide' ? 'Au bord du vide' : 'Près ' + partie.p.reperes.find((r) => r.cle === k).le); $('#moiCarte').classList.toggle('parle', !muet && (monNiveau?.() ?? 0) > 0.03); majEffet(); document.body.classList.toggle('discret', moi.discret); const b = partie.S?.bocaux.some((x) => x.q === monId);  majAmis(); }
function journal(h) { const l = document.createElement('li'); l.innerHTML = L.html(eau(h)); const u = $('#journal'); u.append(l); while (u.children.length > 4) u.firstChild.remove(); setTimeout(() => l.classList.add('vieux'), 7000); setTimeout(() => l.remove(), 8000); }

// ---------- Écrans ----------
function ecran(n) { $$('.ecran').forEach((e) => e.classList.toggle('actif', e.id === n)); document.body.dataset.ecran = n; if (n !== 'jeu' && document.pointerLockElement) document.exitPointerLock(); if (n === 'accueil' || n === 'salon') { monterVitrine(); majFigurants(); cadrer(); } }
let tDire; function dire(t) { const d = $('#dire'); d.textContent = L(t); d.hidden = false; clearTimeout(tDire); tDire = setTimeout(() => { d.hidden = true; }, 5000); }
let tAnn; function annoncer(t, s = '') { const d = $('#annonce'); d.innerHTML = `${esc(L(eau(t)))}<small>${esc(L(eau(s)))}</small>`; d.classList.add('la'); clearTimeout(tAnn); tAnn = setTimeout(() => d.classList.remove('la'), 3800); }
const pseudo = () => $('#nom').value.trim() || 'Anonyme';
function majPings() { for (const e of $$('[data-ping]')) { const p = pings[e.dataset.ping]; e.textContent = p ? `${p} ms` : ''; e.classList.toggle('lent', p > 180); } }
function dessinerSalon() {
  $('#code').textContent = code || 'SOLO'; $('#codeT').hidden = $('#copier').hidden = !code; const je = salon.find((j) => j.id === monId), prets = salon.filter((j, i) => i && j.pret).length;
  $('#joueurs').innerHTML = Array.from({ length: MAX }, (_, k) => { const j = salon[k]; if (!j) return code ? `<li class="vide">${L('Place libre')}</li>` : ''; const et = [k === 0 && code && 'hôte', j.id === monId && 'toi', j.micro && 'micro', j.tel && 'téléphone'].filter(Boolean).map((x) => L(x)).join(', '); return `<li style="--c:${COUL[j.c]}"><img src="${vign['inst' + j.i]}" alt=""><div><b>${esc(j.nom)}</b><span>${et || L(A.INSTRUMENTS[j.i].nom)}</span></div><em data-ping="${k ? esc(j.id) : ''}"></em>${k ? `<strong class="${j.pret ? 'oui' : ''}">${L(j.pret ? 'Prêt' : 'Pas prêt')}</strong>` : ''}</li>`; }).join(''); majPings();
  $('#instr').innerHTML = A.INSTRUMENTS.map((n, i) => { const p = salon.find((j) => j.i === i && j.id !== monId); return `<button data-i="${i}" aria-pressed="${je?.i === i}" ${p ? `disabled title="Pris par ${esc(p.nom)}"` : ''}><img src="${vign['inst' + i]}" alt=""><span>${L(n.nom)}</span></button>`; }).join('');
  for (const k of ['mode', 'monde', 'vue']) $$(`[data-${k === 'monde' ? 'lieu' : k}]`).forEach((b) => { b.setAttribute('aria-pressed', opts[k] === b.dataset[k === 'monde' ? 'lieu' : k]); b.disabled = !hote; }); $('#variante').value = opts.variante; $('#variante').disabled = !hote; $('#varianteT').textContent = L(VARIANTES[opts.variante]); $('#plus').open ||= opts.variante !== 'aucune' || ['voleur', 'traitre', 'aide', 'merle'].some((k) => opts[k]); for (const k of COCHES) { $('#' + k).checked = opts[k]; $('#' + k).disabled = !hote; } $('#quiRegle').textContent = hote ? '' : L(`Réglé par ${salon[0]?.nom ?? "l'hôte"}`);
  const g = $('#go'), n = salon.length; g.textContent = L(hote ? (n > 1 ? `Se perdre à ${n}` : 'Jouer seul') : je?.pret ? 'Prêt !' : 'Je suis prêt'); g.setAttribute('aria-pressed', !hote && !!je?.pret); g.disabled = !hote && !!enJeu;
  $('#attente').textContent = L(enJeu && !partie ? `Partie en cours depuis ${mmss(enJeu.s)} à ${enJeu.n}. Tu joueras la prochaine.` : hote ? (n > 1 ? `${prets} prêt${prets > 1 ? 's' : ''} sur ${n - 1}` : code ? 'Envoie le lien à tes amis, ou entraîne-toi avec trois personnages.' : 'Tu cherches trois personnages qui répondent à tes appels.') : `${salon[0]?.nom ?? "L'hôte"} lance la partie.`); monterVitrine(); majFigurants(); cadrer();
}
const COCHES = ['controleur', 'voleur', 'traitre', 'aide', 'merle'], VARIANTES = { aucune: 'On s\'entend normalement.', hasard: 'Une variante tirée au sort, sans dire laquelle.', oreilles: 'De temps en temps, chacun entend depuis les oreilles d\'un autre.', bernard: 'Un joueur de plus vous appelle. Personne ne l\'a invité.', retard: 'Les appels mettent 8 secondes à arriver.' };
function finir(m) {
  const P = partie, js = P.joueurs, p = P.p, mach = opts.mode === 'machine', B = js.find((j) => j.bernard), tr = js.find((j) => j.id === m.traitre), gagne = !m.perdu || m.traitre === monId, nH = js.length - (B ? 1 : 0); if (m.perdu) A.direct('tampon', 0.4); ecran('fin'); $('#fin').classList.toggle('perdu', !gagne); $('#temps').textContent = mmss(m.s); $('#finT').textContent = L(eau(m.perdu ? 'Perdus après' : mach ? 'Fumée chassée en' : 'Réunis en'));
  const cleR = `${opts.mode}_${opts.vue}_${nH}`, rec = +mem.lire('rec3_' + cleR, 1e9), mots = []; if (!m.perdu) { mots.push(m.s < rec ? (rec < 1e9 ? `Record battu, avant c'était ${mmss(rec)}.` : 'Premier temps avec ce réglage.') : `Votre record : ${mmss(rec)}.`); if (m.s < rec) mem.ecrire('rec3_' + cleR, m.s); } if (P.S?.reveils.length) mots.push(`${P.S.reveils.length} lieu${P.S.reveils.length > 1 ? 'x' : ''} réveillé${P.S.reveils.length > 1 ? 's' : ''} sur ${p.reperes.length - 2}.`); if (tr) mots.push(`Le traître était ${tr.nom}${m.perdu ? ', et il a gagné' : ', et il a perdu'}.`); if (B) mots.push(`Vous étiez ${nH}. Vous êtes ${nH + 1}.`); $('#record').textContent = mots.map((x) => L(eau(x))).join(' ');
  const long = m.traces.map((t) => t.reduce((s, a, i) => i ? s + Math.hypot(a[1] - t[i - 1][1], a[2] - t[i - 1][2]) : 0, 0)), hum = js.map((j, i) => i).filter((i) => !js[i].bot && !js[i].bernard), top = (f) => { const l = hum.map(f), x = Math.max(...l); return hum.length > 1 && x > 0 && l.filter((v) => v === x).length === 1 ? hum[l.indexOf(x)] : -1; }, C = [['Marché', (i) => Math.round(long[i]), (i) => `${Math.round(long[i])} m`], ['Appels', (i) => m.cris[i], (i) => m.cris[i]], mach ? ['Rapporté', (i) => m.rapport[i], (i) => m.rapport[i]] : ['Premier ami', (i) => m.trouve[i] == null ? 0 : 1e6 - m.trouve[i], (i) => m.trouve[i] == null ? '' : mmss(m.trouve[i])], ...(P.ctl ? [['Morts', () => 0, (i) => m.morts[i] || '']] : [])], T = C.map((c) => top(c[1]));
  $('#bilan').innerHTML = `<tr><th></th>${C.map((c) => `<th>${L(eau(c[0]))}</th>`).join('')}</tr>` + js.map((j, i) => `<tr><td>${pastille(j)}<b>${esc(j.nom)}</b></td>${C.map((c, k) => `<td class="${T[k] === i ? 'top' : ''}">${j.bernard ? (k === 1 ? m.cris[i] : '?') : c[2](i)}</td>`).join('')}</tr>`).join('');
  $('#rates').innerHTML = m.rates.map((r) => L.html(`<li>À ${mmss(r.s)}, <b>${esc(r.a)}</b> et <b>${esc(r.b)}</b> se sont croisés à ${String(r.d).replace('.', ',')} m sans se trouver.</li>`)).join(''); nettoyer(); $('#rejouer').hidden = !hote; $('#retour').textContent = L(hote ? 'Changer les réglages' : 'Revenir au salon'); rejouerCarte(p, js, m.traces, m.s, m.traceC);
}
let anim = 0;
function rejouerCarte(p, js, traces, duree, traceC = []) {
  const c = $('#carte'), x = c.getContext('2d'), T = c.width, k = T / 2 / (RAYON + 2), X = (v) => T / 2 + v * k, n = ++anim, t0 = performance.now();
  const pas = (now) => {
    if (n !== anim || !$('#fin.actif')) return; const f = Math.min(1, (now - t0) / 6000) * duree;
    const ab = p.monde === 'abysse', fond = ab ? '#4b9a9c' : '#7fae74'; x.fillStyle = fond; x.fillRect(0, 0, T, T); for (let a = 0; a < T; a += 5) for (let b = 0; b < T; b += 5) { const y = p.H((a - T / 2) / k, (b - T / 2) / k); if (p.vide((a - T / 2) / k, (b - T / 2) / k)) { x.fillStyle = ab ? '#123a4a' : '#3b3355'; x.fillRect(a, b, 5, 5); } else if (y > 3.4) { x.fillStyle = ab ? '#8fc7b8' : '#b7c98a'; x.fillRect(a, b, 5, 5); } } x.strokeStyle = '#dcc7a4'; x.lineWidth = 3 * k; x.lineCap = 'round'; for (const [a, b] of p.allees) { x.beginPath(); x.moveTo(X(a.x), X(a.z)); x.lineTo(X(b.x), X(b.z)); x.stroke(); }
    const D = { arbre: '#4c8450', tente: '#d8604a', stand: '#e0a458', lampe: '#f6dc8a', caisses: '#a9805c', ballot: '#e0bd62', banc: '#a9805c', corail: '#e8776a', algues: '#2c7a72', rocher: '#6f7f95', amphores: '#b5664a', meduse: '#f5b3d6' }; for (const o of p.decors) { if (!D[o.type]) continue; x.fillStyle = D[o.type]; x.beginPath(); x.arc(X(o.x), X(o.z), (o.type === 'arbre' ? 1.1 : o.r) * k + 1, 0, 7); x.fill(); }
    x.font = '600 20px "Atkinson Hyperlegible", sans-serif'; x.textAlign = 'center'; for (const o of p.reperes) { x.fillStyle = o.cle === 'etang' ? '#4d9fb0' : '#16243b'; x.beginPath(); x.arc(X(o.x), X(o.z), o.r * k, 0, 7); x.fill(); }
    x.strokeStyle = '#f1d9a6'; x.lineWidth = 7; for (const c of p.ponts) { x.beginPath(); x.moveTo(X(c.a[0]), X(c.a[2])); x.lineTo(X(c.b[0]), X(c.b[2])); x.stroke(); } x.strokeStyle = '#c93a26'; x.lineWidth = 2; for (const c of p.cables) { x.beginPath(); x.moveTo(X(c.a[0]), X(c.a[2])); x.lineTo(X(c.b[0]), X(c.b[2])); x.stroke(); }
    { const t = traceC.filter((a) => a[0] <= f); if (t.length) { x.setLineDash([3, 9]); x.strokeStyle = '#16243b'; x.lineWidth = 4; x.beginPath(); t.forEach((a, z) => z ? x.lineTo(X(a[1]), X(a[2])) : x.moveTo(X(a[1]), X(a[2]))); x.stroke(); x.setLineDash([]); const d = t.at(-1); x.fillStyle = '#16243b'; x.beginPath(); x.arc(X(d[1]), X(d[2]), 11, 0, 7); x.fill(); x.fillStyle = '#fff'; x.fillRect(X(d[1]) - 5, X(d[2]) - 2, 10, 4); } }
    js.forEach((j, i) => { const t = traces[i].filter((a) => a[0] <= f); if (!t.length) return; x.lineJoin = 'round'; for (const [c2, l] of [['#fff', 9], [COUL[j.c], 5]]) { x.strokeStyle = c2; x.lineWidth = l; x.beginPath(); t.forEach((a, z) => z ? x.lineTo(X(a[1]), X(a[2])) : x.moveTo(X(a[1]), X(a[2]))); x.stroke(); } const d = t.at(-1); x.fillStyle = COUL[j.c]; x.strokeStyle = '#fff'; x.lineWidth = 3; x.beginPath(); x.arc(X(d[1]), X(d[2]), 10, 0, 7); x.fill(); x.stroke(); const s0 = traces[i][0]; x.fillStyle = '#fff'; x.beginPath(); x.arc(X(s0[1]), X(s0[2]), 6, 0, 7); x.fill(); });
    for (const o of p.reperes) { const y = Math.min(T - 60, X(o.z) + o.r * k + 21); x.lineWidth = 5; x.strokeStyle = fond; x.strokeText(L(o.nom), X(o.x), y); x.fillStyle = '#16243b'; x.fillText(L(o.nom), X(o.x), y); } if (f < duree) requestAnimationFrame(pas);
  }; requestAnimationFrame(pas);
}
function quitter() { nettoyer(); const p = peer; peer = null; versHote = null; invites.clear(); salon = []; hote = false; enJeu = null; [...voix.keys()].forEach(voixFinie); appels.clear(); if (monFlux) { monFlux.getTracks().forEach((t) => t.stop()); monFlux = null; monCarnet?.couper(); monCarnet = null; majMicro(); } p?.destroy(); const u = new URL(location.href); u.searchParams.delete('salon'); q.delete('salon'); history.replaceState(null, '', u); accueil(); ecran('accueil'); }
async function entrer(f, b) {
  mem.ecrire('nom', $('#nom').value.trim()); const t = b.textContent; b.disabled = true; b.textContent = L('Connexion...'); sessionAudio('playback');
  try { await A.initAudio(); A.volumeAmbiance(+mem.lire('amb4', 0)); A.volumeMusique(+mem.lire('mus', 0.6)); await charge; await f(); if (!mem.lire('vu7', '')) ouvrirRegles(); if (tactile) demander({ t: 'etatJ', tel: true }); } catch (e) { console.warn(e); peer?.destroy(); dire(e.type === 'peer-unavailable' ? "Ce salon n'existe pas ou l'hôte est parti." : 'Connexion impossible. Vérifie le réseau et réessaie.'); } b.disabled = false; b.textContent = t;
}
function accueil() { const s = q.get('salon'); $('#creer').hidden = $('#seul').hidden = $('#champCode').hidden = !!s; $('#codeSaisi').value = s || ''; $('#rejoindre').textContent = L(s ? `Rejoindre ${s.toUpperCase()}` : 'Rejoindre'); $('#rejoindre').classList.toggle('r', !!s); }

// ---------- Règles ----------
function ouvrirRegles() {
  const I = (k) => `<img src="${vign[k]}" alt="">`, E = tactile ? 'Le bouton blanc' : '<kbd>E</kbd>', e = tactile ? 'le bouton' : '<kbd>E</kbd>', mach = opts.mode === 'machine';
  $('#texteRegles').innerHTML = L.html(eau(`<h2>L'histoire</h2><p class="hist">Cette fête foraine marchait au charbon, et la fumée a tout recouvert. Au centre, une machine peut chasser la fumée : la <b>Souffleuse</b>. Elle est en panne. ${mach ? 'Réparez-la et l\'air redeviendra clair.' : 'Retrouvez-vous avant de vous perdre.'}</p>
<h2>${mach ? 'Le but : réparer la Souffleuse' : 'Le but : se retrouver'}</h2>${mach ? `<ol><li>${I('o_engrenage')}<div><b>1. Trouver</b>Les pièces brillent par terre, en haut des rochers ou de l'autre côté du vide. ${E} pour en prendre une.</div></li><li>${I('m_rouage')}<div><b>2. Assembler</b>Pose-les sur l'établi. Quand une paire est complète, maintiens ${e}.</div></li><li>${I('m_phare')}<div><b>3. Installer</b>Porte l'objet à la Souffleuse. À chaque pièce posée, on voit plus loin.</div></li><li>${I('m_chaudiere')}<div><b>4. Démarrer</b>Tous ensemble, maintenez ${e}.</div></li></ol>` : '<p>Vous gagnez quand vous êtes tous côte à côte.</p>'}
<div class="duo"><div><h2>Les gouffres</h2><p>La fumée les cache. <b>Si tu tombes, tu meurs.</b> Regarde où tu marches. ${tactile ? 'En marchant doucement, tu ne peux pas tomber.' : 'Accroupi (<kbd>C</kbd>), tu ne peux pas tomber.'}</p></div><div><h2>Le grappin</h2><p>${tactile ? 'Le bouton Grappin' : '<kbd>R</kbd> ou clic droit'} : vise l'autre bord, un arbre ou le haut d'un rocher, jusqu'à 15 m. Le cercle jaune montre où il s'accroche.</p></div></div>
<div class="duo"><div><h2>${I('echelle')} Échelles</h2><p>Face au vide, elle fait un pont. Contre un rocher, on la dresse. Marche dedans pour grimper.</p></div><div><h2>${I('corde')} Cordes</h2><p>Accroche-toi (${e}), puis avance. Si tu lâches au-dessus du vide, tu tombes. Tu peux aussi tendre la tienne entre deux bords.</p></div></div>
<div class="duo"><div><h2>Tes amis</h2><p>${tactile ? 'Le bouton rouge' : '<kbd>A</kbd> ou clic'} fait jouer ton instrument : on entend de quel côté tu es. Si tu meurs, un ami peut porter ton billet à l'établi et te ranimer.</p><button class="b s p" data-son="ami">Écouter un ami</button></div><div><h2>Le Contrôleur</h2><p>Il est aveugle et marche vers le bruit, même au-dessus du vide. Ne bouge plus, marche doucement ou grimpe. La première fois, il troue ton billet. La deuxième, tu meurs.</p><button class="b s p" data-son="ctl">Écouter le Contrôleur</button></div></div>
${mach ? `<p><b>Perdu ?</b> Près d'un manège endormi, maintiens ${e} : le lieu se réveille et te montre une pièce.</p>` : ''}`));
  $('#regles').showModal(); $('#fermerRegles').focus(); $('#regles').scrollTop = 0; mem.ecrire('vu7', 1); $$('[data-son]').forEach((b) => { b.onclick = () => { const l = b.dataset.son === 'ami' ? [['canard', 0.4, 0]] : [['pasC', 0.35, 0], ['pasC', 0.35, 600], ['pince', 0.25, 760], ['pasC', 0.35, 1200], ['pasC', 0.35, 1800], ['pince', 0.25, 1960]]; for (const [n, v, t] of l) setTimeout(() => A.direct(n === 'pasC' ? A.pas(n) : n, v), t); }; });
}
$('#conteur').onclick = finirConte; $('#saut').onclick = sauter; $('#grap').onclick = lancerGrappin; $('#fermerRegles').onclick = () => $('#regles').close(); $$('.voirRegles').forEach((b) => { b.onclick = ouvrirRegles; }); $('#voirBilan').onclick = () => { if (partie?.banquet) finir(partie.banquet.m); };
let volM = +mem.lire('mus', 0.6); // musique : un curseur, et un bouton pour tout couper
function reglerMusique(v) { if (v > 0) mem.ecrire('musAvant', v); volM = v; mem.ecrire('mus', v); A.volumeMusique(v); $('#mus').value = v; $$('.musique').forEach((b) => { b.setAttribute('aria-pressed', v > 0); b.querySelector('span').textContent = L(v > 0 ? 'Musique : oui' : 'Musique : non'); }); }
const basculerMusique = () => reglerMusique(volM > 0 ? 0 : +mem.lire('musAvant', 0.6) || 0.6); $('#mus').oninput = (e) => reglerMusique(+e.target.value); $$('.musique').forEach((b) => { b.onclick = basculerMusique; }); reglerMusique(volM);

// ---------- Branchements ----------
traduirePage(); $$('[data-langue]').forEach((b) => { b.setAttribute('aria-pressed', b.dataset.langue === langue); b.onclick = () => changerLangue(b.dataset.langue); }); $('#nom').value = mem.lire('nom', ''); accueil(); document.body.dataset.ecran = 'accueil';
$('#creer').onclick = (e) => entrer(heberger, e.currentTarget);
$('#seul').onclick = (e) => entrer(async () => { hote = true; monId = 'seul'; code = ''; salon = []; ajouter(monId, pseudo()); envoyerSalon(); }, e.currentTarget);
$('#formRejoindre').onsubmit = (e) => { e.preventDefault(); const c = $('#codeSaisi').value.trim(); if (c.length !== 4) return dire('Le code fait 4 lettres.'); entrer(() => rejoindre(c), $('#rejoindre')); };
$('#instr').onclick = (e) => { const b = e.target.closest('[data-i]'); if (!b || b.disabled) return; A.direct(A.INSTRUMENTS[b.dataset.i].cle, 0.35); demander({ t: 'instr', i: +b.dataset.i }); };
for (const k of ['mode', 'monde', 'vue']) { const d = k === 'monde' ? 'lieu' : k; $$(`[data-${d}]`).forEach((b) => { b.onclick = () => { opts[k] = b.dataset[d]; envoyerSalon(); }; }); } $('#variante').onchange = (e) => { opts.variante = e.target.value; envoyerSalon(); }; for (const k of COCHES) $('#' + k).onchange = (e) => { opts[k] = e.target.checked; envoyerSalon(); };
$('#copier').onclick = async (e) => { const u = new URL(location.href); u.searchParams.set('salon', code); u.searchParams.delete('decor'); const b = e.currentTarget, t = b.textContent; if (tactile && navigator.share) { try { await navigator.share({ title: "T'es où ?", text: `Rejoins-moi dans le brouillard, salon ${code}`, url: u.href }); } catch { /* partage annulé */ } return; } try { await navigator.clipboard.writeText(u); b.textContent = L('Lien copié'); } catch { prompt('Copie ce lien :', u); } setTimeout(() => { b.textContent = t; }, 2000); }; if (tactile) $('#copier').textContent = L('Inviter');
$('#micro').onclick = micro; $('#microJeu').onclick = basculerMuet; $('#go').onclick = () => { if (hote) lancer(); else demander({ t: 'etatJ', pret: !salon.find((j) => j.id === monId)?.pret }); }; $('#rejouer').onclick = lancer; $('#retour').onclick = () => { ecran('salon'); dessinerSalon(); }; $$('.quitter').forEach((b) => { b.onclick = quitter; });
$('#sens').value = sens; $('#sens').oninput = (e) => { sens = +e.target.value; mem.ecrire('sens', sens); }; $('#amb').value = mem.lire('amb4', 0); $('#amb').oninput = (e) => { mem.ecrire('amb4', e.target.value); A.volumeAmbiance(+e.target.value); };
$$('[data-decor]').forEach((b) => { b.setAttribute('aria-pressed', b.dataset.decor === decor); if (b.tagName === 'BUTTON') b.onclick = () => { mem.ecrire('decor', b.dataset.decor); mem.ecrire('qualite', 'beau'); const u = new URL(location.href); u.searchParams.delete('decor'); location.href = u; }; });
$('#test').onclick = async () => { const b = $('#test'), t0 = b.textContent; sessionAudio('playback'); await A.initAudio(); b.disabled = true; A.oreilles(0, 1.6, 0, 0); for (const [x, t] of [[-4, 'À gauche'], [4, 'À droite']]) { b.textContent = L(t); const s = new A.Source(x, 1.6, -0.5, { ref: 3 }); s.jouer('canard'); await new Promise((r) => setTimeout(r, 1300)); s.couper(); } b.disabled = false; b.textContent = t0; };
addEventListener('resize', () => { R.taille(); cadrer(); });

// ---------- Chargement du décor ----------
const VIGN = [0, 1, 2, 3, 4, 5].map((i) => 'inst' + i).concat(Object.values(RECETTES).flat(), Object.keys(RECETTES), 'billet', 'bocal', 'echelle', 'corde'); let vign = Object.fromEntries(VIGN.map((k) => [k, 'data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==']));
const charge = (async () => {
  R.demarrer(toile); if (decor === 'papier' || mem.lire('qualite') === 'leger') R.regler('leger'); else R.taille();
  if (decor === 'papier') { R.densite(Math.min(devicePixelRatio, 1.75)); vign = await P3.commencer(VIGN); await P3.charger(opts.monde); }
  else { R.lireModeles(new Uint8Array(await (await fetch('modeles.bin.gz')).arrayBuffer())); vign = R.vignettes(VIGN); }
  await document.fonts.ready; pretScene = true; document.body.classList.add('charge'); if (!partie && document.body.dataset.ecran !== 'fin') monterVitrine(); if (salon.length) dessinerSalon();
})().catch((e) => { console.error(e); dire("Le décor n'a pas pu se charger. Recharge la page."); });
requestAnimationFrame(image);
if (q.has('test')) window.__jeu = { moi, get partie() { return partie; }, get salon() { return salon; }, get pings() { return pings; }, appeler, envoyerMot, agir, bocal, A, R, voix, demander, get opts() { return opts; }, accrocher, sauter, solA, L, simuler(s) { for (let k = 0; k < s * 60; k++) { bouger(1 / 60); tomber(1 / 60); } }, lancerGrappin, surVide, touches, viser };
