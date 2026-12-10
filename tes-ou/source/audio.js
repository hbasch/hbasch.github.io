// Instruments et repères : sons ElevenLabs (sons/*.mp3). Le reste est synthétisé ici.
const SR = 44100;
export const INSTRUMENTS = [
  { cle: 'canard', nom: 'Canard', verbe: 'fait coin-coin' },
  { cle: 'cloche', nom: 'Cloche de vache', verbe: 'sonne sa cloche' },
  { cle: 'klaxon', nom: 'Klaxon', verbe: 'klaxonne' },
  { cle: 'hibou', nom: 'Hibou', verbe: 'hulule' },
  { cle: 'ocarina', nom: 'Ocarina', verbe: "joue de l'ocarina" },
  { cle: 'sifflet', nom: 'Sifflet', verbe: 'siffle' },
];

let musique, volMus = 0.6, ctx, maitre, ambiance, reverb, reverbEnvoi, volAmb = 0.5;
const tampons = {};
export const sources = new Set();

function bruitTampon(c, d) {
  const b = c.createBuffer(1, Math.ceil(d * SR), SR), x = b.getChannelData(0);
  for (let i = 0; i < x.length; i++) x[i] = Math.random() * 2 - 1;
  return b;
}
async function rendre(duree, f) {
  const c = new OfflineAudioContext(1, Math.ceil(duree * SR), SR);
  const o = {
    c,
    // oscillateur avec enveloppe : fréquence(s), départ, durée, volume
    osc(type, f0, t, d, v, { f1, att = 0.01, rel = 0.05, dest = c.destination, vib = 0, vibF = 6 } = {}) {
      const s = c.createOscillator(), g = c.createGain();
      s.type = type; s.frequency.setValueAtTime(f0, t);
      if (f1) s.frequency.exponentialRampToValueAtTime(f1, t + d);
      if (vib) { const l = c.createOscillator(), lg = c.createGain(); l.frequency.value = vibF; lg.gain.value = vib; l.connect(lg).connect(s.frequency); l.start(t); l.stop(t + d); }
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + att);
      g.gain.setValueAtTime(v, Math.max(t + att, t + d - rel)); g.gain.linearRampToValueAtTime(0, t + d);
      s.connect(g).connect(dest); s.start(t); s.stop(t + d + 0.01);
    },
    // son frappé qui s'éteint
    frappe(type, f0, t, d, v, dest = c.destination) {
      const s = c.createOscillator(), g = c.createGain(); s.type = type; s.frequency.value = f0;
      g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(0.0005, t + d);
      s.connect(g).connect(dest); s.start(t); s.stop(t + d);
    },
    bruit(t, d, v, type, freq, q = 1, dest = c.destination, dec = true) {
      const s = c.createBufferSource(), g = c.createGain(), fl = c.createBiquadFilter();
      s.buffer = bruitTampon(c, d); fl.type = type; fl.frequency.value = freq; fl.Q.value = q;
      g.gain.setValueAtTime(v, t); if (dec) g.gain.exponentialRampToValueAtTime(0.0005, t + d);
      s.connect(fl).connect(g).connect(dest); s.start(t);
    },
    filtre(type, freq, q = 1, dest = c.destination) {
      const fl = c.createBiquadFilter(); fl.type = type; fl.frequency.value = freq; fl.Q.value = q; fl.connect(dest); return fl;
    },
  };
  f(o);
  const b = await c.startRendering();
  // même niveau de crête pour tous
  const x = b.getChannelData(0); let m = 0; for (const v of x) m = Math.max(m, Math.abs(v));
  if (m) for (let i = 0; i < x.length; i++) x[i] *= 0.9 / m;
  return b;
}

