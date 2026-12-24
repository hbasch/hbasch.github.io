// Coup de balai : affichage, commandes, salon et liaison. Les règles sont dans monde.js.
import * as T from 'three';
import * as M from './monde-1798133775.js';
import * as N from './reseau-1798133775.js';
import * as S from './son-1798133775.js';
const $ = i => document.getElementById(i), PI = Math.PI, clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const NOMS = { balai: 'le balai', rouleau: 'le rouleau', extincteur: "l'extincteur", vase: 'le vase', buste: 'le buste', amphore: "l'amphore", masque: 'le masque', couronne: 'la couronne' };

// ================= image
const ren = new T.WebGLRenderer({ canvas: $('c'), antialias: true }); ren.shadowMap.enabled = true; ren.shadowMap.type = T.PCFSoftShadowMap; ren.toneMapping = T.ACESFilmicToneMapping; ren.toneMappingExposure = 1.1;
const sc = new T.Scene(); sc.background = new T.Color('#a9cfe4');
const cam = new T.PerspectiveCamera(74, 1, .05, 90); cam.rotation.order = 'YXZ'; sc.add(cam);
const taille = () => { ren.setPixelRatio(Math.min(devicePixelRatio, 2)); ren.setSize(innerWidth, innerHeight, false); cam.aspect = innerWidth / innerHeight; cam.updateProjectionMatrix(); }; addEventListener('resize', taille); taille();
sc.add(new T.HemisphereLight('#dfeeff', '#8a7460', 1.25));
{ const l = new T.DirectionalLight('#fff1d6', 2.1); l.position.set(9, 22, 7); l.castShadow = true; l.shadow.mapSize.set(2048, 2048); const c = l.shadow.camera; c.left = -20; c.right = 20; c.top = 16; c.bottom = -16; c.far = 60; l.shadow.bias = -.0006; l.shadow.normalBias = .03; sc.add(l); }
const mats = {}, mat = (c, o = {}) => mats[c + JSON.stringify(o)] ??= new T.MeshStandardMaterial({ color: c, roughness: .85, ...o });
const maille = (g, c, x, y, z, p = sc, o) => { const m = new T.Mesh(g, typeof c == 'string' ? mat(c, o) : c); m.position.set(x, y, z); m.castShadow = m.receiveShadow = true; p.add(m); return m; };
const boite = (w, h, d, c, x, y, z, p, o) => maille(new T.BoxGeometry(w, h, d), c, x, y, z, p, o), cyl = (r, h, c, x, y, z, p, o, r2 = r) => maille(new T.CylinderGeometry(r2, r, h, 16), c, x, y, z, p, o);

