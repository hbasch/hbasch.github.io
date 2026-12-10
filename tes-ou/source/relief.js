// Le terrain : collines, falaises, ravins ; et ce qu'on y pose (échelles, cordes). Même calcul chez tous les joueurs.
const lisse = (a, b, x) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); }, hyp = Math.hypot;
export const PAS = 0.5; // une hauteur tous les 50 cm
export const FOND = 30; // profondeur des gouffres
// Le charbon a été creusé partout : il reste des îlots de roche, séparés par des gouffres que la fumée remplit.
export function relief(p, h, R) {
  const { reperes, allees, centre, etabli } = p, lieux = reperes.filter((o) => o !== centre && o !== etabli), segs = allees.map(([a, b]) => [a.x, a.z, b.x, b.z]);
  const dAllee = (x, z) => Math.min(...segs.map(([ax, az, bx, bz]) => { const dx = bx - ax, dz = bz - az, k = Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz || 1))); return hyp(x - ax - dx * k, z - az - dz * k); }));
  const phi = Array.from({ length: 10 }, () => h() * 6.28);
  // un îlot par lieu, et d'autres entre eux
  const ilots = [{ x: 0, z: 0, r: 13, v: 0, lieu: centre }, ...lieux.map((o, i) => ({ x: o.x, z: o.z, r: o.r * 0.6, v: i < 4 ? h() * 2.5 : 1 + h() * 5, lieu: o }))];
  // moins de gouffres, mais de vrais : un lieu lointain sur deux est sur la même terre que celui qui y mène
  ilots.forEach((q, i) => { q.g = i; }); allees.filter(([a, b]) => a !== centre && b !== centre && b !== etabli).forEach(([a, b], i) => { if (i % 2 === 0) ilots.find((q) => q.lieu === b).g = ilots.find((q) => q.lieu === a).g; });
  for (let k = 0, e = 0; k < 9 && e < 3000; e++) { const a = h() * 6.28, d = 48 + Math.sqrt(h()) * (R - 56), x = Math.cos(a) * d, z = Math.sin(a) * d; if (ilots.every((q) => hyp(q.x - x, q.z - z) > (q.lieu ? 24 + q.r : 25))) { const t = h() * 6.5; if (k < 5) ilots.push({ x, z, r: 1 + h() * 2, v: t, g: 100 + k, seul: true }); else { let m = null; for (const q of ilots) if (q.lieu && q.lieu !== centre && (!m || hyp(q.x - x, q.z - z) < hyp(m.x - x, m.z - z))) m = q; ilots.push({ x, z, r: 2, v: t * 0.6, g: m.g }); }; k++; } }
  const tord = (x, z) => [x + 3.4 * Math.sin(z * 0.09 + phi[4]) + 1.5 * Math.sin(z * 0.23 + x * 0.1 + phi[5]), z + 3.4 * Math.sin(x * 0.085 + phi[6]) + 1.5 * Math.sin(x * 0.21 - z * 0.08 + phi[7])];
  // distance au bord d'îlot le plus proche, et hauteur moyenne alentour
  const voisins = (x, z) => { const c = hyp(x, z), f = lisse(24, 34, c), [X, Z] = tord(x, z); x += (X - x) * f; z += (Z - z) * f; let a = 1e9, b = 1e9, g = -1, v = 0, w = 0; for (const q of ilots) { q.d = hyp(q.x - x, q.z - z) - q.r; if (q.d < a) { a = q.d; g = q.g; } } for (const q of ilots) if (q.g !== g && q.d < b) b = q.d; for (const q of ilots) if (q.d < a + 26) { const k = Math.exp((a - q.d) / 4.5); v += q.v * k; w += k; } return [(b - a) / 2, v / w]; };
  // là où un chemin traverse un gouffre, le passage est étroit
  const passages = []; for (const [a, b] of allees) { if (b === etabli) continue; const l = hyp(b.x - a.x, b.z - a.z); let dans = false, m = null; for (let u = a.r + 2; u < l - b.r - 2; u += 0.5) { const x = a.x + (b.x - a.x) * u / l, z = a.z + (b.z - a.z) * u / l, e = voisins(x, z)[0]; if (e < 2.2) { if (!dans || e < m.e) m = { x, z, e, dir: [(b.x - a.x) / l, (b.z - a.z) / l], a, b }; dans = true; } else if (dans) { passages.push(m); dans = false; } } }
  const large = (x, z) => { let w = 9 + 3 * Math.sin(x * 0.045 + phi[8]) * Math.cos(z * 0.05 + phi[9]) + 1.5 * Math.sin(x * 0.13 - z * 0.11 + phi[4]); for (const q of passages) { const d = hyp(x - q.x, z - q.z); if (d < 22) w += (6 - w) * lisse(22, 9, d); } return w; };
  const colline = (x, z) => 0.6 * Math.sin(x * 0.052 + phi[0]) * Math.cos(z * 0.047 + phi[1]) + 0.35 * Math.sin(x * 0.11 + z * 0.06 + phi[2]) + 0.25 * Math.sin(z * 0.13 - x * 0.05 + phi[3]);
  const bordDe = (x, z) => voisins(x, z)[0] - large(x, z) / 2; // > 0 : sur la roche
  // tables rocheuses à escalader
  const plateaux = [], H4 = [4.2, 3.2, 5.6, 2.2, 4.8, 3.6, 5.2, 2.2, 4.4, 6, 3.4]; for (let k = 0, e = 0; k < H4.length && e < 2500; e++) { const a = h() * 6.28, d = 30 + Math.sqrt(h()) * (R - 42), x = Math.cos(a) * d, z = Math.sin(a) * d, r = 4 + h() * 2.6; if (bordDe(x, z) > r + 1.6 && lieux.every((o) => hyp(o.x - x, o.z - z) > o.r + r + 4.5) && plateaux.every((q) => hyp(q.x - x, q.z - z) > q.r + r + 5) && dAllee(x, z) > r + 2.2 && hyp(etabli.x - x, etabli.z - z) > r + 8) { plateaux.push({ x, z, r, h: H4[k], rampe: null, f: h() * 6 }); k++; } }
  const plats = [{ o: centre, r: 22, v: 0 }, { o: etabli, r: 5, v: 0 }, ...lieux.map((o) => ({ o, r: o.r + 2, v: voisins(o.x, o.z)[1] }))];
  const brut = (x, z) => {
    const [e, v] = voisins(x, z); let y = v + colline(x, z); for (const q of plats) { const d = hyp(x - q.o.x, z - q.o.z); if (d < q.r + 7) y += (q.v - y) * lisse(q.r + 7, q.r, d); } const c = hyp(x, z), bo = lisse(R + 1, R - 5, c); y *= bo;
    const dessus = y, w = large(x, z); for (const q of plateaux) { const dx = x - q.x, dz = z - q.z, d = hyp(dx, dz); if (d > q.r * 1.3 + 1) continue; const a = Math.atan2(dz, dx); y += q.h * lisse(1, -0, (d - q.r * (1 + 0.1 * Math.sin(3 * a + q.f) + 0.05 * Math.sin(7 * a + q.f * 2)) + 0.5)); }
    y -= FOND * lisse(w / 2 + 0.75, w / 2 - 0.75, e) * lisse(R - 1.2, R - 3, c) * lisse(24, 26, c); return [y, dessus];
  };
  const N = Math.ceil(2 * (R + 6) / PAS) + 1, G = new Float32Array(N * N), D = new Float32Array(N * N), O = -(N - 1) * PAS / 2; for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const q = brut(O + i * PAS, O + j * PAS); G[j * N + i] = q[0]; D[j * N + i] = q[1]; }
  const lire = (T) => (x, z) => { const u = Math.max(0, Math.min(N - 1.001, (x - O) / PAS)), v = Math.max(0, Math.min(N - 1.001, (z - O) / PAS)), i = u | 0, j = v | 0, a = u - i, b = v - j, k = j * N + i; return (T[k] * (1 - a) + T[k + 1] * a) * (1 - b) + (T[k + N] * (1 - a) + T[k + N + 1] * a) * b; }, H = lire(G), dessus = lire(D);
  const vide = (x, z) => H(x, z) < dessus(x, z) - 1.4, HC = (x, z) => Math.max(H(x, z), dessus(x, z) - 0.15); // HC : là où marche le Contrôleur, sur la fumée
  const bord = (x, z, r = 2) => { for (let k = 0; k < 8; k++) if (vide(x + Math.cos(k * 0.785) * r, z + Math.sin(k * 0.785) * r)) return true; return vide(x, z); };
  const pente = (x, z, r = 0.8) => { const y = H(x, z); return Math.max(Math.abs(H(x + r, z) - y), Math.abs(H(x - r, z) - y), Math.abs(H(x, z + r) - y), Math.abs(H(x, z - r) - y)) / r; };
  const surTable = (x, z) => plateaux.some((q) => hyp(x - q.x, z - q.z) < q.r * 1.16 + 0.6);
  const ilotDe = (x, z) => { let m = null, dm = 1e9; const [X, Z] = tord(x, z), f = lisse(24, 34, hyp(x, z)); for (const q of ilots) { const d = hyp(q.x - x - (X - x) * f, q.z - z - (Z - z) * f) - q.r; if (d < dm) { dm = d; m = q; } } return m; };
  const zone = (x, z) => surTable(x, z) ? 'falaise' : bord(x, z, 2.2) ? 'vide' : null;
  // passages tout faits sur les chemins : un pont, une échelle, une corde, ou rien
  const rive = (q, s) => { for (let u = 0; u < 12; u += 0.1) { const x = q.x + q.dir[0] * u * s, z = q.z + q.dir[1] * u * s; if (!vide(x, z) && pente(x, z, 0.5) < 0.9) return [x + q.dir[0] * 0.5 * s, 0, z + q.dir[1] * 0.5 * s]; } return null; }, ponts = [], poses = [], cables = [], types = ['pont', 'echelle', 'pont', 'corde', 'rien', 'pont', 'echelle', 'rien', 'corde']; let nt = Math.floor(h() * 9);
  for (const q of passages) { const a = rive(q, -1), b = rive(q, 1); if (!a || !b) continue; a[1] = H(a[0], a[2]); b[1] = H(b[0], b[2]); q.rives = [a, b]; q.type = types[nt++ % types.length]; if (q.type === 'pont') ponts.push({ m: 'pont', l: 1.1, a, b }); if (q.type === 'echelle') poses.push({ m: 'pont', a, b }); if (q.type === 'corde') cables.push({ a: [a[0] - q.dir[0] * 0.8, H(a[0] - q.dir[0] * 0.8, a[2] - q.dir[1] * 0.8) + 2.4, a[2] - q.dir[1] * 0.8], b: [b[0] + q.dir[0] * 0.8, H(b[0] + q.dir[0] * 0.8, b[2] + q.dir[1] * 0.8) + 2.4, b[2] + q.dir[1] * 0.8] }); }
  // grandes cordes entre îlots, hors des chemins
  for (let e = 0, k = 0; k < 15 && e < 9000; e++) { const a = h() * 6.28, d = 32 + Math.sqrt(h()) * (R - 40), x = Math.cos(a) * d, z = Math.sin(a) * d, t = h() * 6.28, l = 13 + h() * 13, X = x + Math.cos(t) * l, Z = z + Math.sin(t) * l; if (hyp(X, Z) > R - 6 || hyp(X, Z) < 28 || pente(x, z) > 0.4 || pente(X, Z) > 0.4 || vide(x, z) || vide(X, Z) || !bord(x, z, 3.5) || !bord(X, Z, 3.5) || ilotDe(x, z).g === ilotDe(X, Z).g) continue; if (cables.some((c) => hyp(c.a[0] - x, c.a[2] - z) < 12 || hyp(c.b[0] - X, c.b[2] - Z) < 10) || passages.some((q) => hyp(q.x - x, q.z - z) < 11) || lieux.some((o) => hyp(o.x - x, o.z - z) < o.r + 2.5 || hyp(o.x - X, o.z - Z) < o.r + 2.5)) continue; const A = [x, H(x, z) + 2.4, z], B = [X, H(X, Z) + 2.4, Z]; if (!libreCorde(H, A, B)) continue; cables.push({ a: A, b: B }); k++; }
  return { N, O, G, D, H, HC, dessus, vide, bord, pente, zone, plateaux, ilots, ilotDe, passages, ponts, poses, cables };
}
// Une corde tendue ne doit pas toucher le sol
export function libreCorde(H, a, b) { const n = Math.ceil(hyp(a[0] - b[0], a[2] - b[2]) / 1); for (let k = 1; k < n; k++) { const t = k / n; if (a[1] + (b[1] - a[1]) * t - H(a[0] + (b[0] - a[0]) * t, a[2] + (b[2] - a[2]) * t) < 1.15) return false; } return true; }
// Où l'échelle se pose, selon ce qu'on a devant soi : pont sur un trou, ou appui contre une falaise
export function poseEchelle(H, j) {
  const dx = -Math.sin(j.cap), dz = -Math.cos(j.cap), y0 = H(j.x, j.z), P = (s) => [j.x + dx * s, H(j.x + dx * s, j.z + dz * s), j.z + dz * s]; if (Math.abs((j.y ?? y0) - y0) > 0.6) return null;
  for (let s = 0.3; s <= 2.2; s += 0.15) { const q = P(s), d = q[1] - y0;
    if (d > 0.9) { const haut = P(s + 1.3), dh = haut[1] - y0; if (dh < 1.2 || dh > 6.6) return null; const pied = P(Math.max(0.05, s - 0.75)); return { m: 'mur', a: pied, b: [q[0] + dx * 0.75, haut[1], q[2] + dz * 0.75], x: "Dresser l'échelle" }; }
    if (d < -0.9) { for (let t = s + 1; t <= s + 8.6; t += 0.15) { const r = P(t); if (Math.abs(r[1] - y0) < 2.4 && Math.abs(P(t + 0.5)[1] - r[1]) < 0.5) return { m: 'pont', a: P(s - 0.75), b: P(t + 0.45), x: "Poser l'échelle en pont" }; } const bas = P(s + 1.3), dh = y0 - bas[1]; if (dh > 1.2 && dh < 6.6) return { m: 'mur', a: [q[0] + dx * 0.75, bas[1], q[2] + dz * 0.75], b: P(s - 0.6), x: "Descendre l'échelle" }; return null; } }
  return null;
}
export const LONG_CORDE = 34;

