// Vice caché : règles et physique, sans affichage. Tourne aussi dans Node.
// Repère : x à droite, y en haut, la route descend vers -z. s = -z = mètres parcourus.
import { DEF, NAMES } from './defs-1798125757.js';
export { DEF, NAMES };
export const DT = 1 / 60;
const hyp = Math.hypot, clamp = (v, a, b) => Math.max(a, Math.min(b, v)), TAU = Math.PI * 2;
// h : demi-tailles ; b : boîtes de collision [cx,cy,cz,hx,hy,hz] ; seat : places assises ; m : masse ; f : frottement au sol
// objets débloqués quand la caisse (tout ce qu'on a vendu) grossit
export const UNLOCK = [[600, 'moteur'], [1500, 'piano'], [3000, 'canon'], [5000, 'fusee']];
export const FIN = 1000, ROUNDS = 3, GOAL = 1200, ROT = 15, COIN = 2; // marché à 1 000 m ; traître : euros à gagner en 3 descentes ; le volant change toutes les 15 s
export const GATES = [['haut', 96, 4.9], ['haut', 478, 4.9], ['haut', 790, 4.9]], HOLES = [];
export const ZONES = [[0, 'Le village'], [135, 'La montagne'], [330, 'Les tournesols'], [480, 'Les lavandes'], [700, 'Le mur'], [930, 'Le marché, en bas !']];

// ---------- maths de rotation (x,y,z,w)
export const Q = { id: [0, 0, 0, 1], mul: (a, b) => [a[3] * b[0] + a[0] * b[3] + a[1] * b[2] - a[2] * b[1], a[3] * b[1] - a[0] * b[2] + a[1] * b[3] + a[2] * b[0], a[3] * b[2] + a[0] * b[1] - a[1] * b[0] + a[2] * b[3], a[3] * b[3] - a[0] * b[0] - a[1] * b[1] - a[2] * b[2]], inv: a => [-a[0], -a[1], -a[2], a[3]], ax: (x, y, z, t) => { const s = Math.sin(t / 2); return [x * s, y * s, z * s, Math.cos(t / 2)]; },
  rot: (q, v) => { const [x, y, z, w] = q, [a, b, c] = v, ix = w * a + y * c - z * b, iy = w * b + z * a - x * c, iz = w * c + x * b - y * a, iw = -x * a - y * b - z * c; return [ix * w - iw * x - iy * z + iz * y, iy * w - iw * y - iz * x + ix * z, iz * w - iw * z - ix * y + iy * x]; } };
const o3 = v => ({ x: v[0], y: v[1], z: v[2] }), o4 = q => ({ x: q[0], y: q[1], z: q[2], w: q[3] }), a3 = o => [o.x, o.y, o.z], a4 = o => [o.x, o.y, o.z, o.w], add = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]], sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], mul = (a, k) => [a[0] * k, a[1] * k, a[2] * k], dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], nor = a => mul(a, 1 / (hyp(...a) || 1));

// ---------- la route : pente, virages, bosses, tremplins
const KEY = [[0, 0], [2, -.05], [14, -.23], [120, -.25], [150, -.2], [205, -.42], [330, -.36], [365, -.2], [405, -.45], [540, -.4], [572, -.18], [610, -.32], [650, -.36], [705, -.55], [800, -.45], [842, -.2], [885, -.38], [960, -.28], [1000, -.08], [1040, 0], [1200, 0]];
const slope = s => { if (s <= 0) return 0; for (let i = 1; i < KEY.length; i++) if (s < KEY[i][0]) { const [a, b] = KEY[i - 1], [c, d] = KEY[i], t = (s - a) / (c - a); return b + (d - b) * t * t * (3 - 2 * t); } return .05; };
export const LEN = 1150; const YS = new Float32Array(LEN * 2 + 200); { let y = 0; for (let i = 1; i < YS.length; i++) { y += slope(i / 2) * .5; YS[i] = y; } }
// tremplins : [mètre, longueur, hauteur, décalage, demi-largeur]
export const RAMPS = [[222, 9, 1.25, -4.5, 2.7], [395, 9, 1.3, 4.5, 2.7], [545, 9, 1.25, -3.5, 2.7], [690, 10, 1.5, 0, 3.2], [862, 9, 1.25, 4.5, 2.7]];
export const roadY = s => { if (s <= 0) return 0; const u = Math.min(s * 2, YS.length - 2), i = u | 0; return YS[i] + (YS[i + 1] - YS[i]) * (u - i); };
export const roadX = s => { if (s < 20) return 0; const e = Math.min(1, (s - 20) / 110), f = s > 940 ? Math.max(0, 1 - (s - 940) / 90) : 1, g = 1 - (1 - f) * (1 - f); return e * e * (3 - 2 * e) * (17 * Math.sin((s - 20) / 72) + 8 * Math.sin((s - 20) / 37 + 1)) * (.35 + .65 * g); };
export const ROADW = 9.5;
export const bump = (x, s) => { if (s < 18) return 0; let y = .05 * Math.sin(s * .31 + x * .2) * Math.sin(x * .5 + s * .07); for (const [a, l, h, o, w] of RAMPS) if (s > a && s < a + l) y += h * ((s - a) / l) ** 2 * Math.max(0, Math.min(1, (w + .5 - Math.abs(x - o)) / .5)); return y; };
// les bords remontent comme une piste de bobsleigh : on peut rouler dessus, ça ramène au milieu
export const groundY = (x, z) => { const s = -z; if (s < 1) return 0; const d = x - roadX(s), a = Math.abs(d); let y = roadY(s); if (a < ROADW) y += bump(d, s); else { const e = a - ROADW, k = Math.max(0, Math.min(1, (s - 128) / 40)) * (s > FIN - 50 ? Math.max(0, 1 - (s - FIN + 50) / 40) : 1); y += .12 * Math.min(1, (s - 1) / 12) * (1 - k) + k * (Math.min(4.2, e * e * .035 + e * .12) + .3 * Math.sin(s * .13 + d * .2) * Math.min(1, e / 6)); } return y; };
// bottes de foin et billets, toujours aux mêmes endroits : la piste s'apprend
const seq = (n => () => (n = n * 16807 % 2147483647) / 2147483647)(4711);
export const OBST = [], COINS = []; { const libre = s => !RAMPS.some(r => s > r[0] - 14 && s < r[0] + 48) && !GATES.some(g => Math.abs(s - g[1]) < 12);
  for (let s = 150, i = 0; s < FIN - 45; s += 21 + seq() * 9, i++) { if (!libre(s)) continue; const n = 2 + (seq() * 2.4 | 0), trou = (seq() - .5) * 13; for (let k = 0; k < n; k++) { let x = (seq() - .5) * 16.5; if (Math.abs(x - trou) < 3.2) x = trou + (x < trou ? -3.4 : 3.4); if (Math.abs(x) < 8.8 && !OBST.some(o => o[1] == s && Math.abs(o[2] - x) < 1.4)) OBST.push(['paille', s, x]); } if (i % 2) for (let k = 0; k < 4; k++) COINS.push([s + k * 3.2, trou, 0]); }
  for (const [a, l, h, o] of RAMPS) for (let k = 0; k < 6; k++) COINS.push([a + l + 3 + k * 4, o * (1 - k * .05), 2.6 + k * .5 - k * k * .13]); }
