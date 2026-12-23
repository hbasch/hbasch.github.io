// Vice caché : règles et physique, sans affichage. Tourne aussi dans Node.
// Repère : x à droite, y en haut, la route descend vers -z. s = -z = mètres parcourus.
export const DT = 1 / 60;
const hyp = Math.hypot, clamp = (v, a, b) => Math.max(a, Math.min(b, v)), TAU = Math.PI * 2;
// h : demi-tailles ; b : boîtes de collision [cx,cy,cz,hx,hy,hz] ; seat : places assises ; m : masse ; f : frottement au sol
export const DEF = {
  palette: { nom: 'palette', h: [.715, .073, 1.153], m: 22, f: .5 }, planche: { nom: 'planche', h: [.121, .025, 1.052], m: 6, f: .45 }, porte: { nom: 'porte', h: [.439, .046, 1.01], m: 16, f: .4, lay: 1 }, echelle: { nom: 'échelle', h: [.225, .035, 1.15], m: 7, f: .4 },
  baignoire: { nom: 'baignoire', h: [.428, .425, .85], m: 48, f: .22, b: [[0, -.2, 0, .3, .16, .6], [-.37, .1, 0, .05, .24, .78], [.37, .1, 0, .05, .24, .78], [0, .1, .78, .36, .24, .05], [0, .1, -.78, .36, .24, .05]], seat: [[0, -.02, .32], [0, -.02, -.36]], info: '2 places, lourde, glisse bien' },
  fauteuil: { nom: 'fauteuil', h: [.474, .436, .447], m: 22, f: .6, b: [[0, -.16, 0, .46, .26, .42], [0, .2, .33, .43, .24, .1]], seat: [[0, .06, -.02]], info: '1 place' }, canape: { nom: 'canapé', h: [.919, .436, .447], m: 38, f: .6, b: [[0, -.16, 0, .9, .26, .42], [0, .2, .33, .86, .24, .1]], seat: [[-.4, .06, -.02], [.4, .06, -.02]], info: '2 places' },
  armoire: { nom: 'armoire', h: [.65, .94, .341], m: 55, f: .45, info: 'très lourde : de l\'élan, mais gare aux virages' }, caddie: { nom: 'caddie', h: [.28, .537, .487], m: 16, f: .5, seat: [[0, .0, .06]], roll: { r: .055, pts: [[-.215, -.48, -.38], [.215, -.48, -.38], [-.215, -.48, .36], [.215, -.48, .36]], k: 1.6 }, info: '1 place, petites roulettes' },
  rouevelo: { nom: 'roue de vélo', h: [.11, .36, .36], m: 4, f: .9, wheel: .36, drag: .55, force: 420, info: 'roule très bien, fragile' }, rouebois: { nom: 'roue de charrette', h: [.135, .455, .455], m: 14, f: .8, wheel: .455, drag: .8, force: 900, info: 'solide' }, rouebrouette: { nom: 'roue de brouette', h: [.06, .185, .184], m: 5, f: .9, wheel: .185, drag: 1.25, force: 700, info: 'petite et solide' },
  ventilateur: { nom: 'ventilateur', h: [.277, .499, .217], m: 7, f: .5, thrust: 62, info: 'pousse tout le long' }, extincteur: { nom: 'extincteur', h: [.097, .336, .144], m: 9, f: .5, boost: 620, info: 'une grosse poussée, une seule fois' }, parasol: { nom: 'parasol', h: [1.25, 1.23, 1.25], m: 6, f: .4, b: [[0, 0, 0, .04, 1.2, .04], [0, .95, 0, 1.0, .12, 1.0]], glide: 1, info: 'plane après les bosses' },
  matelas: { nom: 'matelas', h: [.475, .111, .925], m: 12, f: .8, soft: 1, info: 'amortit les chocs' }, tonneau: { nom: 'tonneau', h: [.325, .42, .323], m: 26, f: .35 }, volant: { nom: 'volant', h: [.206, .338, .244], m: 4, f: .5, b: [[0, -.05, .05, .08, .28, .12]], steer: 1, info: 'fait braquer les roues avant' }, tele: { nom: 'télé', h: [.31, .426, .242], m: 18, f: .5, b: [[0, -.16, 0, .31, .26, .24]] }, nain: { nom: 'nain de jardin', h: [.212, .39, .175], m: 9, f: .5, info: 'livré entier : +25 m' }
};
for (const k in DEF) { const d = DEF[k]; d.k = k; d.b ??= [[0, 0, 0, ...d.h]]; }
export const NAMES = ['Lucien', 'Aïcha', 'Marcel', 'Fatou', 'Rémi', 'Colette'];

// ---------- maths de rotation (x,y,z,w)
export const Q = { id: [0, 0, 0, 1], mul: (a, b) => [a[3] * b[0] + a[0] * b[3] + a[1] * b[2] - a[2] * b[1], a[3] * b[1] - a[0] * b[2] + a[1] * b[3] + a[2] * b[0], a[3] * b[2] + a[0] * b[1] - a[1] * b[0] + a[2] * b[3], a[3] * b[3] - a[0] * b[0] - a[1] * b[1] - a[2] * b[2]], inv: a => [-a[0], -a[1], -a[2], a[3]], ax: (x, y, z, t) => { const s = Math.sin(t / 2); return [x * s, y * s, z * s, Math.cos(t / 2)]; },
  rot: (q, v) => { const [x, y, z, w] = q, [a, b, c] = v, ix = w * a + y * c - z * b, iy = w * b + z * a - x * c, iz = w * c + x * b - y * a, iw = -x * a - y * b - z * c; return [ix * w - iw * x - iy * z + iz * y, iy * w - iw * y - iz * x + ix * z, iz * w - iw * z - ix * y + iy * x]; } };
