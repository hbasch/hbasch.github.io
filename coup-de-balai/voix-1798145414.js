// Chat vocal : une liaison audio directe entre chaque paire de joueurs. Le volume est réglé par le jeu selon la distance.
let peer = null, flux_ = null, muet = false, silence = null; const appels = new Map();
// sans micro, on envoie une piste muette : la liaison existe quand même, et on entend les autres
const sortie = () => flux_ || (silence ??= (() => { const ac = new AudioContext(), d = ac.createMediaStreamDestination(), o = ac.createOscillator(), g = ac.createGain(); g.gain.value = 0; o.connect(g).connect(d); o.start(); return d.stream; })());
function brancher(c) { const e = { call: c, el: new Audio(), ok: false }; e.el.autoplay = true; appels.set(c.peer, e); c.on('stream', s => { e.el.srcObject = s; e.ok = true; e.el.play().catch(() => { }); }); const fin = () => { if (appels.get(c.peer) == e) appels.delete(c.peer); e.el.srcObject = null; }; c.on('close', fin); c.on('error', fin); }
export function init(p) { if (peer == p) return; peer = p; appels.clear(); p.on('call', c => { appels.get(c.peer)?.call.close(); c.answer(sortie()); brancher(c); }); }
// chacun appelle ceux dont l'identifiant est plus grand que le sien : une seule liaison par paire
export function relier(ids) { if (!peer?.id) return; for (const id of ids) if (id && id != peer.id && !appels.has(id) && peer.id < id) { try { brancher(peer.call(id, sortie())); } catch { } } }
export async function micro() { flux_ = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true } }); const t = flux_.getAudioTracks()[0]; t.enabled = !muet; for (const e of appels.values()) e.call.peerConnection?.getSenders().find(s => s.track?.kind == 'audio')?.replaceTrack(t); return true; }
export const couper = () => { muet = !muet; flux_?.getAudioTracks().forEach(t => t.enabled = !muet); return muet; };
export function volumes(f) { for (const [id, e] of appels) { const v = Math.max(0, Math.min(1, f(id))); if (Math.abs(e.el.volume - v) > .02) e.el.volume = v; } }
export const etat = () => ({ micro: !!flux_, muet, liens: [...appels.values()].filter(e => e.ok).length, appels });
export function fermer() { appels.forEach(e => { try { e.call.close(); } catch { } }); appels.clear(); peer = null; }
export const flux = () => flux_;