function decor() {
  const SOL = ['#b98a5e', '#c99b69', '#b98a5e', '#ddd5c4', '#a3a39d', '#5f9177', '#8f9299'];
  M.SALLES.forEach((s, i) => { const m = maille(new T.PlaneGeometry(s[3] - s[1], s[4] - s[2]).rotateX(-PI / 2), SOL[i], (s[1] + s[3]) / 2, 0, (s[2] + s[4]) / 2); m.castShadow = false; });
  maille(new T.PlaneGeometry(200, 200).rotateX(-PI / 2), '#6f8a6c', 0, -.05, 0).castShadow = false;
  for (const [a, b, c, d] of M.MURS) { boite(c - a, M.H, d - b, '#f3e8d4', (a + c) / 2, M.H / 2, (b + d) / 2); boite(c - a + .06, .2, d - b + .06, '#7a5c48', (a + c) / 2, .1, (b + d) / 2); boite(c - a + .04, .12, d - b + .04, '#e0d2b8', (a + c) / 2, M.H, (b + d) / 2); }
  for (let x = -12; x <= 12; x += 4) boite(.2, .26, 22.3, '#3d4654', x, M.H + .2, 0); for (let z = -8; z <= 8; z += 4) boite(30.3, .26, .2, '#3d4654', 0, M.H + .2, z);
  for (const [x, z] of M.SOCLES) { boite(.84, .95, .84, '#f8f4ec', x, .475, z); boite(.94, .08, .94, '#d9d0c0', x, .04, z); }
  for (const [x, z] of M.POUBELLES) { cyl(.3, .75, '#3f6b4f', x, .375, z, sc, {}, .36); cyl(.33, .05, '#2c4d38', x, .76, z); }
  boite(3.4, .8, .8, '#8a6a4a', 0, .4, 10.3); boite(1.7, 1.2, .08, '#2f3e55', 0, 2, 10.82); boite(.5, .7, .1, '#e0432f', 2.6, 1.6, 10.8);
  boite(2.2, 1.3, 1.6, '#2f7d5b', M.BENNE[0], .65, M.BENNE[1]); boite(2, .04, 1.4, '#10241a', M.BENNE[0], 1.31, M.BENNE[1]); boite(4.4, 1.9, .5, '#7b8794', -11.6, .95, 10.6); boite(4.4, .06, .56, '#59626d', -11.6, 1.2, 10.6);
  const COL = ['#e0432f', '#2f7fe0', '#f2c230', '#3fae5a', '#9a5fd0', '#f08a2c']; [-13, -6.5, -3, 3, 6.5, 13].forEach((x, i) => { boite(1.5, 1.1, .06, '#3a2c22', x, 1.9, -1.82); boite(1.3, .9, .02, COL[i], x, 1.9, -1.78); boite(.5, .5, .02, COL[(i + 2) % 6], x - .2, 1.8, -1.765); });
}
const tour = pts => new T.LatheGeometry(pts.map(p => new T.Vector2(p[0], p[1])), 14);
function modele(k) {
  const g = new T.Group();
  if (k == 'balai') { cyl(.026, 1.5, '#c9a36b', 0, .78, 0, g); boite(.36, .1, .14, '#f0ece2', 0, .06, 0, g); boite(.38, .05, .16, '#7d8fa6', 0, .13, 0, g); }
  else if (k == 'rouleau') { cyl(.024, 1.2, '#c9a36b', 0, .6, 0, g); const r = cyl(.075, .34, '#e36f8f', 0, 1.24, 0, g); r.rotation.z = PI / 2; boite(.03, .16, .03, '#555', .19, 1.2, 0, g); }
  else if (k == 'extincteur') { cyl(.11, .5, '#d12f25', 0, .25, 0, g, { roughness: .4 }); cyl(.05, .12, '#222', 0, .56, 0, g); boite(.2, .03, .04, '#222', .06, .62, 0, g); }
  else if (k == 'vase') maille(tour([[0, 0], [.14, 0], [.2, .16], [.22, .3], [.12, .46], [.09, .56], [.13, .62]]), '#3d6fb5', 0, 0, 0, g, { roughness: .3, side: 2 });
  else if (k == 'amphore') maille(tour([[0, 0], [.07, 0], [.17, .2], [.2, .36], [.1, .56], [.07, .7], [.11, .74]]), '#b5673a', 0, 0, 0, g, { side: 2 });
  else if (k == 'buste') { cyl(.16, .2, '#e9e6df', 0, .1, 0, g); boite(.5, .2, .24, '#e9e6df', 0, .3, 0, g); maille(new T.SphereGeometry(.19, 14, 10), '#e9e6df', 0, .58, 0, g); }
  else if (k == 'masque') { const m = maille(new T.SphereGeometry(.24, 14, 10), '#e0b23c', 0, .36, 0, g, { metalness: .6, roughness: .35 }); m.scale.set(1, 1.25, .4); cyl(.1, .1, '#3a2c22', 0, .05, 0, g); }
  else { const m = maille(new T.TorusGeometry(.19, .05, 8, 18), '#e0b23c', 0, .1, 0, g, { metalness: .6, roughness: .35 }); m.rotation.x = PI / 2; for (let i = 0; i < 5; i++) { const a = i / 5 * 6.283; maille(new T.ConeGeometry(.05, .18, 8), '#e0b23c', Math.sin(a) * .19, .22, Math.cos(a) * .19, g, { metalness: .6, roughness: .35 }); } }
  return g;
}
function etiquette(nom, col) { const c = document.createElement('canvas'); c.width = 256; c.height = 64; const g = c.getContext('2d'); g.font = '700 34px system-ui,Arial'; const w = Math.min(246, g.measureText(nom).width + 32); g.fillStyle = col; g.beginPath(); g.roundRect(128 - w / 2, 8, w, 48, 12); g.fill(); g.lineWidth = 4; g.strokeStyle = 'rgba(0,0,0,.35)'; g.stroke(); g.fillStyle = col == '#efe9dc' || col == '#f2c230' ? '#2a2530' : '#fff'; g.textAlign = 'center'; g.fillText(nom, 128, 44, 230); const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; const s = new T.Sprite(new T.SpriteMaterial({ map: t, transparent: true, depthWrite: false })); s.scale.set(1.3, .325, 1); return s; }
function perso(nom, col) {
  const g = new T.Group(), sombre = '#' + new T.Color(col).multiplyScalar(.6).getHexString(), b = new T.Group(); g.add(b);
  maille(new T.CapsuleGeometry(.27, .62, 4, 12), col, 0, .98, 0, b); boite(.44, .1, .3, sombre, 0, .82, 0, b); maille(new T.SphereGeometry(.2, 14, 10), '#f0c9a0', 0, 1.6, 0, b); cyl(.21, .1, sombre, 0, 1.75, 0, b); boite(.3, .03, .22, sombre, 0, 1.71, -.2, b);
  for (const x of [-.075, .075]) maille(new T.SphereGeometry(.03, 8, 6), '#222', x, 1.62, -.185, b);
  const mk = (x, y, h, c) => { const p = new T.Group(); p.position.set(x, y, 0); maille(new T.CapsuleGeometry(.075, h, 3, 8), c, 0, -h / 2 - .04, 0, p); b.add(p); return p; };
  const P = { g, b, bg: mk(-.36, 1.3, .4, col), bd: mk(.36, 1.3, .4, col), jg: mk(-.13, .52, .36, '#3b3a42'), jd: mk(.13, .52, .36, '#3b3a42'), ph: Math.random() * 6, x: 0, z: 0, yaw: 0 }; const e = etiquette(nom, col); e.position.y = 2.15; g.add(e); sc.add(g); return P;
}

// ================= état
let G = null, Hn = null, C = null, moi = 0, V = null, prive = { sab: false, cd: [0, 0], amis: [] }, qui = [], enJeu = false, tp = false, monNom = '';
const loc = { x: 0, z: 8.4, yaw: PI, pitch: 0 }, K = new Set(); let clicG = false, usage = '', phaseVue = '', aVote = false;
const persos = [], objs = new Map(), taches = new Map(), peaux = new Map(), pans = [], feux = [];
const vm = new T.Group(); vm.position.set(.36, -.4, -.72); cam.add(vm); let vmK = null;
const agir = a => { if (G) G.agir(moi, a); else C?.send({ t: 'a', a }); };
const nomDe = i => qui[i]?.nom || '?', colDe = i => M.COULEURS[i % M.COULEURS.length][1];