// tout ce qu'on peut défoncer : l demi-largeur, p demi-profondeur, h hauteur, f vitesse perdue, J secousse, g euros gagnés
export const CASSE = { cageots: { l: 1.4, p: .35, h: 1.3, f: .02, J: 0, g: 10 }, melons: { l: .85, p: .55, h: 1.2, f: .02, J: 0, g: 10 }, vitre: { l: 1.85, p: .4, h: 2.6, f: .02, J: 0, g: 15 }, barriere: { l: 1.75, p: .15, h: 1.2, f: .03, J: 0, g: 0 }, cabane: { l: 2.25, p: 1.35, h: 3, f: .1, J: 2, g: 30 }, mur: { l: 1.75, p: .25, h: 1.7, f: .22, J: 4.6, g: 0 }, etal: { l: .8, p: 1.2, h: 2.4, f: .04, J: 0, g: 10 }, lampadaire: { l: .2, p: .2, h: 3.4, f: .02, J: 0, g: 0 } };
// [sorte, mètre, décalage, angle, modèle]
export const DEST = []; { const put = (k, s, x, a = 0, m = k) => DEST.push([k, s, x, a, m]), P2 = Math.PI / 2;
  for (let i = 0; i < 15; i++) { const d = i % 2 ? 1 : -1; put('etal', 7 + i * 7.6, d * (ROADW + 1.15), -d * P2, 'etal' + (1 + i % 3)); } for (let i = 0; i < 9; i++) { const d = i % 2 ? -1 : 1; put('lampadaire', 3 + i * 14.5, d * (ROADW + .3), d > 0 ? Math.PI : 0); }
  for (const d of [-1, 1]) for (let j = 0; j < 12; j++) { put('etal', FIN + 5 + j * 7, d * (ROADW + 1.3), -d * P2, 'etal' + (1 + (j + (d > 0 ? 1 : 0)) % 3)); if (j % 2) put('lampadaire', FIN + 8.4 + j * 7, d * (ROADW - .3), d > 0 ? Math.PI : 0); }
  [['cageots', 34, -5], ['melons', 47, 4.5], ['cageots', 62, 6], ['vitre', 78, -3], ['melons', 110, -6], ['cageots', 122, 3]].forEach(q => put(...q));
  // barrages : quatre murs et une seule barrière en bois, à viser
  for (const [s, t] of [[300, 1], [450, 3], [630, 0], [820, 4]]) for (let i = 0; i < 5; i++) put(i == t ? 'barriere' : 'mur', s, (i - 2) * 3.75);
  for (const [s, x] of [[262, 5], [360, -3], [575, 4], [742, -4], [890, 0]]) put('cabane', s, x);
  const sac = ['cageots', 'vitre', 'melons', 'cageots', 'barriere', 'melons', 'vitre']; for (let s = 160, i = 0; s < FIN - 30; s += 13 + seq() * 8, i++) { const x = (seq() - .5) * 15; if (RAMPS.some(r => s > r[0] - 4 && s < r[0] + r[1] + 4) || DEST.some(d => Math.abs(d[1] - s) < 7 && Math.abs(d[2] - x) < 5) || OBST.some(o => Math.abs(o[1] - s) < 4 && Math.abs(o[2] - x) < 3.4) || [300, 450, 630, 820].some(b => s > b - 16 && s < b + 5)) continue; put(sac[i % 7], s, x); }
}
{ const b = OBST.filter(o => ![300, 450, 630, 820].some(s => o[1] > s - 16 && o[1] < s + 7) && !DEST.some(d => d[0] == 'cabane' && Math.abs(d[1] - o[1]) < 6 && Math.abs(d[2] - o[2]) < 4)); OBST.splice(0, OBST.length, ...b); }
// rangées de bottes de paille : toute la largeur, il faut sauter
export const BARS = [300, 450, 630, 820], ROWS = [150, 190, 340, 500, 605, 660, 730, 905, 955].filter(s => !RAMPS.some(r => s > r[0] - 22 && s < r[0] + r[1] + 40) && !GATES.some(g => Math.abs(g[1] - s) < 22) && !BARS.some(b => Math.abs(b - s) < 22) && !DEST.some(d => d[0] == 'cabane' && Math.abs(d[1] - s) < 14));
for (let i = OBST.length; i--;) if (ROWS.some(s => Math.abs(OBST[i][1] - s) < 9)) OBST.splice(i, 1); for (let i = DEST.length; i--;) if (ROWS.some(s => Math.abs(DEST[i][1] - s) < 6) && Math.abs(DEST[i][2]) < ROADW) DEST.splice(i, 1);
for (const s of ROWS) { for (let x = -8.55; x < 9; x += 1.9) OBST.push(['paille', s, x]); for (const x of [-5, 0, 5]) COINS.push([s + 1, x, 3.9]); } for (const s of BARS) for (const x of [-6, -3, 0, 3, 6]) COINS.push([s + 1.5, x, 4.3]);
// saut : plus l'engin est lourd, moins il décolle. Bonus de vitesse : 5 € par seconde gagnée sur TBON.
export const jumpV = M => Math.max(4.9, Math.min(7.4, 7.4 - (M - 250) / 100 * .38)), TBON = 70, MEDALS = [[350, 'bronze'], [600, 'argent'], [850, 'or']];
// pneus lâchés d'en haut : [mètre où ils arrivent, nombre]
export const PNEUS = [[185, 4], [330, 5], [505, 6], [640, 5], [735, 8], [905, 6]];
export const GOODS = ['nain', 'nain', 'tele', 'tonneau', 'tonneau', 'armoire', 'frigo', 'lavelinge', 'enclume', 'cheval', 'ruche', 'barbecue', 'baignoire', 'canape', 'fauteuil', 'canoe', 'caddie', 'landau', 'matelas', 'porte', 'planche', 'echelle', 'parasol', 'skate', 'rouevelo', 'rouebois', 'pneu'];
export const YARD = { z: 6.4 }, SPOTS = [[-6.3, 4.2, 1.57], [6.3, 4.2, -1.57], [-6.3, 9.6, 1.57], [6.3, 9.6, -1.57], [0, 12.6, 0]], HX = 2.2, HZ = 3.3;
// les six places : volant devant, frein derrière, et deux personnes de chaque côté sur les marchepieds
export const PLACES = [[0, .34, -2.35, 1], [0, .34, 2.42, 1], [-1.84, -.06, -.5, 0], [1.84, -.06, .5, 0], [-1.84, -.06, .5, 0], [1.84, -.06, -.5, 0]];
// orientations utiles : on tourne d'abord sur place, puis on couche
export const ORI = [0, 1, 2, 3].map(i => Q.ax(0, 1, 0, i * TAU / 4)).concat([0, 1].map(i => Q.mul(Q.ax(0, 1, 0, i * TAU / 4), Q.ax(1, 0, 0, TAU / 4))), [0, 1].map(i => Q.mul(Q.ax(0, 1, 0, i * TAU / 4), Q.ax(0, 0, 1, TAU / 4))));

