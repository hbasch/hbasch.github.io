// Le terrain : collines, falaises, ravins ; et ce qu'on y pose (échelles, cordes). Même calcul chez tous les joueurs.
const lisse = (a, b, x) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); }, hyp = Math.hypot;
export const PAS = 0.5; // une hauteur tous les 50 cm
export function relief(p, h, R) {
  const { reperes, allees, centre, etabli } = p, lieux = reperes.filter((o) => o !== centre && o !== etabli), loinC = (x, z, m) => hyp(x, z) > m, segs = allees.map(([a, b]) => [a.x, a.z, b.x, b.z]);
  const dAllee = (x, z) => Math.min(...segs.map(([ax, az, bx, bz]) => { const dx = bx - ax, dz = bz - az, k = Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz || 1))); return hyp(x - ax - dx * k, z - az - dz * k); }));
  const phi = [h() * 6, h() * 6, h() * 6, h() * 6], plateaux = [], ravins = [];
  // deux ou trois lieux lointains perchés, une rampe côté chemin
  for (const [a, b] of allees.slice(4, 7)) plateaux.push({ x: b.x, z: b.z, r: b.r + 7.5, h: 3.6 + h() * 0.8, rampe: Math.atan2(a.z - b.z, a.x - b.x), f: h() * 6, lieu: b });
  // tables rocheuses sans rampe : échelle, corde, ou copains
  const H4 = [3.4, 2.0, 4.2, 3.2, 2.0, 3.8]; for (let k = 0, e = 0; k < H4.length && e < 1500; e++) { const a = h() * 6.28, d = 30 + Math.sqrt(h()) * (R - 46), x = Math.cos(a) * d, z = Math.sin(a) * d, r = 5.5 + h() * 3.5; if (lieux.every((o) => hyp(o.x - x, o.z - z) > o.r + r + 9) && plateaux.every((q) => hyp(q.x - x, q.z - z) > q.r + r + 14) && dAllee(x, z) > r + 3.5 && hyp(etabli.x - x, etabli.z - z) > r + 10) { plateaux.push({ x, z, r, h: H4[k], rampe: null, f: h() * 6 }); k++; } }
  // ravins : trois coupent un chemin, trois sont dans la nature
  const ravin = (x, z, ang, l, w) => { const q = { x, z, ang, l, w, p: 4.6, f: h() * 6, c: Math.cos(ang), s: Math.sin(ang) }; for (let u = -l / 2; u <= l / 2; u += 3) { const X = x + q.c * u, Z = z + q.s * u; if (!loinC(X, Z, 27) || hyp(X, Z) > R - 7 || lieux.some((o) => hyp(o.x - X, o.z - Z) < o.r + 6.5) || plateaux.some((o) => hyp(o.x - X, o.z - Z) < o.r + (o.rampe === null ? 5 : 16)) || ravins.some((o) => { const du = (X - o.x) * o.c + (Z - o.z) * o.s, dv = -(X - o.x) * o.s + (Z - o.z) * o.c; return Math.abs(du) < o.l / 2 + 6 && Math.abs(dv) < 12; })) return false; } ravins.push(q); return true; };
  const melange = allees.slice(0, 9).map((a) => [h(), a]).sort((a, b) => a[0] - b[0]).map((a) => a[1]); for (const [a, b] of melange) { if (ravins.length >= 3) break; for (let e = 0; e < 14; e++) { const k = 0.42 + h() * 0.2, dir = Math.atan2(b.z - a.z, b.x - a.x); if (ravin(a.x + (b.x - a.x) * k, a.z + (b.z - a.z) * k, dir + 1.57 + (h() - 0.5) * 0.5, 30 + h() * 10, 4 + h() * 0.8)) { ravins.at(-1).chemin = [a, b]; break; } } }
  for (let e = 0; ravins.length < 6 && e < 500; e++) { const a = h() * 6.28, d = 40 + h() * (R - 60); ravin(Math.cos(a) * d, Math.sin(a) * d, h() * 3.14, 28 + h() * 16, 4 + h() * 1.2); }
  const colline = (x, z) => 0.75 * Math.sin(x * 0.052 + phi[0]) * Math.cos(z * 0.047 + phi[1]) + 0.45 * Math.sin(x * 0.11 + z * 0.06 + phi[2]) + 0.3 * Math.sin(z * 0.13 - x * 0.05 + phi[3]);
  const plats = [{ o: centre, r: 24, v: 0 }, { o: etabli, r: 5, v: 0 }, ...lieux.map((o) => ({ o, r: o.r + 2.5, v: colline(o.x, o.z) }))];
  const brut = (x, z) => {
    let y = colline(x, z); for (const q of plats) { const d = hyp(x - q.o.x, z - q.o.z); if (d < q.r + 8) y += (q.v - y) * lisse(q.r + 8, q.r, d); } y *= lisse(R + 2, R - 7, hyp(x, z));
    for (const q of plateaux) { const dx = x - q.x, dz = z - q.z, d = hyp(dx, dz); if (d > q.r * 1.25 + q.h * 3.2 + 4) continue; const a = Math.atan2(dz, dx), bord = q.r * (1 + 0.1 * Math.sin(3 * a + q.f) + 0.05 * Math.sin(7 * a + q.f * 2)); let t = lisse(bord + 0.5, bord - 0.5, d); if (q.rampe !== null) { const c = Math.cos(q.rampe), s = Math.sin(q.rampe), u = dx * c + dz * s, v = Math.abs(-dx * s + dz * c), L = q.h * 2.9; if (u > 0) t = Math.max(t, Math.max(0, Math.min(1, 1 - (u - q.r * 0.92) / L)) * lisse(3.6, 2.7, v)); } y += q.h * t; }
    for (const q of ravins) { const dx = x - q.x, dz = z - q.z, u = dx * q.c + dz * q.s, v = -dx * q.s + dz * q.c + 0.9 * Math.sin(u * 0.3 + q.f); if (Math.abs(u) > q.l / 2 || Math.abs(v) > q.w) continue; y -= q.p * lisse(q.w / 2 + 0.5, q.w / 2 - 0.5, Math.abs(v)) * Math.min(1, (q.l / 2 - Math.abs(u)) / 8.5); }
    return y;
  };
  const N = Math.ceil(2 * (R + 6) / PAS) + 1, G = new Float32Array(N * N), O = -(N - 1) * PAS / 2; for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) G[j * N + i] = brut(O + i * PAS, O + j * PAS);
  const H = (x, z) => { const u = Math.max(0, Math.min(N - 1.001, (x - O) / PAS)), v = Math.max(0, Math.min(N - 1.001, (z - O) / PAS)), i = u | 0, j = v | 0, a = u - i, b = v - j, k = j * N + i; return (G[k] * (1 - a) + G[k + 1] * a) * (1 - b) + (G[k + N] * (1 - a) + G[k + N + 1] * a) * b; };
  const pente = (x, z, r = 0.8) => { const y = H(x, z); return Math.max(Math.abs(H(x + r, z) - y), Math.abs(H(x - r, z) - y), Math.abs(H(x, z + r) - y), Math.abs(H(x, z - r) - y)) / r; };
  const zone = (x, z) => plateaux.some((q) => q.rampe === null && hyp(x - q.x, z - q.z) < q.r * 1.16 + 0.6) ? 'falaise' : ravins.some((q) => { const dx = x - q.x, dz = z - q.z; return Math.abs(dx * q.c + dz * q.s) < q.l / 2 && Math.abs(-dx * q.s + dz * q.c) < q.w / 2 + 1.6; }) ? 'ravin' : null;
  // câbles d'origine : on redescend des hauteurs d'une traite
  const cables = [], tendre = (x, z, X, Z) => { const a = [x, H(x, z) + 2.5, z], b = [X, H(X, Z) + 2.3, Z]; return libreCorde(H, a, b) ? { a, b } : null; };
  for (const q of plateaux) { if (cables.length >= 6) break; if (q.rampe === null && q.h < 3) continue; const versC = Math.atan2(-q.z, -q.x); let fait = null; for (const da of [0, 0.35, -0.35, 0.7, -0.7, 1.1, -1.1]) { const a = versC + da, c = Math.cos(a), s = Math.sin(a), x = q.x + c * (q.r * 0.84 - 1), z = q.z + s * (q.r * 0.84 - 1); if (q.rampe !== null && Math.cos(a - q.rampe) > 0.9) continue; for (const L of q.rampe !== null ? [58, 48, 38] : [40, 32, 26]) { const X = x + c * L, Z = z + s * L; if (hyp(X, Z) > R - 8 || !loinC(X, Z, 25) || zone(X, Z) || pente(X, Z) > 0.4 || lieux.some((o) => hyp(o.x - X, o.z - Z) < o.r + 3)) continue; if ((fait = tendre(x, z, X, Z))) break; } if (fait) break; } if (fait) cables.push(fait); }
  return { N, O, G, H, pente, zone, plateaux, ravins, cables };
}
// Une corde tendue ne doit pas toucher le sol
export function libreCorde(H, a, b) { const n = Math.ceil(hyp(a[0] - b[0], a[2] - b[2]) / 1); for (let k = 1; k < n; k++) { const t = k / n; if (a[1] + (b[1] - a[1]) * t - H(a[0] + (b[0] - a[0]) * t, a[2] + (b[2] - a[2]) * t) < 1.15) return false; } return true; }
// Où l'échelle se pose, selon ce qu'on a devant soi : pont sur un trou, ou appui contre une falaise
export function poseEchelle(H, j) {
  const dx = -Math.sin(j.cap), dz = -Math.cos(j.cap), y0 = H(j.x, j.z), P = (s) => [j.x + dx * s, H(j.x + dx * s, j.z + dz * s), j.z + dz * s]; if (Math.abs((j.y ?? y0) - y0) > 0.6) return null;
  for (let s = 0.3; s <= 2.2; s += 0.15) { const q = P(s), d = q[1] - y0;
    if (d > 0.9) { const haut = P(s + 1.3), dh = haut[1] - y0; if (dh < 1.2 || dh > 5.4) return null; const pied = P(Math.max(0.05, s - 0.75)); return { m: 'mur', a: pied, b: [q[0] + dx * 0.75, haut[1], q[2] + dz * 0.75], x: "Dresser l'échelle" }; }
    if (d < -0.9) { for (let t = s + 1; t <= s + 6.4; t += 0.15) { const r = P(t); if (Math.abs(r[1] - y0) < 1.1 && Math.abs(P(t + 0.5)[1] - r[1]) < 0.5) return { m: 'pont', a: P(s - 0.75), b: P(t + 0.45), x: "Poser l'échelle en pont" }; } const bas = P(s + 1.3), dh = y0 - bas[1]; if (dh > 1.2 && dh < 5.4) return { m: 'mur', a: [q[0] + dx * 0.75, bas[1], q[2] + dz * 0.75], b: P(s - 0.6), x: "Descendre l'échelle" }; return null; } }
  return null;
}
export const LONG_CORDE = 34;
