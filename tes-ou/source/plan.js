export const RAYON = 44;
export function hasard(graine) { let a = graine >>> 0; return () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
// `son` : seuls quatre repères font du bruit, et seulement de près (portée en mètres).
export const REPERES = {
  manege: { nom: 'Manège', le: 'du manège', r: 5.2, y: 3, son: { gain: 0.5, portee: 24, boucle: true } },
  roue: { nom: 'Grande roue', le: 'de la grande roue', r: 2.9, y: 6 },
  etang: { nom: 'Étang', le: "de l'étang", r: 5.5, mou: true, y: 0.3, son: { gain: 0.4, portee: 18, toutes: [11, 20] } },
  clocher: { nom: 'Clocher', le: 'du clocher', r: 2.5, haut: true, y: 9, son: { gain: 0.7, portee: 60, toutes: [35, 55] } },
  groupe: { nom: 'Groupe électrogène', le: 'du groupe électrogène', r: 1.5, y: 0.8 },
  chien: { nom: 'Niche', le: 'de la niche du chien', r: 1.5, y: 0.6 },
  radio: { nom: 'Caravane', le: 'de la caravane', r: 2.7, haut: true, y: 1.5 },
  carillon: { nom: 'Arbre rose', le: "de l'arbre rose", r: 0.9, y: 3 },
  fontaine: { nom: 'Fontaine', le: 'de la fontaine', r: 2.6, y: 1, son: { gain: 0.3, portee: 13, boucle: true } },
};
// Le plan dépend seulement de la graine : tous les joueurs ont le même lieu.
export function plan(graine) {
  const h = hasard(graine), cles = Object.keys(REPERES);
  for (let i = cles.length - 1; i > 0; i--) { const j = Math.floor(h() * (i + 1)); [cles[i], cles[j]] = [cles[j], cles[i]]; }
  const tour = h() * 6.28;
  const reperes = cles.map((cle, i) => {
    const a = tour + (i - 1) / 8 * Math.PI * 2 + (h() - 0.5) * 0.35, r = i === 0 ? h() * 3 : 24 + h() * 9, x = Math.cos(a) * r, z = Math.sin(a) * r;
    return { cle, x, z, rot: i ? Math.atan2(-x, -z) + (h() - 0.5) * 0.5 : h() * 6.28, ...REPERES[cle] }; // façades tournées vers le centre
  });
  const centre = reperes[0], decors = [], tout = [...reperes], etang = reperes.find((o) => o.cle === 'etang');
  const libre = (x, z, r, m = 1.6) => Math.hypot(x, z) < RAYON - r - 1 && tout.every((o) => Math.hypot(o.x - x, o.z - z) > o.r + r + m);
  const poser = (type, x, z, r, haut, rot) => { const o = { type, x, z, r, haut, rot, teinte: h() }; decors.push(o); tout.push(o); return o; };
  // réverbères le long des allées
  for (const o of reperes.slice(1)) { const dx = o.x - centre.x, dz = o.z - centre.z, l = Math.hypot(dx, dz); for (const [k, s] of [[0.42, 1], [0.72, -1]]) { const x = centre.x + dx * k - dz / l * 2.1 * s, z = centre.z + dz * k + dx / l * 2.1 * s; if (libre(x, z, 0.3, 0.6)) poser('lampe', x, z, 0.25, false, h() * 6.28); } }
  for (const [type, n, r, haut] of [['tente', 9, 2.75, true], ['stand', 8, 1.9, true], ['arbre', 26, 0.5, false], ['caisses', 8, 0.95, false], ['ballot', 7, 1, false], ['banc', 8, 0.8, false], ['fleurs', 26, 0.01, false]])
    for (let k = 0, e = 0; k < n && e < 500; e++) { const a = h() * 6.28, d = Math.sqrt(h()) * RAYON, x = Math.cos(a) * d, z = Math.sin(a) * d; const vers = surAllee({ reperes, centre }, x, z, 1.4 + r) && type !== 'fleurs'; if (!vers && libre(x, z, Math.max(r, 0.4))) { poser(type, x, z, r, haut, ['tente', 'stand', 'banc'].includes(type) ? Math.atan2(centre.x - x, centre.z - z) + (h() - 0.5) : h() * 6.28); k++; } }
  return { graine, reperes, decors, obstacles: tout.filter((o) => !o.mou && o.r > 0.05), etang, centre };
}
export function departs(p, n) {
  const h = hasard(p.graine ^ 0x9e37), pts = [];
  const ok = (x, z) => p.obstacles.every((o) => Math.hypot(o.x - x, o.z - z) > o.r + 1) && Math.hypot(p.etang.x - x, p.etang.z - z) > 7;
  for (let i = 0; i < n; i++) {
    let m = null, dm = -1;
    for (let e = 0; e < 300; e++) { const a = h() * 6.28, d = 12 + h() * (RAYON - 15), x = Math.cos(a) * d, z = Math.sin(a) * d; if (!ok(x, z)) continue; const q = pts.length ? Math.min(...pts.map((o) => Math.hypot(o[0] - x, o[1] - z))) : d; if (q > dm) { dm = q; m = [x, z]; } if (!pts.length) break; }
    pts.push(m || [i * 3, 0]);
  }
  return pts;
}
export function surAllee(p, x, z, l2 = 1.5) {
  for (const o of p.reperes) { const dx = o.x - p.centre.x, dz = o.z - p.centre.z, l = dx * dx + dz * dz; if (!l) continue; const k = Math.max(0, Math.min(1, ((x - p.centre.x) * dx + (z - p.centre.z) * dz) / l)); if (Math.hypot(x - p.centre.x - dx * k, z - p.centre.z - dz * k) < l2) return true; }
  return false;
}
export function lieu(p, x, z) {
  let m = null, dm = 9; for (const o of p.reperes) { const d = Math.hypot(o.x - x, o.z - z) - o.r; if (d < dm) { dm = d; m = o; } }
  return m;
}
