// Coup de balai : affichage, commandes, salon et liaison. Les règles sont dans monde.js.
import * as T from 'three';
import * as M from './monde-1798134431.js';
import * as N from './reseau-1798134431.js';
import * as S from './son-1798134431.js';
import * as Vx from './voix-1798134431.js';
const $ = i => document.getElementById(i), PI = Math.PI, clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const NOMS = { balai: 'le balai', rouleau: 'le rouleau', extincteur: "l'extincteur", vase: 'le vase', buste: 'le buste', amphore: "l'amphore", masque: 'le masque', couronne: 'la couronne' };

// ================= image
const ren = new T.WebGLRenderer({ canvas: $('c'), antialias: true }); ren.shadowMap.enabled = true; ren.shadowMap.type = T.PCFSoftShadowMap; ren.toneMapping = T.ACESFilmicToneMapping; ren.toneMappingExposure = 1.1;
const sc = new T.Scene(); sc.background = new T.Color('#a9cfe4');
const cam = new T.PerspectiveCamera(74, 1, .05, 90); cam.rotation.order = 'YXZ'; sc.add(cam);
const taille = () => { ren.setPixelRatio(Math.min(devicePixelRatio, 2)); ren.setSize(innerWidth, innerHeight, false); cam.aspect = innerWidth / innerHeight; cam.updateProjectionMatrix(); }; addEventListener('resize', taille); taille();
sc.add(new T.HemisphereLight('#e6f0ff', '#9a8268', 1.05));
{ const l = new T.DirectionalLight('#fff0d2', 2.3); l.position.set(9, 22, 7); l.castShadow = true; l.shadow.mapSize.set(2048, 2048); const c = l.shadow.camera; c.left = -20; c.right = 20; c.top = 16; c.bottom = -16; c.far = 60; l.shadow.bias = -.0006; l.shadow.normalBias = .03; sc.add(l); }
const mats = {}, mat = (c, o = {}) => mats[c + JSON.stringify(o)] ??= new T.MeshStandardMaterial({ color: c, roughness: .85, ...o });
const maille = (g, c, x, y, z, p = sc, o) => { const m = new T.Mesh(g, typeof c == 'string' ? mat(c, o) : c); m.position.set(x, y, z); m.castShadow = m.receiveShadow = true; p.add(m); return m; };
const boite = (w, h, d, c, x, y, z, p, o) => maille(new T.BoxGeometry(w, h, d), c, x, y, z, p, o), cyl = (r, h, c, x, y, z, p, o, r2 = r) => maille(new T.CylinderGeometry(r2, r, h, 16), c, x, y, z, p, o);

