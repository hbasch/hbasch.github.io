/* L'air de la ville : deux airs par ville (journée et soir), les bruits de la place et quelques bruitages (chat, clochette, caisse, cadeau).
   Les airs sont faits avec Gemini (outils/musique), les bruits viennent du jeu d'origine (../assets). Tout se charge au premier toucher, une fois la ville affichée.
   Tout se tait quand la page est cachée, et baisse sous la voix d'un habitant. Pendant que le micro écoute, le son baisse sans se couper (demande de l'utilisateur, 30/12) : à BAS, il reste sous le seuil de voix du micro. */
import { contexte, silence, traduire } from './interface.js';
const $ = s => document.querySelector(s), lire = k => { try { return localStorage.getItem(k); } catch (e) { return null; } }, ecrire = (k, v) => { try { localStorage.setItem(k, v); } catch (e) { /* navigation privée */ } };
/* un lecteur pour l'air de la journée, un pour celui du soir : le fichier suit la ville ; plus bas pendant une discussion */
const MUSIQUE = { jour: {}, soir: {} }, FORT = .16, PARLE = .1, VIDE = '../assets/musique/silence.mp3', fichier = f => `../assets/musique/${f}.mp3`;
/* ces fichiers sont très doux : à ces volumes, ils restent environ 10 dB sous la musique */
const COUCHES = { ambiance: { v: .9 }, marche: { v: .35 }, fontaine: { v: 1.6 } }, BRUITS = { miaou: 1, ronron: 2, clochette: .15, caisse: 1.3, cadeau: 1.6 };
/* où coule l'eau, et avec quelle force */
export const FONTAINES = { edimbourg: [.2, .8, 1], paris: [-3.2, .6, .45], istanbul: [5, 2.6, .6], perouse: [.3, 2.3, 1], suzhou: [0, 7.6, .5], riviere: [0, 6, 1] };
const BAS = .3;
let etat = null, sansMusique = (lire('chatter_musique') ?? (silence() ? '0' : '1')) === '0', pret = false; const tampons = {};
const tampon = nom => tampons[nom] = tampons[nom] || fetch(`../assets/sons/${nom}.mp3`).then(r => r.arrayBuffer()).then(a => new Promise((ok, non) => contexte().decodeAudioData(a, ok, non))).catch(() => null);
const vers = (g, v) => { const t = contexte().currentTime; g.gain.setTargetAtTime(v, t, v ? .6 : .3); };

/* un <audio> par lecteur, branché sur le contexte : sur iPhone, le volume d'un <audio> seul ne se règle pas. Il faut qu'il ait joué une fois pendant un toucher : celui qui ne sert pas tout de suite joue un silence, et son vrai fichier ne se charge que quand il en faut un */
function lecteur(m, f) { const c = contexte(); m.a = Object.assign(new Audio(), { crossOrigin: 'anonymous', src: f ? fichier(f) : VIDE }); m.f = f; m.a.loop = true; m.g = c.createGain(); m.g.gain.value = 0; c.createMediaElementSource(m.a).connect(m.g).connect(c.destination); m.a.play().catch(() => {}); }
function jouer(m, f, v) {
  /* changement de ville : l'air d'avant s'efface d'abord, le nouveau se charge ensuite */
  if (v && m.f !== f) { if (m.voulu) { m.voulu = 0; m.libre = Date.now() + 1000; vers(m.g, 0); return; } if (Date.now() < (m.libre || 0)) return; clearTimeout(m.h); m.f = f; m.a.src = fichier(f); }
  if (v && m.a.paused) m.a.play().catch(() => {});
  if (m.voulu === v) return; m.voulu = v; vers(m.g, v); clearTimeout(m.h); if (!v) m.h = setTimeout(() => m.a.pause(), 1600);
}
/* une boucle sans trou : on saute le silence que le mp3 ajoute au début et à la fin */
async function couche(nom, q) { q.charge = true; const b = await tampon(nom); if (!b) return; const d = b.getChannelData(0), n = d.length; let i = 0, j = n - 1; while (i < n / 4 && Math.abs(d[i]) < 2e-4) i++; while (j > n * .75 && Math.abs(d[j]) < 2e-4) j--; const c = contexte(), s = c.createBufferSource(); s.buffer = b; s.loop = true; s.loopStart = i / b.sampleRate; s.loopEnd = (j + 1) / b.sampleRate; q.g = c.createGain(); q.g.gain.value = 0; s.connect(q.g).connect(c.destination); s.start(0, s.loopStart); }
function regler() {
  const c = contexte(); if (!pret || !etat || c?.state !== 'running') return; const e = etat(), la = !document.hidden, bas = e.ecoute ? BAS : 1, m = la && !sansMusique && e.cite && (e.soir ? 'soir' : 'jour');
  for (const k in MUSIQUE) jouer(MUSIQUE[k], `${e.cite}-${k}`, k === m ? (e.parle ? PARLE : FORT) * Math.min(bas, e.voix ? .4 : 1) : 0);
  const f = FONTAINES[e.ville], pres = f ? f[2] * Math.max(.12, Math.min(1, 1 - (Math.hypot(e.x - f[0], e.y - f[1]) - 2.5) / 9)) : 0;
  for (const [k, q] of Object.entries(COUCHES)) { const v = la && !silence() && !e.dedans ? q.v * (k === 'fontaine' ? pres : e.soir ? .45 : 1) * (e.parle ? .45 : 1) * bas : 0; if (!q.g) { if (v && !q.charge) couche(k, q); continue; } if (Math.abs((q.voulu ?? 0) - v) > .01 || !v && q.voulu) { q.voulu = v; vers(q.g, v); } }
}
export const ajuster = () => regler();
export function suivre(f) { etat = f; setInterval(regler, 400); document.addEventListener('visibilitychange', regler); }
/* au premier toucher : les navigateurs, l'iPhone surtout, n'acceptent le son qu'à ce moment-là */
function debloquer() { if (pret || !contexte()) return; pret = true; const e = etat?.(); for (const k in MUSIQUE) lecteur(MUSIQUE[k], !sansMusique && e?.cite && (k === 'soir') === !!e.soir ? `${e.cite}-${k}` : null); }
for (const g of ['pointerdown', 'pointerup', 'keydown']) addEventListener(g, debloquer);
/* un bruitage du jeu d'origine : le chat, la clochette d'un magasin, la caisse, un cadeau */
export async function bruit(nom) { const c = contexte(); if (silence() || c?.state !== 'running') return; const b = await tampon(nom); if (!b) return; const s = c.createBufferSource(), g = c.createGain(); g.gain.value = BRUITS[nom] || 1; s.buffer = b; s.connect(g).connect(c.destination); s.start(); }

/* le réglage « Musique » */
const bouton = $('#musique'), dire = () => { bouton.dataset.t = sansMusique ? 'musique_non' : 'musique_oui'; bouton.setAttribute('aria-pressed', !sansMusique); traduire(); }; dire();
bouton.onclick = () => { sansMusique = !sansMusique; ecrire('chatter_musique', sansMusique ? '0' : '1'); dire(); regler(); };
