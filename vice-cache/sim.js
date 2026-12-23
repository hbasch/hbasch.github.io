// Vice caché : règles et physique, sans affichage. Tourne aussi dans Node.
// Repère : x à droite, y en haut, la route descend vers -z. s = -z = mètres parcourus.
import { DEF, NAMES } from './defs.js?v=1798032279';
export { DEF, NAMES };
export const DT = 1 / 60;
const hyp = Math.hypot, clamp = (v, a, b) => Math.max(a, Math.min(b, v)), TAU = Math.PI * 2;
// h : demi-tailles ; b : boîtes de collision [cx,cy,cz,hx,hy,hz] ; seat : places assises ; m : masse ; f : frottement au sol
// objets gagnés avec les étoiles des commandes
export const UNLOCK = [[3, 'moteur'], [6, 'rouetracteur'], [10, 'canon'], [14, 'piano'], [18, 'fusee']];
// obstacles qui arrachent : ['haut', mètre, hauteur libre] ou ['etroit', mètre, demi-largeur libre]
export const GATES = [['haut', 78, 2.68], ['etroit', 206, 2.4], ['haut', 298, 2.68], ['etroit', 462, 2.4], ['haut', 558, 2.68], ['etroit', 668, 2.4], ['haut', 770, 2.68], ['etroit', 905, 2.4]];
export const STAIRS = [94, 115, 1.5, .12], HOLES = [[44, .9], [68, -1], [136, -1], [166, 1], [246, -.9], [276, 1], [318, -1], [386, 1], [432, -1], [484, 1], [530, -.9], [582, 1], [650, -1], [706, 1], [742, -.9], [846, 1], [940, -1]];
export const ROUNDS = 3, GOAL = 1000, ROT = 20; // traître : 1 km en 3 descentes ; le volant change de mains toutes les 20 s
// troupeaux : [mètre, nombre]
export const FLOCKS = [];
export const ZONES = [[0, 'Le vide-grenier'], [128, 'Le chemin de terre'], [181, 'Le premier saut'], [262, 'Les cyprès'], [332, 'Le grand saut'], [420, 'Les lavandes'], [607, 'Le saut de l\'ange'], [812, 'Personne n\'est jamais allé là'], [1100, 'Le bout du monde']];

// ---------- maths de rotation (x,y,z,w)
export const Q = { id: [0, 0, 0, 1], mul: (a, b) => [a[3] * b[0] + a[0] * b[3] + a[1] * b[2] - a[2] * b[1], a[3] * b[1] - a[0] * b[2] + a[1] * b[3] + a[2] * b[0], a[3] * b[2] + a[0] * b[1] - a[1] * b[0] + a[2] * b[3], a[3] * b[3] - a[0] * b[0] - a[1] * b[1] - a[2] * b[2]], inv: a => [-a[0], -a[1], -a[2], a[3]], ax: (x, y, z, t) => { const s = Math.sin(t / 2); return [x * s, y * s, z * s, Math.cos(t / 2)]; },
  rot: (q, v) => { const [x, y, z, w] = q, [a, b, c] = v, ix = w * a + y * c - z * b, iy = w * b + z * a - x * c, iz = w * c + x * b - y * a, iw = -x * a - y * b - z * c; return [ix * w - iw * x - iy * z + iz * y, iy * w - iw * y - iz * x + ix * z, iz * w - iw * z - ix * y + iy * x]; } };
const o3 = v => ({ x: v[0], y: v[1], z: v[2] }), o4 = q => ({ x: q[0], y: q[1], z: q[2], w: q[3] }), a3 = o => [o.x, o.y, o.z], a4 = o => [o.x, o.y, o.z, o.w], add = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]], sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], mul = (a, k) => [a[0] * k, a[1] * k, a[2] * k], dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], nor = a => mul(a, 1 / (hyp(...a) || 1));

// ---------- la route : pente, virages, bosses, tremplins
const KEY = [[0, 0], [2, -.03], [16, -.13], [95, -.15], [118, -.1], [150, -.095], [172, -.02], [186, -.15], [240, -.14], [262, -.04], [300, -.07], [325, .06], [345, -.15], [420, -.13], [450, -.03], [500, -.01], [520, -.1], [590, -.12], [615, .05], [660, .02], [700, -.13], [780, -.1], [820, .04], [900, .05], [960, -.08], [1040, .03], [1200, .05]];
const slope = s => { if (s <= 0) return 0; for (let i = 1; i < KEY.length; i++) if (s < KEY[i][0]) { const [a, b] = KEY[i - 1], [c, d] = KEY[i], t = (s - a) / (c - a); return b + (d - b) * t * t * (3 - 2 * t); } return .05; };
export const LEN = 1200; const YS = new Float32Array(LEN * 2 + 200); { let y = 0; for (let i = 1; i < YS.length; i++) { y += slope(i / 2) * .5; YS[i] = y; } }
export const RAMPS = [[181, 5.5, .75], [332, 6, .9], [607, 6, 1.0], [812, 5, .8]]; // tremplins [s, longueur, hauteur]
export const roadY = s => { if (s <= 0) return 0; const u = Math.min(s * 2, YS.length - 2), i = u | 0; return YS[i] + (YS[i + 1] - YS[i]) * (u - i); };
export const roadX = s => { if (s < 25) return 0; const e = Math.min(1, (s - 25) / 60); return e * (9 * Math.sin((s - 25) / 47) + 5 * Math.sin((s - 25) / 23 + 1) - 5 * Math.sin(1)) * Math.min(1, .45 + s / 500); };
export const ROADW = 4.1;
export const bump = (x, s) => { if (s < 18) return 0; let y = .022 * Math.sin(s * 1.7) * Math.sin(x * 1.3 + s * .2) + (s < 125 ? .012 * Math.sin(s * 4.1 + x * 2) : .02 * Math.sin(s * .9 + x)); for (const c of [58, 88, 140, 214, 282, 405, 470, 560, 680, 745]) { const d = (s - c) / .75; if (Math.abs(d) < 1) y += .11 * (1 + Math.cos(d * Math.PI)) / 2; } if (s > STAIRS[0] && s < STAIRS[1]) y += STAIRS[3] * (((s - STAIRS[0]) / STAIRS[2]) % 1); for (const [c, o] of HOLES) { const d = Math.hypot(s - c, x - o) / .85; if (d < 1) y -= .15 * (1 - d * d); } for (const [a, l, h] of RAMPS) if (s > a && s < a + l) y += h * ((s - a) / l) ** 2; return y; };
export const groundY = (x, z) => { const s = -z; if (s < 1) return 0; const d = x - roadX(s), a = Math.abs(d); let y = roadY(s); if (a < ROADW) y += bump(d, s); else { const e = a - ROADW; y += s < 128 ? .12 * Math.min(1, (s - 1) / 12) : Math.min(1.4, e * .16) + .25 * Math.sin(s * .13 + d * .2) * Math.min(1, e / 6); } return y; };
// obstacles posés sur la route
export const OBST = [['paille', 70, 1.9], ['paille', 58, -1.9], ['paille', 160, 2.2], ['paille', 226, -.4], ['paille', 254, 2.4], ['paille', 292, -2], ['paille', 372, 1.2], ['paille', 392, -2], ['paille', 438, 0], ['paille', 488, 2.2], ['paille', 545, -1.4], ['paille', 575, 1.8], ['paille', 640, -.5], ['paille', 722, 1.6], ['paille', 760, -1.7], ['paille', 860, .4], ['paille', 930, -1.6]];
// cour : objets disponibles, autour de la palette de départ
const PROP = ['extincteur', 'ventilateur'], PLACE = ['baignoire', 'fauteuil', 'canoe', 'caddie', 'landau'], PLAT = ['planche', 'porte', 'echelle'];
export const CHARGE = ['armoire', 'frigo', 'tele', 'tonneau', 'lavelinge', 'enclume', 'cheval', 'nain', 'ruche', 'barbecue', 'lustre', 'piano'];
export const YARD = { z: 6.4, r: 6.6 };
// orientations utiles : on tourne d'abord sur place, puis on couche
export const ORI = [0, 1, 2, 3].map(i => Q.ax(0, 1, 0, i * TAU / 4)).concat([0, 1].map(i => Q.mul(Q.ax(0, 1, 0, i * TAU / 4), Q.ax(1, 0, 0, TAU / 4))), [0, 1].map(i => Q.mul(Q.ax(0, 1, 0, i * TAU / 4), Q.ax(0, 0, 1, TAU / 4))));