// Sons enregistrés en boucle : début et fin choisis pour un raccord inaudible (voir sons.py)
export const enregistres = new Set(); const BOUCLES = { manege: [0.15, 15.66], fontaine: [0.15, 7.66] };
const note = (n) => 440 * 2 ** ((n - 69) / 12);
const MP3 = new Set(['canard', 'cloche', 'klaxon', 'hibou', 'ocarina', 'sifflet', 'manege', 'etang', 'clocher', 'fontaine', 'retrouve', 'fini']);
const RECETTES = {
  canard: [0.75, (o) => { for (const [t, d] of [[0, 0.2], [0.27, 0.36]]) { const a = o.filtre('bandpass', 1150, 2.2), b = o.filtre('bandpass', 2300, 3); o.osc('sawtooth', 300, t, d, 1, { f1: 215, dest: a }); o.osc('sawtooth', 302, t, d, 0.6, { f1: 213, dest: b }); o.bruit(t, d, 0.12, 'bandpass', 1800, 1); } }],
  cloche: [1.5, (o) => { for (const t of [0, 0.3, 0.6]) { o.frappe('square', 562, t, 0.8, 0.5, o.filtre('bandpass', 900, 0.7)); o.frappe('square', 845, t, 0.6, 0.5, o.filtre('bandpass', 1500, 0.7)); o.bruit(t, 0.03, 0.8, 'highpass', 2500); } }],
  klaxon: [0.9, (o) => { const f = o.filtre('lowpass', 2800, 1); for (const [t, d] of [[0, 0.16], [0.24, 0.5]]) { o.osc('sawtooth', 392, t, d, 0.5, { dest: f }); o.osc('sawtooth', 494, t, d, 0.5, { dest: f }); o.osc('square', 196, t, d, 0.3, { dest: f }); } }],
  hibou: [1.5, (o) => { for (const [t, d, a, b] of [[0, 0.22, 560, 600], [0.4, 0.85, 620, 520]]) { o.osc('triangle', a, t, d, 0.8, { f1: b, att: 0.05, rel: 0.2, vib: 12, vibF: 9 }); o.osc('sine', a * 2, t, d, 0.25, { f1: b * 2, att: 0.05, rel: 0.2 }); o.bruit(t, d, 0.25, 'bandpass', 1400, 1.5); } }],
  ocarina: [1.2, (o) => { for (const [t, d, n] of [[0, 0.26, 74], [0.3, 0.26, 78], [0.6, 0.55, 81]]) { o.osc('sine', note(n), t, d, 0.7, { att: 0.04, rel: 0.12, vib: 5, vibF: 5 }); o.osc('triangle', note(n) * 2, t, d, 0.12, { att: 0.04, rel: 0.12 }); o.bruit(t, d, 0.05, 'bandpass', note(n) * 2, 2, undefined, false); } }],
  sifflet: [1.2, (o) => { for (const [t, d] of [[0, 0.3], [0.42, 0.65]]) { for (const f of [622, 784, 932]) o.osc('triangle', f, t, d, 0.3, { att: 0.05, rel: 0.15 }); o.bruit(t, d, 0.1, 'bandpass', 1600, 1, undefined, false); } }],
  // Repères du lieu (boucles)
  manege: [14.4, (o) => { // petite valse d'orgue de Barbarie
    const f = o.filtre('lowpass', 3800), T = 0.3, mel = [72, 76, 79, 84, 0, 79, 81, 79, 77, 76, 0, 72, 74, 77, 81, 86, 0, 81, 83, 81, 79, 77, 0, 74, 76, 79, 84, 88, 0, 84, 86, 84, 83, 81, 79, 77, 76, 74, 71, 74, 79, 77, 72, 0, 67, 72, 0, 0];
    mel.forEach((n, i) => n && ['square', 'triangle'].forEach((ty, k) => o.osc(ty, note(n + k * 12), i * T, T * 0.9, k ? 0.22 : 0.16, { dest: f, att: 0.02, vib: 4 })));
    for (let m = 0; m < 16; m++) { const b = [48, 48, 50, 50, 48, 48, 53, 53, 48, 48, 53, 50, 55, 55, 48, 48][m]; o.osc('triangle', note(b), m * 3 * T, T * 0.8, 0.4, { dest: f }); for (const k of [1, 2]) for (const d of [12, 16, 19]) o.osc('square', note(b + d), (m * 3 + k) * T, T * 0.45, 0.05, { dest: f }); }
  }],
  etang: [7, (o) => { for (const [t, p] of [[0.1, 1], [0.55, 1], [1.9, 0.8], [2.2, 0.8], [2.5, 0.8], [3.7, 1.25], [4.6, 1], [5, 1], [5.9, 0.8]]) for (let k = 0; k < 6; k++) o.osc('sawtooth', 190 * p, t + k * 0.035, 0.03, 0.6, { dest: o.filtre('bandpass', 1250 * p, 3), att: 0.004, rel: 0.02 }); o.bruit(0, 7, 0.02, 'bandpass', 900, 0.5, undefined, false); }],
  clocher: [11, (o) => { for (const t of [0, 2.2, 4.4]) [[0.5, 5, 0.3], [1, 4.5, 0.5], [1.19, 3, 0.35], [1.5, 2.5, 0.25], [2, 2.5, 0.35], [2.74, 1.3, 0.2], [4.1, 0.7, 0.12]].forEach(([m, d, v]) => o.frappe('sine', 330 * m, t, d, v)); }],
  fontaine: [4, (o) => { o.bruit(0, 4, 0.3, 'bandpass', 1500, 0.4, undefined, false); for (let i = 0; i < 60; i++) { const t = Math.random() * 3.8, f = 600 + Math.random() * 1500; o.osc('sine', f, t, 0.06, 0.14, { f1: f * 1.5 }); } }],
  retrouve: [1.1, (o) => [72, 76, 79, 84].forEach((n, i) => { o.frappe('triangle', note(n), i * 0.09, 0.7, 0.4); o.frappe('sine', note(n) * 2, i * 0.09, 0.4, 0.2); })],
  fini: [2.6, (o) => [[0, 60], [0, 67], [0.2, 72], [0.4, 76], [0.6, 79], [0.95, 77], [1.15, 79], [1.35, 84], [1.35, 76], [1.35, 72]].forEach(([t, n]) => { o.osc('sawtooth', note(n), t, t > 1.3 ? 1.1 : 0.22, 0.25, { dest: o.filtre('lowpass', 2500), vib: 5 }); })],
  // Le Contrôleur : pas lourd, pince à billets, reniflement dans le pavillon, coup de tampon
  pince: [0.3, (o) => { for (const t of [0, 0.11]) { o.bruit(t, 0.02, 1, 'bandpass', 3100 - t * 6000, 3); o.frappe('square', 1850 - t * 4000, t, 0.05, 0.25); } }],
  renifle: [1.5, (o) => { for (const [t, d] of [[0, 0.22], [0.32, 0.22], [0.66, 0.6]]) o.bruit(t, d, 0.7, 'bandpass', 640, 4, undefined, false); o.osc('sawtooth', 92, 0.66, 0.7, 0.18, { f1: 70, att: 0.2, rel: 0.3, dest: o.filtre('lowpass', 500, 4) }); }],
  tampon: [1.4, (o) => { o.frappe('sine', 48, 0, 0.9, 1); o.bruit(0, 0.12, 0.9, 'lowpass', 900, 0.7); for (const f of [185, 196, 277]) o.osc('sawtooth', f, 0.05, 1.2, 0.14, { f1: f * 0.5, rel: 0.8, dest: o.filtre('lowpass', 1300) }); }],
  coeur: [0.6, (o) => { o.frappe('sine', 58, 0, 0.22, 1); o.frappe('sine', 50, 0.2, 0.3, 0.7); }],
  // Objets, établi, machine
  objet: [1.3, (o) => { o.frappe('sine', 1568, 0, 0.9, 0.4); o.frappe('sine', 2349, 0.12, 0.9, 0.3); o.frappe('triangle', 784, 0, 0.3, 0.15); }],
  prendre: [0.35, (o) => { o.osc('triangle', 420, 0, 0.12, 0.6, { f1: 880 }); o.bruit(0, 0.05, 0.4, 'highpass', 2500); }],
  poser: [0.4, (o) => { o.frappe('triangle', 190, 0, 0.25, 0.9); o.bruit(0, 0.06, 0.7, 'lowpass', 1400); }],
  marteau: [0.5, (o) => { o.frappe('square', 1240, 0, 0.3, 0.16); o.frappe('sine', 2790, 0, 0.35, 0.3); o.frappe('triangle', 170, 0, 0.14, 0.9); o.bruit(0, 0.02, 0.9, 'highpass', 2200); }],
  installe: [1.2, (o) => { o.frappe('triangle', 110, 0, 0.5, 1); o.bruit(0, 0.1, 0.6, 'lowpass', 1800); [60, 67, 72].forEach((n, i) => o.osc('square', note(n), 0.18 + i * 0.12, 0.5, 0.16, { att: 0.03, rel: 0.2, dest: o.filtre('lowpass', 2200) })); }],
  manivelle: [0.8, (o) => { for (let i = 0; i < 5; i++) o.bruit(i * 0.13, 0.04, 0.6, 'bandpass', 1500 + i * 120, 5); o.osc('sawtooth', 55, 0, 0.75, 0.5, { f1: 82, att: 0.1, rel: 0.2, dest: o.filtre('lowpass', 420) }); }],
  zip: [0.3, (o) => { const f = o.filtre('bandpass', 1500, 1.2); o.osc('sawtooth', 210, 0, 0.28, 0.4, { f1: 225, att: 0.06, rel: 0.1, dest: f }); doux(o, 0, 0.28, 0.5, 2100, 1.4, f); }],
  barreau: [0.2, (o) => { o.frappe('triangle', 300, 0, 0.12, 0.6); o.frappe('sine', 620, 0, 0.08, 0.25); }],
  // Étrangetés
  bulle: [0.7, (o) => { o.osc('sine', 260, 0, 0.16, 0.8, { f1: 1500 }); for (let i = 0; i < 5; i++) o.osc('sine', 700 + i * 190, 0.15 + i * 0.07, 0.08, 0.35, { f1: 1300 + i * 260 }); }],
  bocalPose: [0.5, (o) => { o.frappe('sine', 1320, 0, 0.35, 0.5); o.frappe('sine', 3310, 0, 0.2, 0.25); o.osc('sine', 520, 0.12, 0.1, 0.5, { f1: 210 }); }],
  bocalOuvre: [0.45, (o) => { o.osc('sine', 210, 0, 0.07, 0.9, { f1: 760 }); o.bruit(0.04, 0.2, 0.3, 'highpass', 3000); }],
  oreilles: [1.3, (o) => { o.osc('sine', 300, 0, 1.2, 0.5, { f1: 1200, att: 0.2, rel: 0.5, vib: 40, vibF: 7 }); o.osc('sine', 1210, 0, 1.2, 0.4, { f1: 296, att: 0.2, rel: 0.5, vib: 40, vibF: 5 }); }],
  ranime: [1.4, (o) => [60, 64, 67, 72, 76, 84].forEach((n, i) => { o.osc('triangle', note(n), i * 0.1, 0.6, 0.35, { att: 0.02, rel: 0.4 }); })],
  // La fête engloutie
  baleine: [7, (o) => { const f = o.filtre('lowpass', 900, 2); for (const [t, d, a, b] of [[0, 2.4, 130, 240], [2.2, 1.9, 260, 160], [4.2, 2.6, 170, 92]]) { o.osc('triangle', a, t, d, 0.6, { f1: b, att: 0.6, rel: 0.9, vib: 6, vibF: 4, dest: f }); o.osc('sine', a * 2.01, t, d, 0.22, { f1: b * 2, att: 0.6, rel: 0.9, vib: 9, vibF: 3 }); } }],
  cabine: [3.4, (o) => { const f = o.filtre('bandpass', 1500, 0.8); for (const t of [0, 1.8]) for (let i = 0; i < 22; i++) { o.frappe('sine', i % 2 ? 1170 : 1460, t + i * 0.05, 0.2, 0.35, f); } }],
  source: [5, (o) => { o.bruit(0, 5, 0.12, 'lowpass', 260, 1, undefined, false); for (let i = 0; i < 46; i++) { const t = Math.random() * 4.7, g = 160 + Math.random() * 420; o.osc('sine', g, t, 0.09 + Math.random() * 0.12, 0.2, { f1: g * 2.1 }); } }],
  // Pas : plusieurs versions de chaque, douces, tirées au sort sans jamais répéter la même deux fois de suite
  ...Object.fromEntries([0, 1, 2, 3, 4].flatMap((k) => [
    ['herbe' + k, [0.24, (o) => { const f = o.filtre('lowpass', 1500 + k * 160, 0.5); o.osc('sine', 88 + k * 7, 0, 0.09, 0.12, { f1: 60, att: 0.02, rel: 0.06 }); for (let i = 0; i < 3; i++) doux(o, i * (0.028 + k * 0.004), 0.1 + i * 0.02, 0.5 - i * 0.12, 700 + k * 130 + i * 260, 0.7, f); }]],
    ['gravier' + k, [0.26, (o) => { const f = o.filtre('lowpass', 2300, 0.5); doux(o, 0, 0.13, 0.5, 420 + k * 40, 0.7, f); for (let i = 0; i < 4 + k % 3; i++) doux(o, 0.015 + Math.random() * 0.11, 0.035, 0.16 + Math.random() * 0.16, 1100 + Math.random() * 1000, 1.6, f); }]],
    ['sable' + k, [0.3, (o) => { doux(o, 0, 0.24, 0.6, 340 + k * 55, 0.6, o.filtre('lowpass', 900, 0.5)); doux(o, 0.05, 0.16, 0.25, 800 + k * 90, 0.8, o.filtre('lowpass', 1300, 0.5)); }]],
    ['eau' + k, [0.34, (o) => { doux(o, 0, 0.26, 0.4, 600 + k * 70, 0.6, o.filtre('lowpass', 1500, 0.5)); o.osc('sine', 330 + k * 45, 0.07, 0.11, 0.2, { f1: 620 + k * 50, att: 0.03, rel: 0.05 }); }]],
    ['pasC' + k, [0.42, (o) => { o.osc('sine', 104 - k * 5, 0, 0.2, 0.55, { f1: 72, att: 0.018, rel: 0.14 }); doux(o, 0, 0.1, 0.35, 360 + k * 45, 0.8, o.filtre('lowpass', 800, 0.5)); doux(o, 0.12 + k * 0.012, 0.15, 0.13, 950 + k * 120, 1.2, o.filtre('lowpass', 1700, 0.5)); }]],
  ])),
  // L'orchestre : une valse en la mineur de 16 mesures, une partie par instrument (14,4 s, en boucle)
  ...Object.fromEntries([0, 1, 2, 3, 4, 5, 'T'].map((k) => ['orch' + k, [16 * 0.9, (o) => partition(o, k)]])),
};
// Souffle à l'attaque progressive : un frottement, pas un claquement
function doux(o, t, d, v, freq, q, dest) { const g = o.c.createGain(), s = o.c.createBufferSource(), f = o.c.createBiquadFilter(); s.buffer = bruitTampon(o.c, d); f.type = 'bandpass'; f.frequency.value = freq; f.Q.value = q; g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(v, t + d * 0.28); g.gain.exponentialRampToValueAtTime(0.0005, t + d); s.connect(f).connect(g).connect(dest); s.start(t); }
function partition(o, qui) {
  const T = 0.3, A = [57, 60, 64], D = [62, 65, 69], G = [55, 59, 62], C = [60, 64, 67], F = [53, 57, 60], E = [56, 59, 64], acc = [A, A, D, D, G, G, C, C, F, F, D, D, E, E, A, E];
  const chant = [[76, 2], [77, 1], [76, 2], [72, 1], [74, 2], [77, 1], [81, 3], [79, 2], [77, 1], [74, 2], [71, 1], [76, 2], [79, 1], [84, 3], [81, 2], [79, 1], [77, 2], [81, 1], [77, 2], [74, 1], [69, 3], [71, 2], [74, 1], [80, 2], [76, 1], [81, 1], [76, 1], [72, 1], [71, 3]];
  if (qui === 0) { const f = o.filtre('bandpass', 620, 0.8), g = o.filtre('bandpass', 1250, 2.5); acc.forEach((a, m) => { const n = (m % 2 ? a[2] - 12 : a[0]) - 12; for (const d of [f, g]) o.osc('sawtooth', note(n) * 1.02, m * 3 * T, T * 0.8, d === f ? 0.8 : 0.35, { f1: note(n), att: 0.012, rel: 0.12, dest: d }); }); } // canard : la basse
  if (qui === 1) acc.forEach((a, m) => [0, 1, 2, 1, 2, 1].forEach((k, i) => { const t = (m * 3 + i * 0.5) * T, n = note(a[k] + 12); o.frappe('sine', n, t, 0.55, 0.5); o.frappe('sine', n * 2.76, t, 0.22, 0.14); o.frappe('triangle', n * 2, t, 0.3, 0.12); })); // cloche : les arpèges
  if (qui === 2) { const f = o.filtre('lowpass', 1500, 0.8); acc.forEach((a, m) => [1, 2].forEach((b) => a.forEach((n) => o.osc('sawtooth', note(n), (m * 3 + b) * T, T * 0.5, 0.2, { att: 0.015, rel: 0.06, dest: f })))); } // klaxon : les accords
  if (qui === 3) for (let m = 0; m < 16; m += 2) { const a = acc[m], b = acc[m + 1]; [a[0] + 12, a[2]].forEach((n, i) => { const n2 = i ? b[2] : b[0] + 12; for (const [q, l] of n === n2 ? [[n, 6]] : [[n, 3]]) o.osc('triangle', note(q), m * 3 * T, l * T, 0.4, { att: 0.16, rel: 0.25, vib: 3, vibF: 5 }); if (n !== n2) o.osc('triangle', note(n2), (m + 1) * 3 * T, 3 * T, 0.4, { att: 0.16, rel: 0.25, vib: 3, vibF: 5 }); }); } // hibou : les notes tenues
  if (qui === 4) { let t = 0; for (const [n, l] of chant) { if (t + l <= 48) { o.osc('sine', note(n), t * T, l * T * 0.94, 0.7, { att: 0.035, rel: 0.1, vib: 5, vibF: 5.5 }); o.osc('triangle', note(n) * 2, t * T, l * T * 0.94, 0.1, { att: 0.035, rel: 0.1 }); o.bruit(t * T, 0.06, 0.06, 'bandpass', note(n) * 2, 2); } t += l; } } // ocarina : la mélodie
  if (qui === 5) acc.forEach((a, m) => { if (m % 2) [[2, 0], [1, 0.5], [2, 1], [0, 1.5], [2, 2]].forEach(([k, b]) => { const t = (m * 3 + b) * T; o.osc('sine', note(a[k] + 24), t, T * 0.42, 0.5, { att: 0.02, rel: 0.06, vib: 14, vibF: 22 }); o.bruit(t, 0.05, 0.05, 'bandpass', 4200, 2); }); else if (m % 4 === 0) o.osc('sine', note(a[2] + 24), m * 3 * T, T * 1.6, 0.35, { att: 0.05, rel: 0.2, vib: 20, vibF: 20 }); }); // sifflet : les réponses
  if (qui === 'T') for (let m = 0; m < 16; m++) { o.frappe('sine', 66, m * 3 * T, 0.26, 1); o.bruit(m * 3 * T, 0.04, 0.35, 'lowpass', 900); for (const b of [1, 2]) { o.bruit((m * 3 + b) * T, 0.09, 0.28, 'highpass', 5200); o.frappe('triangle', 210, (m * 3 + b) * T, 0.06, 0.14); } if (m % 8 === 7) for (let i = 0; i < 6; i++) o.bruit((m * 3 + i * 0.5) * T, 0.07, 0.2 + i * 0.05, 'bandpass', 1900, 0.8); }
}

