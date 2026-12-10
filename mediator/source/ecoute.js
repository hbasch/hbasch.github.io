// De l'enregistrement aux notes jouées, puis à la note sur 100.
export function reduire(x, sr) { // filtre passe-bas puis sous-échantillonnage vers ~12 kHz (retire aussi le clic du métronome, à 5 kHz)
  const k = Math.round(sr / 12000), fc = 1800 / sr, T = 8 * k, h = new Float32Array(2 * T + 1); let s = 0;
  for (let i = -T; i <= T; i++) { const v = (i ? Math.sin(2 * Math.PI * fc * i) / (Math.PI * i) : 2 * fc) * (0.54 + 0.46 * Math.cos(Math.PI * i / T)); h[i + T] = v; s += v; }
  const y = new Float32Array(Math.floor(x.length / k));
  for (let n = 0; n < y.length; n++) { const c = n * k; let a = 0; for (let i = -T; i <= T; i++) { const q = c + i; if (q >= 0 && q < x.length) a += x[q] * h[i + T]; } y[n] = a / s; }
  return { y, sr: sr / k };
}
const LAG = 170;
const D = new Float32Array(LAG + 1);
export function hauteur(y, d, sr, W = 260) { // méthode YIN : période qui se répète le mieux
  if (d < 0 || d + W + LAG >= y.length) return null;
  let e = 0; for (let i = 0; i < W; i++) e += y[d + i] ** 2; if (e / W < 1e-7) return null;
  let cum = 0, best = -1; const min = 11; D[0] = 1;
  for (let t = 1; t <= LAG; t++) { let s = 0; for (let i = 0; i < W; i++) { const q = y[d + i] - y[d + i + t]; s += q * q; } cum += s; D[t] = cum ? s * t / cum : 1; }
  for (let t = min; t < LAG; t++) if (D[t] < 0.16) { while (t + 1 < LAG && D[t + 1] < D[t]) t++; best = t; break; }
  if (best < 0) return null;
  const a = D[best - 1], b = D[best], c = D[best + 1], dt = (a - c) / (2 * (a - 2 * b + c) || 1), f = sr / (best + Math.max(-1, Math.min(1, dt)));
  return { midi: 69 + 12 * Math.log2(f / 440), net: 1 - b };
}
// énergie entre 2 et 4 kHz, toutes les 5 ms : chaque coup de médiator y fait un pic, même sur une note répétée
function brillance(x, sr, n) {
  let y = x; for (let k = 0; k < 2; k++) { const w = 2 * Math.PI * 2800 / sr, al = Math.sin(w) / 3, a0 = 1 + al, b0 = al / a0, a1 = -2 * Math.cos(w) / a0, a2 = (1 - al) / a0, z = new Float32Array(y.length); let x1 = 0, x2 = 0, y1 = 0, y2 = 0; for (let i = 0; i < y.length; i++) { const v = b0 * (y[i] - x2) - a1 * y1 - a2 * y2; x2 = x1; x1 = y[i]; y2 = y1; y1 = v; z[i] = v; } y = z; }
  const e = new Float32Array(n), pas = sr * 0.005; for (let i = 0; i < n; i++) { let s = 0; const d = Math.round(i * pas), f = Math.min(y.length, Math.round((i + 1.5) * pas)); for (let k = d; k < f; k++) s += y[k] * y[k]; e[i] = Math.sqrt(s / (pas * 1.5)); }
  return e;
}
function montees(env, seuil, rap) {
  const att = []; for (let i = 3; i < env.length - 1; i++) { const av = (env[i - 2] + env[i - 3]) / 2 + seuil * 0.5, m = env[i] / av; if (m > rap && env[i] > seuil * 2 && env[i] >= env[i - 1]) { if (att.length && i - att.at(-1).f < 8) { att.at(-1).m = Math.max(m, att.at(-1).m); att.at(-1).f = i; } else att.push({ i, f: i, m }); } }
  return att;
}
export function transcrire(x, srEntree) {
  const { y, sr } = reduire(x, srEntree), pas = Math.round(sr * 0.005), n = Math.floor(y.length / pas), env = new Float32Array(n), p = new Array(n);
  let max = 0; for (let i = 0; i < n; i++) { let e = 0; for (let k = 1; k < pas * 2 && i * pas + k < y.length; k++) { const d = y[i * pas + k] - 0.7 * y[i * pas + k - 1]; e += d * d; } env[i] = Math.sqrt(e / pas / 2); max = Math.max(max, env[i]); }
  if (max < 0.0008) return { notes: [], muet: true };
  const seuil = Math.max(max * 0.02, 0.0004); for (let i = 0; i < n; i++) p[i] = env[i] > seuil ? hauteur(y, i * pas, sr) : null;
  // attaques : montée brusque de l'énergie
  const br = brillance(x, srEntree, n), bm = [...br].sort((a, b) => a - b), att = montees(env, seuil, 1.5);
  for (const a of montees(br, Math.max(bm[Math.floor(n * 0.2)] * 1.5, bm[n - 1] * 0.015), 1.45)) if (!att.some((b) => Math.abs(b.i - a.i) < 9)) att.push(a);
  att.sort((a, b) => a.i - b.i);
  // segments de hauteur stable
  const seg = []; for (let i = 0; i < n; i++) { if (!p[i]) continue; const s = seg.at(-1); if (s && i - s.f <= 3 && Math.abs(p[i].midi - s.ref) < 0.5) { s.f = i; s.v.push(p[i].midi); s.ref += (p[i].midi - s.ref) * 0.04; } else seg.push({ d: i, f: i, v: [p[i].midi], ref: p[i].midi }); }
  const med = (v) => [...v].sort((a, b) => a - b)[v.length >> 1], notes = [];
  for (const s of seg) {
    if (s.v.length < 5) continue;
    const pr = att.filter((a) => a.i >= s.d - 6 && a.i <= s.d + 12).sort((a, b) => Math.abs(a.i - s.d) - Math.abs(b.i - s.d))[0], d0 = pr ? pr.i : s.d;
    const debuts = [d0, ...att.filter((a) => a.i > d0 + 12 && a.i < s.f - 5).map((a) => a.i)];
    debuts.forEach((d, k) => { const m = med(s.v.slice(Math.max(0, d - s.d), (debuts[k + 1] ?? s.f + 1) - s.d)); const prec = notes.at(-1); if (m === undefined || (prec && d * pas / sr - prec.t < 0.035 && Math.abs(prec.midi - m) < 0.5)) return; notes.push({ t: d * pas / sr, midi: m }); });
  }
  return { notes: notes.sort((a, b) => a.t - b.t), muet: false };
}
export const memeNote = (a, b) => { const d = Math.abs(a - b); return d < 0.6 || Math.abs(d - 12) < 0.6; };