export function newGame(R, opt = {}) {
  const rnd = opt.rnd || Math.random, rr = (a, b) => a + rnd() * (b - a), pick = a => a[rnd() * a.length | 0], humans = opt.humans ?? 1;
  const G = { mode: opt.mode || 'coop', round: 1, broken: [], sheep: [], traitor: opt.mode == 'traitre' ? (opt.traitor ?? (humans ? rnd() * humans | 0 : -1)) : -1, caisse: opt.caisse || 0, total: 0, got: new Set(), cas: new Set(), prime: 0, posts: [], pil: -1, rotT: ROT, anc: null, tops: [], phase: 'build', time: 0, t: 0, left: 80, run: 0, best: opt.best || 0, dist: 0, events: [], pieces: [], glue: [], groups: [], chars: [], last: [] };
  const ev = (type, o = {}) => G.events.push({ type, ...o }); let W, nid = 0;
  const shapes = d => d.b.map(b => ({ s: new R.Cuboid(b[3], b[4], b[5]), c: b }));
  const SH = {}; for (const k in DEF) SH[k] = shapes(DEF[k]);
  const piece = (k, p, q) => { const o = { id: nid++, k, d: DEF[k], p, q, home: { p: [...p], q }, by: null, held: null, on: false, hp: 1, w: 0, fuel: 1, spin: 0, out: false }; G.pieces.push(o); return o; };
  // ---------- atelier
  const layYard = () => { const un = UNLOCK.filter(u => G.caisse >= u[0]).map(u => u[1]), L = ['gaz', 'lustre', 'extincteur', ...un, ...[...GOODS].sort(() => rnd() - .5).slice(0, 17 - un.length)].sort(() => rnd() - .5);
    L.forEach((k, i) => { const d = DEF[k], [x, z, a] = SPOTS[i % 5], j = i / 5 | 0, u = (j - 1.5) * 1.15 + rr(-.08, .08), w = (j % 2 ? .5 : -.5); piece(k, [a ? x + w : u, d.h[1], a ? z + u : z + w], Q.ax(0, 1, 0, a + rr(-.5, .5))); }); };
  const root = piece('palette', [0, .95, YARD.z], Q.id); root.root = true; G.anc = root; const FIX = [root, ...[[-1.78, -2], [1.78, -2], [-1.78, 2], [1.78, 2]].map(([x, z]) => piece('roue', [x, .8, YARD.z + z], Q.id)), piece('volant', [0, 1.38, YARD.z - 2.75], Q.id), piece('frein', [.42, 1.5, YARD.z + 2.45], Q.id)]; FIX.forEach(o => { o.on = o.fix = true; });
  const glueFix = () => FIX.slice(1).map(o => ({ a: root, b: o, pt: [0, 0, 0], by: -1, hp: 1, und: 0, fix: true })); G.glue = glueFix(); layYard();
  G.chars = NAMES.map((n, i) => { const a = i / 6 * TAU; return { id: i, n, bot: i >= humans, p: [Math.sin(a) * 3.6, 0, YARD.z + Math.cos(a) * 4.6], a: a + Math.PI, v: 0, hold: null, ori: 0, lvl: 0, seat: null, st: 'walk', lean: 0, push: 5, think: rr(.5, 2) + i * .5, plan: null, vel: [0, 0, 0], done: 0, clumsy: rr(.2, 1), work: null, mit: false, post: null, in: {} }; });
  const boxes = o => SH[o.k].map(({ s, c }) => ({ s, p: add(o.p, Q.rot(o.q, [c[0], c[1], c[2]])), q: o.q }));
  const reach = (k, q) => { const h = DEF[k].h; return [0, 1, 2].map(i => Math.abs(Q.rot(q, [h[0], 0, 0])[i]) + Math.abs(Q.rot(q, [0, h[1], 0])[i]) + Math.abs(Q.rot(q, [0, 0, h[2]])[i])); };
  const hits = (k, p, q, g = 0, set = G.pieces) => { const out = []; for (const o of set) if (o.on) { let t = false; for (const b of boxes(o)) { for (const { s, c } of SH[k]) { const s2 = g ? new R.Cuboid(c[3] + g, c[4] + g, c[5] + g) : s; if (s2.intersectsShape(o3(add(p, Q.rot(q, [c[0], c[1], c[2]]))), o4(q), b.s, o3(b.p), o4(b.q))) { t = true; break; } } if (t) break; } if (t) out.push(o); } return out; };
  // où l'objet tenu viendrait se coller, depuis la position et le regard du porteur
  G.solve = (k, at, dir, ori, lvl, tilt = 0) => {
    const d = DEF[k]; let q = ORI[ori % ORI.length]; if (d.wheel) { q = Math.abs(dir[0]) > Math.abs(dir[2]) || lvl == 2 ? Q.id : ORI[1]; if (ori % 2) q = Q.mul(q, ORI[1]); } if (tilt) q = Q.mul(Q.ax(0, 1, 0, tilt), q);
    const e = reach(k, q); let p = [at[0] + dir[0] * 2.1, 6, at[2] + dir[2] * 2.1]; if (Math.abs(p[0]) > 2.5 || Math.abs(p[2] - YARD.z) > 3.6) return null; const lx = Math.max(.15, 1.6 - e[0]), lz = Math.max(.1, 1.75 - e[2]); p[0] = clamp(p[0], -lx, lx); p[2] = YARD.z + clamp(p[2] - YARD.z, -lz, lz + .1);
    for (let n = 0; n < 150; n++) { const v = [p[0], p[1] - .04, p[2]]; if (v[1] - e[1] < .5) return null; if (hits(k, v, q).length) { const on = hits(k, p, q, .05); return on.length ? { p, q, on } : null; } p = v; } return null;
  };
  G.grab = c => { let b = null, m = 1.7; for (const o of G.pieces) if (!o.fix && o.held == null && !o.out) { const f = [c.p[0] + Math.sin(c.a) * .6, 0, c.p[2] + Math.cos(c.a) * .6], h = hyp(o.p[0] - f[0], o.p[2] - f[2]) - Math.min(.7, o.d.h[0]) * .6 + (o.on ? .75 : 0); if (h < m) { m = h; b = o; } } return b; };
  const unglue = o => { G.glue = G.glue.filter(g => g.a != o && g.b != o); o.on = false; };
  const settle = l => { const S = [root, ...l]; [...l].sort((a, b) => a.p[1] - b.p[1]).forEach(o => { const set = S.filter(x => x != o); let p = o.p; for (let n = 0; n < 140; n++) { const v = [p[0], p[1] - .04, p[2]]; if (hits(o.k, v, o.q, 0, set).length) { o.p = p; return; } p = v; } }); };
  const cargo = () => G.pieces.filter(o => o.on && !o.fix);
  const take = (c, o) => { if (o.on) { unglue(o); settle(cargo()); } o.held = c.id; c.hold = o; c.ori = 0; c.lvl = o.d.wheel ? 0 : 1; o.by = c.id; ev('take', { id: c.id, k: o.k }); };
  const comp = () => { const seen = new Set(), out = []; for (const o of G.pieces) if (o.on && !o.gone && !seen.has(o)) { const l = [], st = [o]; seen.add(o); while (st.length) { const x = st.pop(); l.push(x); for (const g of G.glue) if (g.hp > 0) { const y = g.a == x ? g.b : g.b == x ? g.a : null; if (y && y.on && !y.gone && !seen.has(y)) { seen.add(y); st.push(y); } } } out.push(l); } return out; };
  const orphan = () => comp().forEach(l => { if (!l.includes(root)) l.forEach(o => { unglue(o); o.p[1] = reach(o.k, o.q)[1]; ev('tombe', { k: o.k }); }); });
  const touch = (a, b) => { const e = reach(a.k, a.q), f = reach(b.k, b.q), p = [0, 1, 2].map(i => (Math.max(a.p[i] - e[i], b.p[i] - f[i]) + Math.min(a.p[i] + e[i], b.p[i] + f[i])) / 2); return Q.rot(Q.inv(a.q), sub(p, a.p)); }; // point de contact, dans le repère de a
  const stick = (c, sol) => { const o = c.hold; o.p = sol.p; o.q = sol.q; o.on = true; o.held = null; c.hold = null; c.done++; { const b = sol.on[0], w = add(b.p, Q.rot(b.q, touch(b, o))); G.glue.push({ a: root, b: o, pt: sub(w, root.p), by: c.id, hp: 1, und: 0 }); } ev('colle', { id: c.id, k: o.k, p: sol.p }); };
  // nœuds : trois états visibles (solide, abîmé, défait). Un nœud défait pend, tout le monde peut le voir et le refaire.
  const loose = o => G.glue.some(g => g.b == o && g.hp < .5);
  G.serv = c => { let b = null, m = 2.4; for (const o of G.pieces) if (o.on && !o.fix) { const h = hyp(o.p[0] - c.p[0] - Math.sin(c.a) * .5, o.p[2] - c.p[2] - Math.cos(c.a) * .5) - Math.min(.6, Math.max(o.d.h[0], o.d.h[2])) * .5 - (loose(o) ? .4 : 0); if (h < m) { m = h; b = o; } } return b; };
  const work = c => { const w = c.work; c.v = 0; c.a = Math.atan2(w.o.p[0] - c.p[0], w.o.p[2] - c.p[2]); if (!w.o.on) { c.work = null; return; } if ((w.t += DT) < 1.2) return; c.work = null; const und = !loose(w.o); if (und && c.id != G.traitor) return; G.glue.forEach(g => { if (g.b == w.o) { g.hp = und ? .3 : 1; g.und = und ? 1 : 0; } }); ev('noeud', { id: c.id, k: w.o.k, p: w.o.p }); };
  const drop = c => { const o = c.hold; if (!o) return; o.held = null; c.hold = null; o.p = [c.p[0] + Math.sin(c.a) * .9, reach(o.k, Q.ax(0, 1, 0, c.a))[1], c.p[2] + Math.cos(c.a) * .9]; o.q = Q.ax(0, 1, 0, c.a); };
  const walk = (c, x, z, sp) => { const l = hyp(x, z); if (l > .05) { const k = Math.min(1, l), t = Math.atan2(x, z); let d = t - c.a; d = Math.atan2(Math.sin(d), Math.cos(d)); c.a += d * .22; c.v = sp * k; c.p[0] += x / l * c.v * DT; c.p[2] += z / l * c.v * DT; } else c.v = 0; };
  const count = f => G.pieces.filter(o => o.on && f(o.d)).length;
  // contourner l'engin : si la cible est de l'autre côté, on longe le plateau du côté le plus court
  const autour = (c, dx, dz) => { const cx = c.p[0], cz = c.p[2] - YARD.z; if (Math.abs(cx) > 3 || Math.abs(cz) > 4.2 || dx * cx + dz * cz >= 0) return [dx, dz]; const l = hyp(cx, cz) || 1, k = (-cz * dx + cx * dz) < 0 ? -1 : 1; return [k * -cz / l * 3 + cx / l, k * cx / l * 3 + cz / l]; };
  const brain = c => {
    if ((c.think -= DT) > 0) { c.v = 0; return; }
    if (!c.hold) {
      if (!c.plan || c.plan.o.held != null || c.plan.o.on) { const L = c.done >= (opt.botMax ?? 1) ? [] : G.pieces.filter(o => !o.on && o.held == null && !o.out && !G.chars.some(x => x != c && x.plan?.o == o)); if (!L.length) { c.plan = null; const a = c.id / 6 * TAU + G.time * .06; const dx = Math.sin(a) * 4.4 - c.p[0], dz = YARD.z + Math.cos(a) * 5.4 - c.p[2]; hyp(dx, dz) > .3 ? walk(c, dx, dz, 1.4) : (c.v = 0, c.a = Math.atan2(-c.p[0], YARD.z - c.p[2])); return; } c.plan = { o: L.sort((a, b) => hyp(a.p[0] - c.p[0], a.p[2] - c.p[2]) - hyp(b.p[0] - c.p[0], b.p[2] - c.p[2]))[Math.min(L.length - 1, rnd() * 3 | 0)] }; }
      const o = c.plan.o, dx = o.p[0] - c.p[0], dz = o.p[2] - c.p[2]; if (hyp(dx, dz) > 1) { const [x, z] = autour(c, dx, dz); walk(c, x, z, 2.3); } else { take(c, o); c.plan = { o, try: 0 }; c.think = .35; }
      return;
    }
    const o = c.hold, P = c.plan; if (!P.to) { const k = c.p[0] < 0 ? -1 : 1; P.to = [k * 2.85, YARD.z + rr(-1.3, 1.4)]; P.dir = [-k, 0, 0]; c.ori = rnd() * 4 | 0; P.t = 0; }
    // contourne l'engin
    const dx = P.to[0] - c.p[0], dz = P.to[1] - c.p[2], cx = c.p[0], cz = c.p[2] - YARD.z, rd = hyp(cx, cz); P.t += DT; if (hyp(dx, dz) > .14 && P.t < 9) { const [x, z] = hyp(dx, dz) > 1.2 ? autour(c, dx, dz) : [dx, dz]; walk(c, x, z, 1.9); return; }
    c.a = Math.atan2(P.dir[0], P.dir[2]); c.v = 0; let sol = null; for (let i = 0; i < 8; i++) { const u = G.solve(o.k, [c.p[0] + P.dir[0] * rr(-.3, 1.4), 0, YARD.z + rr(-1.6, 1.7)], P.dir, c.ori); if (u && (!sol || u.p[1] < sol.p[1])) sol = u; }
    if (sol && sol.p[1] < 3.6) { stick(c, sol); c.plan = null; c.think = rr(2, 5); } else { P.to = null; c.think = .4; if (++P.try > 5) { drop(c); c.plan = null; c.done++; } }
  };
  const build = inp => {
    G.left -= DT;
    for (const c of G.chars) {
      if (c.work) { work(c); continue; }
      if (c.bot) brain(c); else { const i = inp[c.id] || {}; walk(c, i.x || 0, i.z || 0, c.hold ? 4.4 : 5.6); if (i.a) { if (c.hold) { const s = c.ghost; if (s) stick(c, s); else drop(c); } else { const o = G.grab(c); if (o) take(c, o); } }
        // F : refaire un nœud défait. Le traître, lui, peut aussi défaire un nœud solide. Avec des moufles, rien.
        const k = c.hold || c.mit ? null : G.serv(c), ok = k && (loose(k) || c.id == G.traitor); c.fix = ok ? k : null; c.fixl = !!(ok && loose(k)); if (i.f && c.fix) { c.work = { o: k, t: 0 }; continue; }
        if (i.b && c.hold) { c.ori = (c.ori + 1) % ORI.length; ev('tourne'); } c.near = c.hold ? null : G.grab(c); if (c.hold && G.time - (c.gt || 0) > .06) { c.gt = G.time; c.ghost = G.solve(c.hold.k, c.p, [Math.sin(c.a), 0, Math.cos(c.a)], c.ori, c.lvl); } if (!c.hold) c.ghost = null; }
      // reste dans la cour, pas dans l'engin
      const z0 = c.p[2] - YARD.z; if (Math.abs(c.p[0]) < HX && Math.abs(z0) < HZ) { const ex = HX - Math.abs(c.p[0]), ez = HZ - Math.abs(z0); if (ex < ez) c.p[0] += Math.sign(c.p[0] || 1) * ex * .3; else c.p[2] += Math.sign(z0 || 1) * ez * .3; } c.p[0] = clamp(c.p[0], -9, 9); c.p[2] = clamp(c.p[2], -.5, 15); c.p[1] = 0;
      if (c.hold) { const o = c.hold; o.p = [c.p[0] + Math.sin(c.a) * (.5 + Math.min(.6, o.d.h[0])), 1.15 + Math.max(0, o.d.h[1] - .5) * .5, c.p[2] + Math.cos(c.a) * (.5 + Math.min(.6, o.d.h[0]))]; o.q = ORI[c.ori % ORI.length]; }
    }
    for (const a of G.chars) for (const b of G.chars) if (a.id < b.id) { const dx = b.p[0] - a.p[0], dz = b.p[2] - a.p[2], d = hyp(dx, dz); if (d < .55 && d > .01) { const k = (.55 - d) / d * .25; a.p[0] -= dx * k; a.p[2] -= dz * k; b.p[0] += dx * k; b.p[2] += dz * k; } }
    if (G.left <= 0) G.launch();
  };

  // ---------- descente
  let road; const world = () => {
    W?.free(); W = new R.World({ x: 0, y: -9.81, z: 0 }); W.timestep = DT; const nx = 13, ds = .5, v = [], ix = [], n = Math.floor((LEN + 40) / ds); const xs = [-30, -24, -19, -15, -12, ...Array.from({ length: 21 }, (_, i) => -ROADW + i * .95), 12, 15, 19, 24, 30], m = xs.length;
    for (let i = 0; i <= n; i++) { const s = i * ds - 20; for (const x of xs) v.push(roadX(s) + x, groundY(roadX(s) + x, -s), -s); } for (let i = 0; i < n; i++) for (let j = 0; j < m - 1; j++) { const a = i * m + j; ix.push(a, a + 1, a + m, a + 1, a + m + 1, a + m); } W.createCollider(R.ColliderDesc.trimesh(new Float32Array(v), new Uint32Array(ix)).setFriction(1).setFrictionCombineRule(R.CoefficientCombineRule.Multiply));
    // bottes de foin : visibles, lourdes, on peut les défoncer mais ça secoue
    G.sheep = []; G.vag = 0; G.obst = OBST.map(([k, s, x], i) => { const X = roadX(s) + x, y = groundY(X, -s), b = W.createRigidBody(R.RigidBodyDesc.dynamic().setTranslation(X, y + .72, -s).setLinearDamping(.5).setAngularDamping(.6).setCanSleep(true)); W.createCollider(R.ColliderDesc.cylinder(.55, .62).setRotation(o4(Q.ax(0, 0, 1, TAU / 4))).setMass(28).setFriction(.8), b); b.sleep(); const e = { b, p: [X, y + .72, -s], q: Q.id, k: i, o: 1 }; G.sheep.push(e); return b; });
  };
  // vagues de pneus : ils déboulent de derrière, doublent l'engin et rebondissent
  const pneus = (com, sp) => { const w = PNEUS[G.vag], s = -com[2]; if (w && s > w[0]) { G.vag++; ev('pneus', { n: w[1] }); for (let i = 0; i < w[1]; i++) { const S = Math.max(135, s - 26 - i * 5 - rr(0, 4)), x = roadX(S) + (i % 2 ? 1 : -1) * rr(.5, 7.5), b = W.createRigidBody(R.RigidBodyDesc.dynamic().setTranslation(x, groundY(x, -S) + 2.5, -S).setLinvel(0, 0, -(sp + 9 + rr(0, 4))).setLinearDamping(.05)); W.createCollider(R.ColliderDesc.ball(.8).setMass(24).setFriction(.3).setRestitution(.62), b); G.sheep.push({ b, p: [x, 0, -S], q: Q.id, k: G.sheep.length, r: 0, a: Math.PI }); } }
    for (const e of G.sheep) { const t = e.b.translation(); if (e.o) { if (!e.b.isSleeping()) { e.p = a3(t); e.q = a4(e.b.rotation()); e.mv = 1; } continue; } const v = e.b.linvel(), d = t.z - com[2]; if (d > 90 || d < -160 || -t.z > LEN - 12) { if (!e.off) { e.off = 1; e.b.sleep(); e.p = [0, -900, 0]; } continue; } const off = t.x - roadX(-t.z); e.b.addForce({ x: 0, y: 0, z: 0 }, true); if (Math.abs(off) > 6) e.b.setLinvel({ x: v.x - Math.sign(off) * .16, y: v.y, z: v.z }, true); if (hyp(v.x, v.z) > 34) e.b.setLinvel({ x: v.x * .985, y: v.y, z: v.z * .985 }, true); e.a = Math.atan2(v.x, v.z); e.r += hyp(v.x, v.z) / .8 * DT; e.p = a3(t); e.q = Q.mul(Q.ax(0, 1, 0, e.a), Q.ax(1, 0, 0, e.r)); } };
  // casse du décor : l'engin et les pneus défoncent tout ce qui dépasse
  const brise = (id, k, m, p, a, v, g) => { G.cas.add(id); ev('brise', { i: id, k, m, p, a, v: v.map(x => Math.round(x * 10) / 10), g }); };
  const demolir = (g, bd, M, com, v, sp) => { const s = -com[2]; DEST.forEach(([k, ds, dx, a, m], i) => { if (G.cas.has(i)) return; const d = CASSE[k], X = roadX(ds) + dx, z = ds - s; if (z > -2 && z < 3.1 + d.p + sp * DT * 2 && Math.abs(X - com[0]) < 1.95 + d.l && sp > 1.5) { const y = groundY(X, -ds); if (G.anc.p[1] - .9 < y + d.h) { brise(i, k, m, [X, y, -ds], a, v, d.g); G.prime += d.g; bd.applyImpulse({ x: -v[0] * M * d.f, y: 0, z: -v[2] * M * d.f }, true); G.vlast = null; if (d.J && sp > 8) G.rec = Math.max(G.rec || 0, d.J); return; } }
      for (const e of G.sheep) if (!e.o && !e.off && Math.abs(-e.p[2] - ds) < d.p + 1 && Math.abs(e.p[0] - X) < d.l + .7 && e.p[1] - groundY(X, -ds) < d.h + .6) { const q = e.b.linvel(); if (k == 'mur') { if (q.y < 5) e.b.setLinvel({ x: q.x, y: 8.5, z: q.z }, true); continue; } brise(i, k, m, [X, groundY(X, -ds), -ds], a, a3(q), 0); e.b.setLinvel({ x: q.x + rr(-3, 3), y: 4 + rr(0, 3), z: q.z * .85 }, true); return; } });
    for (const e of G.sheep) if (e.o && !e.off && sp > 10 && -e.p[2] - s > -1.6 && -e.p[2] - s < 3.9 + sp * DT && Math.abs(e.p[0] - com[0]) < 2.6 && com[1] - e.p[1] < 1.45 && com[1] - e.p[1] > -2) { e.off = 1; e.b.setEnabled(false); brise(1000 + e.k, 'paille', 'paille', [...e.p], 0, v, 0); bd.applyImpulse({ x: -v[0] * M * .06, y: 0, z: -v[2] * M * .06 }, true); G.vlast = null; G.rec = Math.max(G.rec || 0, 3.5); } };
  // ce qui tombe de l'engin éclate en touchant le sol
  const eclats = () => { for (const g of [...G.groups]) { if (g == G.main) continue; const v = a3(g.bd.linvel()), o = g.vl; g.age = (g.age || 0) + DT; g.vl = v; if (g.age > .2 && o && hyp(...sub(v, o)) > 3.2 || g.age > 5) { g.l.forEach(x => { if (!x.gone) { x.gone = true; ev('eclate', { k: x.k, p: [...x.p], q: x.q, v }); } x.g = null; x.cl = null; }); W.removeRigidBody(g.bd); G.groups.splice(G.groups.indexOf(g), 1); } } };
  const mkGroup = (l, v, w, T0 = [0, 0, 0], R0 = Q.id) => { // un bloc rigide par ensemble collé ; masses réelles
    const iq = Q.inv(R0), bd = W.createRigidBody(R.RigidBodyDesc.dynamic().setTranslation(...T0).setRotation(o4(R0)).setLinearDamping(.012).setAngularDamping(.35)); const g = { l, bd, main: l.includes(root) };
    for (const o of l) { o.g = g; o.lp = Q.rot(iq, sub(o.p, T0)); o.lq = Q.mul(iq, o.q); o.d.b.forEach(b => { const vol = o.d.b.reduce((s, q) => s + q[3] * q[4] * q[5], 0), c = R.ColliderDesc.cuboid(b[3], b[4], b[5]).setTranslation(...add(o.lp, Q.rot(o.lq, [b[0], b[1], b[2]]))).setRotation(o4(o.lq)).setMass(o.d.m * b[3] * b[4] * b[5] / vol).setFriction(o.d.f * .55).setRestitution(.05); if (o.d.wheel) { c.shape = new R.Ball(o.d.wheel * (o.fix ? .5 : .8)); c.setMass(o.d.m); c.setFriction(.06); } c.setCollisionGroups(l.includes(root) ? 0x1fffd : 0x2fffe); const cl = W.createCollider(c, bd); (o.cl ??= []).push(cl); }); }
    if (v) { bd.setLinvel(o3(v), true); bd.setAngvel(o3(w), true); } bd.recomputeMassPropertiesFromColliders(); G.groups.push(g); return g;
  };
  const wp = (g, p) => add(a3(g.bd.translation()), Q.rot(a4(g.bd.rotation()), p)), velAt = (g, p) => { const c = a3(g.bd.worldCom()); return add(a3(g.bd.linvel()), cross(a3(g.bd.angvel()), sub(p, c))); };
  G.wp = wp;
  const aboard = g => G.chars.filter(c => c.st == 'ride' && c.seat?.o.g == g).length;
  const setMain = g => { G.groups.forEach(x => x.main = false); g.main = true; G.main = g; G.vlast = null; G.lost = G.n0 - g.l.length; G.anc = g.l.includes(root) ? root : [...g.l].sort((a, b) => b.d.m - a.d.m)[0]; };
  G.launch = () => {
    G.chars.forEach(c => { if (c.hold) drop(c); }); world(); G.broken = []; G.far = -99; G.farT = 0; G.groups = []; G.rotT = ROT; G.shT = -9; G.brake = false; G.pieces.forEach(o => { o.gone = false; o.fuse = null; o.go = 0; o.gp = 0; o.cl = null; o.fuel = 1; o.lit = o.act = false; o.grip = o.ht = -9; o.spin = 0; o.out = !o.on; o.g = null; });
    const main = comp().find(l => l.includes(root)); mkGroup(main); G.n0 = main.length; setMain(G.groups[0]); G.dist = 0; G.start = -YARD.z; G.phase = 'run'; G.t = 0; G.stall = 0; G.flips = 0; G.lay = 0; G.air = 0; G.maxv = 0; G.vlast = null; G.jT = -9; G.actor = 0; G.jumps = 0;
    // chacun sa place : volant, frein, puis les marchepieds. Un propulseur chargé à bord est confié à quelqu'un sur le côté.
    const prop = main.filter(o => o.d.thrust || o.d.boost).slice(0, 4); G.posts = [FIX[5], FIX[6], ...prop]; const crew = [...G.chars].sort((a, b) => (a.bot ? 1 : 0) - (b.bot ? 1 : 0) || (a.mit ? 1 : 0) - (b.mit ? 1 : 0) || a.id - b.id); if (crew[0].mit) crew.push(crew.shift());
    crew.forEach((c, i) => { const [x, y, z, sit] = PLACES[i]; c.sp = i; c.post = G.posts[i] || null; c.seat = { o: root, l: [x, y, z], sit }; c.work = null; c.fixing = null; c.in = {}; c.grip = -9; c.st = 'ride'; c.lean = 0; c.push = 5; c.vel = [0, 0, 0]; }); G.got = new Set(); G.cas = new Set(); G.prime = 0; G.arr = 0; G.main.bd.setLinvel({ x: 0, y: 0, z: -3.4 }, true); sync(); ev('go');
  };
  // le volant tourne entre les joueurs : chacun prend le poste et la place du précédent
  const pilote = () => G.chars.find(c => c.post?.d.steer)?.id ?? -1;
  const change = (a, b) => { [a.post, a.seat, a.sp, b.post, b.seat, b.sp] = [b.post, b.seat, b.sp, a.post, a.seat, a.sp]; };
  const tourne = () => { const H = G.chars.filter(c => !c.bot && !c.mit).sort((a, b) => a.id - b.id); if (H.length < 2) return; const i = H.findIndex(c => c.post?.d.steer); if (i < 0) return; change(H[i], H[(i + 1) % H.length]); ev('poste', { pil: pilote() }); };
  // seul : on passe d'une place à l'autre, le bot qui l'occupait prend la nôtre
  const swap = c => { const o = G.chars.find(x => x != c && x.sp == (c.sp + 1) % 4); if (o) { change(c, o); ev('poste', { pil: pilote() }); } };
  const breakUp = g => { // un collage a cédé : on refait les blocs
    const v = {}, inv = g.l.map(o => ({ o, p: wp(g, o.lp), q: Q.mul(a4(g.bd.rotation()), o.lq) })), w = a3(g.bd.angvel()); const T0 = a3(g.bd.translation()), R0 = a4(g.bd.rotation()); inv.forEach(({ o, p }) => v[o.id] = velAt(g, p)); W.removeRigidBody(g.bd); G.groups.splice(G.groups.indexOf(g), 1); inv.forEach(({ o, p, q }) => { o.p = p; o.q = q; o.cl = null; });
    const was = g == G.main; if (was) { const L = g.l.filter(o => !o.fix && !o.gone && G.glue.some(q => q.b == o && q.hp > 0)), keep = [root, ...L].map(o => [o, o.p, o.q]); keep.forEach(([o]) => { o.p = o.lp; o.q = o.lq; }); settle(L); keep.forEach(([o, p, q]) => { o.p = o == root ? p : add(T0, Q.rot(R0, o.p)); o.q = q; }); }
    const l = comp().filter(c => c.some(o => g.l.includes(o))).map(c => c.filter(o => g.l.includes(o))), N = l.map(c => mkGroup(c, v[c[0].id], w, T0, R0)); g.l.forEach(o => { if (o.gone) o.g = null; });
    if (was) setMain(N.find(n => n.l.includes(root)));
    N.forEach(n => { if (n == G.main) return; const k = n.l.length; { const m = n.bd.mass(); n.bd.applyImpulse({ x: rr(-1, 1) * 1.6 * m, y: 2.6 * m, z: rr(-.4, .8) * m }, true); } const o = n.l.reduce((a, b) => b.d.m > a.d.m ? b : a); if (was || k > 1) ev('casse', { p: o.p, k: o.k, n: k, gens: aboard(n), piano: n.l.some(o => o.k == 'piano') }); });

  };
  const ride = inp => {
    const g = G.main, bd = g.bd, rot = a4(bd.rotation()), up = Q.rot(rot, [0, 1, 0]), fw = Q.rot(rot, [0, 0, -1]), com = a3(bd.worldCom()), M = bd.mass(), s = -com[2], v = a3(bd.linvel()), sp = hyp(...v); bd.resetForces(true); bd.resetTorques(true); G.t += DT;
    // les gens : chacun son poste, son poids, ses mains
    const HN = G.chars.filter(c => !c.bot).length; if (HN > 1 && (G.rotT -= DT) <= 0) { G.rotT = ROT; tourne(); }
    const aim = s + 7 + sp * .8, tx = steerTo(aim, com[0]), err = -(Math.atan2(tx - com[0], aim - s) - Math.atan2(fw[0], -fw[2])); G.aid = clamp(-err * 2.6, -1, 1);
    const onb = c => c.st == 'ride' && c.seat.o.g == g, at = c => onb(c) && c.post && c.post.g == g && !c.post.gone, pil = G.chars.find(c => at(c) && c.post.d.steer); G.pil = pil ? pil.id : -1;
    const saute = () => { if (GATES.some((q, i) => !G.cas.has(2000 + i) && q[1] - s > -6 && q[1] - s < sp * 1.2 + 3)) return false; const a = sp * .42 + 1, b = sp * .75 + 2.5; return DEST.some(([k, ds, dx], i) => k == 'mur' && !G.cas.has(i) && ds - s > a && ds - s < b && Math.abs(roadX(ds) + dx - com[0]) < 3.9) || G.sheep.some(e => e.o && !e.off && -e.p[2] - s > a && -e.p[2] - s < b && Math.abs(e.p[0] - com[0]) < 2.9); };
    let wj = 0, wb = 0, wk = 0;
    for (const c of G.chars) { const i = c.bot ? { x: c == pil ? clamp(G.aid + Math.sin(G.t * .8 + c.id * 2) * .15 * c.clumsy, -1, 1) : clamp((G.steer || 0) * .8, -1, 1), sh: c.post?.d.brake ? sp > (opt.vb ?? 24) : G.t > 6 && sp < 6.5 } : inp[c.id] || {}; c.in = i; if (c.st == 'ride') { const act = c.bot ? !HN && c == pil : HN == 1 || c != pil; if (c == pil && (c.bot ? sp > (opt.vb ?? 24) : i.z > .4)) wk = 1; if (act) { const j = c.bot ? saute() : i.b, b = c.bot ? G.t > 5 && sp < 15 || rnd() < .003 : i.a; if (j) wj = 1; if (b) wb = 1; if (j || b) G.actor = c.id; } }
      // F : s'accrocher. On ne tombe pas, et la pièce qu'on tient ne lâche pas. Le pilote, lui, a les mains prises.
      c.fixing = null; if (c.st == 'ride' && (c.bot ? c.sp > 1 && Math.sin(G.t * .6 + c.id * 2) > .2 : i.fh) && c != pil) { c.grip = G.t; let b = null, m = 3.6; for (const o of g.l) if (!o.fix && !o.gone) { const q = G.glue.reduce((a, q) => q.hp > 0 && q.b == o ? Math.min(a, q.hp) : a, 1), e = hyp(...sub(o.p, c.p)) - (q < .5 ? 1.6 : q < .9 ? .8 : 0) - (o.k == 'lustre' ? .4 : 0); if (e < m) { m = e; b = o; } } if (b) { if (!c.bot) b.grip = G.t; c.fixing = { b }; near(g, b, q => { if (q.hp < 1) q.hp = Math.min(1, q.hp + DT * (c.bot ? .08 : .5)); }); } }
      if (c.st == 'ride') {
        c.lean += (clamp(i.x || 0, -1, 1) - c.lean) * .12; if (!(G.air > .04)) bd.addForceAtPoint({ x: 0, y: -62 * 9.81 * .55, z: 0 }, o3(wp(g, add(add(c.seat.o.lp, Q.rot(c.seat.o.lq, c.seat.l)), [c.lean * .3, .2, 0]))), true);
      }
      else if (c.st == 'fall') { c.t -= DT; c.vel[1] -= 9.81 * DT; c.p = add(c.p, mul(c.vel, DT)); const y = groundY(c.p[0], c.p[2]); if (c.p[1] < y) { c.p[1] = y; c.vel = [c.vel[0] * .93, Math.abs(c.vel[1]) * .25, c.vel[2] * .93]; } if (c.t < 0) c.st = 'chase'; }
      else if (c.st == 'chase') { const dx = com[0] - c.p[0], dz = com[2] - c.p[2], d = hyp(dx, dz); walk(c, dx, dz, Math.max(8, sp + 9)); c.p[1] = groundY(c.p[0], c.p[2]); if (d < 3.4) { c.st = 'ride'; ev('remonte', { id: c.id }); } } }
    if (G.t < 3 && sp < 8) bd.addForce(o3(mul(nor([fw[0], 0, fw[2]]), M * 3.6)), true); // les badauds poussent au départ
    // direction : le pilote seul. Sans volant, tout le monde se penche et ça tourne mal.
    const R1 = G.chars.filter(onb), lean = pil ? pil.lean : R1.reduce((a, c) => a + c.lean, 0) / (R1.length || 1), stA = lean * (pil ? .5 : .24) / (1 + sp * .045); G.steer = lean;
    // roues : un rayon par roue, ressort, adhérence latérale selon l'axe (une roue de travers freine et tire)
    let gnd = 0; const wl = []; g.l.forEach(o => { if (o.d.wheel) wl.push([o, o.lp, Q.rot(o.lq, [1, 0, 0]), o.d.wheel, 1, o.d.drag]); if (o.d.roll) o.d.roll.pts.forEach(p => wl.push([o, add(o.lp, Q.rot(o.lq, p)), Q.rot(o.lq, [1, 0, 0]), o.d.roll.r, .6, 2.2])); }); const lc = Q.rot(Q.inv(rot), sub(com, a3(bd.translation())));
    const ML = M + 34 * G.chars.filter(c => c.st == 'ride').length, kk = ML * 9.81 * 17 / Math.max(3, wl.length); for (const [o, lp, lax, r, gr, dr] of wl) {
      let ax = Q.rot(rot, lax); const dn = sub([0, -1, 0], mul(ax, -ax[1])), dl = hyp(...dn); if (dl < .35) continue; const dv = mul(dn, 1 / dl), c = wp(g, lp), y = groundAt(c[0] + dv[0] * r, c[2] + dv[2] * r), gap = c[1] + dv[1] * r - y; const vv = velAt(g, c); o.spin += dot(vv, cross(ax, [0, 1, 0])) / r * DT * (o.d.wheel ? 1 : 0); if (gap > .05) continue; gnd++;
      const front = lp[2] < lc[2] - .1; if (front) { const q = Q.ax(0, 1, 0, -stA); ax = Q.rot(q, ax); } const comp = clamp(.05 - gap, 0, .3), N = Math.max(0, kk * comp - (vv[1] - vv[2] * (groundAt(c[0], c[2] + .3) - groundAt(c[0], c[2] - .3)) / .6) * ML * 5 / Math.max(3, wl.length)); const gn = groundN(c[0], c[2]); bd.addForceAtPoint(o3(mul(gn, N)), o3(c), true); const ah = nor([ax[0], 0, ax[2]]), vl = dot(vv, ah), F = clamp(-vl * ML * 7 / wl.length, -N * 1.05 * gr, N * 1.05 * gr), low = [c[0], com[1] * .55 + (y) * .45, c[2]]; bd.addForceAtPoint(o3(mul(ah, F)), o3(low), true);
      const vh = [vv[0], 0, vv[2]], sv = hyp(...vh); if (sv > .05) bd.addForce(o3(mul(vh, -N * .0125 * dr / Math.max(sv, .6))), true); 
    }
    // sans roue, la direction vient du poids
    if (!wl.length || gnd == 1) bd.addTorque({ x: 0, y: -lean * M * .5, z: 0 }, true); else bd.addTorque({ x: 0, y: -a3(bd.angvel())[1] * M * .4, z: 0 }, true);
    // tout le monde fait contrepoids : l'engin se redresse un peu tant qu'il touche
    const n = groundN(com[0], com[2]), tq = cross(up, n); const rid = G.chars.filter(c => c.st == 'ride').length; if (gnd) bd.addTorque(o3(mul(tq, M * (8 + rid * 2.6))), true);
    // en l'air, l'engin reste à plat et dans l'axe de sa course ; au sol, il se remet dans l'axe s'il part en travers
    { const e0 = Math.atan2(v[0], -v[2]) - Math.atan2(fw[0], -fw[2]), e = Math.atan2(Math.sin(e0), Math.cos(e0)); if (sp > 4) { if (!gnd) { const w = bd.angvel(); bd.setAngvel({ x: w.x * .94, y: w.y + (-e * 3.5 - w.y) * .2, z: w.z * .94 }, true); bd.addTorque(o3(mul(tq, M * 10)), true); } else if (Math.abs(e) > .45) bd.addTorque({ x: 0, y: -clamp(e, -1.5, 1.5) * M * 6, z: 0 }, true); } }
    const cda = (opt.cda ?? 2.4) + g.l.length * .05; bd.addForce(o3(mul(v, -.5 * 1.2 * cda * sp)), true);
    // postes : le frein et les propulseurs n'agissent que si quelqu'un est à son poste
    G.brake = !!(wk && gnd);
    if (wj && gnd >= 2 && G.t - G.jT > 1) { G.jT = G.t; G.jumps++; const vy = jumpV(M), ah = sp * .9 + 2; bd.setLinvel({ x: v[0], y: hyp(v[0], v[2]) * (roadY(s + ah) - roadY(s)) / ah + vy, z: v[2] }, true); G.vlast = null; ev('saut', { id: G.actor, h: vy }); }
    if (wb) { const L = g.l.filter(o => !o.gone && o.fuel > 0 && (o.d.boost ? !o.lit && !(o.go > 0) : o.d.thrust && !(o.go > 0))), o = L.find(o => o.d.thrust) || L[0]; if (o) { o.go = o.d.boost ? 99 : 3.2; if (o.d.thrust) ev('gaz', { k: o.k, id: G.actor }); } } if (G.brake) { const l = hyp(v[0], v[2]); if (l > .3) bd.addForce({ x: -v[0] / l * M * 6.5, y: 0, z: -v[2] / l * M * 6.5 }, true); }
    for (const o of g.l) { const d = o.d; if (o.gone || !(d.thrust || d.boost)) continue; if (o.go > 0) o.go -= DT; const h = { id: G.actor }, on = o.fuel > 0 && o.go > 0, pt = o3(add(com, mul(sub(wp(g, o.lp), com), .3)));
      if (d.boost) { if (on && !o.lit) { o.lit = true; ev('feu', { k: o.k, p: o.p, id: h.id }); if (o.k == 'canon') G.rec = 1.9; } if (o.lit && o.fuel > 0) { o.fuel -= DT / (d.dur || 4); bd.addForceAtPoint(o3(mul(fw, d.boost * 2.2)), pt, true); } }
      else { o.act = on; if (on) { o.fuel -= DT / d.dur; bd.addForceAtPoint(o3(mul(fw, d.thrust * 5)), pt, true); } } }
    effets(g); passages(g, bd, M, v); pneus(com, sp); demolir(g, bd, M, com, v, sp);
    COINS.forEach(([cs, cx, cy], i) => { if (G.got.has(i) || Math.abs(cs - s) > 3.2) return; const X = roadX(cs) + cx; if (Math.abs(X - com[0]) < 2.6 && Math.abs(groundY(X, -cs) + 1.2 + cy - com[1]) < 3) { G.got.add(i); ev('sou', { p: [X, com[1], -cs], n: G.got.size }); } });
    // murets de bord
    const off = com[0] - roadX(s); if (Math.abs(off) > ROADW + 5) bd.addForce({ x: -Math.sign(off) * M * 9 * Math.min(1.5, Math.abs(off) - ROADW - 5), y: 0, z: 0 }, true);
    if (!gnd) G.air += DT; else { if (G.air > .2) G.land = G.t; if (G.air > .45) ev('atterrit', { t: G.air }); G.air = 0; }
    // chocs : variation brutale de vitesse, chaque collage porte ce qui pend derrière lui
    if (G.vlast && G.vm == g) { const cur = a3(bd.linvel()), dv = hyp(cur[0] - G.vlast[0], cur[1] - G.vlast[1], cur[2] - G.vlast[2]) - .17; const J = dv > .75 ? dv : 0; if (J) shock(g, G.t - (G.land ?? -9) < .3 ? Math.min(J, 2.6) : J); } G.vlast = a3(bd.linvel()); G.vm = g; G.v = sp; G.maxv = Math.max(G.maxv, sp);
    // sur le flanc ou coincé : l'équipe remet l'engin sur ses roues, autant de fois qu'il faut
    G.dist = Math.max(G.dist, s); if (s < FIN && G.t > 3 && ((up[1] < .35 && sp < 4) || sp < 1)) { if ((G.lay += DT) > 1.3) { G.lay = 0; G.flips++; const x = roadX(s) + clamp(com[0] - roadX(s), -5, 5), hd = Math.atan2(roadX(s + 3) - roadX(s), 3), pt = Math.atan((roadY(s) - roadY(s + 2)) / 2), w = Q.mul(Q.ax(0, 1, 0, -hd), Q.ax(1, 0, 0, -pt)), rp = Q.rot(rot, root.lp), t = [x, groundY(x, com[2]) + 1.5, com[2]], o = Q.rot(Q.mul(w, Q.inv(root.lq)), root.lp); bd.setRotation(o4(Q.mul(w, Q.inv(root.lq))), true); bd.setTranslation(o3(sub(t, o)), true); bd.setLinvel({ x: Math.sin(hd) * 7, y: 0, z: -7 }, true); bd.setAngvel({ x: 0, y: 0, z: 0 }, true); G.vlast = null; ev('redresse', { p: com }); } } else G.lay = 0;
    // le marché : on freine et on vend ce qui est encore à bord
    if (s > FIN) { if (!G.arr) { G.arr = G.t; ev('arrivee'); } const l = hyp(v[0], v[2]); if (l > .3) bd.addForce({ x: -v[0] / l * M * 9, y: 0, z: -v[2] / l * M * 9 }, true); if (sp < 1.2 || G.t - G.arr > 4) finish(); } else if (G.t > 240) finish();
  };
  // ---------- casse : trois causes, toutes visibles (nœud défait, choc, portique), plus le gaz
  const S1 = opt.s1 ?? 3.2, S2 = opt.s2 ?? 6, SG = opt.sg ?? 5.5, SF = opt.sf ?? 4;
  const near = (g, o, f) => { for (const q of G.glue) if (q.hp > 0 && (q.a == o || q.b == o) && q.a.g == g && q.b.g == g) f(q); };
  const snap = (q, why) => { q.hp = 0; G.broken.push({ k: q.b.k, why, s: Math.floor(G.dist) }); };
  // un cran de moins : solide, abîmé, défait, parti
  const hit = (g, q, n = 1) => { if (q.fix) return; q.hp -= .35 * n; if (q.hp <= .01) { snap(q, q.und ? 'noeud' : 'choc'); G.brk = g; } else ev('craque', { p: q.b.p, k: q.b.k }); };
  const held = o => G.t - (o.grip ?? -9) < .15;
  const lose = (g, o, why) => { near(g, o, q => snap(q, why)); o.gone = true; G.chars.forEach(c => { if (c.st == 'ride' && c.seat.o == o) fall(c); }); G.brk = g; };
  const boom = (g, o) => { const p = [...o.p]; ev('boum', { p }); for (const q of [...G.glue]) if (q.hp > 0 && !q.fix && q.b != o && q.a != o && q.a.g == g && q.b.g == g && hyp(...sub(q.b.p, p)) < 1.4) { q.hp -= .7; if (q.hp <= .01) snap(q, 'gaz'); } G.chars.forEach(c => { if (c.st == 'ride' && c.seat.o.g == g && hyp(...sub(c.p, p)) < 1.9) fall(c); }); const M = g.bd.mass(); g.bd.applyImpulse({ x: 0, y: M * 3.4, z: -M * 3 }, true); lose(g, o, 'gaz'); G.vlast = null; };
  const effets = g => { for (const o of g.l) if (!o.gone && o.fuse != null && (o.fuse -= DT) <= 0) { o.fuse = null; boom(g, o); return; } if (G.rec) { const J = G.rec; G.rec = 0; G.shT = -9; shock(g, J); } };
  // ce qui dépasse reste accroché au portique
  const passages = (g, bd, M, v) => { GATES.forEach(([t, s, w], i) => { if (G.cas.has(2000 + i)) return; let n = 0; for (const o of g.l) { if (o.fix || o.gone || (o.gp & 1 << i) || -o.p[2] < s) continue; o.gp |= 1 << i; if (-o.p[2] > s + 3) continue; const e = reach(o.k, o.q), hit = t == 'haut' ? o.p[1] + e[1] * .94 > groundY(roadX(s), -s) + w : Math.abs(o.p[0] - roadX(s)) + e[0] * .94 > w; if (!hit) continue; n++; ev('cogne', { p: [...o.p], t, k: o.k }); if (o != root) { near(g, o, q => snap(q, 'portique')); G.brk = g; } } if (n) { brise(2000 + i, 'portique', 'portique', [roadX(s), groundY(roadX(s), -s), -s], 0, v, 0); bd.applyImpulse({ x: 0, y: 0, z: -v[2] * M * Math.min(.3, .08 * n) }, true); G.vlast = null; } }); };
  // un choc moyen abîme un nœud, un gros choc deux : le plus abîmé d'abord, puis le plus lourd
  const shock = (g, J) => { ev('choc', { J, piano: g.l.some(o => o.k == 'piano') }); const n = G.t - G.shT < .4 ? 0 : J > S2 ? 2 : J > S1 ? 1 : 0;
    if (n) { G.shT = G.t; G.glue.filter(q => q.hp > 0 && q.a.g == g && q.b.g == g && !q.fix && !held(q.b)).sort((a, b) => a.hp - b.hp || sub1(g, b) - sub1(g, a)).slice(0, n).forEach(q => hit(g, q)); }
    for (const o of [...g.l]) { if (o.gone) continue; if (o.k == 'gaz' && o.fuse == null && J > SG) { o.fuse = 1; ev('siffle', { p: o.p }); } else if (o.k == 'lustre' && J > S1 + .2 && !held(o)) { ev('verre', { p: [...o.p] }); lose(g, o, 'choc'); } }
    // sur un marchepied sans se tenir, on tombe
    if (J > SF) G.chars.forEach(c => { if (c.st == 'ride' && !c.seat.sit && G.t - (c.grip ?? -9) > .15 && (!c.bot || rnd() < .35)) fall(c); }); };
  const sub1 = (g, q) => q.b.d.m;
  const fall = c => { const o = c.seat.o, gg = o.g || G.main, p = wp(gg, add(o.lp, Q.rot(o.lq, c.seat.l))), v = velAt(gg, p); c.p = [...p]; c.vel = [v[0] + rr(-2, 2), Math.max(2.4, v[1] + 3), v[2] * .8]; c.st = 'fall'; c.t = 1.5; ev('chute', { id: c.id, p }); };
  const groundN = (x, z) => nor([groundY(x - .4, z) - groundY(x + .4, z), .8, groundY(x, z - .4) - groundY(x, z + .4)]), groundAt = groundY;
  // pilote automatique des bots : la file la plus dégagée, avec un faible pour les billets et les tremplins
  let voie = 0; const steerTo = (S, x) => { const s0 = -G.main.bd.worldCom().z, cur = x - roadX(s0); let best = 1e9, bv = voie; for (let c = -7; c <= 7; c += 1) { let e = Math.abs(c - cur) * .12 + Math.abs(c - voie) * .1 + Math.abs(c) * .03; for (const o of G.sheep) { if (o.off) continue; const d = -o.p[2] - s0; if (d < 2 || d > 45) continue; const l = Math.abs(o.p[0] - roadX(-o.p[2]) - c); if (l < 3) e += (3 - l) * (1.6 - d / 45); } DEST.forEach(([k, ds, dx], i) => { const d = ds - s0; if (d < 2 || d > 50 || G.cas.has(i)) return; const l = Math.abs(dx - c); if (k == 'mur' && l < 4) e += (4 - l) * (1.5 - d / 60); else if (CASSE[k].g && l < 1.5) e -= .3; }); COINS.forEach(([cs, cx], i) => { const d = cs - s0; if (d > 4 && d < 50 && !G.got.has(i) && Math.abs(cx - c) < 1.5) e -= .25; }); if (e < best) { best = e; bv = c; } } voie += clamp(bv - voie, -.12, .12); return roadX(S) + voie; };
  const finish = () => { G.phase = 'end'; G.t = 0; const sold = G.main.l.filter(o => !o.fix && !o.gone), v = sold.reduce((a, o) => a + o.d.px, 0), c = G.got.size * COIN + G.prime, tb = G.arr ? Math.max(0, Math.round((TBON - G.arr) * 5)) : 0, d = v + c + tb, c0 = G.caisse; G.caisse += d; G.total += d; G.res = { d, tb, sec: Math.round(G.arr || G.t), score: d, v, c, n: sold.length, sur: G.n0 - FIX.length, ks: sold.map(o => o.k), lost: G.lost, vmax: Math.round(G.maxv * 3.6), rec: d > G.best, caisse: G.caisse, total: G.total, unlock: UNLOCK.filter(u => u[0] <= G.caisse && u[0] > c0).map(u => u[1]), next: UNLOCK.find(u => u[0] > G.caisse) }; G.best = Math.max(G.best, d); G.run++; G.tops.push(d);
    if (G.mode == 'traitre') G.res.over = G.round >= ROUNDS || G.total >= GOAL; ev('fin', G.res); };
  // ---------- constat et vote : seuls les joueurs votent, le désigné enfile des moufles (ni nœuds ni volant)
  G.expert = () => { const B = G.broken.filter((b, i, a) => a.findIndex(x => x.k == b.k) == i).sort((a, b) => (b.why == 'noeud') - (a.why == 'noeud')).slice(0, 5); G.cases = B; G.said = []; return B; };
  G.vote = mine => { const votes = G.chars.filter(c => !c.bot).map(c => ({ id: c.id, v: mine[c.id] ?? null })), n = {}; votes.forEach(v => v.v != null && (n[v.v] = (n[v.v] || 0) + 1)); const L = Object.entries(n).sort((a, b) => b[1] - a[1]), out = L[0] && L[0][1] > 1 && (!L[1] || L[1][1] < L[0][1]) ? +L[0][0] : null; G.chars.forEach(c => { c.mit = c.id == out; }); return { votes, out }; };
  G.again = () => { // nouvelle descente : plateau vide, nouveau vide-grenier
    if (G.mode == 'traitre') G.round++; G.anc = root; G.main = null; G.sheep = []; G.groups = []; G.pieces = [...FIX]; nid = FIX.length; FIX.forEach(o => { o.p = [...o.home.p]; o.q = o.home.q; o.g = null; o.cl = null; o.spin = 0; }); G.glue = glueFix(); layYard(); G.phase = 'build'; G.left = 80; G.dist = 0; G.lost = 0; G.chars.forEach((c, i) => { const a = i / 6 * TAU; c.p = [Math.sin(a) * 3.6, 0, YARD.z + Math.cos(a) * 4.6]; c.a = a + Math.PI; c.st = 'walk'; c.plan = null; c.done = 0; c.post = null; c.fixing = null; c.think = rr(.5, 3); c.hold = null; c.work = null; c.seat = null; c.lean = 0; }); ev('atelier');
  };
  const sync = () => { for (const g of G.groups) { const t = a3(g.bd.translation()), r = a4(g.bd.rotation()); for (const o of g.l) { o.p = add(t, Q.rot(r, o.lp)); o.q = Q.mul(r, o.lq); } } for (const c of G.chars) if (c.st == 'ride' && c.seat?.o.g) { c.p = add(c.seat.o.p, Q.rot(c.seat.o.q, c.seat.l)); c.q = c.seat.o.g.bd.rotation(); c.q = a4(c.q); } };
  G.step = (inp = []) => { G.time += DT; if (G.phase == 'build') return build(inp); if (G.phase == 'run') { ride(inp); } G.t += G.phase == 'end' ? DT : 0; if (G.phase != 'build') { { const b = G.phase == 'run' && G.main?.bd, w = b && a3(b.angvel()); W.step(); if (b && b.isValid()) { const n = a3(b.angvel()), d = sub(n, w), l = hyp(...d), m = .35; let r = l > m ? add(w, mul(d, m / l)) : n; const q = hyp(...r); if (q > 2.4) r = mul(r, 2.4 / q); if (r !== n) b.setAngvel(o3(r), true); } } sync(); eclats(); if (G.sw) { if (G.groups.includes(G.sw)) setMain(G.sw); G.sw = null; } if (G.brk) { const g = G.brk; G.brk = null; if (G.groups.includes(g)) { breakUp(g); sync(); } } } };
  G.free = () => W?.free(); return G;
}
