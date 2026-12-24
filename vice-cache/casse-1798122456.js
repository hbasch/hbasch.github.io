// Décor qui se brise : chaque modèle est découpé une fois en vrais morceaux, puis ils volent. Rien que de l'image, la physique est dans sim.js.
import * as T from 'three';
import * as A from './art.js';
import { DEST, CASSE, groundY, roadX, GATES, ROADW } from './sim.js';
const PARTS = {}, MAXP = 24, NF = 130;
const meshes = k => { const l = []; A.LIB[k]?.traverse(o => o.isMesh && l.push(o)); return l; };
export function decoupe(k) {
  if (PARTS[k]) return PARTS[k]; const out = PARTS[k] = [], src = meshes(k), all = [];
  for (const m of src) {
    const g = m.geometry, P = g.attributes.position, n = P.count, id = new Map(), par = [], rep = new Int32Array(n), f = a => { while (par[a] != a) a = par[a] = par[par[a]]; return a; };
    for (let i = 0; i < n; i++) { const h = `${Math.round(P.getX(i) * 400)},${Math.round(P.getY(i) * 400)},${Math.round(P.getZ(i) * 400)}`; let r = id.get(h); if (r == null) { r = par.length; par.push(r); id.set(h, r); } rep[i] = r; }
    const I = g.index ? g.index.array : Uint32Array.from({ length: n }, (_, i) => i); for (let i = 0; i < I.length; i += 3) { const a = f(rep[I[i]]), b = f(rep[I[i + 1]]), c = f(rep[I[i + 2]]); par[b] = a; par[f(c)] = f(a); }
    const C = new Map(); for (let i = 0; i < I.length; i += 3) { const r = f(rep[I[i]]); let c = C.get(r); if (!c) C.set(r, c = { m, t: [], s: [0, 0, 0] }); c.t.push(I[i], I[i + 1], I[i + 2]); for (let j = 0; j < 3; j++) { const v = I[i + j]; c.s[0] += P.getX(v); c.s[1] += P.getY(v); c.s[2] += P.getZ(v); } }
    for (const c of C.values()) { c.c = c.s.map(v => v / c.t.length); all.push(c); }
  }
  const tot = all.reduce((a, c) => a + c.t.length, 0);
  for (const m of src) { const L = all.filter(c => c.m == m); if (!L.length) continue; const nb = Math.max(1, Math.min(L.length, Math.round(MAXP * L.reduce((a, c) => a + c.t.length, 0) / tot))), D = (a, b) => (a[0] - b[0]) ** 2 + (a[1] - b[1]) ** 2 + (a[2] - b[2]) ** 2, S = [L[0]], dm = L.map(c => D(c.c, L[0].c));
    while (S.length < nb) { let b = 0; dm.forEach((v, i) => { if (v > dm[b]) b = i; }); S.push(L[b]); L.forEach((c, i) => { dm[i] = Math.min(dm[i], D(c.c, L[b].c)); }); }
    const G = S.map(() => []); L.forEach(c => { let b = 0, bd = 1e9; S.forEach((s, i) => { const d = D(c.c, s.c); if (d < bd) { bd = d; b = i; } }); G[b].push(...c.t); });
    for (const t of G) { if (!t.length) continue; const g = new T.BufferGeometry(); for (const [n, a] of Object.entries(m.geometry.attributes)) { const q = a.itemSize, z = new Float32Array(t.length * q); for (let i = 0; i < t.length; i++) for (let j = 0; j < q; j++) z[i * q + j] = a.getComponent(t[i], j); g.setAttribute(n, new T.BufferAttribute(z, q)); }
      g.computeBoundingBox(); const c = g.boundingBox.getCenter(new T.Vector3()), s = g.boundingBox.getSize(new T.Vector3()); g.translate(-c.x, -c.y, -c.z); g.computeBoundingSphere(); out.push({ g, m: m.material, c, r: Math.max(.04, Math.min(s.x, s.y, s.z) / 2), R: Math.max(s.x, s.y, s.z) }); } }
  return out;
}
export class Casse {
  constructor(sc) { this.sc = sc; this.F = []; this.im = {}; this.M = new T.Matrix4(); this.q = new T.Quaternion(); this.up = new T.Vector3(0, 1, 0); this.one = new T.Vector3(1, 1, 1); this.v = new T.Vector3(); this.T = [];
    DEST.forEach(([k, s, x, a, m], i) => { const X = roadX(s) + x; (this.im[m] ??= { L: [] }).L.push({ i, s, m: new T.Matrix4().compose(new T.Vector3(X, groundY(X, -s) - (k == 'etal' ? .06 : .02), -s), new T.Quaternion().setFromAxisAngle(this.up, a), this.one) }); });
    for (const [m, o] of Object.entries(this.im)) { const n = Math.min(o.L.length, 40); o.n = n; o.M = meshes(m).map(x => { const im = new T.InstancedMesh(x.geometry, x.material, n); im.castShadow = im.receiveShadow = true; im.frustumCulled = false; sc.add(im); return im; }); }
    this.port = GATES.map(([t, s]) => { const o = A.make('portique'); o.position.set(roadX(s), groundY(roadX(s), -s) - .04, -s); o.rotation.y = -Math.atan2(roadX(s + 1) - roadX(s - 1), 2); o.scale.set((ROADW + .6) / 4.55, 1.83, 1.5); sc.add(o); return o; });
    this.prep = ['mur', 'cageots', 'melons', 'vitre', 'barriere', 'cabane', 'etal1', 'etal2', 'etal3', 'lampadaire', 'portique', 'paille']; }
  // découpage réparti sur plusieurs images, pour ne pas bloquer au premier choc
  prepare() { const k = this.prep.pop(); if (k) decoupe(k); return !!k; }
  vue(cas, z) { for (const o of Object.values(this.im)) { let n = 0; for (const e of o.L) { const d = z + e.s; if (d < -14 || d > 230 || n >= o.n || cas?.has(e.i)) continue; const w = o.w ??= []; if (w[n] !== e) { w[n] = e; o.M.forEach(m => { m.setMatrixAt(n, e.m); m.instanceMatrix.needsUpdate = true; }); } n++; } o.M.forEach(m => { m.count = n; m.visible = n > 0; }); } this.port.forEach((p, i) => { p.visible = !cas?.has(2000 + i); }); }
  // p : position, r : angle ou quaternion, v : vitesse de ce qui percute, f : fraction de la vitesse transmise
  eclate(k, p, r, v, f = .75, ech = 1) { const L = decoupe(k), q = Array.isArray(r) ? new T.Quaternion(...r) : new T.Quaternion().setFromAxisAngle(this.up, r || 0), sp = Math.hypot(v[0], v[2]), S = k == 'portique' ? [(ROADW + .6) / 4.55, 1.83, 1.5] : [ech, ech, ech];
    for (const o of L) { let e = this.F.length < NF ? null : this.F.shift(); if (!e) { e = { o: new T.Mesh(o.g, o.m), v: new T.Vector3(), w: new T.Vector3() }; e.o.castShadow = false; e.o.receiveShadow = true; this.sc.add(e.o); }
      e.o.geometry = o.g; e.o.material = o.m; e.o.scale.set(...S); e.s = e.o.scale.x; e.S = S; const c = this.v.copy(o.c); c.x *= S[0]; c.y *= S[1]; c.z *= S[2]; const lx = c.x, ly = c.y; c.applyQuaternion(q); e.o.position.set(p[0] + c.x, p[1] + c.y, p[2] + c.z); e.o.quaternion.copy(q); e.r = o.r * S[1]; const k2 = f * (.55 + Math.random() * .75), R = () => Math.random() - .5;
      e.v.set(v[0] * k2 + c.x * 2.2 + R() * 4, 2 + Math.random() * 4.5 + ly * .9 + sp * .09, v[2] * k2 + R() * 4 + c.z * 1.2); e.w.set(R(), R(), R()).multiplyScalar(5 + 14 / (.5 + o.R)); e.l = 2.4 + Math.random() * 1.3; e.o.visible = true; this.F.push(e); } }
  pas(dt) { for (let i = this.F.length; i--;) { const e = this.F[i], o = e.o; e.l -= dt; if (e.l <= 0) { this.sc.remove(o); this.F.splice(i, 1); continue; } e.v.y -= 13 * dt; o.position.addScaledVector(e.v, dt); const w = e.w.length(); if (w > .05) { this.q.setFromAxisAngle(this.v.copy(e.w).divideScalar(w), w * dt); o.quaternion.premultiply(this.q); } const y = groundY(o.position.x, o.position.z) + e.r; if (o.position.y < y) { o.position.y = y; if (e.v.y < 0) e.v.y *= -.38; if (Math.abs(e.v.y) < .8) e.v.y = 0; const f = Math.exp(-dt * 9); e.v.x *= .82 * f + .0; e.v.z *= .82 * f; e.w.multiplyScalar(.8); } const k = Math.min(1, e.l / .4); o.scale.set(e.S[0] * k, e.S[1] * k, e.S[2] * k); }
    for (const t of this.T) if (t.l > 0) { t.l -= dt; t.o.position.y += dt * 2.6; t.o.position.z += t.vz * dt; t.o.material.opacity = Math.min(1, t.l * 2.5); if (t.l <= 0) t.o.visible = false; } }
  gain(n, p, vz) { let t = this.T.find(t => t.l <= 0); if (!t) { if (this.T.length > 7) return; const o = new T.Sprite(new T.SpriteMaterial({ transparent: true, depthTest: false, depthWrite: false, fog: false })); o.renderOrder = 10; this.sc.add(o); this.T.push(t = { o }); } const X = this.tx ??= {}; t.o.material.map = X[n] ??= (() => { const c = document.createElement('canvas'); c.width = 192; c.height = 72; const g = c.getContext('2d'); g.font = '700 54px Barlow,Arial'; g.textAlign = 'center'; g.lineJoin = 'round'; g.lineWidth = 12; g.strokeStyle = '#4a3530'; g.strokeText('+' + n + ' €', 96, 54); g.fillStyle = '#ffc93c'; g.fillText('+' + n + ' €', 96, 54); const x = new T.CanvasTexture(c); x.colorSpace = T.SRGBColorSpace; return x; })(); t.o.material.needsUpdate = true; t.o.scale.set(2.1, .79, 1); t.o.position.set(...p); t.o.visible = true; t.l = 1.1; t.vz = vz; }
  vide() { this.F.forEach(e => this.sc.remove(e.o)); this.F.length = 0; }
}