function nettoie() { for (const p of persos) sc.remove(p.g); persos.length = 0; for (const m of [objs, taches, peaux]) { m.forEach(o => sc.remove(o.g || o)); m.clear(); } }
function demarre(id, q) { moi = id; qui = q; nettoie(); q.forEach((j, i) => persos.push(perso(j.nom, colDe(i)))); V = null; tp = true; enJeu = true; phaseVue = ''; usage = ''; for (const i of ['menu', 'salon']) $(i).hidden = true; $('hud').hidden = false; $('fil').innerHTML = ''; S.init(); }

// ---------- ce que je vise
function vise() {
  if (!V || V.ph != 'service') return null; const me = V.J[moi]; if (!me || me[4] != 'ok') return null; const tenu = V.O.find(o => o[0] == me[5]), k = tenu?.[1];
  const d = [-Math.sin(loc.yaw) * Math.cos(loc.pitch), Math.sin(loc.pitch), -Math.cos(loc.yaw) * Math.cos(loc.pitch)]; let best = null, ba = .42;
  const test = (o, x, y, z, tol = 0) => { const dx = x - loc.x, dy = y - 1.62, dz = z - loc.z, h = Math.hypot(dx, dz); if (h > M.R) return; const l = Math.hypot(h, dy) || 1, a = Math.acos(clamp((dx * d[0] + dy * d[1] + dz * d[2]) / l, -1, 1)) - tol - (h < .9 ? .5 : 0); if (a < ba) { ba = a; best = o; } };
  if (!tenu) V.O.forEach(o => { if (o[5] == null) test({ k: 'obj', id: o[0], nom: o[1], pose: o[6] }, o[2], o[3] + .3, o[4], .1); });
  else if (tenu[7] >= 0) { const s = tenu[7]; if (!V.S[s]) test({ k: 'socle', id: s }, M.SOCLES[s][0], 1, M.SOCLES[s][1], .15); }
  if (k == 'balai') V.T.forEach(t => { if (!t[4]) test({ k: 'tache', id: t[0], p: t[3] }, t[1], 0, t[2], .12); });
  if (k == 'rouleau') V.P.forEach((p, i) => { if (!p[1]) test({ k: 'pan', id: i, p: p[0] }, M.PANS[i][0], 1.5, M.PANS[i][1], .15); });
  if (k == 'extincteur' || k == 'balai') V.F.forEach((f, i) => { if (f) test({ k: 'feu', id: i, p: f - 1 }, M.POUBELLES[i][0], .8, M.POUBELLES[i][1], .15); });
  return best;
}
const poubelleProche = () => V ? M.POUBELLES.findIndex(([x, z], i) => !V.F[i] && Math.hypot(x - loc.x, z - loc.z) < M.R - .3) : -1;

// ---------- commandes
addEventListener('keydown', e => { if (e.target.tagName == 'INPUT') return; K.add(e.code); if (e.code == 'KeyM') S.bascule(); if (!enJeu || e.repeat) return; const c = vise();
  if (e.code == 'KeyE' && c) { if (c.k == 'obj') agir({ t: 'prend', id: c.id }); else if (c.k == 'socle') agir({ t: 'pose', id: c.id }); }
  if (e.code == 'KeyG') lance(); if (e.code == 'Digit1' || e.code == 'Numpad1') agir({ t: 'peau' }); if (e.code == 'Digit2' || e.code == 'Numpad2') { const i = poubelleProche(); if (i >= 0) agir({ t: 'feu', id: i }); } });
addEventListener('keyup', e => K.delete(e.code)); addEventListener('blur', () => { K.clear(); clicG = false; });
const lance = () => { const cp = Math.cos(loc.pitch); agir({ t: 'lance', d: [-Math.sin(loc.yaw) * cp, Math.sin(loc.pitch), -Math.cos(loc.yaw) * cp], f: 9 }); };
const verrou = () => document.pointerLockElement == $('c');
$('c').addEventListener('mousedown', e => { if (!enJeu) return; if (!verrou()) { if (V && (V.ph == 'service' || V.ph == 'brief')) $('c').requestPointerLock?.(); return; } if (e.button == 0) clicG = true; if (e.button == 2) lance(); });
addEventListener('mouseup', e => { if (e.button == 0) clicG = false; }); addEventListener('contextmenu', e => e.preventDefault());
addEventListener('mousemove', e => { if (!verrou()) return; loc.yaw -= e.movementX * .0023; loc.pitch = clamp(loc.pitch - e.movementY * .0023, -1.45, 1.45); });