export function newGame(R, opt = {}) {
  const rnd = opt.rnd || Math.random, rr = (a, b) => a + rnd() * (b - a), pick = a => a[rnd() * a.length | 0], humans = opt.humans ?? 1;
  const G = { mode: opt.mode || 'coop', round: 1, broken: [], sheep: [], traitor: opt.mode == 'traitre' ? (opt.traitor ?? (humans ? rnd() * humans | 0 : -1)) : -1, stars: opt.stars || 0, total: 0, cmd: null, posts: [], pil: -1, rotT: ROT, anc: null, tops: [], phase: 'build', time: 0, t: 0, left: 100, run: 0, best: opt.best || 0, dist: 0, events: [], pieces: [], glue: [], groups: [], chars: [], last: [] };
  const ev = (type, o = {}) => G.events.push({ type, ...o }); let W, nid = 0;
  const shapes = d => d.b.map(b => ({ s: new R.Cuboid(b[3], b[4], b[5]), c: b }));
  const SH = {}; for (const k in DEF) SH[k] = shapes(DEF[k]);
  const piece = (k, p, q) => { const o = { id: nid++, k, d: DEF[k], p, q, home: { p: [...p], q }, by: null, held: null, on: false, hp: 1, w: 0, fuel: 1, spin: 0, out: false }; G.pieces.push(o); return o; };
  // ---------- atelier
  // seize objets par manche : de quoi rouler, s'asseoir, trois ou quatre postes, des charges, un danger
  const layYard = () => { const un = UNLOCK.filter(u => G.stars >= u[0]).map(u => u[1]), has = k => un.includes(k), some = (l, n) => [...l].sort(() => rnd() - .5).slice(0, n), props = [...PROP, ...['moteur', 'canon', 'fusee'].filter(has)];
    const L = ['rouevelo', 'rouevelo', 'rouebois', 'rouebois', pick(['rouebrouette', 'rouevelo', 'skate', ...(has('rouetracteur') ? ['rouetracteur', 'rouetracteur'] : [])]), 'volant', 'parasol', pick(props), pick(props), 'canape', pick(PLACE), pick(PLAT), ...some(CHARGE.filter(k => k != 'piano' || has(k)), 3), 'gaz'].sort(() => rnd() - .5);
    const T0 = [[-6.2, 5.6, 1], [6.2, 5.6, 1], [-5.4, 9.6, .3], [5.4, 9.6, -.3], [-3.6, 1.9, .5], [3.6, 1.9, -.5]]; L.forEach((k, i) => { const d = DEF[k], b = T0[i % 6], j = i / 6 | 0, side = b[2] == 1, u = (j - 1) * .95 + rr(-.08, .08), w = (j % 2 ? .45 : -.45), x = b[0] + (side ? w : u), z = b[1] + (side ? u * 1.15 : w); piece(k, [x, d.h[1], z], Q.ax(0, 1, 0, rr(0, TAU))); }); };
  const mkCmd = () => { if (G.mode == 'traitre') { G.cmd = null; return; } const ch = G.pieces.filter(o => !o.root && CHARGE.includes(o.k)), k = ch.length ? pick(ch).k : null; G.cmd = [{ t: 'dist', v: [200, 250, 300, 400, 500, 600, 700][Math.min(6, G.stars / 3 | 0)] }, ...(k ? [{ t: 'livre', k }] : []), { t: 'pertes', v: 2 }]; };
  const root = piece('palette', [0, .36, YARD.z], Q.id); root.on = true; root.root = true; G.anc = root; layYard(); mkCmd();
  G.chars = NAMES.map((n, i) => { const a = i / 6 * TAU; return { id: i, n, bot: i >= humans, p: [Math.sin(a) * 3.3, 0, YARD.z + Math.cos(a) * 3.3], a: a + Math.PI, v: 0, hold: null, ori: 0, lvl: 0, seat: null, st: 'walk', lean: 0, push: 5, think: rr(.5, 2) + i * .5, plan: null, vel: [0, 0, 0], done: 0, clumsy: rr(.2, 1), work: null, mit: false, post: null, in: {} }; });
  const boxes = o => SH[o.k].map(({ s, c }) => ({ s, p: add(o.p, Q.rot(o.q, [c[0], c[1], c[2]])), q: o.q }));
  const reach = (k, q) => { const h = DEF[k].h; return [0, 1, 2].map(i => Math.abs(Q.rot(q, [h[0], 0, 0])[i]) + Math.abs(Q.rot(q, [0, h[1], 0])[i]) + Math.abs(Q.rot(q, [0, 0, h[2]])[i])); };
  const hits = (k, p, q, g = 0) => { const out = []; for (const o of G.pieces) if (o.on) { let t = false; for (const b of boxes(o)) { for (const { s, c } of SH[k]) { const s2 = g ? new R.Cuboid(c[3] + g, c[4] + g, c[5] + g) : s; if (s2.intersectsShape(o3(add(p, Q.rot(q, [c[0], c[1], c[2]]))), o4(q), b.s, o3(b.p), o4(b.q))) { t = true; break; } } if (t) break; } if (t) out.push(o); } return out; };
  // où l'objet tenu viendrait se coller, depuis la position et le regard du porteur
  G.solve = (k, at, dir, ori, lvl, tilt = 0) => {
    const d = DEF[k]; let q = ORI[ori % ORI.length]; if (d.wheel) { q = Math.abs(dir[0]) > Math.abs(dir[2]) || lvl == 2 ? Q.id : ORI[1]; if (ori % 2) q = Q.mul(q, ORI[1]); } if (tilt) q = Q.mul(Q.ax(0, 1, 0, tilt), q);
    const e = reach(k, q); let p, st;
    if (lvl == 1 && !d.wheel) { p = [at[0] + dir[0] * 1.15, 4.2, at[2] + dir[2] * 1.15]; st = [0, -.03, 0]; } else { const y = d.wheel ? d.wheel : Math.max(e[1] + .06, lvl == 0 ? .5 : .5); const D = 2.6; p = [at[0] - dir[0] * .2, y, at[2] - dir[2] * .2]; st = [dir[0] * .03, 0, dir[2] * .03]; if (hits(k, p, q).length) { p = [p[0] - dir[0] * 1.4, y, p[2] - dir[2] * 1.4]; } }
    let n = 0; while (n++ < 125) { const r = [p[0] + st[0], p[1] + st[1], p[2] + st[2]]; if (r[1] - e[1] < .04 && st[1]) return null; if (hits(k, r, q).length) { const on = hits(k, p, q, .035); return on.length ? { p, q, on } : null; } p = r; } return null;
  };
  G.grab = c => { let b = null, m = 1.7; for (const o of G.pieces) if (!o.root && o.held == null && !o.out) { const f = [c.p[0] + Math.sin(c.a) * .6, 0, c.p[2] + Math.cos(c.a) * .6], h = hyp(o.p[0] - f[0], o.p[2] - f[2]) - Math.min(.7, o.d.h[0]) * .6 + (o.on ? .55 : 0); if (h < m) { m = h; b = o; } } return b; };
  const unglue = o => { G.glue = G.glue.filter(g => g.a != o && g.b != o); o.on = false; };
  const take = (c, o) => { if (o.on) { unglue(o); orphan(); } o.held = c.id; c.hold = o; c.ori = 0; c.lvl = o.d.wheel ? 0 : 1; o.by = c.id; ev('take', { id: c.id, k: o.k }); };
  const comp = () => { const seen = new Set(), out = []; for (const o of G.pieces) if (o.on && !o.gone && !seen.has(o)) { const l = [], st = [o]; seen.add(o); while (st.length) { const x = st.pop(); l.push(x); for (const g of G.glue) if (g.hp > 0) { const y = g.a == x ? g.b : g.b == x ? g.a : null; if (y && y.on && !y.gone && !seen.has(y)) { seen.add(y); st.push(y); } } } out.push(l); } return out; };
  const orphan = () => comp().forEach(l => { if (!l.includes(root)) l.forEach(o => { unglue(o); o.p[1] = reach(o.k, o.q)[1]; ev('tombe', { k: o.k }); }); });
  const touch = (a, b) => { const e = reach(a.k, a.q), f = reach(b.k, b.q), p = [0, 1, 2].map(i => (Math.max(a.p[i] - e[i], b.p[i] - f[i]) + Math.min(a.p[i] + e[i], b.p[i] + f[i])) / 2); return Q.rot(Q.inv(a.q), sub(p, a.p)); }; // point de contact, dans le repère de a
  const stick = (c, sol) => { const o = c.hold; o.p = sol.p; o.q = sol.q; o.on = true; o.held = null; c.hold = null; c.done++; sol.on.forEach(b => G.glue.push({ a: b, b: o, pt: touch(b, o), by: c.id, hp: 1, und: 0 })); ev('colle', { id: c.id, k: o.k, p: sol.p }); };
  // nœuds : trois états visibles (solide, abîmé, défait). Un nœud défait pend, tout le monde peut le voir et le refaire.
  const loose = o => G.glue.some(g => g.b == o && g.hp < .5);
  G.serv = c => { let b = null, m = 1.5; for (const o of G.pieces) if (o.on && !o.root) { const h = hyp(o.p[0] - c.p[0] - Math.sin(c.a) * .5, o.p[2] - c.p[2] - Math.cos(c.a) * .5) - Math.min(.6, Math.max(o.d.h[0], o.d.h[2])) * .5 - (loose(o) ? .4 : 0); if (h < m) { m = h; b = o; } } return b; };
  const work = c => { const w = c.work; c.v = 0; c.a = Math.atan2(w.o.p[0] - c.p[0], w.o.p[2] - c.p[2]); if (!w.o.on) { c.work = null; return; } if ((w.t += DT) < 1.2) return; c.work = null; const und = !loose(w.o); if (und && c.id != G.traitor) return; G.glue.forEach(g => { if (g.b == w.o) { g.hp = und ? .3 : 1; g.und = und ? 1 : 0; } }); ev('noeud', { id: c.id, k: w.o.k, p: w.o.p }); };
  const drop = c => { const o = c.hold; if (!o) return; o.held = null; c.hold = null; o.p = [c.p[0] + Math.sin(c.a) * .9, reach(o.k, Q.ax(0, 1, 0, c.a))[1], c.p[2] + Math.cos(c.a) * .9]; o.q = Q.ax(0, 1, 0, c.a); };
  const walk = (c, x, z, sp) => { const l = hyp(x, z); if (l > .05) { const k = Math.min(1, l), t = Math.atan2(x, z); let d = t - c.a; d = Math.atan2(Math.sin(d), Math.cos(d)); c.a += d * .22; c.v = sp * k; c.p[0] += x / l * c.v * DT; c.p[2] += z / l * c.v * DT; } else c.v = 0; };
  const count = f => G.pieces.filter(o => o.on && f(o.d)).length;
  // les bots font la corvée : quatre roues et le volant. Le reste, ce sont les choix des joueurs.
  const want = () => { const held = G.chars.filter(c => c.hold || c.plan?.o).map(c => (c.hold || c.plan.o).d), n = f => count(f) + held.filter(f).length; if (n(d => d.wheel) < 4) return d => d.wheel; if (!n(d => d.steer)) return d => d.steer; if (!opt.auto) return null; if (!n(d => d.brake)) return d => d.brake; if (n(d => d.thrust || d.boost) < 2) return d => d.thrust || d.boost; if (n(d => d.seat) < 2) return d => d.seat; return d => !d.wheel && !d.steer; };
  const wspot = me => { const S = [[-1, -1.45], [1, -1.45], [-1, 1.45], [1, 1.45]].map(([x, z]) => [x, z, Math.min(9, ...G.pieces.filter(o => o.on && o.d.wheel).map(o => hyp(o.p[0] - x * 1.1, o.p[2] - YARD.z - z)), ...G.chars.filter(c => c != me && c.plan?.sp && c.plan.o.d.wheel).map(c => c.plan.sp[0] == x && c.plan.sp[1] == z ? 0 : 9))]); return S.sort((a, b) => b[2] - a[2])[0]; };
  // contourner l'engin : si la cible est de l'autre côté, on longe le plateau du côté le plus court
  const autour = (c, dx, dz) => { const cx = c.p[0], cz = c.p[2] - YARD.z; if (Math.abs(cx) > 2.1 || Math.abs(cz) > 3 || dx * cx + dz * cz >= 0) return [dx, dz]; const l = hyp(cx, cz) || 1, k = (-cz * dx + cx * dz) < 0 ? -1 : 1; return [k * -cz / l * 3 + cx / l, k * cx / l * 3 + cz / l]; };
  const brain = c => {
    if ((c.think -= DT) > 0) { c.v = 0; return; }
    if (!c.hold) {
      if (!c.plan || c.plan.o.held != null || c.plan.o.on) { const f = c.done >= (opt.botMax ?? 1) ? null : want(), L = f ? G.pieces.filter(o => !o.on && o.held == null && !o.out && !G.chars.some(x => x != c && x.plan?.o == o) && f(o.d)) : []; if (!L.length) { c.plan = null; const a = c.id / 6 * TAU + G.time * .08; const dx = Math.sin(a) * 4.2 - c.p[0], dz = YARD.z + Math.cos(a) * 4.2 - c.p[2]; hyp(dx, dz) > .3 ? walk(c, dx, dz, 1.4) : (c.v = 0, c.a = Math.atan2(-c.p[0], YARD.z - c.p[2])); return; } c.plan = { o: L.sort((a, b) => hyp(a.p[0] - c.p[0], a.p[2] - c.p[2]) - hyp(b.p[0] - c.p[0], b.p[2] - c.p[2]))[0] }; }
      const o = c.plan.o, dx = o.p[0] - c.p[0], dz = o.p[2] - c.p[2]; if (hyp(dx, dz) > 1) { const [x, z] = autour(c, dx, dz); walk(c, x, z, 2.3); } else { take(c, o); c.plan = { o, try: 0 }; c.think = .35; }
      return;
    }
    const o = c.hold, P = c.plan, back = o.d.thrust || o.d.boost || o.d.brake, zr = () => back ? rr(.8, 1.6) : o.d.steer ? rr(-1.7, -1.2) : rr(-1.3, 1.3); if (!P.to) { if (o.d.wheel) { P.sp = wspot(c); P.to = [P.sp[0] * 2.45, YARD.z + P.sp[1]]; P.dir = [-P.sp[0], 0, 0]; c.lvl = 0; c.ori = 0; } else { const a = back ? rr(-.5, .5) : o.d.steer ? Math.PI + rr(-.2, .2) : rnd() * TAU; P.to = [Math.sin(a) * 2.1, YARD.z + Math.cos(a) * 3.1]; const g = [rr(-.4, .4), YARD.z + zr()]; P.dir = nor([g[0] - P.to[0], 0, g[1] - P.to[1]]); c.lvl = 1; c.ori = 0; } P.t = 0; }
    // contourne l'engin
    const dx = P.to[0] - c.p[0], dz = P.to[1] - c.p[2], cx = c.p[0], cz = c.p[2] - YARD.z, rd = hyp(cx, cz); P.t += DT; if (hyp(dx, dz) > .14 && P.t < 9) { const [x, z] = hyp(dx, dz) > 1.2 ? autour(c, dx, dz) : [dx, dz]; walk(c, x, z, 1.9); return; }
    c.a = Math.atan2(P.dir[0], P.dir[2]); c.v = 0; const tryAt = (at, dir) => G.solve(o.k, at, dir, c.ori, c.lvl);
    let sol = tryAt([P.to[0], 0, P.to[1]], P.dir); if (!o.d.wheel) for (let i = 0; i < 7; i++) { const g = [rr(-.6, .6), YARD.z + zr()], u = tryAt([g[0] - P.dir[0] * 1.15, 0, g[1] - P.dir[2] * 1.15], P.dir); if (u && (!sol || u.p[1] < sol.p[1])) sol = u; }
    if (sol && sol.p[1] < 2.3) { stick(c, sol); c.plan = null; c.think = rr(1.2, 2.6); } else { P.to = null; c.think = .4; if (++P.try > 5) { drop(c); c.plan = null; c.done++; } }
  };
  const build = inp => {
    G.left -= DT;
    for (const c of G.chars) {
      if (c.work) { work(c); continue; }
      if (c.bot) brain(c); else { const i = inp[c.id] || {}; walk(c, i.x || 0, i.z || 0, c.hold ? 3 : 4.2); if (i.a) { if (c.hold) { const s = c.ghost; if (s) stick(c, s); else drop(c); } else { const o = G.grab(c); if (o) take(c, o); } }
        // F : refaire un nœud défait. Le traître, lui, peut aussi défaire un nœud solide. Avec des moufles, rien.
        const k = c.hold || c.mit ? null : G.serv(c), ok = k && (loose(k) || c.id == G.traitor); c.fix = ok ? k : null; c.fixl = !!(ok && loose(k)); if (i.f && c.fix) { c.work = { o: k, t: 0 }; continue; }
        if (i.b && c.hold) { c.ori = (c.ori + 1) % (c.hold.d.wheel ? 2 : ORI.length); ev('tourne'); } if (i.c && c.hold) c.lvl = 1 - c.lvl; c.near = c.hold ? null : G.grab(c); if (c.hold && G.time - (c.gt || 0) > .06) { c.gt = G.time; c.ghost = G.solve(c.hold.k, c.p, [Math.sin(c.a), 0, Math.cos(c.a)], c.ori, c.lvl); } if (!c.hold) c.ghost = null; }
      // reste dans la cour, pas dans l'engin
      const z0 = c.p[2] - YARD.z; if (Math.abs(c.p[0]) < 1.32 && Math.abs(z0) < 2.2) { const ex = 1.32 - Math.abs(c.p[0]), ez = 2.2 - Math.abs(z0); if (ex < ez) c.p[0] += Math.sign(c.p[0] || 1) * ex * .3; else c.p[2] += Math.sign(z0 || 1) * ez * .3; } c.p[0] = clamp(c.p[0], -8, 8); c.p[2] = clamp(c.p[2], YARD.z - 5.8, YARD.z + 5.8); c.p[1] = 0;
      if (c.hold) { const o = c.hold; o.p = [c.p[0] + Math.sin(c.a) * (.5 + Math.min(.6, o.d.h[0])), 1.15 + Math.max(0, o.d.h[1] - .5) * .5, c.p[2] + Math.cos(c.a) * (.5 + Math.min(.6, o.d.h[0]))]; o.q = o.d.wheel ? Q.ax(0, 1, 0, c.a + (c.ori % 2) * TAU / 4) : ORI[c.ori % ORI.length]; }
    }
    for (const a of G.chars) for (const b of G.chars) if (a.id < b.id) { const dx = b.p[0] - a.p[0], dz = b.p[2] - a.p[2], d = hyp(dx, dz); if (d < .55 && d > .01) { const k = (.55 - d) / d * .25; a.p[0] -= dx * k; a.p[2] -= dz * k; b.p[0] += dx * k; b.p[2] += dz * k; } }
    if (G.left <= 0) G.launch();
  };

  // ---------- descente
  let road; const world = () => {
    W?.free(); W = new R.World({ x: 0, y: -9.81, z: 0 }); W.timestep = DT; const nx = 13, ds = .5, v = [], ix = [], n = Math.floor((LEN + 40) / ds); const xs = [-16, -10, -7, -5, -ROADW, -2.7, -1.35, 0, 1.35, 2.7, ROADW, 5, 7, 10, 16], m = xs.length;
    for (let i = 0; i <= n; i++) { const s = i * ds - 20; for (const x of xs) v.push(roadX(s) + x, groundY(roadX(s) + x, -s), -s); } for (let i = 0; i < n; i++) for (let j = 0; j < m - 1; j++) { const a = i * m + j; ix.push(a, a + 1, a + m, a + 1, a + m + 1, a + m); } W.createCollider(R.ColliderDesc.trimesh(new Float32Array(v), new Uint32Array(ix)).setFriction(1).setFrictionCombineRule(R.CoefficientCombineRule.Multiply));
    // bordures invisibles : les murets rendent le jeu lisible
    G.obst = OBST.map(([k, s, x]) => { const y = groundY(roadX(s) + x, -s), b = W.createRigidBody(R.RigidBodyDesc.dynamic().setTranslation(roadX(s) + x, y + .64, -s).setLinearDamping(.6).setAngularDamping(1).setCanSleep(true)); W.createCollider(R.ColliderDesc.cylinder(.55, .6).setRotation(o4(Q.ax(0, 0, 1, TAU / 4))).setMass(38).setFriction(.8), b); b.sleep(); return b; });
  };
  const mkGroup = (l, v, w, T0 = [0, 0, 0], R0 = Q.id) => { // un bloc rigide par ensemble collé ; masses réelles
    const iq = Q.inv(R0), bd = W.createRigidBody(R.RigidBodyDesc.dynamic().setTranslation(...T0).setRotation(o4(R0)).setLinearDamping(.012).setAngularDamping(.35)); const g = { l, bd, main: l.includes(root) };
    for (const o of l) { o.g = g; o.lp = Q.rot(iq, sub(o.p, T0)); o.lq = Q.mul(iq, o.q); o.d.b.forEach(b => { const vol = o.d.b.reduce((s, q) => s + q[3] * q[4] * q[5], 0), c = R.ColliderDesc.cuboid(b[3], b[4], b[5]).setTranslation(...add(o.lp, Q.rot(o.lq, [b[0], b[1], b[2]]))).setRotation(o4(o.lq)).setMass(o.d.m * b[3] * b[4] * b[5] / vol).setFriction(o.d.f * .55).setRestitution(.05); if (o.d.wheel) { c.shape = new R.Ball(o.d.wheel * .8); c.setMass(o.d.m); c.setFriction(.06); } const cl = W.createCollider(c, bd); (o.cl ??= []).push(cl); }); }
    if (v) { bd.setLinvel(o3(v), true); bd.setAngvel(o3(w), true); } bd.recomputeMassPropertiesFromColliders(); G.groups.push(g); return g;
  };
  const wp = (g, p) => add(a3(g.bd.translation()), Q.rot(a4(g.bd.rotation()), p)), velAt = (g, p) => { const c = a3(g.bd.worldCom()); return add(a3(g.bd.linvel()), cross(a3(g.bd.angvel()), sub(p, c))); };
  G.wp = wp;
  const aboard = g => G.chars.filter(c => c.st == 'ride' && c.seat?.o.g == g).length;
  const setMain = g => { G.groups.forEach(x => x.main = false); g.main = true; G.main = g; G.vlast = null; G.lost = G.n0 - g.l.length; G.anc = g.l.includes(root) ? root : [...g.l].sort((a, b) => b.d.m - a.d.m)[0]; };
  const spot = () => { const o = G.anc; return o == root ? { o, l: [rr(-.6, .6), .075, rr(-1.4, 1.4)], sit: 0 } : { o, l: o.d.seat ? o.d.seat[0] : Q.rot(Q.inv(o.q), [rr(-.2, .2), reach(o.k, o.q)[1], rr(-.2, .2)]), sit: o.d.seat ? 1 : 0 }; };
  G.launch = () => {
    G.chars.forEach(c => { if (c.hold) drop(c); }); G.save = { p: G.pieces.map(o => ({ o, p: [...o.p], q: o.q, on: o.on })), g: G.glue.map(g => ({ ...g })) }; world(); G.sheep = []; G.broken = []; G.far = -99; G.farT = 0; G.groups = []; G.rotT = ROT; G.shT = -9; G.brake = false; G.pieces.forEach(o => { o.gone = false; o.fuse = null; o.gp = 0; o.cl = null; o.fuel = 1; o.lit = o.act = false; o.grip = o.ht = -9; o.spin = 0; o.out = !o.on; o.g = null; });
    const main = comp().find(l => l.includes(root)); mkGroup(main); G.n0 = main.length; setMain(G.groups[0]); G.dist = 0; G.start = -YARD.z; G.nom = G.name(); G.phase = 'run'; G.t = 0; G.stall = 0; G.flips = 0; G.lay = 0; G.air = 0; G.maxv = 0; G.vlast = null;
    const seats = []; main.forEach(o => (o.d.seat || []).forEach(s => seats.push({ o, l: s, sit: 1 })));
    // les autres se tiennent debout sur le plateau
    [[-.7, -1.3], [.7, .2], [-.7, 1.4], [.7, -1.3], [.7, 1.4], [-.7, .2], [0, -.5], [0, .9]].forEach(([x, z]) => seats.push({ o: root, l: [x, .075, z], sit: 0 }));
    const free = []; for (const s of seats) { if (!s.sit) { const y = Math.max(...main.filter(o => o != root && !o.d.wheel && Math.abs(o.p[0] - s.l[0]) < reach(o.k, o.q)[0] + .12 && Math.abs(o.p[2] - YARD.z - s.l[2]) < reach(o.k, o.q)[2] + .12).map(o => o.p[1] + reach(o.k, o.q)[1]), -9); if (y > .7) { if (y < 1.9) { s.l = [s.l[0], y - root.p[1], s.l[2]]; } else continue; } } if (!s.sit && free.some(f => { const a = add(f.o.p, Q.rot(f.o.q, f.l)), b = add(s.o.p, s.l); return hyp(a[0] - b[0], a[2] - b[2]) < .5 && Math.abs(a[1] - b[1]) < 1.1; })) continue; free.push(s); }
    // postes : volant, frein, propulseurs. Les joueurs d'abord, les bots prennent ce qui reste.
    const posts = [...main.filter(o => o.d.steer).slice(0, 1), ...main.filter(o => o.d.brake).slice(0, 1), ...main.filter(o => o.d.thrust || o.d.boost)].slice(0, 6); G.posts = posts;
    const crew = [...G.chars].sort((a, b) => (a.bot ? 1 : 0) - (b.bot ? 1 : 0) || (a.mit ? 1 : 0) - (b.mit ? 1 : 0) || a.id - b.id); crew.forEach((c, i) => { c.post = posts[i] || null; });
    if (crew[0].mit && crew[0].post?.d.steer) { const j = crew.findIndex(c => !c.mit); if (j > 0) { const t = crew[0].post; crew[0].post = crew[j].post; crew[j].post = t; } } // en moufles, pas de volant
    const at = s => add(s.o.p, Q.rot(s.o.q, s.l)); crew.forEach(c => { c.seat = null; if (c.post && free.length) { free.sort((a, b) => hyp(...sub(at(a), c.post.p)) - hyp(...sub(at(b), c.post.p))); c.seat = free.shift(); } });
    crew.forEach(c => { c.seat ??= free.shift() || { o: root, l: [rr(-.6, .6), .075, rr(-1.5, 1.5)], sit: 0 }; c.work = null; c.fixing = null; c.in = {}; c.grip = -9; c.st = 'ride'; c.lean = 0; c.push = 5; c.vel = [0, 0, 0]; }); G.main.bd.setLinvel({ x: 0, y: 0, z: -3.4 }, true); sync(); ev('go');
  };
  // le volant tourne entre les joueurs : chacun prend le poste et la place du précédent
  const pilote = () => G.chars.find(c => c.post?.d.steer)?.id ?? -1;
  const tourne = () => { const H = G.chars.filter(c => !c.bot && !c.mit); if (H.length < 2) return; const P = H.map(c => [c.post, c.seat]); H.forEach((c, i) => { [c.post, c.seat] = P[(i + H.length - 1) % H.length]; }); ev('poste', { pil: pilote() }); };
  // seul : on choisit son poste, le bot qui l'occupait prend le nôtre
  const swap = c => { const n = G.posts.length; if (n < 2) return; const np = G.posts[(G.posts.indexOf(c.post) + 1) % n], o = G.chars.find(x => x.post == np); if (o) { const s = o.seat; o.post = c.post; o.seat = c.seat; c.seat = s; } c.post = np; ev('poste', { pil: pilote() }); };
  const breakUp = g => { // un collage a cédé : on refait les blocs
    const v = {}, inv = g.l.map(o => ({ o, p: wp(g, o.lp), q: Q.mul(a4(g.bd.rotation()), o.lq) })), w = a3(g.bd.angvel()); const T0 = a3(g.bd.translation()), R0 = a4(g.bd.rotation()); inv.forEach(({ o, p }) => v[o.id] = velAt(g, p)); W.removeRigidBody(g.bd); G.groups.splice(G.groups.indexOf(g), 1); inv.forEach(({ o, p, q }) => { o.p = p; o.q = q; o.cl = null; });
    const was = g == G.main, l = comp().filter(c => c.some(o => g.l.includes(o))).map(c => c.filter(o => g.l.includes(o))), N = l.map(c => mkGroup(c, v[c[0].id], w, T0, R0)); g.l.forEach(o => { if (o.gone) o.g = null; });
    // la course continue sur le morceau où il reste du monde
    if (was && N.length) setMain(N.map(n => [n, aboard(n) * 4 + (n.l.includes(root) ? 3 : 0) + n.l.filter(o => o.d.wheel || o.d.roll).length]).sort((a, b) => b[1] - a[1])[0][0]);
    N.forEach(n => { if (n == G.main) return; const k = n.l.length; { const m = n.bd.mass(); n.bd.applyImpulse({ x: rr(-1, 1) * 1.6 * m, y: 2.6 * m, z: rr(-.4, .8) * m }, true); } const o = n.l.reduce((a, b) => b.d.m > a.d.m ? b : a); if (was || k > 1) ev('casse', { p: o.p, k: o.k, n: k, gens: aboard(n), piano: n.l.some(o => o.k == 'piano') }); });

  };
  const ride = inp => {
    const g = G.main, bd = g.bd, rot = a4(bd.rotation()), up = Q.rot(rot, [0, 1, 0]), fw = Q.rot(rot, [0, 0, -1]), com = a3(bd.worldCom()), M = bd.mass(), s = -com[2], v = a3(bd.linvel()), sp = hyp(...v); bd.resetForces(true); bd.resetTorques(true); G.t += DT;
    // les gens : chacun son poste, son poids, ses mains
    const HN = G.chars.filter(c => !c.bot).length; if (HN > 1 && (G.rotT -= DT) <= 0) { G.rotT = ROT; tourne(); }
    let pushing = 0; const aim = s + 6 + sp * .75, tx = steerTo(aim, com[0]), err = -(Math.atan2(tx - com[0], aim - s) - Math.atan2(fw[0], -fw[2])); G.aid = clamp(-err * 2.6, -1, 1);
    const onb = c => c.st == 'ride' && c.seat.o.g == g, at = c => onb(c) && c.post && c.post.g == g && !c.post.gone, pil = G.chars.find(c => at(c) && c.post.d.steer); G.pil = pil ? pil.id : -1;
    for (const c of G.chars) { const i = c.bot ? { x: c == pil ? clamp(G.aid + Math.sin(G.t * .8 + c.id * 2) * .15 * c.clumsy, -1, 1) : clamp((G.steer || 0) * .8, -1, 1), sh: c.post?.d.brake ? sp > 14 : G.t > 6 && sp < 6.5 } : inp[c.id] || {}; c.in = i;
      // F : s'accrocher. On ne tombe pas, et la pièce qu'on tient ne lâche pas. Le pilote, lui, a les mains prises.
      c.fixing = null; if (c.st == 'ride' && !c.bot && i.fh && c != pil) { c.grip = G.t; let b = null, m = 1.7; for (const o of g.l) if (!o.root && !o.gone && !o.d.wheel && o != c.seat.o) { const e = hyp(...sub(o.p, c.p)) - (o.k == 'lustre' ? .5 : 0); if (e < m) { m = e; b = o; } } if (b) { b.grip = G.t; c.fixing = { b }; } }
      if (!c.bot && i.c && HN == 1 && c.st == 'ride') swap(c);
      if (c.st == 'ride') { const pg = c.seat.o.g; if (!pg) { fall(c); continue; } if (!pg.main) { const u = pg.bd.linvel(), e = hyp(u.x, u.z), k = Q.rot(a4(pg.bd.rotation()), Q.rot(c.seat.o.lq, [0, 1, 0]))[1]; if (e < 1.3 || k < .2) fall(c); else { c.lean = Math.sin(G.t * 5 + c.id) * .5; if (e > 1.6 && (sp < 1.2 || !aboard(g)) && !G.sw) G.sw = pg; } continue; }
        c.lean += (clamp(i.x || 0, -1, 1) - c.lean) * .12; bd.addForceAtPoint({ x: 0, y: -62 * 9.81 * .55, z: 0 }, o3(wp(g, add(add(c.seat.o.lp, Q.rot(c.seat.o.lq, c.seat.l)), [c.lean * .3, .2, 0]))), true);
        if (sp < 2.3 && c.push > 0 && G.t > 3 && (c.bot ? sp < 1.5 && rnd() < .03 : i.a)) { c.st = 'push'; c.side = c.id % 2 ? 1 : -1; c.p = add(com, [c.side * .6, 0, 1.9]); ev('pousse', { id: c.id }); } }
      else if (c.st == 'push') { const b = add(com, add(mul(fw, -2.4), mul(cross(fw, [0, 1, 0]), (c.id - 2.5) * .33))); c.p = [c.p[0] + (b[0] - c.p[0]) * .12, groundY(b[0], b[2]), c.p[2] + (b[2] - c.p[2]) * .12]; c.a = Math.atan2(fw[0], fw[2]); c.v = Math.max(1, sp); if (sp < 3.4 && c.push > 0) { c.push -= DT; pushing++; } if (sp > 3.1 || c.push <= 0 || (!c.bot && i.a && G.t - c.pt0 > .5)) { c.st = 'ride'; ev('remonte', { id: c.id }); } c.pt0 ??= G.t; }
      else if (c.st == 'fall') { c.t -= DT; c.vel[1] -= 9.81 * DT; c.p = add(c.p, mul(c.vel, DT)); const y = groundY(c.p[0], c.p[2]); if (c.p[1] < y) { c.p[1] = y; c.vel = [c.vel[0] * .93, Math.abs(c.vel[1]) * .25, c.vel[2] * .93]; } if (c.t < 0) c.st = 'chase'; }
      else if (c.st == 'chase') { const dx = com[0] - c.p[0], dz = com[2] - c.p[2], d = hyp(dx, dz); walk(c, dx, dz, 6.2); c.p[1] = groundY(c.p[0], c.p[2]); if (d < 2.3) { if (!c.seat?.o.g?.main) c.seat = spot(); c.st = 'ride'; ev('remonte', { id: c.id }); } } }
    if (G.t < 2.6 && sp < 6) bd.addForce(o3(mul(nor([fw[0], 0, fw[2]]), M * 2.6)), true); // les badauds poussent au départ
    if (pushing) bd.addForce(o3(mul(fw, Math.min(5, pushing) * 95 * clamp(1.3 - sp / 3.4, .15, 1))), true);
    // direction : le pilote seul. Sans volant, tout le monde se penche et ça tourne mal.
    const R1 = G.chars.filter(onb), lean = pil ? pil.lean : R1.reduce((a, c) => a + c.lean, 0) / (R1.length || 1), stA = lean * (pil ? .5 : .24) / (1 + sp * .045); G.steer = lean;
    // roues : un rayon par roue, ressort, adhérence latérale selon l'axe (une roue de travers freine et tire)
    let gnd = 0; const wl = []; g.l.forEach(o => { if (o.d.wheel) wl.push([o, o.lp, Q.rot(o.lq, [1, 0, 0]), o.d.wheel, 1, o.d.drag]); if (o.d.roll) o.d.roll.pts.forEach(p => wl.push([o, add(o.lp, Q.rot(o.lq, p)), Q.rot(o.lq, [1, 0, 0]), o.d.roll.r, .6, 2.2])); }); const lc = Q.rot(Q.inv(rot), sub(com, a3(bd.translation())));
    const ML = M + 34 * G.chars.filter(c => c.st == 'ride').length, kk = ML * 9.81 * 17 / Math.max(3, wl.length); for (const [o, lp, lax, r, gr, dr] of wl) {
      let ax = Q.rot(rot, lax); const dn = sub([0, -1, 0], mul(ax, -ax[1])), dl = hyp(...dn); if (dl < .35) continue; const dv = mul(dn, 1 / dl), c = wp(g, lp), y = groundAt(c[0] + dv[0] * r, c[2] + dv[2] * r), gap = c[1] + dv[1] * r - y; const vv = velAt(g, c); o.spin += dot(vv, cross(ax, [0, 1, 0])) / r * DT * (o.d.wheel ? 1 : 0); if (gap > .05) continue; gnd++;
      const front = lp[2] < lc[2] - .1; if (front) { const q = Q.ax(0, 1, 0, -stA); ax = Q.rot(q, ax); } const comp = clamp(.05 - gap, 0, .3), N = Math.max(0, kk * comp - (vv[1] - vv[2] * (groundAt(c[0], c[2] + .3) - groundAt(c[0], c[2] - .3)) / .6) * ML * 5 / Math.max(3, wl.length)); const gn = groundN(c[0], c[2]); bd.addForceAtPoint(o3(mul(gn, N)), o3(c), true); const ah = nor([ax[0], 0, ax[2]]), vl = dot(vv, ah), F = clamp(-vl * ML * 7 / wl.length, -N * 1.05 * gr, N * 1.05 * gr), low = [c[0], com[1] * .55 + (y) * .45, c[2]]; bd.addForceAtPoint(o3(mul(ah, F)), o3(low), true);
      const vh = [vv[0], 0, vv[2]], sv = hyp(...vh); if (sv > .05) bd.addForce(o3(mul(vh, -N * .0125 * dr / Math.max(sv, .6))), true); if (comp > (opt.sw ?? .25)) hurt(o);
    }
    // sans roue, la direction vient du poids
    if (!wl.length || gnd < 2) bd.addTorque({ x: 0, y: -lean * M * .5, z: 0 }, true); else bd.addTorque({ x: 0, y: -a3(bd.angvel())[1] * M * .4, z: 0 }, true);
    // tout le monde fait contrepoids : l'engin se redresse un peu tant qu'il touche
    const n = groundN(com[0], com[2]), tq = cross(up, n); const rid = G.chars.filter(c => c.st == 'ride').length; if (gnd) bd.addTorque(o3(mul(tq, M * (8 + rid * 2.6))), true);
    const cda = 1.3 + g.l.length * .09; bd.addForce(o3(mul(v, -.5 * 1.2 * cda * sp)), true);
    // postes : le frein et les propulseurs n'agissent que si quelqu'un est à son poste
    const bk = G.chars.find(c => at(c) && c.post.d.brake); G.brake = !!(bk && bk.in.sh && gnd); if (G.brake) { const l = hyp(v[0], v[2]); if (l > .3) bd.addForce({ x: -v[0] / l * M * 3.2, y: 0, z: -v[2] / l * M * 3.2 }, true); }
    for (const o of g.l) { const d = o.d; if (o.gone || !(d.thrust || d.boost)) continue; const h = G.chars.find(c => at(c) && c.post == o), on = !!h && o.fuel > 0 && !!(h.in.sh || (d.boost && h.in.b)), pt = o3(add(com, mul(sub(wp(g, o.lp), com), .3)));
      if (d.boost) { if (on && !o.lit) { o.lit = true; ev('feu', { k: o.k, p: o.p, id: h.id }); if (o.k == 'canon') G.rec = 1.9; } if (o.lit && o.fuel > 0) { o.fuel -= DT / (d.dur || 4); bd.addForceAtPoint(o3(mul(fw, d.boost)), pt, true); } }
      else { o.act = on; if (on) { o.fuel -= DT / d.dur; bd.addForceAtPoint(o3(mul(fw, d.thrust)), pt, true); } } }
    effets(g); passages(g, bd, M, v);
    // murets de bord
    const off = com[0] - roadX(s); if (Math.abs(off) > ROADW + .3) bd.addForce({ x: -Math.sign(off) * M * 7 * Math.min(1.5, Math.abs(off) - ROADW - .3), y: 0, z: 0 }, true);
    if (!gnd) G.air += DT; else { if (G.air > .45) ev('atterrit', { t: G.air }); G.air = 0; }
    // chocs : variation brutale de vitesse, chaque collage porte ce qui pend derrière lui
    if (G.vlast && G.vm == g) { const cur = a3(bd.linvel()), dv = hyp(cur[0] - G.vlast[0], cur[1] - G.vlast[1], cur[2] - G.vlast[2]) - .17; const J = dv > .75 ? dv : 0; if (J) shock(g, J); } G.vlast = a3(bd.linvel()); G.vm = g; G.v = sp; G.maxv = Math.max(G.maxv, sp);
    // sur le flanc : l'équipe redresse l'engin, deux fois par descente
    if (up[1] < .35 && sp < 1.3 && G.flips < 2 && G.t > 3 && G.chars.filter(c => c.push > .2).length > 1) { if ((G.lay += DT) > 1.1) { G.lay = 0; G.flips++; G.stall = 0; G.farT = G.t; const t = bd.translation(), yaw = Math.atan2(-fw[0], -fw[2]), c = roadX(s), w = Q.ax(0, 1, 0, Math.abs(yaw) < 1.2 ? yaw : 0), d = sub(com, a3(t)), nd = Q.rot(Q.mul(w, Q.inv(rot)), d), x = com[0] + clamp(c - com[0], -1.5, 1.5), lo = Math.min(...g.l.map(o => Q.rot(w, sub(o.lp, Q.rot(Q.inv(rot), d)))[1] - reach(o.k, Q.mul(w, o.lq))[1])); bd.setRotation(o4(w), true); bd.setTranslation({ x: x - nd[0], y: groundY(x, com[2]) + .15 - lo - nd[1], z: com[2] - nd[2] }, true); bd.setLinvel({ x: 0, y: 0, z: -3 }, true); bd.setAngvel({ x: 0, y: 0, z: 0 }, true); G.vlast = null; ev('redresse', { p: com }); } } else G.lay = 0;
    const alive = G.chars.some(c => c.push > .2 && c.st != 'fall'); G.dist = Math.max(G.dist, s); if (s > (G.far || 0) + 1) { G.far = s; G.farT = G.t; } G.stall = G.t - (G.farT || 0) > 14 ? 99 : sp < .45 || (Math.abs(up[1]) < .3 && sp < 1.2) || up[1] < 0 && sp < 1.5 ? G.stall + DT : Math.max(0, G.stall - DT * 2); if ((G.stall > (alive && up[1] > .3 ? 5 : 2.6) && G.t > 5) || G.dist > LEN - 30) finish(up[1] < .3 ? 'retourne' : 'arret');
  };
  // ---------- casse : trois causes, toutes visibles (nœud défait, choc, portique), plus le gaz
  const S1 = opt.s1 ?? 2.6, S2 = opt.s2 ?? 4.2, SG = opt.sg ?? 4, SF = opt.sf ?? 3;
  const near = (g, o, f) => { for (const q of G.glue) if (q.hp > 0 && (q.a == o || q.b == o) && q.a.g == g && q.b.g == g) f(q); };
  const snap = (q, why) => { q.hp = 0; G.broken.push({ k: q.b.k, why, s: Math.floor(G.dist) }); };
  // un cran de moins : solide, abîmé, défait, parti
  const hit = (g, q, n = 1) => { q.hp -= .35 * n; if (q.hp <= .01) { snap(q, q.und ? 'noeud' : 'choc'); G.brk = g; } else ev('craque', { p: q.b.p, k: q.b.k }); };
  const held = o => G.t - (o.grip ?? -9) < .15;
  const lose = (g, o, why) => { near(g, o, q => snap(q, why)); o.gone = true; G.chars.forEach(c => { if (c.st == 'ride' && c.seat.o == o) fall(c); }); G.brk = g; };
  const boom = (g, o) => { const p = [...o.p]; ev('boum', { p }); for (const q of [...G.glue]) if (q.hp > 0 && q.b != o && q.a != o && q.a.g == g && q.b.g == g && hyp(...sub(q.b.p, p)) < 1.4) { q.hp -= .7; if (q.hp <= .01) snap(q, 'gaz'); } G.chars.forEach(c => { if (c.st == 'ride' && c.seat.o.g == g && hyp(...sub(c.p, p)) < 1.9) fall(c); }); const M = g.bd.mass(); g.bd.applyImpulse({ x: 0, y: M * 3.4, z: -M * 3 }, true); lose(g, o, 'gaz'); G.vlast = null; };
  const effets = g => { for (const o of g.l) if (!o.gone && o.fuse != null && (o.fuse -= DT) <= 0) { o.fuse = null; boom(g, o); return; } if (G.rec) { const J = G.rec; G.rec = 0; G.shT = -9; shock(g, J); } };
  // ce qui dépasse reste accroché au portique
  const passages = (g, bd, M, v) => { GATES.forEach(([t, s, w], i) => { let n = 0; for (const o of g.l) { if (o.gone || (o.gp & 1 << i) || -o.p[2] < s) continue; o.gp |= 1 << i; if (-o.p[2] > s + 3) continue; const e = reach(o.k, o.q), hit = t == 'haut' ? o.p[1] + e[1] * .94 > groundY(roadX(s), -s) + w : Math.abs(o.p[0] - roadX(s)) + e[0] * .94 > w; if (!hit) continue; n++; ev('cogne', { p: [...o.p], t, k: o.k }); if (o != root) { near(g, o, q => snap(q, 'portique')); G.brk = g; } } if (n) { bd.applyImpulse({ x: 0, y: 0, z: -v[2] * M * Math.min(.3, .08 * n) }, true); G.vlast = null; } }); };
  // une roue qui tape trop fort perd un cran
  const hurt = o => { if (G.t - (o.ht ?? -9) < 1) return; o.ht = G.t; for (const q of G.glue) if (q.hp > 0 && q.b == o && q.a.g == o.g) hit(o.g, q); };
  // un choc moyen abîme un nœud, un gros choc deux : le plus abîmé d'abord, puis le plus lourd
  const shock = (g, J) => { ev('choc', { J, piano: g.l.some(o => o.k == 'piano') }); const n = G.t - G.shT < .4 ? 0 : J > S2 ? 2 : J > S1 ? 1 : 0;
    if (n) { G.shT = G.t; G.glue.filter(q => q.hp > 0 && q.a.g == g && q.b.g == g && !q.b.d.wheel && !held(q.b)).sort((a, b) => a.hp - b.hp || sub1(g, b) - sub1(g, a)).slice(0, n).forEach(q => hit(g, q)); }
    for (const o of [...g.l]) { if (o.gone) continue; if (o.k == 'gaz' && o.fuse == null && J > SG) { o.fuse = 1; ev('siffle', { p: o.p }); } else if (o.k == 'lustre' && J > S1 + .2 && !held(o)) { ev('verre', { p: [...o.p] }); lose(g, o, 'choc'); } }
    // debout sans se tenir, on tombe. Assis, il faut un choc énorme.
    if (J > SF) G.chars.forEach(c => { if (c.st == 'ride' && !c.bot && c.id != G.pil && c.seat.o.g == g && G.t - (c.grip ?? -9) > .15 && (!c.seat.sit || J > SF + 1.2)) fall(c); }); };
  const sub1 = (g, q) => q.b.d.m + g.l.filter(o => o != q.b && G.glue.some(e => e.hp > 0 && e.a == q.b && e.b == o)).reduce((s, o) => s + o.d.m, 0);
  const fall = c => { const o = c.seat.o, gg = o.g || G.main, p = wp(gg, add(o.lp, Q.rot(o.lq, c.seat.l))), v = velAt(gg, p); c.p = [...p]; c.vel = [v[0] + rr(-2, 2), Math.max(2.4, v[1] + 3), v[2] * .8]; c.st = 'fall'; c.t = 1.5; ev('chute', { id: c.id, p }); };
  const groundN = (x, z) => nor([groundY(x - .4, z) - groundY(x + .4, z), .8, groundY(x, z - .4) - groundY(x, z + .4)]), groundAt = groundY;
  const steerTo = (s, x) => { let t = roadX(s); for (const b of G.obst) { const p = b.translation(), d = -p.z - s; if (d > -7 && d < 4) { const o = p.x - roadX(-p.z); if (Math.abs(o) < 3) t = roadX(s) + (o > 0 ? -1.9 : 1.9); } } for (const [k, gs] of GATES) if (k == 'etroit' && gs - s > -8 && gs - s < 10) t = roadX(s); return t; };
  const finish = why => { G.phase = 'end'; G.t = 0; const d = Math.floor(G.dist); G.res = { why, d, score: d, lost: G.lost, vmax: Math.round(G.maxv * 3.6), rec: d > G.best, nom: G.nom, unlock: [] }; G.best = Math.max(G.best, d); G.run++; G.tops.push(d); G.total = G.tops.reduce((a, b) => a + b, 0); G.res.total = G.total;
    // commandes : une étoile chacune, et les étoiles débloquent des objets
    if (G.cmd) { const on = k => G.main.l.some(o => o.k == k && !o.gone), s0 = G.stars; G.cmd.forEach(c => { c.ok = c.t == 'dist' ? d >= c.v : c.t == 'livre' ? on(c.k) : G.lost <= c.v; }); G.res.cmd = G.cmd; G.res.gain = G.cmd.filter(c => c.ok).length; G.stars += G.res.gain; G.res.stars = G.stars; G.res.unlock = UNLOCK.filter(u => u[0] <= G.stars && u[0] > s0).map(u => u[1]); G.res.next = UNLOCK.find(u => u[0] > G.stars); }
    G.res.unlock.forEach((k, i) => { const p = [(i % 2 ? 1 : -1) * 3.2, DEF[k].h[1], YARD.z + 5.4], o = piece(k, p, Q.id); o.out = true; G.save.p.push({ o, p: [...p], q: o.q, on: false }); });
    if (G.mode == 'traitre') G.res.over = G.round >= ROUNDS || G.total >= GOAL; ev('fin', G.res); };
  // ---------- constat et vote : seuls les joueurs votent, le désigné enfile des moufles (ni nœuds ni volant)
  G.expert = () => { const B = G.broken.filter((b, i, a) => a.findIndex(x => x.k == b.k) == i).sort((a, b) => (b.why == 'noeud') - (a.why == 'noeud')).slice(0, 5); G.cases = B; G.said = []; return B; };
  G.vote = mine => { const votes = G.chars.filter(c => !c.bot).map(c => ({ id: c.id, v: mine[c.id] ?? null })), n = {}; votes.forEach(v => v.v != null && (n[v.v] = (n[v.v] || 0) + 1)); const L = Object.entries(n).sort((a, b) => b[1] - a[1]), out = L[0] && L[0][1] > 1 && (!L[1] || L[1][1] < L[0][1]) ? +L[0][0] : null; G.chars.forEach(c => { c.mit = c.id == out; }); return { votes, out }; };
  G.name = () => { const l = (G.main?.l || G.pieces.filter(o => o.on)).filter(o => !o.root && !o.d.wheel), has = k => l.some(o => o.k == k), N = [['piano', 'Le Piano'], ['baignoire', 'La Baignoire'], ['canape', 'Le Canapé'], ['armoire', 'L\'Armoire'], ['caddie', 'Le Caddie'], ['fauteuil', 'Le Fauteuil'], ['canoe', 'Le Canoë'], ['landau', 'Le Landau'], ['cheval', 'Le Cheval'], ['lavelinge', 'La Machine'], ['frigo', 'Le Frigo'], ['tonneau', 'Le Tonneau'], ['matelas', 'Le Matelas'], ['tele', 'La Télé'], ['porte', 'La Porte']].find(x => has(x[0])) || ['', 'Le Plateau'], f = /^La |^L'A/.test(N[1]), kg = l.reduce((a, o) => a + o.d.m, 0), A = has('fusee') ? ['explosif', 'explosive'] : has('canon') ? ['de guerre', 'de guerre'] : has('gaz') ? ['explosif', 'explosive'] : has('ruche') ? ['bourdonnant', 'bourdonnante'] : has('barbecue') ? ['bien cuit', 'bien cuite'] : has('lustre') ? ['de luxe', 'de luxe'] : has('parasol') ? ['en vacances', 'en vacances'] : l.filter(o => o.d.boost).length > 1 ? ['sous pression', 'sous pression'] : has('moteur') ? ['pétaradant', 'pétaradante'] : l.filter(o => o.d.thrust).length > 1 ? ['climatisé', 'climatisée'] : l.filter(o => o.k == 'nain').length ? ['aux nains', 'aux nains'] : kg > 230 ? ['obèse', 'obèse'] : kg < 90 ? ['minimaliste', 'minimaliste'] : has('echelle') ? ['à étages', 'à étages'] : ['de fortune', 'de fortune']; return N[1] + ' ' + A[f ? 1 : 0]; };
  G.again = keep => { // retour à l'atelier avec le même engin
    G.anc = root; if (G.mode == 'traitre') G.round++; G.sheep = []; G.save.p.forEach(({ o, p, q, on }) => { o.p = [...p]; o.q = q; o.on = keep ? on : !!o.root; o.out = false; o.held = null; o.g = null; o.cl = null; o.lit = o.act = false; o.bang = 0; o.gone = false; o.fuse = null; o.fuel = 1; o.spin = 0; if (!keep && !o.root) { o.p = [...o.home.p]; o.q = o.home.q; } }); G.glue = keep ? G.save.g.map(g => ({ ...g, hp: 1, und: 0 })) : []; mkCmd(); G.phase = 'build'; G.left = keep ? 60 : 100; G.groups = []; G.chars.forEach((c, i) => { const a = i / 6 * TAU; c.p = [Math.sin(a) * 3.3, 0, YARD.z + Math.cos(a) * 3.3]; c.a = a + Math.PI; c.st = 'walk'; c.plan = null; c.done = keep ? 9 : 0; c.post = null; c.fixing = null; c.think = rr(.5, 3); c.hold = null; c.work = null; c.seat = null; c.lean = 0; }); ev('atelier');
  };
  const sync = () => { for (const g of G.groups) { const t = a3(g.bd.translation()), r = a4(g.bd.rotation()); for (const o of g.l) { o.p = add(t, Q.rot(r, o.lp)); o.q = Q.mul(r, o.lq); } } for (const c of G.chars) if (c.st == 'ride' && c.seat?.o.g) { c.p = add(c.seat.o.p, Q.rot(c.seat.o.q, c.seat.l)); c.q = c.seat.o.g.bd.rotation(); c.q = a4(c.q); } };
  G.step = (inp = []) => { G.time += DT; if (G.phase == 'build') return build(inp); if (G.phase == 'run') { ride(inp); } G.t += G.phase == 'end' ? DT : 0; if (G.phase != 'build') { W.step(); sync(); if (G.sw) { if (G.groups.includes(G.sw)) setMain(G.sw); G.sw = null; } if (G.brk) { const g = G.brk; G.brk = null; if (G.groups.includes(g)) { breakUp(g); sync(); } } } };
  G.free = () => W?.free(); return G;
}
