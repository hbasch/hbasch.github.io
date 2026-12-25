// L'état du voyage, tel qu'il circule : l'hôte envoie ce qui change, l'invité reconstruit la même vue.
import * as P from './plan-1798186562.js';
const { abs, round, max, min, PI, atan2, sin, cos } = Math, lerp = (a, b, k) => a + (b - a) * k, ecart = a => atan2(sin(a), cos(a));
const ACTES = ['', 'scotche', 'eteint', 'attise', 'siffle', 'lache', 'decroche', 'alarme'], PUBLIC = { arrache: 'scotche', allume: 'eteint', etouffe: 'attise', vide: 'lache' }, ETATS = ['ok', 'glisse', 'sonne', 'pigeon', 'derive', 'ejecte'], PH = ['attente', 'role', 'route', 'vote', 'verdict', 'fin'];
export const acte = a => PUBLIC[a] || a || '';
// ---------- le film : positions datées, relues avec un léger retard pour que tout glisse sans à-coups
export class Film {
  constructor() { this.L = []; }
  pousse(T, J, O) { const L = this.L; if (L.length && T <= L[L.length - 1].T) { if (T < L[L.length - 1].T - 2) L.length = 0; else return; } L.push({ T, J, O }); while (L.length > 40) L.shift(); }
  vide() { this.L.length = 0; }
  lit(T) { const L = this.L; if (!L.length) return null; let i = L.length - 1; while (i > 0 && L[i].T > T) i--; const a = L[i], b = L[i + 1] || a, k = b === a ? 1 : max(0, min(1, (T - a.T) / (b.T - a.T || 1))); return { a, b, k }; }
}
const mel = (a, b, k) => !a ? b : !b ? a : abs(a[0] - b[0]) + abs(a[2] - b[2]) > 5 ? (k > .5 ? b : a) : [lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k), a[3] + ecart(b[3] - a[3]) * k, a[4] == null ? 0 : lerp(a[4], b[4], k)];
const bouge = o => o.par == null && (o.vol || o.dehors || o.derive || o.vy || o.vx || o.vz);
export const imageJ = G => G.J.map(p => p && [p.x, p.y, p.z, p.yaw, p.pitch]), imageO = G => { const m = new Map(); for (const o of G.O.values()) if (bouge(o)) m.set(o.id, [o.x, o.y, o.z, o.ry]); return m; };
// applique le film sur la vue ; saute ma propre place
export function deroule(V, film, T, moi) { const f = film.lit(T); if (!f) return; for (let i = 0; i < 10; i++) { const p = V.J[i], q = mel(f.a.J[i], f.b.J[i], f.k); if (p && q && i !== moi) { p.x = q[0]; p.y = q[1]; p.z = q[2]; p.yaw = q[3]; p.pitch = q[4]; } } for (const [id, o] of V.O) { if (o.par != null) continue; const a = f.a.O.get(id), b = f.b.O.get(id), q = b ? mel(a, b, f.k) : null; if (q) { o.x = q[0]; o.y = q[1]; o.z = q[2]; o.ry = q[3]; o.vol = 1; } else o.vol = 0; } }