// Grappin : ce que l'on touche en visant, et où l'on se pose. Le bord d'en face, une table rocheuse, un arbre.
export const LONG_GRAPPIN = 15, HAUTEURS = { arbre: 4.2, algues: 3.5, lampe: 3.6, tente: 3.6, stand: 3, rocher: 2.6, poteau: 2.5, caisses: 0.95, ballot: 0.95, corail: 1.2 };
export function viserGrappin(p, x, y, z, cap, tang) {
  for (const [da, dt] of [[0, 0], [0, 0.07], [0, -0.07], [0.07, 0], [-0.07, 0], [0, 0.15], [0, -0.15], [0.14, 0], [-0.14, 0], [0, 0.26], [0, -0.26], [0.12, -0.2], [-0.12, -0.2]]) {
    const t = tang + dt, c = cap + da, dx = -Math.sin(c) * Math.cos(t), dz = -Math.cos(c) * Math.cos(t), dy = Math.sin(t), n = hyp(dx, dz) || 1, proches = p.obstacles.filter((o) => HAUTEURS[o.type] && hyp(o.x - x, o.z - z) < LONG_GRAPPIN + 2);
    for (let s = 0.6; s <= LONG_GRAPPIN; s += 0.2) {
      const X = x + dx * s, Y = y + dy * s, Z = z + dz * s, o = proches.find((q) => hyp(q.x - X, q.z - Z) < Math.max(0.35, q.r) && Y > q.y0 && Y < q.y0 + HAUTEURS[q.type]), sol = p.H(X, Z); if (!o && Y > sol) continue;
      if (s < 3.2) break; if (o) { for (const k of [1, 1.6]) { const r = o.r + 0.5 * k, lx = o.x - dx / n * r, lz = o.z - dz / n * r; if (!p.vide(lx, lz) && p.pente(lx, lz, 0.5) < 0.9) return { o: [X, Y, Z], b: [lx, p.H(lx, lz), lz] }; } break; }
      for (let k = 0.3; k < 2.6; k += 0.2) { const lx = X + dx / n * k, lz = Z + dz / n * k, ly = p.H(lx, lz); if (ly - Y > 3.2) break; if (!p.vide(lx, lz) && p.pente(lx, lz, 0.45) < 0.8 && ly > Y - 1) return { o: [lx, ly + 0.05, lz], b: [lx + dx / n * 0.4, p.H(lx + dx / n * 0.4, lz + dz / n * 0.4), lz + dz / n * 0.4] }; } break;
    }
  } return null;
}