export async function initAudio() {
  if (ctx) { await ctx.resume(); return ctx; }
  ctx = new (window.AudioContext || window.webkitAudioContext)();
  ctx.resume();
  const comp = ctx.createDynamicsCompressor(); comp.threshold.value = -14; comp.ratio.value = 4;
  maitre = ctx.createGain(); maitre.gain.value = 0.9; maitre.connect(comp).connect(ctx.destination);
  ambiance = ctx.createGain(); ambiance.gain.value = volAmb; ambiance.connect(maitre);
  musique = ctx.createGain(); musique.gain.value = volMus; musique.connect(comp);
  reverb = ctx.createConvolver();
  const ir = ctx.createBuffer(2, ctx.sampleRate * 1.6, ctx.sampleRate);
  for (let k = 0; k < 2; k++) { const x = ir.getChannelData(k); for (let i = 0; i < x.length; i++) x[i] = (Math.random() * 2 - 1) * (1 - i / x.length) ** 4; }
  reverb.buffer = ir; reverbEnvoi = ctx.createGain(); reverbEnvoi.gain.value = 0.22; reverbEnvoi.connect(reverb).connect(maitre);
  await Promise.all(Object.entries(RECETTES).map(async ([k, [d, f]]) => {
    try { if (!MP3.has(k)) throw 0; const r = await fetch(`sons/${k}.mp3`); if (!r.ok) throw 0; tampons[k] = await ctx.decodeAudioData(await r.arrayBuffer()); enregistres.add(k); } catch { tampons[k] = await rendre(d, f); } // son de secours synthétisé
  }));
  return ctx;
}
export const contexte = () => ctx;
export function volume(v) { if (maitre) maitre.gain.setTargetAtTime(v, ctx.currentTime, 0.03); }