// ---------- côté hôte : la machine, l'eau et les gens, vingt fois par seconde
export function rapide(G, voix) {
  const J = G.J.filter(Boolean), O = [...G.O.values()].filter(bouge).slice(0, 60), b = new DataView(new ArrayBuffer(34 + J.length * 14 + O.length * 8)); let i = 0; const u8 = v => { b.setUint8(i, max(0, min(255, round(v)))); i++; }, i16 = v => { b.setInt16(i, max(-32767, min(32767, round(v)))); i += 2; };
  u8(1); b.setUint32(i, round(G.time * 1000)); i += 4; i16(G.t * 50); i16(G.v * 200); i16(G.d * 50); i16(Math.floor(G.r)); i16((G.r - Math.floor(G.r)) * 1000); u8(G.P * 1.9); u8(G.br * 2.5); i16(G.vache * 40); u8(G.vp * 200); i16(G.tun * 40); i16(G.tl); u8(G.noy * 40); i16(G.det ? G.det.x * 40 : 0); u8(G.alcd); u8(J.length); u8(O.length); i = 34;
  for (const p of J) { u8(p.id | (G.time < p.gants ? 64 : 0) | (p.clic ? 128 : 0)); u8(ACTES.indexOf(acte(p.act)) | round((voix[p.id] || 0) * 15) << 4); i16(p.x * 130); i16(p.z * 400); i16(p.y * 400); i16(ecart(p.yaw) * 10000); i16(p.pitch * 10000); u8(p.court ? 1 : 0); u8(ETATS.indexOf(p.st)); }
  for (const o of O) { u8(o.id); i16(o.x * 130); i16(o.y * 400); i16(o.z * 400); u8((ecart(o.ry) / PI + 1) * 127); } return b.buffer;
}
const deux = v => round(v * 100) / 100;
export class Envoi {
  constructor(G) { this.G = G; this.d = new Map(); this.sel = ''; this.np = 0; this.pos = null; }
  cles(voix) {
    const G = this.G, n = new Map(), met = (k, v) => n.set(k, [JSON.stringify(v), v]); const s = [G.partie, G.ph, G.al].join(); if (s != this.sel) { this.sel = s; this.np++; this.pos = G.J.map(p => p && [deux(p.x), deux(p.z), deux(p.yaw)]); }
    met('q', [this.np, this.pos]); met('g', [G.ph, G.w0, G.al, G.fin, G.lest, G.bots, G.tot, G.reg.crue, G.sprint ? 1 : 0, G.reg.sab]); met('d', G.det ? [G.det.a, G.det.b, G.det.c] : null); met('r', G.R.map(r => r.on ? 100 + round(r.p * 20) : min(9, r.n || 0))); met('f', G.F.map(f => f.on ? 1 + round(f.p * 9) + 10 * min(30, round((f.t || 0) / 2)) : 0)); met('b', [...G.B.values()].map(q => [q.id, deux(q.x), deux(q.z)])); met('v', voix); met('bi', G.bilan || null); met('jo', G.journal && G.ph == 'fin' ? G.journal : null);
    G.J.forEach((p, i) => p && met('p' + i, [p.nom, p.bot ? 1 : 0, p.tient, p.vote === undefined ? null : p.vote, p.n]));
    for (const o of G.O.values()) met('o' + o.id, [o.k, o.par, o.dehors ? 1 : 0, o.derive ? 1 : 0, ...(o.par == null && !bouge(o) ? [deux(o.x), deux(o.y), deux(o.z), deux(o.ry)] : [])]); return n;
  }
  diff(voix) { const n = this.cles(voix), o = {}; let k = 0; for (const [c, v] of n) if (this.d.get(c)?.[0] !== v[0]) { o[c] = v[1]; k++; } for (const c of this.d.keys()) if (!n.has(c)) { o[c] = 0; k++; } this.d = n; return k ? o : null; }
  tout() { return Object.fromEntries([...this.d].map(([k, v]) => [k, v[1]])); }
}
// ---------- côté invité
export function vueVide() { return { ph: 'attente', t: 0, time: 0, w0: 0, d: 270, r: 9400, tot: 9400, v: 0, P: 60, br: 40, vache: 0, vp: 0, tun: 0, tl: 0, noy: 0, det: null, al: 3, alcd: 0, lest: 0, fin: null, J: Array(10).fill(null), O: new Map(), R: P.RACCORDS.map(() => ({ on: 0, p: 0, n: 0 })), F: P.FEUX.map(() => ({ on: 0, p: 0, t: 0 })), B: new Map(), bilan: null, journal: null, reg: { crue: 1, sab: 0 }, bots: 6, pairs: [] }; }
export function lisRapide(V, buf) {
  const b = new DataView(buf); let i = 0; const u8 = () => b.getUint8(i++), i16 = () => { const v = b.getInt16(i); i += 2; return v; }; if (u8() != 1) return null; const T = b.getUint32(i) / 1000; i += 4; const q = { t: i16() / 50, v: i16() / 200, d: i16() / 50, r: i16() }; q.r += i16() / 1000; q.P = u8() / 1.9; q.br = u8() / 2.5; q.vache = i16() / 40; q.vp = u8() / 200; q.tun = i16() / 40; q.tl = i16(); q.noy = u8() / 40; q.dx = i16() / 40; q.alcd = u8(); const nj = u8(), no = u8(), J = Array(10).fill(null), O = new Map(), F = []; i = 34;
  for (let k = 0; k < nj; k++) { const a = u8(), c = u8(), x = i16() / 130, z = i16() / 400, y = i16() / 400, yaw = i16() / 10000, pitch = i16() / 10000, r = u8(), st = u8(), id = a & 15; J[id] = [x, y, z, yaw, pitch]; F.push([id, ETATS[st] || 'ok', a >> 6 & 1, a >> 7 & 1, ACTES[c & 15] || '', (c >> 4) / 15, r]); }
  for (let k = 0; k < no; k++) { const id = u8(), x = i16() / 130, y = i16() / 400, z = i16() / 400; O.set(id, [x, y, z, (u8() / 127 - 1) * PI]); } return { T, q, J, O, F };
}
export const machine = (V, q) => { for (const k of ['t', 'v', 'd', 'r', 'P', 'br', 'vache', 'vp', 'tun', 'tl', 'noy', 'alcd']) V[k] = q[k]; if (V.det) V.det.x = q.dx; };
export function applique(V, o) {
  let q = null; for (const k in o) { const v = o[k], c = k[0], id = +k.slice(1);
    if (k == 'g') { [V.ph, V.w0, V.al, V.fin, V.lest, V.bots, V.tot, V.reg.crue, V.sprint, V.reg.sab] = v; } else if (k == 'd') V.det = v ? { a: v[0], b: v[1], c: v[2], x: V.det && V.det.b == v[1] ? V.det.x : 0 } : null; else if (k == 'r') v.forEach((a, i) => { const r = V.R[i]; r.on = a >= 100 ? 1 : 0; if (r.on) r.p = (a - 100) / 20; else { r.p = 0; r.n = a; } }); else if (k == 'f') v.forEach((a, i) => { V.F[i].on = a ? 1 : 0; V.F[i].p = a ? ((a - 1) % 10) / 9 : 0; V.F[i].t = a ? floor((a - 1) / 10) * 2 : 0; }); else if (k == 'b') { V.B.clear(); for (const [i, x, z] of v) V.B.set(i, { id: i, x, z }); } else if (k == 'v') V.pairs = v; else if (k == 'bi') V.bilan = v || null; else if (k == 'jo') V.journal = v || null; else if (k == 'q') q = v;
    else if (c == 'p') { if (!v) V.J[id] = null; else { const p = V.J[id] ||= { id, x: 0, y: 0, z: 0, yaw: 0, pitch: 0, st: 'ok', act: '', gants: -99, clic: 0, voix: 0, sab: 0, cd: {} };[p.nom, p.bot, p.tient, p.vote, p.n] = v; if (p.vote === null) p.vote = undefined; } }
    else if (c == 'o') { if (!v) V.O.delete(id); else { const w = V.O.get(id) || { id, x: 0, y: 0, z: 0, ry: 0, vol: 0 };[w.k, w.par, w.dehors, w.derive] = v; if (v.length > 4) { w.x = v[4]; w.y = v[5]; w.z = v[6]; w.ry = v[7]; w.vol = 0; } V.O.set(id, w); } } }
  return q;
}
const floor = Math.floor;
export const commande = (l, voix) => { const b = new DataView(new ArrayBuffer(13)), s = (i, v) => b.setInt16(i, max(-32767, min(32767, round(v)))); b.setUint8(0, 2); s(1, l.x * 300); s(3, l.z * 400); s(5, l.y * 400); s(7, ecart(l.yaw) * 10000); s(9, l.pitch * 10000); b.setUint8(11, (l.clic ? 1 : 0) | (l.court ? 2 : 0)); b.setUint8(12, round(min(1, voix || 0) * 255)); return b.buffer; };
export const lisCommande = buf => { if (buf.byteLength != 13) return null; const b = new DataView(buf); if (b.getUint8(0) != 2) return null; const f = b.getUint8(11); return { x: b.getInt16(1) / 300, z: b.getInt16(3) / 400, y: b.getInt16(5) / 400, yaw: b.getInt16(7) / 10000, pitch: b.getInt16(9) / 10000, clic: f & 1, court: f >> 1 & 1, voix: b.getUint8(12) / 255 }; };
