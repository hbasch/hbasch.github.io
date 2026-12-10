import { riff as faireRiff, RANGS, rang, CORDES, NOMS, nouvelElo, synthese, debit, hasard } from './riff.js';
import { transcrire, noter, reduire, hauteur, memeNote } from './ecoute.js';
const $ = (s) => document.querySelector(s), q = new URLSearchParams(location.search), BASE = window.MEDIATOR || {};
const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`), alea = () => Math.floor(Math.random() * 2 ** 31);
const PALIERS = [['Facile', 650], ['Moyen', 1250], ['Dur', 1850]], LECTURE = 45;

// ---------- Joueur (gardé dans ce navigateur) ----------
const neuf = () => ({ id: crypto.randomUUID(), secret: crypto.randomUUID(), pseudo: '', pays: '', elo: 900, n: 0, hist: [], latence: null, jours: {}, file: [] });
let J; try { J = { ...neuf(), ...JSON.parse(localStorage.getItem('mediator') || '{}') }; } catch { J = neuf(); }
const garder = () => { try { localStorage.setItem('mediator', JSON.stringify(J)); } catch { /* stockage indisponible */ } };
garder();
const jour = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
const classe = () => J.n >= 5;

// ---------- Classement en ligne (Supabase) ----------
const enLigne = () => !!(BASE.url && BASE.cle);
async function rpc(f, a) { const r = await fetch(`${BASE.url}/rest/v1/rpc/mediator_${f}`, { method: 'POST', headers: { apikey: BASE.cle, Authorization: `Bearer ${BASE.cle}`, 'Content-Type': 'application/json' }, body: JSON.stringify(a) }); if (!r.ok) throw new Error((await r.text()).slice(0, 200)); const t = await r.text(); return t ? JSON.parse(t) : null; }
async function inscrire() { if (enLigne() && J.pseudo) await rpc('inscrire', { p_id: J.id, p_secret: J.secret, p_pseudo: J.pseudo, p_pays: J.pays }); }
async function envoyer(p) { if (!enLigne() || !J.pseudo) return; try { await rpc('jouer', { p_id: J.id, p_secret: J.secret, ...p }); } catch (e) { console.warn('envoi', e.message); } }

// ---------- Audio ----------
let ctx, flux, micNoeud, micNom = ''; const MIC = { blocs: [], n: 0, t0: 0, enreg: false, niveau: 0, anneau: new Float32Array(8192), a: 0 };
async function audio() { ctx ||= new AudioContext({ latencyHint: 'interactive' }); await ctx.resume(); return ctx; }
async function micro(appareil) {
  await audio(); if (flux && !appareil) return true;
  flux?.getTracks().forEach((t) => t.stop()); micNoeud?.disconnect();
  flux = await navigator.mediaDevices.getUserMedia({ audio: { deviceId: appareil ? { exact: appareil } : undefined, echoCancellation: false, noiseSuppression: false, autoGainControl: false, channelCount: 1 } });
  micNom = flux.getAudioTracks()[0].label;
  const s = ctx.createMediaStreamSource(flux), z = ctx.createGain(); z.gain.value = 0;
  const recu = (t, x) => { let m = 0; for (const v of x) { m = Math.max(m, Math.abs(v)); MIC.anneau[MIC.a++ & 8191] = v; } MIC.niveau = Math.max(m, MIC.niveau * 0.97); if (MIC.enreg) { if (!MIC.blocs.length) MIC.t0 = t; MIC.blocs.push(x); MIC.n += x.length; } };
  try {
    ctx.prise ||= ctx.audioWorklet.addModule('data:text/javascript,' + encodeURIComponent(`registerProcessor('prise',class extends AudioWorkletProcessor{process(i){const c=i[0][0];if(c)this.port.postMessage([currentTime,c.slice()]);return true}})`)); await ctx.prise;
    micNoeud = new AudioWorkletNode(ctx, 'prise', { numberOfOutputs: 1 }); micNoeud.port.onmessage = ({ data: [t, x] }) => recu(t, x);
  } catch { // page ouverte en double-clic : certains navigateurs bloquent la méthode moderne
    micNoeud = ctx.createScriptProcessor(1024, 1, 1); micNoeud.onaudioprocess = (e) => recu(e.playbackTime - 2048 / ctx.sampleRate, e.inputBuffer.getChannelData(0).slice());
  }
  s.connect(micNoeud).connect(z).connect(ctx.destination);
  return true;
}
function prise(depuis, duree) { // extrait de l'enregistrement, calé sur l'horloge audio
  const y = new Float32Array(Math.ceil(duree * ctx.sampleRate)); let p = Math.round((MIC.t0 - depuis) * ctx.sampleRate);
  for (const b of MIC.blocs) { if (p + b.length > 0 && p < y.length) for (let i = 0; i < b.length; i++) if (p + i >= 0 && p + i < y.length) y[p + i] = b[i]; p += b.length; } return y;
}
function clic(t, fort) { const o = ctx.createOscillator(), g = ctx.createGain(); o.frequency.value = fort ? 6200 : 5000; g.gain.setValueAtTime(fort ? 0.35 : 0.22, t); g.gain.exponentialRampToValueAtTime(0.0005, t + 0.045); o.connect(g).connect(ctx.destination); o.start(t); o.stop(t + 0.05); return o; }
function jouerSon(x, t) { const b = ctx.createBuffer(1, x.length, ctx.sampleRate), s = ctx.createBufferSource(), g = ctx.createGain(); b.copyToChannel(x, 0); s.buffer = b; g.gain.value = 0.8; s.connect(g).connect(ctx.destination); s.start(t); return s; }

// ---------- Tablature ----------
const CO = { bon: '#16794c', avance: '#a35a00', retard: '#a35a00', faux: '#c22a2a', oubli: '#c22a2a' };
function tablature(r, etats) {
  const L = 1080, H = 218, x0 = 46, X = (t) => x0 + 26 + (t % 8) / 8 * (L - x0 - 34), Y = (c) => 34 + (5 - c) * 20; let o = '';
  for (let g = 0; g < 2; g++) {
    o += `<g transform="translate(0 ${g * H})">`;
    for (let c = 0; c < 6; c++) o += `<path d="M${x0} ${Y(c)}H${L}" stroke="#8d8896"/><text x="${x0 - 8}" y="${Y(c) + 5}" text-anchor="end" font-size="14" fill="#5d5768">${NOMS[c]}</text>`;
    for (const t of [0, 4, 8]) { const x = t === 0 ? x0 : t === 8 ? L : X(4) - 17; o += `<path d="M${x} ${Y(5)}V${Y(0)}" stroke="#241f2e" stroke-width="${t === 8 && g ? 5 : 1.5}"/>`; }
    o += `<rect class="tete" data-g="${g}" x="0" y="14" width="3" height="172" fill="#d1336b" opacity="0"/>`;
    const ns = r.notes.map((n, i) => ({ ...n, i })).filter((n) => Math.floor(n.t / 8) === g);
    ns.forEach((n, k) => {
      const x = X(n.t), y = Y(n.corde), e = etats?.[n.i]?.etat, c = CO[e] || '#241f2e', l = String(n.frette).length * 10 + 7, suiv = ns[k + 1], prec = ns[k - 1];
      o += `<rect x="${x - l / 2}" y="${y - 10}" width="${l}" height="20" fill="#fff"/>`;
      if (e === 'faux' || e === 'oubli') o += `<rect x="${x - l / 2 - 2}" y="${y - 12}" width="${l + 4}" height="24" fill="${e === 'faux' ? c : 'none'}" stroke="${c}" stroke-width="2"/>`;
      o += `<text data-n="${n.i}" x="${x}" y="${y + 6}" text-anchor="middle" font-size="19" font-weight="700" fill="${e === 'faux' ? '#fff' : c}">${n.frette}</text>`;
      if (e === 'avance' || e === 'retard') o += `<path d="M${x + (e === 'avance' ? -l / 2 - 2 : l / 2 + 2)} ${y - 6}l${e === 'avance' ? -8 : 8} 6l${e === 'avance' ? 8 : -8} 6z" fill="${c}"/>`;
      // rythme sous la portée : hampes et barres
      const d = n.d, bat = Math.floor(n.t), lie = suiv && Math.floor(suiv.t) === bat, lieP = prec && Math.floor(prec.t) === bat, y1 = 152, y2 = 180;
      o += `<path d="M${x} ${d >= 2 ? y1 + 12 : y1}V${y2}" stroke="#241f2e" stroke-width="2"/>`;
      if (lie) { o += `<path d="M${x} ${y2}H${X(suiv.t)}" stroke="#241f2e" stroke-width="5"/>`; if (d <= 0.26) o += `<path d="M${x} ${y2 - 9}H${X(suiv.t)}" stroke="#241f2e" stroke-width="5"/>`; } else if (!lieP && d < 1) o += `<path d="M${x} ${y2}h9" stroke="#241f2e" stroke-width="4"/>` + (d < 0.3 ? `<path d="M${x} ${y2 - 8}h9" stroke="#241f2e" stroke-width="4"/>` : '');
      if ([0.75, 1.5, 3].includes(d)) o += `<circle cx="${x + 7}" cy="${y2 - 13}" r="2.4" fill="#241f2e"/>`;
    });
    for (let b = 0; b < 8; b++) o += `<text x="${X(b)}" y="206" text-anchor="middle" font-size="13" fill="#5d5768">${b % 4 + 1}</text>`;
    o += '</g>';
  }
  $('#tab').innerHTML = `<svg viewBox="0 0 ${L + 4} ${H * 2}" role="img" aria-label="Tablature du riff" font-family="Archivo Narrow, sans-serif">${o}</svg>`; tablature.X = X;
}

// ---------- Une épreuve ----------
let E = null; // { mode, r, phase, ... }
const minuteries = new Set(); const plusTard = (f, ms) => { const t = setTimeout(() => { minuteries.delete(t); f(); }, ms); minuteries.add(t); };
function arreter() { minuteries.forEach(clearTimeout); minuteries.clear(); clearInterval(E?.compte); cancelAnimationFrame(E?.anim); E?.sons?.forEach((s) => { try { s.stop(); } catch { /* déjà fini */ } }); if (E) E.sons = []; MIC.enreg = false; }
const TITRE = { classe: 'Classé', jour: 'Défi du jour', libre: 'Entraînement', duel: 'Duel', demo: 'Démo' };
async function ouvrir(mode, o = {}) {
  if (mode !== 'demo') { try { await micro(); } catch { return dire("Le navigateur refuse l'accès au micro. Autorise-le dans la barre d'adresse, puis réessaie."); } } else await audio();
  arreter(); let g = o.graine ?? alea(), c = o.cible;
  if (mode === 'classe') { if (!J.attente) J.attente = { g, c: Math.max(350, Math.min(2500, Math.round(J.elo + (Math.random() - 0.4) * 140))) }; ({ g, c } = J.attente); garder(); }
  if (mode === 'jour') { c = PALIERS[o.palier][1]; g = +jour().replaceAll('-', '') * 10 + o.palier; }
  E = { mode, o, r: faireRiff(g, c), sons: [], ecoutes: 0 }; presenter();
}
function presenter() {
  arreter(); ecran('epreuve'); E.phase = 'lecture'; E.res = null; const r = E.r; tablature(r);
  $('#mode').textContent = TITRE[E.mode]; $('#infos').innerHTML = `<span><b>${r.diff}</b> difficulté</span><span><b>${r.tempo}</b> bpm</span><span><b>${r.style}</b>${r.pos ? `, case ${r.pos}` : ', cordes à vide'}</span>`;
  $('#resultat').hidden = true; $('#actions').hidden = false; $('#annonceE').textContent = E.mode === 'duel' ? `${E.o.nom} te défie sur ce riff.` : '';
  $('#ecouter').hidden = false; $('#ecouter').disabled = false; $('#pret').hidden = false; $('#pret').textContent = E.mode === 'demo' ? 'Lancer la démo' : 'Je joue'; $('#stop').hidden = true;
  if (['classe', 'jour', 'duel'].includes(E.mode)) { let s = LECTURE; const m = () => { $('#gros').textContent = s; $('#grosL').textContent = 'secondes pour lire le riff'; if (s-- <= 0) { clearInterval(E.compte); depart(); } }; m(); E.compte = setInterval(m, 1000); } else { $('#gros').textContent = ''; $('#grosL').textContent = 'Prends ton temps'; }
}
async function ecouter() {
  await audio(); if (E.phase !== 'lecture') return; const limite = ['classe', 'jour', 'duel'].includes(E.mode); if (limite && E.ecoutes++) return; if (limite) $('#ecouter').disabled = true;
  E.sons.forEach((s) => { try { s.stop(); } catch { /* fini */ } }); const t = ctx.currentTime + 0.15; E.sons = [jouerSon(synthese(E.r, ctx.sampleRate), t)]; curseur(t);
}
function curseur(t0, apres) {
  cancelAnimationFrame(E.anim); const s = 60 / E.r.tempo, tetes = document.querySelectorAll('.tete');
  const f = () => { const b = (ctx.currentTime - t0) / s; tetes.forEach((t) => { const g = +t.dataset.g, ici = b >= g * 8 && b < g * 8 + 8; t.setAttribute('opacity', ici ? 1 : 0); if (ici) t.setAttribute('x', tablature.X(b)); }); if (apres?.(b) !== false && b < 16.2) E.anim = requestAnimationFrame(f); else tetes.forEach((t) => t.setAttribute('opacity', 0)); }; f();
}
async function depart() {
  if (E.phase !== 'lecture') return; await audio(); arreter(); E.phase = 'jeu'; const r = E.r, s = 60 / r.tempo, t0 = ctx.currentTime + 0.25 + 4 * s; E.t0 = t0;
  $('#ecouter').hidden = $('#pret').hidden = true; $('#stop').hidden = false; $('#annonceE').textContent = '';
  for (let b = -4; b < 16; b++) if (b < 0 || $('#metro').checked) E.sons.push(clic(t0 + b * s, b % 4 === 0));
  if (E.mode === 'demo') { E.robot = synthese(r, ctx.sampleRate, { faux: 0.08, flou: 0.045, oubli: 0.05, retard: 0.06 }); E.sons.push(jouerSon(E.robot, t0)); } else { MIC.blocs = []; MIC.n = 0; MIC.enreg = true; }
  let vu = 0;
  curseur(t0, (b) => {
    $('#gros').textContent = b < 0 ? Math.max(1, Math.ceil(-b)) : ''; $('#grosL').textContent = b < 0 ? 'Prépare-toi' : E.mode === 'demo' ? 'Un robot joue, avec des erreurs' : "Joue, je t'écoute";
    while (vu < r.notes.length && (b - r.notes[vu].t) * s > 0.42) { enDirect(vu); vu++; }
  });
  plusTard(juger, (t0 - ctx.currentTime + 16 * s + 0.5) * 1000);
}
// Pendant le jeu : une note trouvée passe au vert tout de suite. La vraie note vient après.
function enDirect(i) {
  const n = E.r.notes[i], d = E.t0 + n.t * 60 / E.r.tempo, sr = ctx.sampleRate; let x;
  if (E.mode === 'demo') { const a = Math.round((d - E.t0) * sr); x = E.robot.slice(Math.max(0, a), a + sr * 0.4); } else { const fin = MIC.t0 + MIC.n / sr; MIC.blocs.length && (x = prise(d, Math.min(0.42, fin - d))); }
  if (!x || x.length < sr * 0.1) return; const { y, sr: s2 } = reduire(x, sr); let ok = 0; for (let k = 0; k + 440 < y.length; k += 120) { const h = hauteur(y, k, s2); if (h && memeNote(h.midi, n.midi)) ok++; }
  if (ok >= 2) $(`[data-n="${i}"]`)?.setAttribute('fill', CO.bon);
}
async function juger() {
  E.phase = 'calcul'; MIC.enreg = false; $('#gros').textContent = ''; $('#grosL').textContent = 'Je réécoute ta prise'; $('#stop').hidden = true; await new Promise((r) => setTimeout(r, 60));
  const r = E.r, d = 16 * 60 / r.tempo + 0.5, x = E.mode === 'demo' ? E.robot : prise(E.t0 - 0.1, d + 0.1), dec = E.mode === 'demo' ? 0 : 0.1, tr = transcrire(x, ctx.sampleRate); tr.notes.forEach((n) => { n.t -= dec; });
  const v = tr.muet ? { muet: true } : noter(r, tr, E.mode === 'demo' ? null : J.latence); E.prise = x; E.res = v;
  if (v.muet) { E.phase = 'lecture'; $('#grosL').textContent = "Je n'ai rien entendu. Cet essai ne compte pas."; $('#annonceE').textContent = 'Vérifie le micro avec la pédale Accordeur, puis rejoue.'; $('#pret').hidden = false; $('#pret').textContent = 'Rejouer'; $('#ecouter').hidden = true; return; }
  if (E.mode !== 'demo' && v.sur) J.latence = J.latence === null ? v.decal : J.latence * 0.7 + v.decal * 0.3;
  E.phase = 'fini'; let txt = '';
  if (E.mode === 'classe') {
    const av = J.elo, etait = classe(); J.elo = nouvelElo(J.elo, J.n, r.diff, v.score); J.n++; delete J.attente; envoyer({ p_graine: r.graine, p_cible: r.cible, p_diff: r.diff, p_score: v.score, p_jour: null, p_palier: null });
    J.hist.push({ d: r.diff, s: v.score, j: v.justesse, e: v.ecart, v: +debit(r).toFixed(1), elo: J.elo, le: Date.now() }); J.hist = J.hist.slice(-200);
    txt = !classe() ? `Test de niveau : ${J.n} sur 5.` : !etait ? `Test terminé. Ton niveau : <b>${J.elo}</b>, ${rang(J.elo)}.` : `Niveau : ${av} → <b>${J.elo}</b> (${J.elo >= av ? '+' : '−'}${Math.abs(J.elo - av)}).` + (rang(av) !== rang(J.elo) ? ` Te voilà « ${rang(J.elo)} ».` : '');
  }
  if (E.mode === 'jour') { const k = jour() + '_' + E.o.palier, a = J.jours[k] ||= { n: 0, s: 0 }; a.n++; a.s = Math.max(a.s, v.score); envoyer({ p_graine: r.graine, p_cible: r.cible, p_diff: r.diff, p_score: v.score, p_jour: jour(), p_palier: E.o.palier }); txt = `Essai ${a.n} sur 3. Ton meilleur score du jour : <b>${a.s}</b>.`; for (const x of Object.keys(J.jours)) if (x < jour()) delete J.jours[x]; }
  if (E.mode === 'duel') txt = `${esc(E.o.nom)} a fait <b>${E.o.score}</b>. ${v.score > E.o.score ? 'Tu gagnes.' : v.score < E.o.score ? 'Tu perds.' : 'Égalité.'}`;
  if (E.mode === 'demo') txt = "Démo : ce score ne compte pas. Le robot se trompe exprès pour montrer la correction.";
  garder(); tablature(r, v.notes); $('#actions').hidden = true; $('#resultat').hidden = false; $('#gros').textContent = v.score; $('#grosL').textContent = 'sur 100'; $('#verdict').innerHTML = txt;
  const av = v.notes.filter((n) => n.etat === 'avance').length, re = v.notes.filter((n) => n.etat === 'retard').length;
  const lig = [[`${v.justesse} %`, 'de notes justes'], [v.ecart === null ? '-' : `${v.ecart} ms`, "d'écart moyen au tempo"], [v.trop, v.trop > 1 ? 'notes en trop' : 'note en trop']];
  $('#detail').innerHTML = lig.map(([a, b]) => `<li><b>${a}</b> ${b}</li>`).join('');
  $('#conseil').textContent = Math.abs(v.cents) > 22 ? `Ta guitare est ${v.cents > 0 ? 'trop haute' : 'trop basse'} de ${Math.abs(v.cents)} centièmes de demi-ton : accorde-la.` : v.justesse < 70 ? "Travaille d'abord les notes, plus lentement." : av > 2 && av > re * 2 ? 'Tu presses : tes notes arrivent en avance.' : re > 2 && re > av * 2 ? 'Tu traînes : tes notes arrivent en retard.' : v.ecart > 55 ? 'Les notes sont là, le rythme flotte encore.' : '';
  const fin = E.mode === 'jour' && (J.jours[jour() + '_' + E.o.palier]?.n || 0) >= 3;
  $('#encore').textContent = { classe: 'Riff suivant', jour: 'Nouvel essai', libre: 'Rejouer ce riff', duel: 'Revanche', demo: 'Revoir la démo' }[E.mode]; $('#encore').hidden = fin; $('#autre').hidden = E.mode !== 'libre'; $('#defier').hidden = E.mode === 'demo';
}
function quitter() { arreter(); E = null; accueil(); ecran('accueil'); }

// ---------- Accordeur ----------
let acc = 0;
async function accordeur() {
  try { await micro(); } catch { return dire("Le navigateur refuse l'accès au micro. Autorise-le dans la barre d'adresse, puis réessaie."); }
  ecran('accordage'); const ds = (await navigator.mediaDevices.enumerateDevices()).filter((d) => d.kind === 'audioinput'); $('#entree').innerHTML = ds.map((d) => `<option value="${esc(d.deviceId)}" ${d.label === micNom ? 'selected' : ''}>${esc(d.label || 'Micro')}</option>`).join('');
  const faites = new Set(), hist = []; let der = 0;
  const f = (t) => {
    if (!$('#accordage.actif')) return; acc = requestAnimationFrame(f); if (t - der < 60) return; der = t;
    $('#niveau').style.width = Math.min(100, Math.round(Math.sqrt(MIC.niveau) * 110)) + '%';
    const x = new Float32Array(8192); for (let i = 0; i < 8192; i++) x[i] = MIC.anneau[(MIC.a + i) & 8191]; const { y, sr } = reduire(x, ctx.sampleRate), h = MIC.niveau > 0.004 ? hauteur(y, 200, sr, 900) : null;
    if (!h) return; hist.push(h.midi); if (hist.length > 5) hist.shift(); const m = [...hist].sort((a, b) => a - b)[hist.length >> 1]; let c = 0; CORDES.forEach((n, i) => { if (Math.abs(n - m) < Math.abs(CORDES[c] - m)) c = i; });
    const e = Math.round((m - CORDES[c]) * 100); $('#corde').textContent = NOMS[c]; $('#aiguille').style.left = 50 + Math.max(-50, Math.min(50, e)) + '%'; $('#sens').textContent = Math.abs(e) <= 5 ? 'Juste' : e > 0 ? `Trop haut de ${e}` : `Trop bas de ${-e}`;
    if (Math.abs(e) <= 5 && hist.length === 5) faites.add(c); document.querySelectorAll('#cordes li').forEach((l, i) => { l.classList.toggle('ok', faites.has(i)); l.classList.toggle('ici', i === c); });
  };
  cancelAnimationFrame(acc); $('#cordes').innerHTML = NOMS.map((n) => `<li>${n}</li>`).join(''); acc = requestAnimationFrame(f);
}

// ---------- Accueil ----------
function ecran(n) { document.querySelectorAll('.ecran').forEach((e) => e.classList.toggle('actif', e.id === n)); scrollTo(0, 0); }
let tD; function dire(t) { const d = $('#dire'); d.textContent = t; d.hidden = false; clearTimeout(tD); tD = setTimeout(() => { d.hidden = true; }, 7000); }
let palier = 0, liste = 'monde';
function accueil() {
  $('#elo').textContent = classe() ? J.elo : '????'; $('#eloL').textContent = classe() ? rang(J.elo) : `Test de niveau, ${J.n} sur 5`; $('#jouer').textContent = classe() ? 'Jouer' : J.n ? 'Continuer le test' : 'Passer le test';
  document.querySelectorAll('[data-palier]').forEach((b) => b.setAttribute('aria-pressed', +b.dataset.palier === palier)); const a = J.jours[jour() + '_' + palier]; $('#jourL').textContent = a ? `${a.s}/100, ${a.n} essai${a.n > 1 ? 's' : ''} sur 3` : '3 essais, 45 s de lecture'; $('#jouerJour').disabled = a?.n >= 3;
  $('#pseudo').value = J.pseudo; $('#pays').value = J.pays;
  const h = J.hist.slice(-20), pal = RANGS.findIndex(([m]) => m > J.elo), suiv = pal > 0 ? RANGS[pal] : null;
  $('#echelle').innerHTML = [...RANGS].reverse().map(([m, n], i, t) => { const sup = t[i - 1]?.[0] ?? 1e9, ici = classe() && J.elo >= m && J.elo < sup; return `<li class="${ici ? 'ici' : ''}"><span>${n}</span><b>${ici ? J.elo : m + '+'}</b></li>`; }).join('');
  const moy = (f) => Math.round(h.reduce((s, x) => s + f(x), 0) / h.length), reus = J.hist.filter((x) => x.s >= 75);
  $('#bilan').innerHTML = !h.length ? '<li>Joue un premier riff pour voir tes points forts.</li>' : `<li><b>${moy((x) => x.j)} %</b> de notes justes</li><li><b>${moy((x) => x.e ?? 150)} ms</b> d'écart moyen au tempo</li><li><b>${reus.length ? String(Math.max(...reus.map((x) => x.v))).replace('.', ',') : '-'}</b> notes par seconde, ton record tenu</li>` + (classe() && suiv ? `<li><b>${suiv[0] - J.elo}</b> points avant « ${suiv[1]} »</li>` : '');
  const e = J.hist.slice(-60).map((x) => x.elo); $('#courbe').innerHTML = e.length > 4 ? (() => { const a = Math.min(...e) - 30, b = Math.max(...e) + 30, p = e.map((v, i) => `${(i / (e.length - 1) * 250 + 4).toFixed(1)},${(72 - (v - a) / (b - a) * 64).toFixed(1)}`); return `<svg viewBox="0 0 310 80" role="img" aria-label="Évolution du niveau, de ${e[0]} à ${e.at(-1)}"><polyline points="${p.join(' ')}" fill="none" stroke="#d1336b" stroke-width="3"/><text x="262" y="${+p.at(-1).split(',')[1] + 5}" font-size="16" font-weight="700" fill="#241f2e">${e.at(-1)}</text></svg>`; })() : '';
  classement();
}
async function classement() {
  document.querySelectorAll('[data-liste]').forEach((b) => { b.setAttribute('aria-pressed', b.dataset.liste === liste); if (b.dataset.liste === 'pays') b.hidden = !J.pays; }); const c = $('#liste');
  if (!enLigne()) { c.innerHTML = '<p>Le classement mondial n\'est pas encore branché. Ton niveau est calculé normalement et gardé dans ce navigateur.</p>'; return; }
  c.innerHTML = '<p>Chargement...</p>';
  try {
    const l = liste === 'jour' ? await rpc('jour', { p_id: J.id, p_jour: jour(), p_palier: palier }) : await rpc('classement', { p_id: J.id, p_pays: liste === 'pays' ? J.pays : '' });
    c.innerHTML = l.length ? `<ol>${l.map((x) => `<li class="${x.moi ? 'moi' : ''}"><i>${x.place}</i><span>${esc(x.pseudo)} <small>${esc(x.pays)}</small></span><b>${x.elo ?? x.score}</b></li>`).join('')}</ol><p>${l[0].total} guitariste${l[0].total > 1 ? 's' : ''}${liste === 'jour' ? `, palier ${PALIERS[palier][0].toLowerCase()}` : ''}</p>` : "<p>Personne pour l'instant. La première place est libre.</p>";
    if (!J.pseudo) c.insertAdjacentHTML('beforeend', '<p>Choisis un nom pour apparaître ici.</p>');
  } catch (e) { console.warn(e); c.innerHTML = '<p>Le classement ne répond pas. Réessaie dans un moment.</p>'; }
}
$('#jouer').onclick = () => ouvrir('classe'); $('#jouerJour').onclick = () => ouvrir('jour', { palier }); $('#jouerLibre').onclick = () => ouvrir('libre', { cible: +$('#cran').value }); $('#accorder').onclick = accordeur; $('#demo').onclick = () => ouvrir('demo', { cible: 1150, graine: alea() });
const cran = () => { $('#cranL').textContent = `${$('#cran').value}, ${rang(+$('#cran').value)}`; }; $('#cran').oninput = cran; $('#cran').value = Math.round((classe() ? J.elo : 800) / 50) * 50; cran();
document.querySelectorAll('[data-palier]').forEach((b) => { b.onclick = () => { palier = +b.dataset.palier; accueil(); }; }); document.querySelectorAll('[data-liste]').forEach((b) => { b.onclick = () => { liste = b.dataset.liste; classement(); }; });
$('#fiche').onsubmit = async (e) => { e.preventDefault(); J.pseudo = $('#pseudo').value.trim().slice(0, 16); J.pays = $('#pays').value; garder(); try { await inscrire(); dire(enLigne() ? 'Enregistré.' : 'Enregistré dans ce navigateur.'); } catch { dire("L'inscription au classement n'a pas marché. Réessaie plus tard."); } classement(); };
$('#pret').onclick = depart; $('#ecouter').onclick = ecouter; $('#stop').onclick = () => presenter(); document.querySelectorAll('.retour').forEach((b) => { b.onclick = quitter; });
$('#encore').onclick = () => (E.mode === 'classe' ? ouvrir('classe') : E.mode === 'demo' ? ouvrir('demo', { cible: 1150 }) : presenter()); $('#autre').onclick = () => ouvrir('libre', { cible: E.o.cible });
$('#reecouter').onclick = async () => { await audio(); arreter(); const t = ctx.currentTime + 0.1; E.sons = [jouerSon(E.prise, t)]; curseur(t + (E.mode === 'demo' ? 0 : 0.1)); };
$('#defier').onclick = async (e) => { const b = e.currentTarget, u = new URL(location.href.split('?')[0]); u.searchParams.set('duel', [E.r.graine, E.r.cible, E.res.score, J.pseudo || 'Quelqu\'un'].join('.')); try { await navigator.clipboard.writeText(u); b.textContent = 'Lien copié'; } catch { prompt('Copie ce lien :', u); } setTimeout(() => { b.textContent = 'Défier un pote'; }, 2200); };
$('#entree').onchange = async (e) => { try { await micro(e.target.value); } catch { dire('Cette entrée ne répond pas.'); } };
const nomsPays = new Intl.DisplayNames(['fr'], { type: 'region' }); $('#pays').innerHTML = '<option value="">Pays</option>' + 'FR BE CH CA LU MC DE AT IT ES PT GB IE NL PL CZ SK HU RO BG GR TR SE NO DK FI IS EE LV LT UA HR RS SI US MX BR AR CL CO PE UY MA DZ TN SN CI CM MG EG ZA NG IN JP KR CN TW VN TH ID PH AU NZ IL LB'.split(' ').map((c) => [nomsPays.of(c), c]).sort((a, b) => a[0].localeCompare(b[0], 'fr')).map(([n, c]) => `<option value="${c}">${n}</option>`).join('');
const du = q.get('duel')?.split('.'); if (du?.length >= 4 && +du[1] >= 300 && +du[1] <= 2600) { const o = { graine: +du[0] >>> 0, cible: +du[1], score: Math.max(0, Math.min(100, +du[2] || 0)), nom: du.slice(3).join('.').slice(0, 16) }; $('#defi').hidden = false; $('#defiT').textContent = `${o.nom} te défie sur un riff à ${o.cible}.`; $('#accepter').onclick = () => ouvrir('duel', o); }
accueil(); if (enLigne() && J.pseudo) inscrire().catch(() => {});
if (q.has('test')) window.__m = { get E() { return E; }, J, synthese, MIC, get ctx() { return ctx; } };