// Une source placée dans l'espace : direction (HRTF), distance, obstacles, devant/derrière.
export class Source {
  constructor(x, y, z, { ref = 2, pente = 1.15, gain = 1, rev = 1, portee = 0 } = {}) {
    this.portee = portee;
    this.x = x; this.y = y; this.z = z;
    this.entree = ctx.createGain(); this.entree.gain.value = gain;
    this.filtre = ctx.createBiquadFilter(); this.filtre.type = 'lowpass'; this.filtre.frequency.value = 18000;
    const p = this.pan = ctx.createPanner();
    p.panningModel = 'HRTF'; p.distanceModel = 'inverse'; p.refDistance = ref; p.rolloffFactor = pente;
    this.prox = ctx.createGain(); this.prox.gain.value = portee ? 0 : 1; this.entree.connect(this.prox).connect(this.filtre).connect(p).connect(portee ? ambiance : maitre);
    this.rev = ctx.createGain(); this.rev.gain.value = 0.5 * rev; if (!portee) p.connect(this.rev).connect(reverbEnvoi);
    this.placer(x, z, y); sources.add(this);
  }
  placer(x, z, y = this.y) {
    this.x = x; this.y = y; this.z = z; const t = ctx.currentTime; for (const p of [this.pan, this.suiveur]) if (p)
    if (p.positionX) { p.positionX.setTargetAtTime(x, t, 0.03); p.positionY.setTargetAtTime(y, t, 0.03); p.positionZ.setTargetAtTime(z, t, 0.03); } else p.setPosition(x, y, z);
  }
  jouer(nom, { vitesse = 1, v = 1, boucle = false, quand = 0 } = {}) {
    const s = ctx.createBufferSource(), g = ctx.createGain(); s.buffer = typeof nom === 'string' ? tampons[nom] : nom; s.loop = boucle; s.playbackRate.value = vitesse; g.gain.value = v;
    if (boucle && enregistres.has(nom) && BOUCLES[nom]) [s.loopStart, s.loopEnd] = BOUCLES[nom];
    s.connect(g).connect(this.entree); s.start(ctx.currentTime + quand, boucle ? 0.2 + Math.random() * (s.buffer.duration - 0.6) : 0); this.son = s; return s;
  }
  couper() { try { this.son?.stop(); } catch { /* déjà arrêté */ } this.pan.disconnect(); this.entree.disconnect(); this.rev.disconnect(); sources.delete(this); }
}
// Son non placé (interface, ses propres pas)
export function direct(nom, v = 1, boucle = false, vitesse = 1) {
  const s = ctx.createBufferSource(), g = ctx.createGain(); s.buffer = tampons[nom]; s.loop = boucle; s.playbackRate.value = vitesse; g.gain.value = v; s.connect(g).connect(maitre); s.start(); return s;
}
export function oreilles(x, y, z, cap) {
  const l = ctx.listener, t = ctx.currentTime, fx = -Math.sin(cap), fz = -Math.cos(cap);
  if (l.positionX) {
    l.positionX.setTargetAtTime(x, t, 0.015); l.positionY.setTargetAtTime(y, t, 0.015); l.positionZ.setTargetAtTime(z, t, 0.015);
    l.forwardX.setTargetAtTime(fx, t, 0.015); l.forwardY.value = 0; l.forwardZ.setTargetAtTime(fz, t, 0.015); l.upX.value = 0; l.upY.value = 1; l.upZ.value = 0;
  } else { l.setPosition(x, y, z); l.setOrientation(fx, 0, fz, 0, 1, 0); }
}
// Étouffe ce qui est derrière un obstacle, et un peu ce qui est dans le dos :
// c'est ce qui permet de distinguer devant et derrière en tournant la tête.
export function etouffer(x, z, cap, obstacles) {
  const fx = -Math.sin(cap), fz = -Math.cos(cap);
  for (const s of sources) {
    const dx = s.x - x, dz = s.z - z, d = Math.hypot(dx, dz) || 1;
    const dos = Math.max(0, -(dx * fx + dz * fz) / d);
    let murs = 0;
    for (const o of obstacles) {
      if (!o.haut) continue;
      const k = ((o.x - x) * dx + (o.z - z) * dz) / (d * d);
      if (k <= 0 || k >= 1) continue;
      if (Math.hypot(x + dx * k - o.x, z + dz * k - o.z) < o.r * 0.85 && Math.hypot(s.x - o.x, s.z - o.z) > o.r) murs++;
    }
    if (s.portee) { const k = Math.max(0, 1 - d / s.portee); s.prox.gain.setTargetAtTime(k * k * (3 - 2 * k), ctx.currentTime, 0.15); } // silence complet au-delà de la portée
    const f = 17000 * (1 - 0.72 * dos * Math.min(1, d / 3)) / (1 + murs * 2.2) / (1 + d / 70);
    s.filtre.frequency.setTargetAtTime(Math.max(700, f), ctx.currentTime, 0.06);
  }
}