const alea = n => { let s = n * 9301 + 49297; return () => (s = (s * 233280 + 12345) % 2147483647) / 2147483647; };
const toile = (w, h, f, rep) => { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h); const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; if (rep) { t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(...rep); } return t; };
const grain = (g, w, h, n, a) => { for (let i = 0; i < n; i++) { g.fillStyle = `rgba(${Math.random() < .5 ? '0,0,0' : '255,255,255'},${Math.random() * a})`; g.fillRect(Math.random() * w, Math.random() * h, 2 + Math.random() * 3, 2 + Math.random() * 3); } };
const SOLS = {
  parquet: (c, rep) => toile(256, 256, (g, w, h) => { g.fillStyle = c; g.fillRect(0, 0, w, h); for (let y = 0; y < 8; y++) for (let x = -1; x < 3; x++) { const X = x * 128 + (y % 2) * 64; g.fillStyle = `rgba(${Math.random() < .5 ? '60,30,10' : '255,230,190'},${Math.random() * .16})`; g.fillRect(X, y * 32, 128, 32); g.strokeStyle = 'rgba(50,25,10,.35)'; g.lineWidth = 1.5; g.strokeRect(X + .5, y * 32 + .5, 128, 32); } grain(g, w, h, 500, .05); }, rep),
  dalles: (c, rep) => toile(256, 256, (g, w, h) => { for (let y = 0; y < 2; y++) for (let x = 0; x < 2; x++) { g.fillStyle = (x + y) % 2 ? c : '#c9c0ae'; g.fillRect(x * 128, y * 128, 128, 128); } grain(g, w, h, 900, .05); g.strokeStyle = 'rgba(90,80,65,.5)'; g.lineWidth = 2; for (let i = 0; i <= 2; i++) { g.beginPath(); g.moveTo(i * 128, 0); g.lineTo(i * 128, h); g.moveTo(0, i * 128); g.lineTo(w, i * 128); g.stroke(); } }, rep),
  uni: (c, rep) => toile(128, 128, (g, w, h) => { g.fillStyle = c; g.fillRect(0, 0, w, h); grain(g, w, h, 1400, .09); }, rep)
};
// un tableau inventé par numéro : paysage, formes ou portrait, jamais deux fois le même
function tableau(n) { const r = alea(n + 3), P = ['#e0432f', '#2f7fe0', '#f2c230', '#3fae5a', '#9a5fd0', '#f08a2c', '#29b8b0', '#f3ead8', '#2a2530', '#ee7fb0'], c = () => P[r() * P.length | 0];
  return toile(256, 192, (g, w, h) => { const k = n % 3; if (k == 0) { const s = g.createLinearGradient(0, 0, 0, h); s.addColorStop(0, c()); s.addColorStop(1, '#f6e3c0'); g.fillStyle = s; g.fillRect(0, 0, w, h); g.fillStyle = '#fff4c4'; g.beginPath(); g.arc(40 + r() * 170, 30 + r() * 50, 16 + r() * 14, 0, 7); g.fill(); for (let i = 0; i < 3; i++) { g.fillStyle = ['#5f8f6a', '#3f6b4f', '#2c4d38'][i]; g.beginPath(); g.moveTo(0, h); for (let x = 0; x <= w; x += 16) g.lineTo(x, h * (.55 + i * .13) + Math.sin(x * .03 + r() * 6 + i) * 14); g.lineTo(w, h); g.fill(); } }
    else if (k == 1) { g.fillStyle = '#f3ead8'; g.fillRect(0, 0, w, h); for (let i = 0; i < 7; i++) { g.fillStyle = c(); g.globalAlpha = .85; if (r() < .5) g.fillRect(r() * w * .8, r() * h * .8, 30 + r() * 90, 20 + r() * 80); else { g.beginPath(); g.arc(r() * w, r() * h, 14 + r() * 36, 0, 7); g.fill(); } } g.globalAlpha = 1; g.strokeStyle = '#2a2530'; g.lineWidth = 4; for (let i = 0; i < 3; i++) { g.beginPath(); g.moveTo(r() * w, r() * h); g.lineTo(r() * w, r() * h); g.stroke(); } }
    else { g.fillStyle = c(); g.fillRect(0, 0, w, h); g.fillStyle = 'rgba(0,0,0,.25)'; g.fillRect(0, 0, w, h); g.fillStyle = c(); g.beginPath(); g.ellipse(w / 2, h * 1.05, 70, 70, 0, 0, 7); g.fill(); g.fillStyle = '#f0c9a0'; g.beginPath(); g.ellipse(w / 2, h * .42, 34, 42, 0, 0, 7); g.fill(); g.fillStyle = c(); g.beginPath(); g.ellipse(w / 2, h * .24, 40, 22, 0, PI, 0); g.fill(); } grain(g, w, h, 600, .06); }); }
