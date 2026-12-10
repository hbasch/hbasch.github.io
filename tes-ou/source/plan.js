import { relief } from './relief.js';
export const RAYON = 115;
export function hasard(graine) { let a = graine >>> 0; return () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
const MACHINE = { nom: 'La Souffleuse', le: 'de la Souffleuse', r: 3.5, y: 2 }, ETABLI = { nom: 'Établi', le: "de l'établi", r: 1.5, y: 1 };
// `son` : seuls quelques repères font du bruit, et seulement de près (portée en mètres).
export const MONDES = {
  foire: { nom: 'La fête foraine', reperes: {
    machine: MACHINE,
    manege: { nom: 'Manège', le: 'du manège', r: 5.2, y: 3, son: { gain: 0.5, portee: 26, boucle: true } }, roue: { nom: 'Grande roue', le: 'de la grande roue', r: 2.9, y: 6 },
    etang: { nom: 'Étang', le: "de l'étang", r: 5.5, mou: true, y: 0.3, son: { gain: 0.4, portee: 18, toutes: [11, 20] } }, clocher: { nom: 'Clocher', le: 'du clocher', r: 2.5, haut: true, y: 9, son: { gain: 0.7, portee: 75, toutes: [35, 55] } },
    groupe: { nom: 'Groupe électrogène', le: 'du groupe électrogène', r: 1.5, y: 0.8 }, chien: { nom: 'Niche', le: 'de la niche du chien', r: 1.5, y: 0.6 }, radio: { nom: 'Caravane', le: 'de la caravane', r: 2.7, haut: true, y: 1.5 },
    carillon: { nom: 'Arbre rose', le: "de l'arbre rose", r: 0.9, y: 3 }, fontaine: { nom: 'Fontaine', le: 'de la fontaine', r: 2.6, y: 1, son: { gain: 0.3, portee: 14, boucle: true } } },
    decors: [['tente', 26, 2.75, true], ['stand', 24, 1.9, true], ['caisses', 28, 0.95, false], ['ballot', 26, 1, false], ['banc', 26, 0.8, false], ['arbre', 250, 0.5, false], ['fleurs', 120, 0.01, false]], lampe: 'lampe', bord: 'cloture', allee: 'une allée', herbe: "l'herbe" },
  abysse: { nom: 'La fête engloutie', reperes: {
    machine: MACHINE,
    epave: { nom: 'Épave', le: "de l'épave", r: 3.6, haut: true, y: 2 }, baleine: { nom: 'Baleine', le: 'du squelette de baleine', r: 2.2, y: 2, son: { gain: 0.55, portee: 70, toutes: [40, 65] } }, cloche_plongee: { nom: 'Cloche à plongeur', le: 'de la cloche à plongeur', r: 2.3, haut: true, y: 2 },
    poulpe: { nom: 'Pieuvre', le: 'de la pieuvre', r: 3.5, haut: true, y: 2 }, cabine: { nom: 'Cabine', le: 'de la cabine téléphonique', r: 0.9, y: 1.5, son: { gain: 0.45, portee: 30, toutes: [18, 32] } }, source: { nom: 'Cheminées', le: 'des cheminées chaudes', r: 2.4, y: 2, son: { gain: 0.35, portee: 18, boucle: true } },
    coquille: { nom: 'Coquillage', le: 'du grand coquillage', r: 3.1, y: 1 }, phare: { nom: 'Phare', le: 'du phare englouti', r: 2.5, haut: true, y: 8 }, tramway: { nom: 'Tramway', le: 'du tramway', r: 2.4, haut: true, y: 2 } },
    decors: [['rocher', 60, 1.4, true], ['amphores', 32, 1.1, false], ['ancre', 18, 0.7, false], ['corail', 130, 0.8, false], ['algues', 180, 0.5, false], ['etoiles', 110, 0.01, false]], lampe: 'meduse', bord: 'falaise', allee: 'un chemin de sable', herbe: 'les algues' },
};
// Sur quoi on peut grimper (hauteur en mètres)
export const HAUT = { caisses: 0.95, ballot: 0.95, banc: 0.55, amphores: 0.7, corail: 0.8 };
// Ce que chaque lieu raconte quand on le réveille
export const SOUVENIRS = {
  manege: "Les chevaux de bois tournaient au charbon. On disait toujours : encore un tour.", roue: "De là-haut, on voyait la montagne. Puis la fumée. Puis plus rien.", etang: "Les grenouilles ont prévenu les premières. On a cru qu'elles chantaient.", clocher: "La cloche sonnait l'alerte tous les soirs. On s'y est habitué.", groupe: "Sur la plaque : « Rien qu'une nuit de plus. » On l'a changée cent fois.", chien: "Le chien est parti avant tout le monde. Il avait senti.", radio: "Ici dormait le mécanicien de la Souffleuse. Il disait : une machine, ça se répare à plusieurs.", carillon: "Un arbre a poussé entre les manèges. Personne ne l'avait planté.", fontaine: "L'eau était gratuite. Puis il a fallu un billet. Puis l'air aussi.",
  epave: "Un manège en forme de bateau. Il rêvait de la mer. La mer est venue.", baleine: "Elle est venue voir la fête. Elle n'a pas trouvé la sortie.", cloche_plongee: "Ici on vendait l'air au verre. Le grand verre coûtait deux billets.", poulpe: "La pieuvre a repris la caisse. Elle ne rend pas la monnaie.", cabine: "Le téléphone sonne encore. Quelqu'un demande si tout va bien.", source: "Ici la mer bout un peu. On disait que c'était normal.", coquille: "Colle ton oreille. On n'entend pas la mer, on entend la fête.", phare: "Il prévenait les bateaux du danger. Pour nous, personne n'a allumé.", tramway: "Terminus. Le dernier passager a gardé la place de son ami.",
};
// Le plan dépend seulement de la graine et du monde : tous les joueurs ont le même lieu.
export function plan(graine, monde = 'foire') {
  const h = hasard(graine), M = MONDES[monde], cles = Object.keys(M.reperes).slice(1);
  for (let i = cles.length - 1; i > 0; i--) { const j = Math.floor(h() * (i + 1)); [cles[i], cles[j]] = [cles[j], cles[i]]; }
  const tour = h() * 6.28, centre = { cle: 'machine', x: 0, z: 0, rot: h() * 6.28, ...MACHINE }, reperes = [centre], allees = [];
  // quatre repères proches, cinq au loin, reliés par des allées
  cles.forEach((cle, i) => { const pres = i < 4, a = tour + (pres ? i / 4 : (i - 4) / 5 + 0.1) * Math.PI * 2 + (h() - 0.5) * 0.3, r = pres ? 40 + h() * 9 : 82 + h() * 11, x = Math.cos(a) * r, z = Math.sin(a) * r, o = { cle, x, z, rot: Math.atan2(-x, -z) + (h() - 0.5) * 0.5, ...M.reperes[cle] }; const de = pres ? centre : reperes.slice(1, 5).sort((b, c) => Math.hypot(b.x - x, b.z - z) - Math.hypot(c.x - x, c.z - z))[0]; allees.push([de, o]); reperes.push(o); });
  const ae = tour + 0.125 * Math.PI * 2, etabli = { cle: 'etabli', x: Math.cos(ae) * 23, z: Math.sin(ae) * 23, rot: 0, ...ETABLI }; etabli.rot = Math.atan2(-etabli.x, -etabli.z); centre.rot = Math.atan2(etabli.x, etabli.z) + 0.75; reperes.push(etabli); allees.push([centre, etabli]);
  const f = [Math.sin(centre.rot), Math.cos(centre.rot)], decors = [], tout = [...reperes, { x: f[0] * 9, z: f[1] * 9, r: 6, mou: true }, { x: f[0] * 18, z: f[1] * 18, r: 5, mou: true }], /* devant la machine, la place du banquet reste libre */ etang = reperes.find((o) => o.cle === 'etang') || { x: 0, z: 999, r: 1 }, p = { graine, monde, reperes, decors, allees, centre, etabli, etang };
  Object.assign(p, p.rel = relief(p, h, RAYON)); for (const o of reperes) o.y0 = p.H(o.x, o.z);
  const libre = (x, z, r, m = 1.6) => p.pente(x, z, Math.max(0.8, Math.min(r, 2))) < 0.42 && !p.bord(x, z, Math.max(1.3, r + 0.7)) && p.ponts.every((q) => [q.a, q.b].every((k) => Math.hypot(k[0] - x, k[2] - z) > r + 1.8)) && p.cables.every((c) => [c.a, c.b].every((q) => Math.hypot(q[0] - x, q[2] - z) > r + 1.5)) && Math.hypot(x, z) < RAYON - r - 1 && tout.every((o) => Math.hypot(o.x - x, o.z - z) > o.r + r + m), poser = (type, x, z, r, haut, rot) => { const o = { type, x, z, r, haut, rot, teinte: h(), y0: p.H(x, z) }; decors.push(o); tout.push(o); };
  for (const [a, b] of allees) { const dx = b.x - a.x, dz = b.z - a.z, l = Math.hypot(dx, dz); for (const [k, s] of Array.from({ length: Math.max(1, Math.round(l / 15)) }, (_, i, n = Math.max(1, Math.round(l / 15))) => [(i + 0.7) / (n + 0.4), i % 2 ? -1 : 1])) { const x = a.x + dx * k - dz / l * 2.2 * s, z = a.z + dz * k + dx / l * 2.2 * s; if (libre(x, z, 0.3, 0.6)) poser(M.lampe, x, z, M.lampe === 'lampe' ? 0.25 : 0.01, false, h() * 6.28); } }
  for (const [type, n, r, haut] of M.decors) for (let k = 0, e = 0; k < n && e < 5000; e++) { const a = h() * 6.28, d = (['arbre', 'algues'].includes(type) ? Math.sqrt(0.06 + 0.94 * h() ** 0.75) : Math.sqrt(h())) * RAYON, x = Math.cos(a) * d, z = Math.sin(a) * d; if ((r < 0.1 || !surAllee(p, x, z, 1.4 + r)) && libre(x, z, Math.max(r, 0.4))) { poser(type, x, z, r, haut, ['tente', 'stand', 'banc'].includes(type) ? Math.atan2(-x, -z) + (h() - 0.5) : h() * 6.28); k++; } }
  const surPlace = (x, z) => Math.hypot(x - f[0] * 10, z - f[1] * 10) < 8 || Math.hypot(x - f[0] * 18, z - f[1] * 18) < 6.5; // la place du banquet reste dégagée
  p.panneaux = allees.flatMap(([a, b]) => { const dx = b.x - a.x, dz = b.z - a.z, l = Math.hypot(dx, dz), q = (o, v, s, c = 2.5) => { const k = o.r + (o === centre ? 5.5 : 4.5), x = o.x + dx / l * k * s - dz / l * c, z = o.z + dz / l * k * s + dx / l * c; if ((surPlace(x, z) || p.pente(x, z) > 0.5 || p.bord(x, z, 1)) && c > 0) return q(o, v, s, -2.5); return { x, z, y0: p.H(x, z), cache: surPlace(x, z) || p.pente(x, z) > 0.6 || p.bord(x, z, 0.8), nom: v.nom, rot: Math.atan2(-dz * s, dx * s) }; }; return [q(a, b, 1), q(b, a, -1)]; }).filter((x) => !x.cache);
  for (const c of p.cables) for (const q of [c.a, c.b]) tout.push({ type: 'poteau', x: q[0], z: q[2], r: 0.12, y0: p.H(q[0], q[2]) });
  for (const o of tout) o.h = HAUT[o.type] ?? 0; p.obstacles = tout.filter((o) => !o.mou && o.r > 0.05); return p;
}
export const degage = (p, x, z, m = 1) => (!p.pente || p.pente(x, z) < 0.5 && !p.bord(x, z, 1.2)) && p.obstacles.every((o) => Math.hypot(o.x - x, o.z - z) > o.r + m) && Math.hypot(p.etang.x - x, p.etang.z - z) > p.etang.r + 1.5 && Math.hypot(x, z) < RAYON - 2;
export function departs(p, n, g = 0x9e37, min = RAYON * 0.6, max = RAYON - 9) { // n points libres, le plus loin possible les uns des autres
  const h = hasard(p.graine ^ g), pts = [];
  for (let i = 0; i < n; i++) { let m = null, dm = -1; for (let e = 0; e < 260; e++) { const a = h() * 6.28, d = min + h() * (max - min), x = Math.cos(a) * d, z = Math.sin(a) * d; if (!degage(p, x, z) || p.zone?.(x, z)) continue; const q = pts.length ? Math.min(...pts.map((o) => Math.hypot(o[0] - x, o[1] - z))) : d; if (q > dm) { dm = q; m = [x, z]; } if (!pts.length) break; } pts.push(m || [i * 3 + 6, 6]); }
  return pts;
}
export function surAllee(p, x, z, l2 = 1.5) { for (const [a, b] of p.allees) { const dx = b.x - a.x, dz = b.z - a.z, l = dx * dx + dz * dz || 1, k = Math.max(0, Math.min(1, ((x - a.x) * dx + (z - a.z) * dz) / l)); if (Math.hypot(x - a.x - dx * k, z - a.z - dz * k) < l2) return true; } return false; }
export function lieu(p, x, z) { let m = null, dm = 9; for (const o of p.reperes) { const d = Math.hypot(o.x - x, o.z - z) - o.r; if (d < dm) { dm = d; m = o; } } return m; }

// Le lieu le plus proche, quelle que soit la distance : pour dire « vers le clocher »
export const vers = (p, x, z) => p.reperes.filter((o) => o !== p.etabli).sort((a, b) => Math.hypot(a.x - x, a.z - z) - Math.hypot(b.x - x, b.z - z))[0];
