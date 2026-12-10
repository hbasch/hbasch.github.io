// Générateur de riffs inédits : même graine + même cible = même riff pour tout le monde.
export const CORDES = [40, 45, 50, 55, 59, 64], NOMS = ['Mi', 'La', 'Ré', 'Sol', 'Si', 'mi'];
export const RANGS = [[0, 'Air guitar'], [600, 'Feu de camp'], [900, 'Groupe de garage'], [1200, 'Première partie'], [1500, "Tête d'affiche"], [1850, 'Virtuose'], [2200, 'Légende']];
export const rang = (e) => RANGS.filter(([m]) => e >= m).pop()[1];
export function hasard(a) { a >>>= 0; return () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
const GAMMES = { 'pentatonique mineure': [0, 3, 5, 7, 10], blues: [0, 3, 5, 6, 7, 10], dorien: [0, 2, 3, 5, 7, 9, 10], majeur: [0, 2, 4, 5, 7, 9, 11], 'mineur harmonique': [0, 2, 3, 5, 7, 8, 11] };

function boite(pos, inter) {
  const m = new Map();
  for (let c = 0; c < 6; c++) for (let f = Math.max(0, pos - (pos > 1 ? 1 : 0)); f <= pos + 3; f++) { const n = CORDES[c] + f; if (inter.includes((n - 40 - pos + 120) % 12)) { if (!m.has(n)) m.set(n, { corde: c, frette: f, midi: n }); } }
  return [...m.values()].sort((a, b) => a.midi - b.midi);
}
function rythme(h, dens, sync) { // attaques d'une mesure, en doubles croches
  const a = [];
  for (let i = 0; i < 16; i++) {
    const p = i % 4 === 0 ? 0.35 + dens * 0.9 : i % 4 === 2 ? dens * 1.5 - 0.25 + sync * 0.2 : dens * 1.7 - 0.95 + sync * 0.05;
    if (h() < p && !(i % 4 === 0 && sync > 0.5 && h() < 0.2)) a.push(i);
  }
  if (!a.length) a.push(0); return a;
}
export function difficulte(r) {
  const s = 60 / r.tempo, ts = r.notes.map((n) => n.t * s), n = ts.length;
  let pic = 0; for (const t of ts) pic = Math.max(pic, ts.filter((u) => u >= t - 1e-6 && u < t + 1).length);
  const moy = n / (ts[n - 1] - ts[0] + s), x = Math.log2(Math.max(0.5, (pic + moy) / 2));
  let ch = 0, saut = 0, contre = 0; r.notes.forEach((a, i) => { if (a.t % 1) contre++; if (i) { const d = Math.abs(a.corde - r.notes[i - 1].corde); if (d) ch++; if (d > 1) saut++; } });
  return Math.round(550 + 300 * x + 55 * x * x + (90 * ch + 220 * saut + 110 * contre) / n + (r.pos ? 60 : -60) + (r.inter.length > 6 ? 50 : 0));
}
function candidat(h, cible) {
  const f = Math.min(1, Math.max(0, (cible - 400) / 2000)), tempo = Math.round((62 + h() * 40 + f * h() * 80) / 2) * 2, dens = 0.08 + f * 0.75 * (0.5 + h() * 0.8), sync = h() * f * 1.6;
  const pos = cible < 800 || h() < 0.2 ? 0 : [3, 5, 7, 8, 9, 10, 12][Math.floor(h() * 7)], noms = Object.keys(GAMMES), style = noms[Math.floor(h() * (cible < 900 ? 2 : 5))], inter = GAMMES[style];
  const b = boite(pos, inter), rac = b.map((n, i) => ((n.midi - 40 - pos) % 12 ? -1 : i)).filter((i) => i >= 0);
  let i = rac[Math.floor(h() * Math.max(1, rac.length - 1))] + (h() < 0.4 ? 2 : 0); const borne = (k) => Math.max(0, Math.min(b.length - 1, k));
  const motif = (at) => { let k = 0; return at.map((t) => { const o = { t, k }; const r = h(); k += r < 0.12 ? 0 : (h() < 0.5 ? -1 : 1) * (r < 0.65 ? 1 : r < 0.9 ? 2 : 2 + Math.round(h() * 2 * f + 1)); return o; }); };
  const A = motif(rythme(h, dens, sync)), B = motif(rythme(h, dens, sync)), D = motif(rythme(h, dens * 0.9, sync).filter((t) => t < 12));
  const notes = []; const poser = (m, mes, dec) => m.forEach((o) => notes.push({ t: mes * 4 + o.t / 4, ...b[borne(i + dec + o.k)] }));
  poser(A, 0, 0); poser(B, 1, 1); poser(A, 2, h() < 0.5 ? 2 : -1); poser(D, 3, 0);
  const der = notes[notes.length - 1].midi, fin = rac.map((r) => b[r]).sort((x, y) => Math.abs(x.midi - der) - Math.abs(y.midi - der))[0]; notes.push({ t: 15, ...fin });
  notes.forEach((n, j) => { n.d = (j + 1 < notes.length ? notes[j + 1].t : 16) - n.t; });
  const r = { tempo, pos, style, inter, notes }; r.diff = difficulte(r); return r;
}
export function riff(graine, cible) {
  const h = hasard(graine); let m = null;
  for (let e = 0; e < 90; e++) { const c = candidat(h, cible); const ec = Math.abs(c.diff - cible) + (new Set(c.notes.map((n) => n.midi)).size < 3 ? 300 : 0); if (!m || ec < m.ec) { m = c; m.ec = ec; } }
  return { ...m, graine, cible };
}
export const debit = (r) => r.notes.length / ((r.notes.at(-1).t - r.notes[0].t + 1) * 60 / r.tempo);

// ---------- Niveau : chaque riff est un adversaire, comme les problèmes d'échecs ----------
export function nouvelElo(elo, n, diff, score) {
  const s = Math.max(0, Math.min(1, (score - 35) / 60)), att = 1 / (1 + 10 ** ((diff - elo) / 400)), k = [620, 460, 340, 240, 170][n] ?? (n < 30 ? 44 : 26);
  return Math.max(100, Math.round(elo + k * (s - att)));
}

// ---------- Guitare de synthèse (corde pincée de Karplus-Strong) ----------
export function synthese(r, sr, { faux = 0, flou = 0, oubli = 0, retard = 0, desaccord = 0, h = Math.random } = {}) {
  const s = 60 / r.tempo, x = new Float32Array(Math.ceil((16 * s + 1.2) * sr));
  r.notes.forEach((n) => {
    if (h() < oubli) return;
    const midi = n.midi + desaccord / 100 + (h() < faux ? (h() < 0.5 ? 1 : 2) * (h() < 0.5 ? -1 : 1) : 0), P = sr / (440 * 2 ** ((midi - 69) / 12)), N = Math.floor(P - 0.5), fr = P - 0.5 - N;
    const t0 = Math.max(0, Math.round((n.t * s + retard + (h() + h() - 1) * flou) * sr)), L = Math.min(x.length - t0, Math.round((n.d * s + 0.03) * sr)), b = new Float32Array(N + 1);
    let p = 0; for (let i = 0; i <= N; i++) { p = p * 0.45 + (h() * 2 - 1) * 0.55; b[i] = p; }
    let av = 0; for (let i = 0, k = 0; i < L; i++) { const j = (k + 1) % (N + 1), y = b[k] * (1 - fr) + b[j] * fr; x[t0 + i] += b[k] * 0.6 * Math.min(1, i / 40) * Math.min(1, (L - i) / 600); b[k] = 0.4985 * (y + av); av = y; k = j; }
  });
  return x;
}