// ---------- sons, messages
let grosT = 0; const gros = (s, d = 2.2) => { $('gros').textContent = s; $('gros').style.opacity = 1; grosT = d; };
const fil = s => { const d = document.createElement('div'); d.textContent = s; $('fil').prepend(d); setTimeout(() => d.remove(), 6000); while ($('fil').children.length > 5) $('fil').lastChild.remove(); };
function effets(L) { for (const e of L || []) { const m = e.id === moi;
  if (e.t == 'service') { if (loc.z > 7) { loc.yaw = 0; loc.pitch = 0; } gros(`Service ${e.n} : au boulot !`); S.joue('depart', .7); }
  else if (e.t == 'glisse') { S.joue(['aah0', 'aah1', 'aah2'], .8); S.joue('boing', .7); fil(`${nomDe(e.id)} a glissé sur une peau de banane`); if (m) gros('Tu as glissé !', 1.6); }
  else if (e.t == 'feu') { S.joue('siffle', .8); fil('Un feu de poubelle s\'est déclaré'); } else if (e.t == 'eteint') { S.joue('jet', .5); fil('Feu éteint'); }
  else if (e.t == 'fait') S.joue(m ? 'pop' : 'colle', m ? .7 : .25); else if (e.t == 'range') { S.joue('debloque', .5); fil(`${nomDe(e.id)} a remis une œuvre sur son socle`); }
  else if (e.t == 'prend' || e.t == 'attrape') { if (m) S.joue('prend', .8); if (e.t == 'attrape') fil(`${nomDe(e.id)} attrape l'outil au vol`); } else if (e.t == 'lance') S.joue('tourne', m ? .7 : .3); else if (e.t == 'choc') S.joue(['bois0', 'bois1'], .5);
  else if (e.t == 'benne') { S.joue('metal0', .8); fil('Un outil a fini dans la benne'); } else if (e.t == 'vote') { S.joue('role', .8); tp = true; document.exitPointerLock?.(); } else if (e.t == 'verdict') S.joue(e.out == null ? 'ooh' : 'cogne', .8);
  else if (e.t == 'fin') { const g = (e.qui == 'employes') != prive.sab; S.joue(g ? 'gagne' : 'perdu', .9); } } }

// ================= panneaux
const past = (i, x = '') => `<span class="pastille${V?.J[i]?.[4] == 'out' ? ' out' : ''}"><i style="background:${colDe(i)}"></i>${nomDe(i)}${x}</span>`;
function panneau() {
  const ph = V.ph, P = $('pan'), c = $('pc'); if (ph == phaseVue && ph != 'vote') return; const neuf = ph != phaseVue; phaseVue = ph;
  if (ph == 'service') { P.hidden = true; return; } P.hidden = false;
  if (ph == 'brief') { c.innerHTML = prive.sab ? `<h2 class="alerte">Tu es le saboteur</h2><p>Fais rater le service sans te faire repérer. Si le travail finit sous 70 %, l'équipe prend un avertissement. Deux avertissements, ou cinq services sans te faire virer, et tu gagnes.</p><p><kbd>1</kbd>poser une peau de banane <kbd>2</kbd>mettre le feu à une poubelle</p><p>Tu peux aussi jeter les outils dans la benne du local poubelles, ou faire tomber les œuvres.${prive.amis.length ? ' Ton complice : ' + prive.amis.map(i => past(i)).join('') : ''}</p>` : `<h2 style="color:var(--vert)">Tu es employé</h2><p>Prends un outil à la réserve et nettoie le musée : <b>balai</b> pour les taches, <b>rouleau</b> pour les murs, et remets les <b>œuvres</b> sur leur socle.</p><p>Quelqu'un sabote. Observe qui traîne près des feux et des peaux de banane. À la fin du service, on vote.</p>`; c.innerHTML += `<p class="petit">Le service commence dans un instant. Clique dans l'image pour diriger le regard.</p>`; aVote = false; return; }
  const b = V.bilan; if (!b) return;
  if (ph == 'vote') { if (neuf) aVote = false; const moiOut = V.J[moi][4] == 'out', inc = [b.inc.feux && `${b.inc.feux} feu${b.inc.feux > 1 ? 'x' : ''}`, b.inc.glissades && `${b.inc.glissades} glissade${b.inc.glissades > 1 ? 's' : ''}`, b.inc.outils && `${b.inc.outils} outil${b.inc.outils > 1 ? 's' : ''} à la benne`].filter(Boolean).join(', ');
    let h = `<h2>Fin du service ${b.n}</h2><p>Travail fait : <b>${Math.round(b.a * 100)} %</b>. ${b.rate ? `<span class="alerte">Sous les 70 % : avertissement ${b.rates} sur 2.</span>` : 'Objectif atteint.'}</p><p class="petit">Incidents : ${inc || 'aucun'}.</p><h3 style="margin:14px 0 0">Qui virer ? <span class="petit" id="vt"></span></h3>`;
    if (moiOut) h += '<p>Tu es viré : tu regardes.</p>'; else if (aVote) h += '<p>Vote envoyé. On attend les autres.</p>'; h += `<div>${V.J.map((j, i) => j[4] == 'out' ? '' : past(i, j[7] ? ' ✓' : '')).join('')}</div>`;
    if (!moiOut && !aVote) h += `<div class="votes">${V.J.map((j, i) => i == moi || j[4] == 'out' ? '' : `<button data-v="${i}"><i style="background:${colDe(i)}"></i>${nomDe(i)}</button>`).join('')}<button data-v="-1">Personne</button></div><p class="petit">Il faut au moins 2 voix et pas d'égalité pour virer quelqu'un.</p>`;
    if (c.dataset.h != h) { c.dataset.h = h; c.innerHTML = h; c.querySelectorAll('[data-v]').forEach(x => x.onclick = () => { aVote = true; agir({ t: 'vote', v: +x.dataset.v < 0 ? null : +x.dataset.v }); phaseVue = ''; }); } const vt = $('vt'); if (vt) vt.textContent = Math.ceil(V.t) + ' s'; return; }
  const votes = (b.votes || []).map(([a, v]) => `<div class="petit">${past(a)} vote ${v == null ? 'personne' : past(v)}</div>`).join('');
  if (ph == 'resultat') c.innerHTML = `<h2>${b.out == null ? 'Personne n\'est viré' : `${nomDe(b.out)} est viré`}</h2>${b.out == null ? '<p>Pas assez de voix, ou égalité.</p>' : `<p>${b.sab ? '<b style="color:var(--vert)">C\'était un saboteur.</b>' : '<b class="alerte">Ce n\'était pas un saboteur.</b>'}</p>`}${votes}`;
  else if (ph == 'fin') { const T2 = { employes: 'Les employés gagnent', saboteurs: 'Les saboteurs gagnent', ferme: 'Le musée ferme : les saboteurs gagnent', semaine: 'La semaine est finie : les saboteurs gagnent' }; c.innerHTML = `<h2>${T2[V.fin] || 'Fin'}</h2><p>${(V.fin == 'employes') != prive.sab ? 'Bien joué.' : 'Perdu pour cette fois.'}</p><p>Saboteur${(V.q || []).filter(j => j.sab).length > 1 ? 's' : ''} : ${(V.q || []).map((j, i) => j.sab ? past(i) : '').join('') || '?'}</p>${votes}<div class="rang">${G ? '<button class="go" id="rej">Retour au salon</button>' : '<span class="petit">L\'hôte peut relancer une partie.</span>'}</div>`; if (G) $('rej').onclick = retourSalon; }
}