// Les ambiances s'effacent quand quelqu'un appelle : l'oreille n'a qu'une chose à suivre.
export function volumeAmbiance(v) { volAmb = v; if (ctx) ambiance.gain.setTargetAtTime(v, ctx.currentTime, 0.1); }
export function effacer(duree = 2.2) { const t = ctx.currentTime, g = ambiance.gain; g.cancelScheduledValues(t); g.setTargetAtTime(volAmb * 0.12, t, 0.08); g.setTargetAtTime(volAmb, t + duree, 0.6); const u = musique.gain; u.cancelScheduledValues(t); u.setTargetAtTime(volMus * 0.22, t, 0.08); u.setTargetAtTime(volMus, t + duree, 0.5); }
export function volumeMusique(v) { volMus = v; if (ctx) musique.gain.setTargetAtTime(v, ctx.currentTime, 0.1); }
export function niveau(noeud) { const a = ctx.createAnalyser(), b = new Float32Array(256); a.fftSize = 256; noeud.connect(a); return () => { a.getFloatTimeDomainData(b); let m = 0; for (const v of b) m = Math.max(m, Math.abs(v)); return m; }; }

// L'eau renvoie davantage le son que le brouillard
export function lieu(monde) { if (ctx) reverbEnvoi.gain.setTargetAtTime(monde === 'abysse' ? 0.5 : 0.22, ctx.currentTime, 0.2); }
// Petits extraits de voix (bocal, voleur de voix) : 12 kHz, 8 bits logarithmiques, en texte
const F = 12000, MU = 255;
export function coder(x, sr) { const p = sr / F, n = Math.floor(x.length / p), o = new Uint8Array(n); let m = 0.05; for (const v of x) m = Math.max(m, Math.abs(v)); for (let i = 0; i < n; i++) { let a = 0, c = 0; for (let k = Math.floor(i * p); k < (i + 1) * p && k < x.length; k++) { a += x[k]; c++; } a = a / (c || 1) / m * 0.9; o[i] = Math.round((Math.sign(a) * Math.log(1 + MU * Math.abs(a)) / Math.log(1 + MU) + 1) * 127.5); } let t = ''; for (let i = 0; i < n; i += 8000) t += String.fromCharCode(...o.subarray(i, i + 8000)); return btoa(t); }
export function decoder(t) { const b = atob(t), n = b.length; if (!n || n > F * 6) return null; const a = ctx.createBuffer(1, n, F), x = a.getChannelData(0); for (let i = 0; i < n; i++) { const v = b.charCodeAt(i) / 127.5 - 1; x[i] = Math.sign(v) * ((1 + MU) ** Math.abs(v) - 1) / MU; } return a; }
// Écoute continue de son propre micro : `prendre(s)` rend les dernières secondes
export function carnet(noeud) { const sr = ctx.sampleRate, n = sr * 4, r = new Float32Array(n); let k = 0; const p = ctx.createScriptProcessor(2048, 1, 1), z = ctx.createGain(); z.gain.value = 0; noeud.connect(p); p.connect(z).connect(maitre); p.onaudioprocess = (e) => { const x = e.inputBuffer.getChannelData(0); for (let i = 0; i < x.length; i++) r[(k + i) % n] = x[i]; k += x.length; }; return { prendre(s) { const l = Math.min(Math.floor(s * sr), k, n), o = new Float32Array(l); for (let i = 0; i < l; i++) o[i] = r[(k - l + i + n * 8) % n]; return coder(o, sr); }, couper() { p.disconnect(); } }; }