const o3 = v => ({ x: v[0], y: v[1], z: v[2] }), o4 = q => ({ x: q[0], y: q[1], z: q[2], w: q[3] }), a3 = o => [o.x, o.y, o.z], a4 = o => [o.x, o.y, o.z, o.w], add = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]], sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], mul = (a, k) => [a[0] * k, a[1] * k, a[2] * k], dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], nor = a => mul(a, 1 / (hyp(...a) || 1));

// ---------- la route : pente, virages, bosses, tremplins
const KEY = [[0, 0], [2, -.03], [16, -.13], [95, -.15], [118, -.03], [150, -.02], [172, .045], [186, -.13], [240, -.12], [262, .0], [300, -.02], [325, .06], [345, -.15], [420, -.11], [450, .02], [500, .03], [520, -.1], [590, -.12], [615, .05], [660, .02], [700, -.13], [780, -.1], [820, .04], [900, .05], [960, -.08], [1040, .03], [1200, .05]];
const slope = s => { if (s <= 0) return 0; for (let i = 1; i < KEY.length; i++) if (s < KEY[i][0]) { const [a, b] = KEY[i - 1], [c, d] = KEY[i], t = (s - a) / (c - a); return b + (d - b) * t * t * (3 - 2 * t); } return .05; };
export const LEN = 1200; const YS = new Float32Array(LEN * 2 + 200); { let y = 0; for (let i = 1; i < YS.length; i++) { y += slope(i / 2) * .5; YS[i] = y; } }
export const RAMPS = [[181, 5.5, .75], [332, 6, .9], [607, 6, 1.0], [812, 5, .8]]; // tremplins [s, longueur, hauteur]
export const roadY = s => { if (s <= 0) return 0; const u = Math.min(s * 2, YS.length - 2), i = u | 0; return YS[i] + (YS[i + 1] - YS[i]) * (u - i); };
export const roadX = s => { if (s < 25) return 0; const e = Math.min(1, (s - 25) / 60); return e * (9 * Math.sin((s - 25) / 47) + 5 * Math.sin((s - 25) / 23 + 1) - 5 * Math.sin(1)) * Math.min(1, .45 + s / 500); };
export const ROADW = 4.1;
export const bump = (x, s) => { if (s < 18) return 0; let y = .022 * Math.sin(s * 1.7) * Math.sin(x * 1.3 + s * .2) + (s < 125 ? .012 * Math.sin(s * 4.1 + x * 2) : .02 * Math.sin(s * .9 + x)); for (const c of [58, 88, 140, 214, 282, 405, 470, 560, 680, 745]) { const d = (s - c) / .75; if (Math.abs(d) < 1) y += .11 * (1 + Math.cos(d * Math.PI)) / 2; } for (const [a, l, h] of RAMPS) if (s > a && s < a + l) y += h * ((s - a) / l) ** 2; return y; };
export const groundY = (x, z) => { const s = -z; if (s < 1) return 0; const d = x - roadX(s), a = Math.abs(d); let y = roadY(s); if (a < ROADW) y += bump(d, s); else { const e = a - ROADW; y += s < 128 ? .12 * Math.min(1, (s - 1) / 12) : Math.min(1.4, e * .16) + .25 * Math.sin(s * .13 + d * .2) * Math.min(1, e / 6); } return y; };
// obstacles posés sur la route
export const OBST = [['paille', 70, 1.9], ['paille', 104, -1.8], ['paille', 160, 2.2], ['paille', 226, -.4], ['paille', 254, 2.4], ['paille', 292, -2], ['paille', 372, 1.2], ['paille', 392, -2], ['paille', 438, 0], ['paille', 488, 2.2], ['paille', 545, -1.4], ['paille', 575, 1.8], ['paille', 640, -.5], ['paille', 722, 1.6], ['paille', 760, -1.7], ['paille', 860, .4], ['paille', 930, -1.6]];
// cour : objets disponibles, autour de la palette de départ
const POOL = ['rouevelo', 'rouevelo', 'rouevelo', 'rouebois', 'rouebois', 'rouebrouette', 'rouebrouette', 'rouebrouette', 'baignoire', 'fauteuil', 'canape', 'caddie', 'armoire', 'porte', 'planche', 'planche', 'echelle', 'ventilateur', 'ventilateur', 'extincteur', 'extincteur', 'parasol', 'matelas', 'tonneau', 'volant', 'tele', 'nain', 'nain'];
export const YARD = { z: 6.4, r: 6.6 };
// orientations utiles : on tourne d'abord sur place, puis on couche
export const ORI = [0, 1, 2, 3].map(i => Q.ax(0, 1, 0, i * TAU / 4)).concat([0, 1].map(i => Q.mul(Q.ax(0, 1, 0, i * TAU / 4), Q.ax(1, 0, 0, TAU / 4))), [0, 1].map(i => Q.mul(Q.ax(0, 1, 0, i * TAU / 4), Q.ax(0, 0, 1, TAU / 4))));