// ================= boucle d'image
const lerp = (a, b, k) => a + (b - a) * k; let tPrec = 0, tAnim = 0;
function image(ms) {
  requestAnimationFrame(image); const dt = clamp((ms - tPrec) / 1000 || 0, 0, .1); tPrec = ms; tAnim += dt; if (grosT > 0 && (grosT -= dt) <= 0) $('gros').style.opacity = 0;
  if (!enJeu || !V) { const a = ms / 9000; cam.position.set(Math.sin(a) * 9, 9, 3 + Math.cos(a) * 6); cam.lookAt(0, 0, -2); ren.render(sc, cam); return; }
  const me = V.J[moi], st = me[4], actif = (V.ph == 'service' || V.ph == 'brief') && st != 'glisse';
  if (tp) { loc.x = me[0]; loc.z = me[1]; loc.yaw = me[2]; loc.pitch = 0; tp = false; }
  if (st == 'glisse' && G == null) { loc.x = me[0]; loc.z = me[1]; }
  if (actif && verrou()) { let f = (K.has('KeyW') || K.has('ArrowUp') ? 1 : 0) - (K.has('KeyS') || K.has('ArrowDown') ? 1 : 0), s = (K.has('KeyD') || K.has('ArrowRight') ? 1 : 0) - (K.has('KeyA') || K.has('ArrowLeft') ? 1 : 0); const l = Math.hypot(f, s); if (l) { f /= l; s /= l; const v = 4.4 * dt, sy = Math.sin(loc.yaw), cy = Math.cos(loc.yaw); loc.x += (-sy * f + cy * s) * v; loc.z += (-cy * f - sy * s) * v; M.bute(loc); loc.marche = (loc.marche || 0) + dt * 9; } }
  const gl = st == 'glisse' ? 1 : 0; loc.gl = lerp(loc.gl || 0, gl, 1 - Math.exp(-dt * 9)); cam.position.set(loc.x, 1.62 - loc.gl * 1.25 + Math.sin(loc.marche || 0) * .025, loc.z); cam.rotation.set(loc.pitch + loc.gl * .5, loc.yaw, loc.gl * 1.2);
  // les autres
  V.J.forEach((j, i) => { const p = persos[i]; if (!p) return; p.g.visible = i != moi && j[4] != 'out'; const k = 1 - Math.exp(-dt * 12), ox = p.x, oz = p.z; p.x = lerp(p.x, j[0], k); p.z = lerp(p.z, j[1], k); p.yaw += Math.atan2(Math.sin(j[2] - p.yaw), Math.cos(j[2] - p.yaw)) * k; const v = Math.hypot(p.x - ox, p.z - oz) / (dt || 1); p.ph += dt * (2 + v * 2.4);
    p.g.position.set(p.x, 0, p.z); p.g.rotation.y = p.yaw; const tombe = j[4] == 'glisse'; p.b.rotation.x = lerp(p.b.rotation.x, tombe ? -PI / 2 : j[6] ? .35 : 0, k); p.b.position.y = lerp(p.b.position.y, tombe ? .3 : 0, k); const w = v > .4 ? Math.sin(p.ph) * .7 : 0; p.jg.rotation.x = w; p.jd.rotation.x = -w; const porte = j[5] != null; p.bg.rotation.x = j[6] ? -1.1 + Math.sin(tAnim * 12) * .35 : -w * .7; p.bd.rotation.x = porte ? -1.2 + (j[6] ? Math.sin(tAnim * 12) * .35 : 0) : w * .7; });
  // objets
  const vus = new Set(); let tenuK = null; for (const o of V.O) { vus.add(o[0]); let e = objs.get(o[0]); if (!e) { e = { g: modele(o[1]), x: o[2], y: o[3], z: o[4] }; sc.add(e.g); objs.set(o[0], e); } const k = 1 - Math.exp(-dt * 16);
    if (o[5] != null) { if (o[5] == moi) { e.g.visible = false; tenuK = o[1]; continue; } const p = persos[o[5]]; e.g.visible = true; e.x = p.x - Math.sin(p.yaw) * .32 + Math.cos(p.yaw) * .3; e.z = p.z - Math.cos(p.yaw) * .32 - Math.sin(p.yaw) * .3; e.y = o[7] >= 0 ? 1.0 : .25; e.g.rotation.set(0, p.yaw, 0); }
    else { e.g.visible = true; e.x = lerp(e.x, o[2], k); e.y = lerp(e.y, o[3], k); e.z = lerp(e.z, o[4], k); const long = o[1] == 'balai' || o[1] == 'rouleau'; e.g.rotation.set(0, o[0] * 1.3, long && !o[6] ? (o[3] > .2 ? tAnim * 9 : PI / 2 - .04) : 0); }
    e.g.position.set(e.x, e.y + (o[5] == null && (o[1] == 'balai' || o[1] == 'rouleau') && o[3] <= .2 ? .05 : 0), e.z); }
  objs.forEach((e, id) => { if (!vus.has(id)) { sc.remove(e.g); objs.delete(id); } });
  if (tenuK != vmK) { vm.clear(); vmK = tenuK; if (tenuK) { const m = modele(tenuK); const long = tenuK == 'balai' || tenuK == 'rouleau'; m.scale.setScalar(long ? .8 : .7); m.position.y = long ? -.75 : -.1; if (long) m.rotation.x = -.5; m.traverse(x => { x.castShadow = false; }); vm.add(m); } }
  const c = vise(), travail = c && (c.k == 'tache' || c.k == 'pan' || c.k == 'feu') && clicG, veut = travail ? c.k + c.id : ''; if (veut != usage) { usage = veut; agir(travail ? { t: 'use', k: c.k, id: c.id } : { t: 'use' }); }
  vm.position.z = -.72 + (travail ? Math.sin(tAnim * 14) * .12 : 0); vm.rotation.x = travail ? -.5 + Math.sin(tAnim * 14) * .1 : lerp(vm.rotation.x, 0, .2); vm.position.y = -.4 + Math.sin(loc.marche || 0) * .012;
  // taches, murs, feux, peaux
  const vt = new Set(); for (const t of V.T) { if (t[4]) continue; vt.add(t[0]); let m = taches.get(t[0]); if (!m) { m = new T.Mesh(new T.CircleGeometry(.62, 9).rotateX(-PI / 2), new T.MeshStandardMaterial({ color: t[5] ? '#1d1a1a' : ['#6b4a2c', '#5a6b3a', '#7a3f3a'][t[0] % 3], transparent: true, roughness: 1, depthWrite: false })); m.position.set(t[1], .012 + (t[0] % 7) * .001, t[2]); m.rotation.y = t[0]; m.scale.set(1, 1, .7 + (t[0] % 5) * .12); m.receiveShadow = true; sc.add(m); taches.set(t[0], m); } m.material.opacity = .9 * (1 - t[3] * .85); }
  taches.forEach((m, id) => { if (!vt.has(id)) { sc.remove(m); taches.delete(id); } });
  V.P.forEach((p, i) => { let m = pans[i]; if (!m) { const q = M.PANS[i]; m = pans[i] = new T.Mesh(new T.PlaneGeometry(1.9, 1.5), new T.MeshStandardMaterial({ color: '#7d8468', transparent: true, roughness: 1 })); m.position.set(q[0] + q[2] * .03, 1.5, q[1] + q[3] * .03); m.rotation.y = Math.atan2(q[2], q[3]); sc.add(m); } m.visible = p[0] >= 0 && !p[1]; m.material.opacity = 1 - Math.max(0, p[0]) * .9; });
  V.F.forEach((f, i) => { let g = feux[i]; if (!g) { g = feux[i] = new T.Group(); const q = M.POUBELLES[i]; g.position.set(q[0], .7, q[1]); for (let k = 0; k < 3; k++) { const m = new T.Mesh(new T.ConeGeometry(.24 - k * .06, .8 - k * .15, 8), new T.MeshBasicMaterial({ color: ['#ff6a1c', '#ffa62b', '#ffe07a'][k] })); m.position.y = .4 - k * .05; g.add(m); } const l = new T.PointLight('#ff8a30', 6, 7); l.position.y = .6; g.add(l); sc.add(g); } g.visible = !!f; if (f) g.children.forEach((m, k) => { if (m.isMesh) { m.scale.set(1 + Math.sin(tAnim * 13 + k * 2) * .18, (1 + Math.sin(tAnim * 17 + k) * .22) * (1 - (f - 1) * .6), 1 + Math.cos(tAnim * 11 + k) * .18); } }); });
  const vp = new Set(); for (const b of V.B) { vp.add(b[0]); if (!peaux.has(b[0])) { const g = new T.Group(); for (let k = 0; k < 3; k++) { const m = boite(.34, .03, .09, '#f4d02c', 0, .03, 0, g); m.rotation.y = k * PI / 3; } boite(.07, .1, .07, '#c9a51e', 0, .07, 0, g); g.position.set(b[1], 0, b[2]); sc.add(g); peaux.set(b[0], g); } } peaux.forEach((g, id) => { if (!vp.has(id)) { sc.remove(g); peaux.delete(id); } });
  // affichage tête haute
  const sv = V.ph == 'service'; $('hg').textContent = sv ? `Service ${V.n} · ${Math.floor(Math.max(0, V.t) / 60)}:${String(Math.floor(Math.max(0, V.t)) % 60).padStart(2, '0')}` : ''; $('barre').firstChild.style.width = Math.round(V.a * 100) + '%'; $('barre').firstChild.style.background = V.a >= M.SEUIL ? 'var(--vert)' : 'var(--jaune)'; $('bt').textContent = `Travail fait : ${Math.round(V.a * 100)} %, objectif 70 %`;
  $('role').textContent = st == 'out' ? 'Viré' : prive.sab ? 'Saboteur' : 'Employé'; $('role').className = prive.sab ? 'sab' : ''; $('av').textContent = `Avertissements : ${V.ra} sur 2`; $('clic').hidden = verrou() || !(sv || V.ph == 'brief'); $('viseur').className = c ? 'ok' : ''; $('viseur').hidden = !sv;
  let inv = ''; if (sv && st == 'ok') { if (c?.k == 'obj') inv = `<kbd>E</kbd>${c.pose ? 'Enlever' : 'Prendre'} ${NOMS[c.nom]}`; else if (c?.k == 'socle') inv = '<kbd>E</kbd>Remettre sur le socle'; else if (c) inv = `<kbd>Clic</kbd>${c.k == 'tache' ? 'Frotter la tache' : c.k == 'pan' ? 'Repeindre le mur' : 'Éteindre le feu'} (maintenir)`; else if (!tenuK) inv = V.O.some(o => o[5] == null && o[7] < 0) ? '' : ''; } $('invite').innerHTML = inv; $('jauge').hidden = !(travail && c); if (travail && c) $('jauge').firstChild.style.width = Math.round(clamp(c.p, 0, 1) * 100) + '%';
  const B = []; if (sv && st == 'ok') { if (!tenuK) B.push('Mains vides : va chercher un outil à la réserve, ou ramasse une œuvre tombée'); else { B.push(`Tu tiens ${NOMS[tenuK]}`); B.push(tenuK == 'balai' ? 'Vise une tache au sol et maintiens le clic' : tenuK == 'rouleau' ? 'Vise un pan de mur sale et maintiens le clic' : tenuK == 'extincteur' ? 'Vise un feu et maintiens le clic' : 'Rapporte-la sur son socle vide'); B.push('<kbd>Clic droit</kbd>lancer'); } } if (st == 'out') B.push('Tu es viré : tu peux te promener, plus agir'); const hb = B.map(x => `<div>${x}</div>`).join(''); if ($('bas').dataset.h != hb) { $('bas').dataset.h = hb; $('bas').innerHTML = hb; }
  $('sab').hidden = !(prive.sab && sv && st != 'out'); if (prive.sab && sv) { const pb = poubelleProche(), hs = `<div class="${prive.cd[0] > 0 ? 'att' : ''}"><kbd>1</kbd>Peau de banane${prive.cd[0] > 0 ? ` (${Math.ceil(prive.cd[0])} s)` : ''}</div><div class="${prive.cd[1] > 0 || pb < 0 ? 'att' : ''}"><kbd>2</kbd>Feu de poubelle${prive.cd[1] > 0 ? ` (${Math.ceil(prive.cd[1])} s)` : pb < 0 ? ' : approche d\'une poubelle' : ''}</div>`; if ($('sab').dataset.h != hs) { $('sab').dataset.h = hs; $('sab').innerHTML = hs; } }
  panneau(); ren.render(sc, cam);
}

