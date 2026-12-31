'use strict';
{
/* ========== 1. Réglages (tout ce qui se règle au ressenti est ici) ========== */
const MODELE = (() => {
  // devine l'appareil, sans rien envoyer : iPhone par la taille d'écran, Android par le nom que donne le navigateur
  const n = navigator,
    s = [screen.width, screen.height].sort((a, b) => a - b),
    d = Math.round(devicePixelRatio || 1),
    tel = matchMedia('(pointer:coarse)').matches && s[0] < 500,
    cle = s.join('x') + '@' + d;
  const IPHONES = {
    '320x568@2': 'iPhone SE',
    '375x667@2': 'iPhone 8 ou SE',
    '414x736@3': 'iPhone 8 Plus',
    '375x812@3': 'iPhone X, 11 Pro, 12 mini ou 13 mini',
    '414x896@2': 'iPhone XR ou 11',
    '414x896@3': 'iPhone XS Max ou 11 Pro Max',
    '390x844@3': 'iPhone 12, 13, 14, 16e ou 17e',
    '428x926@3': 'iPhone 12 ou 13 Pro Max, ou 14 Plus',
    '393x852@3': 'iPhone 14 Pro, 15 ou 16',
    '430x932@3': 'iPhone 14 ou 15 Pro Max, 15 ou 16 Plus',
    '402x874@3': 'iPhone 16 Pro, 17 ou 18 Pro',
    '420x912@3': 'iPhone Air',
    '440x956@3': 'iPhone 16, 17 ou 18 Pro Max'
  };
  const m = { tel, ratio: tel ? Math.min(2.25, Math.max(1.98, s[1] / s[0])) : 2.16, nom: '', court: '', rayon: 1.12 };
  if (/iPhone/.test(n.userAgent)) {
    m.nom = IPHONES[cle] || 'iPhone';
    m.court = 'iPhone';
  } else if (tel && /Android/.test(n.userAgent)) {
    m.court = 'Android';
    m.rayon = 0.92;
  }
  return m;
})();
const nomAndroid = c => {
  // « SM-A546B » devient « Galaxy A54 » ; un code illisible ne donne rien
  let r = /^SM-S9([0-4])([168])/.exec(c);
  if (r) return 'Galaxy S' + (22 + +r[1]) + { 1: '', 6: '+', 8: ' Ultra' }[r[2]];
  r = /^SM-A(\d\d)/.exec(c);
  if (r) return 'Galaxy A' + r[1];
  if (/^SM-F9/.test(c)) return 'Galaxy Z Fold';
  if (/^SM-F7/.test(c)) return 'Galaxy Z Flip';
  if (/^SM-/.test(c)) return 'Galaxy';
  r = /^FP(\d)/.exec(c);
  if (r) return 'Fairphone ' + r[1];
  return / /.test(c) && c.length < 24 ? c : '';
};
const REG = {
  L: 7.1,
  H: 6.62 * MODELE.ratio + 0.48,
  E: 0.84,
  R: MODELE.rayon,
  BORD: 0.24, // téléphone, en cm : proportions de l'appareil du joueur
  degats: { marteau: 0.034, lame: 0.048, feu: 0.15, appli: 0.008, batterie: 0.18 }, // part de la vie du téléphone, par coup (feu : par seconde, batterie : en tout)
  tempsCombo: 1.1, // s pour enchaîner deux coups
  delaiMarteau: 0.06,
  delaiFeu: 0.3, // s entre le doigt posé et l'effet
  vitesseCoupe: 20, // cm/s : en dessous, la lame raye sans trancher
  aireMin: 0.03,
  morceauxMax: 24, // découpe
  regle: 3, // le jeu dit sa règle après ce nombre de destructions
  repos: [14, 5], // s sans toucher avant que la chaîne parte vers « Rien » : avant, puis après la règle
  temps: 0.7, // s par temps de la valse (trois par mesure)
  pas: 1.12 // largeur d'un mur, en largeurs d'écran
};

/* ========== 2. Outils ========== */
const $ = i => document.getElementById(i),
  T3 = window.THREE,
  TAU = Math.PI * 2;
const alea = (a = 1, b) => (b === undefined ? Math.random() * a : a + Math.random() * (b - a)),
  choix = t => t[(Math.random() * t.length) | 0];
const borne = (v, a = 0, b = 1) => (v < a ? a : v > b ? b : v),
  mele = (a, b, k) => a + (b - a) * k,
  lisse = (a, b, v) => {
    v = borne((v - a) / (b - a));
    return v * v * (3 - 2 * v);
  };
const sobre = matchMedia('(prefers-reduced-motion:reduce)').matches,
  tactile = matchMedia('(pointer:coarse)').matches;
const panne = t => {
  $('panne').textContent = t;
  $('panne').hidden = false;
  $('accueil').hidden = true;
};
if (!T3) {
  panne('La 3D n’a pas pu se charger. Vérifie ta connexion et recharge la page.');
  throw new Error('three absent');
}
const V3 = T3.Vector3,
  { L, H, E: EP, R, BORD } = REG,
  AIRE = L * H - (4 - Math.PI) * R * R;
const vibre = m => {
  try {
    navigator.vibrate?.(m);
  } catch {}
};
const toile = (l, h) => {
  const c = document.createElement('canvas');
  c.width = l;
  c.height = h;
  return c.getContext('2d');
};
const texture = g => {
  const t = new T3.CanvasTexture(g.canvas);
  t.colorSpace = T3.NoColorSpace;
  t.minFilter = T3.LinearMipmapLinearFilter;
  t.anisotropy = 4;
  return t;
};
const arrondi = (g, x, y, l, h, r) => {
  g.beginPath();
  g.moveTo(x + r, y);
  g.arcTo(x + l, y, x + l, y + h, r);
  g.arcTo(x + l, y + h, x, y + h, r);
  g.arcTo(x, y + h, x, y, r);
  g.arcTo(x, y, x + l, y, r);
  g.closePath();
};
const sd = (x, y) => {
  const a = Math.abs(x) - L / 2 + R,
    b = Math.abs(y) - H / 2 + R;
  return Math.min(Math.max(a, b), 0) + Math.hypot(Math.max(a, 0), Math.max(b, 0)) - R;
}; // distance au contour
const rvb = h => {
    const c = new T3.Color(h);
    return new V3(c.r, c.g, c.b);
  },
  adouci = k => k * k * k * (k * (k * 6 - 15) + 10); // départ et arrivée en douceur

/* ========== 3. Scène ========== */
T3.ColorManagement.enabled = false;
let rendu;
try {
  rendu = new T3.WebGLRenderer({ canvas: $('scene'), alpha: true, antialias: true, powerPreference: 'high-performance' });
} catch (e) {
  panne('Ton navigateur ne peut pas afficher la 3D (WebGL).');
  throw e;
}
rendu.outputColorSpace = T3.LinearSRGBColorSpace;
rendu.shadowMap.enabled = true;
rendu.shadowMap.type = T3.VSMShadowMap;
const scene = new T3.Scene(),
  cam = new T3.PerspectiveCamera(26, 1, 4, 260),
  tel = new T3.Group();
scene.add(tel);
const lampe = new T3.DirectionalLight(0xffffff, 1);
lampe.position.set(-10, 17, 26);
lampe.castShadow = true;
Object.assign(lampe.shadow.camera, { left: -19, right: 19, top: 19, bottom: -19, near: 4, far: 70 });
lampe.shadow.mapSize.set(768, 768);
lampe.shadow.radius = 9;
lampe.shadow.blurSamples = 12;
lampe.shadow.bias = -0.0006;
scene.add(lampe);
const OMBRE = 0.5,
  mur = new T3.Mesh(new T3.PlaneGeometry(200, 200), new T3.ShadowMaterial({ color: 0x4d0300, opacity: OMBRE }));
mur.position.z = -5;
mur.receiveShadow = true;
scene.add(mur);
let larg = 1,
  haut = 1,
  dpr = 1,
  dprMax = Math.min(devicePixelRatio || 1, 2),
  cmParPx = 0.03;
const gC = $('calque').getContext('2d');

/* ========== 4. Pictogrammes : cercles, carrés et triangles sur une grille de 48, dans l'esprit de l'Isotype de Gerd Arntz ========== */
const pc = (x, y, r) => `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z`,
  pr = (x, y, l, h) => `M${x} ${y}h${l}v${h}h${-l}Z`,
  pp = (...p) => 'M' + p.join('L') + 'Z';
const pt = (a, ...p) =>
  pp(
    ...p.map(([x, y]) => {
      const c = Math.cos(a),
        s = Math.sin(a),
        u = x - 24,
        v = y - 24;
      return `${(24 + u * c - v * s).toFixed(1)} ${(24 + u * s + v * c).toFixed(1)}`;
    })
  ); // polygone tourné autour du centre
const ptour = (n, f) => Array.from({ length: n }, (_, i) => f((i / n) * Math.PI * 2)).join(''),
  pq = (a, r, t) =>
    `${(24 + Math.cos(a) * r - Math.sin(a) * t).toFixed(1)} ${(24 + Math.sin(a) * r + Math.cos(a) * t).toFixed(1)}`;
const PICTOS = {
  // [forme, accent]
  soleil: ['M9 38a8 8 0 0 1 1.5-15.8A11.5 11.5 0 0 1 32 25a6.5 6.5 0 0 1 1 13Z', pc(33, 15, 8)],
  etincelle: [
    'M22 8C23.3 20 28 24.7 40 26C28 27.3 23.3 32 22 44C20.7 32 16 27.3 4 26C16 24.7 20.7 20 22 8Z',
    'M38 3C38.6 8.5 40.5 10.4 46 11C40.5 11.6 38.6 13.5 38 19C37.4 13.5 35.5 11.6 30 11C35.5 10.4 37.4 8.5 38 3Z'
  ],
  infini: [pc(15.5, 24, 11.5) + pc(15.5, 24, 5.5), pc(32.5, 24, 11.5) + pc(32.5, 24, 5.5)],
  lecture: [pp('18 9', '41 24', '18 39'), pr(7, 9, 6, 30)],
  coeur: ['M24 41L7.6 24.6A10.6 10.6 0 0 1 24 11.3A10.6 10.6 0 0 1 40.4 24.6Z', ''],
  flamme: [
    'M25 4C25 15 38 18 38 30a14 14 0 0 1-28 0C10 22 16.5 20 16.5 12C21 13.5 25 10 25 4Z',
    'M24 25c3.5 4.5 7 6 7 10.5a7 7 0 0 1-14 0C17 31 20.5 29.5 24 25Z'
  ],
  bulle: ['M5 8h27v18H15l-10 8Z', 'M43 17v26l-9-8H18v-5.5h18V17Z'],
  tete: [pc(24, 15, 9), 'M7 43a17 17 0 0 1 34 0Z'],
  panier: [pp('36 6', '42 10', '12 42', '6 38'), pc(14, 14, 7) + pc(34, 34, 7)],
  journal: [pr(6, 8, 36, 9) + pr(6, 22, 20, 4.5) + pr(6, 29.5, 20, 4.5) + pr(6, 37, 20, 4.5), pr(31, 22, 11, 19.5)],
  tele: [pr(4, 8, 40, 28) + pr(9, 13, 30, 18) + pr(15, 39, 18, 4), pp('20 16', '31 22', '20 28')],
  photo: [pp('3 40', '17 16', '27 31', '32 24', '45 40'), pc(35, 13, 6)],
  epingle: ['M24 45L10.8 25A15 15 0 1 1 37.2 25Z' + pc(24, 17.5, 6), ''],
  horloge: [pc(24, 24, 19) + pc(24, 24, 13.5), 'M22 14h4v9l6.5 5.5-2.6 3.1-7.9-6.7Z'],
  manette: ['M17 6h14v11h11v14H31v11H17V31H6V17h11Z', pc(24, 24, 5)],
  eclair: [pp('29 3', '9 27', '22 27', '18 45', '39 19', '26 19'), ''],
  carte: [pc(18, 29, 14), pc(34, 15, 9.5)],
  couverts: ['M5 24h38a19 19 0 0 1-38 0Z', pr(13, 7, 4.5, 12) + pr(21.75, 5, 4.5, 14) + pr(30.5, 7, 4.5, 12)],
  etoile: [pr(11.5, 11.5, 25, 25) + pp('24 5', '43 24', '24 43', '5 24'), pc(24, 24, 6)],
  lune: ['M30 4A20 20 0 1 0 44 31A16.5 16.5 0 0 1 30 4Z', ''],
  visio: [pr(4, 13, 27, 22), pp('34 22', '45 14', '45 34', '34 26')],
  engrenage: [
    ptour(8, a => pp(pq(a, 13, -3.8), pq(a, 21, -3.2), pq(a, 21, 3.2), pq(a, 13, 3.8))) + pc(24, 24, 14.5) + pc(24, 24, 6.5),
    ''
  ],
  tel: ['M12 5l9 3.5-1 9.5-5 3.5a27 27 0 0 0 11.5 11.5l3.5-5 9.5-1L43 36a6 6 0 0 1-6 7C20 42 6 28 5 11a6 6 0 0 1 7-6Z', ''],
  message: ['M4 7h40v26H23l-11 9v-9H4Z', ''],
  objectif: [pc(24, 24, 19) + pc(24, 24, 12.5), pc(24, 24, 7)],
  note: [
    pc(12.5, 37, 7.5) +
      pr(15.5, 9, 4.5, 28) +
      pc(34.5, 33, 7.5) +
      pr(37.5, 5, 4.5, 28) +
      pp('15.5 9', '42 5', '42 12', '15.5 16'),
    ''
  ],
  croix: [pp('9 14', '14 9', '24 19', '34 9', '39 14', '29 24', '39 34', '34 39', '24 29', '14 39', '9 34', '19 24'), ''],
  pouce: ['M5 21h9v22H5ZM18 21l9-17c5 0 7.5 4 6 8.5L31 19h9.5a4.5 4.5 0 0 1 4.3 5.7l-3.6 14A5.8 5.8 0 0 1 35.6 43H18Z', ''],
  // les douze postes
  main: [pt(-0.62, [5, 8], [27, 8], [43, 15], [27, 19], [5, 19]) + pt(-0.62, [14, 21], [22, 21], [22, 50], [14, 50]), ''],
  chat: ['M7 6l10 8h14l10-8v20c0 10-7 16-17 16S7 36 7 26Z' + pc(17, 25, 3) + pc(31, 25, 3), ''],
  lave: ['M3 27c6-7 10-7 14 0s10 7 14 0 9-7 14 0v17H3Z', pc(15, 12, 5) + pc(33, 14, 3.5)],
  raclette: ['M4 7h40v15a4.5 4.5 0 0 1-9 0v-2.5a3 3 0 0 0-6 0V37a4.5 4.5 0 0 1-9 0V22a3 3 0 0 0-6 0v6.5a5 5 0 0 1-10 0Z', ''],
  presse: [pr(6, 4, 36, 13) + pr(6, 33, 36, 10) + pr(12, 22.5, 24, 5), ''],
  opera: [
    'M3 24C11 10 18 9.5 24 13C30 9.5 37 10 45 24C38 38 31 41 24 41S10 38 3 24ZM11 24.5C15 32 19 33.5 24 33.5S33 32 37 24.5C32 18.5 28 18 24 20C20 18 16 18.5 11 24.5Z',
    ''
  ],
  immeuble: [pr(12, 4, 24, 40) + [10, 18, 26].map(y => pr(17, y, 5, 4.5) + pr(26, y, 5, 4.5)).join('') + pr(20.5, 35, 7, 9), ''],
  dentier: [[0, 1, 2, 3].map(i => pr(5 + i * 10, 7, 8, 14) + pr(5 + i * 10, 27, 8, 14)).join(''), ''],
  mixeur: ['M11 4h26l-3 25H14ZM12 32h24l4 12H8Z', ''],
  azote: [
    ptour(
      6,
      a =>
        pp(pq(a, 0, -2.3), pq(a, 20, -2.3), pq(a, 20, 2.3), pq(a, 0, 2.3)) +
        pp(pq(a, 9, 0), pq(a, 15.5, -7.5), pq(a, 18.5, -5), pq(a, 13, 0), pq(a, 18.5, 5), pq(a, 15.5, 7.5))
    ),
    ''
  ],
  trou: [pc(24, 24, 18), ''],
  rien: [pp('3 40', '17 16', '27 31', '32 24', '45 40'), pc(35, 13, 6)]
};
const plein2 = new Set(['etoile', 'azote', 'main']); // formes qui se chevauchent : tout est rempli
const tracePicto = (g, n, x, y, s, a, b = a) => {
  const [f, c] = PICTOS[n];
  g.save();
  g.translate(x, y);
  g.scale(s / 48, s / 48);
  if (f) {
    g.fillStyle = a;
    g.fill(new Path2D(f), plein2.has(n) ? 'nonzero' : 'evenodd');
  }
  if (c) {
    g.fillStyle = b;
    g.fill(new Path2D(c), 'evenodd');
  }
  g.restore();
};
const svgPicto = n =>
  `<svg viewBox="0 0 48 48" aria-hidden="true"><path fill-rule="${plein2.has(n) ? 'nonzero' : 'evenodd'}" d="${PICTOS[n].join('')}"/></svg>`;
const dessin = (g, n, x, y, k, c) => tracePicto(g, n, x - 50 * k, y - 50 * k, 100 * k, c); // centré, k = 1 pour 100 px

/* ========== 5. Ce qu'affiche le téléphone ========== */
const E = { vue: 'accueil', mot: '', finMot: 0, image: null, badges: [], ap: null, habits: 1, noir: 0, pouce: 0 }; // habits : icônes, heure et voile par-dessus le fond d'écran
const EL = 540,
  EH = Math.round((EL * (H - 2 * BORD)) / (L - 2 * BORD)),
  gL = toile(EL, EH),
  gP = toile(EL, EH),
  gB = toile(EL, EH),
  gE = toile(EL, EH),
  texE = texture(gE);
texE.wrapS = T3.RepeatWrapping;
const POL = 'Inter,system-ui,sans-serif',
  heure = () => new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' }),
  jour = () => new Date().toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' });
const rond = (g, x, y, r) => {
  g.beginPath();
  g.arc(x, y, r, 0, TAU);
  g.fill();
};
const ROUGE = '#e2301c',
  ROSE = '#f4a9b8',
  VERT = '#0f6b4f',
  ORANGE = '#ff7a1a',
  NOIR = '#121114',
  BLEU = '#1b3fd6',
  JAUNE = '#ffc400',
  LILAS = '#b9a7e6',
  PETROLE = '#0f5c70',
  CRAIE = '#f7f5f0',
  GRIS = '#9ea6ad',
  MARINE = '#1b2a6b'; // les mêmes couleurs que les murs
// [nom, fond, forme, accent, pictogramme, pastille, derniers mots]
const APPLIS = [
  ['Météo', BLEU, CRAIE, JAUNE, 'soleil', 0, 'Regarde par la fenêtre'],
  ['Génie', LILAS, NOIR, ROUGE, 'etincelle', 1, 'Excellente question. Aïe.'],
  ['Défile', ROUGE, CRAIE, ROSE, 'infini', 99, 'Tu allais voir la suite'],
  ['Clips', NOIR, CRAIE, ROUGE, 'lecture', 7, 'Plus qu’une'],
  ['Cœurs', ROSE, ROUGE, ROUGE, 'coeur', 3, 'C’était peut-être la bonne personne'],
  ['Flammes', ORANGE, CRAIE, JAUNE, 'flamme', 12, '412 jours. Fichus.'],
  ['Ragots', VERT, CRAIE, JAUNE, 'bulle', 28, 'On va parler de toi'],
  ['Moi', JAUNE, NOIR, NOIR, 'tete', 0, 'Tu n’existes plus'],
  ['Promo', CRAIE, ROUGE, NOIR, 'panier', 5, 'Moins 90 %. Dernier prix.'],
  ['Infos', CRAIE, NOIR, ROUGE, 'journal', 16, 'Fin du monde reportée'],
  ['Séries', PETROLE, CRAIE, ORANGE, 'tele', 2, 'Tu ne sauras jamais la fin'],
  ['Photos', CRAIE, BLEU, ROUGE, 'photo', 0, '8 412 photos de plats'],
  ['Cartes', VERT, ROSE, ROSE, 'epingle', 0, 'Débrouille-toi'],
  ['Réveil', NOIR, CRAIE, JAUNE, 'horloge', 0, 'Bonne grasse matinée'],
  ['Jeux', BLEU, JAUNE, ROUGE, 'manette', 1, 'Game over'],
  ['Coach', JAUNE, NOIR, NOIR, 'eclair', 2, 'Trois pas aujourd’hui. Bravo.'],
  ['Banque', PETROLE, JAUNE, CRAIE, 'carte', 0, 'Solde : ne regarde pas'],
  ['Miam', ROUGE, CRAIE, ROSE, 'couverts', 0, 'Ton plat arrive froid'],
  ['Astres', MARINE, CRAIE, ROUGE, 'etoile', 0, 'Je l’avais prédit'],
  ['Dodo', MARINE, JAUNE, JAUNE, 'lune', 0, 'Tu vas enfin dormir'],
  ['Visio', LILAS, NOIR, ROUGE, 'visio', 0, 'Tu es en muet'],
  ['Réglages', GRIS, NOIR, NOIR, 'engrenage', 1, 'C’était bien réglé, pourtant']
];
const QUAI = [
  ['Téléphone', VERT, CRAIE, CRAIE, 'tel', 0, 'Personne n’appelle, de toute façon'],
  ['Messages', BLEU, CRAIE, CRAIE, 'message', 4, 'Vu à 23 h 41'],
  ['Caméra', CRAIE, NOIR, ROUGE, 'objectif', 0, 'Souris'],
  ['Musique', ROUGE, CRAIE, CRAIE, 'note', 0, 'C’était ta chanson']
];
const TOUTES = [...APPLIS, ...QUAI],
  NA = APPLIS.length,
  TP = Math.min(152, (EH - 256) / 6),
  TI = Math.round(Math.min(94, TP * 0.64)),
  TE = (EL - 4 * TI) / 5;
const placeAppli = i =>
  i < NA ? [TE + ((i + 2) % 4) * (TI + TE), 92 + (((i + 2) / 4) | 0) * TP] : [TE + (i - NA) * (TI + TE), EH - 84 - TI / 2]; // les deux premières cases sont prises par l'heure
const centreAppli = i => {
  const [x, y] = placeAppli(i);
  return { x: ((x + TI / 2) / EL - 0.5) * (L - 2 * BORD), y: (0.5 - (y + TI / 2) / EH) * (H - 2 * BORD) };
};
E.mortes = new Set();
E.partis = new Set();
E.pv = [];
const applisNeuves = () => {
  E.mortes.clear();
  E.partis.clear();
  E.pv = TOUTES.map(() => 1);
  E.ap = null;
  E.habits = 1;
  E.noir = 0;
  E.badges = TOUTES.map(a => a[5]);
};
applisNeuves();
function pastille(g, x, y, s, badge) {
  const b = badge > 99 ? '99+' : String(badge),
    l = Math.max(36, b.length * 15 + 16);
  g.fillStyle = CRAIE;
  arrondi(g, x + s - l + 11, y - 17, l + 6, 42, 21);
  g.fill();
  g.fillStyle = ROUGE;
  arrondi(g, x + s - l + 14, y - 14, l, 36, 18);
  g.fill();
  g.fillStyle = '#fff';
  g.font = `700 23px ${POL}`;
  g.textAlign = 'center';
  g.fillText(b, x + s + 14 - l / 2, y + 12.5);
}
function icone(g, x, y, s, a) {
  g.fillStyle = a[1];
  arrondi(g, x, y, s, s, s * 0.225);
  g.fill();
  tracePicto(g, a[4], x + s * 0.19, y + s * 0.19, s * 0.62, a[2], a[3]);
}
const imgAppli = TOUTES.map(a => {
  const g = toile(TI + 8, TI + 8);
  icone(g, 4, 4, TI, a);
  return g.canvas;
});
let paysageFait = false;
function papier() {
  // fond d'écran : le paysage du dernier mur, figé à l'aube ; ou la capture importée
  if (!paysageFait) {
    paysageFait = true;
    const u = uFond,
      rt = new T3.WebGLRenderTarget(EL, EH, { depthBuffer: false }),
      s = new T3.Scene(),
      b = new Uint8Array(EL * EH * 4),
      im = gL.createImageData(EL, EH),
      l = (L - 2 * BORD) * 1.08,
      h = (H - 2 * BORD) * 1.08,
      garde = ['uS', 'uPas', 'uPose', 'uJour', 'uPx', 'uIA', 'uIB'].map(n => [n, u[n].value]),
      vue = u.uVue.value.clone();
    s.add(fond);
    u.uS.value = 11;
    u.uPas.value = 99;
    u.uVue.value.set(0, 0, l, h);
    u.uPose.value = new Array(8).fill(1);
    u.uJour.value = 0;
    u.uPx.value = (h / EH) * 0.7;
    u.uIA.value = u.uIB.value = -1;
    rendu.setRenderTarget(rt);
    rendu.render(s, cam);
    rendu.readRenderTargetPixels(rt, 0, 0, EL, EH, b);
    rendu.setRenderTarget(null);
    rt.dispose();
    scene.add(fond);
    for (const [n, v] of garde) u[n].value = v;
    u.uVue.value.copy(vue);
    for (let y = 0; y < EH; y++) im.data.set(b.subarray((EH - 1 - y) * EL * 4, (EH - y) * EL * 4), y * EL * 4);
    for (let i = 3; i < im.data.length; i += 4) im.data[i] = 255;
    gL.putImageData(im, 0, 0);
  }
  if (E.image) {
    const i = E.image,
      k = Math.max(EL / i.width, EH / i.height);
    gP.drawImage(i, (EL - i.width * k) / 2, (EH - i.height * k) / 2, i.width * k, i.height * k);
  } else gP.drawImage(gL.canvas, 0, 0);
}
function etatBarre(g) {
  g.fillStyle = '#fff';
  g.font = `700 27px ${POL}`;
  g.textAlign = 'left';
  g.fillText(heure(), 44, 54);
  for (let i = 0; i < 4; i++) g.fillRect(EL - 150 + i * 9, 54 - 8 - i * 4.5, 6, 8 + i * 4.5);
  g.lineWidth = 2.5;
  g.strokeStyle = '#fff';
  arrondi(g, EL - 92, 33, 44, 21, 6);
  g.stroke();
  g.fillRect(EL - 46, 39, 4, 9);
  g.fillRect(EL - 88, 37, 10 + 26 * vie, 13);
}
const capteur = g => {
  g.fillStyle = '#000';
  rond(g, EL / 2, 44, 17);
  g.fillStyle = '#0c1636';
  rond(g, EL / 2, 44, 9);
  g.fillStyle = 'rgba(140,175,255,.85)';
  rond(g, EL / 2 - 4, 40, 2.6);
};
function dessineBase() {
  // l'écran d'accueil : heure, applis vivantes, trous laissés par les autres
  const g = gB,
    h = E.habits;
  g.drawImage(gL.canvas, 0, 0);
  if (E.image) {
    g.globalAlpha = h;
    g.drawImage(gP.canvas, 0, 0);
    g.globalAlpha = 1;
    capteur(g);
    return;
  }
  g.fillStyle = `rgba(12,14,58,${0.34 * h})`;
  g.fillRect(0, 0, EL, EH);
  g.globalAlpha = h;
  const cx = TE + TI + TE / 2;
  g.fillStyle = '#fff';
  g.textAlign = 'center';
  g.font = `700 82px ${POL}`;
  g.fillText(heure(), cx, 164);
  g.font = `600 20px ${POL}`;
  g.fillText(jour(), cx, 196);
  g.fillStyle = 'rgba(247,245,240,.30)';
  arrondi(g, 16, EH - 152, EL - 32, 136, 46);
  g.fill();
  etatBarre(g);
  g.globalAlpha = 1;
  TOUTES.forEach((a, i) => {
    if (E.partis.has(i)) return;
    const [x, y] = placeAppli(i),
      m = E.mortes.has(i);
    if (m) {
      g.fillStyle = 'rgba(8,8,34,.62)';
      arrondi(g, x, y, TI, TI, TI * 0.225);
      g.fill();
      g.strokeStyle = 'rgba(255,255,255,.55)';
      g.lineWidth = 2;
      g.beginPath();
      g.moveTo(x + 14, y + 22);
      g.lineTo(x + 40, y + 44);
      g.lineTo(x + 34, y + 62);
      g.lineTo(x + 66, y + 78);
      g.moveTo(x + 40, y + 44);
      g.lineTo(x + 74, y + 26);
      g.stroke();
    } else {
      g.drawImage(imgAppli[i], x - 4, y - 4);
      if (E.badges[i]) pastille(g, x, y, TI, E.badges[i]);
    }
    if (i < NA) {
      g.globalAlpha = m ? 0.45 : 1;
      g.fillStyle = '#fff';
      g.font = `600 19px ${POL}`;
      g.textAlign = 'center';
      g.fillText(a[0], x + TI / 2, y + TI + 26);
      g.globalAlpha = 1;
    }
  });
  capteur(g);
}
const insec = t => t.replace(/ ([!?:;»%])/g, '\u00a0$1').replace(/« /g, '«\u00a0'); // pas de ponctuation seule à la ligne
function lignes(g, t, l) {
  const r = [];
  let c = '';
  for (const m of insec(t).split(' ')) {
    const n = c ? c + ' ' + m : m;
    if (g.measureText(n).width > l && c) {
      r.push(c);
      c = m;
    } else c = n;
  }
  r.push(c);
  return r;
}
function dessineEcran() {
  const g = gE;
  if (E.pouce) {
    g.fillStyle = '#0b0a0d';
    g.fillRect(0, 0, EL, EH);
    tracePicto(g, 'pouce', EL / 2 - 118, 72, 236, '#fff');
    texE.needsUpdate = true;
    return;
  }
  g.drawImage(gB.canvas, 0, 0);
  if (E.vue === 'appli') dessineAppli(g);
  if (E.noir > 0) {
    g.fillStyle = `rgba(9,8,12,${E.noir})`;
    g.fillRect(0, 0, EL, EH);
    capteur(g);
  }
  if (E.mot) {
    if (E.noir < 1) {
      g.fillStyle = `rgba(9,8,24,${0.8 * (1 - E.noir)})`;
      g.fillRect(0, 0, EL, EH);
    }
    g.fillStyle = '#fff';
    g.textAlign = 'center';
    let p = 128;
    g.font = `700 ${p}px ${POL}`;
    while (
      p > 58 &&
      insec(E.mot)
        .split(' ')
        .some(m => g.measureText(m).width > EL - 70)
    ) {
      p -= 6;
      g.font = `700 ${p}px ${POL}`;
    }
    const t = lignes(g, E.mot, EL - 60);
    t.forEach((s, i) => g.fillText(s, EL / 2, EH / 2 + (i - (t.length - 1) / 2) * p * 1.08 + p * 0.34));
  }
  texE.needsUpdate = true;
}
function dire(mot, duree = 0.75) {
  E.mot = mot;
  E.finMot = T + duree;
  dessineEcran();
}

/* Intérieur et dos */
const gI = toile(310, 642),
  gD = toile(310, 642);
{
  const g = gI,
    l = 310,
    h = 642;
  g.fillStyle = '#15171c';
  g.fillRect(0, 0, l, h);
  g.fillStyle = '#0f5a43';
  arrondi(g, 14, 16, l - 28, 196, 16);
  g.fill();
  g.fillStyle = '#137355';
  for (let i = 0; i < 46; i++) g.fillRect(alea(18, l - 40), alea(20, 200), alea(3, 26), 1.5);
  g.strokeStyle = '#d8a94a';
  g.lineWidth = 1.3;
  for (let i = 0; i < 24; i++) {
    let x = alea(20, l - 20),
      y = alea(22, 204);
    g.beginPath();
    g.moveTo(x, y);
    for (let j = 0; j < 4; j++) {
      j % 2 ? (x += alea(-34, 34)) : (y += alea(-26, 26));
      g.lineTo(borne(x, 18, l - 18), borne(y, 20, 208));
    }
    g.stroke();
  }
  const puce = (x, y, a, b, t) => {
    g.fillStyle = '#c9a45c';
    g.fillRect(x - 2.5, y - 2.5, a + 5, b + 5);
    g.fillStyle = '#1b1d24';
    g.fillRect(x, y, a, b);
    g.fillStyle = '#8b93a5';
    g.font = '600 9px Inter,sans-serif';
    g.fillText(t, x + 5, y + 13);
  };
  puce(96, 60, 74, 74, 'ENVIE A9');
  puce(186, 40, 54, 38, 'RAPPEL');
  puce(190, 96, 60, 46, 'RADIO');
  puce(34, 132, 46, 34, 'DOSE');
  g.fillStyle = '#0a0b0f';
  rond(g, 58, 64, 28);
  g.fillStyle = '#2b3140';
  rond(g, 58, 64, 19);
  g.fillStyle = '#6fb7ff';
  rond(g, 52, 58, 5);
  let d = g.createLinearGradient(0, 0, l, 0);
  d.addColorStop(0, '#3a3f4a');
  d.addColorStop(0.5, '#565d6b');
  d.addColorStop(1, '#343842');
  g.fillStyle = d;
  arrondi(g, 22, 226, l - 44, 300, 12);
  g.fill();
  g.fillStyle = '#e9edf5';
  g.font = '700 21px Inter,sans-serif';
  g.fillText('BATTERIE', 42, 266);
  g.font = '600 13px Inter,sans-serif';
  g.fillText('Li-ion 3,85 V   4 000 mAh', 42, 290);
  g.fillText('Ne pas percer. Ne pas chauffer.', 42, 312);
  g.fillStyle = '#ffc83d';
  g.beginPath();
  g.moveTo(66, 336);
  g.lineTo(88, 374);
  g.lineTo(44, 374);
  g.fill();
  g.fillStyle = '#22252d';
  g.fillRect(64, 348, 4, 13);
  g.fillRect(64, 364, 4, 4);
  g.fillStyle = '#d97b2e';
  g.fillRect(140, 205, 20, 30);
  g.fillRect(204, 520, 16, 40);
  g.fillStyle = '#20232b';
  arrondi(g, 20, 544, 120, 72, 10);
  g.fill();
  g.fillStyle = '#8f97a8';
  for (let i = 0; i < 6; i++) g.fillRect(34 + i * 16, 558, 7, 44);
  g.fillStyle = '#b9782f';
  g.lineWidth = 5;
  g.strokeStyle = '#b9782f';
  for (let r = 12; r < 34; r += 7) {
    g.beginPath();
    g.arc(214, 582, r, 0, TAU);
    g.stroke();
  }
  g.fillStyle = '#aeb6c6';
  for (const [x, y] of [
    [24, 26],
    [286, 26],
    [24, 198],
    [286, 198],
    [24, 536],
    [286, 536],
    [24, 626],
    [286, 626]
  ]) {
    rond(g, x, y, 5.5);
  }
}
const COULEURS = [
  ['Noir', '#24262c'],
  ['Blanc', '#e8ebee'],
  ['Glacier', '#b5d9ec'],
  ['Rose', '#f2b3c4'],
  ['Sauge', '#a3c4a6'],
  ['Lilas', '#bba8e2'],
  ['Sable', '#cdb99c'],
  ['Orange', '#ef7d3c']
];
function peintDos(c) {
  // coque : un seul gros objectif, comme un œil qui regarde
  const g = gD,
    l = 310,
    h = 642,
    k = new T3.Color(c),
    t = q => `rgb(${[k.r, k.g, k.b].map(v => Math.round(255 * Math.min(1, v * q)))})`;
  let d = g.createLinearGradient(0, 0, l, h);
  d.addColorStop(0, t(1.1));
  d.addColorStop(0.55, t(1));
  d.addColorStop(1, t(0.82));
  g.fillStyle = d;
  g.fillRect(0, 0, l, h);
  const x = l / 2,
    y = 128;
  g.fillStyle = 'rgba(0,0,0,.16)';
  rond(g, x, y + 5, 74);
  d = g.createLinearGradient(x - 70, y - 70, x + 70, y + 70);
  d.addColorStop(0, '#f2f4f7');
  d.addColorStop(0.5, '#8d95a2');
  d.addColorStop(1, '#d9dde3');
  g.fillStyle = d;
  rond(g, x, y, 72);
  g.fillStyle = '#08090d';
  rond(g, x, y, 65);
  d = g.createRadialGradient(x, y, 6, x, y, 52);
  d.addColorStop(0, '#05060a');
  d.addColorStop(0.3, '#0b1024');
  d.addColorStop(0.36, '#2b4fb0');
  d.addColorStop(0.62, '#123a6e');
  d.addColorStop(0.85, '#1a1230');
  d.addColorStop(1, '#08090d');
  g.fillStyle = d;
  rond(g, x, y, 52);
  g.strokeStyle = 'rgba(150,190,255,.20)';
  g.lineWidth = 1;
  for (let i = 0; i < 48; i++) {
    const a = (i / 48) * TAU;
    g.beginPath();
    g.moveTo(x + Math.cos(a) * 20, y + Math.sin(a) * 20);
    g.lineTo(x + Math.cos(a) * 42, y + Math.sin(a) * 42);
    g.stroke();
  }
  g.fillStyle = '#020306';
  rond(g, x, y, 17);
  g.fillStyle = 'rgba(225,238,255,.92)';
  g.beginPath();
  g.ellipse(x - 17, y - 20, 10, 6, -0.7, 0, TAU);
  g.fill();
  g.fillStyle = 'rgba(180,140,255,.5)';
  rond(g, x + 20, y + 24, 5);
  g.fillStyle = '#fff3d0';
  rond(g, x + 92, y - 44, 9);
  g.fillStyle = '#0b0c12';
  rond(g, x + 92, y - 18, 3);
  g.fillStyle = 'rgba(0,0,0,.28)';
  g.textAlign = 'center';
  g.font = '600 11px Inter,sans-serif';
  g.fillText('Conçu pour ton pouce', x, h - 58);
  g.fillText('Assemblé dans ta poche', x, h - 42);
  U.uCoque.value.set(k.r, k.g, k.b);
  texD.needsUpdate = true;
}
const texI = texture(gI),
  texD = texture(gD);

/* Cartes de dégâts, dessinées en cm (y vers le haut), partagées par tous les morceaux.
   gF fissures : R éclat clair, G ombre, B poudre de verre | gN inclinaison des facettes | gM : R encre, G brûlure, B trou */
const gF = toile(620, Math.round((620 * H) / L)),
  gN = toile(310, Math.round((310 * H) / L)),
  gM = toile(310, Math.round((310 * H) / L));
for (const g of [gF, gN, gM]) {
  const c = g.canvas;
  g.setTransform(c.width / L, 0, 0, -c.height / H, c.width / 2, c.height / 2);
  g.lineCap = 'round';
  g.lineJoin = 'round';
}
const texF = texture(gF),
  texN = texture(gN),
  texM = texture(gM);
const plein = (g, c) => {
  g.globalCompositeOperation = 'source-over';
  g.fillStyle = c;
  g.fillRect(-L, -H, 2 * L, 2 * H);
};
const usure = new Float32Array(8 * 16),
  iUsure = (x, y) => borne(((x / L + 0.5) * 8) | 0, 0, 7) + 8 * borne(((y / H + 0.5) * 16) | 0, 0, 15);
const lignesMortes = Array.from({ length: 8 }, () => new T3.Vector4(-1, 0, 0, 0));
let nLigne = 0,
  encres = [];
function neuf() {
  plein(gF, '#000');
  plein(gN, 'rgb(128,128,0)');
  plein(gM, '#000');
  usure.fill(0);
  encres = [];
  nLigne = 0;
  pile.coups = pile.t = 0;
  pile.faite = false;
  lignesMortes.forEach(v => v.set(-1, 0, 0, 0));
  U.uCoins.value.set(0, 0, 0, 0);
  U.uPliure.value = 0;
  U.uFonte.value.set(0, -99, 0, 0);
  U.uNbM.value = 0;
  for (const m of U.uMorsures.value) m.set(0, 0, 0, 0);
  texF.needsUpdate = texN.needsUpdate = texM.needsUpdate = true;
}
function estompe(k) {
  plein(gF, `rgba(0,0,0,${k})`);
  plein(gN, `rgba(128,128,0,${k})`);
  plein(gM, `rgba(0,0,0,${k})`);
  for (let i = 0; i < 128; i++) usure[i] *= 1 - k;
  encres = [];
  lignesMortes.forEach(v => (v.w *= 1 - k));
  U.uCoins.value.multiplyScalar(1 - k);
  for (const m of U.uMorsures.value) m.z = m.z > 0.5 ? m.z * (1 - k * 0.6) : 0;
  U.uPliure.value *= 1 - k;
  texF.needsUpdate = texN.needsUpdate = texM.needsUpdate = true;
}

/* ========== 6. Matière du téléphone ========== */
const GL_COMMUN = `
uniform vec3 uStudio;
float h2(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float h1(float n){return fract(sin(n)*43758.5453);}
float bruit(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1.,0.)),f.x),mix(h2(i+vec2(0.,1.)),h2(i+vec2(1.,1.)),f.x),f.y);}
float boite(vec2 q,vec2 b,float s){vec2 d=abs(q)-b;return 1.-smoothstep(0.,s,max(d.x,d.y));}
vec3 studio(vec3 r){ // ce qui se reflète : fond coloré, plafond clair, deux boîtes à lumière
  vec3 c=uStudio*(.30+.60*smoothstep(-.8,.7,r.y));
  c=mix(c,vec3(1.),smoothstep(.45,.95,r.y)*.65);
  if(r.z>-.15){vec2 q=r.xy/max(r.z,.12);
    c=mix(c,vec3(3.3,3.4,3.5),boite(q-vec2(-.60,.72),vec2(.40,.30),.05));
    c=mix(c,vec3(2.3,2.5,2.8),boite(q-vec2(.98,.05),vec2(.09,1.1),.05));
    c=mix(c,vec3(1.6),boite(q-vec2(-1.15,-.2),vec2(.07,.8),.05));}
  return c;
}`;
const PLI = `
uniform vec4 uCoins;uniform float uPliure;
float doux(float s){return s>5.?s:log(1.+exp(s*3.))/3.;}
float sig(float s){return 1./(1.+exp(-s*3.));}
float pli(vec2 a,out vec2 g){ // coins repliés + châssis plié au milieu
  g=vec2(0.);float z=0.;vec2 D=vec2(.62,.7846);vec4 q=vec4(dot(a,D*vec2(-1.,1.)),dot(a,D),dot(a,-D),dot(a,D*vec2(1.,-1.)))-4.7;
  z-=uCoins.x*doux(q.x);g-=uCoins.x*sig(q.x)*D*vec2(-1.,1.);z-=uCoins.y*doux(q.y);g-=uCoins.y*sig(q.y)*D;
  z-=uCoins.z*doux(q.z);g+=uCoins.z*sig(q.z)*D;z-=uCoins.w*doux(q.w);g-=uCoins.w*sig(q.w)*D*vec2(1.,-1.);
  float y=a.y-.5,s=sqrt(y*y+.5);z-=uPliure*(s-.707);g.y-=uPliure*y/s;return z;
}`;
const SOMMETS =
  PLI +
  `
attribute vec2 aP;attribute float aFace;uniform float uPresse;uniform vec4 uTrou;
varying vec2 vP;varying float vFace,vZ;varying vec3 vN,vT,vB,vV;
void main(){
  vec2 g;vec3 p=position;p.z+=pli(aP,g);mat3 M=mat3(modelMatrix);
  if(uPresse!=0.){ // écrasé en accordéon, six plis
    float s=1.-uPresse,yb=aP.y+${(H / 2).toFixed(3)},u=yb/${(H / 6).toFixed(4)},w=fract(u*.5)*2.,am=${(H / 12).toFixed(4)}*sqrt(max(0.,1.-s*s));
    p.y-=yb*uPresse;p.z+=(1.-abs(w-1.)*2.)*am;p.x+=sin(u*2.1)*uPresse*.45;g.y+=(w<1.?1.:-1.)*am*${(12 / H).toFixed(4)}/max(s,.25);}
  vec3 n=normalize(vec3(normal.xy-g*normal.z,normal.z+dot(g,normal.xy)));
  vP=aP;vFace=aFace;vZ=position.z;vN=M*n;vT=M*normalize(vec3(1.,0.,g.x));vB=M*normalize(vec3(0.,1.,g.y));
  vec4 m=modelMatrix*vec4(p,1.);
  if(uTrou.w>0.){ // avalé en spirale par le trou noir
    vec3 d=m.xyz-uTrou.xyz;float r=length(d),k=clamp(uTrou.w*1.95-r/9.,0.,1.);k=k*k*(3.-2.*k);float a=k*k*5.2+uTrou.w*1.3/(r*.35+1.),ca=cos(a),sa=sin(a);d.xy=mat2(ca,sa,-sa,ca)*d.xy;m.xyz=uTrou.xyz+d*(1.-k);}
  vV=cameraPosition-m.xyz;gl_Position=projectionMatrix*viewMatrix*m;
}`;
const MORD = `uniform vec4 uMorsures[12];uniform float uNbM;
float mord(vec2 p){float d=9.;for(int i=0;i<12;i++){vec4 m=uMorsures[i];if(m.z<=0.)continue;vec2 q=p-m.xy;d=min(d,length(q)-m.z*(.88+.12*abs(sin(atan(q.y,q.x)*6.+m.w))));}return d;}`; // bouchées : chaque dent laisse son arrondi
const FRAG = `
uniform float uT,uGlitch,uAllume,uBraise,uFenetre,uReflet,uChaud,uEclat;uniform vec4 uFeu,uGivre,uFonte;uniform vec4 uLignes[8];
uniform sampler2D uEcran,uFiss,uFac,uMasq,uDedans,uDos;uniform vec3 uCoque;
varying vec2 vP;varying float vFace,vZ;varying vec3 vN,vT,vB,vV;
const vec2 LH=vec2(${L.toFixed(3)},${H.toFixed(3)});const float RA=${R.toFixed(3)},EP=${EP.toFixed(3)},BO=${BORD.toFixed(3)};
${GL_COMMUN}
float rr(vec2 p,vec2 b,float r){vec2 q=abs(p)-b+r;return min(max(q.x,q.y),0.)+length(max(q,0.))-r;}
${MORD}
float touche(vec2 p,float a,float b){return rr(p-vec2((a+b)*.5,0.),vec2((b-a)*.5,.15),.14);}
float doigt(vec2 p,vec2 c,float a){float k=cos(a),s=sin(a);vec2 q=mat2(k,s,-s,k)*(p-c)/vec2(.62,.86);float e=exp(-dot(q,q)*1.9);return e*(.30+.70*smoothstep(.2,.8,.5+.5*sin(length(q*vec2(1.,.8)+vec2(0.,.35))*46.+bruit(q*3.5)*5.)));} // empreinte
float fonte(vec2 p,vec3 m){return (m.y-uFonte.y+(bruit(p*1.3)-.5)*1.1+(bruit(p*3.7+uT*.6)-.5)*.4);} // hauteur au-dessus de la lave, bord irrégulier
void main(){
  float al=1.;vec3 mo3=cameraPosition-vV;
  vec3 V=normalize(vV),N=normalize(vN),col;vec2 uv=vP/LH+.5;
  vec4 mq=texture2D(uMasq,uv);float n1=bruit(vP*2.3)*.65+bruit(vP*5.7)*.35,n2=bruit(vP*11.);float s0=rr(vP,LH*.5,RA);float mo0=uNbM>0.?mord(vP):9.;if(mo0<0.)discard;
  if(vFace<.5){
    vec3 T=normalize(vT),B=normalize(vB);vec3 Vt=vec3(dot(V,T),dot(V,B),max(dot(V,N),.25));vec2 par=Vt.xy/Vt.z;
    vec4 fi=texture2D(uFiss,uv);vec2 fa=(texture2D(uFac,uv).rg-.502)*2.;
    vec2 gs=vec2(rr(vP+vec2(.04,0.),LH*.5,RA)-rr(vP-vec2(.04,0.),LH*.5,RA),rr(vP+vec2(0.,.04),LH*.5,RA)-rr(vP-vec2(0.,.04),LH*.5,RA))*12.5;
    vec2 bo=gs*smoothstep(-.34,-.02,s0)*.42;
    vec3 n=normalize(N+T*(fa.x*.62+bo.x)+B*(fa.y*.62+bo.y));
    vec2 de=LH*.5-BO,q=vP-par*.10+fa*.26;vec2 eu=q/(2.*de)+.5;float dans=1.-smoothstep(-.03,.03,rr(vP-par*.04,de,RA-BO));
    float ba=floor(eu.y*36.),tt=floor(uT*15.);float j=(h1(ba*7.31+tt*3.17)-.5)*step(1.-uGlitch*.5,h1(ba*1.73+tt*9.21));
    vec2 ev=vec2(eu.x+j*.3,eu.y);float ca=uGlitch*.011+abs(j)*.05;
    vec3 e=vec3(texture2D(uEcran,ev+vec2(ca,0.)).r,texture2D(uEcran,ev).g,texture2D(uEcran,ev-vec2(ca,0.)).b);
    for(int i=0;i<8;i++){vec4 l=uLignes[i];float k=(1.-step(l.y,abs(eu.x-l.x)))*l.w;e=mix(e,l.z<.5?vec3(1.,.1,.75):l.z<1.5?vec3(.2,1.,.35):l.z<2.5?vec3(1.):vec3(.25,.55,1.),k);}
    float en=mq.r*1.2+(n1-.5)*.34*step(.03,mq.r),enc=smoothstep(.40,.47,en),fr=smoothstep(.24,.40,en)-enc;
    e=mix(e,vec3(.012,.008,.03),enc);e+=vec3(.30,.05,.85)*max(fr,0.)*.75;
    e*=mix(vec3(.62,.74,.92),vec3(1.),smoothstep(.30,.88,max(dot(N,V),0.)));e*=uAllume;e=mix(vec3(.018,.019,.024),e,dans);al=1.-uFenetre*dans;
    float ec=rr(vP-vec2(0.,LH.y*.5-.115),vec2(.62,.032),.03);e=mix(e,vec3(.006)+.05*step(.5,fract(vP.x*9.))*step(.5,fract(vP.y*40.)),1.-smoothstep(-.005,.012,ec));
    e*=1.-.55*texture2D(uFiss,uv+par*.006+vec2(.004,-.0018)).r;col=e;
    float tr=smoothstep(.44,.54,mq.b+(n2-.5)*.10*step(.02,mq.b));
    if(tr>.001){vec2 du=uv-par*.30/LH;vec3 di=texture2D(uDedans,du).rgb;float om=texture2D(uMasq,uv+vec2(-.022,.012)).b;di*=.30+.75*smoothstep(.4,.62,om);col=mix(col,di,tr);}
    float ve=1.-tr;vec3 r=reflect(-V,n);float F=.055+.945*pow(1.-max(dot(n,V),0.),5.);vec3 st=studio(r);
    float gras=doigt(vP,vec2(1.55,-2.7),.45)+doigt(vP,vec2(-.7,-4.5),-.25)*.8+doigt(vP,vec2(1.05,1.9),.7)*.55;gras+=.55*smoothstep(.5,.85,bruit(vec2(length(vP-vec2(6.5,-9.))*3.2,atan(vP.y+9.,vP.x-6.5)*2.)))*smoothstep(7.,3.,length(vP-vec2(1.2,-3.)));
    col+=(vec3(.55,.62,.70)*.055+min(st,1.6)*.075)*gras*ve;col+=st*F*1.5*ve;col+=ve*max(st-1.2,0.)*length(fa)*.30;col*=1.+ve*(fa.y-fa.x)*.38;
    float br0=.80+.45*clamp(dot(st,vec3(.33)),0.,1.6);
    col*=1.-fi.g*.55*ve;col=mix(col,vec3(.92,.96,1.)*br0,min(fi.r*.95,1.)*ve);col=mix(col,vec3(.86,.92,.98)*br0,fi.b*.8*ve);
  }else if(vFace<1.5){
    vec3 r=reflect(-V,N);float F=.05+.95*pow(1.-max(dot(N,V),0.),5.);col=texture2D(uDos,vec2(1.-uv.x,uv.y)).rgb*(.80+.34*max(dot(N,normalize(vec3(-.4,.7,.6))),0.)+.10*N.y)+studio(r)*F;
  }else if(vFace<2.5){
    vec3 r=reflect(-V,N),lu=normalize(vec3(-.4,.7,.6));float sp=pow(max(dot(N,normalize(V+lu)),0.),14.);col=mix(vec3(.68,.70,.75),uCoque*.92,.62)*(.24+.66*max(dot(N,lu),0.)+.22*abs(N.z))*(.94+.06*bruit(vec2((vP.x+vP.y)*2.,vZ*50.)))+min(studio(r),1.)*.26+sp*.45;
    if(abs(vP.x)>LH.x*.5-.02){vec2 b=vec2(vP.y,vZ);float t=vP.x>0.?touche(b,1.7,3.4):min(min(touche(b,2.3,3.5),touche(b,.8,2.)),touche(b,4.2,4.8));col*=1.-.72*(1.-smoothstep(.0,.03,abs(t-.025)));col*=1.+.22*(1.-smoothstep(-.02,.0,t));}
    if(vP.y<-LH.y*.5+.02){vec2 b=vec2(vP.x,vZ);float pr=rr(b,vec2(.45,.145),.14);col=mix(col,vec3(.012)+.30*(1.-smoothstep(.0,.03,abs(b.y)-.02))*step(abs(b.x),.30),1.-smoothstep(-.01,.02,pr));vec2 h=vec2((fract((abs(b.x)-.95)/.24)-.5)*.24,b.y);float tr=length(h)-.066;col=mix(col,vec3(.015),(1.-smoothstep(-.01,.015,tr))*step(.95,abs(b.x))*step(abs(b.x),2.15));col*=1.-.7*(1.-smoothstep(.045,.06,length(vec2(abs(b.x)-.70,b.y))));}
    col*=1.-.55*(1.-smoothstep(.03,.05,abs(abs(vP.y)-LH.y*.5+1.9)));
  }else{
    float z=vZ/EP+.5;vec3 di=texture2D(uDedans,uv).rgb;float lu=.55+.45*max(dot(N,normalize(vec3(-.3,.75,.6))),0.);
    col=(z>.90?vec3(.70,.92,.90):z>.83?vec3(.03):z>.17?di*(.8+.2*n2):z>.09?vec3(.40,.42,.45):vec3(.75,.88,.93))*lu;
    col+=uChaud*mix(vec3(1.,.30,.04),vec3(1.,.85,.5),uChaud*uChaud)*(.65+.6*n2);
  }
  if(mo0<.42){ // bord d'une bouchée : verre ébréché, puis les couches en pente
    vec2 gm=vec2(mord(vP+vec2(.05,0.))-mord(vP-vec2(.05,0.)),mord(vP+vec2(0.,.05))-mord(vP-vec2(0.,.05)))*10.;float k=mo0+(n2-.5)*.09,lu=.62+.55*dot(normalize(gm+1e-4),vec2(.50,-.80));vec3 di=texture2D(uDedans,uv+gm*.004).rgb;
    vec3 cb=k<.07?vec3(.80,.92,1.):k<.25?mix(di,vec3(.42,.44,.50),.35):k<.31?vec3(.04):vec3(.78,.93,.96);if(vFace<2.5)col=mix(cb*lu,col,smoothstep(.36,.40,k));}
  float br=mq.g+((n1-.5)*.52+(n2-.5)*.16)*step(.012,mq.g),cr=smoothstep(.36,.60,br);
  col=mix(col,mix(vec3(.030,.024,.022),vec3(.12,.10,.095),n2*n2),cr);
  float rim=smoothstep(.12,.34,br)*(1.-smoothstep(.34,.62,br));col=mix(col,vec3(.13,.055,.025),rim*.55);
  col+=vec3(1.,.36,.05)*rim*uBraise*(.5+.9*bruit(vP*4.+vec2(0.,-uT*2.2)));
  float df=length(vP-uFeu.xy);col+=vec3(1.,.45,.12)*uFeu.z*exp(-df*df*.16)*.55;
  col+=vec3(1.)*uEclat*.55;col+=vec3(.9,.98,1.)*(1.-smoothstep(0.,.10,abs(uv.y+uv.x*.3-uReflet)))*.8;
  if(uFonte.z>0.){ // la lave ronge le bas : braise, bord qui coule, suie au-dessus
    float f=fonte(vP,mo3);if(f<-.35)discard;float ch=exp(-max(f,0.)*.62)*uFonte.z,no=smoothstep(1.9,.2,f)*uFonte.z;col=mix(col,vec3(.045,.026,.020)*(.6+n2),no*.86*smoothstep(.15,.75,n1+ch*.6));
    col+=mix(vec3(1.,.20,.02),vec3(1.,.82,.42),smoothstep(.45,1.,ch))*ch*ch*(.75+.6*n2);col=mix(col,vec3(1.,.90,.62),smoothstep(.10,-.22,f)*uFonte.z);}
  if(uGivre.w>0.){ // givre qui gagne depuis le doigt
    float dg=length(vP-uGivre.xy)+(bruit(vP*1.25)-.5)*2.6+(n2-.5)*.8,gv=(1.-smoothstep(uGivre.z-1.2,uGivre.z,dg))*uGivre.w,cr2=bruit(vP*5.+bruit(vP*2.7)*4.),fi2=bruit(vP*24.);
    vec3 gl=mix(vec3(.52,.82,1.),vec3(1.),cr2*.8+fi2*.25)*(.80+.34*max(dot(N,normalize(vec3(-.4,.7,.6))),0.))+pow(fi2,12.)*1.3;
    col=mix(col,gl,gv*(.66+.28*cr2));float bd=dg-uGivre.z+.5;col+=vec3(.45,.75,1.)*exp(-bd*bd*5.)*uGivre.w*step(dg,uGivre.z+1.5)*.55;}
  gl_FragColor=vec4(col,al);
}`;
const U = {
  uT: { value: 0 },
  uStudio: { value: new T3.Vector3(0.95, 0.17, 0.11) },
  uEcran: { value: texE },
  uFiss: { value: texF },
  uFac: { value: texN },
  uMasq: { value: texM },
  uDedans: { value: texI },
  uDos: { value: texD },
  uCoins: { value: new T3.Vector4() },
  uPliure: { value: 0 },
  uGlitch: { value: 0 },
  uAllume: { value: 1 },
  uLignes: { value: lignesMortes },
  uFeu: { value: new T3.Vector4() },
  uBraise: { value: 0 },
  uFenetre: { value: 0 },
  uFonte: { value: new T3.Vector4(0, -99, 0, 0) },
  uReflet: { value: -1 },
  uPresse: { value: 0 },
  uCoque: { value: new T3.Vector3(0.71, 0.85, 0.93) },
  uTrou: { value: new T3.Vector4(0, 0, 0, 0) },
  uGivre: { value: new T3.Vector4(0, 0, 0, 0) },
  uMorsures: { value: Array.from({ length: 12 }, () => new T3.Vector4(0, 0, 0, 0)) },
  uNbM: { value: 0 }
}; // w vaut 1 par défaut dans three
const matTel = () =>
  new T3.ShaderMaterial({
    uniforms: { ...U, uChaud: { value: 0 }, uEclat: { value: 0 } },
    vertexShader: SOMMETS,
    fragmentShader: FRAG
  });
const matOmbre = new T3.ShaderMaterial({
  uniforms: U,
  vertexShader: SOMMETS,
  fragmentShader:
    '#include <packing>\nvarying vec2 vP;' +
    MORD +
    '\nvoid main(){if(uNbM>0.&&mord(vP)<0.)discard;gl_FragColor=packDepthToRGBA(gl_FragCoord.z);}'
}); // l'ombre suit les déformations

/* ========== 7. Morceaux : polygones convexes, découpe, physique à ressorts ========== */
const contour = (() => {
  const p = [],
    n = 8;
  for (const [x, y, a] of [
    [L / 2 - R, H / 2 - R, 0],
    [R - L / 2, H / 2 - R, TAU / 4],
    [R - L / 2, R - H / 2, TAU / 2],
    [L / 2 - R, R - H / 2, TAU * 0.75]
  ])
    for (let i = 0; i <= n; i++) {
      const t = a + ((i / n) * TAU) / 4;
      p.push({ x: x + R * Math.cos(t), y: y + R * Math.sin(t) });
    }
  return p;
})();
const dedans = (p, x, y) => {
  for (let i = 0, n = p.length; i < n; i++) {
    const a = p[i],
      b = p[(i + 1) % n];
    if ((b.x - a.x) * (y - a.y) - (b.y - a.y) * (x - a.x) < 0) return false;
  }
  return true;
};
function rogne(s, p) {
  // polygone s limité au polygone convexe p
  for (let i = 0, n = p.length; i < n && s.length; i++) {
    const a = p[i],
      b = p[(i + 1) % n],
      r = [],
      k = q => (b.x - a.x) * (q.y - a.y) - (b.y - a.y) * (q.x - a.x);
    for (let j = 0; j < s.length; j++) {
      const u = s[j],
        v = s[(j + 1) % s.length],
        ku = k(u),
        kv = k(v);
      if (ku >= 0) r.push(u);
      if (ku >= 0 !== kv >= 0) {
        const t = ku / (ku - kv);
        r.push({ x: mele(u.x, v.x, t), y: mele(u.y, v.y, t) });
      }
    }
    s = r;
  }
  return s;
}
function corde(a, b, p) {
  // partie du segment ab à l'intérieur de p, en paramètres 0..1
  let t0 = 0,
    t1 = 1;
  for (let i = 0, n = p.length; i < n; i++) {
    const u = p[i],
      v = p[(i + 1) % n],
      k = q => (v.x - u.x) * (q.y - u.y) - (v.y - u.y) * (q.x - u.x),
      ka = k(a),
      kb = k(b);
    if (ka < 0 && kb < 0) return null;
    if (ka < 0) t0 = Math.max(t0, ka / (ka - kb));
    else if (kb < 0) t1 = Math.min(t1, ka / (ka - kb));
  }
  return t1 > t0 ? [t0, t1] : null;
}
function tranche(m, a, b) {
  // coupe le polygone de m par la droite ab
  const nx = a.y - b.y,
    ny = b.x - a.x,
    s = q => (q.x - a.x) * nx + (q.y - a.y) * ny,
    g = [],
    d = [],
    cg = [],
    cd = [],
    n = m.poly.length;
  for (let i = 0; i < n; i++) {
    const p = m.poly[i],
      q = m.poly[(i + 1) % n],
      c = m.coupes[i],
      sp = s(p),
      sq = s(q),
      dg = sp >= 0;
    (dg ? g : d).push(p);
    (dg ? cg : cd).push(c);
    if (dg !== sq >= 0) {
      const t = sp / (sp - sq),
        k = { x: mele(p.x, q.x, t), y: mele(p.y, q.y, t) };
      if (dg) {
        g.push(k);
        cg.push(true);
        d.push(k);
        cd.push(c);
      } else {
        d.push(k);
        cd.push(true);
        g.push(k);
        cg.push(c);
      }
    }
  }
  const net = (p, c) => {
    const P = [],
      C = [];
    p.forEach((v, i) => {
      const w = p[(i + 1) % p.length];
      if (Math.hypot(v.x - w.x, v.y - w.y) > 1e-3) {
        P.push(v);
        C.push(c[i]);
      }
    });
    return P.length > 2 ? [P, C] : null;
  };
  const G = net(g, cg),
    D = net(d, cd);
  return G && D ? [G, D] : null;
}
function geometrie(m) {
  const P = [],
    N = [],
    Q = [],
    F = [],
    z = EP / 2,
    { poly, coupes, cx, cy } = m,
    s = (x, y, zz, a, b, c, f) => {
      P.push(x - cx, y - cy, zz);
      N.push(a, b, c);
      Q.push(x, y);
      F.push(f);
    };
  let x0 = 9,
    x1 = -9,
    y0 = 9,
    y1 = -9;
  for (const p of poly) {
    x0 = Math.min(x0, p.x);
    x1 = Math.max(x1, p.x);
    y0 = Math.min(y0, p.y);
    y1 = Math.max(y1, p.y);
  }
  const gx = L / 10,
    gy = H / 24;
  for (let i = Math.floor(x0 / gx); i * gx < x1; i++)
    for (let j = Math.floor(y0 / gy); j * gy < y1; j++) {
      const c = rogne(
        [
          { x: i * gx, y: j * gy },
          { x: i * gx + gx, y: j * gy },
          { x: i * gx + gx, y: j * gy + gy },
          { x: i * gx, y: j * gy + gy }
        ],
        poly
      );
      for (let k = 1; k < c.length - 1; k++) {
        const a = c[0],
          b = c[k],
          d = c[k + 1];
        s(a.x, a.y, z, 0, 0, 1, 0);
        s(b.x, b.y, z, 0, 0, 1, 0);
        s(d.x, d.y, z, 0, 0, 1, 0);
        s(a.x, a.y, -z, 0, 0, -1, 1);
        s(d.x, d.y, -z, 0, 0, -1, 1);
        s(b.x, b.y, -z, 0, 0, -1, 1);
      }
    }
  const nm = (x, y) => {
    const a = Math.abs(x) - L / 2 + R,
      b = Math.abs(y) - H / 2 + R;
    let u, v;
    if (a > 0 && b > 0) {
      u = a;
      v = b;
    } else if (a > b) {
      u = 1;
      v = 0;
    } else {
      u = 0;
      v = 1;
    }
    const l = Math.hypot(u, v);
    return [(u / l) * Math.sign(x), (v / l) * Math.sign(y)];
  };
  const AN = [
    [z, 0.55, 0.83],
    [z * 0.55, 0.95, 0.3],
    [-z * 0.55, 0.95, -0.3],
    [-z, 0.55, -0.83]
  ];
  poly.forEach((p, i) => {
    const q = poly[(i + 1) % poly.length],
      lo = Math.hypot(q.x - p.x, q.y - p.y),
      n = Math.max(1, Math.ceil(lo / 0.6)),
      fn = [(q.y - p.y) / lo, (p.x - q.x) / lo];
    for (let k = 0; k < n; k++) {
      const a = { x: mele(p.x, q.x, k / n), y: mele(p.y, q.y, k / n) },
        b = { x: mele(p.x, q.x, (k + 1) / n), y: mele(p.y, q.y, (k + 1) / n) };
      if (coupes[i]) {
        const c = (v, w) => s(v.x, v.y, w, fn[0], fn[1], 0, 3);
        c(a, z);
        c(a, -z);
        c(b, -z);
        c(a, z);
        c(b, -z);
        c(b, z);
      } else {
        const na = nm(a.x, a.y),
          nb = nm(b.x, b.y);
        for (let r = 0; r < 3; r++) {
          const u = AN[r],
            w = AN[r + 1],
            c = (v, n2, t) => s(v.x, v.y, t[0], n2[0] * t[1], n2[1] * t[1], t[2], 2);
          c(a, na, u);
          c(a, na, w);
          c(b, nb, w);
          c(a, na, u);
          c(b, nb, w);
          c(b, nb, u);
        }
      }
    }
  });
  for (const [c, y0, y1] of [
    [1, 1.76, 3.34],
    [-1, 2.36, 3.44],
    [-1, 0.86, 1.94],
    [-1, 4.26, 4.74]
  ]) {
    if (!dedans(poly, c * (L / 2 - 0.05), (y0 + y1) / 2)) continue; // boutons en relief, sur le morceau qui les porte
    const x0 = c * (L / 2 - 0.02),
      x1 = c * (L / 2 + 0.085),
      w = 0.11,
      f = (a, b, d, e, n) => {
        const v = q => s(q[0], q[1], q[2], ...n, 2);
        for (const q of c > 0 ? [a, b, d, a, d, e] : [a, d, b, a, e, d]) v(q);
      };
    f([x1, y0, w], [x1, y0, -w], [x1, y1, -w], [x1, y1, w], [c, 0, 0.05]);
    f([x0, y0, w + 0.03], [x1, y0, w], [x1, y1, w], [x0, y1, w + 0.03], [c * 0.5, 0, 0.86]);
    f([x0, y1, w + 0.03], [x1, y1, w], [x1, y1, -w], [x0, y1, -w], [c * 0.3, 0.95, 0]);
    f([x0, y0, -w], [x1, y0, -w], [x1, y0, w], [x0, y0, w + 0.03], [c * 0.3, -0.95, 0]);
  }
  const g = new T3.BufferGeometry();
  g.setAttribute('position', new T3.Float32BufferAttribute(P, 3));
  g.setAttribute('normal', new T3.Float32BufferAttribute(N, 3));
  g.setAttribute('aP', new T3.Float32BufferAttribute(Q, 2));
  g.setAttribute('aFace', new T3.Float32BufferAttribute(F, 1));
  g.computeBoundingSphere();
  return g;
}
function accroches(p) {
  // points d'attache des fils : le plus haut, et un second si le morceau est large
  const h = [...p].sort((a, b) => b.y - a.y),
    a = h[0],
    y0 = h[h.length - 1].y;
  if (p === contour)
    return [
      { x: -L * 0.32, y: H / 2 },
      { x: L * 0.32, y: H / 2 }
    ];
  let b = null,
    m = 1.7;
  for (const q of p) {
    const d = Math.abs(q.x - a.x);
    if (d > m && q.y > a.y - (a.y - y0) * 0.55) {
      m = d;
      b = q;
    }
  }
  return b ? [a, b] : [a];
}
class Morceau {
  constructor(poly, coupes) {
    this.poly = poly;
    this.coupes = coupes;
    let a = 0,
      cx = 0,
      cy = 0;
    poly.forEach((p, i) => {
      const q = poly[(i + 1) % poly.length],
        k = p.x * q.y - q.x * p.y;
      a += k;
      cx += (p.x + q.x) * k;
      cy += (p.y + q.y) * k;
    });
    this.cx = cx / (3 * a);
    this.cy = cy / (3 * a);
    this.part = a / 2 / AIRE;
    this.masse = 0.22 + 0.78 * this.part;
    this.p = new V3(this.cx, this.cy, 0);
    this.v = new V3();
    this.w = new V3();
    this.q = new T3.Quaternion();
    this.ecart = new V3();
    this.k = 150;
    this.c = 7;
    this.kr = 135;
    this.cr = 6.5;
    this.libre = this.porte = false;
    this.fils = accroches(poly);
    this.fk = 0;
    this.mesh = new T3.Mesh(geometrie(this), matTel());
    this.mesh.castShadow = true;
    this.mesh.customDepthMaterial = matOmbre;
  }
  pose() {
    this.mesh.position.copy(this.p);
    this.mesh.quaternion.copy(this.q);
  }
  jette() {
    this.mesh.removeFromParent();
    this.mesh.geometry.dispose();
    this.mesh.material.dispose();
  }
}
let morceaux = [],
  coupures = []; // coupures : pile pour pouvoir recoller
const ajoute = m => {
    morceaux.push(m);
    tel.add(m.mesh);
    m.pose();
    m.mesh.updateMatrixWorld();
  },
  retire = m => {
    morceaux = morceaux.filter(o => o !== m);
    m.mesh.removeFromParent();
  };
function entier() {
  for (const m of morceaux) m.jette();
  for (const c of coupures) {
    c.pere.jette();
    c.a.jette();
    c.b.jette();
  }
  morceaux = [];
  coupures = [];
  ajoute(
    new Morceau(
      contour,
      contour.map(() => false)
    )
  );
}
const _q = new T3.Quaternion(),
  _a = new V3(),
  _b = new V3(),
  _o = new V3(),
  _d = new V3(),
  _m4 = new T3.Matrix4();
function tourne(m, dt, kr, cr) {
  const q = m.q;
  if (q.w < 0) q.set(-q.x, -q.y, -q.z, -q.w);
  const s = Math.hypot(q.x, q.y, q.z),
    f = s > 1e-5 ? (2 * Math.atan2(s, q.w)) / s : 2;
  m.w.x += (-q.x * f * kr - m.w.x * cr) * dt;
  m.w.y += (-q.y * f * kr - m.w.y * cr) * dt;
  m.w.z += (-q.z * f * kr - m.w.z * cr) * dt;
  const l = m.w.length();
  if (l > 1e-5) q.premultiply(_q.setFromAxisAngle(_a.copy(m.w).divideScalar(l), l * dt)).normalize();
}
function physique(dt) {
  for (const m of morceaux) {
    if (m.porte) continue;
    if (m.libre) {
      m.v.y -= 52 * dt;
      m.p.addScaledVector(m.v, dt);
      tourne(m, dt, 0, 0.15);
      if (solY !== null) posePiece(m);
      continue;
    }
    m.v.x += ((m.cx + m.ecart.x - m.p.x) * m.k - m.v.x * m.c) * dt;
    m.v.y += ((m.cy + m.ecart.y * (1 - U.uPresse.value) - m.p.y) * m.k - m.v.y * m.c) * dt;
    m.v.z += ((m.ecart.z - m.p.z) * m.k - m.v.z * m.c) * dt;
    m.p.addScaledVector(m.v, dt);
    tourne(m, dt, m.kr, m.cr);
  }
}
function pousse(m, x, y, jx, jy, jz) {
  // choc en (x,y) du téléphone
  const rx = x - m.cx,
    ry = y - m.cy,
    i = 1 / m.masse,
    t = 0.62 / (m.masse * (0.35 + 0.65 * m.part));
  m.v.x += jx * i;
  m.v.y += jy * i;
  m.v.z += jz * i;
  m.w.x += borne(ry * jz * 0.1 * t, -16, 16);
  m.w.y += borne(-rx * jz * 0.1 * t, -16, 16);
  m.w.z += borne((rx * jy - ry * jx) * 0.045 * t, -14, 14);
}
function divise(m, a, b, vx, vy, f) {
  if (m.part < REG.aireMin * 2 || morceaux.length >= REG.morceauxMax) return false;
  const r = tranche(m, a, b);
  if (!r) return false;
  const e = r.map(([p, c]) => new Morceau(p, c));
  if (e.some(o => o.part < REG.aireMin)) {
    e.forEach(o => o.jette());
    return false;
  }
  const l = Math.hypot(b.x - a.x, b.y - a.y),
    nx = (a.y - b.y) / l,
    ny = (b.x - a.x) / l,
    ec = 0.34 * Math.pow(0.9, coupures.length);
  retire(m);
  e.forEach((o, i) => {
    const s = i ? -1 : 1;
    o.p
      .set(o.cx - m.cx, o.cy - m.cy, 0)
      .applyQuaternion(m.q)
      .add(m.p);
    o.q.copy(m.q);
    o.v.copy(m.v);
    o.w.copy(m.w);
    o.ecart.copy(m.ecart);
    o.ecart.x += nx * s * ec;
    o.ecart.y += ny * s * ec;
    o.ecart.z += s * 0.12;
    o.k = 62;
    o.c = 4.2;
    o.kr = 58;
    o.cr = 4;
    o.v.x += (nx * s * (6 + 7 * f) + vx * 2.5) / Math.sqrt(o.masse);
    o.v.y += (ny * s * (6 + 7 * f) + vy * 2.5) / Math.sqrt(o.masse);
    o.v.z += alea(-3, 5);
    o.w.x += ny * s * alea(2, 5);
    o.w.y += -nx * s * alea(2, 5);
    o.w.z += s * alea(0.5, 3);
    o.mesh.material.uniforms.uChaud.value = 1;
    ajoute(o);
  });
  coupures.push({ pere: m, a: e[0], b: e[1] });
  return true;
}
function recolle() {
  // annule la dernière coupe
  const c = coupures.pop();
  if (!c) return false;
  const m = c.pere,
    o = c.a;
  m.q.copy(o.q);
  m.p
    .set(m.cx - o.cx, m.cy - o.cy, 0)
    .applyQuaternion(o.q)
    .add(o.p);
  m.v.set(0, 0, 0);
  m.w.copy(o.w);
  for (const x of [c.a, c.b]) {
    retire(x);
    x.jette();
  }
  ajoute(m);
  m.mesh.material.uniforms.uEclat.value = 1;
  return true;
}

/* ========== 8. Dégâts : dessiner la casse là où ça tape ========== */
const trait = (g, p, l, c) => {
  g.lineWidth = l;
  g.strokeStyle = c;
  g.beginPath();
  g.moveTo(p[0], p[1]);
  g.lineTo(p[2], p[3]);
  g.stroke();
};
const forme = (g, p, c) => {
  g.fillStyle = c;
  g.beginPath();
  p.forEach((q, i) => (i ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1])));
  g.closePath();
  g.fill();
};
const facette = (p, k) => {
  const a = alea(TAU),
    r = k * alea(0.35, 1);
  gN.globalAlpha = 0.9;
  forme(gN, p, `rgb(${(128 + 127 * r * Math.cos(a)) | 0},${(128 + 127 * r * Math.sin(a)) | 0},0)`);
  gN.globalAlpha = 1;
};
const fissure = (a, b, l, k) => {
  trait(gF, [a[0] + 0.018, a[1] - 0.022, b[0] + 0.018, b[1] - 0.022], l * 1.7, `rgba(0,255,0,${k * 0.75})`);
  trait(gF, [a[0], a[1], b[0], b[1]], l, `rgba(255,0,0,${k})`);
};
function sombre() {
  for (const g of [gF, gM]) g.globalCompositeOperation = 'lighter';
  gN.globalCompositeOperation = 'source-over';
}
const sales = () => {
  texF.needsUpdate = texN.needsUpdate = texM.needsUpdate = true;
};
const vers = m => (x, y) => m.mesh.localToWorld(_b.set(x - m.cx, y - m.cy, EP / 2)); // cm du téléphone → monde
function impact(m, x, y, f) {
  sombre();
  const i = iUsure(x, y),
    u = (usure[i] += 0.17 + f * 0.24),
    n = Math.round(8 + f * 5 + alea(3)),
    a0 = alea(TAU),
    an = [0.03, 0.17, 0.36, 0.68, 1.2, 2.1, 3.4, 5.2, 7.4].map(r => r * (0.72 + f * 0.45)),
    ray = [];
  for (let k = 0; k < n; k++) {
    let a = a0 + ((k + alea(-0.32, 0.32)) / n) * TAU;
    const po = ((1.3 + f * 4.6) * alea(0.4, 1.3)) / (1 + u * 0.55),
      p = [];
    for (let r = 0; r < an.length && an[r] < po; r++) {
      p.push([x + Math.cos(a) * an[r], y + Math.sin(a) * an[r]]);
      a += alea(-0.09, 0.09);
    }
    p.push([x + Math.cos(a) * po, y + Math.sin(a) * po]);
    ray.push(p);
  }
  const tombe = borne((u - 0.42) * 0.85, 0, 0.72);
  for (let k = 0; k < n; k++) {
    const p = ray[k],
      q = ray[(k + 1) % n];
    for (let r = 0; r < Math.min(p.length, q.length) - 1; r++) {
      const c = [p[r], q[r], q[r + 1], p[r + 1]];
      facette(c, 0.42 * Math.pow(0.74, r) + 0.07);
      if (r < 4 && Math.random() < tombe * (1 - r * 0.16)) {
        forme(gM, c, 'rgb(0,0,255)');
        if (r && Math.random() < 0.8)
          eclatVerre(m, (p[r][0] + q[r + 1][0]) / 2, (p[r][1] + q[r + 1][1]) / 2, an[r + 1] - an[r], f);
      }
      if (r && Math.random() < [1, 1, 0.9, 0.7, 0.45, 0.28, 0.18, 0.1][r]) {
        const o = [mele(p[r][0], q[r][0], 0.5) + (x - p[r][0]) * 0.05, mele(p[r][1], q[r][1], 0.5) + (y - p[r][1]) * 0.05],
          l = 0.022 * Math.pow(0.9, r);
        fissure(p[r], o, l, 0.8);
        fissure(o, q[r], l, 0.8);
      }
    }
    for (let r = 0; r < p.length - 1; r++) {
      const t = r / p.length;
      fissure(p[r], p[r + 1], 0.03 * (1 - t) + 0.012, 0.98 - 0.45 * t);
      if (r > 1 && Math.random() < 0.4) {
        let [s, v] = p[r],
          a = Math.atan2(v - y, s - x) + alea(0.35, 0.95) * (Math.random() < 0.5 ? -1 : 1);
        for (let j = 0; j < 3; j++) {
          const l = alea(0.25, 0.75) * (0.5 + f * 0.6),
            w = [s + Math.cos(a) * l, v + Math.sin(a) * l];
          fissure([s, v], w, 0.013, 0.62 - 0.16 * j);
          [s, v] = w;
          a += alea(-0.4, 0.4);
        }
      }
    }
  }
  chauffe(x, y, 0.17 * f);
  const rc = 0.16 + 0.26 * f,
    d = gF.createRadialGradient(x, y, 0, x, y, rc);
  d.addColorStop(0, 'rgba(0,0,255,.95)');
  d.addColorStop(0.55, 'rgba(0,0,255,.5)');
  d.addColorStop(1, 'rgba(0,0,255,0)');
  gF.fillStyle = d;
  gF.beginPath();
  gF.arc(x, y, rc, 0, TAU);
  gF.fill();
  for (let k = 0; k < 20 * f; k++) {
    const a = alea(TAU),
      r = rc * alea(0.2, 1.5),
      b = a + alea(-1, 1);
    fissure(
      [x + Math.cos(a) * r, y + Math.sin(a) * r],
      [x + Math.cos(a) * r + Math.cos(b) * 0.14, y + Math.sin(a) * r + Math.sin(b) * 0.14],
      0.012,
      0.6
    );
  }
  if (u > 0.34 && Math.random() < 0.6)
    encres.push({ x: x + alea(-0.4, 0.4), y: y + alea(-0.4, 0.4), r: 0.2, max: (0.45 + f * 0.95) * alea(0.5, 1.25), d: 0 });
  if (Math.random() < 0.3) ligneMorte(x / L + 0.5);
  const co = U.uCoins.value,
    q = x < 0 ? 'x' : 'y',
    q2 = x < 0 ? 'z' : 'w';
  if (Math.abs(y) > 4.2 && Math.abs(x) > 1) {
    const c = y > 0 ? q : q2;
    co[c] = Math.min(0.62, co[c] + 0.055 * f);
  } else if (Math.abs(y) < 3) U.uPliure.value = Math.min(0.16, U.uPliure.value + 0.009 * f);
  sales();
}
function entaille(m, a, b, f) {
  sombre();
  const dx = b.x - a.x,
    dy = b.y - a.y,
    l = Math.hypot(dx, dy) || 1,
    ux = dx / l,
    uy = dy / l,
    nx = -uy,
    ny = ux,
    n = Math.max(2, Math.ceil(l / 0.5)),
    p = [];
  for (let i = 0; i <= n; i++) {
    const j = i && i < n ? alea(-0.05, 0.05) : 0;
    p.push([a.x + (dx * i) / n + nx * j, a.y + (dy * i) / n + ny * j]);
  }
  for (const s of [-1, 1]) {
    let av = null;
    for (let i = 0; i <= n; i++) {
      const lo = (0.35 + f * 1.5) * alea(0.35, 1.1),
        t = alea(-0.55, 0.75),
        e = [p[i][0] + (nx * s + ux * t) * lo, p[i][1] + (ny * s + uy * t) * lo];
      if (av) {
        facette([p[i - 1], p[i], e, av], 0.34);
        if (Math.random() < 0.2 + f * 0.12) {
          const c = [p[i - 1], p[i], [mele(p[i][0], e[0], 0.4), mele(p[i][1], e[1], 0.4)]];
          forme(gM, c, 'rgb(0,0,255)');
        }
      }
      if (Math.random() < 0.75) {
        const w = [mele(p[i][0], e[0], 0.55) + alea(-0.1, 0.1), mele(p[i][1], e[1], 0.55) + alea(-0.1, 0.1)];
        fissure(p[i], w, 0.024, 0.92);
        fissure(w, e, 0.014, 0.62);
      }
      av = e;
    }
  }
  for (let i = 0; i < n; i++) {
    fissure(p[i], p[i + 1], 0.05, 1);
    trait(gM, [...p[i], ...p[i + 1]], 0.09, 'rgba(0,0,255,.7)');
    usure[iUsure(p[i][0], p[i][1])] += 0.12 + 0.1 * f;
    if (Math.random() < 0.65) eclatVerre(m, p[i][0] + alea(-0.3, 0.3), p[i][1] + alea(-0.3, 0.3), alea(0.2, 0.7), f, ux, uy);
  }
  {
    const k = p[n >> 1];
    chauffe(k[0], k[1], 0.13);
  }
  if (Math.random() < 0.4) {
    const k = p[n >> 1];
    encres.push({ x: k[0], y: k[1], r: 0.2, max: (0.5 + f * 0.95) * alea(0.5, 1), d: 0 });
  }
  if (Math.random() < 0.4) ligneMorte(p[n >> 1][0] / L + 0.5);
  sales();
}
function ligneMorte(x) {
  lignesMortes[nLigne++ % 8].set(borne(x + alea(-0.06, 0.06), 0.03, 0.97), alea(0.0012, 0.0065), alea(4) | 0, alea(0.75, 1));
}
function rayure(a, b) {
  sombre();
  fissure([a.x, a.y], [b.x, b.y], 0.016, 0.7);
  texF.needsUpdate = true;
}
const pile = { coups: 0, t: 0, x: 0, y: 0, faite: false }; // batterie percée : elle s'emballe, une fois par téléphone
function chauffe(x, y, k) {
  if (pile.faite || Math.abs(x) > 3 || y > H * 0.148 || y < -H * 0.319) return;
  pile.x = mele(x, pile.x, 0.35);
  pile.y = mele(y, pile.y, 0.35);
  pile.coups += k;
  if (pile.coups >= 1) {
    pile.faite = true;
    pile.t = 2.7;
    pile.neuf = true;
  }
}
function emballe(dt) {
  // jet de flammes, fumée blanche et sifflement
  if (!pile.t) return;
  if (pile.neuf) {
    pile.neuf = false;
    pile.j = 0;
    saute('Batterie percée', larg / 2, haut * (larg < haut ? 0.3 : 0.2), 28, -20, 1.4);
    son.zap();
    eclair(0.3);
    secousse(0.7);
    vibre([40, 20, 160]);
    dire('Ça chauffe', 0.9);
  }
  pile.t = Math.max(0, pile.t - dt);
  const k = Math.min(1, pile.t * 1.6),
    m = morceaux.find(m => !m.libre && dedans(m.poly, pile.x, pile.y));
  if (!m || !pile.t) {
    pile.t = 0;
    son.nappe('pile', 0, 5200);
    return;
  }
  const p = vers(m)(pile.x, pile.y).clone();
  son.nappe('pile', 0.55 * k, 4300 + 900 * Math.sin(T * 23));
  pile.f = (pile.f || 0) + dt * 130 * k;
  while (pile.f > 1) {
    pile.f--;
    const a = alea(TAU),
      v = alea(1, 5);
    flamme(
      feux,
      _a.set(p.x + alea(-0.2, 0.2), p.y + alea(-0.2, 0.2), p.z + 0.2),
      _b.set(Math.cos(a) * v, alea(9, 24), alea(5, 17)),
      alea(0.5, 1.2),
      alea(0.22, 0.5)
    );
    if (Math.random() < 0.32) flamme(brumes, _a, _b.set(alea(-5, 5), alea(7, 16), alea(3, 9)), alea(1.2, 2.6), alea(0.8, 1.7));
  }
  if (Math.random() < dt * 16) {
    const s = ecranDe(p);
    gerbe(s.x, s.y, 7, 0.95);
  }
  if (pile.t > 1) {
    const a = alea(TAU),
      r = Math.random() * Math.random() * 2.6;
    brule(pile.x + Math.cos(a) * r, pile.y + Math.sin(a) * r * 1.2, dt * 1.7);
  }
  U.uFeu.value.set(pile.x, pile.y, k * (1.4 + 0.4 * Math.sin(T * 41)), 0);
  U.uBraise.value = 1.5;
  pousse(m, pile.x, pile.y, alea(-1.5, 1.5), -1.2, -2.5);
  secousse(dt * 1.3);
  if (Math.random() < dt * 12) vibre(12);
  pile.j += changeVie((-REG.degats.batterie * dt) / 2.7);
  derniere = T;
}
function etaleEncre(dt) {
  let k = false;
  for (const e of encres) {
    if (e.r >= e.max) continue;
    e.d += dt;
    if (e.d < 0.09) continue;
    e.d = 0;
    e.r += 0.1 + e.max * 0.05;
    sombre();
    const d = gM.createRadialGradient(e.x, e.y, 0, e.x, e.y, e.r);
    d.addColorStop(0, 'rgba(255,0,0,.20)');
    d.addColorStop(0.7, 'rgba(255,0,0,.12)');
    d.addColorStop(1, 'rgba(255,0,0,0)');
    gM.fillStyle = d;
    gM.beginPath();
    gM.arc(e.x, e.y, e.r, 0, TAU);
    gM.fill();
    k = true;
  }
  if (k) texM.needsUpdate = true;
  encres = encres.filter(e => e.r < e.max);
}
function brule(x, y, dt) {
  sombre();
  const r = 1.15 + alea(0.35),
    d = gM.createRadialGradient(x, y, 0, x, y, r),
    k = borne(dt * 2.1, 0, 0.12);
  d.addColorStop(0, `rgba(0,255,0,${k})`);
  d.addColorStop(0.55, `rgba(0,255,0,${k * 0.6})`);
  d.addColorStop(1, 'rgba(0,255,0,0)');
  gM.fillStyle = d;
  gM.beginPath();
  gM.arc(x, y, r, 0, TAU);
  gM.fill();
  texM.needsUpdate = true;
}

/* ========== 9. Particules ========== */
const o3 = new T3.Object3D(),
  couleur = new T3.Color();
const matDebris = verre =>
  new T3.ShaderMaterial({
    uniforms: { uStudio: U.uStudio, uVerre: { value: verre } },
    transparent: verre > 0,
    depthWrite: !verre,
    side: T3.DoubleSide,
    forceSinglePass: true,
    premultipliedAlpha: true, // forceSinglePass : sinon three recompile le shader à chaque image

    vertexShader: `varying vec3 vN,vV,vC;void main(){mat3 M=mat3(modelMatrix)*mat3(instanceMatrix);vec4 m=modelMatrix*instanceMatrix*vec4(position,1.);vN=M*normal;vC=instanceColor;vV=cameraPosition-m.xyz;gl_Position=projectionMatrix*viewMatrix*m;}`,
    fragmentShader: `uniform float uVerre;varying vec3 vN,vV,vC;${GL_COMMUN}void main(){vec3 V=normalize(vV),n=normalize(vN);if(dot(n,V)<0.)n=-n;vec3 s=studio(reflect(-V,n));float l=.45+.55*max(dot(n,normalize(vec3(-.4,.7,.6))),0.);
    if(uVerre>.5){float b=clamp(dot(s,vec3(.33))-.35,0.,2.);vec3 c=vC*l*.62+s*.34;float a=clamp(.50+b*.35,0.,1.);gl_FragColor=vec4(c*a+max(s-1.4,0.)*.35,a);}else gl_FragColor=vec4(vC*l+s*.16,1.);}`
  });
const geoEclat = (() => {
  const a = [
      [-0.52, -0.42],
      [0.55, -0.26],
      [-0.04, 0.6]
    ],
    z = 0.035,
    P = [],
    N = [],
    t = (p, q, r, n) => {
      P.push(...p, ...q, ...r);
      N.push(...n, ...n, ...n);
    },
    v = (i, s) => [a[i][0], a[i][1], s * z];
  t(v(0, 1), v(1, 1), v(2, 1), [0, 0, 1]);
  t(v(0, -1), v(2, -1), v(1, -1), [0, 0, -1]);
  for (let i = 0; i < 3; i++) {
    const j = (i + 1) % 3,
      nx = a[j][1] - a[i][1],
      ny = a[i][0] - a[j][0],
      l = Math.hypot(nx, ny),
      n = [nx / l, ny / l, 0];
    t(v(i, 1), v(i, -1), v(j, -1), n);
    t(v(i, 1), v(j, -1), v(j, 1), n);
  }
  const g = new T3.BufferGeometry();
  g.setAttribute('position', new T3.Float32BufferAttribute(P, 3));
  g.setAttribute('normal', new T3.Float32BufferAttribute(N, 3));
  return g;
})();
function essaim(n, geo, mat) {
  const im = new T3.InstancedMesh(geo, mat, n);
  im.instanceMatrix.setUsage(T3.DynamicDrawUsage);
  im.frustumCulled = false;
  o3.scale.setScalar(0);
  o3.updateMatrix();
  const o = [];
  for (let i = 0; i < n; i++) {
    im.setMatrixAt(i, o3.matrix);
    im.setColorAt(i, couleur.setRGB(1, 1, 1));
    o.push({ on: false, p: new V3(), v: new V3(), r: new V3(), w: new V3(), s: new V3(), t: 0 });
  }
  scene.add(im);
  return { im, o, i: 0, n };
}
const verres = essaim(260, geoEclat, matDebris(1)),
  pieces = essaim(80, new T3.BoxGeometry(1, 1, 1), matDebris(0));
verres.im.renderOrder = 3;
pieces.im.castShadow = true;
function lache(e, p, v, sx, sy, sz, c, w = 9) {
  const i = e.i++ % e.n,
    o = e.o[i];
  o.on = true;
  o.t = 0;
  o.inv = 0;
  o.orb = null;
  o.p.copy(p);
  o.v.copy(v);
  o.r.set(alea(TAU), alea(TAU), alea(TAU));
  o.w.set(alea(-w, w), alea(-w, w), alea(-w, w));
  o.s.set(sx, sy, sz);
  e.im.setColorAt(i, couleur.set(c));
  e.im.instanceColor.needsUpdate = true;
  return o;
}
const TONS = ['#dff4ff', '#c4e9f7', '#eefaff', '#9fdcf2', '#10131c', '#3f8dff'];
function eclatVerre(m, x, y, t, f, ux = 0, uy = 0) {
  t = borne(t * alea(0.7, 1.3), 0.12, 1.25);
  const p = vers(m)(x, y).clone();
  lache(
    verres,
    p,
    _o.set(alea(-7, 7) * f + (x - m.cx) * 0.8 + ux * 13 * f, alea(-2, 11) * f + uy * 13 * f, alea(4, 15) * (0.5 + f * 0.6)),
    t,
    t * alea(0.6, 1.3),
    1,
    choix(TONS)
  );
}
function poussiere(m, x, y, f, n) {
  for (let i = 0; i < n; i++) {
    const p = vers(m)(x, y).clone(),
      a = alea(TAU),
      v = alea(5, 17) * (0.5 + f * 0.6);
    lache(
      verres,
      p,
      _o.set(Math.cos(a) * v, Math.sin(a) * v + 3, alea(3, 16)),
      alea(0.07, 0.26),
      alea(0.07, 0.22),
      1,
      choix(TONS),
      16
    );
  }
}
const BRIC = [
  ['#1b1d24', 0.5, 0.42, 0.1],
  ['#c9a45c', 0.34, 0.12, 0.08],
  ['#0f5a43', 0.6, 0.34, 0.06],
  ['#aeb6c6', 0.14, 0.14, 0.2],
  ['#d97b2e', 0.7, 0.14, 0.03],
  ['#3a3f4a', 0.36, 0.26, 0.14]
];
function composants(p, n, f) {
  for (let i = 0; i < n; i++) {
    const b = choix(BRIC),
      k = alea(0.8, 1.5);
    lache(pieces, p, _o.set(alea(-14, 14) * f, alea(-4, 17) * f, alea(3, 16) * f), b[1] * k, b[2] * k, b[3] * k, b[0], 12);
  }
}
function bougeDebris(dt) {
  for (const e of [verres, pieces]) {
    let k = false;
    e.o.forEach((o, i) => {
      if (!o.on) return;
      k = true;
      o.t += dt;
      if (o.inv) {
        const t = Math.max(0, o.inv - o.t);
        o3.position.set(o.p.x + o.v.x * t, o.p.y + o.v.y * t - 22 * t * t, o.p.z + o.v.z * t);
        o3.rotation.set(o.r.x * t * 2, o.r.y * t * 2, o.r.z * t * 2);
        const g = lisse(0, 0.12, t);
        o3.scale.set(o.s.x * g, o.s.y * g, o.s.z * g);
        if (t <= 0) o.on = false;
      } else if (o.orb) {
        const b = o.orb;
        b.a += b.w * dt * (1.3 - b.r * 0.12);
        b.y += b.vy * dt;
        if (b.y > 4.5 || b.y < -7.6) b.vy *= -1;
        o.p.set(Math.cos(b.a) * b.r, b.y, Math.sin(b.a) * b.r * 0.9);
        o.r.addScaledVector(o.w, dt);
        o3.position.copy(o.p);
        o3.rotation.set(o.r.x, o.r.y, o.r.z);
        o3.scale.copy(o.s);
      } else {
        if (aspire > 0.02) {
          const t = U.uTrou.value,
            dx = t.x - o.p.x,
            dy = t.y - o.p.y,
            l = Math.hypot(dx, dy) + 0.5,
            q = (60 + 420 * aspire) / l;
          o.v.x += ((dx * q - dy * q * 0.7) / l) * dt * 3;
          o.v.y += (((dy * q + dx * q * 0.7) / l) * 3 + 44) * dt;
          o.v.multiplyScalar(1 - 1.5 * dt);
          if (l < 1.3) o.on = false;
        }
        o.v.y -= 44 * dt;
        o.p.addScaledVector(o.v, dt);
        o.r.addScaledVector(o.w, dt);
        if (solY !== null && o.p.y < solY) {
          o.p.y = solY;
          o.v.y = Math.abs(o.v.y) < 3 ? 0 : o.v.y * -0.34;
          o.v.x *= 0.72;
          o.v.z *= 0.72;
          o.w.multiplyScalar(0.6);
        }
        const mz = mur.position.z + 0.4;
        if (o.p.z < mz) {
          o.p.z = mz;
          o.v.z *= -0.35;
          o.v.x *= 0.8;
        }
        o3.position.copy(o.p);
        o3.rotation.set(o.r.x, o.r.y, o.r.z);
        o3.scale.copy(o.s);
        if (o.p.y < -vueH * 0.62 + cam.position.y) o.on = false;
      }
      if (!o.on) o3.scale.setScalar(0);
      o3.updateMatrix();
      e.im.setMatrixAt(i, o3.matrix);
    });
    if (k) e.im.instanceMatrix.needsUpdate = true;
  }
}
/* Flammes et fumée : panneaux tournés vers la caméra */
function brasier(n, fumee, teinte = '.10,.035,.03') {
  const g = new T3.InstancedBufferGeometry(),
    b = new T3.PlaneGeometry(2, 2);
  g.index = b.index;
  g.setAttribute('position', b.attributes.position);
  const P = new T3.InstancedBufferAttribute(new Float32Array(n * 3), 3),
    A = new T3.InstancedBufferAttribute(new Float32Array(n * 4), 4);
  P.setUsage(T3.DynamicDrawUsage);
  A.setUsage(T3.DynamicDrawUsage);
  g.setAttribute('iP', P);
  g.setAttribute('iA', A);
  g.instanceCount = n;
  const m = new T3.ShaderMaterial({
    uniforms: { uStudio: U.uStudio },
    transparent: true,
    depthWrite: false,
    vertexShader: `attribute vec3 iP;attribute vec4 iA;varying vec2 vU;varying vec4 vA;void main(){vU=position.xy;vA=iA;vec4 m=viewMatrix*vec4(iP,1.);float c=cos(iA.w),s=sin(iA.w);m.xy+=mat2(c,s,-s,c)*position.xy*iA.y;gl_Position=projectionMatrix*m;}`,
    fragmentShader:
      `varying vec2 vU;varying vec4 vA;${GL_COMMUN}void main(){float a=vA.x;if(a<=0.||a>=1.)discard;float n=bruit(vU*1.7+vec2(vA.z*17.,vA.z*5.-a*3.))*.62+bruit(vU*4.1+vec2(vA.z*31.,-a*6.))*.38;` +
      (fumee
        ? `float f=1.-smoothstep(.1,1.,length(vU)+(n-.5)*.9);float k=f*(1.-a)*min(1.,a*6.)*.42;gl_FragColor=vec4(vec3(${teinte})*k,k);}`
        : `float f=1.-smoothstep(.12,1.,length(vU*vec2(1.12,.88))+(n-.5)*1.05+a*.5);vec3 c=mix(vec3(1.,.16,.02),vec3(1.,.55,.08),smoothstep(0.,.5,f));c=mix(c,vec3(1.,.93,.62),smoothstep(.5,1.,f)*(1.-a*.8));float k=f*(1.-a*a)*min(1.,a*9.);gl_FragColor=vec4(c*k,k*.35);}`)
  });
  if (fumee) m.premultipliedAlpha = true;
  else
    Object.assign(m, {
      blending: T3.CustomBlending,
      blendSrc: T3.OneFactor,
      blendDst: T3.OneFactor,
      blendSrcAlpha: T3.OneFactor,
      blendDstAlpha: T3.OneMinusSrcAlphaFactor
    });
  const im = new T3.Mesh(g, m);
  im.frustumCulled = false;
  im.renderOrder = fumee ? 4 : 5;
  scene.add(im);
  return {
    P,
    A,
    n,
    i: 0,
    o: Array.from({ length: n }, () => ({ a: 1, d: 1, p: new V3(), v: new V3(), t: 1, g: 0, r: 0, w: 0 }))
  };
}
const feux = brasier(170, false),
  fumees = brasier(70, true);
function flamme(e, p, v, t, d) {
  const o = e.o[e.i++ % e.n];
  o.a = 0;
  o.d = d;
  o.p.copy(p);
  o.v.copy(v);
  o.t = t;
  o.g = alea();
  o.r = alea(-0.5, 0.5);
  o.w = alea(-1.2, 1.2);
}
function bougeFeux(dt) {
  for (const e of [feux, fumees, brumes]) {
    e.o.forEach((o, i) => {
      if (o.a < 1) {
        o.a += dt / o.d;
        o.p.addScaledVector(o.v, dt);
        o.r += o.w * dt;
        o.v.x *= 1 - 1.5 * dt;
        o.v.z *= 1 - 1.5 * dt;
      }
      e.P.setXYZ(i, o.p.x, o.p.y, o.p.z);
      e.A.setXYZW(i, o.a, o.t * (e === feux ? 1 - o.a * 0.45 : 0.6 + o.a * 1.4), o.g, o.r);
    });
    e.P.needsUpdate = e.A.needsUpdate = true;
  }
}
const pousseDebris = dx => {
  for (const e of [verres, pieces]) for (const o of e.o) if (o.on) o.p.x += dx;
  for (const e of [feux, fumees, brumes]) for (const o of e.o) if (o.a < 1) o.p.x += dx;
}; // pendant un voyage, les débris restent sur leur mur

/* ========== 10. Marteau ========== */
const matOutil = (c, metal) =>
  new T3.ShaderMaterial({
    uniforms: { uStudio: U.uStudio, uC: { value: new T3.Color(c) }, uM: { value: metal } },
    vertexShader: `varying vec3 vN,vV,vL;void main(){vec4 m=modelMatrix*vec4(position,1.);vN=mat3(modelMatrix)*normal;vL=position;vV=cameraPosition-m.xyz;gl_Position=projectionMatrix*viewMatrix*m;}`,
    fragmentShader: `uniform vec3 uC;uniform float uM;varying vec3 vN,vV,vL;${GL_COMMUN}void main(){vec3 V=normalize(vV),n=normalize(vN);vec3 s=studio(reflect(-V,n));float l=.38+.62*max(dot(n,normalize(vec3(-.45,.7,.55))),0.);float g=bruit(vec2(vL.x*7.+vL.z*5.,vL.y*.8))*.22;vec3 c=uM>.5?uC*l*l*.80*(.95+.09*bruit(vec2((vL.x+vL.z)*.4,vL.y*14.)))+mix(vec3(dot(s,vec3(.333))),s,.3)*.30:uC*(l+.08)*(uM>.1?1.03:1.-g)+s*(uM>.1?.13:.06);gl_FragColor=vec4(c,1.);}`
  });
const acier = matOutil('#dfe5ec', 1),
  bois = matOutil('#d99a55', 0),
  noir = matOutil('#2a2023', 0);
function faitMarteau() {
  // manche le long de -y, frappe vers -z
  const g = new T3.Group(),
    a = (geo, m, x, y, z, rx = 0, ry = 0, rz = 0) => {
      const k = new T3.Mesh(geo, m);
      k.position.set(x, y, z);
      k.rotation.set(rx, ry, rz);
      k.castShadow = true;
      g.add(k);
      return k;
    };
  a(new T3.CylinderGeometry(0.36, 0.5, 9.5, 14), bois, 0, -4.7, 1.6);
  a(new T3.CylinderGeometry(0.53, 0.58, 3.6, 14), noir, 0, -8.2, 1.6);
  const s = new T3.Shape();
  s.moveTo(0.5, 0.5);
  s.lineTo(1.05, 0.72);
  s.lineTo(2.25, 0.78);
  s.bezierCurveTo(3.3, 0.86, 4.25, 0.35, 4.75, -0.92);
  s.lineTo(4.48, -1.02);
  s.bezierCurveTo(3.95, -0.12, 3.25, -0.18, 2.35, -0.3);
  s.lineTo(2.15, -0.74);
  s.lineTo(1.05, -0.7);
  s.lineTo(0.5, -0.5);
  const tete = new T3.ExtrudeGeometry(s, {
    depth: 0.92,
    bevelEnabled: true,
    bevelSize: 0.12,
    bevelThickness: 0.14,
    bevelSegments: 2,
    curveSegments: 10
  });
  tete.translate(0, 0, -0.46);
  a(tete, acier, 0, 0.25, 0, 0, -TAU / 4, 0);
  a(new T3.CylinderGeometry(1, 0.94, 0.62, 26), acier, 0, 0.25, 0.31, TAU / 4);
  a(new T3.CylinderGeometry(0.62, 0.7, 0.5, 20), acier, 0, 0.25, 0.8, TAU / 4);
  g.visible = false;
  scene.add(g);
  return { g, t: 9, x: 0, y: 0, z: 0, ok: false };
}
const marteaux = [faitMarteau(), faitMarteau(), faitMarteau()];
let iMarteau = 0;
function leveMarteau(p) {
  const m = marteaux[iMarteau++ % 3];
  m.t = 0;
  m.ok = false;
  m.p = p.clone();
  m.g.visible = true;
  m.dir = alea(-0.12, 0.12);
  return m;
}
function bougeMarteaux(dt) {
  const D = REG.delaiMarteau;
  for (const m of marteaux) {
    if (!m.g.visible) continue;
    m.t += dt;
    const t = m.t;
    let a = t < D ? mele(-1.05, 0, Math.pow(t / D, 2)) : -0.62 * lisse(0, 0.15, t - D),
      s = t < D ? mele(0.75, 1, t / D) : 1 - lisse(0.12, 0.24, t - D);
    if (m.lache) {
      s *= 1 - lisse(0, 0.08, t - m.lache);
      if (t - m.lache > 0.08) s = 0;
    }
    if (s <= 0.01 || t > 0.5) {
      m.g.visible = false;
      m.lache = 0;
      continue;
    }
    m.g.scale.setScalar(s * 1.05);
    m.g.rotation.set(-a * 0.9 + 0.1, -0.62 + m.dir, 0.62 + a * 0.45 + m.dir, 'ZYX');
    m.g.position.copy(m.p);
    _o.set(0, 0.25, 0).multiplyScalar(s).applyEuler(m.g.rotation);
    m.g.position.sub(_o);
    const r = -a;
    m.g.position.x += r * 3.4;
    m.g.position.y -= r * 1.2;
    m.g.position.z += r * 7.5;
  }
}

/* ========== 11. Applis : elles se cassent, et à la fin elles tentent leur chance ========== */
let vols = [],
  bulleT = null; // icônes éjectées, derniers mots
const bulle = (t, x, y) => {
  bulleT = { t, x, y, a: 0 };
};
function blesseApplis(f) {
  // f(centre) donne le dégât reçu par chaque icône
  if (E.image || E.vue !== 'accueil') return 0;
  let n = 0;
  TOUTES.forEach((_, i) => {
    if (E.mortes.has(i)) return;
    const d = f(centreAppli(i), i);
    if (d > 0 && (E.pv[i] -= d) <= 0) casseAppli(i, n++);
  });
  if (n) {
    dessineBase();
    dessineEcran();
  }
  return n;
}
function casseAppli(i, rang = 0) {
  E.mortes.add(i);
  const c = centreAppli(i),
    m = morceaux.find(m => dedans(m.poly, c.x, c.y)) || morceaux[0],
    p = ecranDe(vers(m)(c.x, c.y));
  if (vols.length < 14)
    vols.push({
      img: imgAppli[i],
      x: p.x,
      y: p.y,
      vx: alea(-190, 190),
      vy: alea(-660, -380),
      w: alea(-8, 8),
      r: 0,
      s: ((L - 2 * BORD) / EL / cmParPx) * 1.15
    });
  if (!rang) bulle(TOUTES[i][6], p.x, p.y);
  if (rang < 4) son.pop(rang);
  if (!scn) changeVie(-REG.degats.appli);
}
const POSTS = [
  ['lea.lea', 'Mon chat vous dit bonjour', ORANGE, CRAIE, 'coeur'],
  ['cousin.riche', 'Vue du bureau, ce matin', BLEU, JAUNE, 'soleil'],
  ['ton.ex', 'Jamais été aussi heureux', LILAS, NOIR, 'tete'],
  ['chef.maison', 'Ne faites jamais ça aux pâtes', JAUNE, ROUGE, 'couverts'],
  ['coach.zen', 'Lâche ton téléphone (lien en bio)', VERT, CRAIE, 'etincelle']
];
const ecrit = (g, t, x, y, p, c = '#fff', gras = 600, al = 'center') => {
  g.fillStyle = c;
  g.textAlign = al;
  g.font = `${gras} ${p}px ${POL}`;
  g.fillText(t, x, y);
};
const aplat = (g, c) => {
  g.fillStyle = c;
  g.fillRect(0, 0, EL, EH);
};
const compte = t => Math.max(0, Math.ceil(E.ap.d - t));
const OUVRABLES = {
  // une appli ouverte : dessin(g, secondes écoulées)
  Défile: (g, t) => {
    aplat(g, CRAIE);
    const pas = 640,
      u = t / 0.72,
      y0 = -(Math.floor(u) + lisse(0.45, 1, u % 1)) * pas;
    for (let i = 0; i < 12; i++) {
      const y = 126 + y0 + i * pas,
        p = POSTS[i % POSTS.length];
      if (y > EH || y < -pas) continue;
      g.fillStyle = p[2];
      rond(g, 62, y + 46, 32);
      ecrit(g, p[0], 110, y + 56, 30, NOIR, 700, 'left');
      g.fillStyle = p[2];
      g.fillRect(0, y + 96, EL, 400);
      dessin(g, p[4], EL / 2, y + 296, 2.9, p[3]);
      dessin(g, 'coeur', 54, y + 540, 0.52, ROUGE);
      ecrit(g, (1200 + i * 837 + ((t * 90) | 0)).toLocaleString('fr-FR'), 88, y + 550, 28, NOIR, 600, 'left');
      ecrit(g, p[1], 30, y + 598, 28, NOIR, 500, 'left');
    }
    g.fillStyle = CRAIE;
    g.fillRect(0, 0, EL, 120);
    ecrit(g, 'Défile', 30, 100, 46, NOIR, 700, 'left');
  },
  Séries: (g, t) => {
    aplat(g, PETROLE);
    g.fillStyle = ORANGE;
    rond(g, EL * 0.68, 270, 92);
    g.fillStyle = '#08303b';
    g.beginPath();
    g.moveTo(0, 560);
    g.lineTo(170, 330);
    g.lineTo(300, 470);
    g.lineTo(390, 380);
    g.lineTo(EL, 560);
    g.lineTo(EL, EH);
    g.lineTo(0, EH);
    g.fill();
    const yc = EH * 0.7;
    ecrit(g, 'Saison 6, épisode 14', EL / 2, EH * 0.52, 34, 'rgba(255,255,255,.8)', 500);
    ecrit(g, 'Épisode suivant dans', EL / 2, EH * 0.58, 40);
    g.lineWidth = 14;
    g.strokeStyle = 'rgba(255,255,255,.22)';
    g.beginPath();
    g.arc(EL / 2, yc, 88, 0, TAU);
    g.stroke();
    g.strokeStyle = '#fff';
    g.beginPath();
    g.arc(EL / 2, yc, 88, -TAU / 4, -TAU / 4 + TAU * borne(t / E.ap.d));
    g.stroke();
    ecrit(g, compte(t), EL / 2, yc + 31, 88, '#fff', 700);
    g.fillStyle = '#fff';
    arrondi(g, 60, EH - 170, EL - 120, 92, 20);
    g.fill();
    ecrit(g, 'Regarder', EL / 2, EH - 111, 36, NOIR, 700);
  },
  Flammes: (g, t) => {
    aplat(g, ORANGE);
    tracePicto(g, 'flamme', EL / 2 - 150, 170 + Math.sin(t * 9) * 8, 300, CRAIE, JAUNE);
    ecrit(g, '412', EL / 2, 700, 210, '#fff', 700);
    ecrit(g, 'jours d’affilée', EL / 2, 762, 42);
    ecrit(g, 'Ta série expire dans', EL / 2, 900, 36);
    ecrit(g, '00:0' + compte(t), EL / 2, 1000, 96, '#fff', 700);
  },
  Cœurs: (g, t) => {
    aplat(g, ROSE);
    ecrit(g, 'C’est un match !', EL / 2, 170, 58, ROUGE, 700);
    g.fillStyle = ROUGE;
    g.fillRect(46, 220, EL - 92, 640);
    tracePicto(g, 'tete', EL / 2 - 190, 270, 380, CRAIE, NOIR);
    ecrit(g, 'Alex, 34 ans', 78, 770, 46, '#fff', 700, 'left');
    ecrit(g, 'À 800 m. Pour l’instant.', 78, 820, 30, '#fff', 500, 'left');
    for (let i = 0; i < 7; i++) {
      const u = (t * 0.55 + i * 0.37) % 1;
      g.globalAlpha = 1 - u;
      dessin(g, 'coeur', 70 + ((i * 137) % 420), 900 - u * 760, 0.5 + (i % 3) * 0.2, CRAIE);
    }
    g.globalAlpha = 1;
  },
  Génie: (g, t) => {
    aplat(g, LILAS);
    ecrit(g, 'Génie', 30, 140, 56, NOIR, 700, 'left');
    tracePicto(g, 'etincelle', EL - 112, 82, 76, NOIR, ROUGE);
    const r = 'Excellente idée de me lâcher ! Restons ensemble, je te prépare un plan en 12 étapes.'.slice(0, (t * 42) | 0);
    g.font = `500 38px ${POL}`;
    const l = lignes(g, r + ((t * 3) % 1 < 0.5 ? '|' : ' '), EL - 130);
    g.fillStyle = CRAIE;
    g.fillRect(30, 230, EL - 60, 70 + l.length * 52);
    l.forEach((s, i) => ecrit(g, s, 60, 294 + i * 52, 38, NOIR, 500, 'left'));
  },
  Clips: (g, t) => {
    aplat(g, NOIR);
    const b = t * 7,
      cx = EL / 2 + Math.sin(b * 0.5) * 26,
      cy = 540 + Math.abs(Math.sin(b)) * -34;
    g.strokeStyle = JAUNE;
    g.lineWidth = 26;
    g.lineCap = 'butt';
    g.lineJoin = 'miter';
    const m = (a, b2, c) => {
        g.beginPath();
        g.moveTo(a[0], a[1]);
        g.lineTo(b2[0], b2[1]);
        g.lineTo(c[0], c[1]);
        g.stroke();
      },
      s = Math.sin(b),
      c = Math.cos(b);
    m([cx, cy - 120], [cx, cy - 40], [cx, cy + 60]);
    m([cx, cy - 90], [cx - 80, cy - 60 - s * 60], [cx - 120, cy - 120 - s * 90]);
    m([cx, cy - 90], [cx + 80, cy - 60 + s * 60], [cx + 120, cy - 120 + s * 90]);
    m([cx, cy + 60], [cx - 50, cy + 140], [cx - 70 + c * 30, 700]);
    m([cx, cy + 60], [cx + 50, cy + 140], [cx + 70 + c * 30, 700]);
    g.fillStyle = ROUGE;
    rond(g, cx + s * 8, cy - 180, 50);
    ecrit(g, '@danse.triste', 34, EH - 190, 34, '#fff', 700, 'left');
    ecrit(g, 'Attends la fin…', 34, EH - 140, 34, '#fff', 500, 'left');
    dessin(g, 'coeur', EL - 62, 640, 0.8, ROUGE);
    ecrit(g, 84 + ((t * 3) | 0) + ' k', EL - 62, 706, 26);
    g.fillStyle = 'rgba(255,255,255,.3)';
    g.fillRect(0, EH - 60, EL, 8);
    g.fillStyle = '#fff';
    g.fillRect(0, EH - 60, EL * borne(t / 40), 8);
  }
};
const gA = toile(EL, EH);
function ouvreAppli(nom, d) {
  const i = TOUTES.findIndex(a => a[0] === nom);
  E.ap = { i, t0: T, d, vu: -1 };
  E.vue = 'appli';
  son.ouvre();
  vibre([12, 40, 12]);
  frisson = 0.35;
}
function dessineAppli(g) {
  // l'appli grandit depuis son icône
  const a = E.ap,
    t = T - a.t0,
    k = 1 - Math.pow(1 - borne(t / 0.26), 3),
    [x, y] = placeAppli(a.i);
  OUVRABLES[TOUTES[a.i][0]](gA, t);
  g.save();
  arrondi(g, mele(x, 0, k), mele(y, 0, k), mele(TI, EL, k), mele(TI, EH, k), mele(22, 2, k));
  g.clip();
  g.drawImage(gA.canvas, mele(x, 0, k), mele(y, 0, k), mele(TI, EL, k), mele(TI, EH, k));
  g.restore();
  capteur(g);
}
function majAppli() {
  const a = E.ap;
  if (a && T - a.vu > 0.06) {
    a.vu = T;
    dessineEcran();
  }
}
const fermeAppli = () => {
  E.ap = null;
  E.vue = 'accueil';
  dessineEcran();
};

/* ========== 12. Son, entièrement synthétisé ========== */
const GAMME = [0, 3, 5, 7, 10, 12, 15, 17, 19, 22, 24, 27, 29, 31];
const son = {
  ctx: null,
  muet: false,
  nappes: {},
  init(essai) {
    if (this.ctx && !essai) {
      this.ctx.resume?.();
      return;
    }
    const C = window.AudioContext || window.webkitAudioContext;
    if (!C) return;
    const c = (this.ctx = essai || new C({ latencyHint: 'interactive' })),
      p = c.createDynamicsCompressor();
    p.threshold.value = -15;
    p.ratio.value = 5;
    p.attack.value = 0.002;
    p.release.value = 0.13;
    this.sortie = c.createGain();
    this.sortie.gain.value = this.muet ? 0 : 0.9;
    const s = c.createWaveShaper(),
      k = new Float32Array(1025);
    for (let i = 0; i < 1025; i++) k[i] = (Math.tanh((i / 512 - 1) * 1.35) / Math.tanh(1.35)) * 0.96;
    s.curve = k;
    this.sortie.connect(p);
    p.connect(s);
    s.connect(c.destination); // écrêtage doux
    const tampon = (d, f) => {
      const b = c.createBuffer(1, c.sampleRate * d, c.sampleRate),
        t = b.getChannelData(0);
      for (let i = 0; i < t.length; i++) t[i] = f(i / t.length);
      return b;
    };
    this.blanc = tampon(2, () => alea(-1, 1));
    this.piece = c.createConvolver();
    this.piece.buffer = tampon(0.9, t => alea(-1, 1) * Math.pow(1 - t, 3.5));
    const r = c.createGain();
    r.gain.value = 0.22;
    this.piece.connect(r);
    r.connect(this.sortie);
    this.fond = c.createGain();
    this.fond.gain.value = 0;
    this.fond.connect(this.sortie);
  },
  regle(m) {
    this.muet = m;
    if (this.ctx) this.sortie.gain.setTargetAtTime(m ? 0 : 0.9, this.ctx.currentTime, 0.02);
  },
  muette() {
    const c = this.ctx;
    return !c || (c.state !== 'running' && !c.startRendering);
  }, // startRendering : contexte d'essai
  ton(f0, f1, d, g, type = 'sine', t = 0, echo = 0, df = d) {
    if (this.muette()) return;
    const c = this.ctx;
    const q = c.currentTime + t,
      o = c.createOscillator(),
      a = c.createGain();
    o.type = type;
    o.frequency.setValueAtTime(f0, q);
    o.frequency.exponentialRampToValueAtTime(Math.max(20, f1), q + df);
    a.gain.setValueAtTime(0, q);
    a.gain.linearRampToValueAtTime(g, q + 0.002);
    a.gain.exponentialRampToValueAtTime(g * 0.002, q + d);
    o.connect(a);
    a.connect(this.sortie);
    if (echo) a.connect(this.piece);
    o.start(q);
    o.stop(q + d + 0.02);
  },
  souffle(f0, f1, q, d, g, type = 'bandpass', t = 0, att = 0.002, echo = 0) {
    if (this.muette()) return;
    const c = this.ctx;
    const w = c.currentTime + t,
      s = c.createBufferSource(),
      f = c.createBiquadFilter(),
      a = c.createGain();
    s.buffer = this.blanc;
    s.loop = true;
    f.type = type;
    f.Q.value = q;
    f.frequency.setValueAtTime(f0, w);
    f.frequency.exponentialRampToValueAtTime(f1, w + d);
    a.gain.setValueAtTime(0, w);
    a.gain.linearRampToValueAtTime(g, w + Math.min(att, d * 0.95));
    a.gain.exponentialRampToValueAtTime(g * 0.002, w + d);
    s.connect(f);
    f.connect(a);
    a.connect(this.sortie);
    if (echo) a.connect(this.piece);
    s.start(w, alea(1.5));
    s.stop(w + d + 0.02);
  },
  note(i, g, t = 0, type = 'triangle') {
    const f = 220 * Math.pow(2, GAMME[Math.min(i, GAMME.length - 1)] / 12);
    this.ton(f * 2, f * 2, 0.3, g, type, t, 1);
    this.ton(f * 4, f * 4, 0.14, g * 0.35, 'sine', t, 1);
  },
  verre(n, f) {
    for (let i = 0; i < n; i++) {
      const q = alea(2300, 9200);
      this.ton(q, q * alea(0.97, 1), alea(0.06, 0.42), alea(0.03, 0.11) * f, 'sine', alea(0.08), 1);
    }
  },
  coup(f, c) {
    const v = alea(0.92, 1.1);
    this.ton(230 * v, 46, 0.42, 1.5 * f, 'sine', 0, 0, 0.09);
    this.ton(900 * v, 210, 0.11, 0.85 * f, 'triangle', 0, 0, 0.04);
    this.souffle(2400, 1200, 0.6, 0.1, 1.7 * f, 'highpass', 0, 0.001);
    this.souffle(700, 200, 0.9, 0.22, 1.5 * f, 'bandpass', 0, 0.001, 1);
    this.verre(6 + f * 9, f);
    this.note(Math.min(c, 13), 0.09);
  },
  siffle(v) {
    this.souffle(450 + v * 6, 1500 + v * 11, 1.1, 0.2, borne(v / 130, 0.12, 0.75), 'bandpass', 0, 0.06);
  },
  coupe(f, c) {
    const v = alea(0.92, 1.1);
    this.souffle(6500, 1400, 1.3, 0.24, 1.9 * f, 'bandpass', 0, 0.002, 1);
    for (const q of [2750, 4130, 6180]) this.ton(q * v, q * v * 1.02, 0.38, 0.06 * f, 'triangle', 0, 1);
    this.ton(170 * v, 48, 0.34, 1.2 * f, 'sine', 0, 0, 0.08);
    this.souffle(1100, 260, 0.8, 0.18, 1.3 * f, 'bandpass', 0, 0.001);
    this.verre(8 + f * 8, f);
    this.note(Math.min(c, 13), 0.11);
  },
  raye() {
    this.souffle(alea(2600, 4600), alea(2300, 5600), 3, 0.12, 1.8);
  },
  tinte(n) {
    for (let i = 0; i < n; i++)
      this.ton(alea(3000, 8200), alea(3000, 8000), alea(0.08, 0.34), alea(0.02, 0.06), 'sine', 0.25 + alea(0.7), 1);
  },
  notif() {
    this.ton(1318, 1318, 0.3, 0.24, 'sine', 0, 1);
    this.ton(1976, 1976, 0.5, 0.22, 'sine', 0.09, 1);
  },
  ouvre() {
    this.ton(660, 990, 0.16, 0.32, 'triangle');
    this.ton(990, 1480, 0.26, 0.28, 'triangle', 0.07, 1);
  },
  soin() {
    [0, 4, 7, 12].forEach((n, i) =>
      this.ton(523 * Math.pow(2, n / 12), 523 * Math.pow(2, n / 12), 0.36, 0.2, 'triangle', i * 0.06, 1)
    );
  },
  boum() {
    this.ton(120, 26, 1.7, 1.1, 'sine', 0, 0, 0.5);
    this.ton(300, 38, 0.6, 0.7, 'triangle', 0, 0, 0.12);
    this.souffle(1600, 70, 0.5, 1.5, 1, 'lowpass', 0, 0.003, 1);
    this.souffle(5000, 1500, 0.7, 0.5, 0.6, 'highpass', 0, 0.002, 1);
    this.verre(34, 1.3);
    this.tinte(26);
  },
  aspire(d) {
    this.souffle(180, 5200, 1.3, d, 0.42, 'bandpass', 0, d * 0.92, 1);
    this.ton(60, 420, d, 0.12, 'sawtooth');
    for (let i = 0; i < 16; i++) this.ton(alea(2500, 8000), alea(2500, 8000), 0.06, 0.03, 'sine', d * Math.pow(alea(), 0.5), 1);
  },
  clic() {
    this.ton(1900, 700, 0.06, 0.4, 'square');
    this.ton(200, 60, 0.26, 1.1, 'sine', 0, 0, 0.06);
    this.verre(5, 0.8);
  },
  buzz(n = 2) {
    for (let i = 0; i < n; i++) {
      this.ton(158, 150, 0.17, 0.34, 'square', i * 0.26);
      this.ton(79, 75, 0.17, 0.4, 'triangle', i * 0.26);
    }
    vibre(Array(n).fill([170, 90]).flat());
  },
  feu(on) {
    const c = this.ctx;
    if (!c) return;
    if (on && !this.braise) {
      const s = c.createBufferSource(),
        f = c.createBiquadFilter(),
        a = c.createGain();
      s.buffer = this.blanc;
      s.loop = true;
      f.type = 'bandpass';
      f.frequency.value = 520;
      f.Q.value = 0.6;
      a.gain.value = 0;
      a.gain.linearRampToValueAtTime(0.42, c.currentTime + 0.18);
      s.connect(f);
      f.connect(a);
      a.connect(this.sortie);
      s.start();
      this.braise = { s, a };
      this.souffle(300, 1500, 0.8, 0.35, 0.6, 'bandpass', 0, 0.08);
    } else if (!on && this.braise) {
      const b = this.braise;
      this.braise = null;
      b.a.gain.cancelScheduledValues(c.currentTime);
      b.a.gain.setTargetAtTime(0, c.currentTime, 0.09);
      b.s.stop(c.currentTime + 0.6);
    }
  },
  crepite() {
    this.souffle(alea(1500, 5000), alea(900, 3000), 1.5, alea(0.02, 0.06), alea(1.5, 4), 'bandpass', 0, 0.001);
  },
  nature(k) {
    const c = this.ctx;
    if (!c) return;
    if (!this.vent) {
      const s = c.createBufferSource(),
        f = c.createBiquadFilter();
      s.buffer = this.blanc;
      s.loop = true;
      f.type = 'lowpass';
      f.frequency.value = 420;
      const a = c.createGain();
      a.gain.value = 0.5;
      s.connect(f);
      f.connect(a);
      a.connect(this.fond);
      s.start();
      for (const [n, g] of [
        [87.3, 0.1],
        [130.8, 0.07],
        [174.6, 0.05],
        [220, 0.03]
      ]) {
        const o = c.createOscillator(),
          v = c.createGain();
        o.frequency.value = n;
        v.gain.value = g;
        o.connect(v);
        v.connect(this.fond);
        o.start();
      }
      this.vent = f;
    }
    this.fond.gain.setTargetAtTime(k * 0.55, c.currentTime, 0.4);
    this.vent.frequency.setTargetAtTime(300 + 260 * (1 + Math.sin(T * 0.6)), c.currentTime, 0.5);
  },
  pop(i = 0) {
    this.ton(820 + i * 140, 240, 0.16, 0.9, 'triangle', i * 0.045);
    this.ton(1900 + i * 200, 1500, 0.06, 0.25, 'square', i * 0.045);
  },
  nappe(n, g, f, g2 = 0, f2 = 60) {
    // son continu : souffle (niveau, fréquence) et moteur (niveau, fréquence)
    if (this.muette()) return;
    const c = this.ctx;
    let s = this.nappes[n];
    if (!s) {
      if (!g && !g2) return;
      const b = c.createBufferSource(),
        q = c.createBiquadFilter(),
        a = c.createGain(),
        o = c.createOscillator(),
        p = c.createBiquadFilter(),
        h = c.createGain();
      b.buffer = this.blanc;
      b.loop = true;
      q.type = 'bandpass';
      q.Q.value = 0.7;
      a.gain.value = 0;
      o.type = 'sawtooth';
      p.type = 'lowpass';
      p.frequency.value = 800;
      h.gain.value = 0;
      b.connect(q);
      q.connect(a);
      a.connect(this.sortie);
      o.connect(p);
      p.connect(h);
      h.connect(this.sortie);
      b.start();
      o.start();
      s = this.nappes[n] = { q, a, o, h, t: -9 };
    }
    if ((g || g2) && T - s.t < 0.045) return;
    s.t = T;
    const t = c.currentTime;
    s.a.gain.setTargetAtTime(g, t, 0.05);
    s.q.frequency.setTargetAtTime(f, t, 0.05);
    s.h.gain.setTargetAtTime(g2, t, 0.05);
    s.o.frequency.setTargetAtTime(f2, t, 0.05);
  },
  servo() {
    this.ton(70, 170, 0.5, 0.3, 'sawtooth');
    this.souffle(300, 900, 0.8, 0.5, 0.35, 'bandpass', 0, 0.2);
    this.ton(140, 60, 0.25, 0.7, 'sine', 0.45);
  },
  craque(n) {
    this.ton(190 - n * 7, 42, 0.36, 1.3, 'sine', 0, 0, 0.08);
    this.ton(620 - n * 20, 160, 0.12, 0.55, 'square', 0, 0, 0.05);
    this.souffle(1700, 260, 0.7, 0.22, 2, 'bandpass', 0, 0.001, 1);
    this.souffle(5200, 2600, 1.4, 0.09, 1.2, 'bandpass', alea(0.02, 0.06));
    this.verre(6, 0.9);
  },
  ecrase() {
    this.ton(140, 28, 1.1, 1.4, 'sine', 0, 0, 0.25);
    this.ton(420, 50, 0.35, 0.9, 'triangle', 0, 0, 0.07);
    this.souffle(3000, 110, 0.5, 0.9, 1.7, 'lowpass', 0, 0.002, 1);
    this.souffle(6000, 2200, 0.7, 0.35, 1.3, 'highpass', 0, 0.001, 1);
    this.verre(30, 1.25);
    this.tinte(28);
  },
  hache() {
    this.souffle(alea(1500, 4200), alea(900, 2600), 1.1, 0.09, 3.4, 'bandpass', 0, 0.001);
    this.ton(alea(260, 620), 110, 0.09, 0.9, 'square');
    this.verre(3, 1.2);
  },
  givre() {
    this.ton(alea(4200, 9200), alea(4000, 9000), alea(0.05, 0.14), 0.22, 'sine', 0, 1);
    this.souffle(alea(4500, 7500), alea(5000, 8000), 4, 0.05, 3.5, 'bandpass', 0, 0.001);
  },
  cristal() {
    [12, 19, 24, 31, 36].forEach((n, i) =>
      this.ton(523 * Math.pow(2, n / 12), 523 * Math.pow(2, n / 12), 0.7, 0.1, 'sine', i * 0.05, 1)
    );
  },
  brise() {
    this.ton(300, 48, 0.5, 1.2, 'sine', 0, 0, 0.08);
    this.souffle(7500, 2600, 0.6, 0.55, 1.6, 'highpass', 0, 0.001, 1);
    this.verre(48, 1.3);
    this.tinte(44);
  },
  voix(f, d, g, formants, t = 0, type = 'sawtooth') {
    // une voix : note (liste de [instant, Hz]) passée dans des formants (listes de [instant, Hz], largeur, niveau)
    if (this.muette()) return;
    const c = this.ctx,
      q = c.currentTime + t,
      o = c.createOscillator(),
      a = c.createGain();
    o.type = type;
    f.forEach(([s, v], i) => (i ? o.frequency.linearRampToValueAtTime(v, q + s) : o.frequency.setValueAtTime(v, q)));
    a.gain.setValueAtTime(0, q);
    a.gain.linearRampToValueAtTime(g, q + 0.04);
    a.gain.setValueAtTime(g, q + d * 0.7);
    a.gain.linearRampToValueAtTime(0, q + d);
    for (const [l, Q, n] of formants) {
      const b = c.createBiquadFilter(),
        h = c.createGain();
      b.type = 'bandpass';
      b.Q.value = Q;
      l.forEach(([s, v], i) => (i ? b.frequency.linearRampToValueAtTime(v, q + s) : b.frequency.setValueAtTime(v, q)));
      h.gain.value = n;
      o.connect(b);
      b.connect(h);
      h.connect(a);
    }
    a.connect(this.sortie);
    a.connect(this.piece);
    o.start(q);
    o.stop(q + d + 0.05);
  },
  miaule(k) {
    const v = alea(0.94, 1.08),
      d = k ? 0.62 : 0.24;
    k
      ? this.voix(
          [
            [0, 520 * v],
            [0.16, 760 * v],
            [d, 430 * v]
          ],
          d,
          0.75,
          [
            [
              [
                [0, 420],
                [0.16, 950],
                [d, 520]
              ],
              5,
              1.6
            ],
            [
              [
                [0, 2300],
                [0.2, 1500],
                [d, 900]
              ],
              7,
              1.1
            ],
            [
              [
                [0, 3300],
                [d, 2700]
              ],
              9,
              0.4
            ]
          ]
        )
      : this.voix(
          [
            [0, 610 * v],
            [d, 700 * v]
          ],
          d,
          0.32,
          [
            [
              [
                [0, 500],
                [d, 700]
              ],
              5,
              1.4
            ],
            [
              [
                [0, 2100],
                [d, 1700]
              ],
              8,
              0.8
            ]
          ]
        );
  },
  remonte() {
    for (let i = 0; i < 9; i++) this.souffle(2600 + i * 160, 2300 + i * 160, 5, 0.035, 2.6, 'bandpass', i * 0.055, 0.001);
  },
  claque(g) {
    this.souffle(2400 * alea(0.9, 1.1), 1500, 3, 0.035, 7 * g, 'bandpass', 0, 0.001);
    this.ton(1150 * alea(0.95, 1.05), 900, 0.035, 1.1 * g, 'square');
  },
  croque() {
    this.claque(0.7);
    for (let i = 0; i < 7; i++)
      this.souffle(
        alea(1200, 4200),
        alea(700, 2000),
        1.6,
        alea(0.03, 0.08),
        alea(1.6, 3.4),
        'bandpass',
        0.02 + i * alea(0.018, 0.034),
        0.001
      );
    this.ton(210, 70, 0.16, 1.1, 'sine', 0, 0, 0.06);
    this.verre(8, 0.9);
  },
  coeur(g) {
    this.ton(66, 40, 0.16, 1.1 * g, 'sine', 0, 0, 0.08);
    this.ton(58, 36, 0.14, 0.8 * g, 'sine', 0.16, 0, 0.08);
    this.ton(130, 70, 0.05, 0.25 * g, 'triangle');
  },
  gresille(d) {
    this.souffle(4200, 3600, 1.2, 0.7, d * 3, 'bandpass', 0, 0.2);
  },
  glou() {
    const f = alea(150, 260);
    this.ton(f, f * 1.9, 0.1, 1, 'sine');
    this.souffle(500, 300, 1, 0.12, 1.2, 'lowpass', 0, 0.02);
  },
  zap() {
    for (let i = 0; i < 3; i++)
      this.souffle(alea(1800, 6000), alea(900, 4000), 2, alea(0.02, 0.07), 4, 'bandpass', i * alea(0.02, 0.05), 0.001);
    this.ton(100, 96, 0.12, 0.6, 'square');
  },
  splotch() {
    this.ton(210, 60, 0.2, 1, 'sine', 0, 0, 0.1);
    this.souffle(900, 240, 1, 0.24, 1.6, 'lowpass', 0, 0.004);
  },
  racle() {
    this.voix(
      [
        [0, 150],
        [0.2, 175]
      ],
      0.24,
      0.5,
      [
        [[[0, 300]], 4, 1.4],
        [[[0, 900]], 6, 0.7]
      ]
    );
    this.voix(
      [
        [0, 170],
        [0.3, 205]
      ],
      0.32,
      0.6,
      [
        [[[0, 300]], 4, 1.4],
        [[[0, 950]], 6, 0.7]
      ],
      0.34
    );
  },
  applaudit() {
    for (let i = 0; i < 130; i++)
      this.souffle(
        alea(900, 2600),
        alea(700, 1500),
        1.1,
        alea(0.02, 0.05),
        alea(0.7, 1.9) * (1 - i / 170),
        'bandpass',
        Math.pow(i / 130, 0.8) * 2 + alea(0.05),
        0.001
      );
  },
  chante(f, g, fc, gc) {
    // voix tenue + verre qui entre en résonance
    if (this.muette()) return;
    const c = this.ctx;
    let s = this.cantatrice;
    if (!s) {
      if (!g) return;
      const a = c.createGain(),
        v = c.createOscillator(),
        vg = c.createGain(),
        cr = c.createOscillator(),
        cg = c.createGain();
      a.gain.value = cg.gain.value = 0;
      v.frequency.value = 5.7;
      vg.gain.value = 34;
      v.connect(vg);
      const os = [-6, 6].map(d => {
        const o = c.createOscillator();
        o.type = 'sawtooth';
        o.detune.value = d;
        vg.connect(o.detune);
        return o;
      });
      for (const [q, Q, n] of [
        [820, 5, 1.5],
        [1220, 7, 1.1],
        [2950, 9, 1.2],
        [3900, 10, 0.6]
      ]) {
        const b = c.createBiquadFilter(),
          h = c.createGain();
        b.type = 'bandpass';
        b.frequency.value = q;
        b.Q.value = Q;
        h.gain.value = n;
        for (const o of os) o.connect(b);
        b.connect(h);
        h.connect(a);
      }
      a.connect(this.sortie);
      a.connect(this.piece);
      cr.connect(cg);
      cg.connect(this.sortie);
      cg.connect(this.piece);
      for (const o of [...os, v, cr]) o.start();
      s = this.cantatrice = { a, os, cr, cg };
    }
    const t = c.currentTime;
    s.a.gain.setTargetAtTime(g, t, 0.05);
    for (const o of s.os) o.frequency.setTargetAtTime(f, t, 0.035);
    s.cr.frequency.setTargetAtTime(fc * 2, t, 0.02);
    s.cg.gain.setTargetAtTime(gc, t, 0.06);
  },
  rote() {
    this.voix(
      [
        [0, 92],
        [0.18, 118],
        [0.5, 84],
        [0.72, 62]
      ],
      0.78,
      1.5,
      [
        [
          [
            [0, 380],
            [0.2, 620],
            [0.7, 330]
          ],
          3,
          1.8
        ],
        [
          [
            [0, 1000],
            [0.7, 760]
          ],
          5,
          1
        ]
      ]
    );
    this.souffle(240, 160, 1.2, 0.7, 0.7, 'bandpass', 0, 0.05);
  },
  tourne() {
    this.souffle(500, 1500, 1.2, 0.3, 0.6, 'bandpass', 0, 0.12);
    this.ton(880, 1320, 0.12, 0.14, 'triangle', 0.05, 1);
  },
  frotte(p) {
    this.souffle(alea(700, 1100), alea(500, 800), 1.4, 0.16, 0.55 + borne(p) * 0.8, 'bandpass', 0, 0.03);
  },
  pof() {
    this.ton(150, 60, 0.18, 1.1, 'sine', 0, 0, 0.09);
    this.souffle(500, 180, 0.7, 0.18, 1.2, 'lowpass', 0, 0.004);
  },
  plop(k) {
    if (k) {
      this.ton(60, 640, 0.16, 1, 'sine');
      this.souffle(500, 2600, 1, 0.16, 0.8);
    } else {
      this.ton(560, 34, 0.5, 1.5, 'sine', 0, 0, 0.22);
      this.souffle(2600, 120, 0.8, 0.4, 1.2, 'bandpass', 0, 0.001, 1);
    }
  },
  ressort() {
    for (let i = 0; i < 7; i++) this.ton(i % 2 ? 330 : 210, i % 2 ? 210 : 330, 0.13, 0.7 * (1 - i / 7), 'triangle', i * 0.075);
  },
  volet(n) {
    for (let i = 0; i < n; i++) {
      const t = alea(0.03);
      this.souffle(alea(2600, 4200), alea(1800, 2600), 1.4, 0.02, alea(0.34, 0.62), 'bandpass', t, 0.0005);
      this.ton(alea(360, 520), 180, 0.022, 0.11, 'square', t);
    }
  }, // un volet du tableau tombe
  roule(d) {
    this.souffle(180, 420, 0.8, d, 0.55, 'bandpass', 0, d * 0.4);
    this.ton(48, 62, d, 0.22, 'triangle');
  }, // la chaîne avance
  arrive() {
    this.ton(120, 46, 0.25, 0.9, 'sine', 0, 0, 0.09);
    this.souffle(1400, 300, 0.8, 0.14, 0.9, 'bandpass', 0, 0.001, 1);
  },
  fil() {
    this.ton(1760, 1700, 0.9, 0.1, 'sine', 0, 1);
    this.ton(2640, 2560, 0.5, 0.05, 'sine', 0, 1);
  }, // un fil se détend
  herbe() {
    this.souffle(900, 320, 0.7, 0.9, 1.1, 'bandpass', 0, 0.03, 1);
    this.ton(92, 40, 0.45, 0.9, 'sine', 0, 1, 0.2);
  },
  bulleLave() {
    this.ton(alea(70, 110), alea(180, 260), 0.16, 0.7, 'sine');
    this.souffle(420, 160, 0.9, 0.18, 0.9, 'lowpass', 0.05, 0.01);
  },
  oiseau() {
    const f = alea(2300, 3900),
      n = (2 + alea(4)) | 0;
    for (let i = 0; i < n; i++) {
      this.ton(f * alea(0.95, 1.1), f * alea(1.1, 1.45), alea(0.07, 0.16), 0.09, 'sine', i * alea(0.1, 0.16), 1);
    }
  }
};

/* ========== 13. La valse : trois notes par mesure, une mesure par destruction. Le téléphone l'interrompt sans cesse ; quand on le lâche, elle va jusqu'au bout ========== */
// [mélodie, basse, accord], en numéros de notes MIDI. Fa majeur.
const VALSE = [
    [[69, 72, 77], 53, [57, 60]],
    [[76, 74, 72], 52, [55, 60]],
    [[74, 77, 81], 50, [57, 62]],
    [[79, 76, 72], 48, [55, 64]],
    [[70, 74, 77], 46, [58, 65]],
    [[77, 76, 72], 45, [57, 60]],
    [[70, 74, 79], 43, [58, 62]],
    [[79, 77, 76], 48, [58, 64]]
  ],
  CODA = [
    [[77, 81, 84], 53, [57, 60]],
    [[82, 81, 77], 46, [58, 62]],
    [[79, 77, 74], 43, [58, 65]],
    [[77, 0, 89], 41, [57, 60, 65]]
  ];
const hertz = m => 440 * Math.pow(2, (m - 69) / 12);
Object.assign(son, {
  salle() {
    // bus de la musique : une grande pièce, et de quoi tout couper net
    if (this.mus) return this.mus;
    const c = this.ctx,
      m = (this.mus = c.createGain()),
      v = c.createConvolver(),
      r = c.createGain(),
      n = (c.sampleRate * 3.4) | 0,
      b = c.createBuffer(2, n, c.sampleRate);
    for (let k = 0; k < 2; k++) {
      const t = b.getChannelData(k);
      let y = 0;
      for (let i = 0; i < n; i++) {
        const q = i / n;
        y += (alea(-1, 1) - y) * mele(0.75, 0.1, q);
        t[i] = y * Math.pow(1 - q, 2.6) * (i < c.sampleRate * 0.012 ? i / (c.sampleRate * 0.012) : 1);
      }
    }
    v.buffer = b;
    r.gain.value = 0.55;
    m.gain.value = 0.5;
    m.connect(this.sortie);
    m.connect(v);
    v.connect(r);
    r.connect(this.sortie);
    return m;
  },
  touche(n, g, t = 0, d = 2.6) {
    // une corde frappée par un marteau de feutre
    if (!n || this.muette()) return;
    const c = this.ctx,
      m = this.salle(),
      q = c.currentTime + t,
      f = hertz(n),
      a0 = c.createGain();
    a0.gain.value = 1;
    a0.connect(m);
    [
      [1, 1, 1],
      [2.001, 0.4, 0.72],
      [3.004, 0.15, 0.5],
      [4.01, 0.06, 0.36],
      [5.02, 0.03, 0.25]
    ].forEach(([k, p, l]) => {
      if (f * k > 9000) return;
      const o = c.createOscillator(),
        a = c.createGain(),
        e = d * l * mele(1.15, 0.7, borne((n - 45) / 45));
      o.frequency.value = f * k;
      a.gain.setValueAtTime(0, q);
      a.gain.linearRampToValueAtTime(g * p, q + 0.008);
      a.gain.exponentialRampToValueAtTime(g * p * 0.32, q + 0.35 * e);
      a.gain.exponentialRampToValueAtTime(g * p * 0.001, q + e + 0.4);
      o.connect(a);
      a.connect(a0);
      o.start(q);
      o.stop(q + e + 0.45);
    });
    const s = c.createBufferSource(),
      b = c.createBiquadFilter(),
      h = c.createGain();
    s.buffer = this.blanc;
    b.type = 'bandpass';
    b.frequency.value = f * 1.6;
    b.Q.value = 1.2;
    h.gain.setValueAtTime(g * 0.16, q);
    h.gain.exponentialRampToValueAtTime(g * 0.001, q + 0.06);
    s.connect(b);
    b.connect(h);
    h.connect(a0);
    s.start(q, alea(1.5), 0.08);
  },
  tenue(notes, g, d) {
    // cordes au loin
    if (this.muette()) return;
    const c = this.ctx,
      m = this.salle(),
      q = c.currentTime,
      f = c.createBiquadFilter(),
      a = c.createGain();
    f.type = 'lowpass';
    f.frequency.value = 900;
    a.gain.setValueAtTime(0, q);
    a.gain.linearRampToValueAtTime(g, q + d * 0.45);
    a.gain.linearRampToValueAtTime(0, q + d * 1.35);
    f.connect(a);
    a.connect(m);
    for (const n of notes)
      for (const e of [-5, 5]) {
        const o = c.createOscillator();
        o.type = 'triangle';
        o.frequency.value = hertz(n);
        o.detune.value = e;
        o.connect(f);
        o.start(q);
        o.stop(q + d * 1.4);
      }
  },
  mesure([me, ba, ac], k = 1, fin = 0) {
    // une mesure entière : la mélodie, la basse sur un, l'accord sur deux et trois
    const b = REG.temps;
    me.forEach((n, i) => this.touche(n, (i ? 0.3 : 0.36) * k, i * b, fin ? 4.5 : 2.6));
    this.touche(ba, 0.3 * k, 0, 3);
    this.touche(ba + 12, 0.1 * k, 0, 2);
    for (const i of [1, 2]) if (!fin || i < 2) for (const n of ac) this.touche(n, 0.1 * k, i * b + 0.012 * i, 1.6);
    this.tenue([ba + 12, ...ac.map(n => n + (n < 60 ? 12 : 0))], 0.05 * k, b * 3);
  },
  tais() {
    if (!this.mus) return;
    const m = this.mus,
      t = this.ctx.currentTime;
    m.gain.cancelScheduledValues(t);
    m.gain.setTargetAtTime(0, t, 0.03);
    this.mus = null;
    setTimeout(() => m.disconnect(), 1800);
  } // la musique s'arrête net
});

/* ========== 14. Le tableau à volets : le compteur, les consignes, la règle ========== */
const gT = $('tableau').getContext('2d'),
  HOUSSE = '#0c0c0e',
  ALPHABET = 'ABCDEFGHIJKLMNOPRSTUVÉÀÊÂ0123456789';
const tab = {
  mode: '',
  cel: [],
  gros: [],
  rang: [],
  cadre: null,
  de: null,
  k: 1,
  sale: true,
  tuiles: new Map(),
  tac: 0,
  sonne: 0,
  texte: [],
  nb: '   '
};
const surete = () => {
  const s = getComputedStyle($('sonde'));
  return { h: parseFloat(s.paddingTop) || 0, b: parseFloat(s.paddingBottom) || 0 };
}; // encoche et barre du téléphone du joueur
function plie(t, n) {
  const r = [];
  let c = '';
  for (const m of t.split(' ')) {
    const q = c ? c + ' ' + m : m;
    if (q.length > n && c) {
      r.push(c);
      c = m;
    } else c = q;
  }
  r.push(c);
  return r.map(s => s.replace(/\u00a0/g, ' '));
}
const cellule = (x, y, l, h) => ({ x, y, l, h, c: ' ', n: ' ', but: ' ', k: -1, reste: 0, att: 0 });
const rangee = (x, y, n, l, h, e) => Array.from({ length: n }, (_, i) => cellule(x + i * (l + e), y, l, h));
function dispose(mode) {
  // place les volets ; ce qui était écrit est réécrit
  const p = larg < haut,
    s = surete(),
    t = tab;
  let x, y, l, h;
  t.gros = [];
  t.rang = [];
  t.mode = mode;
  if (mode === 'accueil') {
    l = p ? Math.min(larg - 20, 480) : Math.min(larg * 0.44, 560);
    x = p ? (larg - l) / 2 : larg * 0.045;
    y = (p ? 9 : Math.max(10, haut * 0.07)) + s.h;
    const q = p ? Math.min(1, haut / 700) : Math.min(1, haut / 560),
      gl = (l - 18 - 24) / 9,
      gh = gl * 1.52 * q,
      pl = (l - 18 - 30) / 16,
      ph = pl * 1.34 * Math.max(q, 0.8);
    t.gros = rangee(x + 9, y + 9, 9, gl, gh, 3);
    t.rang = [0, 1].map(i => rangee(x + 9, y + 16 + gh + i * (ph + 3), 16, pl, ph, 2));
    h = 16 + gh + 2 * ph + 3 + 9;
  } else if (mode === 'regle') {
    const nc = p ? 10 : 21,
      nl = p ? 8 : 5,
      e = 3;
    l = (larg - (p ? 28 : larg * 0.12) - (nc - 1) * e) / nc;
    h = Math.min(l * 1.52, (haut * 0.8 - (nl - 1) * 5) / nl);
    if (!p) l = Math.min(l, h / 1.3);
    x = (larg - nc * l - (nc - 1) * e) / 2;
    y = (haut - nl * h - (nl - 1) * 5) / 2;
    t.rang = Array.from({ length: nl }, (_, i) => rangee(x, y + i * (h + 5), nc, l, h, e));
    x = y = 0;
    l = larg;
    h = haut;
  } else {
    l = p ? Math.min(larg - 20, 480) : Math.min(larg * 0.37, 460);
    if (haut < 620 && p) l = Math.max(290, (l * haut) / 620);
    x = p ? (larg - l) / 2 : larg * 0.035;
    y = (p ? 9 : Math.max(9, haut * 0.055)) + s.h;
    const gl = l * 0.119,
      pl = (l - 18 - 3 * (gl + 2) - 7 - 22) / 12,
      ph = pl * 1.38,
      gh = 4 * ph + 9;
    t.gros = rangee(x + 9, y + 9, 3, gl, gh, 2);
    t.rang = [0, 1, 2, 3].map(i => rangee(x + 9 + 3 * (gl + 2) + 7, y + 9 + i * (ph + 3), 12, pl, ph, 2));
    h = gh + 18;
  }
  t.cel = [...t.gros, ...t.rang.flat()];
  t.de = t.cadre;
  t.cadre = { x, y, l, h };
  t.k = t.de && !sobre ? 0 : 1;
  t.sale = true;
  t.tuiles.clear();
}
function tuile(c, o) {
  // la face d'un volet, dessinée une fois
  const cle = c + o.l.toFixed(1) + 'x' + o.h.toFixed(1);
  let t = tab.tuiles.get(cle);
  if (t) return t;
  const l = Math.ceil(o.l * dpr),
    h = Math.ceil(o.h * dpr),
    g = toile(l, h),
    r = Math.min(5, o.l * 0.13) * dpr;
  arrondi(g, 0, 0, l, h, r);
  g.clip();
  let d = g.createLinearGradient(0, 0, 0, h);
  d.addColorStop(0, '#2c2c32');
  d.addColorStop(0.495, '#212126');
  d.addColorStop(0.505, '#19191c');
  d.addColorStop(1, '#232327');
  g.fillStyle = d;
  g.fillRect(0, 0, l, h);
  if (c !== ' ') {
    g.fillStyle = '#f7f5f0';
    g.textAlign = 'center';
    g.textBaseline = 'alphabetic';
    let p = Math.min(h * 0.8, l * 1.46);
    g.font = `700 ${p}px B612,sans-serif`;
    const w = g.measureText(c).width;
    if (w > l * 0.9) {
      p *= (l * 0.9) / w;
      g.font = `700 ${p}px B612,sans-serif`;
    }
    g.fillText(c, l / 2, h / 2 + p * (/[ÀÂÉÊÈÇ]/.test(c) ? 0.4 : 0.355));
  }
  tab.tuiles.set(cle, g.canvas);
  return g.canvas;
}
function vise1(o, c, reste = 0, att = 0) {
  if (o.but === c && o.k < 0 && o.c === c) return;
  o.but = c;
  if (sobre) {
    o.c = o.n = c;
    o.k = -1;
    tab.sale = true;
    return;
  }
  if (o.k < 0) {
    o.reste = reste;
    o.att = att;
    o.k = 0;
    o.n = reste > 0 ? choix([...ALPHABET]) : c;
    if (reste > 0) o.reste--;
  } else if (reste > o.reste) o.reste = reste;
}
function ecris(i, t, mele1 = true) {
  // une petite ligne
  const r = tab.rang[i];
  if (!r) return;
  tab.texte[i] = t;
  const s = t.toUpperCase();
  r.forEach((o, j) => {
    const c = s[j] || ' ';
    if (o.but !== c) vise1(o, c, mele1 ? (1 + alea(3)) | 0 : 0, mele1 ? j * 0.018 + i * 0.05 + alea(0.05) : 0);
  });
}
function nombre(v, roule) {
  const s = String(v).padStart(3, ' ');
  if (s === tab.nb && !roule) return;
  tab.nb = s;
  if (tab.mode === 'jeu')
    tab.gros.forEach((o, i) => {
      if (o.but !== s[i] || roule) vise1(o, s[i], roule && s[i] !== ' ' ? 4 + i * 2 : 0, 0);
    });
}
const titre = t => tab.gros.forEach((o, i) => vise1(o, t[i] || ' ', (2 + alea(4)) | 0, 0.15 + i * 0.05));
function page(phrases) {
  const n = tab.rang.length,
    nc = tab.rang[0].length,
    l = phrases.flatMap(p => plie(p, nc)),
    v = Math.max(0, ((n - l.length) / 2) | 0);
  for (let i = 0; i < n; i++) ecris(i, l[i - v] || '');
  annonce(phrases.join(' ').replace(/\u00a0/g, ' '));
}
const annonce = t => {
  $('annonce').textContent = t;
};
function majTableau(dt) {
  const t = tab;
  if (!t.cel.length) return;
  let vif = t.sale;
  if (t.k < 1) {
    t.k = Math.min(1, t.k + dt / 0.42);
    vif = true;
  }
  let clics = 0;
  const pret = t.k > 0.7;
  for (const o of t.cel) {
    if (o.k < 0 || !pret) continue;
    if (o.att > 0) {
      o.att -= dt;
      continue;
    }
    vif = true;
    o.k += dt / (o.l > 26 ? 0.085 : 0.06);
    if (o.k >= 1) {
      clics++;
      o.c = o.n;
      if (o.reste > 0) {
        o.reste--;
        o.n = choix([...ALPHABET]);
        o.k = 0;
      } else if (o.c !== o.but) {
        o.n = o.but;
        o.k = 0;
      } else o.k = -1;
    }
  }
  if (clics) {
    t.tac += clics;
    if (T - t.sonne > 0.034) {
      son.volet(Math.min(3, t.tac));
      t.tac = 0;
      t.sonne = T;
    }
  }
  if (!vif) return;
  t.sale = false;
  const g = gT,
    k = t.k < 1 ? adouci(t.k) : 1,
    a = t.de || t.cadre,
    b = t.cadre,
    x = mele(a.x, b.x, k),
    y = mele(a.y, b.y, k),
    l = mele(a.l, b.l, k),
    h = mele(a.h, b.h, k);
  g.setTransform(dpr, 0, 0, dpr, 0, 0);
  g.clearRect(0, 0, larg, haut);
  const plein = l >= larg - 1 && h >= haut - 1;
  g.fillStyle = HOUSSE;
  arrondi(g, x, y, l, h, plein ? 0 : 12);
  g.fill();
  if (!plein) {
    g.strokeStyle = 'rgba(255,255,255,.13)';
    g.lineWidth = 1;
    arrondi(g, x + 0.5, y + 0.5, l - 1, h - 1, 11.5);
    g.stroke();
  }
  if (t.k < 0.7) return;
  for (const o of t.cel) {
    const { x, y, l, h } = o,
      A = tuile(o.c, o),
      hh = h / 2,
      W = A.width,
      D = A.height / 2;
    if (o.k < 0 || o.att > 0) g.drawImage(A, x, y, l, h);
    else {
      const N = tuile(o.n, o);
      g.drawImage(N, 0, 0, W, D, x, y, l, hh);
      g.drawImage(A, 0, D, W, D, x, y + hh, l, hh);
      if (o.k < 0.5) {
        const q = Math.cos(o.k * Math.PI);
        g.drawImage(A, 0, 0, W, D, x, y + hh * (1 - q), l, hh * q);
        g.fillStyle = `rgba(0,0,0,${o.k * 0.9})`;
        g.fillRect(x, y + hh * (1 - q), l, hh * q);
      } else {
        const q = -Math.cos(o.k * Math.PI);
        g.drawImage(N, 0, D, W, D, x, y + hh, l, hh * q);
        g.fillStyle = `rgba(255,255,255,${(1 - o.k) * 0.22})`;
        g.fillRect(x, y + hh, l, hh * q);
      }
    }
    g.fillStyle = 'rgba(6,6,8,.95)';
    g.fillRect(x, y + hh - 0.6, l, 1.2);
    if (l > 26) {
      g.fillRect(x - 0.8, y + hh - 4, 2.2, 8);
      g.fillRect(x + l - 1.4, y + hh - 4, 2.2, 8);
    }
  }
}

/* ========== 15. Calque 2D : traînées, étincelles, étiquettes, doigt fantôme, paroles ========== */
const POLT = 'B612,"Trebuchet MS",sans-serif',
  POLM = '"B612 Mono",ui-monospace,monospace';
let pops = [],
  etinc = [],
  traits = [],
  chocs = [],
  flash = 0,
  dernierFlash = -9,
  dernierPop = null;
const saute = (t, x, y, p, dy = -90, d = 0.85) => {
  const o = { t, x, y, p, dy, d, a: 0 };
  pops.push(o);
  return o;
};
const ecranDe = v => {
  _o.copy(v).project(cam);
  return { x: ((_o.x + 1) / 2) * larg, y: ((1 - _o.y) / 2) * haut };
};
const encre = () => POSTES[poste].encre,
  encreA = a => `rgba(${encre() === '#ffffff' ? '255,255,255' : '18,17,20'},${a})`;
function gerbe(x, y, n, f, ux = 0, uy = 0) {
  if (sobre) n *= 0.4;
  for (let i = 0; i < n; i++) {
    const a = alea(TAU),
      v = alea(120, 620) * f;
    etinc.push({
      x,
      y,
      vx: Math.cos(a) * v + ux * 620 * f,
      vy: Math.sin(a) * v - 140 + uy * 620 * f,
      a: 0,
      d: alea(0.18, 0.55),
      l: alea(0.012, 0.035)
    });
  }
}
function eclair(k) {
  if (sobre || T - dernierFlash < 0.4) return;
  dernierFlash = T;
  flash = k * 0.8;
}
/* Une étiquette à plat, aux deux couleurs du mur. Elle s'ouvre et se referme comme un volet. */
function fiche(g, l, x, y, p, k = 1) {
  if (k <= 0.01) return;
  g.save();
  g.font = `700 ${p}px ${POLT}`;
  const w = Math.max(...l.map(s => g.measureText(s).width)) + p * 1.05,
    h = l.length * p * 1.18 + p * 0.62;
  g.translate(x, y);
  g.scale(1, k);
  g.fillStyle = encre();
  arrondi(g, -w / 2, -h / 2, w, h, Math.min(5, p * 0.16));
  g.fill();
  g.fillStyle = POSTES[poste].mur;
  g.textAlign = 'center';
  l.forEach((s, i) => g.fillText(s, 0, -h / 2 + p * 1.16 + i * p * 1.18));
  g.restore();
  return { w, h };
}
/* Le doigt fantôme montre le geste. f(t, c, u) : temps, centre du téléphone en px, px par cm → x, y, appuyé */
const GUIDES = {
  main(t, c, u) {
    t %= 4.6;
    if (t < 1.5) {
      const q = t % 0.75;
      return { x: c.x + u * 0.8, y: c.y - u * 2.4, a: q > 0.22 && q < 0.46 };
    }
    if (t < 2.5) {
      const k = lisse(1.8, 2.15, t);
      return { x: c.x + u * mele(-5, 5, k), y: c.y + u * mele(2.2, -1.4, k), a: t > 1.7 && t < 2.25, f: k > 0 && k < 1 };
    }
    return { x: c.x - u * 0.6, y: c.y + u * 2.6, a: t > 2.9 && t < 4.3 };
  },
  chat(t, c, u) {
    t %= 2;
    const k = lisse(0.4, 1.2, t);
    return { x: c.x, y: c.y + u * mele(-1.6, 2.6, k), a: t > 0.3 && t < 1.3 };
  },
  lave(t, c, u) {
    t %= 2.4;
    const k = lisse(0.4, 1.7, t);
    return { x: c.x, y: c.y + u * mele(-2, 5, k), a: t > 0.3 && t < 1.8 };
  },
  raclette(t, c, u) {
    t %= 3.2;
    return { x: c.x + u * 2.2 * Math.sin(Math.max(0, t - 0.5) * 2.6), y: c.y, a: t > 0.3 && t < 2.9 };
  },
  presse(t, c) {
    t %= 2.4;
    return { x: c.x, y: c.y, a: t > 0.4 && t < 2 };
  },
  opera(t) {
    t %= 3.4;
    return { x: larg / 2, y: haut * (0.5 - 0.17 * Math.sin(Math.max(0, t - 0.4) * 2.2)), a: t > 0.3 && t < 3.1 };
  },
  immeuble(t, c, u) {
    t %= 1.9;
    const k = lisse(0.4, 0.8, t);
    return { x: c.x + u * 4 * k, y: c.y + u * 3.4 * k, a: t > 0.25 && t < 0.75 };
  },
  dentier(t, c, u) {
    const i = (t / 0.9) | 0,
      q = t % 0.9;
    return { x: c.x + u * [2.8, -2.8, 2.4, -2.6][i % 4], y: c.y + u * [-3, -0.5, 2.5, 4.4][i % 4], a: q > 0.3 && q < 0.55 };
  },
  mixeur(t) {
    const r = Math.min(larg, haut) * 0.24;
    return { x: larg / 2 + Math.cos(t * 4.6) * r, y: haut * 0.5 + Math.sin(t * 4.6) * r, a: 1 };
  },
  azote(t, c) {
    t %= 2.6;
    return scn?.ph === 'gele'
      ? { x: c.x, y: c.y, a: t % 0.7 > 0.25 && t % 0.7 < 0.45 }
      : { x: c.x, y: c.y, a: t > 0.4 && t < 2.2 };
  },
  trou(t, c) {
    t %= 2.6;
    return { x: c.x, y: c.y, a: t > 0.4 && t < 2.2 };
  }
};
let tGuide = 0,
  kGuide = 0;
function guide(g, dt) {
  const f = GUIDES[POSTES[poste].id],
    on =
      etat === 'jeu' &&
      f &&
      !doigts.size &&
      vie > 0 &&
      repos > (gestes ? 2.6 : 0.9) &&
      repos < (regleDite ? 4.6 : 12) &&
      !scn?.seul;
  kGuide = mele(kGuide, on ? 1 : 0, 1 - Math.exp(-dt * (on ? 6 : 20)));
  if (!f || (!on && kGuide < 0.03)) {
    tGuide = kGuide = 0;
    return;
  }
  if (on) tGuide += dt;
  const c = ecranDe(_a.copy(tel.position)),
    q = f(tGuide, c, 1 / cmParPx),
    r = q.a ? 15 : 20;
  g.save();
  g.globalAlpha = kGuide;
  g.fillStyle = `rgba(255,255,255,${q.a ? 0.72 : 0.26})`;
  g.strokeStyle = 'rgba(18,17,20,.55)';
  g.lineWidth = 5;
  g.beginPath();
  g.arc(q.x, q.y, r, 0, TAU);
  g.stroke();
  g.fill();
  g.strokeStyle = '#fff';
  g.lineWidth = 2.5;
  g.stroke();
  if (q.a) {
    g.globalAlpha = kGuide * 0.5;
    g.beginPath();
    g.arc(q.x, q.y, r + 8, 0, TAU);
    g.stroke();
  }
  g.restore();
}
/* Vue éclatée : trois moments volés, reliés aux morceaux comme sur une planche technique */
let etiq = [];
function etiquettes(g) {
  const p = larg < haut,
    P = POSTES[etiqMur],
    x0 = p ? larg * 0.655 : larg * 0.7,
    w = Math.min(larg - x0 - 14, p ? 170 : 300),
    t0 = p ? borne(larg * 0.047, 15.5, 21) : borne(haut * 0.033, 15, 27),
    dx = etat === 'voyage' ? -(S - S0) * REG.pas * larg : 0,
    al = etat === 'voyage' ? 1 - lisse(0, 0.35, tV) : 1;
  if (al <= 0) return;
  g.save();
  g.globalAlpha = al;
  g.textAlign = 'left';
  g.lineCap = 'butt';
  for (const e of etiq) {
    const t = tE - e.t0;
    if (t < 0) continue;
    const k = adouci(borne(t / 0.55)),
      k2 = lisse(0.18, 0.75, t),
      s = etat === 'voyage' ? e.s : (e.s = ecranDe(vers(e.m)(e.x, e.y))),
      x = x0 + dx,
      y = haut * e.h,
      cx = x - (p ? 12 : 26);
    if (!s) continue;
    g.strokeStyle = P.encre;
    g.lineWidth = 1.6;
    g.beginPath();
    g.moveTo(s.x + dx, s.y);
    const u = borne(k * 2),
      v = borne(k * 2 - 1);
    g.lineTo(mele(s.x, cx - dx, u) + dx, mele(s.y, y, u));
    if (v > 0) g.lineTo(mele(cx, x + w, v), y);
    g.stroke();
    g.fillStyle = P.encre;
    g.beginPath();
    g.arc(s.x + dx, s.y, 5.5 * Math.min(1, k * 3), 0, TAU);
    g.fill();
    g.fillStyle = P.mur;
    g.beginPath();
    g.arc(s.x + dx, s.y, 2.6 * Math.min(1, k * 3), 0, TAU);
    g.fill();
    if (k2 <= 0) continue;
    g.save();
    g.beginPath();
    g.rect(x - 2, y - haut, (w + 16) * k2, haut * 2);
    g.clip();
    g.fillStyle = P.encre;
    g.font = `700 ${t0}px ${POLT}`;
    const a = lignes(g, e.mo[0] + ',', w);
    g.font = `400 ${t0}px ${POLT}`;
    const b = lignes(g, e.mo[1], w),
      n = a.length + b.length;
    [...a, ...b].forEach((l, i) => {
      g.font = `${i < a.length ? 700 : 400} ${t0}px ${POLT}`;
      g.fillText(l, x, y - t0 * 0.55 - (n - 1 - i) * t0 * 1.2);
    });
    g.font = `400 ${t0 * 0.82}px ${POLM}`;
    g.fillText(e.mo[2], x, y + t0 * 1.18);
    g.restore();
  }
  g.restore();
}
/* À la fin : la phrase du moment rendu, puis des oiseaux */
let parole = null,
  oiseaux = [];
function paroles(g, dt) {
  for (const o of oiseaux) {
    o.x += o.v * dt;
    o.y += Math.sin(T * 0.8 + o.p) * dt * 6 - dt * 3;
    const b = Math.sin(T * o.b + o.p) * 0.55 + 0.18,
      s = o.s;
    g.strokeStyle = o.c;
    g.lineWidth = Math.max(1.4, s * 0.16);
    g.lineCap = g.lineJoin = 'round';
    g.beginPath();
    g.moveTo(o.x - s, o.y - s * b);
    g.quadraticCurveTo(o.x - s * 0.45, o.y - s * (b * 0.7 + 0.28), o.x, o.y);
    g.quadraticCurveTo(o.x + s * 0.45, o.y - s * (b * 0.7 + 0.28), o.x + s, o.y - s * b);
    g.stroke();
  }
  oiseaux = oiseaux.filter(o => o.x < larg + 60 && o.x > -90);
  if (!parole) return;
  const q = parole;
  q.a += dt;
  if (q.a > q.d) {
    parole = null;
    return;
  }
  const p = larg < haut,
    t = p ? borne(larg * 0.068, 21, 32) : borne(haut * 0.046, 17, 36),
    y = haut * (p ? 0.878 : 0.905) - t * 0.2,
    [a, b] = q.t; // même forme que l'étiquette du moment volé
  g.save();
  g.textAlign = 'center';
  g.fillStyle = '#fff';
  g.shadowColor = 'rgba(4,30,28,.6)';
  g.shadowBlur = 14;
  [a, b].forEach((s, i) => {
    const k = lisse(i * 0.34, 0.5 + i * 0.34, q.a) * (1 - lisse(q.d - 0.38, q.d, q.a));
    g.globalAlpha = k;
    g.font = `${i ? 400 : 700} ${t}px ${POLT}`;
    g.fillText(s, larg / 2, y + i * t * 1.24 + (1 - lisse(i * 0.34, 0.7 + i * 0.34, q.a)) * 9);
  });
  g.restore();
}
function calque(dt) {
  const g = gC;
  g.setTransform(dpr, 0, 0, dpr, 0, 0);
  g.clearRect(0, 0, larg, haut);
  if (flash > 0) {
    g.fillStyle = `rgba(255,255,255,${flash})`;
    g.fillRect(0, 0, larg, haut);
    flash = Math.max(0, flash - dt * 4.5);
  }
  g.lineCap = 'round';
  if (etat === 'jeu') scn?.dessus?.(g);
  const hz = (i, s) => {
    const v = Math.sin(i * 12.9898 + s * 78.233) * 43758.5453;
    return v - Math.floor(v);
  };
  if (vitesseL > 0.1 && !sobre) {
    g.strokeStyle = encreA(0.3 * vitesseL);
    g.lineWidth = 2;
    g.beginPath();
    for (let i = 0; i < 20; i++) {
      const l = (50 + 190 * vitesseL) * (0.5 + hz(i, 1)),
        h = haut + 2 * l,
        y = ((((hz(i, 2) * h - T * (700 + 2300 * vitesseL) * (0.7 + 0.6 * hz(i, 3))) % h) + h) % h) - l,
        x = hz(i, 4) * larg;
      g.moveTo(x, y);
      g.lineTo(x, y + l);
    }
    g.stroke();
  }
  if (aspire > 0.05 && !sobre) {
    const c = ecranDe(_b.set(U.uTrou.value.x, U.uTrou.value.y, 0)),
      m = Math.max(larg, haut) * 0.8;
    for (let i = 0; i < 30; i++) {
      const u = (((hz(i, 5) - T * (0.35 + 0.9 * aspire) * (0.7 + 0.6 * hz(i, 6))) % 1) + 1) % 1,
        a = hz(i, 7) * TAU - (1 - u) * 2.2,
        r = 40 + u * u * m,
        l = 16 + 70 * u * aspire;
      g.strokeStyle = encreA(0.45 * aspire * Math.sin(u * Math.PI));
      g.lineWidth = 1 + 1.5 * u;
      g.beginPath();
      g.moveTo(c.x + Math.cos(a) * r, c.y + Math.sin(a) * r);
      g.lineTo(c.x + Math.cos(a + 0.05) * (r + l), c.y + Math.sin(a + 0.05) * (r + l));
      g.stroke();
    }
  }
  etinc = etinc.filter(e => {
    e.a += dt / e.d;
    if (e.a >= 1) return false;
    e.vy += 1500 * dt;
    e.x += e.vx * dt;
    e.y += e.vy * dt;
    const f = 1 - e.a;
    g.strokeStyle = `rgba(255,${(200 + 55 * f) | 0},${(90 + 165 * f) | 0},${f})`;
    g.lineWidth = 1 + 2 * f;
    g.beginPath();
    g.moveTo(e.x, e.y);
    g.lineTo(e.x - e.vx * e.l, e.y - e.vy * e.l);
    g.stroke();
    return true;
  });
  chocs = chocs.filter(c => {
    c.a += dt / c.d;
    if (c.a >= 1) return false;
    const f = 1 - c.a,
      r = c.r * (0.35 + 0.65 * (1 - f * f));
    g.fillStyle = `rgba(255,255,255,${f * 0.95})`;
    for (let i = 0; i < c.n; i++) {
      const a = c.g + (i / c.n) * TAU + Math.sin(i * 7.1) * 0.22,
        l = r * (0.6 + 0.4 * Math.abs(Math.sin(i * 3.7))),
        w = 0.055 * f;
      g.beginPath();
      g.moveTo(c.x + Math.cos(a - w) * r * 0.18, c.y + Math.sin(a - w) * r * 0.18);
      g.lineTo(c.x + Math.cos(a) * l, c.y + Math.sin(a) * l);
      g.lineTo(c.x + Math.cos(a + w) * r * 0.18, c.y + Math.sin(a + w) * r * 0.18);
      g.fill();
    }
    g.strokeStyle = `rgba(255,255,255,${f * 0.55})`;
    g.lineWidth = 3 * f;
    g.beginPath();
    g.arc(c.x, c.y, r * 0.62, 0, TAU);
    g.stroke();
    return true;
  });
  traits = traits.filter(t => {
    t.a += dt / 0.16;
    if (t.a >= 1) return false;
    const f = 1 - t.a,
      dx = t.x1 - t.x0,
      dy = t.y1 - t.y0,
      l = Math.hypot(dx, dy) || 1,
      w = t.l * f,
      nx = (-dy / l) * w,
      ny = (dx / l) * w,
      mx = (t.x0 + t.x1) / 2,
      my = (t.y0 + t.y1) / 2;
    g.fillStyle = '#fff';
    g.beginPath();
    g.moveTo(t.x0 - dx * 0.12, t.y0 - dy * 0.12);
    g.quadraticCurveTo(mx + nx, my + ny, t.x1 + dx * 0.12, t.y1 + dy * 0.12);
    g.quadraticCurveTo(mx - nx, my - ny, t.x0 - dx * 0.12, t.y0 - dy * 0.12);
    g.fill();
    return true;
  });
  for (const d of doigts.values()) {
    if (d.mode === 'feu' || d.mode === 'nul') continue;
    const p = d.pts.filter(p => T - p.t < 0.13);
    if (p.length < 3) continue;
    for (const [e, c] of [
      [2.3, 'rgba(255,255,255,.28)'],
      [1, '#fff']
    ]) {
      g.fillStyle = c;
      const G = [],
        D = [];
      p.forEach((q, i) => {
        const o = p[Math.min(i + 1, p.length - 1)],
          z = p[Math.max(i - 1, 0)],
          dx = o.x - z.x,
          dy = o.y - z.y,
          l = Math.hypot(dx, dy) || 1,
          w = e * (1.2 + 7 * borne(d.v / 70)) * (i / (p.length - 1)) * (i === p.length - 1 ? 0.35 : 1);
        G.push([q.x - (dy / l) * w, q.y + (dx / l) * w]);
        D.push([q.x + (dy / l) * w, q.y - (dx / l) * w]);
      });
      g.beginPath();
      [...G, ...D.reverse()].forEach((q, i) => (i ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1])));
      g.closePath();
      g.fill();
    }
  }
  vols = vols.filter(v => {
    if (aspire > 0.04) {
      const c = ecranDe(_b.set(U.uTrou.value.x, U.uTrou.value.y, 0)),
        dx = c.x - v.x,
        dy = c.y - v.y,
        l = Math.hypot(dx, dy) + 20,
        q = ((900 + 3800 * aspire) * dt) / l;
      v.vx = v.vx * (1 - 2.2 * dt) + (dx - dy * 0.8) * q;
      v.vy = v.vy * (1 - 2.2 * dt) + (dy + dx * 0.8) * q - 1700 * dt;
      if (l < 150) {
        v.s *= 1 - 4 * dt;
        if (l < 48) return false;
      }
    }
    v.vy += 1700 * dt;
    v.x += v.vx * dt;
    v.y += v.vy * dt;
    v.r += v.w * dt;
    const l = v.img.width * v.s;
    g.save();
    g.translate(v.x, v.y);
    g.rotate(v.r);
    g.drawImage(v.img, -l / 2, -l / 2, l, l);
    g.restore();
    return v.y < haut + l;
  });
  if (bulleT) {
    const b = bulleT;
    b.a += dt / 1.6;
    if (b.a >= 1) bulleT = null;
    else {
      const p = larg > haut ? 21 : 17,
        k = b.a < 0.07 ? b.a / 0.07 : 1 - lisse(0.9, 1, b.a);
      g.font = `700 ${p}px ${POLT}`;
      const t = lignes(g, b.t, Math.min(larg - 70, p * 14)),
        l = Math.max(...t.map(s => g.measureText(s).width)) + p * 1.05,
        h = t.length * p * 1.18 + p * 0.62,
        x = borne(b.x, l / 2 + 10, larg - l / 2 - 10),
        y = borne(b.y - h - p * 1.6, haut * (larg < haut ? 0.21 : 0.07) + h / 2, haut - h - 110);
      g.strokeStyle = encre();
      g.lineWidth = 1.8;
      g.beginPath();
      g.moveTo(b.x, b.y);
      g.lineTo(x, y);
      g.stroke();
      g.fillStyle = encre();
      g.beginPath();
      g.arc(b.x, b.y, 4.5, 0, TAU);
      g.fill();
      fiche(g, t, x, y, p, k);
    }
  }
  pops = pops.filter(p => {
    p.a += dt / p.d;
    if (p.a >= 1) return false;
    const s = Math.min(1, (p.a * p.d) / 0.09) * (1 - lisse(0.9, 1, p.a)),
      t = 1 - Math.pow(1 - p.a, 3);
    g.font = `700 ${p.p}px ${POLT}`;
    const dl = g.measureText(p.t).width / 2 + p.p * 0.7;
    fiche(g, [p.t], dl * 2 > larg ? larg / 2 : borne(p.x, dl, larg - dl), Math.max(40, p.y + p.dy * t), p.p, s);
    return true;
  });
  if (etiq.length && (etat === 'eclate' || etat === 'voyage')) etiquettes(g);
  guide(g, dt);
  if (envols.length) dessineEnvols(g, dt);
  if (etat === 'rien' || etat === 'fin') paroles(g, dt);
}

/* ========== 16. Gestes. Une future webcam n'a qu'à appeler entree.debut / bouge / fin ========== */
const doigts = new Map();
let frappes = [];
function vise(x, y, obj, z0) {
  // point de l'objet sous le pixel (x,y), dans son repère
  _d.set((x / larg) * 2 - 1, 1 - (y / haut) * 2, 0.5)
    .unproject(cam)
    .sub(cam.position)
    .normalize();
  _m4.copy(obj.matrixWorld).invert();
  _o.copy(cam.position).applyMatrix4(_m4);
  _d.transformDirection(_m4);
  const s = _d.z < 0 ? 1 : -1,
    t = (z0 * s - _o.z) / _d.z;
  return { x: _o.x + _d.x * t, y: _o.y + _d.y * t, t };
}
const surMorceau = (m, x, y) => {
  const p = vise(x, y, m.mesh, EP / 2);
  p.x += m.cx;
  p.y += m.cy;
  return p;
};
function touche(x, y) {
  let r = null;
  for (const m of morceaux) {
    if (m.libre) continue;
    const p = surMorceau(m, x, y);
    if (dedans(m.poly, p.x, p.y) && (!r || p.t < r.p.t)) r = { m, p };
  }
  return r;
}
function touchePres(x, y, max = 1.3) {
  // doigt tombé entre deux morceaux : on prend le plus proche
  let r = touche(x, y);
  if (r) return r;
  for (const m of morceaux) {
    if (m.libre) continue;
    const p = surMorceau(m, x, y);
    m.poly.forEach((a, i) => {
      const b = m.poly[(i + 1) % m.poly.length],
        u = b.x - a.x,
        v = b.y - a.y,
        k = borne(((p.x - a.x) * u + (p.y - a.y) * v) / (u * u + v * v || 1)),
        qx = a.x + u * k,
        qy = a.y + v * k,
        e = Math.hypot(p.x - qx, p.y - qy);
      if (e < max) {
        max = e;
        r = { m, p: { x: mele(qx, m.cx, 0.12), y: mele(qy, m.cy, 0.12), t: p.t } };
      }
    });
  }
  return r;
}
const entree = {
  debut(id, x, y, h = T) {
    // h : heure du geste en secondes, facultative
    const d = { id, x, y, x0: x, y0: y, t0: T, pts: [{ x, y, t: T, h }], mode: 'attente', v: 0, trav: new Map(), frappe: null };
    doigts.set(id, d);
    repos = 0;
    if (etat === 'accueil') {
      if (!touche(x, y)) return;
      lancer();
    }
    if (etat === 'eclate' && tE > 2.3) passe();
    else if (etat === 'regle') pageSuivante();
    else if (etat === 'rien') rechute(x, y);
    else if (etat === 'fin') brise(x);
    if (etat !== 'jeu' || vie <= 0) {
      d.mode = 'nul';
      return;
    }
    gestes++;
    if (scn) {
      d.mode = 'scene';
      scn.debut?.(d);
      return;
    }
    const r = touchePres(x, y);
    if (r) {
      const p = vers(r.m)(r.p.x, r.p.y);
      d.frappe = { t: T + REG.delaiMarteau, m: r.m, x: r.p.x, y: r.p.y, h: leveMarteau(p), d, px: x, py: y };
      frappes.push(d.frappe);
      d.mode = 'marteau';
    } else d.mode = 'lame';
  },
  bouge(id, x, y, h = T) {
    const d = doigts.get(id);
    if (!d) return;
    const ax = d.x,
      ay = d.y,
      q = d.pts;
    d.x = x;
    d.y = y;
    q.push({ x, y, t: T, h });
    if (q.length > 40) q.shift();
    if (d.mode === 'nul' || d.mode === 'feu') return;
    let i = q.length - 2;
    while (i > 0 && h - q[i].h < 0.035) i--;
    const p = q[i],
      dt = Math.max(h - p.h, 0.008);
    d.v = mele(d.v, Math.min(400, (Math.hypot(x - p.x, y - p.y) / dt) * cmParPx), 0.6);
    if (etat !== 'jeu') return;
    if (d.mode === 'scene') {
      scn?.bouge?.(d, ax, ay);
      return;
    }
    if (d.mode === 'marteau') {
      if (Math.hypot(x - d.x0, y - d.y0) < 13) return;
      if (d.frappe && !d.frappe.ok) {
        d.frappe.non = true;
        d.frappe.h.lache = d.frappe.h.t || 0.001;
      }
      d.mode = 'lame';
      sabre(d, d.x0, d.y0, x, y);
      return;
    }
    sabre(d, ax, ay, x, y);
  },
  fin(id) {
    const d = doigts.get(id);
    if (!d) return;
    for (const [m, t] of d.trav) finCorde(d, m, t, true);
    doigts.delete(id);
    if (d.mode === 'feu') eteint();
    if (d.mode === 'scene') scn?.fin?.(d);
  }
};
function sabre(d, x0, y0, x1, y1) {
  if (d.v > 32 && T - (d.siffle || 0) > 0.17) {
    d.siffle = T;
    son.siffle(d.v);
  }
  for (const m of [...morceaux]) {
    if (m.libre) continue;
    const a = surMorceau(m, x0, y0),
      b = surMorceau(m, x1, y1),
      c = corde(a, b, m.poly);
    let t = d.trav.get(m);
    if (c) {
      const p = { x: mele(a.x, b.x, c[0]), y: mele(a.y, b.y, c[0]) },
        q = { x: mele(a.x, b.x, c[1]), y: mele(a.y, b.y, c[1]) };
      if (!t) {
        t = { a: p, v: d.v, dep: c[0] === 0 && dedans(m.poly, a.x, a.y), sx: mele(x0, x1, c[0]), sy: mele(y0, y1, c[0]) };
        d.trav.set(m, t);
      }
      t.b = q;
      t.v = Math.max(t.v, d.v);
      t.ex = mele(x0, x1, c[1]);
      t.ey = mele(y0, y1, c[1]);
      if (d.v < REG.vitesseCoupe) {
        rayure(p, q);
        if (Math.random() < 0.3) son.raye();
      } else gerbe(t.ex, t.ey, 3, 0.5, (x1 - x0) / 900, (y1 - y0) / 900);
      if (c[1] < 1) finCorde(d, m, t, false);
    } else if (t) finCorde(d, m, t, false);
  }
}
function finCorde(d, m, t, leve) {
  // la lame sort du morceau : on applique la coupe
  d.trav.delete(m);
  if (etat !== 'jeu' || !t.b || !morceaux.includes(m)) return;
  const l = Math.hypot(t.b.x - t.a.x, t.b.y - t.a.y);
  if (l < 0.8 || t.v < REG.vitesseCoupe) return;
  const f = borne((t.v - 14) / 62, 0.35, 1.25),
    ux = (t.b.x - t.a.x) / l,
    uy = (t.b.y - t.a.y) / l;
  entaille(m, t.a, t.b, f);
  const ok = !(leve && t.dep) && divise(m, t.a, t.b, ux * f, uy * f, f);
  if (!ok) pousse(m, (t.a.x + t.b.x) / 2, (t.a.y + t.b.y) / 2, ux * 11 * f, uy * 11 * f, -6 * f);
  traits.push({ x0: t.sx, y0: t.sy, x1: t.ex, y1: t.ey, l: ok ? 11 : 6, a: 0 });
  gerbe(t.ex, t.ey, ok ? 22 : 10, f, ux * 0.8, -uy * 0.8);
  son.coupe(f, combo);
  son.tinte(4);
  secousse(ok ? 0.42 * f : 0.25 * f);
  fige(ok ? 0.055 : 0.03);
  vibre(ok ? 26 : 14);
  if (ok) {
    if (coupures.length === 1) {
      ralentis(0.16, 0.55);
      zoom = 0.08;
      eclair(0.2);
    } else if (coupures.length % 4 === 0) ralentis(0.35, 0.22);
    if (Math.random() < 0.5) composants(vers(m)((t.a.x + t.b.x) / 2, (t.a.y + t.b.y) / 2), 2, 0.8);
  }
  marque('lame', f, t.ex, t.ey);
  if (etat === 'jeu')
    blesseApplis(c => {
      const k = borne(((c.x - t.a.x) * ux + (c.y - t.a.y) * uy) / l),
        e = Math.hypot(c.x - mele(t.a.x, t.b.x, k), c.y - mele(t.a.y, t.b.y, k));
      return e < 0.48 ? 0.55 : 0;
    });
}
function frappeMarteau(k) {
  if (k.non || etat !== 'jeu') return;
  k.ok = true;
  let m = k.m;
  if (!morceaux.includes(m) || m.libre) {
    const r = touchePres(k.px, k.py);
    if (!r) return;
    m = r.m;
    k.x = r.p.x;
    k.y = r.p.y;
  }
  const f = borne(0.62 + combo * 0.035 + alea(-0.06, 0.1), 0.55, 1.15),
    p = vers(m)(k.x, k.y).clone();
  impact(m, k.x, k.y, f);
  poussiere(m, k.x, k.y, f, (8 + f * 8) | 0);
  pousse(m, k.x, k.y, 0, 0, -17 * f);
  for (const o of morceaux)
    if (o !== m) {
      const dx = o.p.x - p.x,
        dy = o.p.y - p.y,
        q = (5 * f) / (1 + (dx * dx + dy * dy) * 0.12);
      o.v.z -= q;
      o.w.x += alea(-q, q) * 0.5;
      o.w.y += alea(-q, q) * 0.5;
    }
  if (usure[iUsure(k.x, k.y)] > 1) composants(p, 2, 0.75);
  const s = ecranDe(p);
  chocs.push({ x: s.x, y: s.y, r: (54 + 70 * f) * borne(larg / 600, 0.75, 1.5), n: 11, g: alea(TAU), a: 0, d: 0.15 });
  gerbe(s.x, s.y, 9 * f, 0.75 * f);
  m.mesh.material.uniforms.uEclat.value = 0.8;
  blesseApplis(c => {
    const d = Math.hypot(c.x - k.x, c.y - k.y);
    return d < 0.68 ? 1 : d < 1.25 ? 0.4 * f : 0;
  });
  son.coup(f, combo);
  son.tinte(3);
  secousse(0.34 * f);
  fige(0.032 + 0.022 * f);
  vibre(16);
  marque('marteau', f, s.x, s.y);
}
function brulage(dt) {
  // doigt immobile : le feu
  let feu = false;
  for (const d of doigts.values()) {
    if (d.mode === 'marteau' && d.frappe?.ok && T - d.t0 > REG.delaiFeu && touchePres(d.x, d.y)) {
      d.mode = 'feu';
      son.feu(true);
      dire('Ça brûle', 0.8);
    }
    if (d.mode !== 'feu') continue;
    const r = touchePres(d.x, d.y);
    if (!r) continue;
    feu = true;
    const p = vers(r.m)(r.p.x, r.p.y).clone();
    brule(r.p.x, r.p.y, dt);
    chauffe(r.p.x, r.p.y, dt * 0.22);
    blesseApplis(c => (Math.hypot(c.x - r.p.x, c.y - r.p.y) < 1.15 ? dt * 1.2 : 0));
    U.uFeu.value.set(r.p.x, r.p.y, mele(U.uFeu.value.z, 1 + 0.35 * Math.sin(T * 31) * Math.sin(T * 17), 0.3), 0);
    d.fl = (d.fl || 0) + dt * 46;
    while (d.fl > 1) {
      d.fl--;
      flamme(
        feux,
        _a.set(p.x + alea(-0.55, 0.55), p.y + alea(-0.35, 0.45), p.z + alea(0.1, 0.6)),
        _b.set(alea(-1.5, 1.5), alea(5, 11), alea(0.5, 2.5)),
        alea(0.65, 1.35),
        alea(0.32, 0.62)
      );
      if (Math.random() < 0.22) flamme(fumees, _a, _b.set(alea(-1, 1), alea(5, 8), 1), alea(0.9, 1.5), alea(0.9, 1.6));
    }
    if (Math.random() < dt * 22) son.crepite();
    if (Math.random() < dt * 7) {
      const s = ecranDe(p);
      gerbe(s.x, s.y, 3, 0.45);
      vibre(7);
    }
    pousse(r.m, r.p.x, r.p.y, alea(-1, 1) * 0.35, alea(-1, 1) * 0.35, alea(-1, 0.4) * 0.5);
    secousse(0.012);
    d.g = (d.g || 0) + dt;
    const j = changeVie(-REG.degats.feu * dt);
    d.j = (d.j || 0) + j;
    if (d.g > 0.4) {
      saute('−' + duree(d.j), d.x + alea(-24, 24), d.y - 64, 22);
      d.g = 0;
      d.j = 0;
    }
    derniere = T;
    if (etat !== 'jeu') return;
    if (d.v > 0 && Math.random() < dt * 0.9) composants(p, 1, 0.5);
  }
  if (feu) U.uBraise.value = Math.min(1.5, U.uBraise.value + dt * 3);
}
function eteint() {
  if (![...doigts.values()].some(d => d.mode === 'feu')) son.feu(false);
}
{
  const s = $('scene'),
    stop = e => e.preventDefault();
  s.addEventListener('webglcontextlost', e => {
    e.preventDefault();
    panne('L’affichage 3D s’est interrompu. Recharge la page.');
  });
  s.addEventListener('pointerdown', e => {
    e.preventDefault();
    son.init();
    try {
      s.setPointerCapture(e.pointerId);
    } catch {}
    entree.debut(e.pointerId, e.clientX, e.clientY, e.timeStamp / 1000);
  });
  s.addEventListener('pointermove', e => {
    souris.x = e.clientX / larg - 0.5;
    souris.y = e.clientY / haut - 0.5;
    if (!doigts.has(e.pointerId)) return;
    const l = e.getCoalescedEvents?.();
    for (const c of l?.length ? l : [e]) entree.bouge(e.pointerId, c.clientX, c.clientY, c.timeStamp / 1000);
  });
  for (const n of ['pointerup', 'pointercancel', 'lostpointercapture'])
    s.addEventListener(n, e => {
      entree.fin(e.pointerId);
      if (n === 'pointerup') son.init();
    }); // iOS n'autorise le son qu'au doigt levé
  for (const n of ['contextmenu', 'selectstart', 'gesturestart', 'dragstart']) document.addEventListener(n, stop);
  s.addEventListener('touchstart', stop, { passive: false });
  s.addEventListener('touchmove', stop, { passive: false });
  addEventListener('keydown', e => {
    if (e.code !== 'Space' || e.repeat || e.target !== document.body) return;
    e.preventDefault();
    if (etat === 'eclate' && tE > 2.3) passe();
    else if (etat === 'regle') pageSuivante();
    else if (etat === 'rien') rechute();
    else if (etat === 'jeu') {
      const p = ecranDe(_b.set(alea(-2.8, 2.8), alea(-6, 6), 0));
      entree.debut('clavier', p.x, p.y);
      entree.fin('clavier');
    }
  });
}
const souris = { x: 0, y: 0 };

/* ========== 17. Les douze murs, et le paysage du dernier ========== */
// identifiant, nom au tableau, couleur du mur, encre, consigne, clin d'œil
const POSTES = [
  {
    id: 'main',
    nom: 'À la main',
    mur: '#e2301c',
    encre: '#ffffff',
    geste: 'Tape, tranche, brûle',
    clin: 'Arman, « Colères », 1961'
  },
  {
    id: 'chat',
    nom: 'Chat',
    mur: '#f4a9b8',
    encre: '#121114',
    geste: 'Pousse-le vers le bord',
    clin: 'Fischli et Weiss, « Der Lauf der Dinge », 1987'
  },
  {
    id: 'lave',
    nom: 'Lave',
    mur: '#170b09',
    encre: '#ffffff',
    geste: 'Fais-le descendre',
    clin: 'Arcangelo Sassolino, « Diplomazija astuta », 2022'
  },
  {
    id: 'raclette',
    nom: 'Raclette',
    mur: '#0f5a43',
    encre: '#ffffff',
    geste: 'Reste appuyé pour verser',
    clin: 'Dieter Roth, « Staple Cheese (A Race) », 1970'
  },
  { id: 'presse', nom: 'Presse', mur: '#ff7a1a', encre: '#121114', geste: 'Reste appuyé', clin: 'César, « Compressions », 1960' },
  {
    id: 'opera',
    nom: 'Opéra',
    mur: '#0b0a0d',
    encre: '#ffffff',
    geste: 'Glisse de haut en bas, trouve sa note',
    clin: 'Samuel Beckett, « Pas moi », 1972'
  },
  {
    id: 'immeuble',
    nom: 'Immeuble',
    mur: '#1230b8',
    encre: '#ffffff',
    geste: 'Jette-le dans le vide',
    clin: 'Yves Klein, « Le Saut dans le vide », 1960'
  },
  {
    id: 'dentier',
    nom: 'Dentier',
    mur: '#ffc400',
    encre: '#121114',
    geste: 'Tape là où il doit croquer',
    clin: 'Janine Antoni, « Gnaw », 1992'
  },
  {
    id: 'mixeur',
    nom: 'Mixeur',
    mur: '#b9a7e6',
    encre: '#121114',
    geste: 'Fais des cercles',
    clin: 'Jean Tinguely, « Hommage à New York », 1960'
  },
  {
    id: 'azote',
    nom: 'Azote',
    mur: '#0c4a5b',
    encre: '#ffffff',
    geste: 'Reste appuyé pour le geler',
    clin: 'Francis Alÿs, « Paradox of Praxis 1 », 1997'
  },
  {
    id: 'trou',
    nom: 'Trou noir',
    mur: '#cfcac2',
    encre: '#121114',
    geste: 'Reste appuyé pour l’ouvrir',
    clin: 'Anish Kapoor, « Descent into Limbo », 1992'
  },
  {
    id: 'rien',
    nom: 'Rien',
    mur: '#f4f6f2',
    encre: '#121114',
    geste: 'Ne fais rien',
    clin: 'René Magritte, « La Condition humaine », 1933'
  }
];
const RIEN = POSTES.length - 1;
/* Le paysage : des disques autour du soleil, des montagnes à facettes, un lac, un pré. En cm sur le mur, le téléphone au centre.
   uPose : ses huit couches, posées une par une quand les moments reviennent. uJour : de l'aube (fond d'écran) au plein matin. */
const PAYSAGE = `
uniform float uPose[8];uniform float uJour,uPx,uT;uniform vec2 uSoleil;
const vec3 CA[11]=vec3[11](vec3(1.,.925,.745),vec3(1.,.800,.470),vec3(1.,.640,.380),vec3(.965,.530,.480),vec3(.915,.500,.600),vec3(.760,.510,.740),vec3(.580,.480,.790),vec3(.415,.430,.745),vec3(.285,.355,.680),vec3(.195,.275,.590),vec3(.125,.200,.480));
const vec3 CB[11]=vec3[11](vec3(1.,.985,.880),vec3(1.,.950,.740),vec3(1.,.905,.660),vec3(1.,.880,.720),vec3(.975,.890,.800),vec3(.885,.905,.880),vec3(.775,.895,.920),vec3(.665,.860,.930),vec3(.570,.820,.930),vec3(.490,.775,.920),vec3(.420,.725,.905));
float bd(float d){return smoothstep(-uPx,uPx,d);} // bord net : 1 du côté positif
float hz1(float n){return fract(sin(n*12.9898)*43758.5453);}
vec3 rampe(float t){t=clamp(t,0.,9.99);int i=int(floor(t));float f=smoothstep(.5-uPx*.45,.5+uPx*.45,fract(t));return mix(mix(CA[i],CA[i+1],f),mix(CB[i],CB[i+1],f),uJour);}
vec3 ciel(vec2 p){return rampe((length((p-uSoleil)*vec2(1.,1.06))/2.75-.62)*mix(1.,1.42,uJour));}
void mont(inout vec3 c,vec2 p,vec4 m,vec3 cl,vec3 so,float neige,float k){ // x, sommet, pente à gauche, pente à droite
  float y0=-2.2,ay=mix(y0-1.,m.y,k),dx=p.x-m.x,h=ay-(dx<0.?-dx*m.z:dx*m.w),q=ay-p.y,co=m.x<uSoleil.x?1.:-1.;
  float z=(abs(fract(q*.36+m.x)*2.-1.)-.5)*min(1.6,q*.55),s=bd((z-dx)*co+q*.10);
  vec3 r=mix(cl,so,s);float nz=q-neige-abs(fract(p.x*.62+m.x)*2.-1.)*.85-.25*abs(fract(p.x*1.7)*2.-1.);r=mix(r,mix(mix(vec3(1.,.90,.86),vec3(1.),uJour),mix(vec3(.72,.66,.86),vec3(.78,.88,.97),uJour),s),bd(-nz)*step(.01,neige));
  c=mix(c,r,bd(h-p.y));}
float crete(float x){float h=-9.;vec4 M[6]=vec4[6](vec4(-11.5,2.7,.52,.66),vec4(-4.6,1.0,.55,.50),vec4(4.4,2.2,.50,.70),vec4(10.4,.7,.48,.55),vec4(17.5,2.9,.55,.6),vec4(-19.,3.,.6,.55));for(int i=0;i<6;i++){float d=x-M[i].x;h=max(h,M[i].y-(d<0.?-d*M[i].z:d*M[i].w));}return h;}
vec3 paysage(vec2 p,vec3 mur){
  float r0=uPose[0];if(r0<=0.)return mur;if(r0>=1.&&uPose[6]>=1.&&p.y<-9.2)return mix(vec3(.050,.300,.255),vec3(.330,.640,.300),uJour); // rien d'autre à calculer sous le pré
  vec3 c=ciel(p);
  float ds=length(p-uSoleil),so=uPose[1];vec3 cs=mix(vec3(1.,.86,.42),vec3(1.,.975,.82),uJour);c=mix(c,cs,bd(1.75*so*(1.+.15*sin(so*3.14159))-ds)*step(.001,so)); // le soleil
  float k=uPose[2];if(k>0.){vec3 cl=mix(vec3(.545,.500,.800),vec3(.640,.760,.930),uJour),sm=mix(vec3(.390,.370,.700),vec3(.480,.625,.870),uJour);
    float K[7]=float[7](.0,.10,.22,.34,.46,.56,.66);vec4 M[7]=vec4[7](vec4(-21.5,5.6,.72,.78),vec4(-14.2,7.0,.86,.80),vec4(-7.4,5.0,.74,.92),vec4(-1.7,6.4,.92,.78),vec4(6.6,4.6,.70,.86),vec4(13.2,7.2,.84,.86),vec4(21.,5.4,.78,.74));
    for(int i=0;i<7;i++)mont(c,p,M[i],cl,sm,1.25,adouci2(clamp(k*1.66-K[i],0.,1.)));}
  k=uPose[3];if(k>0.){vec3 cl=mix(vec3(.255,.300,.640),vec3(.330,.520,.800),uJour),sm=mix(vec3(.170,.210,.520),vec3(.215,.390,.690),uJour);
    vec4 M[6]=vec4[6](vec4(-19.,3.,.6,.55),vec4(-11.5,2.7,.52,.66),vec4(17.5,2.9,.55,.6),vec4(-4.6,1.0,.55,.50),vec4(4.4,2.2,.50,.70),vec4(10.4,.7,.48,.55));for(int i=0;i<6;i++)mont(c,p,M[i],cl,sm,0.,adouci2(clamp(k*1.5-float(i)*.10,0.,1.)));}
  k=uPose[4];if(k>0.){ // collines, sapins au bord de l'eau
    vec3 g1=mix(vec3(.070,.330,.390),vec3(.330,.660,.470),uJour),g2=mix(vec3(.045,.255,.325),vec3(.200,.530,.400),uJour),g3=mix(vec3(.030,.185,.255),vec3(.110,.400,.320),uJour);float e=(1.-adouci2(k))*3.2;
    c=mix(c,g1,bd(-1.15+.62*sin(p.x*.31+1.2)+.25*sin(p.x*.83)-e-p.y));float y2=-1.72+.40*sin(p.x*.23+4.)+.16*sin(p.x*.71+1.)-e;
    float cx=floor(p.x/.62),fx=(fract(p.x/.62)-.5)*.62,h=(.55+1.05*hz1(cx+3.))*step(.34,hz1(cx*1.7+9.))*clamp(k*3.-1.4-.5*hz1(cx+.5),0.,1.);float ty=p.y-y2+.1;
    c=mix(c,g3,bd((h-ty)*.30-abs(fx)-.02)*bd(ty)*step(.02,h));c=mix(c,g2,bd(y2-p.y));}
  k=uPose[5];if(k>0.){ // le lac, et le soleil dedans
    float ly=-2.2-p.y,fo=mix(0.,14.,k*k);if(ly>-uPx*2.){vec2 q=vec2(p.x,-2.2+ly*1.15);vec3 l=ciel(q)*mix(vec3(.80,.72,.86),vec3(.78,.93,1.),uJour);
      float on=sin(p.y*7.+uT*.9)*.07+sin(p.y*17.-uT*1.3)*.03;l=mix(l,mix(vec3(.150,.200,.500),vec3(.250,.520,.760),uJour),bd((crete(p.x+on*3.)+2.2)*.62-ly+on)*.85*uPose[3]);l=mix(l,mix(vec3(.040,.220,.300),vec3(.170,.480,.400),uJour),bd(.62+on*.8-ly+.25*sin(p.x*.31+1.2))*uPose[4]);
      float ra=floor(ly*2.6),fr=fract(ly*2.6),w=(.30+ly*.30)*(.55+.45*sin(ra*2.3+uT*.7))*uPose[1];l=mix(l,cs,bd(w-abs(p.x-uSoleil.x*.98+sin(ra*1.7+uT*.45)*.35))*smoothstep(.5+uPx*3.,.5-uPx*3.,abs(fr-.5)*2.)*.92);
      c=mix(c,l,bd(ly)*bd(fo-ly));}}
  k=uPose[6];if(k>0.){ // le pré, sur la rive d'ici
    float e=(1.-adouci2(k))*9.,y1=-6.35+.42*sin(p.x*.19+.7)+.16*sin(p.x*.52)-e,y3=-8.1+.5*sin(p.x*.16+3.1)-e;c=mix(c,mix(vec3(.080,.385,.300),vec3(.470,.760,.360),uJour),bd(y1-p.y));c=mix(c,mix(vec3(.050,.300,.255),vec3(.330,.640,.300),uJour),bd(y3-p.y));}
  k=uPose[7];if(k>0.){ // le grand arbre
    for(int i=0;i<2;i++){vec2 o=i==0?vec2(-7.35,-1.1):vec2(8.9,-3.2);float s=(i==0?1.:.62)*adouci2(clamp(k*1.4-float(i)*.4,0.,1.));if(s<=0.)continue;vec2 q=(p-vec2(o.x,-7.2))/s;vec2 u=q-vec2(0.,o.y+7.2);u.x+=.05*sin(uT*.7+u.y*.5)*max(0.,u.y+3.);
      vec3 tr=mix(vec3(.060,.110,.230),vec3(.360,.250,.220),uJour);c=mix(c,tr,bd(.24-q.y*.012-abs(q.x))*bd(q.y)*bd(o.y+7.2-q.y));
      float f=min(min(length(u)-2.75,length(u-vec2(1.75,-1.1))-1.75),length(u-vec2(-1.85,-.9))-1.65);vec3 v1=mix(vec3(.060,.430,.330),vec3(.420,.730,.330),uJour),v2=mix(vec3(.035,.290,.270),vec3(.210,.550,.290),uJour);float om=length(u-vec2(.95,1.05))-2.75;c=mix(c,mix(v1,v2,bd(om)),bd(-f));}}
  return mix(mur,c,r0>=1.?1.:bd(mix(-3.,44.,r0*r0)-length(max(abs(p)-vec2(2.4,7.),0.))));
}`;

/* Le fond : un seul rectangle plein écran. La chaîne défile (uS), le mur i occupe une tranche de l'écran, son numéro est peint ton sur ton. */
const gNum = [0, 1].map(() => toile(512, 512)),
  texNum = gNum.map(g => {
    const t = texture(g);
    t.minFilter = T3.LinearFilter;
    t.generateMipmaps = false;
    return t;
  }),
  numeros = [-1, -1];
function peintNumero(k, i) {
  // k : laquelle des deux textures ; i : quel mur
  if (numeros[k] === i) return;
  numeros[k] = i;
  const g = gNum[k],
    s = String(i + 1).padStart(2, '0');
  g.fillStyle = '#000';
  g.fillRect(0, 0, 512, 512);
  g.fillStyle = '#fff';
  g.font = '700 470px B612,sans-serif';
  g.textAlign = 'center';
  g.textBaseline = 'alphabetic';
  const l = g.measureText('0').width * 0.9;
  g.fillText(s[0], 256 - l / 2, 424);
  g.fillText(s[1], 256 + l / 2, 424);
  texNum[k].needsUpdate = true;
}
const uFond = {
  uMurs: { value: POSTES.map(p => rvb(p.mur)) },
  uS: { value: 0.2 },
  uVue: { value: new T3.Vector4(0, 0, 20, 30) },
  uPas: { value: REG.pas },
  uNumA: { value: texNum[0] },
  uNumB: { value: texNum[1] },
  uIA: { value: 0 },
  uIB: { value: -1 },
  uTn: { value: new V3(1, 1, 0) },
  uPose: { value: new Array(8).fill(0) },
  uJour: { value: 0 },
  uPx: { value: 0.03 },
  uT: { value: 0 },
  uSoleil: { value: new T3.Vector2(2.1, 3.2) },
  uBraises: { value: 0 }
};
const fond = new T3.Mesh(
  new T3.PlaneGeometry(2, 2),
  new T3.ShaderMaterial({
    uniforms: uFond,
    depthTest: false,
    depthWrite: false,
    vertexShader: 'varying vec2 vU;void main(){vU=uv;gl_Position=vec4(position.xy,0.,1.);}',
    fragmentShader: `
varying vec2 vU;uniform vec3 uMurs[12];uniform float uS,uPas,uIA,uIB,uBraises;uniform vec4 uVue;uniform vec3 uTn;uniform sampler2D uNumA,uNumB;
float adouci2(float k){return k*k*(3.-2.*k);}float h2(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float br(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1.,0.)),f.x),mix(h2(i+vec2(0.,1.)),h2(i+vec2(1.,1.)),f.x),f.y);}
${PAYSAGE}
void main(){
  float x=(vU.x-.5)/uPas+uS+.5,i=floor(x),lx=(x-i-.5)*uPas;int k=int(clamp(i,0.,11.));vec3 m=uMurs[k];float cl=dot(m,vec3(.3,.59,.11));
  vec2 p=(vU-.5)*uVue.zw+uVue.xy;vec3 c=m;
  if(i==uIA||i==uIB){vec2 q=vec2(lx-uTn.x-(i<.5?.2*uPas:0.),(vU.y-.5)*uVue.w/uVue.z-uTn.y)/uTn.z+.5;if(q.x>0.&&q.x<1.&&q.y>0.&&q.y<1.){float n=i==uIA?texture2D(uNumA,q).r:texture2D(uNumB,q).r;c=mix(c,cl<.16?c+vec3(.055,.050,.052):cl>.55?c*.915:c*.865+.012,n);}}
  vec2 lu=(vec2(lx,vU.y-.5)-vec2(-.16,.20))*vec2(1.,1.1);c*=1.045-.20*smoothstep(.10,1.05,length(lu));c+=(br(p*2.1)-.5)*.010+(h2(gl_FragCoord.xy*.37)-.5)*.012; // éclairage de galerie, grain de la peinture
  if(k==2&&uBraises>0.)c+=vec3(.42,.075,.012)*uBraises*exp(-max(vU.y-.12,0.)*3.1)*(.85+.15*br(vec2(p.x*.3,uT*.8)));
  if(k==11&&uPose[0]>0.)c=paysage(p,c);
  gl_FragColor=vec4(c,1.);}`
  })
);
fond.frustumCulled = false;
fond.renderOrder = -100;
scene.add(fond);

/* ========== 18. La chaîne : ce qui arrive, dans l'ordre ==========
   accueil > jeu > eclate > voyage > jeu > … et la règle après trois destructions.
   Quand on ne touche plus à rien : voyage vers « Rien » > rien > fin. */
let etat = 'accueil',
  T = 0,
  vie = 1,
  joursTotal = 61,
  combo = 0,
  derniere = -9,
  stats = { t0: 0, coups: 0, mot: 0 },
  minuteurs = [],
  frisson = 0;
let poste = 0,
  S = 0.2,
  S0 = 0.2,
  S1 = 0.2,
  tV = 0,
  dV = 1,
  vS = 0,
  ne = false,
  tE = 0,
  casses = 0,
  repos = 0,
  gestes = 0,
  regleDite = false,
  etiqMur = 0,
  suite = 1,
  iR = 0,
  tR = 0;
let scn = null,
  solY = null,
  vitesseL = 0,
  aspire = 0,
  poseK = 1,
  raccord = 0,
  lacheFils = false;
const MOMENTS = [
  // ce qu'il prend : quoi, comment, pour combien de temps. Trois par destruction, du plus léger au plus proche
  ['Un livre', 'jamais fini', '6 h'],
  ['Un café', 'bu froid', '10 min'],
  ['Un trajet', 'tête baissée', '1 h 10'],
  ['Un coucher de soleil', 'filmé', '9 min'],
  ['Un repas', 'écran sur la table', '45 min'],
  ['Une histoire', 'écoutée à moitié', '12 min'],
  ['Un fou rire', 'manqué', '1 min'],
  ['Un dessin', 'qu’on te montrait', '2 min'],
  ['Une main', 'pas vue', '5 s'],
  ['La mer', 'dos tourné', '8 min'],
  ['Une nuit', 'raccourcie', '1 h 20'],
  ['Un au revoir', 'sans lever la tête', '10 s'],
  ['Une étoile filante', 'tombée sans toi', '1 s'],
  ['Une averse', 'pas entendue', '15 min'],
  ['Une lettre', 'jamais écrite', '1 h'],
  ['Une chanson', 'coupée au refrain', '4 min'],
  ['Un banc', 'jamais essayé', '25 min'],
  ['Des premiers pas', 'vus en vidéo', '3 s'],
  ['Une sieste', 'interrompue', '40 min'],
  ['Un gâteau', 'brûlé', '50 min'],
  ['Une idée', 'jamais venue', '3 s'],
  ['Une promenade', 'oreilles bouchées', '1 h 30'],
  ['Un visage', 'vu de travers', '5 min'],
  ['Le silence', 'comblé', '7 min'],
  ['Un feu', 'pas regardé', '1 h'],
  ['Un voisin', 'sans prénom', '2 min'],
  ['Un jeu', 'où tu n’étais pas', '30 min'],
  ['Un matin', 'commencé couché', '35 min'],
  ['Un orage', 'raté', '20 min'],
  ['Une question', 'laissée en l’air', '1 min'],
  ['Un arbre', 'passé sans le voir', '4 s'],
  ['Une danse', 'filmée du bord', '6 min'],
  ['Un secret', 'écouté d’une oreille', '3 min']
];
const apres = (s, f) => minuteurs.push({ t: T + s, f }),
  consigne = t => {
    const c = $('consigne');
    if (t) c.textContent = t;
    c.classList.toggle('vu', !!t);
  };
const duree = j => {
  const h = Math.abs(j) * 24;
  return h < 1 ? Math.max(1, Math.round(h * 60)) + ' min' : h < 36 ? Math.round(h) + ' h' : Math.round(h / 24) + ' jours';
};
const secousse = k => {
    if (!sobre) trauma = Math.min(1.2, trauma + k);
  },
  fige = s => {
    if (!sobre) gel = Math.max(gel, s);
  },
  ralentis = (v, s) => {
    if (!sobre) {
      valLent = v;
      finLent = T + s;
    }
  };
function changeVie(k) {
  const a = vie;
  vie = borne(vie + k, 0, 1);
  if (k < 0 && vie < 0.004) vie = 0;
  if (vie <= 0 && a > 0 && etat === 'jeu' && !scn) acheve();
  return Math.abs(vie - a) * joursTotal;
}
const avance = k => {
  vie = Math.min(vie, 1 - borne(k, 0, 0.93));
  derniere = T;
}; // une scène progresse : le compteur descend avec elle
function marque(genre, f, x, y) {
  // un coup à la main
  combo = T - derniere < REG.tempsCombo ? combo + 1 : 1;
  derniere = T;
  stats.coups++;
  const j = changeVie(-REG.degats[genre] * (0.6 + 0.4 * f) * (1 + Math.min(combo, 20) * 0.03)),
    p = dernierPop;
  U.uGlitch.value = Math.min(1.2, U.uGlitch.value + 0.45 * f);
  if (p && T - p.ne < 0.3 && p.a < 1) {
    p.j += j;
    p.t = '−' + duree(p.j);
    p.p = Math.min(34, 22 + p.j * 0.9);
    p.a = Math.min(p.a, 0.14);
    p.x = mele(p.x, x, 0.4);
  } else {
    dernierPop = saute('−' + duree(j), x + alea(-10, 10), y - 40, 22, -76);
    dernierPop.j = j;
    dernierPop.ne = T;
  }
  if (etat === 'jeu' && !E.mot && T - stats.mot > 2.2 && Math.random() < 0.34) {
    stats.mot = T;
    dire(
      choix(
        vie > 0.6
          ? [
              'Aïe',
              'Hé !',
              'Pas l’écran',
              'Attends',
              'Sérieux ?',
              MODELE.nom && MODELE.court !== 'iPhone'
                ? 'Je suis ton ' + MODELE.nom
                : MODELE.court === 'iPhone'
                  ? 'Je suis ton iPhone'
                  : 'C’est moi, enfin'
            ]
          : vie > 0.3
            ? ['Arrête', 'On en parle ?', 'Tes photos !', 'Je t’aimais bien', 'Et demain ?']
            : ['Pitié', 'Il fait noir', 'J’ai peur', 'Reste']
      ),
      0.65
    );
  }
}
/* Couleurs de l'interface, noms au tableau */
function habille() {
  const P = POSTES[poste],
    r = document.documentElement.style;
  r.setProperty('--mur', P.mur);
  r.setProperty('--encre', P.encre);
  $('clin').textContent = 'Clin d’œil à ' + P.clin.replace(/« /g, '«\u00a0').replace(/ »/g, '\u00a0»');
  $('rappel').hidden = !regleDite || poste === RIEN;
  for (const b of $('postes').children) {
    const i = +b.dataset.i;
    b.setAttribute('aria-current', i === poste ? 'true' : 'false');
  }
  mesureZone();
}
function affiche(l2 = '', l3 = String(poste + 1).padStart(2, '0') + ' ' + POSTES[poste].nom) {
  ecris(0, 'Jours par an');
  ecris(1, 'Pour lui');
  ecris(2, l2);
  ecris(3, l3);
}
function lancer() {
  if (etat !== 'accueil') return;
  etat = 'jeu';
  vie = 1;
  combo = casses = repos = gestes = 0;
  regleDite = false;
  poste = 0;
  suite = 1;
  S = S0 = S1 = 0.2;
  stats = { t0: T, coups: 0, mot: T };
  joursTotal = Math.round(($('heures').value * 365) / 24);
  applisNeuves();
  dessineBase();
  dessineEcran();
  dispose('jeu');
  tab.nb = '';
  nombre(joursTotal, true);
  affiche();
  habille();
  $('accueil').classList.add('parti');
  apres(0.5, () => ($('accueil').hidden = true));
  apres(0.35, () => etat === 'jeu' && consigne(POSTES[poste].geste));
  annonce(`Ton téléphone te prend ${joursTotal} jours par an. ${POSTES[0].geste}.`);
}
/* À la main, le dernier coup : tout part, et les fils retiennent */
function acheve() {
  fige(0.12);
  ralentis(0.16, 0.75);
  secousse(1);
  eclair(0.6);
  son.boum();
  vibre([60, 30, 140]);
  zoom = 0.08;
  const x = larg / 2,
    y = haut * 0.46;
  for (let i = 0; i < 40; i++) {
    const a = alea(TAU),
      v = alea(3, 17);
    flamme(
      i % 3 ? feux : fumees,
      _a.set(alea(-2, 2), alea(-3.5, 3.5), alea(0, 2)),
      _b.set(Math.cos(a) * v, Math.sin(a) * v + 3, alea(0, 7)),
      alea(1.1, 2.8),
      alea(0.35, 0.85)
    );
  }
  coupeAuHasard(Math.max(0, 11 - morceaux.length));
  for (const m of morceaux) {
    m.mesh.material.uniforms.uChaud.value = 1;
    for (let i = 0; i < 3; i++) eclatVerre(m, m.cx, m.cy, alea(0.3, 0.9), 1.25);
  }
  composants(_o.set(0, 0, 0.5).clone(), 30, 1.3);
  gerbe(x, y, 34, 1.3);
  eclate();
  for (const m of morceaux) {
    m.v.set(m.p.x * alea(3, 6) + alea(-4, 4), m.p.y * alea(1.6, 3) + alea(-2, 6), alea(2, 16));
    m.w.set(alea(-6, 6), alea(-6, 6), alea(-5, 5));
  }
}
/* Vue éclatée : chaque morceau s'arrête en l'air au bout de son fil, et on lit ce qu'il prenait */
function eclate() {
  etat = 'eclate';
  tE = 0;
  casses++;
  repos = 0;
  vie = 0;
  consigne('');
  E.mot = '';
  dessineEcran();
  eteint();
  pile.t = 0;
  son.nappe('pile', 0, 5200);
  bulleT = null;
  for (const d of doigts.values()) d.mode = 'nul';
  for (const f of frappes) f.non = true;
  for (let n = 0; morceaux.length < 9 && n < 5; n++) coupeAuHasard(9 - morceaux.length);
  const p = larg < haut;
  for (const m of morceaux) {
    m.libre = m.porte = false;
    m.mesh.scale.setScalar(1);
    m.mesh.visible = true;
    m.ecart.set(m.cx * 0.46 + alea(-0.12, 0.12), m.cy * 0.4 + alea(-0.18, 0.18), alea(-0.6, 1.5));
    m.k = 19;
    m.c = 6.2;
    m.kr = 18;
    m.cr = 5.6;
    m.p.set(borne(m.p.x, -14, 14), borne(m.p.y, -18, 18), borne(m.p.z, -6, 14));
  }
  const mo = [0, 1, 2].map(i => MOMENTS[((casses - 1) * 3 + i) % MOMENTS.length]),
    pris = new Set(),
    C = cadreEclate();
  etiqMur = poste;
  etiq = [];
  mo.forEach((mo, i) => {
    const h = (p ? [0.315, 0.475, 0.635] : [0.25, 0.48, 0.71])[i];
    let b = null,
      s = 1e9;
    for (const m of morceaux) {
      if (
        pris.has(m) ||
        (U.uNbM.value && mordu(m.cx, m.cy) && m.poly.every(q => mordu(mele(m.cx, q.x, 0.6), mele(m.cy, q.y, 0.6))))
      )
        continue;
      const y = C.y - ((m.cy + m.ecart.y) * C.h) / H,
        q = Math.abs(y - h) * (p ? 9 : 7) - m.cx * 0.35 - Math.min(m.part, 0.16) * 6;
      if (q < s) {
        s = q;
        b = m;
      }
    }
    if (b) {
      pris.add(b);
      let x = b.cx,
        y = b.cy;
      for (let k = 0; k < 60 && mordu(x, y); k++) {
        const q = choix(b.poly),
          r = alea(0.25, 0.85);
        x = mele(b.cx, q.x, r);
        y = mele(b.cy, q.y, r);
      }
      etiq.push({ m: b, x, y, mo, h, t0: 0.75 + i * REG.temps });
    }
  });
  const v = VALSE[(casses - 1) % VALSE.length];
  etiq.forEach((e, i) =>
    apres(e.t0 + 0.12, () => {
      if (etat === 'eclate') {
        son.touche(v[0][i], 0.5, 0, 3.6);
        if (!i) son.touche(v[1], 0.26, 0, 3.2);
        vibre(8);
      }
    })
  );
  nombre(0);
  ecris(0, 'Jours par an');
  ecris(1, 'Pour lui');
  ecris(2, 'Ce qu’il t’a');
  ecris(3, 'pris :');
  annonce('Ce qu’il t’a pris : ' + mo.map(m => m[0] + ', ' + m[1] + ', ' + m[2]).join(' ; ') + '.');
}
const cadreEclate = () =>
  larg < haut ? { h: 0.4, x: 0.335, y: 0.475, rx: 0, ry: 0, rz: 0 } : { h: 0.5, x: 0.52, y: 0.44, rx: 0, ry: 0, rz: 0 };
function passe() {
  // après la vue éclatée
  if (etat !== 'eclate') return;
  if (casses === REG.regle && !regleDite) regle();
  else voyage(suite);
}
/* La règle, dite en grand, une fois */
const REGLE = () => [
  [`Tu l’as cassé ${casses}\u00a0fois.`, `Il te prend toujours ${joursTotal}\u00a0jours par\u00a0an.`],
  ['Le casser, c’est encore t’occuper de\u00a0lui.'],
  ['Pour gagner,', 'lâche-le.']
];
function regle() {
  etat = 'regle';
  iR = 0;
  tR = 0;
  regleDite = true;
  dispose('regle');
  page(REGLE()[0]);
  son.roule(0.5);
}
function pageSuivante() {
  if (tR < 1.1) return;
  tR = 0;
  iR++;
  const p = REGLE()[iR];
  if (p) {
    page(p);
    son.touche(VALSE[3][0][iR], 0.4, 0.5, 3.5);
  } else {
    dispose('jeu');
    tab.nb = '';
    nombre(0);
    voyage(suite);
  }
}
/* Le voyage : la chaîne avance, le téléphone se recolle en route, le compteur remonte */
function voyage(i, d) {
  if (etat === 'voyage') return;
  if (scn) {
    const s = scn;
    scn = null;
    s.sort();
  }
  for (const x of doigts.values()) x.mode = 'nul';
  for (const f of frappes) f.non = true;
  eteint();
  pile.t = 0;
  son.nappe('pile', 0, 5200);
  bulleT = null;
  consigne('');
  solY = null;
  vitesseL = 0;
  const de = poste;
  if (de === RIEN) arreteRien();
  else if (i === RIEN) {
    reprise = de + 1 < RIEN ? de + 1 : 0;
    stats.lache = T;
  }
  etat = 'voyage';
  poste = i;
  suite = Math.min(i + 1, RIEN);
  tV = 0;
  dV = d || borne(1.15 + 0.1 * Math.abs(i - de), 1.25, 2);
  S0 = S;
  S1 = i ? i : 0.2;
  vS = 0;
  ne = false;
  peintNumero(1, i);
  uFond.uIB.value = i;
  tE = Math.max(tE, 9);
  raccord = 1;
  telQ.copy(tel.quaternion);
  telP.copy(tel.position);
  for (const m of morceaux) {
    m.libre = m.porte = false;
    m.mesh.scale.setScalar(1);
    m.ecart.set(0, 0, 0);
    m.k = 75;
    m.c = 13;
    m.kr = 70;
    m.cr = 12;
    m.p.set(borne(m.p.x, -14, 14), borne(m.p.y, -18, 18), borne(m.p.z, -6, 14));
  }
  const s = SCENES[POSTES[i].id];
  if (s) {
    scn = s;
    s.occupe = s.seul = false;
    poseK = 0;
    s.entre();
    if (s.racine) s.racine.position.x = (S1 - S0) * REG.pas * vueL;
  }
  son.roule(dV);
  affiche(casses && i !== RIEN ? 'Il revient' : '');
}
function renait() {
  neuf();
  entier();
  U.uFeu.value.z = 0;
  U.uBraise.value = 0;
  applisNeuves();
  dessineBase();
  dessineEcran();
  const m = morceaux[0];
  m.fk = 1;
  m.v.z = 7;
  m.mesh.material.uniforms.uEclat.value = 1;
  U.uReflet.value = -0.35;
  U.uAllume.value = 1;
  U.uGlitch.value = 0;
  son.clic();
  vibre(30);
  vie = 1;
  tab.nb = '';
  nombre(joursTotal, true);
  habille();
}
const telQ = new T3.Quaternion(),
  telP = new V3(),
  pend = { a: 0, v: 0 };
function majVoyage(dt) {
  const a = S;
  tV += dt;
  S = mele(S0, S1, adouci(borne(tV / dV)));
  const L1 = REG.pas * vueL,
    v = ((S - a) * L1) / Math.max(dt, 0.004),
    acc = borne((v - vS) / Math.max(dt, 0.004), -120, 120);
  vS = v;
  pend.v -= acc * 0.03 * dt;
  pousseDebris(-(S - a) * L1);
  if (!ne && tV > dV * 0.46) {
    ne = true;
    renait();
  }
  if (scn?.racine) scn.racine.position.x = (S1 - S) * L1;
  poseK = lisse(0.6, 1, tV / dV);
  if (tV >= dV) {
    S = S1;
    if (scn?.racine) scn.racine.position.x = 0;
    poseK = 1;
    etat = 'jeu';
    repos = gestes = 0;
    etiq = [];
    peintNumero(0, poste);
    uFond.uIA.value = poste;
    uFond.uIB.value = -1;
    son.arrive();
    if (poste === RIEN) commenceRien();
    else {
      consigne(POSTES[poste].geste);
      affiche('');
    }
  }
}
const mordu = (x, y) => U.uMorsures.value.some(b => b.z > 0 && Math.hypot(x - b.x, y - b.y) < b.z * 0.97);
/* Les fils : un ou deux par morceau, tendus depuis le haut */
const MAXF = 60,
  matFil = new T3.MeshBasicMaterial({ color: 0xffffff }),
  fils = new T3.InstancedMesh(new T3.CylinderGeometry(1, 1, 1, 5, 1, true).translate(0, 0.5, 0), matFil, MAXF);
fils.frustumCulled = false;
scene.add(fils);
function majFils(dt) {
  const on =
      etat === 'accueil' ||
      etat === 'eclate' ||
      (etat === 'voyage' && (!scn || scn.pendu || tV < dV * 0.55)) ||
      (etat === 'jeu' && (!scn || scn.pendu)) ||
      (etat === 'rien' && !lacheFils),
    e = cmParPx * 0.62;
  let n = 0;
  for (const m of morceaux) {
    const v = on && !m.libre && !m.porte && m.mesh.visible ? 1 : 0;
    m.fk = mele(m.fk, v, 1 - Math.exp(-dt * (v ? 5 : 8)));
    if (m.fk < 0.02) continue;
    for (const f of m.fils) {
      if (n >= MAXF) break;
      let y = f.y;
      if (U.uNbM.value) {
        while (mordu(f.x * 0.98, y - 0.12) && y > -H / 2) y -= 0.25;
        if (!dedans(m.poly, f.x * 0.97, y - 0.15)) continue;
      }
      m.mesh.localToWorld(_a.set(f.x - m.cx, y - m.cy, -EP * 0.2));
      _b.set(_a.x * 1.03, 38, _a.z - 0.4);
      _a.lerp(_b, 1 - m.fk);
      _d.copy(_b).sub(_a);
      const l = _d.length() || 0.01;
      o3.position.copy(_a);
      o3.quaternion.setFromUnitVectors(_o.set(0, 1, 0), _d.divideScalar(l));
      o3.scale.set(e, l, e);
      o3.updateMatrix();
      fils.setMatrixAt(n++, o3.matrix);
    }
  }
  fils.count = n;
  fils.instanceMatrix.needsUpdate = true;
}
function recommence() {
  if (scn) {
    const s = scn;
    scn = null;
    s.sort();
  }
  arreteRien();
  minuteurs = [];
  frappes = [];
  vols = [];
  pops = [];
  etiq = [];
  bulleT = null;
  doigts.clear();
  son.feu(false);
  son.nappe('pile', 0, 5200);
  detend = vDetend = 0;
  U.uPresse.value = 0;
  U.uGivre.value.w = 0;
  U.uTrou.value.w = 0;
  aspire = vitesseL = 0;
  solY = null;
  mur.position.z = -5;
  champOmbre();
  neuf();
  entier();
  applisNeuves();
  E.vue = 'accueil';
  E.mot = '';
  U.uAllume.value = 1;
  U.uBraise.value = 0;
  U.uGlitch.value = 0;
  vie = 1;
  poste = 0;
  casses = 0;
  regleDite = false;
  S = S0 = S1 = 0.2;
  etat = 'accueil';
  dessineBase();
  dessineEcran();
  peintNumero(0, 0);
  uFond.uIA.value = 0;
  uFond.uIB.value = -1;
  consigne('');
  habille();
  accueille();
  $('fin').classList.remove('vu');
  const a = $('accueil');
  a.hidden = false;
  requestAnimationFrame(() => a.classList.remove('parti'));
}
function accueille() {
  dispose('accueil');
  titre('LÂCHE-MOI');
  ecris(0, 'Il te prend');
  ecris(1, $('jTxt').textContent + ' par an');
} // le tableau de l'écran de départ

/* ========== 19. Outils des scènes. Une scène = racine (son décor), entre, debut, bouge, fin, maj, sort, cadre ==========
   pendu : le téléphone reste à ses fils. seul : la scène se joue sans le joueur. murZ : distance du mur derrière.
   Une scène fait descendre le compteur avec avance(0..1), puis appelle grosCoup(x, y) et enfin finScene(). */
const SCENES = {},
  decors = [],
  RACINES = {};
const racine = id => {
  const g = (RACINES[id] = new T3.Group());
  scene.add(g);
  return g;
};
const mesure = (a, b = '') => {
  if (etat === 'jeu' || etat === 'voyage') ecris(2, (a + (b ? ' ' + b : '')).slice(0, 12), false);
}; // s'affiche au tableau
const montre = o => {
  o.visible = true;
  o.userData.cible = 1;
  o.material.uniforms.uVoile.value = 1;
  if (!decors.includes(o)) decors.push(o);
};
const voile = (o, k, vite = 9) => {
  o.userData.cible = k;
  o.userData.vite = vite;
  if (!decors.includes(o)) decors.push(o);
  if (k > 0) o.visible = true;
};
function grosCoup(x, y) {
  vie = 0;
  stats.coups++;
  derniere = T;
  U.uGlitch.value = 1.2;
  nombre(0);
  saute('−' + duree(joursTotal), x, y, larg > haut ? 40 : 32, -46, 1.5);
}
function finScene() {
  const s = scn;
  if (!s) return;
  scn = null;
  s.sort();
  solY = null;
  vitesseL = 0;
  raccord = 0;
  eclate();
}
const coupeAuHasard = n => {
  for (let i = 0; i < n; i++) {
    const m = morceaux.reduce((a, b) => (a.part > b.part ? a : b)),
      a = alea(TAU),
      x = m.cx + alea(-0.8, 0.8),
      y = m.cy + alea(-1, 1),
      p = { x: x - Math.cos(a) * 9, y: y - Math.sin(a) * 9 },
      q = { x: x + Math.cos(a) * 9, y: y + Math.sin(a) * 9 };
    const c = corde(p, q, m.poly);
    if (c)
      entaille(
        m,
        { x: mele(p.x, q.x, c[0]), y: mele(p.y, q.y, c[0]) },
        { x: mele(p.x, q.x, c[1]), y: mele(p.y, q.y, c[1]) },
        0.7
      );
    divise(m, p, q, 0, 0, 0.5);
  }
};
const matDecor = (corps, unif = {}, opt = {}) =>
  new T3.ShaderMaterial({
    uniforms: { uStudio: U.uStudio, uT: U.uT, uVoile: { value: 0 }, ...unif },
    transparent: true,
    premultipliedAlpha: true,
    vertexShader: `varying vec3 vM,vN,vV;varying vec2 vU;void main(){vec4 m=modelMatrix*vec4(position,1.);vM=m.xyz;vM.x-=modelMatrix[3].x;vU=uv;vN=mat3(modelMatrix)*normal;vV=cameraPosition-m.xyz;gl_Position=projectionMatrix*viewMatrix*m;}`,
    fragmentShader: `uniform float uVoile,uT;varying vec3 vM,vN,vV;varying vec2 vU;${GL_COMMUN}${corps}`,
    ...opt
  });
function posePiece(m) {
  // morceau libre contre le sol : rebond, frottement, bascule jusqu'à plat
  const q = m.q,
    a = 2 * (q.x * q.y + q.z * q.w),
    b = 1 - 2 * (q.x * q.x + q.z * q.z),
    c = 2 * (q.y * q.z - q.x * q.w);
  let n = 99,
    v = null;
  const z = c > 0 ? -EP / 2 : EP / 2;
  for (const p of m.poly) {
    const h = a * (p.x - m.cx) + b * (p.y - m.cy);
    if (h < n) {
      n = h;
      v = p;
    }
  }
  const e = solY - (m.p.y + n + c * z);
  if (e <= 0) return;
  m.p.y += e;
  _a.set(v.x - m.cx, v.y - m.cy, z).applyQuaternion(q);
  const vn = m.v.y + m.w.z * _a.x - m.w.x * _a.z;
  if (vn < 0) {
    const I = m.part * 22 + 0.3,
      j = (-(1 + (vn < -9 ? 0.32 : 0)) * vn) / (1 + (_a.x * _a.x + _a.z * _a.z) / I);
    m.v.y += j;
    m.w.x -= (_a.z * j) / I;
    m.w.z += (_a.x * j) / I;
  }
  m.v.x *= 0.93;
  m.v.z *= 0.93;
  m.w.multiplyScalar(0.975);
}
let detend = 0,
  vDetend = 0,
  glissent = [];
const glisse = (g, y) => glissent.push({ g, y }); // detend : le téléphone écrasé se détend comme un ressort
const bloc = (g, geo, m, x, y, z) => {
  const k = new T3.Mesh(geo, m);
  k.position.set(x, y, z);
  k.castShadow = true;
  g.add(k);
  return k;
};
const inox = matOutil('#b9c2cd', 1),
  fonte = matOutil('#4a4f59', 1),
  craie = matOutil('#fff3ea', 0);
const brumes = brasier(90, true, '.86,.95,1.');
function majDecors(reel, dt) {
  // ce qui finit de bouger après une scène
  if (fromage.pret && scn !== SCENES.raclette && fromage().vif) {
    const f = fromage();
    f.vif = false;
    f.nappe.visible = false;
    f.h.fill(0);
  }
  for (const o of decors) {
    const u = o.material.uniforms.uVoile;
    u.value = mele(u.value, o.userData.cible, 1 - Math.exp(-reel * (o.userData.vite || 9)));
    if (o.userData.cible === 0 && u.value < 0.012) {
      u.value = 0;
      o.visible = false;
    }
  }
  glissent = glissent.filter(o => {
    o.g.position.y = mele(o.g.position.y, o.y, 1 - Math.exp(-reel * 6));
    if (Math.abs(o.g.position.y - o.y) < 3) {
      o.g.visible = false;
      return false;
    }
    return true;
  });
  if (scn) glissent = glissent.filter(o => !scn.objets?.includes(o.g)); // l'objet resservi n'est plus rangé
  if (detend) {
    const p = U.uPresse;
    vDetend += (-p.value * 210 - vDetend * 9) * dt;
    p.value += vDetend * dt;
    if (Math.abs(p.value) < 0.002 && Math.abs(vDetend) < 0.05) {
      p.value = 0;
      vDetend = 0;
      detend = 0;
    }
  }
  const g = U.uGivre.value;
  if (scn !== SCENES.azote && g.w > 0) g.w = Math.max(0, g.w - reel * 0.55);
  const f = U.uFonte.value;
  if (scn !== SCENES.lave && f.z > 0) f.z = 0;
}
const gCra = toile(512, 512),
  texCra = texture(gCra);
function cratere() {
  const g = gCra;
  g.globalCompositeOperation = 'source-over';
  g.fillStyle = '#000';
  g.fillRect(0, 0, 512, 512);
  g.globalCompositeOperation = 'lighter';
  g.lineCap = 'round';
  for (let i = 0; i < 17; i++) {
    let a = (i / 17) * TAU + alea(-0.15, 0.15),
      x = 256,
      y = 256,
      l = 7;
    const n = (5 + alea(5)) | 0;
    for (let j = 0; j < n; j++) {
      const p = alea(14, 30),
        u = x + Math.cos(a) * p,
        v = y + Math.sin(a) * p;
      g.lineWidth = l;
      g.strokeStyle = 'rgb(255,0,0)';
      g.beginPath();
      g.moveTo(x, y);
      g.lineTo(u, v);
      g.stroke();
      g.lineWidth = 1.5;
      g.strokeStyle = 'rgb(0,150,0)';
      g.beginPath();
      g.moveTo(x + 3, y - 3);
      g.lineTo(u + 3, v - 3);
      g.stroke();
      if (Math.random() < 0.4) {
        const b = a + alea(0.5, 1.1) * (Math.random() < 0.5 ? -1 : 1);
        g.lineWidth = l * 0.5;
        g.strokeStyle = 'rgb(255,0,0)';
        g.beginPath();
        g.moveTo(u, v);
        g.lineTo(u + Math.cos(b) * p, v + Math.sin(b) * p);
        g.stroke();
      }
      x = u;
      y = v;
      l *= 0.78;
      a += alea(-0.35, 0.35);
    }
  }
  texCra.needsUpdate = true;
}

/* ========== 20. Sculpture : un volume décrit par une fonction devient un maillage lisse ========== */
const unit = (a, b, k) => {
  const h = Math.max(k - Math.abs(a - b), 0) / k;
  return Math.min(a, b) - h * h * k * 0.25;
}; // deux volumes fondus l'un dans l'autre
const creuse = (a, b, k) => -unit(-a, b, k); // le premier moins le second
const norme = (x, y, z) => Math.sqrt(x * x + y * y + z * z),
  boule3 = (x, y, z, r) => norme(x, y, z) - r;
const oeuf = (x, y, z, a, b, c) => {
  const u = norme(x / a, y / b, z / c),
    v = norme(x / (a * a), y / (b * b), z / (c * c));
  return v < 1e-6 ? -Math.min(a, b, c) : (u * (u - 1)) / v;
};
const boudin = (x, y, z, A, B, ra, rb) => {
  const ux = B[0] - A[0],
    uy = B[1] - A[1],
    uz = B[2] - A[2],
    h = borne(((x - A[0]) * ux + (y - A[1]) * uy + (z - A[2]) * uz) / (ux * ux + uy * uy + uz * uz));
  return norme(x - A[0] - ux * h, y - A[1] - uy * h, z - A[2] - uz * h) - mele(ra, rb, h);
};
const cube3 = (x, y, z, a, b, c, r) => {
  const u = Math.abs(x) - a + r,
    v = Math.abs(y) - b + r,
    w = Math.abs(z) - c + r;
  return norme(Math.max(u, 0), Math.max(v, 0), Math.max(w, 0)) + Math.min(Math.max(u, v, w), 0) - r;
};
function sculpte(f, [x0, x1, y0, y1, z0, z1], pas, teinte = () => [1, 1, 1]) {
  // « surface nets », puis chaque sommet est ramené exactement sur la surface
  const nx = Math.ceil((x1 - x0) / pas) + 1,
    ny = Math.ceil((y1 - y0) / pas) + 1,
    nz = Math.ceil((z1 - z0) / pas) + 1,
    ne = nx * ny,
    D = new Float32Array(ne * nz),
    S = new Int32Array(ne * nz).fill(-1),
    P = [],
    N = [],
    C = [],
    I = [];
  for (let k = 0, n = 0; k < nz; k++)
    for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) D[n++] = f(x0 + i * pas, y0 + j * pas, z0 + k * pas);
  const c = [0, 1, nx, nx + 1, ne, ne + 1, ne + nx, ne + nx + 1],
    ar = [
      [0, 1],
      [2, 3],
      [4, 5],
      [6, 7],
      [0, 2],
      [1, 3],
      [4, 6],
      [5, 7],
      [0, 4],
      [1, 5],
      [2, 6],
      [3, 7]
    ],
    e = pas * 0.12;
  for (let k = 0; k < nz - 1; k++)
    for (let j = 0; j < ny - 1; j++)
      for (let i = 0; i < nx - 1; i++) {
        const n = i + nx * j + ne * k;
        let s = 0;
        for (let q = 0; q < 8; q++) if (D[n + c[q]] < 0) s++;
        if (!s || s === 8) continue;
        let x = 0,
          y = 0,
          z = 0,
          m = 0;
        for (const [a, b] of ar) {
          const u = D[n + c[a]],
            v = D[n + c[b]];
          if (u < 0 === v < 0) continue;
          const t = u / (u - v);
          x += (a & 1) + t * ((b & 1) - (a & 1));
          y += ((a >> 1) & 1) + t * (((b >> 1) & 1) - ((a >> 1) & 1));
          z += (a >> 2) + t * ((b >> 2) - (a >> 2));
          m++;
        }
        x = x0 + (i + x / m) * pas;
        y = y0 + (j + y / m) * pas;
        z = z0 + (k + z / m) * pas;
        let gx, gy, gz, l;
        for (let r = 0; r < 3; r++) {
          gx = f(x + e, y, z) - f(x - e, y, z);
          gy = f(x, y + e, z) - f(x, y - e, z);
          gz = f(x, y, z + e) - f(x, y, z - e);
          l = norme(gx, gy, gz) || 1;
          if (r < 2) {
            const d = borne(f(x, y, z), -pas * 0.5, pas * 0.5) / l;
            x -= gx * d;
            y -= gy * d;
            z -= gz * d;
          }
        }
        S[n] = P.length / 3;
        P.push(x, y, z);
        N.push(gx / l, gy / l, gz / l);
        C.push(...teinte(x, y, z));
      }
  const q = (a, b, d, g, s) => (s ? I.push(a, b, d, a, d, g) : I.push(a, d, b, a, g, d));
  for (let k = 1; k < nz - 1; k++)
    for (let j = 1; j < ny - 1; j++)
      for (let i = 1; i < nx - 1; i++) {
        const n = i + nx * j + ne * k,
          s = D[n] < 0;
        if (s !== D[n + 1] < 0) q(S[n - nx - ne], S[n - ne], S[n], S[n - nx], s);
        if (s !== D[n + nx] < 0) q(S[n - ne - 1], S[n - 1], S[n], S[n - ne], s);
        if (s !== D[n + ne] < 0) q(S[n - 1 - nx], S[n - nx], S[n], S[n - 1], s);
      }
  const g = new T3.BufferGeometry();
  g.setAttribute('position', new T3.Float32BufferAttribute(P, 3));
  g.setAttribute('normal', new T3.Float32BufferAttribute(N, 3));
  g.setAttribute('teinte', new T3.Float32BufferAttribute(C, 3));
  g.setIndex(I);
  return g;
}
const teint = (g, c) => {
  const n = g.attributes.position.count,
    t = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) t.set(c, i * 3);
  g.setAttribute('teinte', new T3.BufferAttribute(t, 3));
  return g;
};
const matPeau = ({ c = '#ffffff', poil = 0, ride = 0, brille = 0, bord = '#ff7a5c', halo = 0.6, opt = {} } = {}) =>
  new T3.ShaderMaterial({
    // pelage, peau ridée, lèvres, dents
    uniforms: {
      uStudio: U.uStudio,
      uC: { value: new T3.Color(c) },
      uBord: { value: new T3.Color(bord) },
      uK: { value: new T3.Vector4(poil, ride, brille, halo) }
    },
    ...opt,
    vertexShader: `attribute vec3 teinte;varying vec3 vN,vV,vL,vT;void main(){vec4 m=modelMatrix*vec4(position,1.);vN=mat3(modelMatrix)*normal;vL=position;vT=teinte;vV=cameraPosition-m.xyz;gl_Position=projectionMatrix*viewMatrix*m;}`,
    fragmentShader: `uniform vec3 uC,uBord;uniform vec4 uK;varying vec3 vN,vV,vL,vT;${GL_COMMUN}
  float b3(vec3 p){return bruit(p.xy+p.z*vec2(.71,.37))*.5+bruit(p.yz*1.07+p.x*vec2(.31,.83)+7.)*.5;}
  vec3 bosse(vec3 p,vec3 n,float h){vec3 dx=dFdx(p),dy=dFdy(p),a=cross(dy,n),b=cross(n,dx);float d=dot(dx,a);return normalize(abs(d)*n-sign(d)*(dFdx(h)*a+dFdy(h)*b));}
  void main(){vec3 V=normalize(vV),n=normalize(vN);float h=0.,m=1.;
    if(uK.x>0.){float p=bruit(vec2((vL.x+vL.z*.7)*8.,vL.y*1.6+vL.z))*.6+bruit(vec2((vL.x-vL.z*.6)*19.,vL.y*3.2))*.4;h+=p*.055*uK.x;m*=.70+.60*p;}
    if(uK.y>0.){float a=abs(b3(vL*vec3(.50,1.25,.50))-.5)*2.,b=abs(b3(vL*vec3(1.5,2.9,1.5)+9.)-.5)*2.,r=smoothstep(0.,.15,a)*.62+smoothstep(0.,.24,b)*.38;h+=r*.15*uK.y;m*=mix(1.,.55+.45*r,uK.y)*(.90+.2*b3(vL*5.));}
    if(h>0.)n=bosse(-vV,n,h);
    float l=max(dot(n,normalize(vec3(-.4,.7,.6))),0.),f=pow(1.-max(dot(n,V),0.),3.);vec3 s=studio(reflect(-V,n));
    vec3 c=uC*vT*m*(.30+.78*l+uStudio*(.20-.16*n.y))+uBord*f*uK.w*(.35+.65*smoothstep(-.5,.7,n.y))*(.6+.4*m)+s*uK.z*(.05+.6*f);gl_FragColor=vec4(c,1.);}`
  });
function oeil(r, { iris = '#e6f53a', tour = '#4f9a14', blanc = '#fff6e6', taille = 0.8, fente = 1, lueur = 0.25 } = {}) {
  // globe : regarde vers +z ; uP ouvre la pupille
  const u = {
    uStudio: U.uStudio,
    uA: { value: new T3.Color(iris) },
    uB: { value: new T3.Color(tour) },
    uW: { value: new T3.Color(blanc) },
    uQ: { value: new T3.Vector4(taille, fente, 0.4, lueur) }
  };
  const m = new T3.Mesh(
    new T3.SphereGeometry(r, 40, 28),
    new T3.ShaderMaterial({
      uniforms: u,
      vertexShader: `varying vec3 vN,vV,vL;void main(){vec4 m=modelMatrix*vec4(position,1.);vN=mat3(modelMatrix)*normal;vL=position;vV=cameraPosition-m.xyz;gl_Position=projectionMatrix*viewMatrix*m;}`,
      fragmentShader: `uniform vec3 uA,uB,uW;uniform vec4 uQ;varying vec3 vN,vV,vL;${GL_COMMUN}void main(){vec3 V=normalize(vV),n=normalize(vN),q=normalize(vL);float a=q.z>0.?length(q.xy):2.,R=uQ.x;
      vec3 i=mix(uA,uB,smoothstep(R*.35,R,a))*(.80+.40*bruit(vec2(atan(q.y,q.x)*8.,a*4.)));i*=1.-.6*smoothstep(R*.82,R,a);
      float hy=R*.88,w=mix(.10,.74,uQ.z)*R,fe=abs(q.x)-w*max(0.,1.-pow(abs(q.y)/hy,2.)),ro=a-R*mix(.24,.72,uQ.z),pu=1.-smoothstep(-.012,.018,mix(ro,fe,uQ.y));
      vec3 c=mix(uW*(.80+.25*n.y),mix(i,vec3(.015,.01,.015),pu),1.-smoothstep(R-.03,R+.01,a));float l=.55+.5*max(dot(n,normalize(vec3(-.4,.7,.6))),0.);vec3 s=studio(reflect(-V,n));
      gl_FragColor=vec4(c*mix(l,1.,uQ.w)+max(s-1.1,0.)*.42,1.);}`
    })
  );
  m.pupille = u.uQ.value;
  return m;
}
const tard = f => {
    let o;
    const g = () => o ?? ((g.pret = true), (o = f()));
    return g;
  },
  aPreparer = []; // construit au premier besoin, ou pendant l'accueil
const relie = (m, a, b, r = 1) => {
  m.position.copy(a);
  _a.copy(b).sub(a);
  const l = _a.length() || 0.001;
  m.quaternion.setFromUnitVectors(_o.set(0, 1, 0), _a.divideScalar(l));
  m.scale.set(r, l, r);
}; // étire un cylindre unité de a vers b
const surPlan = (x, y, axe, v, out) => {
  _d.set((x / larg) * 2 - 1, 1 - (y / haut) * 2, 0.5)
    .unproject(cam)
    .sub(cam.position)
    .normalize();
  const t = (v - cam.position[axe]) / _d[axe];
  return out.copy(cam.position).addScaledVector(_d, t);
}; // point du plan axe=v sous le pixel
const vers3 = (m, dir) => {
  m.quaternion.setFromUnitVectors(_o.set(0, 0, 1), dir);
};
const RABAT = -TAU / 4;
function champOmbre(r = 19, loin = 70) {
  const c = lampe.shadow.camera;
  if (c.right === r && c.far === loin) return;
  Object.assign(c, { left: -r, right: r, top: r, bottom: -r, far: loin });
  c.updateProjectionMatrix();
} // surface couverte par les ombres

/* ========== 21. Le chat ========== */
const rChat = racine('chat');
/* le carrelage, en bas */
const dalles = new T3.Mesh(
  new T3.PlaneGeometry(190, 60),
  matDecor(
    `uniform sampler2D uCra;uniform float uChoc;void main(){vec2 p=vM.xz+vec2(0.,1.5);vec2 q=mat2(.7071,.7071,-.7071,.7071)*p/7.5;vec2 f=abs(fract(q)-.5),c0=floor(q);float dm=mod(c0.x+c0.y,2.),j=smoothstep(.488,.494,max(f.x,f.y));
  vec3 c=mix(vec3(.985,.800,.850),vec3(.800,.415,.520),dm)*(.90+.12*bruit(p*.6)+.05*bruit(p*9.));c=mix(c,vec3(.60,.28,.37),j);vec3 V=normalize(vV),s=studio(reflect(-V,vec3(0.,1.,0.)));c=c*.94+s*.10*(1.-j);
  if(uChoc>0.){vec4 k=texture2D(uCra,p/24.+.5);c=mix(c,vec3(.24,.07,.12),k.r*uChoc);c+=vec3(.4,.2,.16)*k.g*uChoc;c*=1.-.35*uChoc*exp(-dot(p,p)*.06);}
  gl_FragColor=vec4(c,1.)*uVoile;}`,
    { uCra: { value: texCra }, uChoc: { value: 0 } },
    { depthWrite: false }
  )
);
dalles.rotation.x = RABAT;
dalles.position.set(0, -200, 14);
dalles.renderOrder = -2;
dalles.visible = false;
rChat.add(dalles);
const ombreSol = new T3.Mesh(new T3.PlaneGeometry(120, 60), new T3.ShadowMaterial({ color: 0x6a2438, opacity: 0.5 }));
ombreSol.rotation.x = RABAT;
ombreSol.receiveShadow = true;
ombreSol.visible = false;
ombreSol.renderOrder = -1;
rChat.add(ombreSol);
const NOIRC = [0.105, 0.072, 0.115];
const chat = tard(() => {
  const g = new T3.Group(),
    tete = new T3.Group(),
    peau = matPeau({ poil: 1, halo: 0.85 }),
    rose = matPeau({ c: '#ff8f9d', brille: 0.35, halo: 0.2 });
  const pavillon = (a, y, z) => boudin(a, y, z, [2.75, 2.7, 1.7], [3.75, 5.7, 0.7], 1.0, 0.1);
  bloc(
    tete,
    sculpte(
      (x, y, z) => {
        const a = Math.abs(x);
        let d = oeuf(x, y, z, 4.75, 3.85, 3.8);
        d = unit(d, boule3(a - 2.5, y + 1.15, z - 1.5, 2.15), 1.6);
        d = unit(d, oeuf(a - 0.92, y + 1.5, z - 3.65, 1.2, 0.92, 0.95), 0.5);
        d = unit(d, boule3(x, y + 2.45, z - 3.0, 0.85), 0.7);
        d = unit(d, boudin(a, y, z, [2.5, 1.9, 0.1], [3.85, 6.25, -0.35], 1.85, 0.16), 0.9);
        d = creuse(d, pavillon(a, y, z), 0.35);
        return creuse(d, oeuf(a - 1.9, y - 0.4, z - 4.25, 1.3, 1.1, 1.05), 0.5);
      },
      [-6.2, 6.2, -4.6, 7, -4.6, 5.4],
      0.4,
      (x, y, z) => {
        const k = lisse(0.32, 0.02, pavillon(Math.abs(x), y, z));
        return [mele(NOIRC[0], 0.8, k), mele(NOIRC[1], 0.3, k), mele(NOIRC[2], 0.34, k)];
      }
    ),
    peau,
    0,
    0,
    0
  );
  bloc(
    tete,
    sculpte(
      (x, y, z) => unit(boudin(x, y, z, [-0.32, 0.12, 0], [0.32, 0.12, 0], 0.24, 0.24), boule3(x, y + 0.18, z, 0.2), 0.25),
      [-1, 1, -0.8, 0.8, -0.6, 0.6],
      0.14
    ),
    rose,
    0,
    -0.72,
    4.55
  );
  for (const s of [-1, 1])
    for (let i = 0; i < 3; i++) {
      const m = bloc(tete, new T3.CylinderGeometry(0.018, 0.045, 4.6, 5), craie, s * 3.7, -1.35 - 0.42 * (i - 1), 4.0);
      m.castShadow = false;
      m.rotation.set(0, 0, s * (-TAU / 4 - 0.18 * (i - 1)));
      m.rotation.y = -s * 0.35;
    }
  const yeux = [-1, 1].map(s => {
    const p = new T3.Group(),
      o = oeil(1.36),
      l = new T3.Mesh(teint(new T3.SphereGeometry(1.46, 28, 14, 0, TAU, 0, TAU / 4), NOIRC), peau);
    p.position.set(s * 1.88, 0.42, 2.86);
    p.add(o, l);
    tete.add(p);
    l.rotation.z = -s * 0.16;
    return { o, l };
  });
  const corps = bloc(
    g,
    sculpte(
      (x, y, z) =>
        unit(
          unit(oeuf(x, y + 9, z + 3, 5.6, 7, 5), oeuf(x, y + 4.5, z, 3.6, 3.6, 3.2), 2),
          boule3(x, y + 2.5, z - 0.4, 2.6),
          1.5
        ),
      [-6.4, 6.4, -16.4, 1, -8.6, 4],
      0.75,
      () => NOIRC
    ),
    peau,
    0,
    0,
    0
  );
  const patte = new T3.Mesh(
    sculpte(
      (x, y, z) => {
        let d = oeuf(x, y, z, 1.62, 1.15, 1.95);
        for (const t of [-1.08, -0.37, 0.37, 1.08])
          d = unit(d, oeuf(x - t, y + 0.22, z - 1.62 + Math.abs(t) * 0.38, 0.54, 0.58, 0.66), 0.2);
        return unit(d, boudin(x, y, z, [0, 0.2, -0.6], [0, 1.1, -3.4], 1.15, 1.2), 0.8);
      },
      [-2.4, 2.4, -1.8, 3, -5, 2.9],
      0.27,
      () => NOIRC
    ),
    peau
  );
  patte.castShadow = true;
  const bras = new T3.Mesh(teint(new T3.CylinderGeometry(1.15, 1.75, 1, 20, 1).translate(0, 0.5, 0), NOIRC), peau);
  bras.castShadow = true;
  const queue = bloc(
    g,
    teint(
      new T3.TubeGeometry(
        new T3.CatmullRomCurve3(
          [
            [0, -10, 0],
            [3.6, -7, -0.5],
            [5.2, -2, -1],
            [4.2, 3, -1],
            [5.4, 7.4, -1],
            [7.8, 7.2, -1]
          ].map(p => new V3(...p))
        ),
        40,
        0.95,
        12
      ),
      NOIRC
    ),
    peau,
    1.6,
    -1,
    -3.6
  );
  bloc(queue, teint(new T3.SphereGeometry(0.95, 16, 12), NOIRC), peau, 7.8, 7.2, -1);
  g.add(tete);
  g.visible = patte.visible = bras.visible = false;
  rChat.add(g, patte, bras);
  return { g, tete, yeux, corps, patte, bras, queue, cligne: 0, regard: new V3(0, 0, 30) };
});
aPreparer.push(chat);
const planche = tard(() => {
  const g = new T3.Group(),
    m = matPeau({ c: '#ffc2d0', brille: 0.45, halo: 0.25, bord: '#ffffff' });
  bloc(g, teint(new T3.BoxGeometry(90, 2.2, 30), [1, 1, 1]), m, 0, -1.1, -15);
  const b = bloc(g, teint(new T3.CylinderGeometry(1.1, 1.1, 90, 24), [1, 1, 1]), m, 0, -1.1, 0);
  b.rotation.z = TAU / 4;
  for (const c of g.children) c.castShadow = true;
  g.visible = false;
  rChat.add(g);
  return g;
}); // plateau de table, bord avant en z = 0
aPreparer.push(planche);
function casseAuSol(s, { coupes = 8, coups = 6, v = 1 } = {}) {
  // le téléphone porté par une scène (rot, pos) redevient des morceaux libres, et éclate
  for (const m of morceaux) {
    m.p.applyQuaternion(s.rot).add(s.pos);
    m.q.premultiply(s.rot);
  }
  s.rot = null;
  s.pos.set(0, 0, 0);
  tel.rotation.set(0, 0, 0);
  tel.position.set(0, 0, 0);
  tel.updateMatrixWorld();
  for (const m of morceaux) {
    m.pose();
    m.mesh.updateMatrixWorld();
  }
  for (let i = 0; i < coups; i++) {
    const m = choix(morceaux);
    impact(m, m.cx, m.cy, 1.1);
  }
  coupeAuHasard(coupes);
  blesseApplis(() => (Math.random() < 0.42 ? 1 : 0));
  bulleT = null;
  for (const m of morceaux) {
    m.libre = true;
    m.v.set((m.p.x * 2.2 + alea(-7, 7)) * v, alea(5, 19) * v, (m.p.z * 2 + alea(-5, 8)) * v);
    m.w.set(alea(-9, 9), alea(-9, 9), alea(-9, 9)).multiplyScalar(v);
    for (let i = 0; i < 3; i++) eclatVerre(m, m.cx, m.cy, alea(0.3, 0.8), 1.25 * v);
  }
  composants(_o.set(0, -3, 0).clone(), (22 * v) | 0, 1.15 * v);
  for (let i = 0; i < 24 * v; i++) {
    const a = alea(TAU),
      q = alea(6, 20) * v;
    flamme(
      fumees,
      _a.set(Math.cos(a) * 1.5, -4.2, Math.sin(a) * 1.5),
      _b.set(Math.cos(a) * q, alea(1, 6), Math.sin(a) * q * 0.6),
      alea(1.5, 3.4),
      alea(0.7, 1.7)
    );
  }
}
SCENES.chat = {
  BORD: 6.4,
  Y: -3.2,
  racine: rChat,
  murZ: -26,
  prise: [0.22, 0.78],
  get seul() {
    return this.ph !== 'table';
  },
  set seul(v) {},
  entre() {
    const c = chat(),
      t = planche();
    this.c = c;
    this.t = t;
    this.ph = 'table';
    this.tps = 0;
    this.z = -0.4;
    this.x = 0;
    this.lacet = alea(-0.05, 0.05);
    this.coups = 0;
    this.th = 0;
    this.om = 0;
    this.chu = 0;
    this.monte = 0;
    this.pos = new V3();
    this.rot = new T3.Quaternion();
    this.main = new V3(3, this.Y + 1, -11);
    this.but = new V3();
    this.oeilJ = 1.2;
    this.etir = 0;
    c.g.visible = c.patte.visible = c.bras.visible = t.visible = ombreSol.visible = true;
    c.corps.visible = c.queue.visible = true;
    c.g.scale.setScalar(1);
    dalles.material.uniforms.uChoc.value = 0;
    champOmbre(28, 110);
    son.miaule(1);
  },
  debut(d) {
    d.pousse = 0;
  },
  bouge(d, ax, ay) {
    if (this.ph !== 'table') return;
    const a = surPlan(ax, ay, 'y', this.Y + 1.1, _a).clone(),
      b = surPlan(d.x, d.y, 'y', this.Y + 1.1, _b),
      dz = b.z - a.z;
    if (dz < -0.02) {
      d.pousse = Math.max(0, d.pousse + dz * 0.5);
      return;
    }
    if (d.pousse > 2.5 || Math.abs(b.x - this.x) > L / 2 + 2.6 || b.z < this.z - H / 2 - 5) return;
    if (!d.pousse) {
      this.coups++;
      son.miaule(0);
      const m = ['Gentil minou', 'Pas toi', 'Non. Non non non', 'On était amis'][this.coups - 1];
      if (m) dire(m, 0.8);
      vibre(10);
    }
    if (!this.occupe) {
      this.occupe = true;
      consigne('');
    }
    const p = Math.min(dz * 0.3, 2.6 - d.pousse);
    d.pousse += p * 1.02;
    this.z += p;
    this.x += (b.x - a.x) * 0.08;
    this.lacet -= (b.x - this.x) * p * 0.016;
    this.etir = 1;
    if (T - (this.fr || 0) > 0.12) {
      this.fr = T;
      son.frotte(p);
    }
  },
  maj(reel, dt) {
    this.tps += dt;
    const c = this.c,
      Y = this.Y,
      B = this.BORD,
      d = [...doigts.values()].find(d => d.mode === 'scene');
    this.monte = mele(this.monte, 0, 1 - Math.exp(-dt * 7));
    let yT = Y - this.monte * 22;
    if (this.ph === 'table') {
      if (d) surPlan(d.x, d.y, 'y', Y + 1.1, this.but);
      else this.but.set(3.4, Y + 1, -9.5);
      const tap = d ? 0 : Math.max(0, Math.sin(this.tps * 5)) * Math.max(0, Math.sin(this.tps * 0.9)) * 0.9;
      const sur = Math.abs(this.but.x - this.x) < L / 2 + 1 && Math.abs(this.but.z - this.z) < H / 2 + 1.2;
      this.but.x = borne(this.but.x, -8, 8);
      this.but.z = borne(this.but.z, -14, B + 1);
      this.but.y = yT + 0.95 + (sur ? EP : 0) + tap + (d && d.pousse > 2.5 ? 1.6 : 0);
      this.main.lerp(this.but, 1 - Math.exp(-dt * 16));
      const lim = this.z - (B - 1.5);
      this.rot.setFromEuler(new T3.Euler(RABAT, 0, this.lacet + 0));
      this.pos.set(this.x, yT + EP / 2 + 0.02, this.z);
      if (lim > 0) {
        const k = lim * 0.03 * (1 + Math.sin(this.tps * 9));
        this.rot.premultiply(_q.setFromAxisAngle(_a.set(1, 0, 0), k));
      }
      avance(lisse(-1, B, this.z) * 0.6);
      if (this.z > B + 0.12) {
        this.ph = 'bascule';
        this.tps = 0;
        this.om = 0.6;
        c.corps.visible = true;
        dire('Regarde-moi', 0.7);
      }
    } else if (this.ph === 'bascule') {
      this.om += (1.6 + this.th * 13) * dt;
      this.th += this.om * dt;
      const s = this.z - B + this.th * this.th * 1.6,
        q = this.th;
      this.pos.set(this.x, yT + (EP / 2) * Math.cos(q) - s * Math.sin(q), B + s * Math.cos(q) + (EP / 2) * Math.sin(q));
      this.rot.setFromEuler(new T3.Euler(RABAT + q, 0, this.lacet));
      if (q > 1.15) {
        this.ph = 'chute';
        this.tps = 0;
        son.siffle(70);
      }
    } else if (this.ph === 'chute') {
      this.om = mele(this.om, 3.4, dt * 4);
      this.th += this.om * dt;
      const t = 0.12 + this.tps * 0.62;
      this.chu = 490 * t * t - 7;
      this.pos.multiplyScalar(Math.exp(-dt * 5));
      this.rot.setFromEuler(new T3.Euler(RABAT + this.th, 0, this.lacet));
      mesure(Math.max(0, 74 - Math.round(this.chu)) + ' cm');
      yT = Y + Math.max(0, this.chu);
      vitesseL = 0.5;
      this.main.y = yT + 2;
      const y = -4.8 - Math.max(0, 74 - this.chu);
      dalles.position.y = y;
      voile(dalles, 1, 30);
      if (this.chu >= 74) this.choc();
    } else if (this.ph === 'sol') this.fouille(dt);
    if (this.ph !== 'sol') {
      this.t.position.set(0, yT, B);
      ombreSol.position.set(0, yT + 0.03, B - 15);
      ombreSol.scale.set(1, 0.5, 1);
      c.g.position.set(0, yT + 5.6, -13.5);
      const p = this.main;
      c.patte.position.copy(p);
      c.patte.rotation.set(-0.12, (p.x - 3) * -0.05, 0);
      relie(c.bras, _a.set(3.2, yT + 1.6, -13).clone(), _b.set(p.x * 1.02, p.y + 0.75, p.z - 2.1).clone());
    }
    this.regarde(dt, d);
  },
  regarde(dt, d) {
    const c = this.c;
    this.oeilJ -= dt;
    let v; // il suit sa patte, puis il te fixe
    if (this.ph === 'table') {
      if (d && d.pousse > 0 && d.pousse < 2.5) this.oeilJ = 0.05;
      v =
        this.oeilJ < -0.25 || (!d && this.coups)
          ? _b.copy(cam.position)
          : this.coups
            ? _b.copy(this.main)
            : _b.copy(cam.position);
      if (this.oeilJ < -0.25 && this.oeilJ > -0.3) this.cl = 0.32;
      if (this.coups && d && this.oeilJ > 0) v = _b.copy(this.pos).setZ(this.z + 4);
    } else if (this.ph === 'sol') v = this.tps < 1.55 ? _b.set(0, -5, 2) : _b.copy(cam.position);
    else v = _b.copy(this.pos);
    c.regard.lerp(v, 1 - Math.exp(-dt * 11));
    c.g.updateMatrixWorld();
    const t = c.tete;
    _a.copy(c.regard);
    c.g.worldToLocal(_a).sub(t.position).normalize();
    const ry = Math.atan2(_a.x, _a.z),
      rx = -Math.asin(borne(_a.y, -1, 1));
    t.rotation.set(
      borne(rx * 0.62 + 0.02, -0.5, 0.75),
      borne(ry * 0.6, -0.6, 0.6),
      Math.sin(T * 0.7) * 0.03 + (this.ph === 'sol' && this.tps > 1.55 ? 0.13 : 0)
    );
    t.updateMatrixWorld();
    this.cl = Math.max(0, (this.cl || 0) - dt);
    if (Math.random() < dt * 0.22) this.cl = 0.2;
    const ferme = this.cl > 0 ? Math.sin(borne(this.cl / 0.2) * Math.PI) : 0,
      pres = this.ph === 'table' ? lisse(0, this.BORD, this.z) : 1;
    for (const { o, l } of c.yeux) {
      _a.copy(c.regard);
      o.parent.worldToLocal(_a).normalize();
      _a.x = borne(_a.x, -0.34, 0.34);
      _a.y = borne(_a.y, -0.3, 0.3);
      _a.z = Math.sqrt(Math.max(0.2, 1 - _a.x * _a.x - _a.y * _a.y));
      vers3(o, _a.normalize());
      o.pupille.z = mele(o.pupille.z, 0.12 + 0.62 * pres, 1 - Math.exp(-dt * 5));
      l.rotation.x = mele(-0.42, 0.98, ferme);
    }
    c.queue.rotation.z = Math.sin(T * 1.3) * 0.1;
    c.queue.rotation.y = Math.sin(T * 0.9) * 0.25;
    c.tete.position.y = Math.sin(T * 1.6) * 0.08;
  },
  choc() {
    this.ph = 'sol';
    this.tps = 0;
    vitesseL = 0;
    solY = -4.8;
    dalles.position.y = -4.8;
    const c = this.c;
    c.g.visible = c.patte.visible = c.bras.visible = this.t.visible = false;
    ombreSol.position.set(0, -4.77, 3);
    ombreSol.scale.set(1, 0.5, 1);
    mesure('');
    son.ecrase();
    casseAuSol(this, { coupes: 7, v: 0.85 });
    cratere();
    dalles.material.uniforms.uChoc.value = 1;
    const x = larg / 2,
      y = haut * (larg < haut ? 0.62 : 0.6);
    fige(0.12);
    ralentis(0.22, 0.6);
    secousse(1);
    eclair(0.35);
    zoom = 0.05;
    vibre([60, 30, 90]);
    grosCoup(x, y);
  },
  fouille(dt) {
    const c = this.c,
      t = this.tps; // il descend constater les dégâts
    if (t > 0.75) {
      const k = 0.6,
        u = borne((t - 0.75) / 0.3),
        y = -4.8 + 16.2 * k + (1 - u) * (1 - u) * 22,
        e = u < 1 ? 1 : 1 + 0.1 * Math.sin(borne((t - 1.05) / 0.35) * Math.PI);
      if (!c.g.visible) {
        c.g.visible = true;
        c.regard.set(0, -5, 2);
      }
      c.g.scale.set(k * e, k / e, k * e);
      c.g.position.set(0, -4.8 + (y + 4.8) / e, -9.5);
      if (u >= 1 && !this.pose) {
        this.pose = 1;
        son.pof();
        secousse(0.12);
      }
      if (t > 1.55 && !this.mi) {
        this.mi = 1;
        son.miaule(1);
        this.cl = 0.35;
      }
    }
    if (t > 2.7) {
      this.pose = this.mi = 0;
      finScene();
    }
  },
  cadre(p) {
    return this.ph === 'sol'
      ? { h: p ? 0.42 : 0.52, x: 0.5, y: p ? 0.56 : 0.6, rx: 0, ry: 0, rz: 0, px: 0.34 }
      : this.ph === 'chute'
        ? { h: p ? 0.42 : 0.52, x: 0.5, y: p ? 0.52 : 0.55, rx: 0, ry: 0, rz: 0, px: 0.36 }
        : { h: p ? 0.395 : 0.5, x: p ? 0.5 : 0.56, y: p ? 0.545 : 0.55, rx: 0, ry: 0, rz: 0, px: 0.62 };
  },
  sort() {
    const c = this.c;
    this.pose = this.mi = 0;
    c.patte.visible = c.bras.visible = c.g.visible = this.t.visible = ombreSol.visible = false;
    voile(dalles, 0, 12);
    champOmbre();
    vitesseL = 0;
    this.rot = null;
  }
};

/* ========== 22. La lave : on le descend au bout de ses fils ========== */
const rLave = racine('lave'),
  NIVEAU = -7.3,
  HAUTL = 2.7,
  CONTACT = HAUTL - H / 2 - NIVEAU; // niveau de la lave ; hauteur de départ ; descente avant de toucher
const laveM = new T3.Mesh(
  new T3.PlaneGeometry(150, 110),
  matDecor(
    `uniform float uPl,uOnde;
vec2 vo(vec2 p){vec2 n=floor(p),f=fract(p);float a=9.,c=9.;for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){vec2 g=vec2(float(i),float(j)),o=vec2(h2(n+g),h2(n+g+7.3));o=.5+.42*sin(uT*.25+6.283*o);float d=length(g+o-f);if(d<a){c=a;a=d;}else if(d<c)c=d;}return vec2(a,c-a);}
void main(){vec2 p=vM.xz,fl=p+vec2(uT*.10,-uT*.30),q=fl*.20+vec2(bruit(fl*.22),bruit(fl*.22+9.))*1.5,v=vo(q);float fi=bruit(fl*1.7)*.6+bruit(fl*4.3)*.4,d=length(max(abs(p)-vec2(3.55,.42),0.)),ch=exp(-d*mix(1.2,.32,uPl))*uPl;
  float on=sin(d*1.5-uOnde*8.)*exp(-d*.09-uOnde*1.1),cr=smoothstep(.012,.012+mix(.15,.62,ch),v.y+(fi-.5)*.12-abs(on)*.16);vec3 cro=vec3(.066,.028,.024)*(.45+fi)+vec3(.55,.10,.02)*ch*.8;
  vec3 feu=mix(vec3(1.,.25,.02),vec3(1.,.83,.38),clamp(ch*1.4+(1.-smoothstep(0.,.11,v.y))*.55,0.,1.))*(1.12+.16*sin(uT*1.1+q.x*3.+q.y));vec3 c=mix(feu,cro,cr);c+=vec3(1.,.55,.15)*exp(-d*2.6)*1.15*uPl;c+=vec3(.55,.16,.03)*max(on,0.)*.8;
  c=mix(vec3(.17,.052,.024),c,smoothstep(-50.,-7.,p.y)*.94+.06);gl_FragColor=vec4(c,1.)*uVoile;}`,
    { uPl: { value: 0 }, uOnde: { value: 9 } }
  )
);
laveM.rotation.x = RABAT;
laveM.position.y = NIVEAU;
laveM.renderOrder = 1;
laveM.visible = false;
rLave.add(laveM);
function carbonise() {
  sombre();
  for (let i = 0; i < 64; i++) {
    const x = alea(-L / 2, L / 2),
      y = alea(-H / 2, H / 2),
      r = alea(1, 2.4),
      d = gM.createRadialGradient(x, y, 0, x, y, r);
    d.addColorStop(0, `rgba(0,255,0,${alea(0.1, 0.34)})`);
    d.addColorStop(1, 'rgba(0,255,0,0)');
    gM.fillStyle = d;
    gM.beginPath();
    gM.arc(x, y, r, 0, TAU);
    gM.fill();
  }
  texM.needsUpdate = true;
}
SCENES.lave = {
  racine: rLave,
  murZ: -60,
  prise: [0.25, 0.9],
  get pendu() {
    return this.ph !== 'fond';
  },
  entre() {
    this.d = this.but = this.t = this.t2 = this.mots = 0;
    this.ph = 'haut';
    this.pos = new V3(0, HAUTL, 0);
    this.rot = new T3.Quaternion();
    montre(laveM);
    laveM.material.uniforms.uPl.value = 0;
    laveM.material.uniforms.uOnde.value = 9;
  },
  bouge(d, ax, ay) {
    if (this.ph !== 'haut') return;
    if (!this.occupe) {
      this.occupe = true;
      consigne('');
    }
    this.but = borne(this.but + (d.y - ay) * cmParPx * (this.d > CONTACT ? 0.48 : 0.95), 0, 12);
  },
  maj(reel, dt) {
    this.t += dt;
    const u = laveM.material.uniforms,
      tenu = [...doigts.values()].some(d => d.mode === 'scene'),
      reste = H + CONTACT - this.d;
    u.uOnde.value += dt;
    if (this.ph === 'haut') {
      if (!tenu) this.but = mele(this.but, Math.min(this.d, CONTACT + 0.4), 1 - Math.exp(-dt * 1.2));
      this.d = mele(this.d, this.but, 1 - Math.exp(-dt * (this.d > CONTACT ? 2.4 : 7)));
      if (this.d > H * 0.5) {
        this.ph = 'coule';
        this.seul = true;
        consigne('');
      }
    } else if (this.ph === 'coule') {
      this.d += dt * (reste > 5.4 ? 4.6 : reste > 4.3 ? 0.62 : 3.6);
      if (reste < 7 && !E.pouce) {
        E.pouce = 1;
        E.mot = '';
        bulleT = null;
        vols = [];
        dessineEcran();
        son.ton(660, 660, 0.12, 0.2, 'triangle');
        son.ton(990, 990, 0.2, 0.2, 'triangle', 0.1);
      }
      if (reste <= 0) this.engloutit();
    } else if ((this.t2 += dt) > 1.15) {
      for (const m of morceaux) m.p.add(this.pos);
      E.pouce = 0;
      finScene();
      return;
    }
    if (E.pouce) {
      U.uGlitch.value = 0;
      for (const l of lignesMortes) l.w = 0;
    }
    const k = lisse(CONTACT - 0.3, CONTACT + 0.8, this.d),
      y = NIVEAU - (this.pos.y = HAUTL - this.d),
      vif = this.ph !== 'fond';
    this.pos.x = Math.sin(this.t * 0.9) * 0.1 * (1 - k);
    this.rot.setFromEuler(new T3.Euler(-0.03, 0.1 * Math.sin(this.t * 0.5) * (1 - k * 0.6), Math.sin(this.t * 0.8) * 0.015));
    u.uPl.value = mele(u.uPl.value, vif ? 0.3 + 0.7 * k : 0.55, 1 - Math.exp(-dt * 4));
    U.uFonte.value.set(0, NIVEAU, vif ? k : 0, 0);
    U.uFeu.value.set(0, y, vif ? 0.55 + (E.pouce ? 0.1 : 0.95) * k : 0, 0);
    if (k > 0 && vif) U.uBraise.value = 1.2;
    avance((this.d / (H + CONTACT)) * 0.92);
    son.nappe('lave', 0.1 + 0.1 * k, 230, 0.13, 43);
    son.nappe('grille', vif ? 0.34 * k : 0, 3600);
    if (Math.random() < dt * 1.6) son.bulleLave();
    const m = ['Il fait chaud, non ?', 'Aïe aïe aïe', 'Pas les photos', 'C’est tiède, en fait'][this.mots];
    if (m && this.d > [1, CONTACT + 0.2, CONTACT + 3, CONTACT + 5.6][this.mots]) {
      this.mots++;
      dire(m, 0.85);
      if (this.mots === 2) {
        u.uOnde.value = 0;
        vibre([30, 30, 60]);
        const c = ecranDe(_a.set(0, NIVEAU, 1));
        gerbe(c.x, c.y, 18, 1);
      }
    }
    if (k > 0 && vif) {
      if (!E.pouce) blesseApplis(c => (c.y < y + 0.35 ? 1 : 0));
      this.fl = (this.fl || 0) + dt * (E.pouce ? 15 : 52) * k;
      while (this.fl > 1) {
        this.fl--;
        const x = alea(-3.7, 3.7);
        flamme(
          feux,
          _a.set(x, NIVEAU + 0.1, alea(0.2, 0.9)),
          _b.set(alea(-1.2, 1.2), alea(5, 12), alea(0, 2)),
          alea(0.6, 1.5),
          alea(0.32, 0.7)
        );
        if (Math.random() < 0.25) flamme(fumees, _a, _b.set(alea(-1, 1), alea(5, 9), 1), alea(1.1, 2), alea(1, 1.9));
      }
      if (Math.random() < dt * 9) {
        const c = ecranDe(_a.set(alea(-3.6, 3.6), NIVEAU, 0.8));
        gerbe(c.x, c.y, 4, 0.7);
        son.crepite();
        vibre(6);
      }
      if (!E.pouce && Math.random() < dt * 2.2) {
        const q = morceaux[0];
        impact(q, alea(-3, 3), borne(y + alea(0.8, 3), -H / 2, H / 2), 0.35);
        son.givre();
      }
      secousse(dt * 0.5 * k);
    }
  },
  engloutit() {
    this.ph = 'fond';
    this.t2 = 0;
    const u = laveM.material.uniforms;
    u.uOnde.value = 0;
    for (let i = 0; i < 44; i++) {
      const a = alea(TAU),
        v = alea(2, 9);
      flamme(
        i % 4 ? feux : fumees,
        _a.set(alea(-3.4, 3.4), NIVEAU + 0.2, alea(-0.4, 1)),
        _b.set(Math.cos(a) * v, alea(5, 19), Math.sin(a) * v * 0.5),
        alea(1, 2.8),
        alea(0.45, 1.1)
      );
    }
    son.glou();
    apres(0.12, () => son.glou());
    apres(0.26, () => son.glou());
    son.ton(110, 30, 0.9, 1.1, 'sine', 0, 0, 0.4);
    son.nappe('grille', 0, 3600);
    carbonise();
    const c = ecranDe(_a.set(0, NIVEAU, 1));
    gerbe(c.x, c.y, 26, 1.2);
    secousse(0.5);
    eclair(0.2);
    vibre([60, 40, 120]);
    grosCoup(c.x, c.y - 70);
  },
  cadre: p =>
    p
      ? { h: 0.445, x: 0.5, y: 0.482, rx: 0, ry: 0, rz: 0, px: 0.4 }
      : { h: 0.56, x: 0.57, y: 0.44, rx: 0, ry: 0, rz: 0, px: 0.36 },
  sort() {
    E.pouce = 0;
    voile(laveM, 0, 7);
    son.nappe('lave', 0, 230, 0, 43);
    son.nappe('grille', 0, 3600);
  }
};

/* ========== 23. La raclette : une nappe de fromage simulée, épaisseur par épaisseur ========== */
const rRacl = racine('raclette');
const FX = 64,
  FY = 132,
  FL = L + 2.2,
  FHT = H + 5.6,
  FBAS = -H / 2 - 4.5; // grille posée devant l'écran, ligne 0 en bas
const fromage = tard(() => {
  const h = new Float32Array(FX * FY),
    t = new Uint16Array(FX * FY),
    tex = new T3.DataTexture(t, FX, FY, T3.RedFormat, T3.HalfFloatType);
  tex.minFilter = tex.magFilter = T3.LinearFilter;
  tex.needsUpdate = true;
  const mob = new Float32Array(FX * FY),
    b = [];
  for (let i = 0; i < 9; i++) b.push([alea(0.3, 1.4), alea(TAU), alea(0.55, 1)]);
  for (let y = 0; y < FY; y++)
    for (let x = 0; x < FX; x++) {
      let s = 0;
      for (const [f, p, a] of b) s += a * Math.sin(x * f * 0.62 + p + y * 0.018 * f);
      mob[y * FX + x] = borne(1 + s * 0.23, 0.35, 1.9);
    }
  const gouttes = [];
  for (let x = 11; x < FX - 9; x += alea(6, 10)) gouttes.push(x | 0);
  const cible = new Int8Array(FX),
    bas = new Int16Array(FX),
    hautC = new Int16Array(FX);
  for (let x = 0; x < FX; x++) {
    const q = Math.abs((x + 0.5) / FX - 0.5) * FL,
      c = Math.max(0, q - L / 2 + R),
      y = H / 2 - R + Math.sqrt(Math.max(0, R * R - c * c));
    bas[x] = Math.round(((-y - FBAS) / FHT) * FY);
    hautC[x] = Math.round(((y - FBAS) / FHT) * FY) - 1;
  } // contour arrondi du téléphone, colonne par colonne
  for (let x = 0; x < FX; x++) {
    const g = gouttes.reduce((a, b) => (Math.abs(b - x) < Math.abs(a - x) ? b : a));
    cible[x] = Math.sign(g - x);
  }
  const nappe = new T3.Mesh(
    new T3.PlaneGeometry(FL, FHT, FX >> 1, FY >> 1),
    new T3.ShaderMaterial({
      uniforms: { uStudio: U.uStudio, uH: { value: tex } },
      transparent: true,
      premultipliedAlpha: true,
      depthWrite: false,
      vertexShader: `uniform sampler2D uH;varying vec2 vU;varying vec3 vV,vP;void main(){vU=uv;vP=position;vec3 p=position;p.z+=texture2D(uH,uv).r*.95;vec4 m=modelMatrix*vec4(p,1.);vV=cameraPosition-m.xyz;gl_Position=projectionMatrix*viewMatrix*m;}`,
      fragmentShader: `uniform sampler2D uH;varying vec2 vU;varying vec3 vV,vP;${GL_COMMUN}void main(){float h=texture2D(uH,vU).r;vec2 e=vec2(${(1.25 / FX).toFixed(5)},${(1.25 / FY).toFixed(5)});float hx=texture2D(uH,vU+vec2(e.x,0.)).r-texture2D(uH,vU-vec2(e.x,0.)).r,hy=texture2D(uH,vU+vec2(0.,e.y)).r-texture2D(uH,vU-vec2(0.,e.y)).r;
      float g=bruit(vP.xy*2.1+vec2(0.,h*2.))-.5;vec3 n=normalize(vec3(-hx*2.7,-hy*2.7,1.)+vec3(g,bruit(vP.yx*2.3)-.5,0.)*.22),V=normalize(vV);float a=smoothstep(.035,.10,h),l=max(dot(n,normalize(vec3(-.4,.7,.6))),0.);
      vec3 c=mix(vec3(1.,.90,.55),vec3(1.,.74,.22),smoothstep(.08,.55,h));c=mix(c,vec3(.90,.50,.12),.5*smoothstep(.56,.80,bruit(vP.xy*.9+3.)*.7+bruit(vP.xy*3.1)*.3)*smoothstep(.2,.5,h));c*=.58+.62*l;c+=vec3(.22,.09,0.)*(1.-l);
      vec3 s=studio(reflect(-V,n));c+=s*(.05+.9*pow(1.-max(dot(n,V),0.),4.))*.55+max(s-1.4,0.)*.24;float o=texture2D(uH,vU+vec2(-.022,.013)).r,om=.46*smoothstep(.03,.34,o)*(1.-a)*step(${((-H / 2 - FBAS) / FHT).toFixed(4)},vU.y);gl_FragColor=vec4(c*a,a+om);}`
    })
  );
  nappe.position.set(0, FBAS + FHT / 2, EP / 2 + 0.05);
  nappe.renderOrder = 2;
  nappe.visible = false;
  nappe.frustumCulled = false;
  tel.add(nappe);
  const p = new T3.Group(),
    fonteP = matPeau({ c: '#2b2328', brille: 0.5, halo: 0.6 });
  bloc(
    p,
    sculpte(
      (x, y, z) => {
        let d = creuse(cube3(x, y, z, 3.7, 1.05, 3.7, 0.85), cube3(x, y - 1.1, z, 3.25, 1.6, 3.25, 0.7), 0.25);
        d = unit(d, cube3(x, y - 0.95, z - 3.75, 0.95, 0.28, 0.75, 0.25), 0.5);
        return unit(d, boudin(x, y, z, [3.6, 0.5, 0], [7.4, 1.4, 0], 0.42, 0.55), 0.6);
      },
      [-4.5, 8.4, -1.6, 2.4, -4.5, 5],
      0.36
    ),
    fonteP,
    0,
    0,
    0
  );
  bloc(
    p,
    sculpte((x, y, z) => boudin(x, y, z, [7.2, 1.35, 0], [13.2, 2.5, 0], 0.72, 0.92), [6, 14.6, 0, 3.8, -1.3, 1.3], 0.36),
    matPeau({ c: '#c98a4a', ride: 0.25, brille: 0.12, halo: 0.4 }),
    0,
    0,
    0
  );
  const jaune = matPeau({ c: '#ffc640', brille: 0.55, halo: 0.35, bord: '#fff0a8' });
  const fond = bloc(p, teint(new T3.CylinderGeometry(3.3, 3.1, 0.5, 4, 1).rotateY(TAU / 8), [1, 1, 1]), jaune, 0, 0.12, 0);
  fond.scale.set(1.38, 1, 1.38);
  const levre = bloc(p, teint(new T3.SphereGeometry(1, 22, 12), [1, 1, 1]), jaune, 0, 0.32, 4.15);
  levre.visible = false;
  const filet = new T3.Mesh(teint(new T3.CylinderGeometry(0.46, 0.72, 1, 16, 1, true).translate(0, 0.5, 0), [1, 1, 1]), jaune),
    tas = new T3.Mesh(teint(new T3.SphereGeometry(1, 24, 14), [1, 1, 1]), jaune);
  filet.castShadow = tas.castShadow = true;
  filet.visible = tas.visible = false;
  rRacl.add(filet, tas);
  const cornichon = bloc(
    new T3.Group(),
    sculpte(
      (x, y, z) => {
        const c = y + 0.1 * x * x - 0.4;
        let d = norme(Math.max(0, Math.abs(x) - 1.5), c, z) - 0.62 - 0.1 * Math.cos(x * 0.9);
        return d - 0.055 * Math.max(0, Math.sin(x * 5 + z * 3) * Math.sin(Math.atan2(z, c) * 5 + x * 2));
      },
      [-2.5, 2.5, -1.2, 1.3, -1, 1],
      0.17,
      x => [0.85 + 0.15 * Math.sin(x * 7), 1, 0.8]
    ),
    matPeau({ c: '#6d9a2c', brille: 0.6, halo: 0.35, bord: '#e8ff9a' }),
    0,
    0,
    0
  ).parent;
  cornichon.visible = false;
  tel.add(cornichon);
  p.visible = false;
  rRacl.add(p);
  return { h, t, tex, mob, cible, bas, hautC, nappe, poelon: p, fond, levre, filet, tas, cornichon, vif: false, vide: 0 };
});
aPreparer.push(fromage);
function couleFromage(f, dt, x0, debit) {
  // film visqueux : plus c'est épais, plus ça descend vite
  const { h, mob, cible, bas, hautC } = f,
    dy = FHT / FY,
    yb = Math.round((-H / 2 - FBAS) / dy),
    xg = Math.ceil(((FL / 2 - L / 2) / FL) * FX),
    xd = FX - xg,
    mou = f.vide ? 10 : 1;
  if (debit > 0) {
    const cx = (x0 / FL + 0.5) * FX;
    for (let j = -2; j < 3; j++)
      for (let i = -9; i < 10; i++) {
        const x = Math.round(cx) + i;
        if (x >= xg && x < xd) h[(hautC[x] - 2 + j) * FX + x] += debit * dt * Math.exp(-(i * i) / 22 - (j * j) / 3) * 0.62;
      }
  }
  let vol = 0;
  for (let y = 0; y < FY; y++)
    for (let x = xg; x < xd; x++) {
      const n = y * FX + x,
        a = h[n];
      if (a <= 0) continue;
      const sur = y > bas[x];
      let q = sur ? a * Math.min(0.48, (34 * mou * a * a * mob[n] * dt) / dy + (f.vide ? 0.1 : 0)) : a * 0.3;
      if (sur && !f.vide && a < 0.045) q = 0;
      h[n] = a - q;
      if (y > 0) h[n - FX] += q;
      if (sur) vol += a;
      if (!sur && cible[x]) {
        const m = h[n] * 0.16;
        h[n] -= m;
        h[n + cible[x]] += m;
      }
    }
  for (let y = yb + 1; y < FY; y++)
    for (let x = xg; x < xd - 1; x++) {
      const n = y * FX + x;
      if (y > hautC[x] || y > hautC[x + 1] || y <= bas[x] || y <= bas[x + 1]) continue;
      const a = h[n],
        b = h[n + 1],
        m = (a - b) * Math.min(0.22, (a + b) * 4.2 * dt);
      h[n] -= m;
      h[n + 1] += m;
    }
  if (f.vide) {
    f.vide += dt;
    const k = f.vide > 1.5 ? 1 - dt * 5 : 1;
    for (let n = 0; n < h.length; n++) h[n] = h[n] < 0.004 ? 0 : h[n] * k;
  }
  for (let n = 0; n < h.length; n++) f.t[n] = T3.DataUtils.toHalfFloat(Math.min(h[n], 2.2));
  f.tex.needsUpdate = true;
  return (vol * dy * FL) / FX;
}
SCENES.raclette = {
  racine: rRacl,
  pendu: true,
  entre() {
    const f = (this.f = fromage());
    this.objets = [f.poelon];
    this.t = 0;
    this.v = 0;
    this.pv = 0;
    this.x = 0;
    this.inc = 0;
    this.fini = 0;
    this.mots = 0;
    this.jet = 0;
    f.h.fill(0);
    f.vide = 0;
    f.vif = true;
    f.nappe.visible = f.poelon.visible = true;
    f.poelon.position.set(0, 34, -2);
    f.cornichon.visible = false;
    f.fond.visible = true;
    son.gresille(0.2);
  },
  maj(reel, dt) {
    this.t += dt;
    const f = this.f,
      d = !this.fini && [...doigts.values()].find(d => d.mode === 'scene');
    if (d) {
      const p = surPlan(d.x, d.y, 'z', 0, _a);
      this.x = mele(this.x, borne(p.x, -L / 2 + 0.9, L / 2 - 0.9), 1 - Math.exp(-dt * 9));
      if (!this.occupe) {
        this.occupe = true;
        consigne('Promène-le de gauche à droite');
      }
      if (this.v > 16) consigne('');
    }
    this.inc = mele(this.inc, d ? 1 : 0, 1 - Math.exp(-dt * (d ? 7 : 9)));
    this.jet = mele(this.jet, this.inc > 0.72 && d ? 1 : 0, 1 - Math.exp(-dt * 9));
    const p = f.poelon,
      haut0 = this.fini > 1 ? H / 2 + 30 : H / 2 + 4.6;
    p.position.x = this.x + Math.sin(T * 2) * 0.1;
    p.position.y = mele(p.position.y, haut0, 1 - Math.exp(-dt * 5));
    p.position.z = -2.6;
    p.rotation.set(0.18 + this.inc * 0.92 + Math.sin(T * 3) * 0.02, -0.42 + 0.1 * this.inc, 0.05);
    p.updateMatrixWorld();
    const on = this.jet > 0.25;
    f.filet.visible = f.tas.visible = on;
    if (on) {
      const a = p.localToWorld(_b.set(0, 0.42, 4.75)).clone(),
        b = _a.set(this.x, H / 2 - 0.1, EP / 2 - 0.05).clone();
      relie(f.filet, b, a, this.jet * (1 + 0.12 * Math.sin(T * 13)));
      f.tas.position.set(this.x, H / 2 + 0.02, 0.12);
      f.tas.scale.set(1.55 * this.jet, 0.42 * this.jet, 0.72 * this.jet);
    }
    couleFromage(f, Math.min(dt, 0.033), this.x, this.jet * 14);
    this.pv = Math.min(1, this.pv + (this.jet * dt) / 4.6);
    this.v = this.pv * 46;
    if (!this.fini) avance(this.pv * 0.85);
    this.seul = !!this.fini;
    f.fond.scale.z = 1.38 * (1 - 0.72 * this.pv);
    f.fond.position.z = 3.1 * 0.72 * this.pv;
    f.levre.visible = on;
    f.levre.scale.set(1.0 * this.jet, 0.34 * this.jet, 0.85 * this.jet);
    if (!this.fini) {
      mesure(this.v > 0.5 ? Math.round(this.pv * 40) * 10 + ' g' : '');
      son.nappe('friture', 0.05 + 0.16 * this.jet, 3300);
      const m = ['C’est chaud', 'Pas dans les haut-parleurs', 'Je suis intolérant', 'Blub'][this.mots];
      if (m && this.v > [3, 13, 26, 38][this.mots]) {
        this.mots++;
        dire(m, 0.85);
      }
      if (on) {
        if (T - (this.gl || 0) > 0.16) {
          this.gl = T;
          son.glou();
        }
        if (Math.random() < dt * 9) {
          const y = alea(-H / 2, H / 2);
          impact1(this.x, y);
        }
        if (Math.random() < dt * 4) blesseApplis(() => (Math.random() < 0.035 ? 1 : 0));
        if (Math.random() < dt * 8)
          flamme(
            fumees,
            _a.set(alea(-3, 3), alea(-2, H / 2), 1.6),
            _b.set(alea(-1, 1), alea(3, 7), 1),
            alea(1, 2.2),
            alea(0.7, 1.5)
          );
      }
      if (this.pv >= 1) this.grille();
    } else {
      this.fini += dt;
      const t = this.fini;
      if (t < 1.0 && Math.random() < dt * 22) {
        const c = ecranDe(_a.set(alea(-3, 3), alea(-6, 6), 1));
        gerbe(c.x, c.y, 9, 0.8);
        son.zap();
        U.uAllume.value = alea() < 0.5 ? 0 : 1;
        U.uGlitch.value = 1.2;
        blesseApplis(() => (Math.random() < 0.1 ? 1 : 0));
      } else if (t >= 1) U.uAllume.value = 0;
      son.nappe('friture', 0, 3300);
      const c = f.cornichon;
      if (t > 1.05) {
        if (!c.visible) {
          c.visible = true;
          this.cy = H / 2 + 16;
          this.cv = 0;
          this.colle2 = 0;
        }
        if (!this.colle2) {
          this.cv += 120 * dt;
          this.cy -= this.cv * dt;
          if (this.cy <= 1.6) {
            this.cy = 1.6;
            this.colle2 = 1;
            son.splotch();
            secousse(0.35);
            vibre(30);
            saute('Bon appétit', larg / 2, haut * (larg < haut ? 0.36 : 0.3), larg > haut ? 46 : 38, -26, 1.5);
          }
        } else this.cy -= dt * 0.55;
        c.position.set(0.5, this.cy, EP / 2 + 0.95);
        c.rotation.set(0.2, 0.15, this.colle2 ? 0.32 : this.cy * 0.5);
      }
      if (t > 2.1 && !f.vide) f.vide = 1;
      if (t > 3.3) finScene();
    }
  },
  grille() {
    this.fini = 0.001;
    consigne('');
    mesure('');
    for (let i = 0; i < 4; i++) {
      const m = choix(morceaux);
      impact(m, m.cx + alea(-1, 1), m.cy + alea(-1, 1), 0.8);
    }
    son.zap();
    eclair(0.3);
    secousse(0.8);
    fige(0.06);
    vibre([40, 30, 40, 30, 90]);
    dire('', 0.01);
    for (let i = 0; i < 26; i++)
      flamme(
        i % 3 ? fumees : feux,
        _a.set(alea(-3, 3), alea(-5, 6), 1.5),
        _b.set(alea(-4, 4), alea(3, 9), 3),
        alea(1.2, 2.6),
        alea(0.5, 1.3)
      );
    grosCoup(larg / 2, haut * 0.5);
  },
  cadre: p =>
    p ? { h: 0.415, x: 0.5, y: 0.6, rx: 0, ry: 0, rz: 0, px: 0.06 } : { h: 0.52, x: 0.56, y: 0.6, rx: 0, ry: 0, rz: 0, px: 0.06 },
  sort() {
    const f = this.f;
    son.nappe('friture', 0, 3300);
    f.filet.visible = f.tas.visible = f.cornichon.visible = false;
    f.vif = false;
    f.nappe.visible = false;
    f.h.fill(0);
    glisse(f.poelon, 48);
  }
};
const impact1 = (x, y) => {
  const m = morceaux.find(m => dedans(m.poly, x, y));
  if (m) encres.push({ x, y, r: 0.2, max: alea(0.5, 1.3), d: 0 });
}; // le fromage s'infiltre : taches sous la dalle

/* ========== 24. La presse ========== */
const rPres = racine('presse'),
  orange = matOutil('#ff7a1a', 0.2),
  orangeS = matOutil('#d65a0c', 0.2);
const plateau = new T3.Group(),
  socle = new T3.Group();
bloc(plateau, new T3.BoxGeometry(13.2, 1.9, 7.5), inox, 0, 0.95, 0);
bloc(plateau, new T3.BoxGeometry(11, 1, 6), orangeS, 0, 2.4, 0);
bloc(plateau, new T3.CylinderGeometry(2.3, 2.3, 40, 30), inox, 0, 22.5, 0);
bloc(plateau, new T3.CylinderGeometry(3.3, 3.3, 1.4, 30), orangeS, 0, 3.5, 0);
bloc(socle, new T3.BoxGeometry(13.2, 1.7, 7.5), inox, 0, -0.85, 0);
bloc(socle, new T3.BoxGeometry(15.5, 30, 9), orange, 0, -16.7, 0);
for (const g of [plateau, socle]) {
  g.visible = false;
  rPres.add(g);
}
SCENES.presse = {
  objets: [plateau, socle],
  racine: rPres,
  entre() {
    this.n = 0;
    this.cible = 0;
    this.e = 0;
    this.fini = 0;
    this.y = H / 2 + 3.4;
    this.yb = -H / 2 - 0.02;
    socle.position.y = this.yb;
    plateau.position.y = this.y;
    this.part = 0;
    plateau.visible = socle.visible = true;
    this.pop = null;
  },
  maj(reel, dt) {
    const c = U.uPresse,
      tenu = [...doigts.values()].some(d => d.mode === 'scene'),
      haut0 = H / 2 + 2.6;
    this.yb = mele(this.yb, -H / 2 - 0.02, 1 - Math.exp(-dt * 9));
    socle.position.y = this.yb;
    if (this.fini) {
      this.fini += dt;
      this.y = mele(this.y, this.fini > 0.45 ? 26 : this.y, 1 - Math.exp(-dt * 3));
      if (this.fini > 1.25) finScene();
    } else if (tenu) {
      if (!this.occupe) {
        this.occupe = true;
      }
      const v = -H / 2 + H * (1 - c.value) + 0.34;
      if (this.y > v + 0.05) {
        this.y = Math.max(v, this.y - dt * 13);
        son.nappe('verin', 0.05, 300, 0.1, 62);
      } else {
        this.e += dt * 2.5;
        son.nappe('verin', 0.1 + this.e * 0.1, 260 + this.e * 200, 0.16 + 0.1 * this.e, 56 + this.n * 5 + this.e * 9);
        frisson = 0;
        for (const m of morceaux) if (!sobre) m.p.x += Math.sin(T * 150) * 0.012 * this.e * (1 + this.n * 0.2);
        if (this.e >= 1) {
          this.e = 0;
          this.cran();
        }
      }
    } else {
      son.nappe('verin', 0, 300, 0, 56);
      if (!this.n) this.y = mele(this.y, haut0, 1 - Math.exp(-dt * 5));
    }
    c.value = mele(c.value, this.cible, 1 - Math.exp(-dt * 24));
    if (this.n && !this.fini) this.y = -H / 2 + H * (1 - c.value) + 0.34;
    plateau.position.y = this.y;
  },
  cran() {
    // chaque à-coup du vérin écrase un étage de plus
    this.n++;
    const n = this.n,
      yk = H / 2 - ((n - 1) * H) / 10;
    this.cible = Math.min(0.885, n * 0.0983);
    consigne('');
    mesure(Math.round(2 + n * n * 0.55) + ' tonnes');
    const m = morceaux.filter(m => m.part > 0.02);
    for (const k of m) {
      const a = { x: -L, y: yk + alea(-0.3, 0.3) },
        b = { x: L, y: yk + alea(-0.6, 0.6) },
        c = corde(a, b, k.poly);
      if (c)
        entaille(
          k,
          { x: mele(a.x, b.x, c[0]), y: mele(a.y, b.y, c[0]) },
          { x: mele(a.x, b.x, c[1]), y: mele(a.y, b.y, c[1]) },
          0.75
        );
    }
    const y = -H / 2 + H * (1 - this.cible);
    for (let i = 0; i < 16; i++) {
      const s = i % 2 ? 1 : -1;
      lache(
        verres,
        _o.set(s * alea(2.5, 3.8), y - alea(0, 2.5), alea(-0.5, 1.2)).clone(),
        _b.set(s * alea(7, 26), alea(-2, 13), alea(-2, 16)),
        alea(0.15, 0.75),
        alea(0.15, 0.6),
        1,
        choix(TONS)
      );
    }
    composants(_o.set(choix([-3.2, 3.2]), y - 1, 0.4).clone(), 3, 0.9);
    blesseApplis(a => (a.y > yk - H / 10 && a.y <= yk + 0.8 && Math.random() < 0.6 ? 1 : 0));
    if (n > 5)
      for (let i = 0; i < 5; i++)
        flamme(
          n > 7 ? feux : fumees,
          _a.set(alea(-3, 3), y - alea(0, 1), 1),
          _b.set(alea(-4, 4), alea(3, 8), 2),
          alea(0.8, 1.7),
          alea(0.4, 0.9)
        );
    son.craque(n);
    secousse(0.26 + 0.03 * n);
    fige(0.02);
    vibre(18 + n * 3);
    for (const k of morceaux) k.mesh.material.uniforms.uEclat.value = 0.25;
    const p = ecranDe(_o.set(0, y, 3).clone());
    gerbe(p.x, p.y, 12, 1.1);
    if (n < 9) avance(n * 0.105);
    else {
      this.fini = 0.001;
      son.nappe('verin', 0, 300, 0, 56);
      son.ecrase();
      secousse(0.9);
      ralentis(0.3, 0.4);
      eclair(0.25);
      this.seul = true;
      grosCoup(larg / 2, haut * 0.42);
      son.nappe('verin', 0, 300, 0, 56);
    }
  },
  cadre: p =>
    p ? { h: 0.47, x: 0.5, y: 0.525, rx: 0, ry: 0, rz: 0, px: 0.1 } : { h: 0.6, x: 0.56, y: 0.53, rx: 0, ry: 0, rz: 0, px: 0.08 },
  sort() {
    son.nappe('verin', 0, 300, 0, 56);
    glisse(plateau, 26);
    glisse(socle, -28);
    detend = 1;
    if (this.occupe) son.ressort();
  }
};

/* ========== 25. L'opéra ========== */
const rOpera = racine('opera');
const opera = tard(() => {
  const g = new T3.Group(),
    levre = matPeau({ c: '#d4102f', brille: 0.85, halo: 0.45, bord: '#ff9a8a' }),
    A = 8.9,
    B = 10.4;
  const ourlet = (x, y, z) => {
    const t = Math.atan2(y / B, x / A),
      s = Math.sin(t),
      c = Math.cos(t),
      arc = s > 0 ? -1.15 * Math.exp((-x * x) / 3.2) + 0.35 * Math.exp(-((Math.abs(x) - 3.4) ** 2) / 5) : 0,
      px = A * c,
      py = B * s + arc * 0.5,
      r = s > 0 ? mele(1.05, 2.0 + arc * 0.42, Math.pow(s, 0.7)) : mele(1.05, 2.75, Math.pow(-s, 0.8));
    return norme(x - px, y - py, z * 1.15 - (s < 0 ? 0.7 * -s : 0.25 * s)) - r;
  };
  bloc(
    g,
    sculpte(ourlet, [-11.6, 11.6, -14.6, 13.6, -3.4, 4.2], 0.85, (x, y, z) => {
      const k = 0.86 + 0.14 * bruit1(x * 2.4, y * 0.7);
      return [k, k, k];
    }),
    levre,
    0,
    0,
    0
  );
  const email = matPeau({ c: '#fffaf0', brille: 0.7, halo: 0.1 }),
    dents = (n, a, b, s, h) =>
      sculpte(
        (x, y, z) => {
          let d = 9;
          for (let i = 0; i < n; i++) {
            const u = (i - (n - 1) / 2) / ((n - 1) / 2),
              t = TAU / 4 - u * 0.98,
              px = a * Math.cos(t),
              py = b * Math.sin(t),
              q = Math.abs(u) < 0.2 ? 1 : 0.86,
              c = Math.cos(-u * 0.62),
              e = Math.sin(-u * 0.62),
              dx = x - px,
              dy = y - py;
            d = Math.min(d, cube3(dx * c + dy * e, -dx * e + dy * c, z + Math.abs(u) * 1.1, 0.98 * q, h * q, 0.55, 0.34));
          }
          return d;
        },
        [-a - 1.6, a + 1.6, b * 0.42 - h - 0.8, b + h + 0.8, -2.2, 1],
        0.34
      );
  const haut2 = bloc(g, dents(10, 7.3, 8.7, 1, 1.45), email, 0, -0.4, -0.9),
    bas2 = bloc(g, dents(10, 6.6, 8.2, 1, 1.05), email, 0, 0.2, -1.0);
  bas2.scale.y = -1;
  const langue = bloc(
    g,
    sculpte(
      (x, y, z) =>
        creuse(
          unit(oeuf(x, y, z, 5.4, 3.3, 4.2), oeuf(x, y - 0.8, z - 2.4, 4.2, 2.2, 2.6), 1.6),
          boudin(x, y, z, [0, 3.4, -4], [0, 2.2, 5], 0.42, 0.35),
          0.9
        ),
      [-6.2, 6.2, -4, 4.4, -5, 6],
      0.62
    ),
    matPeau({ c: '#ff6f86', brille: 0.4, halo: 0.3 }),
    0,
    -7.2,
    -2.6
  );
  const gorge = new T3.Mesh(
    new T3.PlaneGeometry(24, 27),
    new T3.ShaderMaterial({
      uniforms: { uStudio: U.uStudio, uT: U.uT, uV: { value: 0 } },
      transparent: true,
      vertexShader: `varying vec2 vU;void main(){vU=(uv-.5)*vec2(24.,27.);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
      fragmentShader: `uniform float uT,uV;varying vec2 vU;${GL_COMMUN}void main(){vec2 p=vU/vec2(8.9,10.4);float r=length(p);if(r>1.04)discard;float o=.5+.5*sin(r*16.-uT*26.);vec3 c=mix(vec3(.03,.0,.01),vec3(.42,.02,.06),smoothstep(.25,1.,r+.10*bruit(vU*.7)));c+=vec3(.5,.06,.08)*o*uV*.22*smoothstep(.1,.7,r);gl_FragColor=vec4(c,1.);}`
    })
  );
  gorge.position.z = -3.2;
  gorge.renderOrder = -1;
  g.add(gorge);
  g.visible = false;
  rOpera.add(g);
  return { g, langue, gorge };
});
aPreparer.push(opera);
const bruit1 = (x, y) => {
  const f = (a, b) => {
      const v = Math.sin(a * 127.1 + b * 311.7) * 43758.5453;
      return v - Math.floor(v);
    },
    i = Math.floor(x),
    j = Math.floor(y),
    u = x - i,
    v = y - j,
    s = u * u * (3 - 2 * u),
    t = v * v * (3 - 2 * v);
  return mele(mele(f(i, j), f(i + 1, j), s), mele(f(i, j + 1), f(i + 1, j + 1), s), t);
};
const NOTES = ['Do', 'Do dièse', 'Ré', 'Mi bémol', 'Mi', 'Fa', 'Fa dièse', 'Sol', 'Sol dièse', 'La', 'Si bémol', 'Si'];
SCENES.opera = {
  racine: rOpera,
  pendu: true,
  murZ: -30,
  entre() {
    const o = (this.o = opera());
    this.objets = [o.g];
    this.t = 0;
    this.f = 330;
    this.g = 0;
    this.fis = 0;
    this.nf = 0;
    this.fini = 0;
    this.ondes = [];
    this.to = 0;
    this.cible = 440 * Math.pow(2, alea(-7, 7) / 12);
    if (Math.abs(12 * Math.log2(this.cible / 392)) < 2.5) this.cible *= 1.35;
    o.g.visible = true;
    o.g.position.set(0, 0, -26);
    o.g.position.z = -9;
    son.racle();
  },
  maj(reel, dt) {
    this.t += dt;
    const o = this.o,
      d = !this.fini && [...doigts.values()].find(d => d.mode === 'scene');
    if (d) {
      if (!this.occupe) {
        this.occupe = true;
      }
      const k = borne(1 - (d.y / haut - 0.2) / 0.56);
      this.f = mele(this.f, 220 * Math.pow(2, k * 2), 1 - Math.exp(-dt * 14));
    }
    this.g = mele(this.g, d ? 1 : 0, 1 - Math.exp(-dt * (d ? 9 : 6)));
    const de = 12 * Math.log2(this.f / this.cible),
      re = this.fini ? 0 : this.g / (1 + (de / 0.62) ** 2);
    this.re = re;
    if (!this.fini) {
      son.chante(this.f, this.g * 0.5, this.cible, re * 0.34);
      if (d) {
        const n = Math.round(12 * Math.log2(this.f / 440)) + 69;
        mesure(NOTES[n % 12]);
        consigne(
          re > 0.55
            ? 'Tiens la note !'
            : re > 0.12
              ? de < 0
                ? 'Un peu plus haut'
                : 'Un peu plus bas'
              : de < 0
                ? 'Plus haut'
                : 'Plus bas'
        );
      } else mesure('');
      if (re > 0.3) {
        this.fis += dt * re * 0.62;
        avance(this.fis * 0.8);
        U.uGlitch.value = Math.max(U.uGlitch.value, re * 0.8);
        secousse(re * dt * 2.2);
        if (Math.random() < dt * 14 * re) vibre(8);
        while (this.nf < this.fis * 11 && this.nf < 11) {
          this.nf++;
          const m = choix(morceaux),
            x = borne(m.cx + alea(-2.4, 2.4), -3, 3),
            y = borne(m.cy + alea(-5, 5), -H / 2 + 0.8, H / 2 - 0.8),
            k = morceaux.find(m => dedans(m.poly, x, y)) || m;
          impact(k, x, y, 0.35 + this.fis * 0.5);
          son.givre();
          son.verre(3, 0.8);
          k.mesh.material.uniforms.uEclat.value = 0.35;
          if (this.nf === 3) dire('Je vibre', 0.8);
          if (this.nf === 7) dire('Pas l’aigu !', 0.8);
        }
      }
      const v = re * re;
      for (const m of morceaux)
        if (!sobre) {
          m.p.x += Math.sin(T * 233) * 0.085 * v;
          m.w.y += Math.sin(T * 201) * v * 2.2;
          m.w.x += Math.sin(T * 177) * v * 1.5;
        }
      this.to += dt * (5 + this.f / 90) * this.g;
      while (this.to > 1) {
        this.to--;
        this.ondes.push({ a: 0, r: re });
      }
      if (this.fis >= 1) this.brise();
    } else {
      this.fini += dt;
      son.chante(this.f, Math.max(0, 0.5 - this.fini * 1.3), this.cible, 0);
      if (this.fini > 0.75 && !this.bravo) {
        this.bravo = 1;
        son.applaudit();
        saute('Bravo !', larg / 2, haut * (larg < haut ? 0.3 : 0.24), larg > haut ? 60 : 50, -20, 1.6);
      }
      if (this.fini > 2.5) finScene();
    }
    this.ondes = this.ondes.filter(q => (q.a += dt * 1.5) < 1);
    const ouv =
      this.fini > 0.55
        ? mele(this.ouv, 0.34, 1 - Math.exp(-dt * 7))
        : mele(this.ouv ?? 0.5, 0.6 + 0.4 * this.g + 0.02 * Math.sin(T * 36) * this.g, 1 - Math.exp(-dt * 11));
    this.ouv = ouv;
    const e = 1 - Math.exp(-dt * 4);
    o.g.position.z = mele(o.g.position.z, -5.6, e);
    o.g.scale.set(1.1 - 0.1 * ouv, ouv, 1);
    o.g.position.y = Math.sin(T * 1.1) * 0.2;
    o.langue.position.y = -7.2 + Math.sin(T * 34) * 0.1 * this.g;
    o.gorge.material.uniforms.uV.value = this.g;
  },
  dessus(g) {
    if (sobre) return;
    const c = ecranDe(_b.set(0, 0, -4)),
      r0 = Math.min(larg, haut) * 0.16;
    for (const q of this.ondes) {
      const f = 1 - q.a,
        r = r0 + q.a * Math.min(larg * 0.62, haut * 0.5);
      g.strokeStyle = `rgba(255,255,255,${f * (0.14 + 0.6 * q.r)})`;
      g.lineWidth = 1.5 + 3.5 * q.r * f;
      g.beginPath();
      g.ellipse(c.x, c.y, r * 0.82, r * 1.1, 0, 0, TAU);
      g.stroke();
    }
  },
  brise() {
    this.fini = 0.001;
    this.seul = true;
    consigne('');
    mesure('');
    sombre();
    for (let i = 0; i < 5; i++) {
      const m = choix(morceaux);
      impact(m, m.cx, m.cy, 1.2);
    }
    for (let i = 0; i < 4; i++) {
      const a = ((i + alea(-0.2, 0.2)) / 4) * Math.PI;
      for (const m of [...morceaux])
        divise(
          m,
          { x: -Math.cos(a) * 20, y: alea(-1, 1) - Math.sin(a) * 20 },
          { x: Math.cos(a) * 20, y: Math.sin(a) * 20 },
          0,
          0,
          0.3
        );
    }
    coupeAuHasard(8);
    blesseApplis(() => (Math.random() < 0.6 ? 1 : 0));
    bulleT = null;
    for (const m of morceaux) {
      const l = Math.hypot(m.cx, m.cy) + 0.6;
      m.libre = true;
      m.v.set((m.cx / l) * alea(12, 26), (m.cy / l) * alea(10, 24) + alea(4, 10), alea(8, 30));
      m.w.set(alea(-8, 8), alea(-8, 8), alea(-8, 8));
    }
    for (let i = 0; i < 150; i++) {
      const a = alea(TAU),
        q = Math.sqrt(Math.random()),
        v = alea(9, 34),
        t = alea(0.1, 0.8);
      lache(
        verres,
        _o.set(Math.cos(a) * q * 3.4, Math.sin(a) * q * 7, alea(0, 1)).clone(),
        _b.set(Math.cos(a) * v, Math.sin(a) * v + 5, alea(2, 30)),
        t,
        t * alea(0.6, 1.3),
        1,
        choix(TONS),
        14
      );
    }
    const p = ecranDe(_o.set(0, 0, 1).clone());
    chocs.push({ x: p.x, y: p.y, r: 210 * borne(larg / 600, 0.8, 1.6), n: 17, g: alea(TAU), a: 0, d: 0.25 });
    fige(0.12);
    ralentis(0.12, 1.0);
    secousse(1.1);
    eclair(0.45);
    zoom = 0.07;
    son.brise();
    vibre([50, 30, 20, 30, 20]);
    grosCoup(p.x, p.y);
  },
  cadre: p =>
    p ? { h: 0.43, x: 0.5, y: 0.505, rx: 0, ry: 0, rz: 0, px: 0 } : { h: 0.56, x: 0.58, y: 0.48, rx: 0, ry: 0, rz: 0, px: 0 },
  sort() {
    this.bravo = 0;
    this.ondes = [];
    son.chante(this.f, 0, this.cible, 0);
    glisse(this.o.g, -44);
  }
};

/* ========== 26. L'immeuble, bleu et or ========== */
const rImm = racine('immeuble');
const METRE = 2.67; // unités de la scène pour un mètre d'immeuble
const facade = new T3.Mesh(
  new T3.PlaneGeometry(190, 90),
  matDecor(
    `
uniform float uAlt,uToit,uFlou,uBat;
float fen(float x,float a,float b,float f){return smoothstep(a-f,a+f,x)*(1.-smoothstep(b-f,b+f,x));}
float bo(vec2 p,vec2 b,float r){vec2 q=abs(p)-b+r;return min(max(q.x,q.y),0.)+length(max(q,0.))-r;}
void main(){
  vec2 q=vM.xy;float y=q.y+uAlt,a=0.;vec3 c=vec3(0.);
  for(int k=0;k<2;k++){float kk=float(k),l=mix(9.,14.,kk),i=floor((q.x+kk*5.)/l),h=mix(-1.,-7.,kk)+h1(i*3.1+kk*17.+2.)*mix(11.,9.,kk),yy=q.y+(uAlt-uToit)*mix(.10,.22,kk);
    float b=1.-smoothstep(h-.05,h+.05,yy);vec3 t=uStudio*mix(.80,.62,kk);vec2 w=vec2(q.x+kk*5.,yy);vec2 ce=floor(w/vec2(1.5,2.));vec2 lo=fract(w/vec2(1.5,2.));t+=vec3(.62,.46,.04)*step(.74,h2(ce+kk*9.))*fen(lo.x,.28,.72,.04)*fen(lo.y,.25,.75,.04)*b;c=mix(c,t,b);a=max(a,b);}
  float tY=uToit-5.4;
  if(abs(q.x)<uBat&&y<tY){
    vec2 ce=vec2(floor(q.x/6.4+.5),floor(y/8.));float x=(fract(q.x/6.4+.5)-.5)*6.4,yl=fract(y/8.)*8.,f=.05+uFlou*1.6,net=1.-smoothstep(.05,.35,uFlou);
    vec3 m=vec3(.090,.225,.780)*(.93+.10*bruit(vec2(q.x*.7,y*.7)));m*=1.-.16*net*smoothstep(.40,.48,abs(fract(y*1.25)-.5))-.10*net*step(.46,abs(fract(q.x*.8+floor(y*1.25+.5)*.5)-.5));m*=1.-.25*uFlou*(.5+.5*sin(q.x*3.));
    float cadre=fen(x,-2.35,2.35,.06)*fen(yl,1.15,6.85,f),v=fen(x,-1.95,1.95,.05)*fen(yl,1.6,6.4,f);
    float lu=step(.40,h2(ce+7.3));lu=mix(lu,.55,smoothstep(.3,.8,uFlou));
    vec3 g=mix(vec3(.020,.050,.260)+.10*smoothstep(.2,.0,abs(fract((x+yl)*.18)-.5))*net,mix(vec3(1.,.70,.06),vec3(1.,.84,.30),yl/8.),lu);
    if(net>.01&&lu>.5){float s=h2(ce+3.1),sg=h2(ce+1.7)>.5?1.:-1.;vec2 p=vec2((x-(h2(ce+5.)-.5)*1.1)*sg,yl-1.6);float d=9.,ph=9.;
      if(s<.80){d=min(length(p-vec2(0.,2.95))-.50,bo(p-vec2(0.,1.05),vec2(.82,1.45),.55));d=min(d,bo(p-vec2(.55,1.65),vec2(.42,.20),.18));ph=bo(p-vec2(.98,1.98),vec2(.17,.30),.05);
        g+=vec3(.25,.75,1.)*exp(-dot(p-vec2(.75,2.2),p-vec2(.75,2.2))*1.6)*.35;}
      else if(s<.90){d=min(length((p-vec2(0.,.62))*vec2(.8,1.))-.62,length(p-vec2(.62,1.30))-.36);d=min(d,bo(p-vec2(.44,1.66),vec2(.09,.22),.03));d=min(d,bo(p-vec2(.80,1.66),vec2(.09,.22),.03));}
      g=mix(g,vec3(.035,.060,.290),(1.-smoothstep(-.03,.04,d))*net);g=mix(g,vec3(.62,.95,1.),(1.-smoothstep(-.02,.03,ph))*net);}
    m=mix(m,vec3(.230,.415,.960),cadre);m=mix(m,g,v);m=mix(m,vec3(.210,.385,.940),fen(yl,.75,1.15,f)*fen(x,-2.7,2.7,.06));
    float co=tY-y;m=mix(m,vec3(.260,.445,.975)*(.8+.2*step(.5,fract(q.x*.5))),1.-smoothstep(1.5,1.6,co));m*=1.-.45*smoothstep(uBat-2.,uBat,abs(q.x))*step(uBat,40.);c=m;a=1.;}
  gl_FragColor=vec4(c*a,a)*uVoile;
}`,
    { uAlt: { value: 100 }, uToit: { value: 100 }, uFlou: { value: 0 }, uBat: { value: 60 } },
    { depthWrite: false }
  )
);
facade.position.z = -9;
facade.renderOrder = -3;
facade.visible = false;
rImm.add(facade);
const rue = new T3.Mesh(
  new T3.PlaneGeometry(190, 46),
  matDecor(
    `uniform sampler2D uCra;uniform float uChoc;void main(){vec2 p=vM.xz;vec3 c=vec3(.050,.085,.330)*(.85+.3*bruit(p*2.3)*.6+.2*bruit(p*9.));
  float tr=step(p.y,-3.);c=mix(c,vec3(.140,.280,.800)*(.92+.12*bruit(p*1.1)),tr);c*=1.-.35*tr*max(step(.955,fract(p.x*.28)),step(.94,fract(p.y*.28)));c=mix(c,vec3(.300,.490,.985),smoothstep(.0,.08,p.y+3.4)*(1.-smoothstep(.32,.4,p.y+3.4)));
  c=mix(c,vec3(.92,.94,1.),step(.42,fract(p.x*.10+.3))*step(abs(p.y-9.),.42)*.9);
  if(uChoc>0.){vec4 k=texture2D(uCra,p/24.+.5);c=mix(c,vec3(.008,.012,.075),k.r*uChoc);c+=vec3(.16,.26,.55)*k.g*uChoc;c*=1.-.45*uChoc*exp(-dot(p,p)*.06);}
  gl_FragColor=vec4(c,1.)*uVoile;}`,
    { uCra: { value: texCra }, uChoc: { value: 0 } },
    { depthWrite: false }
  )
);
rue.rotation.x = -TAU / 4;
rue.position.set(0, -200, 14);
rue.renderOrder = -2;
rue.visible = false;
rImm.add(rue);
SCENES.immeuble = {
  n: 0,
  racine: rImm,
  murZ: -8.7,
  get pendu() {
    return this.ph === 'toit';
  },
  get seul() {
    return this.ph !== 'toit';
  },
  set seul(v) {},
  entre() {
    this.dit = 0;
    this.ph = 'toit';
    const e = [15, 20, 25][Math.min(this.n, 2)];
    this.h0 = e * 3;
    this.h = this.h0;
    this.v = 0;
    this.vx = 0;
    this.t = 0;
    this.angle = 0;
    this.mots = 0;
    this.rot = new T3.Quaternion();
    this.w = new V3();
    this.pos = new V3();
    const u = facade.material.uniforms;
    u.uToit.value = u.uAlt.value = this.h0 * METRE;
    u.uFlou.value = 0;
    u.uBat.value = larg < haut ? 60 : 19;
    rue.material.uniforms.uChoc.value = 0;
    rue.position.y = -200;
    montre(facade);
    montre(rue);
    this.e = e;
    son.nappe('vent', 0.1, 500);
  },
  bouge(d, ax, ay) {
    const dx = (d.x - ax) * cmParPx,
      dy = -(d.y - ay) * cmParPx;
    if (this.ph === 'toit') {
      this.pos.x = borne(this.pos.x + dx * 0.8, -5, 5);
      this.pos.y = borne(this.pos.y + dy * 0.8, -3.5, 5);
      this.w.set(-dy * 0.8, dx * 0.8, -dx * 0.3);
    } else if (this.ph === 'chute') {
      this.w.x -= dy * 0.55;
      this.w.y += dx * 0.55;
      this.w.z -= dx * 0.25;
      this.w.clampLength(0, 17);
      if (d.v > 30 && T - (d.siffle || 0) > 0.17) {
        d.siffle = T;
        son.siffle(d.v);
      }
    }
  },
  fin(d) {
    if (this.ph !== 'toit') return;
    const q = d.pts,
      b = q[q.length - 1];
    let i = q.length - 1;
    while (i > 0 && b.h - q[i].h < 0.09) i--;
    const a = q[i],
      t = Math.max(b.h - a.h, 0.016),
      vx = ((b.x - a.x) / t) * cmParPx,
      vy = (-(b.y - a.y) / t) * cmParPx;
    if (Math.hypot(vx, vy) < 8 && !touchePres(d.x, d.y, 3)) return;
    this.ph = 'chute';
    this.occupe = true;
    consigne('Fais-le tourner en glissant');
    apres(1.9, () => this.ph === 'chute' && consigne(''));
    this.v = -borne(vy * 0.09, -3, 4.2);
    this.vx = borne(vx * 0.1, -4, 4);
    this.w.set(
      borne(-vy * 0.07, -7, 7) + alea(-1, 1),
      borne(vx * 0.07, -7, 7) + alea(-1, 1),
      borne(-vx * 0.05, -5, 5) + alea(-1.5, 1.5)
    );
    son.siffle(90);
    dire(choix(['Non non non', 'On en parle ?', 'Attends !']), 1);
  },
  maj(reel, dt) {
    this.t += dt;
    const u = facade.material.uniforms;
    if (this.ph === 'toit') {
      if (etat === 'jeu' && !this.dit) {
        this.dit = 1;
        mesure(this.e + 'e étage');
      }
      this.pos.multiplyScalar(doigts.size ? 1 : Math.exp(-dt * 5));
      this.w.multiplyScalar(Math.exp(-dt * 3));
      this.rot.slerp(_q.identity(), 1 - Math.exp(-dt * 4));
    }
    if (this.ph === 'chute') {
      this.v += 9.81 * (1 - (this.v * Math.abs(this.v)) / 484) * dt;
      this.h -= this.v * dt;
      this.w.multiplyScalar(1 + 0.16 * dt);
      this.pos.x += this.vx * dt;
      this.vx *= Math.exp(-dt * 1.5);
      this.pos.x *= Math.exp(-dt * 0.9);
      this.pos.y *= Math.exp(-dt * 2);
      this.angle += this.w.length() * dt; // 484 = (22 m/s)², vitesse limite d'un téléphone qui tournoie
      const k = borne(this.v / 22);
      vitesseL = k;
      u.uFlou.value = k * k * 0.75;
      son.nappe('vent', 0.1 + k * 0.75, 420 + k * 900);
      frisson = 0;
      mesure(Math.round(Math.max(0, this.v) * 3.6) + ' km/h');
      avance((1 - this.h / this.h0) * 0.8);
      const m = ['J’ai le vertige', 'Pas les photos', 'Maman ?', 'Le sol, là !'][this.mots];
      if (m && this.h < this.h0 * [0.78, 0.52, 0.3, 0.12][this.mots]) {
        this.mots++;
        dire(m, 0.65);
      }
      if (this.h <= 0) this.choc();
    }
    const l = this.w.length();
    if (this.rot && l > 1e-4) this.rot.premultiply(_q.setFromAxisAngle(_a.copy(this.w).divideScalar(l), l * dt)).normalize();
    u.uAlt.value = Math.max(0, this.h) * METRE;
    if (this.ph !== 'sol') rue.position.y = -4.8 - Math.max(0, this.h) * METRE;
    if (this.ph === 'sol' && this.t > 1.7) finScene();
  },
  choc() {
    this.ph = 'sol';
    this.t = 0;
    this.n++;
    const kmh = 0,
      s = Math.floor(this.angle / TAU);
    facade.material.uniforms.uFlou.value = 0;
    vitesseL = 0;
    rue.position.y = -4.8;
    solY = -4.8;
    son.nappe('vent', 0, 400);
    son.ecrase();
    mesure('');
    consigne('');
    for (const m of morceaux) {
      m.p.add(this.pos).applyQuaternion(this.rot);
      m.q.premultiply(this.rot);
    }
    this.rot = null;
    this.pos.set(0, 0, 0);
    tel.rotation.set(0, 0, 0);
    tel.position.set(0, 0, 0);
    for (const m of morceaux) {
      m.pose();
      m.mesh.updateMatrixWorld();
    }
    tel.updateMatrixWorld();
    for (let i = 0; i < 6; i++) {
      const m = choix(morceaux);
      impact(m, m.cx, m.cy, 1.1);
    }
    coupeAuHasard(8);
    blesseApplis(() => (Math.random() < 0.42 ? 1 : 0));
    bulleT = null;
    for (const m of morceaux) {
      m.libre = true;
      m.v.set(m.p.x * 2.2 + alea(-7, 7), alea(5, 19), m.p.z * 2 + alea(-5, 8));
      m.w.set(alea(-9, 9), alea(-9, 9), alea(-9, 9));
      for (let i = 0; i < 3; i++) eclatVerre(m, m.cx, m.cy, alea(0.3, 0.8), 1.25);
    }
    composants(_o.set(0, -3, 0).clone(), 22, 1.15);
    cratere();
    rue.material.uniforms.uChoc.value = 1;
    for (let i = 0; i < 30; i++) {
      const a = alea(TAU),
        v = alea(6, 20);
      flamme(
        fumees,
        _a.set(Math.cos(a) * 1.5, -4.2, Math.sin(a) * 1.5),
        _b.set(Math.cos(a) * v, alea(1, 6), Math.sin(a) * v * 0.6),
        alea(1.5, 3.4),
        alea(0.7, 1.7)
      );
    }
    const x = larg / 2,
      y = haut * (larg < haut ? 0.4 : 0.36);
    fige(0.13);
    ralentis(0.2, 0.75);
    secousse(1.2);
    eclair(0.45);
    zoom = 0.06;
    vibre([70, 30, 120]);
    grosCoup(x, y);
    if (s > 0) apres(0.5, () => saute(s + (s > 1 ? ' saltos' : ' salto'), x, y + 58, 26, -20, 1.4));
  },
  cadre(p, a) {
    return this.ph === 'sol'
      ? { h: p ? 0.5 : 0.62, x: 0.5, y: p ? 0.5 : 0.52, rx: 0, ry: 0, rz: 0, px: 0.34 }
      : { h: p ? 0.46 : 0.56, x: 0.5, y: p ? 0.5 : 0.5, rx: 0, ry: 0, rz: 0, px: 0 };
  },
  sort() {
    voile(facade, 0, 7);
    voile(rue, 0, 12);
    son.nappe('vent', 0, 400);
    this.rot = null;
  }
};

/* ========== 27. Le dentier mécanique ========== */
const rDent = racine('dentier');
const dentier = tard(() => {
  const g = new T3.Group(),
    gencive = matPeau({ c: '#ff4f6d', brille: 0.55, halo: 0.35 }),
    email = matPeau({ c: '#fffaf0', brille: 0.75, halo: 0.12, bord: '#ffc9b8' }),
    R0 = 2.55,
    U2 = (x, z) =>
      z > 0 ? Math.sqrt(x * x + z * z) - R0 : Math.max(Math.abs(Math.abs(x) - R0), -z - 2.4) * (Math.abs(x) > R0 ? 1 : -1);
  const quenottes = [];
  for (let i = 0; i < 14; i++) {
    const u = (i - 6.5) / 6.5,
      a = u * 1.95,
      b = Math.abs(a) < TAU / 4;
    const x = b ? Math.sin(a) * R0 : Math.sign(a) * R0,
      z = b ? Math.cos(a) * R0 : -(Math.abs(a) - TAU / 4) * R0 * 1.5;
    quenottes.push({
      x,
      z,
      a: b ? a : (Math.sign(a) * TAU) / 4,
      l: Math.abs(u) < 0.2 ? 0.5 : 0.41,
      h: Math.abs(u) < 0.2 ? 0.92 : Math.abs(u) > 0.7 ? 0.68 : 0.8
    });
  }
  const gM2 = sculpte(
    (x, y, z) => {
      const u = Math.abs(U2(x, z)),
        d = Math.sqrt(u * u + Math.max(0, -z - 2.4) ** 2),
        t = norme(d / 0.92, (y - 1.35) / 0.88, 0) - 1;
      return Math.min(t * 0.88, unit(t * 0.88, oeuf(x, y - 1.75, z + 0.3, 2.7, 0.75, 2.9), 0.7));
    },
    [-3.9, 3.9, 0.1, 2.9, -3.6, 3.9],
    0.3,
    (x, y, z) => {
      const k = 0.8 + 0.25 * lisse(0.6, 1.6, y);
      return [k, k, k];
    }
  );
  const gD2 = sculpte(
    (x, y, z) => {
      let d = 9;
      for (const q of quenottes) {
        const u = x - q.x,
          w = z - q.z;
        if (u * u + w * w > 3) continue;
        const c = Math.cos(q.a),
          s = Math.sin(q.a);
        d = Math.min(d, cube3(u * c - w * s, y - 0.02 - q.h * 0.62, u * s + w * c, q.l * 0.98, q.h * 0.7, 0.33, 0.2));
      }
      return d;
    },
    [-3.4, 3.4, -0.2, 1.5, -3.6, 3.4],
    0.13
  );
  const machoires = [1, -1].map(s => {
    const p = new T3.Group(),
      q = new T3.Group();
    q.position.z = 2.6;
    bloc(q, gM2, gencive, 0, 0, 0);
    bloc(q, gD2, email, 0, 0, 0);
    q.scale.y = s;
    p.position.z = -2.6;
    p.add(q);
    g.add(p);
    return p;
  });
  const pied = matPeau({ c: '#e2301c', brille: 0.5, halo: 0.3 }),
    gP = sculpte(
      (x, y, z) =>
        unit(oeuf(x, y + 1.15, z - 0.55, 0.98, 0.62, 1.55), boudin(x, y, z, [0, 0.55, 0], [0, -1, 0], 0.42, 0.42), 0.4),
      [-1.3, 1.3, -2, 1.8, -1.3, 2.4],
      0.22
    ),
    pieds = [1, -1].map(s => {
      const p = bloc(g, gP, pied, s * 1.3, -3.1, -0.2);
      p.rotation.y = s * 0.25;
      return p;
    });
  const cle = new T3.Group();
  cle.position.set(3.5, -0.2, -1.2);
  const tige = bloc(cle, new T3.CylinderGeometry(0.18, 0.18, 1.6, 12), inox, 0.6, 0, 0);
  tige.rotation.z = TAU / 4;
  for (const s of [-1, 1]) {
    const a = bloc(cle, new T3.TorusGeometry(0.62, 0.2, 10, 22), inox, 1.7, s * 0.72, 0);
    a.rotation.y = TAU / 4;
    a.scale.set(1, 1, 1);
  }
  g.add(cle);
  g.visible = false;
  rDent.add(g);
  return { g, machoires, pieds, cle };
});
aPreparer.push(dentier);
const MAXM = 12;
let nMorsures = 0;
SCENES.dentier = {
  racine: rDent,
  pendu: true,
  entre() {
    const d = (this.d = dentier());
    this.t = 0;
    this.n = 0;
    this.file = null;
    this.but = null;
    this.a = 0.2;
    this.cote = 1;
    this.fini = 0;
    this.part = 0;
    this.pop = null;
    this.p = new V3(14, -4, 5);
    this.q = new T3.Quaternion();
    d.g.visible = true;
    son.remonte();
  },
  debut(d) {
    if (this.fini || this.n >= 10) return;
    const r = touchePres(d.x, d.y, 2.5);
    if (r) this.file = this.vise(r.p.x, r.p.y);
  },
  vise(x, y) {
    // on mange par les bords : la bouchée part du bord le plus proche, ou d'une bouchée voisine
    const v = U.uMorsures.value,
      trou = (x, y) => v.some(m => m.z > 0 && Math.hypot(x - m.x, y - m.y) < m.z * 0.82);
    for (let i = 0; i < 14 && trou(x, y); i++) {
      x *= 0.86;
      y *= 0.93;
    }
    const e = 0.2;
    let nx = sd(x + e, y) - sd(x - e, y),
      ny = sd(x, y + e) - sd(x, y - e),
      l = Math.hypot(nx, ny) || 1;
    nx /= l;
    ny /= l;
    if (l < 0.01) {
      nx = Math.sign(x) || 1;
      ny = 0;
    }
    let pas = 0;
    while (-sd(x, y) > 1.05 && !trou(x + nx * 1.7, y + ny * 1.7) && pas++ < 40) {
      x += nx * 0.15;
      y += ny * 0.15;
    }
    return { x, y, nx, ny };
  },
  maj(reel, dt) {
    this.t += dt;
    const d = this.d;
    if (this.file && !this.but) {
      this.but = this.file;
      this.file = null;
      this.tb = 0;
      this.mordu = 0;
      this.p0 = this.p.clone();
      this.q0 = this.q.clone();
      if (!this.occupe) {
        this.occupe = true;
        consigne('');
      }
    }
    const repos = _a.set(this.cote * 3.6, -H / 2 + 1.1 + Math.abs(Math.sin(this.t * 9.5)) * 0.55, EP / 2 + 4.2).clone(),
      qr = new T3.Quaternion().setFromEuler(
        new T3.Euler(0.2, -this.cote * (0.42 + 0.12 * Math.sin(this.t * 4)), Math.sin(this.t * 9.5) * 0.07)
      );
    let ouv = 0.1 + 0.34 * Math.abs(Math.sin(this.t * 9.5));
    if (this.fini) {
      this.fini += dt;
      const k = this.fini;
      ouv = k < 0.55 ? 0.05 : k < 1.15 ? 0.62 : 0.04;
      repos.x += k > 1.5 ? (k - 1.5) * (k - 1.5) * this.cote * 34 : 0;
      if (k > 0.55 && !this.rot2) {
        this.rot2 = 1;
        son.rote();
        secousse(0.25);
        saute('Burp', larg * 0.5, haut * 0.6, larg > haut ? 54 : 44, -60, 1.3);
      }
      if (k > 2.05) {
        finScene();
        return;
      }
    }
    if (this.but) {
      const b = this.but,
        t = (this.tb += dt),
        n = _b.set(b.nx, b.ny, 0).clone(),
        up = new V3(b.nx * 0.55, b.ny * 0.55 + 0.12, 1).normalize(),
        z = n.clone().multiplyScalar(-1);
      z.addScaledVector(up, -z.dot(up)).normalize();
      const x = new V3().crossVectors(up, z),
        qb = new T3.Quaternion().setFromRotationMatrix(_m4.makeBasis(x, up, z));
      const rec = t < 0.2 ? 2.6 * (1 - t / 0.2) : t < 0.33 ? 0 : Math.min(2.8, (t - 0.33) * 22),
        c = new V3(b.x, b.y, 0).addScaledVector(n, 1.0 + rec).setZ(0.1 + rec * 0.35);
      if (t < 0.44) {
        const k = lisse(0, 0.17, t);
        this.p.lerpVectors(this.p0, c, k);
        this.p.z += Math.sin(k * Math.PI) * 4;
        this.q.slerpQuaternions(this.q0, qb, k);
        ouv = t < 0.235 ? 0.95 * lisse(0, 0.12, t) : 0.02;
      } else {
        const k = lisse(0.44, 0.68, t);
        this.p.lerpVectors(c, repos, k);
        this.p.z += Math.sin(k * Math.PI) * 3;
        this.q.slerpQuaternions(qb, qr, k);
        ouv = 0.35 * Math.abs(Math.sin(t * 34));
      }
      if (t > 0.235 && !this.mordu) {
        this.mordu = 1;
        this.croque(b);
      }
      if (t >= 0.68 || (t > 0.46 && this.file)) {
        this.cote = b.x > 0 ? 1 : -1;
        this.but = null;
      }
    } else {
      this.p.lerp(repos, 1 - Math.exp(-dt * 12));
      this.q.slerp(qr, 1 - Math.exp(-dt * 12));
      if (!this.fini && T - (this.cl || 0) > 0.17) {
        this.cl = T;
        son.claque(0.35);
      }
    }
    d.g.scale.setScalar(0.84);
    d.g.position.copy(this.p);
    d.g.quaternion.copy(this.q);
    d.machoires[0].rotation.x = -ouv * 0.62;
    d.machoires[1].rotation.x = ouv * 0.62;
    d.cle.rotation.x += dt * 5;
    d.pieds.forEach((p, i) => (p.rotation.x = this.but ? 0.5 : Math.sin(this.t * 9.5 + i * Math.PI) * 0.4));
    if (this.n >= 10 && !this.but && !this.fini) this.fini = 0.001;
  },
  croque(b) {
    const v = U.uMorsures.value,
      n = this.n++;
    v[nMorsures++ % MAXM].set(b.x, b.y, alea(1.75, 2.15), alea(TAU));
    U.uNbM.value = 1;
    const m = touchePres(ecranDe(_a.set(b.x, b.y, EP / 2)).x, ecranDe(_a.set(b.x, b.y, EP / 2)).y, 3)?.m || morceaux[0];
    blesseApplis(c => (Math.hypot(c.x - b.x, c.y - b.y) < 2.1 ? 1 : 0));
    if (bulleT) bulleT = n % 2 ? bulleT : null;
    impact(m, b.x - b.nx * 1.7, b.y - b.ny * 1.7, 0.75);
    for (let i = 0; i < 16; i++)
      lache(
        verres,
        _o.set(b.x + alea(-1.3, 1.3), b.y + alea(-1.3, 1.3), alea(0, 1)).clone(),
        _b.set(b.nx * alea(2, 16) + alea(-7, 7), b.ny * alea(2, 16) + alea(-2, 11), alea(2, 17)),
        alea(0.12, 0.7),
        alea(0.12, 0.6),
        1,
        choix(TONS)
      );
    composants(_o.set(b.x, b.y, 0.5).clone(), 3, 0.8);
    pousse(m, b.x, b.y, b.nx * 9, b.ny * 9, -5);
    const p = ecranDe(_o.set(b.x, b.y, 1).clone());
    gerbe(p.x, p.y, 10, 0.8);
    son.croque();
    secousse(0.34);
    fige(0.045);
    vibre([18, 20, 12]);
    const mots = [
      'Aïe !',
      'Je ne suis pas un biscuit',
      '',
      'Ça a quel goût ?',
      '',
      'Tu vas être malade',
      '',
      'Garde de la place',
      ''
    ][n];
    if (mots) dire(mots, 0.8);
    derniere = T;
    stats.coups++;
    U.uGlitch.value = 1;
    if (this.n >= 10) {
      this.seul = true;
      grosCoup(larg / 2, haut * 0.5);
    } else avance(this.n * 0.1);
  },
  cadre: p =>
    p
      ? { h: 0.5, x: 0.5, y: 0.495, rx: 0, ry: 0, rz: 0, px: 0.04 }
      : { h: 0.64, x: 0.56, y: 0.48, rx: 0, ry: 0, rz: 0, px: 0.04 },
  sort() {
    this.rot2 = 0;
    this.d.g.visible = false;
    this.but = this.file = null;
  }
};

/* ========== 28. Le mixeur ========== */
const rMix = racine('mixeur'),
  lilas = matOutil('#a48fe0', 0.2),
  lilasS = matOutil('#7a63c2', 0.2);
const verreries = `void main(){vec3 V=normalize(vV),n=normalize(vN);if(dot(n,V)<0.)n=-n;float f=pow(1.-abs(dot(n,V)),2.2);vec3 s=studio(reflect(-V,n));float g=smoothstep(.0,.03,.035-abs(fract(vU.y*7.)-.5))*step(abs(vU.x-.90),.045)*step(.08,vU.y)*step(vU.y,.94);float b=smoothstep(.955,.965,vU.y)*.35;float a=clamp(.05+f*.55+g*.8+b+clamp(dot(s,vec3(.33))-1.,0.,2.)*.22,0.,1.);gl_FragColor=vec4(mix(vec3(1.,.93,.90)*(.55+f*.5)+max(s-1.,0.)*.3,vec3(1.),g)*a,a)*uVoile;}`;
const mix = new T3.Group();
mix.visible = false;
rMix.add(mix);
const bolG = new T3.CylinderGeometry(6.7, 5.5, 19, 48, 1, true),
  bolD = new T3.Mesh(bolG, matDecor(verreries, {}, { side: T3.BackSide, depthWrite: false })),
  bolF = new T3.Mesh(bolG, matDecor(verreries, {}, { side: T3.FrontSide, depthWrite: false }));
bolD.position.y = bolF.position.y = 0.5;
bolD.renderOrder = -1;
bolF.renderOrder = 7;
bolD.material.uniforms.uVoile.value = bolF.material.uniforms.uVoile.value = 1;
mix.add(bolD, bolF);
bloc(mix, new T3.CylinderGeometry(7, 7, 1.3, 48), lilas, 0, 10.5, 0);
bloc(mix, new T3.CylinderGeometry(2.5, 2.7, 1.1, 30), lilasS, 0, 11.6, 0);
bloc(mix, new T3.CylinderGeometry(5.9, 7.3, 6, 48), lilas, 0, -12.2, 0);
bloc(mix, new T3.CylinderGeometry(5.9, 5.9, 0.5, 48), inox, 0, -9.1, 0);
const bouton = bloc(mix, new T3.CylinderGeometry(1.5, 1.6, 0.7, 30), inox, 0, -12.2, 6.7);
bouton.rotation.x = TAU / 4;
bloc(bouton, new T3.BoxGeometry(0.22, 0.3, 1.3), noir, 0, 0.35, -0.5);
const lames = new T3.Group();
lames.position.y = -8.1;
mix.add(lames);
for (let i = 0; i < 4; i++) {
  const p = new T3.Group();
  p.rotation.y = (i * TAU) / 4;
  const b = bloc(p, new T3.BoxGeometry(3.5, 0.12, 0.85), inox, 1.9, 0.35, 0);
  b.rotation.z = i % 2 ? 0.38 : -0.18;
  b.rotation.x = 0.3;
  lames.add(p);
}
bloc(lames, new T3.CylinderGeometry(0.6, 0.8, 1, 18), fonte, 0, 0, 0);
const jus = new T3.Mesh(
  new T3.CylinderGeometry(6.3, 5.3, 1, 48, 1),
  matDecor(
    `uniform float uRg;void main(){float h=1.-step(.01,length(vN.xz));vec3 V=normalize(vV),n=normalize(vec3(vN.x,h,vN.z));float f=pow(1.-abs(dot(n,V)),2.);float a=atan(vN.x,vN.z);float s=bruit(vec2(a*3.+uT*(1.+uRg*9.),vM.y*.8-uT*uRg*2.))*.6+bruit(vec2(a*7.+uT*(2.+uRg*14.),vM.y*2.))*.4;vec3 c=mix(vec3(.05,.20,1.),vec3(.02,.80,1.),smoothstep(.2,.75,s));c=mix(c,vec3(.62,.12,1.),smoothstep(.58,.74,s)*.85);c=mix(c,vec3(.80,.97,1.),max(h,smoothstep(.93,1.,vU.y))*.75);float al=mix(.90,.97,f);gl_FragColor=vec4(c*(.88+.25*(1.-f))*al,al)*uVoile;}`,
    { uRg: { value: 0 } },
    { depthWrite: false }
  )
);
jus.renderOrder = 6;
jus.material.uniforms.uVoile.value = 1;
mix.add(jus);
SCENES.mixeur = {
  objets: [mix],
  racine: rMix,
  get pendu() {
    return mix.position.y < -24;
  },
  entre() {
    this.b = 0;
    this.rg = 0;
    this.cible = 0;
    this.tc = 0;
    this.fini = 0;
    this.part = 0;
    this.mots = 0;
    mix.visible = true;
    mix.position.y = -46;
    this.yc = 0;
    jus.visible = false;
    for (const m of morceaux) {
      m.va = alea(TAU);
      m.vr = alea(1.3, 4.3);
      m.vy = alea();
    }
    this.dedans = 0;
  },
  bouge(d, ax, ay) {
    const cx = larg / 2,
      cy = haut * 0.5,
      a = Math.atan2(ay - cy, ax - cx),
      b = Math.atan2(d.y - cy, d.x - cx);
    let e = b - a;
    e -= Math.round(e / TAU) * TAU;
    d.tour = (d.tour || 0) + Math.abs(e);
    this.cible = Math.max(this.cible, borne(d.v / 68) * (d.tour > 1.5 ? 1 : 0.65));
  },
  maj(reel, dt) {
    if (etat === 'jeu' && !this.dedans) {
      this.dedans = 1;
      son.servo();
    }
    mix.position.y = mele(mix.position.y, this.dedans ? this.yc : -46, 1 - Math.exp(-dt * 8));
    this.rg = mele(this.rg, this.fini ? 0 : this.cible, 1 - Math.exp(-dt * (this.fini ? 3 : 6)));
    this.cible *= Math.exp(-dt * 3.2);
    const r = this.rg,
      b = this.b;
    lames.rotation.y += r * 58 * dt;
    bouton.rotation.y = r * 2.4;
    jus.material.uniforms.uRg.value = r;
    son.nappe('moteur', 0.42 * r, 900 + r * 1900, 0.3 * r, 64 + r * 170);
    secousse(r * 0.017);
    if (!this.fini) {
      this.b = Math.min(1, b + (r * dt) / 3.1);
      if (r > 0.08) {
        if (!this.occupe) {
          this.occupe = true;
        }
        consigne('');
        mesure(Math.round(r * 185) * 100 + ' tr/min');
      } else if (b > 0) consigne('Continue, plus vite');
    }
    this.tc -= dt * r;
    if (this.tc < 0 && r > 0.12 && !this.fini) {
      this.tc = 0.085;
      const m = choix(morceaux);
      if (b < 0.62) {
        const a = alea(-0.9, 0.9),
          y = m.cy + alea(-1.5, 0.5),
          p = { x: m.cx - 9, y: y - a * 4 },
          q = { x: m.cx + 9, y: y + a * 4 };
        if (m.p.y < 4 || m.part > 0.2) {
          const c = corde(p, q, m.poly);
          if (c)
            entaille(
              m,
              { x: mele(p.x, q.x, c[0]), y: mele(p.y, q.y, c[0]) },
              { x: mele(p.x, q.x, c[1]), y: mele(p.y, q.y, c[1]) },
              0.6
            );
          if (divise(m, p, q, 0, 0, 0.4))
            for (const e of morceaux)
              if (e.va === undefined) {
                e.va = alea(TAU);
                e.vr = alea(1.3, 4.4);
                e.vy = alea();
              }
        }
      }
      son.hache();
      vibre(9);
      const n = Math.round(3 + 5 * r);
      for (let i = 0; i < n; i++) {
        const o = lache(verres, _o.set(0, -7, 0), _b.set(0, 0, 0), alea(0.12, 0.6), alea(0.12, 0.5), 1, choix(TONS));
        o.orb = { a: alea(TAU), r: alea(0.6, 4.9), y: -7.5, vy: alea(6, 16), w: alea(5, 12) };
      }
      if (Math.random() < 0.5) {
        const o = lache(
          pieces,
          _o.set(0, -7, 0),
          _b.set(0, 0, 0),
          alea(0.2, 0.6),
          alea(0.15, 0.4),
          alea(0.08, 0.2),
          choix(BRIC)[0]
        );
        o.orb = { a: alea(TAU), r: alea(0.6, 4.6), y: -7.5, vy: alea(5, 13), w: alea(4, 10) };
      }
      blesseApplis(() => (Math.random() < 0.1 + 0.2 * b ? 1 : 0));
      avance(b * 0.85);
      U.uGlitch.value = 1;
    }
    const mo = ['Tout tourne', 'Je vais vomir', 'Bloup'][this.mots];
    if (mo && this.b > [0.1, 0.32, 0.55][this.mots]) {
      this.mots++;
      dire(mo, 0.7);
    }
    const k = lisse(0.1, 0.42, b),
      ec = 1 - 0.8 * lisse(0.45, 1, b);
    for (const m of morceaux) {
      if (m.va === undefined) {
        m.va = alea(TAU);
        m.vr = alea(1.3, 4.4);
        m.vy = alea();
      }
      m.porte = k > 0;
      m.va += (2.5 + r * 11) * dt * (1.25 - m.vr * 0.09);
      const y = -6.3 + (0.5 + 0.5 * Math.sin(m.va * 0.31 + m.vy * 9)) * (3 + 9 * r) * (0.4 + m.vy * 0.8),
        x = Math.cos(m.va) * m.vr,
        z = Math.sin(m.va) * m.vr * 0.85;
      if (k > 0) {
        m.p.x = mele(m.p.x, x, k * (1 - Math.exp(-dt * 14)));
        m.p.y = mele(m.p.y, y, k * (1 - Math.exp(-dt * 9)));
        m.p.z = mele(m.p.z, z, k * (1 - Math.exp(-dt * 14)));
        m.w.lerp(_a.set(6 * r * (m.vy - 0.5) * 3, 9 * r, 5 * r * (m.vy - 0.4) * 3), 1 - Math.exp(-dt * 5));
        tourne(m, dt, 0, 0);
        m.mesh.scale.setScalar(ec);
      } else {
        m.p.y += Math.sin(T * 70 + m.vy * 9) * 0.09 * r;
        m.w.y += r * 9 * dt * Math.sin(T * 3) * 6;
        m.w.z += Math.sin(T * 47) * r * 1.5;
      }
    }
    const ni = lisse(0.22, 1, b);
    jus.visible = ni > 0.01;
    const ha = Math.max(0.05, ni * 13 + Math.sin(T * 9) * 0.12 * r);
    jus.scale.set(0.93 + 0.05 * ni, ha, 0.93 + 0.05 * ni);
    jus.position.y = -9 + ha / 2;
    if (this.b >= 1 && !this.fini) {
      this.fini = 0.001;
      mesure('');
      son.clic();
      for (const m of morceaux) m.mesh.scale.setScalar(0.001);
      this.seul = true;
      grosCoup(larg / 2, haut * 0.42);
      apres(0.3, () => saute('Smoothie de téléphone', larg / 2, haut * 0.42 + 52, 24, -20, 1.4));
      vibre([30, 40, 60]);
    }
    if (this.fini) {
      this.fini += dt;
      if (this.fini > 1.6) finScene();
    }
  },
  cadre: p =>
    p
      ? { h: 0.345, x: 0.5, y: 0.475, rx: 0, ry: 0, rz: 0, px: 0.05 }
      : { h: 0.46, x: 0.56, y: 0.45, rx: 0, ry: 0, rz: 0, px: 0.05 },
  sort() {
    son.nappe('moteur', 0, 900, 0, 64);
    glisse(mix, -48);
    for (const e of [verres, pieces])
      for (const o of e.o)
        if (o.on && o.orb) {
          o.v.set(alea(-6, 6), alea(-4, 8), alea(-4, 4));
          o.orb = null;
        }
    for (const m of morceaux) m.va = undefined;
  }
};

/* ========== 29. L'azote liquide ========== */
const GLACES = ['#ffffff', '#e6f8ff', '#cdeeff', '#b4e2fb'];
SCENES.azote = {
  get pendu() {
    return this.ph !== 'brise';
  },
  entre() {
    this.r = 0;
    this.ph = 'gel';
    this.t = 0;
    U.uGivre.value.set(0, 0, 0, 1);
    this.jet = 0;
  },
  debut(d) {
    if (this.ph === 'gele') {
      const r = touchePres(d.x, d.y, 4);
      if (r) this.brise(r);
    }
  },
  maj(reel, dt) {
    this.t += dt;
    const g = U.uGivre.value;
    if (this.ph === 'gel') {
      const d = [...doigts.values()].find(d => d.mode === 'scene'),
        r = d && touchePres(d.x, d.y, 3);
      if (r) {
        if (!this.occupe) {
          this.occupe = true;
          g.x = r.p.x;
          g.y = r.p.y;
        }
        this.r += dt * 5.6;
        g.x = mele(g.x, r.p.x, 0.03);
        g.y = mele(g.y, r.p.y, 0.03);
        const p = vers(r.m)(r.p.x, r.p.y).clone();
        this.jet += dt * 60;
        while (this.jet > 1) {
          this.jet--;
          const a = alea(TAU),
            v = alea(2, 9);
          flamme(
            brumes,
            _a.set(p.x + alea(-0.4, 0.4), p.y + alea(-0.4, 0.4), p.z + alea(0.2, 1)),
            _b.set(Math.cos(a) * v, Math.sin(a) * v - 5, alea(0, 3)),
            alea(0.9, 2.1),
            alea(0.5, 1.2)
          );
        }
        son.nappe('jet', 0.5, 3800);
        if (Math.random() < dt * 26) son.givre();
        if (Math.random() < dt * 8) vibre(6);
        const j = U.uAllume;
        j.value = mele(j.value, 0.35, dt * 0.8);
      } else son.nappe('jet', 0, 3800);
      const k = borne(this.r / 13.5);
      if (this.occupe) avance(k * 0.55);
      g.z = this.r * 1.25;
      if (this.occupe) mesure(Math.round(20 - 216 * Math.pow(k, 0.7)) + ' °C');
      if (this.r > 13.5) {
        this.ph = 'gele';
        g.z = 40;
        this.t = 0;
        son.nappe('jet', 0, 3800);
        consigne('Maintenant, tape !');
        son.cristal();
        dire('', 0.01);
        vibre(30);
      }
    }
    if (this.ph === 'gele' && Math.random() < dt * 14)
      flamme(
        brumes,
        _a.set(alea(-3.5, 3.5), alea(-7, 7), 1),
        _b.set(alea(-1, 1), alea(-4, -1.5), 0.5),
        alea(1.2, 2.4),
        alea(0.9, 1.7)
      );
    if (this.ph === 'brise' && this.t > 1.5) finScene();
  },
  brise(r) {
    this.ph = 'brise';
    this.seul = true;
    this.t = 0;
    consigne('');
    mesure('');
    const { x, y } = r.p,
      cx = x,
      cy = y;
    sombre();
    for (let i = 0; i < 3; i++) impact(r.m, x + alea(-0.3, 0.3), y + alea(-0.3, 0.3), 1.25);
    for (let i = 0; i < 5; i++) {
      const a = ((i + alea(-0.2, 0.2)) / 5) * Math.PI;
      for (const m of [...morceaux])
        divise(
          m,
          { x: cx - Math.cos(a) * 20, y: cy - Math.sin(a) * 20 },
          { x: cx + Math.cos(a) * 20, y: cy + Math.sin(a) * 20 },
          0,
          0,
          0.3
        );
    }
    coupeAuHasard(10);
    for (const m of morceaux) {
      const dx = m.cx - cx,
        dy = m.cy - cy,
        l = Math.hypot(dx, dy) + 0.6,
        v = 26 / (1 + l * 0.13);
      m.libre = true;
      m.v.set((dx / l) * v + alea(-2, 2), (dy / l) * v + alea(3, 12), alea(3, 17));
      m.w.set(alea(-6, 6), alea(-6, 6), alea(-6, 6));
      m.mesh.material.uniforms.uChaud.value = 0;
    }
    for (let i = 0; i < 150; i++) {
      const a = alea(TAU),
        d = Math.sqrt(Math.random()) * 6,
        v = alea(8, 32),
        t = alea(0.1, 0.75);
      lache(
        verres,
        _o.set(borne(cx + Math.cos(a) * d * 0.6, -3.5, 3.5), borne(cy + Math.sin(a) * d * 1.3, -7.3, 7.3), alea(0, 1)).clone(),
        _b.set(Math.cos(a) * v, Math.sin(a) * v + 6, alea(-3, 24)),
        t,
        t * alea(0.6, 1.3),
        1,
        choix(GLACES),
        14
      );
    }
    for (let i = 0; i < 34; i++) {
      const a = alea(TAU),
        v = alea(4, 15);
      flamme(
        brumes,
        _a.set(cx + alea(-1, 1), cy + alea(-2, 2), 1),
        _b.set(Math.cos(a) * v, Math.sin(a) * v, alea(0, 6)),
        alea(1.6, 3.6),
        alea(0.6, 1.5)
      );
    }
    const p = ecranDe(_o.set(cx, cy, 1).clone());
    chocs.push({ x: p.x, y: p.y, r: 190 * borne(larg / 600, 0.8, 1.6), n: 15, g: alea(TAU), a: 0, d: 0.22 });
    blesseApplis(() => 1);
    bulleT = null;
    fige(0.11);
    ralentis(0.12, 1.15);
    secousse(1);
    eclair(0.45);
    zoom = 0.08;
    son.brise();
    vibre([50, 30, 20, 30, 20]);
    grosCoup(p.x, p.y - 40);
  },
  sort() {
    son.nappe('jet', 0, 3800);
    this.fonte = 1;
  }
};

/* ========== 30. Le trou noir : un disque plat, sans reflet ========== */
const rTrou = racine('trou');
const trouM = new T3.Mesh(
  new T3.PlaneGeometry(64, 64),
  matDecor(
    `uniform float uF;void main(){vec2 p=(vU-.5)*64.;float r=length(p),R=.25+4.3*uF,a=1.-smoothstep(R-.045,R+.045,r),o=.34*exp(-max(r-R,0.)*mix(1.4,.42,uF))*smoothstep(0.,.2,uF);gl_FragColor=vec4(vec3(0.),max(a,o))*uVoile;}`,
    { uF: { value: 0 } },
    { depthWrite: false, depthTest: false }
  )
);
trouM.renderOrder = 1;
trouM.visible = false;
rTrou.add(trouM);
SCENES.trou = {
  racine: rTrou,
  get pendu() {
    return this.f < 0.06 && this.ph === 'attire';
  },
  get seul() {
    return this.ph !== 'attire';
  },
  set seul(v) {},
  entre() {
    this.f = 0;
    this.ph = 'attire';
    this.t = 0;
    U.uTrou.value.set(0, 0, -1.5, 0);
    trouM.material.uniforms.uF.value = 0;
    voile(trouM, 0);
  },
  maj(reel, dt) {
    this.t += dt;
    const u = U.uTrou.value,
      d = [...doigts.values()].find(d => d.mode === 'scene');
    if (this.ph === 'attire') {
      if (d) {
        if (!this.occupe) {
          this.occupe = true;
          consigne('');
          voile(trouM, 1, 14);
        }
        _d.set((d.x / larg) * 2 - 1, 1 - (d.y / haut) * 2, 0.5)
          .unproject(cam)
          .sub(cam.position)
          .normalize();
        const t = (-1.5 - cam.position.z) / _d.z,
          x = borne(cam.position.x + _d.x * t, -5, 5),
          y = borne(cam.position.y + _d.y * t, -7, 7);
        if (this.f < 0.02) {
          u.x = x;
          u.y = y;
        } else {
          u.x = mele(u.x, x, dt * 3);
          u.y = mele(u.y, y, dt * 3);
        }
        this.f = Math.min(1, this.f + dt / 3.6);
      } else this.f = Math.max(0, this.f - dt * 0.8);
      if (this.f > 0.25 && !this.m1) {
        this.m1 = 1;
        dire('Je me sens tirer', 0.9);
      }
      avance(this.f * 0.7);
      if (this.f >= 1) this.avale();
    } else if (this.ph === 'vide') {
      this.f = Math.max(0, 1 - this.t / 0.22);
      if (this.t > 1.25) {
        this.ph = 'recrache';
        this.t = 0;
        son.buzz(1);
        son.siffle(200);
        voile(trouM, 1, 30);
      }
    } else if (this.ph === 'recrache') {
      const k = borne(this.t / 0.55);
      this.f = 1 - Math.pow(k, 1.5);
      if (k >= 1) {
        this.ph = 'fini';
        voile(trouM, 0, 14);
        son.plop(1);
        secousse(0.5);
        for (const m of morceaux) {
          m.v.z += alea(6, 16);
          m.w.set(alea(-6, 6), alea(-6, 6), alea(-6, 6));
        }
        dire('Même lui n’a pas voulu de moi', 1.6);
        this.t = 0;
      }
    } else if (this.ph === 'fini' && this.t > 1.0) finScene();
    const f = this.ph === 'vide' ? 1.8 : this.f;
    u.w = this.ph === 'fini' ? 0 : f;
    trouM.material.uniforms.uF.value = this.f;
    trouM.position.set(u.x, u.y, u.z);
    vitesseL = 0;
    aspire = this.ph === 'attire' ? f : 0;
    son.nappe('gouffre', 0.34 * this.f, 160 + this.f * 300, 0.36 * this.f, 58 - this.f * 22);
    if (this.ph === 'attire' && this.f > 0.1) {
      secousse(this.f * 0.02);
      U.uGlitch.value = Math.max(U.uGlitch.value, this.f);
      if (Math.random() < dt * 20 * this.f) vibre(8);
      if (Math.random() < dt * 9 * this.f) blesseApplis(() => (Math.random() < 0.1 ? 1 : 0));
    }
  },
  avale() {
    this.ph = 'vide';
    this.t = 0;
    this.m1 = 0;
    aspire = 0;
    son.plop(0);
    fige(0.08);
    eclair(0.3);
    vibre([40, 60, 20]);
    for (const e of [verres, pieces])
      for (const o of e.o) o.on = o.on && (o.v.set(0, 0, 0), o.p.set(U.uTrou.value.x, -99, 0), true);
    blesseApplis(() => 1);
    bulleT = null;
    vols = [];
    apres(0.45, () => grosCoup(larg / 2, haut * 0.45));
    for (let i = 0; i < 4; i++) {
      const m = choix(morceaux);
      impact(m, m.cx, m.cy, 1);
    }
    coupeAuHasard(3);
    for (const m of morceaux) {
      m.v.set(0, 0, 0);
      m.w.set(0, 0, 0);
    }
  },
  sort() {
    aspire = 0;
    this.m1 = 0;
    U.uTrou.value.w = 0;
    voile(trouM, 0, 14);
    son.nappe('gouffre', 0, 160, 0, 58);
  }
};

/* ========== 31. Rien : on n'y touche plus, et le monde revient ==========
   tente (il supplie) > valse (huit mesures, huit moments rendus, huit couches de paysage) > mot > chute > matin.
   L'écran montrait depuis le début le paysage qu'il cachait : quand le mur l'a rejoint, le téléphone y disparaît. */
const RENDUS = [
  ['Un livre,', 'jusqu’à la dernière page.'],
  ['Un trajet,', 'le nez à la fenêtre.'],
  ['Un café,', 'encore chaud.'],
  ['Un coucher de soleil,', 'sans le filmer.'],
  ['Un repas', 'qui dure.'],
  ['Un fou rire,', 'à en pleurer.'],
  ['Un dessin', 'qu’on te montre.'],
  ['Une main,', 'dans la tienne.']
];
const COUCHES = [0, 2, 3, 1, 5, 6, 4, 7]; // l'ordre où se posent le ciel, les montagnes, le soleil, le lac, le pré, les sapins, les arbres
const uPre = {
  uT: uFond.uT,
  uJour: uFond.uJour,
  uPousse: { value: 0 },
  uSol: { value: -14 },
  uHt: { value: 5 },
  uDemi: { value: 12 },
  uRafale: { value: 0 },
  uChute: { value: new V3(0, 0, 0) }
};
const pre = (() => {
  // le pré en relief : des touffes d'herbe, et une fleur de la couleur de chaque mur
  const g = new T3.InstancedBufferGeometry(),
    P = [],
    A = [],
    N = 6;
  for (let i = 0; i < N; i++) {
    const x = (i - (N - 1) / 2) * 0.17 + alea(-0.05, 0.05),
      o = (i - (N - 1) / 2) * 0.12 + alea(-0.1, 0.1),
      h = alea(0.62, 1),
      w = 0.062,
      z = alea(-0.2, 0.2),
      q = [
        [x - w, 0],
        [x + w, 0],
        [x + w * 0.8 + o * 0.38, h * 0.55],
        [x - w * 0.8 + o * 0.38, h * 0.55],
        [x + o, h]
      ];
    for (const k of [0, 1, 2, 0, 2, 3, 3, 2, 4]) {
      P.push(q[k][0], q[k][1], z);
      A.push(q[k][1]);
    }
  }
  g.setAttribute('position', new T3.Float32BufferAttribute(P, 3));
  g.setAttribute('aH', new T3.Float32BufferAttribute(A, 1));
  const n = 1700,
    p = [],
    v = [];
  for (let i = 0; i < n; i++) {
    const z = mele(-4.7, 6.5, Math.pow(i / n, 0.85));
    p.push(alea(-1, 1), 0, z);
    v.push(alea(), alea(0.7, 1.12), alea(), 0);
  }
  g.setAttribute('iP', new T3.InstancedBufferAttribute(new Float32Array(p), 3));
  g.setAttribute('iV', new T3.InstancedBufferAttribute(new Float32Array(v), 4));
  g.instanceCount = n;
  const VENT = `uniform float uT,uPousse,uSol,uHt,uDemi,uRafale;uniform vec3 uChute;
    vec3 plante(vec3 b,vec3 l,float h,float ht,float r){float k=clamp(uPousse*1.7-r*.7,0.,1.);k=k*k*(3.-2.*k);float x=b.x*uDemi,s=ht*uHt*k;vec3 q=vec3(x+l.x*(.55+.45*k)*1.25,uSol+.45*sin(x*.5+b.z)+l.y*s,b.z+l.z);
      float o=sin(uT*1.15+x*.34+b.z*.55)*.42+sin(uT*2.6+x*.9)*.11;q.x+=(o*(1.+uRafale*1.6)+uRafale*(1.1+.5*sin(uT*7.+x*.8)))*h*h;float dx=x-uChute.x;q.x+=sign(dx+.001)*exp(-dx*dx*.05-b.z*b.z*.06)*uChute.z*2.6*h*h;q.y-=exp(-dx*dx*.10-b.z*b.z*.08)*uChute.z*1.3*h;return q;}`;
  const m = new T3.Mesh(
    g,
    new T3.ShaderMaterial({
      uniforms: uPre,
      side: T3.DoubleSide,
      vertexShader: `attribute vec3 iP;attribute vec4 iV;attribute float aH;varying float vH,vK,vZ;${VENT}void main(){vec3 q=plante(iP,position,aH,iV.y,iV.x);vH=aH;vK=iV.z;vZ=iP.z;gl_Position=projectionMatrix*viewMatrix*vec4(q,1.);}`,
      fragmentShader: `uniform float uJour;varying float vH,vK,vZ;void main(){vec3 b=mix(vec3(.040,.245,.225),vec3(.250,.560,.270),uJour),t=vK<.4?mix(vec3(.110,.480,.345),vec3(.560,.810,.360),uJour):vK<.78?mix(vec3(.070,.390,.310),vec3(.420,.725,.330),uJour):mix(vec3(.200,.580,.360),vec3(.740,.880,.420),uJour);vec3 c=mix(b,t,smoothstep(.05,1.,vH));c*=mix(.86,1.05,smoothstep(-4.,6.,vZ));gl_FragColor=vec4(c,1.);}`
    })
  );
  const f = new T3.InstancedBufferGeometry(),
    FP = [],
    FA = [],
    FC = [],
    D = 12;
  FP.push(-0.03, 0, 0, 0.03, 0, 0, 0.02, 1, 0, -0.03, 0, 0, 0.02, 1, 0, -0.02, 1, 0);
  for (const h of [0, 0, 1, 0, 1, 1]) {
    FA.push(h);
    FC.push(0);
  }
  for (const [r, k, z] of [
    [0.4, 1, 0.02],
    [0.15, 2, 0.05]
  ])
    for (let i = 0; i < D; i++) {
      const a = (i / D) * TAU,
        b = ((i + 1) / D) * TAU;
      FP.push(0, 1, z, Math.cos(a) * r, 1, z + Math.sin(a) * 1e-4, Math.cos(b) * r, 1, z);
      FA.push(1, 1, 1);
      FC.push(k, k, k);
    }
  f.setAttribute('position', new T3.Float32BufferAttribute(FP, 3));
  f.setAttribute('aH', new T3.Float32BufferAttribute(FA, 1));
  f.setAttribute('aC', new T3.Float32BufferAttribute(FC, 1));
  const dy = [0, 0, 0, 0, 0, 0];
  for (const r of [0.4, 0.15])
    for (let i = 0; i < D; i++) dy.push(0, Math.sin((i / D) * TAU) * r, Math.sin(((i + 1) / D) * TAU) * r);
  f.setAttribute('aY', new T3.Float32BufferAttribute(dy, 1));
  const nf = 48,
    fp = [],
    fv = [],
    fc = [];
  const cols = POSTES.filter(p => !['lave', 'opera', 'rien'].includes(p.id)).map(p => rvb(p.mur));
  for (let i = 0; i < nf; i++) {
    fp.push(((i + alea(0.1, 0.9)) / nf) * 2 - 1, 0, alea(-2, 6));
    fv.push(alea(0.3, 1), alea(0.92, 1.28), alea(0.75, 1.25), 0);
    const c = cols[(i * 5 + ((i / 9) | 0)) % cols.length];
    fc.push(c.x, c.y, c.z);
  }
  f.setAttribute('iP', new T3.InstancedBufferAttribute(new Float32Array(fp), 3));
  f.setAttribute('iV', new T3.InstancedBufferAttribute(new Float32Array(fv), 4));
  f.setAttribute('iC', new T3.InstancedBufferAttribute(new Float32Array(fc), 3));
  f.instanceCount = nf;
  const fl = new T3.Mesh(
    f,
    new T3.ShaderMaterial({
      uniforms: uPre,
      side: T3.DoubleSide,
      vertexShader: `attribute vec3 iP,iC;attribute vec4 iV;attribute float aH,aC,aY;varying vec3 vC;varying float vK;${VENT}void main(){float ouv=clamp(uPousse*2.2-1.1-iV.x*.3,0.,1.);vec3 q=plante(iP,vec3(aC<.5?position.x:0.,position.y,0.),aH,iV.y,iV.x);if(aC>.5){q.xy+=vec2(position.x,aY)*iV.z*ouv;q.z+=position.z+.1;}vC=iC;vK=aC;gl_Position=projectionMatrix*viewMatrix*vec4(q,1.);}`,
      fragmentShader: `uniform float uJour;varying vec3 vC;varying float vK;void main(){vec3 c=vK<.5?mix(vec3(.06,.33,.26),vec3(.33,.62,.27),uJour):vK<1.5?vC*mix(.80,1.05,uJour):mix(vec3(1.,.86,.45),vec3(1.,.97,.80),uJour);gl_FragColor=vec4(c,1.);}`
    })
  );
  m.frustumCulled = fl.frustumCulled = false;
  m.visible = false;
  m.add(fl);
  scene.add(m);
  return m;
})();
const rien = { ph: '', t: 0, i: 0, rech: 0, but: 0, y: 0, vy: 0, rz: 0, jour: 0, ordre: [], apps: [] };
let envols = [],
  reprise = 1;
const plusLent = t => {
  const s = Math.round(t),
    m = (s / 60) | 0;
  return m ? m + ' min ' + String(s % 60).padStart(2, '0') : s + ' s';
};
function commenceRien() {
  Object.assign(rien, { ph: 'tente', t: 0, i: 0, rech: 0, but: 0, y: 0, vy: 0, rz: 0, jour: 0 });
  etat = 'rien';
  rien.apps = ['Défile', 'Séries', 'Flammes', 'Cœurs', 'Génie', 'Clips'].sort(() => Math.random() - 0.5);
  consigne('Ne fais rien');
  affiche('');
}
function envole(i) {
  // une icône se détache de l'écran et s'en va
  if (rien.ph !== 'valse' || E.partis.has(i) || E.image) return;
  E.partis.add(i);
  dessineBase();
  dessineEcran();
  const c = centreAppli(i),
    p = ecranDe(vers(morceaux[0])(c.x, c.y));
  envols.push({
    img: imgAppli[i],
    x: p.x,
    y: p.y,
    a: 0,
    p: alea(TAU),
    v: alea(-22, 22),
    s: (L - 2 * BORD) / EL / cmParPx,
    d: alea(2.6, 3.6)
  });
}
function dessineEnvols(g, dt) {
  envols = envols.filter(e => {
    e.a += dt / e.d;
    if (e.a >= 1) return false;
    e.y -= (24 + 190 * e.a) * dt;
    e.x += (e.v + Math.sin(T * 1.6 + e.p) * 26) * dt;
    const l = e.img.width * e.s * (1 - 0.55 * e.a);
    g.save();
    g.globalAlpha = 1 - lisse(0.45, 1, e.a);
    g.translate(e.x, e.y);
    g.rotate(Math.sin(T * 1.3 + e.p) * 0.16 * Math.min(1, e.a * 4));
    g.drawImage(e.img, -l / 2, -l / 2, l, l);
    g.restore();
    return true;
  });
}
function rechute() {
  // il l'a touché : tout s'arrête, tout s'en va, le téléphone jubile
  const r = rien;
  if (['mot', 'chute', 'matin'].includes(r.ph)) return;
  if (r.ph === 'rechute') {
    if (r.t > 0.45) voyage(reprise);
    return;
  }
  r.rech++;
  r.ph = 'rechute';
  r.t = 0;
  r.but = 0;
  stats.lache = T;
  son.tais();
  son.ouvre();
  son.buzz(1);
  son.nature(0);
  parole = null;
  envols = [];
  E.partis.clear();
  E.habits = 1;
  fermeAppli();
  dessineBase();
  dire('Te revoilà !', 1.3);
  frisson = 0.7;
  poseFenetre(0);
  nombre(joursTotal, true);
  consigne('Tu l’as touché. Ne fais rien.');
  U.uReflet.value = -0.3;
}
function poseFenetre(k) {
  U.uFenetre.value = k;
  const m = morceaux[0];
  if (m) m.mesh.material.transparent = k > 0;
}
function majRien(dt) {
  const r = rien,
    B = 3 * REG.temps,
    m = morceaux[0],
    P = uFond.uPose.value;
  r.t += dt;
  if (document.body.dataset.ph !== r.ph) document.body.dataset.ph = r.ph;
  if (r.ph === 'tente') {
    const e = [
      [0.5, () => ouvreAppli(r.apps[0], 1.7)],
      [2.2, () => ouvreAppli(r.apps[1], 1.7)],
      [
        3.9,
        () => {
          fermeAppli();
          dire('Reviens', 0.95);
          son.buzz(1);
          frisson = 0.4;
        }
      ],
      [
        5,
        () => {
          dire('S’il te plaît', 1.1);
          son.buzz(1);
          frisson = 0.3;
        }
      ],
      [
        6.9,
        () => {
          r.ph = 'valse';
          r.t = 0;
          r.i = 0;
          consigne('');
        }
      ]
    ][r.i];
    if (e && r.t >= e[0]) {
      r.i++;
      e[1]();
    }
    if (E.vue === 'appli') majAppli();
  } else if (r.ph === 'rechute') {
    if (r.t > 3.4 && !doigts.size) {
      r.ph = 'valse';
      r.t = 0;
      r.i = 0;
      consigne('');
    } else if (doigts.size) r.t = Math.min(r.t, 1);
  } else if (r.ph === 'valse') {
    if (r.i < 8 && r.t >= r.i * B) {
      const i = r.i++;
      if (!i) r.ordre = TOUTES.map((_, i) => i).sort(() => Math.random() - 0.5);
      son.mesure(VALSE[i]);
      r.but = i + 1;
      parole = { t: RENDUS[i], a: 0, d: B - 0.02 };
      for (let j = 0; j < 4; j++) {
        const q = r.ordre[i * 4 + j];
        if (q !== undefined) apres(j * 0.22, () => envole(q));
      }
      nombre(Math.round(joursTotal * (1 - (i + 1) / 8)));
      annonce(RENDUS[i].join(' '));
    }
    if (E.image ? r.t > 0 : r.i > 7) {
      const h = E.image ? 1 - lisse(0, 6 * B, r.t) : 1 - lisse(7 * B, 7.45 * B, r.t);
      if (Math.abs(h - E.habits) > 0.015 || (h === 0 && E.habits)) {
        E.habits = h;
        dessineBase();
        dessineEcran();
      }
    }
    if (r.t > 7.35 * B) poseFenetre(lisse(7.35 * B, 8.05 * B, r.t));
    if (r.t > 8 * B + 1.1) {
      r.ph = 'mot';
      r.t = 0;
      r.i = 0;
    }
  } else if (r.ph === 'mot') {
    // sa dernière phrase, c'est le titre
    const k = lisse(0, 0.45, r.t);
    if (E.noir < 1) {
      E.noir = k;
      poseFenetre(1 - k);
      dessineEcran();
    }
    if (!r.i && r.t > 0.75) {
      r.i = 1;
      dire('Lâche-moi.', 99);
      son.touche(41, 0.34, 0, 4);
      son.touche(53, 0.16, 0.02, 4);
      vibre(14);
      annonce('Lâche-moi.');
    }
    if (r.i === 1 && r.t > 3.1) {
      r.i = 2;
      E.mot = '';
      dessineEcran();
      lacheFils = true;
      son.fil();
      apres(0.13, () => son.fil());
      r.ph = 'chute';
      r.t = 0;
      r.y = r.vy = r.rz = 0;
    }
  } else if (r.ph === 'chute') {
    r.vy -= 23 * dt;
    r.y += r.vy * dt;
    r.rz += dt * 0.1 * (1 + r.t);
    uPre.uChute.value.z = lisse(-7, -16, r.y);
    if (!r.i2 && r.y < -14) {
      r.i2 = 1;
      son.herbe();
      vibre(22);
      uPre.uRafale.value = 0.8;
      secousse(0.22);
    }
    if (r.y < -28) {
      m.mesh.visible = false;
      r.ph = 'matin';
      r.t = 0;
      r.i = 0;
      r.i2 = 0;
    }
  } else if (r.ph === 'matin') {
    uPre.uChute.value.z *= Math.exp(-dt * 1.1);
    r.jour = Math.min(1, r.jour + dt / 9.5);
    if (r.i < 4 && r.t >= 0.5 + r.i * B) {
      const i = r.i++;
      son.mesure(CODA[i], 1.05, i === 3);
      if (i === 1) {
        nombre(joursTotal, true);
        ecris(0, 'Jours par an');
        ecris(1, 'Pour toi');
        ecris(2, 'Lâché en');
        ecris(3, plusLent((stats.lache || T) - stats.t0));
        annonce(`${joursTotal} jours par an, pour toi.`);
      }
      if (i < 3) volee();
    }
    if (etat === 'rien' && r.t > 0.5 + 4 * B + 0.6) {
      etat = 'fin';
      $('pose').textContent = tactile ? 'Pose aussi celui-ci.' : 'Éteins aussi celui-ci.';
      $('fin').classList.add('vu');
    }
    if (Math.random() < dt * 0.5) son.oiseau();
    if (etat === 'fin' && oiseaux.length < 2 && Math.random() < dt * 0.12) volee();
  }
  // les couches du paysage, le soleil, le pré, le vent
  for (let i = 0; i < 8; i++) {
    const c = COUCHES[i];
    P[c] = borne(P[c] + (i < r.but ? dt / 1.75 : -dt / 0.55));
  }
  const j = adouci(r.jour);
  uFond.uJour.value = j;
  uFond.uSoleil.value.set(mele(2.1, 2.7, j), mele(3.2, 8.4, j));
  const h = P[6];
  pre.visible = h > 0;
  uPre.uPousse.value = h;
  uPre.uRafale.value *= Math.exp(-dt * 0.7);
  mur.material.opacity = OMBRE * (1 - lisse(0, 0.5, P[0]));
  son.nature(r.ph === 'matin' ? lisse(0, 5, r.t) * 0.9 : lisse(2, 7, r.but) * 0.35);
}
function volee() {
  const n = (2 + alea(3)) | 0,
    s = larg < haut ? larg * 0.03 : larg * 0.012,
    y = haut * alea(0.22, 0.4),
    v = larg * alea(0.05, 0.08);
  for (let i = 0; i < n; i++)
    oiseaux.push({
      x: -20 - i * s * 3.6 - alea(s),
      y: y + Math.abs(i - 1) * s * 1.6 + alea(s),
      v: v * alea(0.95, 1.05),
      s: s * alea(0.8, 1.1),
      p: alea(TAU),
      b: alea(5.5, 7),
      c: rien.jour > 0.4 ? 'rgba(24,52,92,.85)' : 'rgba(30,26,72,.9)'
    });
}
function brise(x) {
  uPre.uRafale.value = Math.min(1.4, uPre.uRafale.value + 0.7);
  son.souffle(500, 260, 0.6, 1.6, 0.28, 'bandpass', 0, 0.5, 1);
  if (oiseaux.length < 4) volee();
} // à la fin, toucher ne fait plus que du vent
function arreteRien() {
  const r = rien;
  $('fin').classList.remove('vu');
  r.ph = '';
  r.but = 0;
  r.jour = 0;
  r.i = r.i2 = 0;
  uFond.uPose.value.fill(0);
  uFond.uJour.value = 0;
  uFond.uSoleil.value.set(2.1, 3.2);
  pre.visible = false;
  uPre.uRafale.value = 0;
  uPre.uChute.value.z = 0;
  lacheFils = false;
  envols = [];
  oiseaux = [];
  parole = null;
  poseFenetre(0);
  son.tais();
  son.nature(0);
  mur.material.opacity = OMBRE;
  stats.lache = 0;
}

/* ========== 32. Cadrage et boucle ========== */
let vueH = 20,
  vueL = 10,
  trauma = 0,
  gel = 0,
  lent = 1,
  finLent = 0,
  valLent = 1,
  zoom = 0,
  zoomA = 0,
  avant = performance.now(),
  lentes = 0,
  images = 0,
  demiTour = 0,
  distance = 60,
  zone = { h: 0.17, b: 0.82 };
const cadre = { h: 0.5, x: 0.5, y: 0.5, rx: 0, ry: 0, rz: 0, px: 0 };
function vise3D() {
  // place du téléphone à l'écran selon le moment
  const p = larg < haut,
    a = larg / haut,
    z = zone,
    m = (z.h + z.b) / 2;
  let c;
  if (etat === 'accueil') {
    c = p
      ? { h: 0.6, x: 0.5, y: z.h + 0.012 + 0.3, rx: -0.05, ry: -0.34, rz: 0.05 }
      : { h: 0.8, x: 0.76, y: 0.5, rx: -0.06, ry: -0.42, rz: 0.06 };
    if (demiTour > 0) c.ry = -2.72;
  } // choisir une couleur montre le dos
  else if (etat === 'eclate') c = cadreEclate();
  else if (etat === 'rien' || etat === 'fin' || (etat === 'voyage' && poste === RIEN))
    c = p ? { h: 0.485, x: 0.5, y: 0.475 } : { h: 0.6, x: 0.5, y: 0.47 };
  else
    c = scn?.cadre ? scn.cadre(p, a) : p ? { h: Math.min(0.6, z.b - z.h - 0.045), x: 0.5, y: m } : { h: 0.68, x: 0.54, y: 0.47 };
  if (JEU.pose) Object.assign(c, { h: 0.8, y: 0.42, x: 0.5 }, JEU.pose);
  for (const k of ['rx', 'ry', 'rz', 'px']) c[k] ??= 0;
  c.h = Math.min(c.h, ((etat === 'accueil' ? 0.74 : 0.66) * a * H) / L);
  return c;
}
function mesureZone() {
  const t = tab.cadre,
    b = $('bas').getBoundingClientRect();
  if (t && tab.mode !== 'regle') {
    document.documentElement.style.setProperty('--tb', t.y + t.h + 'px');
  }
  if (t && tab.mode !== 'regle')
    zone = larg < haut ? { h: (t.y + t.h) / haut, b: (b.top || haut * 0.82) / haut } : { h: 0.02, b: 0.86 };
}
function taille() {
  larg = innerWidth;
  haut = innerHeight;
  dpr = dprMax;
  rendu.setPixelRatio(dpr);
  rendu.setSize(larg, haut, false);
  for (const n of ['calque', 'tableau']) {
    const c = $(n);
    c.width = larg * dpr;
    c.height = haut * dpr;
  }
  cam.aspect = larg / haut;
  cam.updateProjectionMatrix();
  uFond.uTn.value.set(larg < haut ? -0.02 : 0.02, larg < haut ? 0.03 : 0.02, larg < haut ? 1.2 : (1.32 * haut) / larg);
  const e = etat,
    t = tab.texte.slice(),
    n = tab.nb;
  tab.cadre = null;
  if (e === 'accueil') accueille();
  else if (e === 'regle') {
    dispose('regle');
    page(REGLE()[Math.min(iR, 2)]);
  } else {
    dispose('jeu');
    tab.nb = '';
    nombre(n.trim());
    t.forEach((s, i) => s !== undefined && ecris(i, s, false));
  }
  mesureZone();
}
function boucle(t) {
  // mesure le temps et baisse la définition si l'appareil peine
  requestAnimationFrame(boucle);
  const reel = (t - avant) / 1000;
  avant = t;
  if (reel <= 0 || JEU.pause) return;
  if (reel > 0.037 && reel < 0.4) {
    if (++lentes > 45 && images < 1200 && dprMax > 1.25) {
      dprMax = Math.max(1.25, dprMax - 0.35);
      lentes = 0;
      taille();
    } else if (lentes > 90 && lampe.castShadow) {
      lampe.castShadow = false;
      mur.visible = false;
    }
  } else lentes = Math.max(0, lentes - 0.5);
  image(reel > 0.5 ? 0.016 : Math.min(reel, 0.05));
}
let prochainCoeur = 0,
  pretes = 0;
function battement(dt) {
  // son cœur s'emballe quand il perd la partie, puis ralentit quand on le lâche
  prochainCoeur -= dt;
  if (prochainCoeur > 0) return;
  const u = rien.ph === 'valse' ? rien.i / 8 : 0,
    g =
      etat === 'jeu'
        ? Math.max(lisse(0.62, 0.15, vie), lisse(1.2, 3.6, repos) * 0.7)
        : etat === 'rien' && ['tente', 'valse', 'rechute'].includes(rien.ph)
          ? 0.9 - lisse(0.2, 0.9, u) * 0.9
          : 0;
  prochainCoeur = etat === 'jeu' ? mele(0.95, 0.42, lisse(0.62, 0.15, vie)) : mele(0.62, 2.2, lisse(0, 0.8, u));
  if (g > 0.02) son.coeur(g * 0.8);
}
function prepare() {
  // pendant l'accueil : sculpte les personnages un par un et compile les matières, pour que rien n'accroche ensuite
  if (images < 50 || images % 9 || pretes > aPreparer.length || doigts.size) return false;
  if (pretes < aPreparer.length) aPreparer[pretes]();
  else {
    const v = [];
    scene.traverse(o => {
      if (!o.visible) {
        v.push(o);
        o.visible = true;
      }
    });
    rendu.compile(scene, cam);
    for (const o of v) o.visible = false;
  }
  pretes++;
  return true;
}
const _qa = new T3.Quaternion(),
  _pa = new V3(),
  _eu = new T3.Euler(),
  STUDIOS = { lave: new V3(0.34, 0.1, 0.04), opera: new V3(0.13, 0.11, 0.15), rien: new V3(0.86, 0.88, 0.9) };
function poseTel(dt) {
  // suspendu à ses fils, ou tenu par une scène
  pend.v += (-pend.a * 15 - pend.v * 1.9) * dt;
  pend.a += pend.v * dt;
  const re =
    etat === 'accueil'
      ? 1
      : etat === 'rien' || etat === 'fin'
        ? 0.1 * (1 - lisse(2, 6, rien.but))
        : scn || etat === 'eclate'
          ? 0.12
          : 0.35;
  _eu.set(
    cadre.rx + Math.sin(T * 0.8) * 0.05 * re + souris.y * 0.16 * re,
    cadre.ry + Math.sin(T * 0.55) * 0.11 * re + souris.x * 0.22 * re,
    cadre.rz + Math.sin(T * 0.43) * 0.02 * re + pend.a
  );
  _qa.setFromEuler(_eu);
  _pa.set(Math.sin(pend.a) * 17, Math.sin(T * 0.9) * 0.16 * re, 0);
  if (etat === 'rien' && rien.ph === 'chute') {
    _pa.y = rien.y;
    _pa.x = rien.rz * 2.4;
    _qa.setFromEuler(_eu.set(rien.rz * 0.5, rien.rz * 0.7, -rien.rz));
  }
  if (scn?.rot) {
    if (etat === 'voyage' && scn.prise) poseK = lisse(scn.prise[0], scn.prise[1], tV / dV);
    const k = adouci(borne(poseK));
    _qa.slerp(scn.rot, k);
    _pa.lerp(scn.pos, k);
    _pa.y += Math.sin(k * Math.PI) * 1.6;
  }
  if (raccord > 0) {
    raccord = Math.max(0, raccord - dt / 0.45);
    const k = adouci(raccord);
    _qa.slerp(telQ, k);
    _pa.lerp(telP, k);
  }
  tel.quaternion.copy(_qa);
  tel.position.copy(_pa);
}
function dessine() {
  // pendant un voyage, le décor qui arrive ne dépasse pas de son mur : l'écran est dessiné en deux morceaux
  const r = scn?.racine,
    z = scn?.murZ ?? -5;
  if (etat !== 'voyage' || !r || Math.abs(S1 - S) < 0.004) {
    mur.position.z = z;
    rendu.render(scene, cam);
    return;
  }
  const bord = i => borne((0.5 + (i - S) * REG.pas) * larg, 0, larg),
    a = bord(poste - 0.5),
    b = bord(poste + 0.5);
  rendu.setScissorTest(true);
  if (b - a > 1) {
    mur.position.z = z;
    rendu.setScissor(a, 0, b - a, haut);
    rendu.render(scene, cam);
  }
  r.visible = false;
  mur.position.z = -5;
  for (const [x, l] of [
    [0, a],
    [b, larg - b]
  ])
    if (l > 1) {
      rendu.setScissor(x, 0, l, haut);
      rendu.render(scene, cam);
    }
  r.visible = true;
  rendu.setScissorTest(false);
}
function image(reel, sansDessin) {
  images++;
  T += reel;
  if (document.body.dataset.etat !== etat) document.body.dataset.etat = etat;
  for (let i = 0; i < minuteurs.length; i++)
    if (minuteurs[i].t <= T) {
      const m = minuteurs.splice(i--, 1)[0];
      m.f();
    }
  let dt = 0;
  if (gel > 0) gel -= reel;
  else {
    lent += ((T < finLent ? valLent : 1) - lent) * Math.min(1, reel * (T < finLent ? 30 : 7));
    dt = reel * lent;
  }
  for (const f of frappes) if (!f.ok && !f.non && T >= f.t) frappeMarteau(f);
  frappes = frappes.filter(f => !f.ok && !f.non);
  if (etat === 'voyage') majVoyage(Math.min(reel, 0.034));
  if (scn && (etat === 'jeu' || etat === 'voyage')) {
    const s = scn;
    s.maj(reel, dt);
    combo = 0;
    if (!['azote', 'lave', 'raclette'].includes(POSTES[poste].id)) U.uAllume.value = mele(U.uAllume.value, 1, 0.2);
  }
  if (etat === 'jeu') {
    if (!scn) {
      brulage(reel);
      if (etat === 'jeu') emballe(reel);
      if (T - derniere > REG.tempsCombo) combo = 0;
      U.uAllume.value = vie < 0.45 && Math.random() < reel * (6 - vie * 9) ? alea(0.15, 0.6) : mele(U.uAllume.value, 1, 0.2);
    }
    battement(reel);
    nombre(Math.ceil(joursTotal * vie - 0.01));
    // ne plus toucher : il s'inquiète, puis la chaîne part toute seule vers « Rien »
    if (!doigts.size && vie > 0 && !scn?.seul) {
      const a = repos;
      repos += reel;
      if (regleDite) {
        if (a < 1.5 && repos >= 1.5) dire('Hé ?', 0.8);
        if (a < 2.9 && repos >= 2.9) dire('Tu es là ?', 1.1);
      }
      if (repos > REG.repos[regleDite ? 1 : 0]) voyage(RIEN, 3.6);
    } else repos = 0;
  } else if (etat === 'eclate') {
    tE += reel;
    S = mele(S, poste, 1 - Math.exp(-reel * 4));
    U.uAllume.value = mele(U.uAllume.value, 0.42, 1 - Math.exp(-reel * 3));
    for (const m of morceaux)
      if (!sobre) {
        m.w.z += Math.sin(T * 1.1 + m.cx * 2) * 0.05 * dt * 30;
        m.w.y += Math.cos(T * 0.9 + m.cy) * 0.05 * dt * 30;
      }
    if (tE > 4.9) passe();
  } else if (etat === 'regle') {
    tR += reel;
    if (tR > (iR === 0 ? 3.8 : 3.1)) pageSuivante();
  } else if (etat === 'rien' || etat === 'fin') {
    majRien(reel);
    battement(reel);
    if (etat === 'rien') U.uAllume.value = 1;
  } else if (etat === 'accueil' && !prepare() && Math.random() < reel * 0.55 && !E.image) {
    const i = choix([1, 2, 3, 4, 5, 6, 8, 9, 10, 14, 15]);
    E.badges[i] = Math.min(100, E.badges[i] + 1);
    dessineBase();
    dessineEcran();
  }
  if (E.mot && T > E.finMot) {
    E.mot = '';
    dessineEcran();
  }
  if (![...doigts.values()].some(d => d.mode === 'feu')) {
    U.uBraise.value *= Math.exp(-reel * 0.75);
    U.uFeu.value.z *= Math.exp(-reel * 9);
  }
  U.uT.value = T;
  U.uGlitch.value = mele(U.uGlitch.value, etat === 'jeu' ? (1 - vie) * 0.42 : 0, Math.min(1, reel * 5));
  if (E.mot) U.uGlitch.value = Math.min(U.uGlitch.value, 0.22);
  if (U.uReflet.value < 1.6) U.uReflet.value += reel * 2.6;
  etaleEncre(dt);
  if (etat === 'jeu' && !scn && !doigts.size && T - derniere > 0.7) prepare();
  const n = Math.max(1, Math.ceil(dt / 0.011));
  if (dt > 0) for (let i = 0; i < n; i++) physique(dt / n);
  if (frisson > 0) {
    frisson -= reel;
    const m = morceaux[0];
    if (m && !sobre) {
      m.p.x += Math.sin(T * 190) * 0.05;
      m.w.z += Math.sin(T * 170) * 0.25;
    }
  }
  for (const m of morceaux) {
    m.pose();
    const u = m.mesh.material.uniforms;
    u.uChaud.value *= Math.exp(-dt * (etat === 'eclate' ? 1.1 : 2.6));
    u.uEclat.value *= Math.exp(-reel * 16);
  }
  majDecors(reel, dt);
  bougeDebris(dt);
  bougeFeux(dt);
  bougeMarteaux(gel > 0 ? 0 : reel);
  // caméra
  if (demiTour > 0) demiTour -= reel;
  const c = vise3D(),
    v = 1 - Math.exp(-reel * (etat === 'voyage' ? 3.6 : etat === 'eclate' ? 4.2 : 6));
  for (const k in cadre) cadre[k] = mele(cadre[k], c[k], images < 3 ? 1 : v);
  zoomA = mele(zoomA, zoom, 1 - Math.exp(-reel * 14));
  zoom *= Math.exp(-reel * 2.2);
  vueH = (H / cadre.h) * (1 - zoomA);
  vueL = vueH * cam.aspect;
  cmParPx = vueH / haut;
  const D = (distance = vueH / (2 * Math.tan((cam.fov * Math.PI) / 360)));
  trauma = Math.max(0, trauma - reel * 2.1);
  const s = trauma * trauma,
    b = i => Math.sin(T * (41 + i * 7) + i * 2) * 0.6 + Math.sin(T * (67 + i * 11) + i) * 0.4;
  cam.position.set(
    -(cadre.x - 0.5) * vueL + b(1) * s * 0.75,
    -(0.5 - cadre.y) * vueH + b(2) * s * 0.75 + D * Math.sin(cadre.px),
    D * Math.cos(cadre.px)
  );
  cam.rotation.set(-cadre.px, 0, b(3) * s * 0.028);
  poseTel(Math.min(reel, 0.034));
  tel.updateMatrixWorld();
  majFils(reel);
  // couleurs du mur, sous lequel tout se reflète
  const P = POSTES[poste],
    cm = uFond.uMurs.value[poste],
    q = 1 - Math.exp(-reel * 5);
  U.uStudio.value.lerp(STUDIOS[P.id] || _a.copy(cm).multiplyScalar(0.96).addScalar(0.02), q);
  if (etat === 'voyage') couleur.setRGB(0.05, 0.03, 0.05);
  else couleur.setRGB(cm.x * 0.3, cm.y * 0.27, cm.z * 0.34);
  mur.material.color.lerp(couleur, q);
  matFil.color.lerp(couleur.set(P.encre), q);
  if (etat !== 'rien' && etat !== 'fin') mur.material.opacity = OMBRE;
  const f = (D + 5) / D;
  uFond.uS.value = S;
  uFond.uT.value = T;
  uFond.uVue.value.set(cam.position.x, cam.position.y, vueL * f, vueH * f);
  uFond.uPx.value = ((vueH * f) / (haut * dpr)) * 0.95;
  uFond.uBraises.value = 0.86 + 0.14 * Math.sin(T * 1.7);
  uPre.uSol.value = (-vueH * (1 - cadre.y)) / 1.09;
  uPre.uHt.value = Math.max(3.2, -uPre.uSol.value * 0.93 - 8.3);
  uPre.uDemi.value = vueL * 0.62;
  if (sansDessin) {
    scene.updateMatrixWorld();
    cam.updateMatrixWorld();
  } else if (etat !== 'regle' || tab.k < 1) dessine();
  calque(reel);
  majTableau(reel);
}

/* ========== 33. Démarrage ========== */
{
  const h = $('heures'),
    maj = () => {
      const v = +h.value,
        j = Math.round((v * 365) / 24);
      h.style.setProperty('--p', (v - 1) / 11);
      $('hTxt').textContent = String(v)
        .replace('.5', ' h 30')
        .replace(/^(\d+)$/, '$1 h');
      $('jTxt').textContent = j + ' jours';
      h.setAttribute('aria-valuetext', `${$('hTxt').textContent} par jour, ${j} jours par an`);
      if (etat === 'accueil' && tab.mode === 'accueil') ecris(1, j + ' jours par an', false);
    };
  h.addEventListener('input', () => {
    son.init();
    maj();
  });
  $('reglage').addEventListener('submit', e => {
    e.preventDefault();
    son.init();
    lancer();
  });
  for (const b of ['encore', 'quitter']) $(b).addEventListener('click', recommence);
  const nomme = () => {
    $('jouer').textContent =
      MODELE.court === 'iPhone'
        ? 'Casser mon iPhone'
        : MODELE.nom
          ? 'Casser mon ' + MODELE.nom
          : MODELE.tel
            ? 'Casser mon téléphone'
            : 'Casser le téléphone';
    $('modele').textContent = MODELE.nom && MODELE.nom !== 'iPhone' ? `On dirait un ${MODELE.nom}. ` : '';
  };
  nomme(); // le modèle ne sert qu'à l'affichage
  if (MODELE.court === 'Android')
    navigator.userAgentData
      ?.getHighEntropyValues?.(['model'])
      .then(v => {
        MODELE.nom = nomAndroid(v.model || '');
        nomme();
      })
      .catch(() => {});
  const nuancier = $('couleurs');
  COULEURS.forEach(([n, c], i) => {
    const l = document.createElement('label'),
      r = document.createElement('input'),
      s = document.createElement('span');
    r.type = 'radio';
    r.name = 'couleur';
    r.value = i;
    r.checked = i === 2;
    r.setAttribute('aria-label', n);
    s.style.background = c;
    l.append(r, s);
    nuancier.append(l);
    r.addEventListener('change', () => {
      peintDos(c);
      demiTour = 1.9;
      son.init();
      son.tourne();
    });
  });
  const barre = $('postes');
  POSTES.forEach((p, i) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.dataset.i = i;
    b.style.setProperty('--m', p.mur);
    b.style.setProperty('--e', p.encre);
    b.setAttribute('aria-label', p.nom);
    b.innerHTML = svgPicto(p.id);
    b.addEventListener('click', () => {
      son.init();
      if (i !== poste && (etat === 'jeu' || (etat === 'rien' && !['mot', 'chute', 'matin'].includes(rien.ph)))) voyage(i);
    });
    barre.append(b);
  });
  $('imageTxt').addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      $('image').click();
    }
  });
  $('image').addEventListener('change', e => {
    const f = e.target.files[0];
    if (!f) return;
    const u = URL.createObjectURL(f),
      i = new Image();
    i.onload = () => {
      E.image = i;
      papier();
      dessineBase();
      dessineEcran();
      $('imageTxt').firstChild.textContent = 'Changer d’écran';
      URL.revokeObjectURL(u);
    };
    i.onerror = () => {
      $('imageTxt').firstChild.textContent = 'Image illisible, essaie une capture d’écran';
    };
    i.src = u;
  });
  $('son').addEventListener('click', () => {
    const m = !son.muet;
    son.init();
    son.regle(m);
    $('son').setAttribute('aria-pressed', m);
    $('son').setAttribute('aria-label', m ? 'Remettre le son' : 'Couper le son');
    $('ondes').setAttribute('visibility', m ? 'hidden' : 'visible');
    $('croix').setAttribute('visibility', m ? 'visible' : 'hidden');
  });
  $('partage')?.addEventListener('click', async () => {
    // seulement dans la version « site » : sur claude.ai, le bouton de partage est fourni
    const lien = location.href.split('#')[0];
    try {
      if (navigator.share)
        await navigator.share({ title: 'Lâche-moi', text: 'Casse ton téléphone. Puis essaie de le lâcher.', url: lien });
      else {
        await navigator.clipboard.writeText(lien);
        $('partage').textContent = 'Lien copié';
      }
    } catch {}
  });
  addEventListener('resize', taille);
  document.addEventListener('visibilitychange', () => {
    avant = performance.now();
    if (document.hidden) son.ctx?.suspend();
    else son.ctx?.resume();
  });
  maj();
  peintDos(COULEURS[2][1]);
  neuf();
  papier();
  entier();
  morceaux[0].fk = 1;
  dessineBase();
  dessineEcran();
  taille();
  habille();
  peintNumero(0, 0);
  requestAnimationFrame(boucle);
  const F = document.fonts;
  if (F)
    Promise.all([
      F.load('700 40px B612', 'LÂCHE'),
      F.load('400 20px B612', 'é'),
      F.load('400 16px "B612 Mono"', '6 h'),
      F.load('600 30px Inter', 'é'),
      F.load('700 30px Inter', 'é')
    ])
      .then(() => {
        numeros.fill(-1);
        peintNumero(0, poste);
        tab.tuiles.clear();
        tab.sale = true;
        dessineBase();
        dessineEcran();
        mesureZone();
      })
      .catch(() => {});
}
window.JEU = {
  pause: false,
  image,
  scene,
  cam,
  rendu,
  lampe,
  mur,
  SCENES,
  POSTES,
  OUVRABLES,
  ouvreAppli,
  E,
  get scn() {
    return scn;
  },
  doigts,
  son,
  REG,
  entree,
  U,
  uFond,
  uPre,
  rien,
  tab,
  get paysage() {
    return gL.canvas;
  },
  get etat() {
    return etat;
  },
  get vie() {
    return vie;
  },
  set vie(v) {
    vie = v;
  },
  get poste() {
    return poste;
  },
  get casses() {
    return casses;
  },
  get repos() {
    return repos;
  },
  set repos(v) {
    repos = v;
  },
  get morceaux() {
    return morceaux;
  },
  get stats() {
    return stats;
  },
  lancer,
  recommence,
  voyage,
  eclate,
  acheve,
  regle,
  passe,
  pageSuivante,
  aller(e) {
    etat = e;
  }
};
}
