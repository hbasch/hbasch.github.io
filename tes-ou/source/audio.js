// Tous les sons sont synthétisés : aucun fichier audio à charger.
const SR = 44100;
export const INSTRUMENTS = [
  { cle: 'canard', nom: 'Canard', verbe: 'fait coin-coin' },
  { cle: 'cloche', nom: 'Cloche de vache', verbe: 'sonne sa cloche' },
  { cle: 'klaxon', nom: 'Klaxon', verbe: 'klaxonne' },
  { cle: 'hibou', nom: 'Hibou', verbe: 'hulule' },
  { cle: 'ocarina', nom: 'Ocarina', verbe: "joue de l'ocarina" },
  { cle: 'sifflet', nom: 'Sifflet', verbe: 'siffle' },
];

let ctx, maitre, ambiance, reverb, reverbEnvoi, volAmb = 0.5;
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

// Même volume perçu pour tous les sons enregistrés
function egaliser(b) { let m = 0, e = 0, n = 0; const x = b.getChannelData(0); for (const v of x) { const a = Math.abs(v); m = Math.max(m, a); if (a > 0.01) { e += v * v; n++; } } const g = Math.min(0.95 / (m || 1), 0.2 / (Math.sqrt(e / (n || 1)) || 1)); for (let c = 0; c < b.numberOfChannels; c++) { const y = b.getChannelData(c); for (let i = 0; i < y.length; i++) y[i] *= g; } return b; }
const note = (n) => 440 * 2 ** ((n - 69) / 12);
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
  herbe: [0.16, (o) => o.bruit(0, 0.15, 0.5, 'bandpass', 900, 0.7)],
  gravier: [0.2, (o) => { for (let i = 0; i < 7; i++) o.bruit(i * 0.018, 0.05, 0.3 + Math.random() * 0.5, 'bandpass', 2200 + Math.random() * 2500, 1.5); }],
  eau: [0.4, (o) => { o.bruit(0, 0.35, 0.5, 'bandpass', 900, 0.8); o.osc('sine', 500, 0.05, 0.12, 0.4, { f1: 1200 }); }],
  retrouve: [1.1, (o) => [72, 76, 79, 84].forEach((n, i) => { o.frappe('triangle', note(n), i * 0.09, 0.7, 0.4); o.frappe('sine', note(n) * 2, i * 0.09, 0.4, 0.2); })],
  fini: [2.6, (o) => [[0, 60], [0, 67], [0.2, 72], [0.4, 76], [0.6, 79], [0.95, 77], [1.15, 79], [1.35, 84], [1.35, 76], [1.35, 72]].forEach(([t, n]) => { o.osc('sawtooth', note(n), t, t > 1.3 ? 1.1 : 0.22, 0.25, { dest: o.filtre('lowpass', 2500), vib: 5 }); })],
};

export async function initAudio() {
  if (ctx) { await ctx.resume(); return ctx; }
  ctx = new (window.AudioContext || window.webkitAudioContext)();
  ctx.resume();
  const comp = ctx.createDynamicsCompressor(); comp.threshold.value = -14; comp.ratio.value = 4;
  maitre = ctx.createGain(); maitre.gain.value = 0.9; maitre.connect(comp).connect(ctx.destination);
  ambiance = ctx.createGain(); ambiance.gain.value = volAmb; ambiance.connect(maitre);
  reverb = ctx.createConvolver();
  const ir = ctx.createBuffer(2, ctx.sampleRate * 1.6, ctx.sampleRate);
  for (let k = 0; k < 2; k++) { const x = ir.getChannelData(k); for (let i = 0; i < x.length; i++) x[i] = (Math.random() * 2 - 1) * (1 - i / x.length) ** 4; }
  reverb.buffer = ir; reverbEnvoi = ctx.createGain(); reverbEnvoi.gain.value = 0.22; reverbEnvoi.connect(reverb).connect(maitre);
  await Promise.all(Object.entries(RECETTES).map(async ([k, [d, f]]) => {
    try { const r = await fetch(`sons/${k}.mp3`); if (!r.ok) throw 0; tampons[k] = egaliser(await ctx.decodeAudioData(await r.arrayBuffer())); } catch { tampons[k] = await rendre(d, f); } // son de secours synthétisé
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
    this.x = x; this.y = y; this.z = z; const p = this.pan, t = ctx.currentTime;
    if (p.positionX) { p.positionX.setTargetAtTime(x, t, 0.03); p.positionY.setTargetAtTime(y, t, 0.03); p.positionZ.setTargetAtTime(z, t, 0.03); } else p.setPosition(x, y, z);
  }
  jouer(nom, { vitesse = 1, v = 1, boucle = false, quand = 0 } = {}) {
    const s = ctx.createBufferSource(), g = ctx.createGain(); s.buffer = tampons[nom]; s.loop = boucle; s.playbackRate.value = vitesse; g.gain.value = v;
    s.connect(g).connect(this.entree); s.start(ctx.currentTime + quand, boucle ? Math.random() * s.buffer.duration : 0); this.son = s; return s;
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
export function effacer(duree = 2.2) { const t = ctx.currentTime, g = ambiance.gain; g.cancelScheduledValues(t); g.setTargetAtTime(volAmb * 0.12, t, 0.08); g.setTargetAtTime(volAmb, t + duree, 0.6); }
export function niveau(noeud) { const a = ctx.createAnalyser(), b = new Float32Array(256); a.fftSize = 256; noeud.connect(a); return () => { a.getFloatTimeDomainData(b); let m = 0; for (const v of b) m = Math.max(m, Math.abs(v)); return m; }; }