const texte = (t, w, h, fond, coul) => toile(w, h, g => { g.fillStyle = fond; g.fillRect(0, 0, w, h); g.fillStyle = coul; g.font = `700 ${h * .56}px Georgia,serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(t, w / 2, h / 2 + 2, w - 16); });
const plan = (w, h, tex, x, y, z, ry, p = sc, o = {}) => { const m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshStandardMaterial({ map: tex, roughness: .8, ...o })); m.position.set(x, y, z); m.rotation.y = ry; m.receiveShadow = true; p.add(m); return m; };
function decor() {
  sc.background = toile(8, 256, (g, w, h) => { const s = g.createLinearGradient(0, 0, 0, h); s.addColorStop(0, '#6fa8d8'); s.addColorStop(.6, '#bcdcf0'); s.addColorStop(1, '#eef4f2'); g.fillStyle = s; g.fillRect(0, 0, w, h); });
  const S = [['parquet', '#b98554'], ['parquet', '#c4925c'], ['parquet', '#b98554'], ['dalles', '#e9e2d2'], ['uni', '#a3a39d'], ['uni', '#4f8a6c'], ['uni', '#8a8d95']];
  M.SALLES.forEach((s, i) => { const w = s[3] - s[1], d = s[4] - s[2], m = new T.Mesh(new T.PlaneGeometry(w, d).rotateX(-PI / 2), new T.MeshStandardMaterial({ map: SOLS[S[i][0]](S[i][1], [w / (i == 3 ? 2 : 2.4), d / (i == 3 ? 2 : 2.4)]), roughness: i < 4 ? .55 : .95 })); m.position.set((s[1] + s[3]) / 2, 0, (s[2] + s[4]) / 2); m.receiveShadow = true; sc.add(m); });
  maille(new T.PlaneGeometry(200, 200).rotateX(-PI / 2), '#7c9a76', 0, -.05, 0).castShadow = false;
  // tapis du hall
  { const m = new T.Mesh(new T.PlaneGeometry(2.6, 8.2).rotateX(-PI / 2), new T.MeshStandardMaterial({ map: toile(64, 256, (g, w, h) => { g.fillStyle = '#9c2f2a'; g.fillRect(0, 0, w, h); g.strokeStyle = '#e0b23c'; g.lineWidth = 3; g.strokeRect(5, 5, w - 10, h - 10); grain(g, w, h, 500, .08); }), roughness: 1 })); m.position.set(0, .012, 2.5); m.receiveShadow = true; sc.add(m); }
  const mur = toile(128, 128, (g, w, h) => { g.fillStyle = '#f3e8d4'; g.fillRect(0, 0, w, h); grain(g, w, h, 900, .035); }, [3, 1]), mm = new T.MeshStandardMaterial({ map: mur, roughness: .95 });
  for (const [a, b, c, d] of M.MURS) { const X = (a + c) / 2, Z = (b + d) / 2; maille(new T.BoxGeometry(c - a, M.H, d - b), mm, X, M.H / 2, Z); boite(c - a + .07, .22, d - b + .07, '#6f5340', X, .11, Z); boite(c - a + .05, .06, d - b + .05, '#d8c39c', X, 1.05, Z); boite(c - a + .09, .14, d - b + .09, '#e6d6b6', X, M.H + .02, Z); }
  // portes : linteau, encadrement en bois, nom de la salle où l'on entre
  for (const [a, b, x, z] of M.PORTES) { const hz = z == -2 || z == 7, w = hz ? 2.4 : M.EP, d = hz ? M.EP : 2.4; maille(new T.BoxGeometry(w, M.H - 2.45, d), mm, x, (M.H + 2.45) / 2, z); boite(hz ? 2.56 : M.EP + .1, .14, hz ? M.EP + .1 : 2.56, '#6f5340', x, 2.45, z); for (const k of [-1.24, 1.24]) boite(hz ? .14 : M.EP + .1, 2.45, hz ? M.EP + .1 : .14, '#6f5340', x + (hz ? k : 0), 1.225, z + (hz ? 0 : k));
    const ca = M.SALLES[a], cote = hz ? Math.sign((ca[2] + ca[4]) / 2 - z) : Math.sign((ca[1] + ca[3]) / 2 - x); for (const [sal, k] of [[b, cote], [a, -cote]]) plan(1.9, .34, texte(M.SALLES[sal][0], 384, 64, '#2f3e55', '#f3ead8'), x + (hz ? 0 : k * (M.EP / 2 + .012)), 2.9, z + (hz ? k * (M.EP / 2 + .012) : 0), hz ? (k > 0 ? 0 : PI) : (k > 0 ? PI / 2 : -PI / 2)); }
  // verrière et lampes
  for (let x = -12; x <= 12; x += 4) boite(.14, .22, 22.3, '#3d4654', x, M.H + .25, 0); for (let z = -8; z <= 8; z += 4) boite(30.3, .22, .14, '#3d4654', 0, M.H + .25, z);
  [[-10, -6.5, 1], [0, -6.5, 1], [10, -6.5, 1], [-8, 2.5, 0], [8, 2.5, 0], [0, 9, 0]].forEach(([x, z, l]) => { cyl(.012, .7, '#222', x, M.H - .2, z).castShadow = false; const a = maille(new T.ConeGeometry(.34, .3, 16, 1, true), '#2f3e55', x, M.H - .62, z, sc, { side: 2 }); a.castShadow = false; maille(new T.SphereGeometry(.1, 10, 8), new T.MeshBasicMaterial({ color: '#fff1c4' }), x, M.H - .72, z).castShadow = false; if (l) { const p = new T.PointLight('#ffdca0', 9, 11, 1.6); p.position.set(x, M.H - .8, z); sc.add(p); } });
  for (const [x, z] of M.SOCLES) { boite(.84, .9, .84, '#f8f4ec', x, .45, z); boite(.96, .08, .96, '#d9d0c0', x, .04, z); boite(.92, .06, .92, '#e9e2d4', x, .93, z); }
  for (const [x, z] of M.POUBELLES) { cyl(.3, .75, '#3f6b4f', x, .375, z, sc, {}, .36); cyl(.38, .05, '#2c4d38', x, .76, z); cyl(.31, .04, '#e0b23c', x, .55, z); }
  // bureau : table, tableau de service, pointeuse
  boite(3.4, .07, .8, '#8a6a4a', 0, .8, 10.3); for (const x of [-1.55, 1.55]) boite(.1, .8, .7, '#6f5340', x, .4, 10.3); plan(2.4, 1.2, toile(384, 192, (g, w, h) => { g.fillStyle = '#2f3e55'; g.fillRect(0, 0, w, h); g.fillStyle = '#f3ead8'; g.font = '700 30px Georgia,serif'; g.textAlign = 'center'; g.fillText('ÉQUIPE DE MÉNAGE', w / 2, 44); g.font = '500 20px system-ui,Arial'; ['Service : 2 min 30', 'Objectif : 70 % du travail', 'Fin de service : vote au bureau'].forEach((t, i) => g.fillText(t, w / 2, 88 + i * 32)); }), 0, 2.05, 10.84, PI); boite(2.52, 1.32, .05, '#6f5340', 0, 2.05, 10.875); boite(.45, .62, .1, '#c8452e', 2.7, 1.5, 10.82); boite(.3, .16, .02, '#f3ead8', 2.7, 1.62, 10.76);
  // réserve et benne
  boite(4.6, 1.9, .5, '#7b8794', -11.6, .95, 10.6); for (const y of [.5, 1.1, 1.7]) boite(4.7, .05, .58, '#59626d', -11.6, y, 10.6); for (let i = 0; i < 5; i++) boite(.36, .3, .36, ['#c8452e', '#2f7fe0', '#f2c230', '#e9e2d4', '#3fae5a'][i], -13.4 + i * .9, 1.28, 10.6);
  boite(2.2, 1.3, 1.6, '#2f7d5b', M.BENNE[0], .65, M.BENNE[1]); boite(2.3, .1, 1.7, '#256349', M.BENNE[0], 1.3, M.BENNE[1]); boite(2, .04, 1.4, '#0d1c14', M.BENNE[0], 1.36, M.BENNE[1]); plan(1.3, .3, texte('BENNE', 256, 64, '#256349', '#f3ead8'), M.BENNE[0], .75, M.BENNE[1] - .81, PI);
  // bancs et plantes
  for (const x of [-4.75, 4.75]) { boite(1.7, .1, .5, '#8a6a4a', x, .46, -1.55); for (const k of [-.7, .7]) boite(.1, .44, .44, '#3d4654', x + k, .22, -1.55); }
  for (const [x, z] of [[-14.3, -10.3], [14.3, -10.3], [-14.3, 6.3], [14.3, 6.3], [-5.7, -2.7], [5.7, -2.7]]) { cyl(.22, .4, '#b5673a', x, .2, z, sc, {}, .28); for (let i = 0; i < 5; i++) { const a = i * 1.3; maille(new T.SphereGeometry(.26 - i * .02, 8, 6), ['#3f8a55', '#4fa064', '#357548'][i % 3], x + Math.sin(a) * .14, .62 + i * .16, z + Math.cos(a) * .14); } }
  // tableaux encadrés, avec leur cartel
  const T2 = [...[-13, -6.5, -3, 3, 6.5, 13].map(x => [x, -1.835, 0, 1]), ...[-13, -7.2, -2.8, 2.8, 7.2, 13].map(x => [x, -2.165, 0, -1]), ...[-9.2, -3.9].flatMap(z => [[-5.165, z, -1, 0], [-4.835, z, 1, 0], [4.835, z, -1, 0], [5.165, z, 1, 0]])];
  T2.forEach(([x, z, nx, nz], i) => { const g = new T.Group(), gd = i % 4 == 3; g.position.set(x, 1.95, z); g.rotation.y = Math.atan2(nx, nz); sc.add(g); const w = gd ? 1.9 : 1.4, h = gd ? 1.35 : 1.05; boite(w + .2, h + .2, .07, '#b8923a', 0, 0, .03, g, { metalness: .5, roughness: .45 }); boite(w + .08, h + .08, .09, '#3a2c22', 0, 0, .03, g); plan(w, h, tableau(i), 0, 0, .08, 0, g); boite(.3, .1, .02, '#e9e2d4', 0, -h / 2 - .3, .01, g); });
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

const EC = [], eclab = n => EC[n] ??= toile(128, 128, (g, w, h) => { const r = alea(n + 11); g.fillStyle = '#fff'; for (let i = 0; i < 16; i++) { const a = r() * 6.283, d = r() * 30; g.beginPath(); g.arc(64 + Math.cos(a) * d, 64 + Math.sin(a) * d, 8 + r() * 20, 0, 7); g.fill(); } for (let i = 0; i < 12; i++) { const a = r() * 6.283, d = 40 + r() * 20; g.beginPath(); g.arc(64 + Math.cos(a) * d, 64 + Math.sin(a) * d, 1.5 + r() * 4, 0, 7); g.fill(); } });
let ECA = null; const ecaille = () => ECA ??= toile(256, 192, (g, w, h) => { const r = alea(5); g.fillStyle = '#8a8f74'; g.beginPath(); g.moveTo(14, 20); for (let x = 14; x < w - 10; x += 22) g.lineTo(x, 10 + r() * 18); for (let y = 20; y < h - 10; y += 22) g.lineTo(w - 8 - r() * 18, y); for (let x = w - 14; x > 10; x -= 22) g.lineTo(x, h - 8 - r() * 18); for (let y = h - 20; y > 10; y -= 22) g.lineTo(8 + r() * 18, y); g.fill(); for (let i = 0; i < 26; i++) { g.fillStyle = r() < .5 ? 'rgba(60,66,48,.5)' : 'rgba(190,190,160,.45)'; g.beginPath(); g.arc(30 + r() * (w - 60), 30 + r() * (h - 60), 5 + r() * 16, 0, 7); g.fill(); } g.strokeStyle = 'rgba(40,40,30,.6)'; g.lineWidth = 1.5; for (let i = 0; i < 9; i++) { g.beginPath(); let x = 30 + r() * (w - 60), y = 30 + r() * (h - 60); g.moveTo(x, y); for (let k = 0; k < 5; k++) { x += (r() - .5) * 40; y += (r() - .5) * 40; g.lineTo(x, y); } g.stroke(); } });
let HAL = null; const halo = () => HAL ??= toile(64, 64, (g, w) => { const s = g.createRadialGradient(32, 32, 0, 32, 32, 32); s.addColorStop(0, 'rgba(255,255,255,.9)'); s.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = s; g.fillRect(0, 0, w, w); });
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
addEventListener('keydown', e => { if (e.target.tagName == 'INPUT') return; K.add(e.code); if (e.code == 'KeyM') S.bascule(); if (e.code == 'KeyV') { Vx.couper(); majMic(); } if (e.code == 'KeyH' && enJeu) aide = !aide; if (!enJeu || e.repeat) return; const c = vise();
  if (e.code == 'KeyE' && c) { if (c.k == 'obj') agir({ t: 'prend', id: c.id }); else if (c.k == 'socle') agir({ t: 'pose', id: c.id }); }
  if (e.code == 'KeyG') lance(); if (e.code == 'Digit1' || e.code == 'Numpad1') agir({ t: 'peau' }); if (e.code == 'Digit2' || e.code == 'Numpad2') { const i = poubelleProche(); if (i >= 0) agir({ t: 'feu', id: i }); } });
addEventListener('keyup', e => K.delete(e.code)); addEventListener('blur', () => { K.clear(); clicG = false; });
const lance = () => { const cp = Math.cos(loc.pitch); agir({ t: 'lance', d: [-Math.sin(loc.yaw) * cp, Math.sin(loc.pitch), -Math.cos(loc.yaw) * cp], f: 9 }); };
const verrou = () => document.pointerLockElement == $('c');
$('c').addEventListener('mousedown', e => { if (!enJeu) return; if (!verrou()) { if (V && (V.ph == 'service' || V.ph == 'brief')) $('c').requestPointerLock?.(); return; } if (e.button == 0) clicG = true; if (e.button == 2) lance(); });
addEventListener('mouseup', e => { if (e.button == 0) clicG = false; }); addEventListener('contextmenu', e => e.preventDefault());
addEventListener('mousemove', e => { if (!verrou()) return; loc.yaw -= e.movementX * .0023; loc.pitch = clamp(loc.pitch - e.movementY * .0023, -1.45, 1.45); });

// ---------- sons, messages
let voixIds = []; const majMic = () => { const e = Vx.etat(); $('mics').textContent = e.micro ? `Micro ouvert. ${e.liens} liaison${e.liens > 1 ? 's' : ''} vocale${e.liens > 1 ? 's' : ''}.` : 'Sans micro, tu entends quand même les autres.'; $('mic').hidden = e.micro; $('mi').textContent = !e.micro ? 'Pas de micro' : e.muet ? 'Micro coupé (V)' : 'Micro ouvert (V pour couper)'; $('mi').className = e.micro && e.muet ? 'coupe' : ''; };
$('mic').onclick = async () => { try { await Vx.micro(); } catch { $('mics').textContent = 'Micro refusé ou introuvable. Autorise-le dans le navigateur, puis réessaie.'; return; } majMic(); };
const volVoix = id => { const j = voixIds.indexOf(id); if (!enJeu || !V || j < 0) return 1; const o = V.J[j], me = V.J[moi]; if (o[4] == 'out' && me[4] != 'out') return 0; if (V.ph != 'service') return 1; const d = Math.hypot(o[0] - loc.x, o[1] - loc.z); return (M.salle(o[0], o[1]) == M.salle(loc.x, loc.z) ? 1 : .4) * clamp(1 - (d - 3) / 13, 0, 1) ** 1.5; };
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
const TOUCHES = `<div class="touches"><kbd>ZQSD</kbd><span>marcher</span><kbd>Souris</kbd><span>regarder</span><kbd>E</kbd><span>prendre un outil ou une œuvre, la poser sur son socle</span><kbd>Clic gauche</kbd><span>maintenir pour nettoyer ce que tu vises</span><kbd>Clic droit</kbd><span>lancer ce que tu tiens (un collègue aux mains vides l'attrape)</span><kbd>V</kbd><span>couper ou rouvrir ton micro</span><kbd>H</kbd><span>revoir cette fiche</span></div>`;
const carteRole = () => (prive.sab ? `<h2 class="alerte">Tu es le saboteur</h2><p>Fais rater le travail <b>sans te faire repérer</b>. Fais semblant de nettoyer, et frappe quand personne ne regarde.</p><ul class="outils"><li><kbd>1</kbd><b>Peau de banane</b> posée à tes pieds : le prochain qui passe glisse et lâche son outil.</li><li><kbd>2</kbd><b>Feu de poubelle</b> près d'une poubelle : il salit le sol autour tant qu'on ne l'éteint pas.</li><li><b>Benne</b> lance un outil dans la benne du local poubelles : il disparaît.</li><li><b>Œuvres</b> enlève-les de leur socle avec <kbd>E</kbd>.</li></ul><p>Tu gagnes si deux services finissent sous 70 %, si tu tiens cinq services, ou s'il ne reste qu'un employé.${prive.amis.length ? ' Ton complice : ' + prive.amis.map(i => past(i)).join('') : ''}</p>` : `<h2 style="color:var(--vert)">Tu es employé</h2><p>Nettoie le musée avant la fin du service. <b>La réserve est à gauche en sortant du bureau</b> : les outils y sont.</p><ul class="outils"><li><b>Balai</b> les taches au sol.</li><li><b>Rouleau</b> les pans de mur écaillés.</li><li><b>Mains vides</b> ramasse les œuvres tombées et repose-les sur leur socle.</li><li><b>Extincteur</b> les feux de poubelle (le balai marche aussi, en plus lent).</li></ul><p><b>Quelqu'un sabote.</b> Retiens qui traînait près d'un feu ou d'une peau de banane, et qui ne travaille pas. À la fin du service, vous votez.</p>`) + TOUCHES;
let aide = false;
function panneau() {
  const ph = V.ph, P = $('pan'), c = $('pc'); { const cr = $('cr'); if (cr) cr.textContent = Math.max(0, Math.ceil(V.t)); } if (ph == phaseVue && ph != 'vote' && !(ph == 'service' && (aide || !P.hidden))) return; const neuf = ph != phaseVue; phaseVue = ph;
  if (ph == 'service') { P.hidden = !aide; if (aide && c.dataset.a != '1') { c.dataset.a = '1'; c.innerHTML = carteRole() + '<p class="petit"><kbd>H</kbd>fermer</p>'; } return; } P.hidden = false; c.dataset.a = ''; aide = false;
  if (ph == 'brief') { c.innerHTML = carteRole() + `<p><b>Le service commence dans <span id="cr"></span> s.</b> Clique dans l'image pour diriger le regard.</p>`; aVote = false; return; }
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
const lerp = (a, b, k) => a + (b - a) * k; let tPrec = 0, tAnim = 0, nImg = 0;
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
  const vt = new Set(); for (const t of V.T) { if (t[4]) continue; vt.add(t[0]); let m = taches.get(t[0]); if (!m) { m = new T.Mesh(new T.PlaneGeometry(1.7, 1.7).rotateX(-PI / 2), new T.MeshStandardMaterial({ map: eclab(t[0] % 4), color: t[5] ? '#1d1a1a' : ['#6b4a2c', '#5a6b3a', '#7a3f3a'][t[0] % 3], transparent: true, roughness: .6, depthWrite: false })); m.position.set(t[1], .012 + (t[0] % 7) * .001, t[2]); m.rotation.y = t[0]; m.scale.set(1, 1, .7 + (t[0] % 5) * .12); m.receiveShadow = true; sc.add(m); taches.set(t[0], m); } m.material.opacity = .9 * (1 - t[3] * .85); }
  taches.forEach((m, id) => { if (!vt.has(id)) { sc.remove(m); taches.delete(id); } });
  V.P.forEach((p, i) => { let m = pans[i]; if (!m) { const q = M.PANS[i]; m = pans[i] = new T.Mesh(new T.PlaneGeometry(1.9, 1.5), new T.MeshStandardMaterial({ map: ecaille(), transparent: true, roughness: 1 })); m.position.set(q[0] + q[2] * .03, 1.5, q[1] + q[3] * .03); m.rotation.y = Math.atan2(q[2], q[3]); sc.add(m); } m.visible = p[0] >= 0 && !p[1]; m.material.opacity = 1 - Math.max(0, p[0]) * .9; });
  V.F.forEach((f, i) => { let g = feux[i]; if (!g) { g = feux[i] = new T.Group(); const q = M.POUBELLES[i]; g.position.set(q[0], .7, q[1]); for (let k = 0; k < 3; k++) { const m = new T.Mesh(new T.ConeGeometry(.24 - k * .06, .8 - k * .15, 8), new T.MeshBasicMaterial({ color: ['#ff6a1c', '#ffa62b', '#ffe07a'][k] })); m.position.y = .4 - k * .05; g.add(m); } const l = new T.Sprite(new T.SpriteMaterial({ map: halo(), color: '#ff9a3c', transparent: true, blending: T.AdditiveBlending, depthWrite: false })); l.scale.set(3.2, 3.2, 1); l.position.y = .5; g.add(l); sc.add(g); } g.visible = !!f; if (f) g.children.forEach((m, k) => { if (m.isMesh) { m.scale.set(1 + Math.sin(tAnim * 13 + k * 2) * .18, (1 + Math.sin(tAnim * 17 + k) * .22) * (1 - (f - 1) * .6), 1 + Math.cos(tAnim * 11 + k) * .18); } }); });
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
  const now = performance.now(), dt = Math.min(.25, (now - tDern) / 1000); tDern = now; nTic++; if (nTic % 4 == 0) { Vx.volumes(volVoix); majMic(); } if (!enJeu) return;
  if (G) { const p = G.joueurs[moi]; if (!tp && p.st == 'ok' && (G.phase == 'service' || G.phase == 'brief')) { p.x = loc.x; p.z = loc.z; } p.yaw = loc.yaw; p.pitch = loc.pitch;
    acc += dt; while (acc >= 1 / 30) { acc -= 1 / 30; G.pas(1 / 30); } const ev = G.ev.splice(0); V = G.vue(); if (G.phase == 'fin') V.q = G.qui(); prive = G.prive(moi); effets(ev); attente.push(...ev.filter(e => e.t != 'peau'));
    if (nTic % 3 == 0 && Hn) { for (const P of Hn.players) if (P.id >= 0) P.send({ t: 'v', v: V, p: G.prive(P.id), e: attente }); attente = []; } }
  else if (C && nTic % 2 == 0) C.send({ t: 'p', x: +loc.x.toFixed(2), z: +loc.z.toFixed(2), y: +loc.yaw.toFixed(2), pi: +loc.pitch.toFixed(2) });
}
try { const w = new Worker(URL.createObjectURL(new Blob(['setInterval(()=>postMessage(0),33)'], { type: 'text/javascript' }))); w.onmessage = tic; } catch { setInterval(tic, 33); }

// ================= salon
const prenom = () => N.cleanName($('nom').value) || 'Joueur';
function listeSalon(L) { $('liste').innerHTML = L.map((n, i) => `<span class="pastille"><i style="background:${colDe(i)}"></i>${n}</span>`).join(''); }
function majSalon() { if (!Hn) return; const L = [prenom(), ...[...Hn.players].map(P => P.name)], bots = $('bots').checked ? Math.max(0, 6 - L.length) : 0, tout = [...L, ...Array.from({ length: bots }, (_, i) => `Bot ${i + 1}`)]; listeSalon(tout); $('lancer').disabled = tout.length < 4; $('se').textContent = tout.length < 4 ? 'Il faut au moins 4 joueurs, bots compris.' : ''; const vx = [Hn.peer.id, ...[...Hn.players].map(P => P.conn.peer)]; Hn.all({ t: 'salon', L: tout, vx }); Vx.relier(vx); majMic(); }
async function creer() {
  $('err').textContent = 'Ouverture de la partie…'; S.init();
  try { Hn = await N.host({ onState: s => { $('se').textContent = s; }, onMsg: (P, m) => { if (!G || P.id < 0) return; if (m.t == 'p') { const p = G.joueurs[P.id]; if (p && p.st == 'ok' && (G.phase == 'service' || G.phase == 'brief') && Number.isFinite(m.x) && Number.isFinite(m.z)) { p.x = clamp(m.x, -14.6, 14.6); p.z = clamp(m.z, -10.6, 10.6); } if (p) { p.yaw = +m.y || 0; p.pitch = +m.pi || 0; } } else if (m.t == 'a' && m.a && typeof m.a == 'object') G.agir(P.id, m.a); },
      onJoin: P => { if (G) return 'La partie a déjà commencé.'; if (Hn.players.size >= 9) return 'La partie est pleine.'; P.id = -1; P.send({ t: 'bienvenue' }); setTimeout(majSalon, 0); }, onLeave: P => { if (G && P.id >= 0) { G.joueurs[P.id].bot = true; fil(`${P.name} est parti, un bot le remplace`); } else majSalon(); } });
    Vx.init(Hn.peer); $('err').textContent = ''; $('menu').hidden = true; $('salon').hidden = false; $('hote').hidden = false; $('attente').hidden = true; $('lancer').hidden = $('lbots').hidden = false; $('code').textContent = Hn.code; $('lien').textContent = N.link(Hn.code); majSalon();
  } catch (e) { $('err').textContent = N.why(e); }
}
function lancer() { const P = [...Hn.players], noms = [{ nom: prenom() }, ...P.map(p => ({ nom: p.name }))]; if ($('bots').checked) while (noms.length < 6) noms.push({ nom: `Bot ${noms.length - P.length}`, bot: true }); if (noms.length < 4) return; G = M.creer(noms); voixIds = [Hn.peer.id, ...P.map(p => p.conn.peer)]; P.forEach((p, i) => { p.id = i + 1; p.send({ t: 'debut', id: p.id, qui: G.qui(), vx: voixIds }); }); attente = []; demarre(0, G.qui()); }
function retourSalon() { G = null; enJeu = false; V = null; $('pan').hidden = true; $('hud').hidden = true; $('salon').hidden = false; document.exitPointerLock?.(); Hn?.all({ t: 'retour' }); Hn?.players.forEach(P => P.id = -1); majSalon(); }
async function rejoindre(e) { e?.preventDefault(); const code = N.cleanCode($('cj').value); if (code.length < 4) { $('err').textContent = 'Le code fait 4 lettres.'; return; } $('err').textContent = 'Connexion…'; S.init();
  try { C = await N.join(code, { name: prenom(), kind: 'pc', onMsg: recu, onLost: () => quitter('La liaison avec l\'hôte est coupée.') }); Vx.init(C.peer); if (dernVx) Vx.relier(dernVx); majMic(); $('err').textContent = ''; $('menu').hidden = true; $('salon').hidden = false; $('hote').hidden = true; $('attente').hidden = false; $('lancer').hidden = $('lbots').hidden = true; } catch (x) { $('err').textContent = x.type == 'refus' ? x.m : N.why(x); } }
let dernVx = null; function recu(m) { if (m.t == 'salon') { listeSalon(m.L); dernVx = m.vx; if (C) Vx.relier(m.vx || []); } else if (m.t == 'debut') { voixIds = m.vx || []; demarre(m.id, m.qui); } else if (m.t == 'v' && enJeu) { V = m.v; prive = m.p; effets(m.e); } else if (m.t == 'retour') { enJeu = false; V = null; $('pan').hidden = true; $('hud').hidden = true; $('salon').hidden = false; document.exitPointerLock?.(); } else if (m.t == 'fini') quitter('L\'hôte a fermé la partie.'); }
function quitter(msg) { Vx.fermer(); Hn?.close(); C?.close(); Hn = C = G = null; enJeu = false; V = null; for (const i of ['salon', 'pan', 'hud']) $(i).hidden = true; $('menu').hidden = false; $('err').textContent = typeof msg == 'string' ? msg : ''; document.exitPointerLock?.(); }
$('creer').onclick = creer; $('fj').onsubmit = rejoindre; $('lancer').onclick = lancer; $('quitter').onclick = () => quitter(); $('bots').onchange = majSalon; $('nom').oninput = () => { try { localStorage.setItem('balai-nom', $('nom').value); } catch { } majSalon(); };
$('copie').onclick = async () => { try { await navigator.clipboard.writeText($('lien').textContent); $('copie').textContent = 'Copié'; } catch { $('copie').textContent = 'Copie le lien à la main'; } setTimeout(() => { $('copie').textContent = 'Copier le lien'; }, 1800); };
try { $('nom').value = localStorage.getItem('balai-nom') || ''; } catch { } { const h = N.cleanCode(location.hash.slice(1)); if (h.length == 4) $('cj').value = h; }
addEventListener('beforeunload', e => { if (Hn?.players.size && G) e.preventDefault(); }); addEventListener('pagehide', () => { C?.close(); });
decor(); $('charge').hidden = true; requestAnimationFrame(image);
window.__b = { Vx, get G() { return G; }, get V() { return V; }, get prive() { return prive; }, loc, agir, vise, get moi() { return moi; }, ren, tic, image };