// ================= horloge commune : règles chez l'hôte, envois réseau
let acc = 0, tDern = performance.now(), nTic = 0, attente = [];
function tic() {
  const now = performance.now(), dt = Math.min(.25, (now - tDern) / 1000); tDern = now; nTic++; if (!enJeu) return;
  if (G) { const p = G.joueurs[moi]; if (!tp && p.st == 'ok' && (G.phase == 'service' || G.phase == 'brief')) { p.x = loc.x; p.z = loc.z; } p.yaw = loc.yaw; p.pitch = loc.pitch;
    acc += dt; while (acc >= 1 / 30) { acc -= 1 / 30; G.pas(1 / 30); } const ev = G.ev.splice(0); V = G.vue(); if (G.phase == 'fin') V.q = G.qui(); prive = G.prive(moi); effets(ev); attente.push(...ev.filter(e => e.t != 'peau'));
    if (nTic % 3 == 0 && Hn) { for (const P of Hn.players) if (P.id >= 0) P.send({ t: 'v', v: V, p: G.prive(P.id), e: attente }); attente = []; } }
  else if (C && nTic % 2 == 0) C.send({ t: 'p', x: +loc.x.toFixed(2), z: +loc.z.toFixed(2), y: +loc.yaw.toFixed(2), pi: +loc.pitch.toFixed(2) });
}
try { const w = new Worker(URL.createObjectURL(new Blob(['setInterval(()=>postMessage(0),33)'], { type: 'text/javascript' }))); w.onmessage = tic; } catch { setInterval(tic, 33); }

