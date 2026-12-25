// Le train, de la queue à la tête. x vers l'avant, z vers la droite, en mètres. Une seule source pour les règles, l'image et Blender.
export const LARG = 1.55, SOL_Y = -1.15, H = 2.5;
const W = (k, n, ou, x0, x1) => ({ k, n, ou, x0, x1, z0: -1.6, z1: 1.6 });
export const WAGONS = [W('fourgon', 'Fourgon', 'dans le fourgon', -31, -22), W('atelier', 'Atelier', 'à l\'atelier', -20.8, -11.8), W('resto', 'Wagon-restaurant', 'au wagon-restaurant', -10.6, -.6), W('tender', 'Charbon', 'au charbon', .6, 6.2), W('loco', 'Locomotive', 'à la locomotive', 7.4, 11.4)];
export const SALLES = WAGONS, QUEUE = [-32.3, -21.4, -11.2, 0]; // où commence le train quand il ne reste que les wagons i et suivants
export const PASSERELLES = [[-22, -20.8], [-11.8, -10.6], [-.6, .6], [6.2, 7.4]];
export const wagon = x => x < -21.4 ? 0 : x < -11.2 ? 1 : x < 0 ? 2 : x < 6.8 ? 3 : 4;
const e = .1, PO = .56; // épaisseur des parois, demi-largeur des portes
export const PAROIS = []; // [x0, z0, x1, z1]
const bout = (k, a, b) => { const q = k ? .98 : PO; for (const s of [-1, 1]) PAROIS.push([a, s < 0 ? -1.7 : q, b, s < 0 ? -q : 1.7]); }; // le charbon et la locomotive se font face, grand ouverts
for (const w of WAGONS) { for (const s of [-1, 1]) PAROIS.push(s < 0 ? [w.x0, -1.7, w.x1, -1.6] : [w.x0, 1.6, w.x1, 1.7]); bout(w.k == 'loco', w.x0 - e, w.x0); if (w.k != 'loco') bout(w.k == 'tender', w.x1, w.x1 + e); }
PAROIS.push([11.4, -1.7, 11.6, 1.7]);
export const RAMBARDES = [[-32.3, -1.15, -32.2, 1.15], [-32.3, -1.2, -31, -1.12], [-32.3, 1.12, -31, 1.2]]; for (const [a, b] of PASSERELLES) for (const s of [-1, 1]) { const q = a > 6 ? 1.02 : .78; RAMBARDES.push(s < 0 ? [a, -q - .08, b, -q] : [a, q, b, q + .08]); }
// ouvertures sur les côtés : [x0, x1, bas, haut] ; ce que l'on lance par là quitte le train
export const FENETRES = [[-25.6, -23.4, 0, 2.2], [-19.6, -18.2, 1, 2.05], [-17.2, -15.8, 1, 2.05], [-14.6, -13.4, 1, 2.05], [-9.4, -7.9, .95, 2.1], [-6.9, -5.1, .95, 2.1], [-4.5, -3.0, .95, 2.1], [1.2, 5.6, 1.25, 9], [8.6, 10.5, 1.05, 2.1]];
export const PORTES_COTE = [-25.6, -23.4]; // les grandes portes du fourgon, barrées à hauteur de taille
// meubles : [nom, x, z, angle, demi-largeur, demi-profondeur, hauteur]
export const MEUBLES = [['etagere', -29.2, -1.3, 0, 1.2, .28, 1.95], ['cloison', -26.9, 1.0, 0, .06, .6, 2.2], ['malles', -30.45, 1.2, 0, .42, .38, .9], ['paille', -28, 1.2, 0, .36, .34, .62], ['etabli', -18.6, -1.25, 0, 1.15, .33, .9], ['ratelier', -17.1, 1.42, 0, .6, .17, .78], ['armoire', -14.9, 1.25, 0, .5, .33, 2.0], ['tonneaux', -12.5, -1.15, 0, .5, .42, 1.0], ['table', -5.6, 0, 0, 1.75, .42, .8], ['poele', -1.35, 1.12, 0, .3, .3, 1.1], ['buffet', -9.85, -1.2, 0, .6, .36, 1.0], ['tas', 3.4, -.72, 0, 1.9, .86, 1.25], ['tabouret', 8.2, 1.2, 0, .2, .2, .5]].map(([k, x, z, a, dx, dz, h]) => ({ k, x, z, a, dx, dz, h }));
export const TAS = { x: 3.4, z: -.72, dx: 1.9, dz: .86 };
export const FOYER = { x: 11.4, y: .85, z: 0 }, SOUPAPE = { x: 11.35, y: 1.45, z: -1.08 }, SIFFLET = { x: 10.5, y: 1.85, z: 1.3 };
// raccords du tuyau de vapeur : c'est là que ça fuit
export const RACCORDS = [[-29.9, 1, 0], [-22.7, -1, 0], [-20.1, 1, 1], [-15.2, -1, 1], [-12.6, 1, 1], [-10.0, 1, 2], [-7.4, -1, 2], [-2.5, -1, 2], [5.9, 1, 3], [7.95, -1, 4]].map(([x, s, w]) => ({ x, y: 1.4, z: s * 1.5, nx: 0, nz: -s, w }));
export const FEUX = [{ x: -28.0, y: .75, z: 1.15, w: 0 }, { x: -18.0, y: 1.0, z: -1.2, w: 1 }, { x: -1.35, y: 1.0, z: 1.12, w: 2 }];
export const ALARMES = [{ x: -26.1, y: 1.6, z: -1.5, nz: 1, w: 0 }, { x: -16.4, y: 1.6, z: 1.5, nz: -1, w: 1 }, { x: -9.0, y: 1.6, z: 1.5, nz: -1, w: 2 }];
export const ATTELAGES = [{ x: -21.4, y: .95, z: .66, w: 1 }, { x: -11.2, y: .95, z: .66, w: 2 }, { x: 0, y: .95, z: .66, w: 3 }]; // tirer : on perd tous les wagons d'avant w
export const LAMPES = [[-29, 0, 1], [-25, 0, 1], [-18.8, 0, 1], [-14, 0, 1], [-9, 0, .7], [-2.2, 0, .7], [3.4, .8, .7], [9.2, .4, .5]], LAMPE_TABLE = [-5.6, 0];
export const RATELIER = [[-17.1, 1.4], [-16.75, 1.4], [-17.45, 1.4]], EXTINCTEURS = [[-20.35, -1.3], [7.75, .95]];
// le lest : tout ce qui pèse et que l'on peut jeter
export const LEST = [['malle', -30.3, .3], ['valise', -29.3, .9], ['tonneau', -27.7, -.9], ['caisse', -26.2, -1.1], ['caisse', -22.9, .95], ['valise', -19.4, .9], ['caisse', -13.2, .9], ['chaise', -8.4, 1.1], ['chaise', -2.9, 1.1], ['chaise', -2.6, -1.1], ['valise', -10.0, .55], ['tonneau', -14.2, -1.1]];