// Les parties tournent toutes en même temps, en silence ; se rapprocher les fait entendre, parfaitement calées.
export function orchestre() {
  const t0 = ctx.currentTime + 0.15, l = [], lancer = (nom, sortie) => { const s = ctx.createBufferSource(), g = ctx.createGain(); s.buffer = tampons[nom]; s.loop = true; g.gain.value = 0; s.connect(g).connect(sortie); s.start(t0); let v = -1; const x = { g, regler(k, f = 1) { if (k === v) return; v = k; g.gain.setTargetAtTime(k * f, ctx.currentTime, k ? 0.5 : 0.25); }, couper() { try { s.stop(); } catch { /* déjà arrêté */ } g.disconnect(); } }; l.push(x); return x; };
  const VOL = [0.62, 0.17, 0.34, 0.18, 0.19, 0.11], tb = lancer('orchT', musique);
  return { partie(i, src) { let sortie = musique, p = null; if (src) { p = ctx.createPanner(); p.panningModel = 'HRTF'; p.distanceModel = 'inverse'; p.refDistance = 5; p.rolloffFactor = 1.1; p.connect(musique); sortie = p; src.suiveur = p; src.placer(src.x, src.z); } const x = lancer('orch' + i, sortie); return { regler: (k) => x.regler(k, VOL[i]) }; }, tambour(k) { tb.regler(k, 0.36); }, couper() { l.forEach((x) => x.couper()); } };
}

const dernier = {}; export function pas(sol) { let k; do k = Math.floor(Math.random() * 5); while (k === dernier[sol]); dernier[sol] = k; return sol + k; }