// ================= salon
const prenom = () => N.cleanName($('nom').value) || 'Joueur';
function listeSalon(L) { $('liste').innerHTML = L.map((n, i) => `<span class="pastille"><i style="background:${colDe(i)}"></i>${n}</span>`).join(''); }
function majSalon() { if (!Hn) return; const L = [prenom(), ...[...Hn.players].map(P => P.name)], bots = $('bots').checked ? Math.max(0, 6 - L.length) : 0, tout = [...L, ...Array.from({ length: bots }, (_, i) => `Bot ${i + 1}`)]; listeSalon(tout); $('lancer').disabled = tout.length < 4; $('se').textContent = tout.length < 4 ? 'Il faut au moins 4 joueurs, bots compris.' : ''; Hn.all({ t: 'salon', L: tout }); }
async function creer() {
  $('err').textContent = 'Ouverture de la partie…'; S.init();
  try { Hn = await N.host({ onState: s => { $('se').textContent = s; }, onMsg: (P, m) => { if (!G || P.id < 0) return; if (m.t == 'p') { const p = G.joueurs[P.id]; if (p && p.st == 'ok' && (G.phase == 'service' || G.phase == 'brief') && Number.isFinite(m.x) && Number.isFinite(m.z)) { p.x = clamp(m.x, -14.6, 14.6); p.z = clamp(m.z, -10.6, 10.6); } if (p) { p.yaw = +m.y || 0; p.pitch = +m.pi || 0; } } else if (m.t == 'a' && m.a && typeof m.a == 'object') G.agir(P.id, m.a); },
      onJoin: P => { if (G) return 'La partie a déjà commencé.'; if (Hn.players.size >= 9) return 'La partie est pleine.'; P.id = -1; P.send({ t: 'bienvenue' }); setTimeout(majSalon, 0); }, onLeave: P => { if (G && P.id >= 0) { G.joueurs[P.id].bot = true; fil(`${P.name} est parti, un bot le remplace`); } else majSalon(); } });
    $('err').textContent = ''; $('menu').hidden = true; $('salon').hidden = false; $('hote').hidden = false; $('attente').hidden = true; $('lancer').hidden = $('lbots').hidden = false; $('code').textContent = Hn.code; $('lien').textContent = N.link(Hn.code); majSalon();
  } catch (e) { $('err').textContent = N.why(e); }
}
function lancer() { const P = [...Hn.players], noms = [{ nom: prenom() }, ...P.map(p => ({ nom: p.name }))]; if ($('bots').checked) while (noms.length < 6) noms.push({ nom: `Bot ${noms.length - P.length}`, bot: true }); if (noms.length < 4) return; G = M.creer(noms); P.forEach((p, i) => { p.id = i + 1; p.send({ t: 'debut', id: p.id, qui: G.qui() }); }); attente = []; demarre(0, G.qui()); }
function retourSalon() { G = null; enJeu = false; V = null; $('pan').hidden = true; $('hud').hidden = true; $('salon').hidden = false; document.exitPointerLock?.(); Hn?.all({ t: 'retour' }); Hn?.players.forEach(P => P.id = -1); majSalon(); }
async function rejoindre(e) { e?.preventDefault(); const code = N.cleanCode($('cj').value); if (code.length < 4) { $('err').textContent = 'Le code fait 4 lettres.'; return; } $('err').textContent = 'Connexion…'; S.init();
  try { C = await N.join(code, { name: prenom(), kind: 'pc', onMsg: recu, onLost: () => quitter('La liaison avec l\'hôte est coupée.') }); $('err').textContent = ''; $('menu').hidden = true; $('salon').hidden = false; $('hote').hidden = true; $('attente').hidden = false; $('lancer').hidden = $('lbots').hidden = true; } catch (x) { $('err').textContent = x.type == 'refus' ? x.m : N.why(x); } }