// Aligne ce qui a été joué sur ce qui était écrit. `decal` absorbe le retard de la carte son.
function aligner(att, joue, decal, tol) {
  const N = att.length, M = joue.length, S = Array.from({ length: N + 1 }, () => new Float32Array(M + 1)), C = Array.from({ length: N + 1 }, () => new Uint8Array(M + 1));
  for (let i = 1; i <= N; i++) for (let j = 1; j <= M; j++) {
    const dt = Math.abs(joue[j - 1].t - decal - att[i - 1].s), v = dt > tol[i - 1] ? -9 : (memeNote(joue[j - 1].midi, att[i - 1].midi) ? 1 : 0.1) - dt;
    const a = S[i - 1][j - 1] + v, b = S[i - 1][j], c = S[i][j - 1]; const m = Math.max(a, b, c); S[i][j] = m; C[i][j] = m === a ? 1 : m === b ? 2 : 3;
  }
  const paire = new Array(N).fill(-1); let i = N, j = M; while (i && j) { if (C[i][j] === 1) { paire[i - 1] = j - 1; i--; j--; } else if (C[i][j] === 2) i--; else j--; }
  return { v: S[N][M], paire };
}
export function noter(riff, trans, latence = null) {
  const s = 60 / riff.tempo, att = riff.notes.map((n) => ({ s: n.t * s, midi: n.midi })), joue = trans.notes, n = att.length;
  if (!joue.length) return { muet: true };
  const tol = att.map((a, i) => Math.min(0.2, Math.max(0.07, 0.6 * Math.min(i ? a.s - att[i - 1].s : 1, i + 1 < n ? att[i + 1].s - a.s : 1))));
  let m = null; const [a, b] = latence === null ? [-0.05, 0.4] : [latence - 0.08, latence + 0.08];
  for (let d = a; d <= b + 1e-6; d += 0.01) { const r = aligner(att, joue, d, tol); if (!m || r.v > m.v) m = { ...r, d }; }
  const ec = m.paire.map((j, i) => (j >= 0 && memeNote(joue[j].midi, att[i].midi) ? joue[j].t - att[i].s : null)).filter((v) => v !== null).sort((x, y) => x - y);
  const decal = ec.length > 3 ? Math.max(a, Math.min(b, ec[ec.length >> 1])) : m.d, { paire } = aligner(att, joue, decal, tol);
  let justes = 0, temps = 0, tot = 0, dev = []; const cents = [];
  const notes = att.map((e, i) => {
    const j = paire[i]; if (j < 0) return { etat: 'oubli' };
    const dt = joue[j].t - decal - e.s; if (!memeNote(joue[j].midi, e.midi)) return { etat: 'faux', dt, midi: joue[j].midi };
    const r = Math.max(0, Math.min(1, 1 - (Math.abs(dt) - 0.035) / 0.1)); justes++; temps += r; tot += 0.6 + 0.4 * r; dev.push(Math.abs(dt)); const c = (joue[j].midi - e.midi) % 12; cents.push(Math.abs(c) > 6 ? c - Math.sign(c) * 12 : c);
    return { etat: r > 0.55 ? 'bon' : dt < 0 ? 'avance' : 'retard', dt };
  });
  // une répétition en trop n'est pas comptée : c'est souvent un bruit de corde ou le clic du métronome
  const trop = joue.filter((e, j) => !paire.includes(j) && !(j && memeNote(e.midi, joue[j - 1].midi)) && e.t - decal > att[0].s - 0.1 && e.t - decal < att[n - 1].s + 0.1).length;
  cents.sort((x, y) => x - y);
  return { score: Math.round(100 * Math.max(0, tot / n - Math.min(0.25, 0.25 * trop / n))), justesse: Math.round(100 * justes / n), rythme: justes ? Math.round(100 * temps / justes) : 0, ecart: dev.length ? Math.round(1000 * dev.reduce((x, y) => x + y, 0) / dev.length) : null, trop, notes, decal, sur: ec.length >= Math.max(4, n * 0.6), cents: cents.length ? Math.round(100 * cents[cents.length >> 1]) : 0 };
}
