// L'état de la partie, tel qu'il voyage : l'hôte envoie ce qui change, l'invité reconstruit la même vue.
import * as P from './plan-1798145037.js';
import { creeSol, creeMur } from './monde-1798145037.js';
const { abs, round, max, min, PI, atan2, sin, cos } = Math, lerp = (a, b, k) => a + (b - a) * k, ecart = a => atan2(sin(a), cos(a));
const ACTES = ['', 'frotte', 'peint', 'redresse', 'eteint', 'rallume'], PUBLIC = { salit: 'frotte', gratte: 'peint', penche: 'redresse', allume: 'eteint', coupe: 'rallume' }, ETATS = ['ok', 'glisse', 'sonne', 'pigeon'];
export const acte = a => PUBLIC[a] || a || '';
// ---------- le film : positions datées, relues avec un léger retard pour que tout glisse sans à-coups
export class Film {
  constructor() { this.L = []; }
  pousse(T, J, O) { const L = this.L; if (L.length && T <= L[L.length - 1].T) { if (T < L[L.length - 1].T - 2) L.length = 0; else return; } L.push({ T, J, O }); while (L.length > 40) L.shift(); }
  vide() { this.L.length = 0; }
  lit(T) { const L = this.L; if (!L.length) return null; let i = L.length - 1; while (i > 0 && L[i].T > T) i--; const a = L[i], b = L[i + 1] || a, k = b === a ? 1 : max(0, min(1, (T - a.T) / (b.T - a.T || 1))); return { a, b, k }; }
}
const mel = (a, b, k) => !a ? b : !b ? a : abs(a[0] - b[0]) + abs(a[2] - b[2]) > 3 ? (k > .5 ? b : a) : [lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k), a[3] + ecart(b[3] - a[3]) * k, a[4] == null ? 0 : lerp(a[4], b[4], k)];
export const imageJ = G => G.J.map(p => p && [p.x, p.y, p.z, p.yaw, p.pitch]), imageO = G => { const m = new Map(); for (const o of G.O.values()) if (o.par == null && (o.vol || o.vy || o.vx || o.vz)) m.set(o.id, [o.x, o.y, o.z, o.ry]); return m; };
// applique le film sur la vue ; saute ma propre place
export function deroule(V, film, T, moi) { const f = film.lit(T); if (!f) return; for (let i = 0; i < 10; i++) { const p = V.J[i], q = mel(f.a.J[i], f.b.J[i], f.k); if (p && q && i !== moi) { p.x = q[0]; p.y = q[1]; p.z = q[2]; p.yaw = q[3]; p.pitch = q[4]; } } for (const [id, o] of V.O) { if (o.par != null) continue; const a = f.a.O.get(id), b = f.b.O.get(id), q = b ? mel(a, b, f.k) : null; if (q) { o.x = q[0]; o.y = q[1]; o.z = q[2]; o.ry = q[3]; o.vol = 1; } else o.vol = 0; } }