function recu(m) { if (m.t == 'salon') listeSalon(m.L); else if (m.t == 'debut') demarre(m.id, m.qui); else if (m.t == 'v' && enJeu) { V = m.v; prive = m.p; effets(m.e); } else if (m.t == 'retour') { enJeu = false; V = null; $('pan').hidden = true; $('hud').hidden = true; $('salon').hidden = false; document.exitPointerLock?.(); } else if (m.t == 'fini') quitter('L\'hôte a fermé la partie.'); }
function quitter(msg) { Hn?.close(); C?.close(); Hn = C = G = null; enJeu = false; V = null; for (const i of ['salon', 'pan', 'hud']) $(i).hidden = true; $('menu').hidden = false; $('err').textContent = typeof msg == 'string' ? msg : ''; document.exitPointerLock?.(); }
$('creer').onclick = creer; $('fj').onsubmit = rejoindre; $('lancer').onclick = lancer; $('quitter').onclick = () => quitter(); $('bots').onchange = majSalon; $('nom').oninput = () => { try { localStorage.setItem('balai-nom', $('nom').value); } catch { } majSalon(); };
$('copie').onclick = async () => { try { await navigator.clipboard.writeText($('lien').textContent); $('copie').textContent = 'Copié'; } catch { $('copie').textContent = 'Copie le lien à la main'; } setTimeout(() => { $('copie').textContent = 'Copier le lien'; }, 1800); };
try { $('nom').value = localStorage.getItem('balai-nom') || ''; } catch { } { const h = N.cleanCode(location.hash.slice(1)); if (h.length == 4) $('cj').value = h; }
addEventListener('beforeunload', e => { if (Hn?.players.size && G) e.preventDefault(); }); addEventListener('pagehide', () => { C?.close(); });
decor(); $('charge').hidden = true; requestAnimationFrame(image);
window.__b = { get G() { return G; }, get V() { return V; }, get prive() { return prive; }, loc, agir, vise, get moi() { return moi; }, ren, tic, image };
