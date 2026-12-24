// Son : bruitages enregistrés d'avance, trois ambiances et deux musiques qui se fondent l'une dans l'autre.
const ONE = ['bois0', 'bois1', 'bois2', 'metal0', 'metal1', 'metal2', 'email', 'casse0', 'casse1', 'chute', 'corde0', 'corde1', 'colle', 'prend', 'tourne', 'mouton0', 'mouton1', 'mouton2', 'aah0', 'aah1', 'aah2', 'hourra', 'ooh', 'klaxon', 'fusee', 'piano0', 'piano1', 'piano2', 'gagne', 'perdu', 'depart', 'debloque', 'role', 'boum', 'verre', 'pop', 'boing', 'siffle', 'abeilles', 'craque', 'canon', 'cogne'];
const LOOP = { jet: 2.4, moteur: 2, roule_pave: 4, roule_terre: 4, vent: 4, campagne: 8, marche: 8, musique_atelier: 64 * 60 / 126, musique_course: 64 * 60 / 204 };
let ac, bus, mus, fx, amb, B = {}, L = {}, mute = false, pan = () => 0; const lastT = {};
export const setPan = f => pan = f;
export function init() {
  if (ac) return ac.resume(); try {
    ac = new AudioContext(); const c = ac.createDynamicsCompressor(); c.threshold.value = -14; c.ratio.value = 5; c.release.value = .18; bus = ac.createGain(); bus.gain.value = .9; bus.connect(c).connect(ac.destination);
    mus = ac.createGain(); mus.gain.value = .5; fx = ac.createGain(); amb = ac.createGain(); amb.gain.value = .8; for (const g of [mus, fx, amb]) g.connect(bus);
    const get = async n => { const r = await fetch(`./son/${n}.mp3`); B[n] = await ac.decodeAudioData(await r.arrayBuffer()); };
    ONE.forEach(n => get(n).catch(() => { })); for (const n in LOOP) get(n).then(() => { const s = ac.createBufferSource(), g = ac.createGain(); s.buffer = B[n]; s.loop = true; s.loopStart = .15; s.loopEnd = .15 + LOOP[n]; g.gain.value = 0; s.connect(g).connect(n[1] == 'u' && n[0] == 'm' ? mus : n == 'marche' || n == 'campagne' || n == 'vent' ? amb : fx); s.start(0, .15); L[n] = { s, g, v: 0 }; }).catch(() => { });
  } catch { ac = null; }
}
export const toggle = () => { mute = !mute; if (bus) bus.gain.setTargetAtTime(mute ? 0 : .9, ac.currentTime, .05); return mute; };
export function play(n, v = 1, o = {}) { if (!ac || mute) return; if (Array.isArray(n)) n = n[Math.random() * n.length | 0]; const b = B[n]; if (!b) return; const t = ac.currentTime; if (t - (lastT[n] || 0) < (o.gap ?? .05)) return; lastT[n] = t; const s = ac.createBufferSource(), g = ac.createGain(), p = ac.createStereoPanner(); s.buffer = b; s.playbackRate.value = (o.rate || 1) * (1 + (Math.random() - .5) * (o.var ?? .1)); let k = v; if (o.p) { const q = pan(o.p); p.pan.value = q.x; k *= q.v; } g.gain.value = k; s.connect(g).connect(p).connect(fx); s.start(t + (o.wait || 0)); }
export function loop(n, v, r = 1, tc = .12) { const l = L[n]; if (!l) return; if (Math.abs(l.v - v) > .004) { l.v = v; l.g.gain.setTargetAtTime(v, ac.currentTime, tc); } if (Math.abs(l.s.playbackRate.value - r) > .004) l.s.playbackRate.setTargetAtTime(r, ac.currentTime, .1); }
export function restart(n) { const l = L[n]; if (!l) return; const s = ac.createBufferSource(); s.buffer = B[n]; s.loop = true; s.loopStart = .15; s.loopEnd = .15 + LOOP[n]; s.connect(l.g); try { l.s.stop(); } catch { } s.start(0, .15); l.s = s; }
const has = (...k) => ['bois0', 'bois1', 'bois2'], MAT = { baignoire: ['email'], caddie: ['metal0', 'metal1'], extincteur: ['metal2', 'metal0'], ventilateur: ['metal1'], moteur: ['metal2'], klaxon: ['metal0'], rouevelo: ['metal1', 'metal2'], nain: ['email'], tele: ['bois1', 'email'], piano: ['piano0', 'piano1', 'piano2'], matelas: ['chute'], fauteuil: ['chute', 'bois0'], canape: ['chute', 'bois0'], rouetracteur: ['chute'], rouebrouette: ['chute'] };
export const matiere = k => MAT[k] || has();
export const etat = () => ({ sons: Object.keys(B).length, attendus: ONE.length + Object.keys(LOOP).length, boucles: Object.keys(L).length, durees: Object.fromEntries(Object.keys(LOOP).map(n => [n, [B[n]?.duration, LOOP[n]]])) });