// ---------- côté hôte
export function rapide(G, voix) {
  const J = G.J.filter(Boolean), O = [...G.O.values()].filter(o => o.par == null && (o.vol || o.vy || o.vx || o.vz)).slice(0, 60), b = new DataView(new ArrayBuffer(10 + J.length * 14 + O.length * 8)); let i = 0; const u8 = v => { b.setUint8(i, v); i++; }, i16 = v => { b.setInt16(i, max(-32767, min(32767, round(v)))); i += 2; };
  u8(1); b.setUint32(i, round(G.time * 1000)); i += 4; i16(G.t * 50); u8(round(G.pd * 200)); u8(J.length); u8(O.length);
  for (const p of J) { u8(p.id | ETATS.indexOf(p.st) << 4 | (G.time < p.gants ? 64 : 0) | (p.clic ? 128 : 0)); u8(ACTES.indexOf(acte(p.act)) | round((voix[p.id] || 0) * 15) << 4); i16(p.x * 400); i16(p.z * 400); i16(p.y * 400); i16(ecart(p.yaw) * 10000); i16(p.pitch * 10000); u8(p.court ? 1 : 0); u8(0); }
  for (const o of O) { u8(o.id); i16(o.x * 400); i16(o.y * 400); i16(o.z * 400); u8(round((ecart(o.ry) / PI + 1) * 127)); } return b.buffer;
}
const deux = v => round(v * 100) / 100, chiffre = v => '0123456789'[round(v * 9)];
export class Envoi {
  constructor(G) { this.G = G; this.d = new Map(); this.mq = new Map(); this.sel = ''; this.np = 0; this.pos = null; }
  cles(voix) {
    const G = this.G, n = new Map(), met = (k, v) => n.set(k, [JSON.stringify(v), v]); const s = [G.partie, G.ph, G.jour].join(); if (s != this.sel) { this.sel = s; this.np++; this.pos = G.J.map(p => p && [deux(p.x), deux(p.z), deux(p.yaw)]); }
    met('q', [this.np, this.pos]); met('g', [G.ph, G.jour, G.avert, round(G.pc * 1000), G.seuil, G.double, G.courant ? 1 : 0, G.fin, G.sacs[0], G.sacs[1], G.reg.duree, G.bots]); met('c', G.c || null); met('t', G.T.map(t => round(t.a * 100))); met('f', G.F.map(f => f.on ? 1 + round(f.p * 9) : 0)); met('b', [...G.B.values()].map(q => [q.id, deux(q.x), deux(q.z)])); met('k', G.Soc.map(q => q.ok ? 1 : 0)); met('v', voix);
    met('bi', G.bilan ? { ...G.bilan, compte: null } : null); met('jo', G.journal && G.ph == 'fin' ? G.journal : null);
    G.J.forEach((p, i) => p && met('p' + i, [p.nom, p.bot ? 1 : 0, p.tient, p.vote === undefined ? null : p.vote, p.pret ? 1 : 0, p.n]));
    for (const o of G.O.values()) { const r = o.par == null && !o.vol && !o.vx && !o.vz && !o.vy; met('o' + o.id, [o.k, o.par, o.pose ? 1 : 0, o.socle, o.range ? 1 : 0, ...(r ? [deux(o.x), deux(o.y), deux(o.z), deux(o.ry)] : [])]); }
    const vus = new Set(); for (const q of G.S.values()) { vus.add(q.id); let c = this.mq.get(q.id); if (!c || c.seed !== q.seed || c.r !== q.reste || c.i !== q.i || c.ok !== q.ok) { let m = ''; if (q.reste > 0) for (let i = 0; i < q.m.length; i++) if (q.f[i]) m += chiffre(q.m[i]); c = { seed: q.seed, i: q.i, r: q.reste, ok: q.ok, v: q.k == 'sol' ? [0, deux(q.x), deux(q.z), q.typ, q.seed, q.ok, q.vu, m] : [1, q.i, q.ok, q.vu, m] }; c.s = JSON.stringify(c.v); this.mq.set(q.id, c); } n.set('s' + q.id, [c.s, c.v]); } for (const id of this.mq.keys()) if (!vus.has(id)) this.mq.delete(id); return n;
  }
  diff(voix) { const n = this.cles(voix), o = {}; let k = 0; for (const [c, v] of n) if (this.d.get(c)?.[0] !== v[0]) { o[c] = v[1]; k++; } for (const c of this.d.keys()) if (!n.has(c)) { o[c] = 0; k++; } this.d = n; return k ? o : null; }
  tout() { return Object.fromEntries([...this.d].map(([k, v]) => [k, v[1]])); }
}
// ---------- côté invité
export function vueVide() { return { ph: 'attente', t: 0, time: 0, jour: 0, avert: 0, pc: 0, seuil: .7, double: -1, courant: 1, pd: 0, fin: null, J: Array(10).fill(null), O: new Map(), S: new Map(), T: P.TABLEAUX.map(() => ({ a: 0 })), F: P.POUBELLES.map(() => ({ on: 0, p: 0 })), B: new Map(), Soc: P.SOCLES.map(() => ({ ok: 1 })), sacs: [0, 0], bilan: null, journal: null, mouille: [], c: null, reg: { duree: 150 }, bots: 6, pairs: [] }; }
export function lisRapide(V, buf) {
  const b = new DataView(buf); let i = 0; const u8 = () => b.getUint8(i++), i16 = () => { const v = b.getInt16(i); i += 2; return v; }; if (u8() != 1) return null; const T = b.getUint32(i) / 1000; i += 4; const t = i16() / 50, pd = u8() / 200, nj = u8(), no = u8(), J = Array(10).fill(null), O = new Map(), F = []; for (let k = 0; k < nj; k++) { const a = u8(), c = u8(), x = i16() / 400, z = i16() / 400, y = i16() / 400, yaw = i16() / 10000, pitch = i16() / 10000, r = u8(); u8(); const id = a & 15; J[id] = [x, y, z, yaw, pitch]; F.push([id, ETATS[a >> 4 & 3], a >> 6 & 1, a >> 7 & 1, ACTES[c & 15] || '', (c >> 4) / 15, r]); }
  for (let k = 0; k < no; k++) { const id = u8(), x = i16() / 400, y = i16() / 400, z = i16() / 400; O.set(id, [x, y, z, (u8() / 127 - 1) * PI]); } return { T, t, pd, J, O, F };
}
export function applique(V, o) {
  let q = null; for (const k in o) { const v = o[k], c = k[0], id = +k.slice(1);
    if (k == 'g') { [V.ph, V.jour, V.avert, V.pc, V.seuil, V.double, V.courant, V.fin] = v; V.pc /= 1000; V.sacs = [v[8], v[9]]; V.reg.duree = v[10]; V.bots = v[11]; } else if (k == 'c') V.c = v; else if (k == 't') v.forEach((a, i) => V.T[i].a = a / 100); else if (k == 'f') v.forEach((a, i) => { V.F[i].on = a ? 1 : 0; V.F[i].p = a ? (a - 1) / 9 : 0; }); else if (k == 'b') { V.B.clear(); for (const [i, x, z] of v) V.B.set(i, { id: i, x, z }); } else if (k == 'k') v.forEach((a, i) => V.Soc[i].ok = a); else if (k == 'v') V.pairs = v; else if (k == 'bi') V.bilan = v || null; else if (k == 'jo') V.journal = v || null; else if (k == 'q') q = v;
    else if (c == 'p') { if (!v) V.J[id] = null; else { const p = V.J[id] ||= { id, x: 0, y: 0, z: 9.6, yaw: 0, pitch: 0, st: 'ok', act: '', gants: -99, clic: 0, voix: 0, sab: 0, cd: {} };[p.nom, p.bot, p.tient, p.vote, p.pret, p.n] = v; if (p.vote === null) p.vote = undefined; } }
    else if (c == 'o') { if (!v) V.O.delete(id); else { const w = V.O.get(id) || { id, x: 0, y: 0, z: 0, ry: 0, vol: 0 };[w.k, w.par, w.pose, w.socle, w.range] = v; if (v.length > 5) { w.x = v[5]; w.y = v[6]; w.z = v[7]; w.ry = v[8]; w.vol = 0; } V.O.set(id, w); } }
    else if (c == 's') { if (!v) { V.S.delete(id); continue; } let s = V.S.get(id); const sol = v[0] == 0, neuf = !s || (sol ? s.k != 'sol' || s.seed != v[4] : s.k != 'mur' || s.i != v[1]); if (neuf) { s = sol ? creeSol(id, v[1], v[2], v[3], v[4], 1) : creeMur(id, v[1], 1); V.S.set(id, s); } const m = v[v.length - 1], moi = V.local - (s.touche ?? -9) < .8; s.ok = v[sol ? 5 : 2]; s.vu = v[sol ? 6 : 3]; let j = 0, r = 0; for (let i = 0; i < s.m.length; i++) if (s.f[i]) { let x = m ? +m[j++] / 9 : 0; if (moi && !s.ok) x = min(x + .12, s.m[i]); s.m[i] = x; r += x; } s.reste = s.ok && !m ? 0 : r; } }
  return q;
}
export const commande = (l, voix) => { const b = new DataView(new ArrayBuffer(13)), s = (i, v) => b.setInt16(i, max(-32767, min(32767, round(v)))); b.setUint8(0, 2); s(1, l.x * 400); s(3, l.z * 400); s(5, l.y * 400); s(7, ecart(l.yaw) * 10000); s(9, l.pitch * 10000); b.setUint8(11, (l.clic ? 1 : 0) | (l.court ? 2 : 0)); b.setUint8(12, round(min(1, voix || 0) * 255)); return b.buffer; };
export const lisCommande = buf => { if (buf.byteLength != 13) return null; const b = new DataView(buf); if (b.getUint8(0) != 2) return null; const f = b.getUint8(11); return { x: b.getInt16(1) / 400, z: b.getInt16(3) / 400, y: b.getInt16(5) / 400, yaw: b.getInt16(7) / 10000, pitch: b.getInt16(9) / 10000, clic: f & 1, court: f >> 1 & 1, voix: b.getUint8(12) / 255 }; };