export function newGame(R, opt = {}) {
  const rnd = opt.rnd || Math.random, rr = (a, b) => a + rnd() * (b - a), pick = a => a[rnd() * a.length | 0], humans = opt.humans ?? 1;
  const G = { phase: 'build', time: 0, t: 0, left: 100, run: 0, best: opt.best || 0, dist: 0, events: [], pieces: [], glue: [], groups: [], chars: [], last: [] };
  const ev = (type, o = {}) => G.events.push({ type, ...o }); let W, nid = 0;
  const shapes = d => d.b.map(b => ({ s: new R.Cuboid(b[3], b[4], b[5]), c: b }));
  const SH = {}; for (const k in DEF) SH[k] = shapes(DEF[k]);
  const piece = (k, p, q) => { const o = { id: nid++, k, d: DEF[k], p, q, home: { p: [...p], q }, by: null, held: null, on: false, hp: 1, w: 0, fuel: 1, spin: 0, out: false }; G.pieces.push(o); return o; };
  // ---------- atelier
  const layYard = () => { const L = [...POOL].sort(() => rnd() - .5); const T0 = [[-6.2, 5.6, 1], [6.2, 5.6, 1], [-5.4, 9.2, .3], [5.4, 9.2, -.3], [-3.6, 1.9, .5], [3.6, 1.9, -.5]]; L.forEach((k, i) => { const d = DEF[k], b = T0[i % 6], j = i / 6 | 0, side = b[2] == 1, u = (j - 2) * .78 + rr(-.08, .08), w = (j % 2 ? .5 : -.5), x = b[0] + (side ? w : u), z = b[1] + (side ? u * 1.15 : w); let q = Q.ax(0, 1, 0, rr(0, TAU)), y = d.h[1]; if (d.lay) y = d.h[1]; piece(k, [x, y, z], q); }); };
  const root = piece('palette', [0, .36, YARD.z], Q.id); root.on = true; root.root = true; layYard();
  G.chars = NAMES.map((n, i) => { const a = i / 6 * TAU; return { id: i, n, bot: i >= humans, p: [Math.sin(a) * 2.4, 0, YARD.z + Math.cos(a) * 2.4], a: a + Math.PI, v: 0, hold: null, ori: 0, lvl: 0, seat: null, st: 'walk', lean: 0, push: 5, think: rr(.5, 2) + i * .5, plan: null, vel: [0, 0, 0], done: 0, clumsy: rr(.2, 1) }; });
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
  const comp = () => { const seen = new Set(), out = []; for (const o of G.pieces) if (o.on && !seen.has(o)) { const l = [], st = [o]; seen.add(o); while (st.length) { const x = st.pop(); l.push(x); for (const g of G.glue) if (g.hp > 0) { const y = g.a == x ? g.b : g.b == x ? g.a : null; if (y && y.on && !seen.has(y)) { seen.add(y); st.push(y); } } } out.push(l); } return out; };
  const orphan = () => comp().forEach(l => { if (!l.includes(root)) l.forEach(o => { unglue(o); o.p[1] = reach(o.k, o.q)[1]; ev('tombe', { k: o.k }); }); });
  const touch = (a, b) => { const e = reach(a.k, a.q), f = reach(b.k, b.q), p = [0, 1, 2].map(i => (Math.max(a.p[i] - e[i], b.p[i] - f[i]) + Math.min(a.p[i] + e[i], b.p[i] + f[i])) / 2); return Q.rot(Q.inv(a.q), sub(p, a.p)); }; // point de contact, dans le repère de a
  const stick = (c, sol, q = 1) => { const o = c.hold; o.p = sol.p; o.q = sol.q; o.on = true; o.held = null; c.hold = null; c.done++; sol.on.forEach(b => G.glue.push({ a: b, b: o, pt: touch(b, o), by: c.id, s: q * (sol.on.length > 1 ? 1.15 : 1), hp: 1 })); ev('colle', { id: c.id, k: o.k, p: sol.p }); };
  const drop = c => { const o = c.hold; if (!o) return; o.held = null; c.hold = null; o.p = [c.p[0] + Math.sin(c.a) * .9, reach(o.k, Q.ax(0, 1, 0, c.a))[1], c.p[2] + Math.cos(c.a) * .9]; o.q = Q.ax(0, 1, 0, c.a); };
  const walk = (c, x, z, sp) => { const l = hyp(x, z); if (l > .05) { const k = Math.min(1, l), t = Math.atan2(x, z); let d = t - c.a; d = Math.atan2(Math.sin(d), Math.cos(d)); c.a += d * .22; c.v = sp * k; c.p[0] += x / l * c.v * DT; c.p[2] += z / l * c.v * DT; } else c.v = 0; };
  const count = f => G.pieces.filter(o => o.on && f(o.d)).length;
  // plan des bots : roues aux coins, places, puis n'importe quoi
  const want = () => { const w = count(d => d.wheel), s = count(d => d.seat); const held = G.chars.filter(c => c.hold || c.plan?.o).map(c => (c.hold || c.plan.o).d), hw = held.filter(d => d.wheel).length, hs = held.filter(d => d.seat).length; if (w + hw < 4) return d => d.wheel; if (s + hs < 3) return d => d.seat; const r = rnd(); if (!count(d => d.steer) && !held.some(d => d.steer)) return d => d.steer; return r < .4 ? d => d.thrust || d.boost : r < .6 ? d => d.seat : () => true; };
  const wspot = me => { const S = [[-1, -.85], [1, -.85], [-1, .85], [1, .85]].map(([x, z]) => [x, z, Math.min(9, ...G.pieces.filter(o => o.on && o.d.wheel).map(o => hyp(o.p[0] - x * .8, o.p[2] - YARD.z - z)), ...G.chars.filter(c => c != me && c.plan?.sp && c.plan.o.d.wheel).map(c => c.plan.sp[0] == x && c.plan.sp[1] == z ? 0 : 9))]); return S.sort((a, b) => b[2] - a[2])[0]; };
  const brain = c => {
    if ((c.think -= DT) > 0) { c.v = 0; return; }
    if (!c.hold) {
      if (!c.plan || c.plan.o.held != null || c.plan.o.on) { const f = want(), L = G.pieces.filter(o => !o.on && o.held == null && !G.chars.some(x => x != c && x.plan?.o == o) && f(o.d) && !(o.k == 'armoire' && rnd() < .5)); if (!L.length || c.done >= (opt.botMax ?? 3)) { c.plan = null; const a = c.id / 6 * TAU + G.time * .1; const dx = Math.sin(a) * 3.1 - c.p[0], dz = YARD.z + Math.cos(a) * 3.1 - c.p[2]; hyp(dx, dz) > .3 ? walk(c, dx, dz, 1.4) : (c.v = 0, c.a = Math.atan2(-c.p[0], YARD.z - c.p[2])); return; } c.plan = { o: L.sort((a, b) => hyp(a.p[0] - c.p[0], a.p[2] - c.p[2]) - hyp(b.p[0] - c.p[0], b.p[2] - c.p[2]))[Math.min(L.length - 1, rnd() * 2 | 0)] }; }
      const o = c.plan.o, dx = o.p[0] - c.p[0], dz = o.p[2] - c.p[2]; if (hyp(dx, dz) > 1) walk(c, dx, dz, 2.3); else { take(c, o); c.plan = { o, try: 0 }; c.think = .35; }
      return;
    }
    const o = c.hold, P = c.plan; if (!P.to) { if (o.d.wheel) { P.sp = wspot(c); P.to = [P.sp[0] * 1.95, YARD.z + P.sp[1]]; P.dir = [-P.sp[0], 0, 0]; c.lvl = 0; c.ori = 0; } else { const back = o.d.thrust || o.d.boost; const a = back ? rr(-.5, .5) : o.d.steer ? Math.PI + rr(-.2, .2) : rnd() * TAU; P.to = [Math.sin(a) * 1.5, YARD.z + Math.cos(a) * 2]; const g = [rr(-.3, .3), YARD.z + (back ? .7 : o.d.steer ? -.75 : rr(-.6, .6))]; P.dir = nor([g[0] - P.to[0], 0, g[1] - P.to[1]]); c.lvl = 1; c.ori = o.d.wheel ? 0 : pick([0, 0, 0, 2]) * (back || o.d.steer || o.d.seat ? 0 : 1) + (o.d.lay ? 0 : 0); } P.t = 0; }
    // contourne l'engin
    const dx = P.to[0] - c.p[0], dz = P.to[1] - c.p[2], cx = c.p[0], cz = c.p[2] - YARD.z, r = hyp(cx, cz); P.t += DT; if (hyp(dx, dz) > .14 && P.t < 9) { let x = dx, z = dz; if (r < 1.75 && dx * cx + dz * cz < 0) { x += -cz * 1.6; z += cx * 1.6; } walk(c, x, z, 1.9); return; }
    c.a = Math.atan2(P.dir[0], P.dir[2]); c.v = 0; const til = o.d.wheel ? rr(-.12, .12) * c.clumsy : 0, tryAt = (at, dir) => G.solve(o.k, at, dir, c.ori, c.lvl, til);
    let sol = tryAt([P.to[0], 0, P.to[1]], P.dir); if (!o.d.wheel) for (let i = 0; i < 7; i++) { // il cherche la place la plus basse, comme n'importe qui
      const g = [rr(-.5, .5), YARD.z + (o.d.thrust || o.d.boost ? rr(.4, 1) : o.d.steer ? rr(-1, -.6) : rr(-.9, .9))], u = tryAt([g[0] - P.dir[0] * 1.15, 0, g[1] - P.dir[2] * 1.15], P.dir); if (u && (!sol || u.p[1] < sol.p[1])) sol = u; }
    const okH = sol && sol.p[1] < 2.3; if (okH) { stick(c, sol, rr(.62, 1.05)); c.plan = null; c.think = rr(1.2, 2.6); } else { P.to = null; c.think = .4; if (++P.try > 5) { drop(c); c.plan = null; c.done++; } }
  };
  const build = inp => {
    G.left -= DT; for (const c of G.chars) {
      if (c.bot) brain(c); else { const i = inp[c.id] || {}; walk(c, i.x || 0, i.z || 0, c.hold ? 3 : 4.2); if (i.a) { if (c.hold) { const s = c.ghost; if (s) stick(c, s); else drop(c); } else { const o = G.grab(c); if (o) take(c, o); } } if (i.b && c.hold) { c.ori = (c.ori + 1) % (c.hold.d.wheel ? 2 : ORI.length); } if (i.c && c.hold) c.lvl = 1 - c.lvl; c.near = c.hold ? null : G.grab(c); if (c.hold && G.time - (c.gt || 0) > .06) { c.gt = G.time; c.ghost = G.solve(c.hold.k, c.p, [Math.sin(c.a), 0, Math.cos(c.a)], c.ori, c.lvl); } if (!c.hold) c.ghost = null; }
      // reste dans la cour, pas dans l'engin
      const z0 = c.p[2] - YARD.z; if (Math.abs(c.p[0]) < 1.05 && Math.abs(z0) < 1.45) { const ex = 1.05 - Math.abs(c.p[0]), ez = 1.45 - Math.abs(z0); if (ex < ez) c.p[0] += Math.sign(c.p[0] || 1) * ex * .3; else c.p[2] += Math.sign(z0 || 1) * ez * .3; } c.p[0] = clamp(c.p[0], -8, 8); c.p[2] = clamp(c.p[2], YARD.z - 5.8, YARD.z + 5.8); c.p[1] = 0;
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
    for (const o of l) { o.g = g; o.lp = Q.rot(iq, sub(o.p, T0)); o.lq = Q.mul(iq, o.q); o.d.b.forEach(b => { const vol = o.d.b.reduce((s, q) => s + q[3] * q[4] * q[5], 0), c = R.ColliderDesc.cuboid(b[3], b[4], b[5]).setTranslation(...add(o.lp, Q.rot(o.lq, [b[0], b[1], b[2]]))).setRotation(o4(o.lq)).setMass(o.d.m * b[3] * b[4] * b[5] / vol).setFriction(o.d.f * .55).setRestitution(o.d.soft ? .35 : .05); if (o.d.wheel) { c.shape = new R.Ball(o.d.wheel * .8); c.setMass(o.d.m); c.setFriction(.06); } const cl = W.createCollider(c, bd); (o.cl ??= []).push(cl); }); }
    if (v) { bd.setLinvel(o3(v), true); bd.setAngvel(o3(w), true); } bd.recomputeMassPropertiesFromColliders(); G.groups.push(g); return g;
  };
  const wp = (g, p) => add(a3(g.bd.translation()), Q.rot(a4(g.bd.rotation()), p)), velAt = (g, p) => { const c = a3(g.bd.worldCom()); return add(a3(g.bd.linvel()), cross(a3(g.bd.angvel()), sub(p, c))); };
  G.wp = wp;
  G.launch = () => {
    G.chars.forEach(c => { if (c.hold) drop(c); }); G.save = { p: G.pieces.map(o => ({ o, p: [...o.p], q: o.q, on: o.on })), g: G.glue.map(g => ({ ...g })) }; world(); G.groups = []; G.pieces.forEach(o => { o.cl = null; o.fuel = 1; o.spin = 0; o.out = !o.on; o.g = null; o.hp = 1; }); G.glue.forEach(g => g.hp = 1);
    const main = comp().find(l => l.includes(root)); mkGroup(main); G.main = G.groups[0]; G.dist = 0; G.start = -YARD.z; G.phase = 'run'; G.t = 0; G.stall = 0; G.lost = 0; G.air = 0; G.maxv = 0; G.vlast = null;
    const seats = []; main.forEach(o => (o.d.seat || []).forEach(s => seats.push({ o, l: s, sit: 1 }))); const L = G.pieces.find(o => o.on && o.d.steer); // le conducteur derrière le volant
    if (L) seats.sort((a, b) => hyp(...sub(add(a.o.p, a.l), L.p)) - hyp(...sub(add(b.o.p, b.l), L.p)));
    // les autres s'accrochent debout sur la palette
    [[-.42, -.6], [.42, .1], [-.42, .75], [.42, -.75], [.42, .8], [-.42, .1]].forEach(([x, z]) => seats.push({ o: root, l: [x, .075, z], sit: 0 }));
    const taken = p => seats.slice(0, 0); let i = 0; const free = []; for (const s of seats) { if (!s.sit) { const y = Math.max(...main.filter(o => o != root && !o.d.wheel && Math.abs(o.p[0] - s.l[0]) < reach(o.k, o.q)[0] + .12 && Math.abs(o.p[2] - YARD.z - s.l[2]) < reach(o.k, o.q)[2] + .12).map(o => o.p[1] + reach(o.k, o.q)[1]), -9); if (y > .7) { if (y < 1.9) { s.l = [s.l[0], y - root.p[1], s.l[2]]; } else continue; } } if (!s.sit && free.some(f => { const a = add(f.o.p, Q.rot(f.o.q, f.l)), b = add(s.o.p, s.l); return hyp(a[0] - b[0], a[2] - b[2]) < .5 && Math.abs(a[1] - b[1]) < 1.1; })) continue; free.push(s); }
    G.chars.forEach(c => { c.seat = free[i++] || { o: root, l: [rr(-.5, .5), .075, rr(-1, 1)], sit: 0 }; c.st = 'ride'; c.lean = 0; c.push = 5; c.hop = 0; c.grip = 1; c.vel = [0, 0, 0]; }); G.main.bd.setLinvel({ x: 0, y: 0, z: -3.4 }, true); ev('go');
  };
  const breakUp = g => { // un collage a cédé : on refait les blocs
    const v = {}, inv = g.l.map(o => ({ o, p: wp(g, o.lp), q: Q.mul(a4(g.bd.rotation()), o.lq) })), w = a3(g.bd.angvel()); const T0 = a3(g.bd.translation()), R0 = a4(g.bd.rotation()); inv.forEach(({ o, p }) => v[o.id] = velAt(g, p)); W.removeRigidBody(g.bd); G.groups.splice(G.groups.indexOf(g), 1); inv.forEach(({ o, p, q }) => { o.p = p; o.q = q; o.cl = null; });
    const l = comp().filter(c => c.some(o => g.l.includes(o))).map(c => c.filter(o => g.l.includes(o))); for (const c of l) { const n = mkGroup(c, v[c[0].id], w, T0, R0); if (n.main) G.main = n; else { G.lost += c.length; n.bd.applyImpulse({ x: rr(-1, 1) * 8, y: 12, z: 0 }, true); ev('casse', { p: c[0].p, k: c[0].k, n: c.length }); } }
  };
  const ride = inp => {
    const g = G.main, bd = g.bd, rot = a4(bd.rotation()), up = Q.rot(rot, [0, 1, 0]), fw = Q.rot(rot, [0, 0, -1]), com = a3(bd.worldCom()), M = bd.mass(), s = -com[2], v = a3(bd.linvel()), sp = hyp(...v); bd.resetForces(true); bd.resetTorques(true); G.t += DT;
    // les gens : poids, équilibre, poussée
    let lean = 0, nl = 0, pushing = 0; const aim = s + 6 + sp * .75, tx = steerTo(aim, com[0]);
    const ang = Math.atan2(-fw[0], -fw[2]), want = Math.atan2(-(tx - com[0]), aim - s) * -1; let err = -(Math.atan2(tx - com[0], aim - s) - Math.atan2(fw[0], -fw[2]));
    for (const c of G.chars) { const i = c.bot ? { x: clamp(-err * 2.6 + Math.sin(G.t * .8 + c.id * 2) * .22 * c.clumsy, -1, 1), z: 0, a: 0 } : inp[c.id] || {};
      if (c.st == 'ride') { if (!c.seat.o.g?.main) { fall(c); continue; } c.lean += (clamp(i.x || 0, -1, 1) - c.lean) * .12; const w = c.bot ? 1 : 2.4; lean += c.lean * w; nl += w; bd.addForceAtPoint({ x: 0, y: -62 * 9.81 * .55, z: 0 }, o3(wp(g, add(add(c.seat.o.lp, Q.rot(c.seat.o.lq, c.seat.l)), [c.lean * .3, .2, 0]))), true);
        if (sp < 2.3 && c.push > 0 && G.t > 3 && (c.bot ? sp < 1.5 && rnd() < .03 : i.a)) { c.st = 'push'; c.side = c.id % 2 ? 1 : -1; c.p = add(wp(g, [0, 0, YARD.z]), [c.side * .6, 0, 1.9]); ev('pousse', { id: c.id }); } }
      else if (c.st == 'push') { const b = add(com, add(mul(fw, -1.75), mul(cross(fw, [0, 1, 0]), (c.id - 2.5) * .33))); c.p = [c.p[0] + (b[0] - c.p[0]) * .12, groundY(b[0], b[2]), c.p[2] + (b[2] - c.p[2]) * .12]; c.a = Math.atan2(fw[0], fw[2]); c.v = Math.max(1, sp); if (sp < 3.4 && c.push > 0) { c.push -= DT; pushing++; } if (sp > 3.1 || c.push <= 0 || (!c.bot && i.a && G.t - c.pt0 > .5)) { c.st = 'ride'; ev('remonte', { id: c.id }); } c.pt0 ??= G.t; }
      else if (c.st == 'fall') { c.t -= DT; c.vel[1] -= 9.81 * DT; c.p = add(c.p, mul(c.vel, DT)); const y = groundY(c.p[0], c.p[2]); if (c.p[1] < y) { c.p[1] = y; c.vel = [c.vel[0] * .93, Math.abs(c.vel[1]) * .25, c.vel[2] * .93]; } if (c.t < 0) c.st = 'chase'; }
      else if (c.st == 'chase') { const dx = com[0] - c.p[0], dz = com[2] - c.p[2], d = hyp(dx, dz); walk(c, dx, dz, 6.2); c.p[1] = groundY(c.p[0], c.p[2]); if (d < 1.9) { const se = c.seat?.o.g?.main ? c.seat : { o: root, l: [rr(-.4, .4), .075, rr(-.8, .8)], sit: 0 }; c.seat = se; c.st = 'ride'; ev('remonte', { id: c.id }); } } }
    if (G.t < 2.6 && sp < 6) bd.addForce(o3(mul(nor([fw[0], 0, fw[2]]), M * 2.6)), true); // les badauds poussent au départ
    if (pushing) bd.addForce(o3(mul(fw, Math.min(5, pushing) * 95 * clamp(1.3 - sp / 3.4, .15, 1))), true);
    lean = nl ? lean / nl : 0; const hasW = g.l.some(o => o.d.steer), stA = lean * (hasW ? .5 : .24) / (1 + sp * .045); G.steer = lean;
    // roues : un rayon par roue, ressort, adhérence latérale selon l'axe (une roue de travers freine et tire)
    let gnd = 0; const wl = []; g.l.forEach(o => { if (o.d.wheel) wl.push([o, o.lp, Q.rot(o.lq, [1, 0, 0]), o.d.wheel, 1, o.d.drag]); if (o.d.roll) o.d.roll.pts.forEach(p => wl.push([o, add(o.lp, Q.rot(o.lq, p)), Q.rot(o.lq, [1, 0, 0]), o.d.roll.r, .6, 2.2])); }); const lc = Q.rot(Q.inv(rot), sub(com, a3(bd.translation())));
    const kk = M * 9.81 * 11 / Math.max(3, wl.length); for (const [o, lp, lax, r, gr, dr] of wl) {
      let ax = Q.rot(rot, lax); const dn = sub([0, -1, 0], mul(ax, -ax[1])), dl = hyp(...dn); if (dl < .35) continue; const dv = mul(dn, 1 / dl), c = wp(g, lp), y = groundAt(c[0] + dv[0] * r, c[2] + dv[2] * r), gap = c[1] + dv[1] * r - y; const vv = velAt(g, c); o.spin += dot(vv, cross(ax, [0, 1, 0])) / r * DT * (o.d.wheel ? 1 : 0); if (gap > .05) continue; gnd++;
      const front = lp[2] < lc[2] - .1; if (front) { const q = Q.ax(0, 1, 0, -stA); ax = Q.rot(q, ax); } const comp = clamp(.05 - gap, 0, .3), N = Math.max(0, kk * comp - vv[1] * M * 2.2 / Math.max(3, wl.length)); bd.addForceAtPoint({ x: 0, y: N, z: 0 }, o3(c), true); const ah = nor([ax[0], 0, ax[2]]), vl = dot(vv, ah), F = clamp(-vl * M * 9 / wl.length, -N * 1.05 * gr, N * 1.05 * gr), low = [c[0], com[1] * .55 + (y) * .45, c[2]]; bd.addForceAtPoint(o3(mul(ah, F)), o3(low), true);
      const vh = [vv[0], 0, vv[2]], sv = hyp(...vh); if (sv > .05) bd.addForce(o3(mul(vh, -N * .0125 * dr / Math.max(sv, .6))), true); if (comp > .2) hurt(o, comp * 1.2);
    }
    // sans roue, la direction vient du poids
    if (!wl.length || gnd < 2) bd.addTorque({ x: 0, y: -lean * M * .5, z: 0 }, true); else bd.addTorque({ x: 0, y: -a3(bd.angvel())[1] * M * .25, z: 0 }, true);
    // tout le monde fait contrepoids : l'engin se redresse un peu tant qu'il touche
    const n = groundN(com[0], com[2]), tq = cross(up, n); const rid = G.chars.filter(c => c.st == 'ride').length; if (gnd) bd.addTorque(o3(mul(tq, M * (3 + rid * 1.3))), true);
    const cda = .32 + g.l.length * .035; bd.addForce(o3(mul(v, -.5 * 1.2 * cda * sp)), true);
    g.l.forEach(o => { if (o.d.thrust) bd.addForceAtPoint(o3(mul(Q.rot(rot, Q.rot(o.lq, [0, 0, -1])), o.d.thrust)), o3(wp(g, o.lp)), true); if (o.d.boost && o.fuel > 0 && (o.lit || (o.lit = boostNow(inp, sp)))) { o.fuel -= DT / 4; bd.addForceAtPoint(o3(mul(Q.rot(rot, Q.rot(o.lq, [0, 0, -1])), o.d.boost)), o3(add(com, mul(sub(wp(g, o.lp), com), .3))), true); } if (o.d.glide && v[1] < -1 && !gnd) bd.addForceAtPoint({ x: 0, y: Math.min(M * 5, v[1] * v[1] * 26), z: 0 }, o3(add(com, [0, .5, 0])), true); });
    // murets de bord
    const off = com[0] - roadX(s); if (Math.abs(off) > ROADW + .3) bd.addForce({ x: -Math.sign(off) * M * 7 * Math.min(1.5, Math.abs(off) - ROADW - .3), y: 0, z: 0 }, true);
    if (!gnd) G.air += DT; else { if (G.air > .45) ev('atterrit', { t: G.air }); G.air = 0; }
    // chocs : variation brutale de vitesse, chaque collage porte ce qui pend derrière lui
    if (G.vlast && G.vm == g) { const cur = a3(bd.linvel()), dv = hyp(cur[0] - G.vlast[0], cur[1] - G.vlast[1], cur[2] - G.vlast[2]) - .17; const J = dv > .75 ? dv : 0; if (J) shock(g, J); } G.vlast = a3(bd.linvel()); G.vm = g; G.v = sp; G.maxv = Math.max(G.maxv, sp);
    const alive = G.chars.some(c => c.push > .2 && c.st != 'fall'); G.dist = Math.max(G.dist, s); G.stall = sp < .45 || (Math.abs(up[1]) < .3 && sp < 1.2) || up[1] < 0 && sp < 1.5 ? G.stall + DT : Math.max(0, G.stall - DT * 2); if ((G.stall > (alive && up[1] > .3 ? 5 : 2.6) && G.t > 5) || G.dist > LEN - 30) finish(up[1] < .3 ? 'retourne' : 'arret');
  };
  const boostNow = (inp, sp) => G.chars.some(c => !c.bot && inp[c.id]?.b) || (humans == 0 && G.t > 7 && sp < 5);
  const hurt = (o, k) => { for (const q of G.glue) if (q.hp > 0 && (q.a == o || q.b == o) && !q.a.d.wheel != !q.b.d.wheel) { q.hp -= k * .006 / q.s; if (q.hp <= 0) G.brk = o.g; } };
  const shock = (g, J) => { ev('choc', { J }); const soft = g.l.filter(o => o.d.soft).length; const k = J * (soft ? .7 : 1); const E = G.glue.filter(q => q.hp > 0 && q.a.g == g && q.b.g == g); for (const q of E) { const m = Math.min(sub1(g, q), 90), par = E.filter(e => e.a == q.b || e.b == q.b).length; q.hp -= Math.max(0, k - .5) * (.012 + m * .0011) * rr(.4, 1.6) / q.s / Math.sqrt(par); if (q.hp <= 0) G.brk = g; } if (J > 2.3) G.chars.forEach(c => { if (c.st == 'ride' && rnd() < (J - 2.1) * (c.seat.sit ? .09 : .26)) fall(c); }); };
  const sub1 = (g, q) => q.b.d.m + g.l.filter(o => o != q.b && G.glue.some(e => e.hp > 0 && e.a == q.b && e.b == o)).reduce((s, o) => s + o.d.m, 0);
  const fall = c => { const o = c.seat.o, gg = o.g || G.main, p = wp(gg, add(o.lp, Q.rot(o.lq, c.seat.l))), v = velAt(gg, p); c.p = [...p]; c.vel = [v[0] + rr(-2, 2), Math.max(2.4, v[1] + 3), v[2] * .8]; c.st = 'fall'; c.t = 1.5; ev('chute', { id: c.id, p }); };
  const groundN = (x, z) => nor([groundY(x - .4, z) - groundY(x + .4, z), .8, groundY(x, z - .4) - groundY(x, z + .4)]), groundAt = groundY;
  const steerTo = (s, x) => { let t = roadX(s); for (const b of G.obst) { const p = b.translation(), d = -p.z - s; if (d > -7 && d < 4) { const o = p.x - roadX(-p.z); if (Math.abs(o) < 3) t = roadX(s) + (o > 0 ? -1.9 : 1.9); } } return t; };
  const finish = why => { G.phase = 'end'; G.t = 0; const nains = G.main.l.filter(o => o.k == 'nain').length; G.res = { why, d: Math.floor(G.dist), nains, score: Math.floor(G.dist) + nains * 25, lost: G.lost, vmax: Math.round(G.maxv * 3.6), rec: false }; if (G.res.score > G.best) { G.best = G.res.score; G.res.rec = true; } G.run++; ev('fin', G.res); };
  G.again = keep => { // retour à l'atelier avec le même engin
    G.save.p.forEach(({ o, p, q, on }) => { o.p = [...p]; o.q = q; o.on = keep ? on : !!o.root; o.out = false; o.held = null; o.g = null; o.cl = null; o.lit = false; o.spin = 0; if (!keep && !o.root) { o.p = [...o.home.p]; o.q = o.home.q; } }); G.glue = keep ? G.save.g.map(g => ({ ...g, hp: 1 })) : []; G.phase = 'build'; G.left = keep ? 60 : 100; G.groups = []; G.chars.forEach((c, i) => { const a = i / 6 * TAU; c.p = [Math.sin(a) * 2.6, 0, YARD.z + Math.cos(a) * 2.6]; c.a = a + Math.PI; c.st = 'walk'; c.plan = null; c.done = keep ? 2 : 0; c.think = rr(.5, 3); c.hold = null; }); ev('atelier');
  };
  const sync = () => { for (const g of G.groups) { const t = a3(g.bd.translation()), r = a4(g.bd.rotation()); for (const o of g.l) { o.p = add(t, Q.rot(r, o.lp)); o.q = Q.mul(r, o.lq); } } for (const c of G.chars) if (c.st == 'ride' && c.seat.o.g) { c.p = add(c.seat.o.p, Q.rot(c.seat.o.q, c.seat.l)); c.q = c.seat.o.g.bd.rotation(); c.q = a4(c.q); } };
  G.step = (inp = []) => { G.time += DT; if (G.phase == 'build') return build(inp); if (G.phase == 'run') { ride(inp); } G.t += G.phase == 'end' ? DT : 0; if (G.phase != 'build') { W.step(); sync(); if (G.brk) { const g = G.brk; G.brk = null; if (G.groups.includes(g)) { breakUp(g); sync(); } } } };
  G.free = () => W?.free(); return G;
}
