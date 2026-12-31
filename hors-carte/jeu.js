{
const $ = s => document.querySelector(s), esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
const nb = n => Math.round(n).toLocaleString('fr-FR').replace(/\s/g, '\u00a0');
const pl = (n, u, v) => nb(n) + '\u00a0' + (n > 1 ? v || u + 's' : u);
const ico = {play: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 4v16l13-8z"/></svg>', pause: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6 4h4.500v16H6zM13.500 4H18v16h-4.500z"/></svg>',
  grand: '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 4H4v5M15 4h5v5M9 20H4v-5M15 20h5v-5"/></svg>', croix: '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19"/></svg>', punaise: '<svg viewBox="0 0 40 58" aria-hidden="true"><use href="#punaise"/></svg>', retour: '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M14 5l-7 7 7 7"/></svg>'};

// ───────── Les jeux et leurs fiches, ramenées au même format
const MODES = [
  {id: 'lieux', n: 'Lieux', q: 'Où est-on ?', u: 'photo', d: 'Des rues, des paysages et des marchés du monde entier, y compris là où les voitures de Street View ne passent pas.', b: 'larung'},
  {id: 'plats', n: 'Plats', q: 'D’où vient ce plat ?', u: 'plat', d: 'Trouve d’où il vient, puis ce qu’il y a dedans. La recette arrive à la fin de chaque manche et reste dans ton carnet.', b: 'kochari'},
  {id: 'musiques', n: 'Musiques', q: 'D’où vient cette musique ?', u: 'extrait', d: 'Trente secondes d’un vrai enregistrement, des tubes de toujours aux chants de village. Mets de côté ce qui te plaît pour en faire une playlist Spotify.'},
  {id: 'langues', n: 'Langues', q: 'Où parle-t-on cette langue ?', u: 'langue', d: 'Quelqu’un lit toujours la même phrase, le premier article de la Déclaration universelle des droits de l’homme. Écoute d’abord, le texte aide ensuite.'},
  {id: 'mots', n: 'Mots voyageurs', q: 'D’où est parti ce mot ?', u: 'mot', d: 'Des mots français venus d’ailleurs. Remonte jusqu’au port, au village ou à la langue de départ.'},
  {id: 'ciel', n: 'Vu du ciel', q: 'Que survole-t-on ?', u: 'image', d: 'Des images de satellites et d’astronautes. Le nord n’est pas toujours en haut.', b: 'lena'},
  {id: 'rues', n: 'Rues', q: 'Dans quelle ville est-on ?', u: 'ville', d: 'Tu es posé dans une rue, quelque part. Regarde autour de toi, avance avec les flèches, lis les panneaux, et trouve la ville.'},
  {id: 'motifs', n: 'Motifs', q: 'D’où vient ce motif ?', u: 'motif', d: 'Tissus, carreaux, feutres, papiers découpés : à qui appartient ce dessin ?', b: 'mola'},
];
const CLE = typeof CLE_MAPILLARY === 'string' ? CLE_MAPILLARY.trim() : '', TOUR = MODES.filter(m => m.id !== 'rues'), OUVERTS = MODES.filter(m => m.id !== 'rues' || CLE);      // sans clé Mapillary, « Rues » est dessiné mais fermé ; il reste hors du défi et du tour
const MODE = Object.fromEntries(MODES.map(m => [m.id, m]));
const photo = (m, dr) => ([id, t, p, lat, lng, ...r]) => { const rayon = dr || r.shift(), [h, x, a, l, f, w] = r; return {m, id, t, v: '', p, g: [lng, lat], r: rayon, h, x, a, l, f, w}; };
const FICHES = {
  lieux: LIEUX.map(photo('lieux', 40)), ciel: CIEL.map(photo('ciel')), motifs: MOTIFS.map(photo('motifs')),
  plats: PLATS.map(p => ({...p, m: 'plats', g: [p.g[1], p.g[0]]})),
  musiques: MUSIQUES.map(p => ({...p, m: 'musiques', g: [p.g[1], p.g[0]]})),
  langues: LANGUES.map(([id, t, v, p, lat, lng, r, k, h, x, s, dir, f, a, l, w]) => ({m: 'langues', id, t, v, p, g: [lng, lat], r, k, h, x, s, dir, f, a, l, w})),
  rues: RUES.map(([id, t, p, lat, lng, h, x, vue]) => ({m: 'rues', id, t, v: '', p, g: [lng, lat], r: 40, h, x, vue})),
  mots: MOTS.map(([t, sens, v, p, lat, lng, r, x, h]) => ({m: 'mots', id: t, t, sens, v, p, g: [lng, lat], r, x, h})),
};
const fiche = (m, id) => FICHES[m]?.find(f => f.id === id);
// f.w : dossier du fichier chez Wikimedia Commons. Les photos y sont servies en 330, 500, 960, 1280 ou 1920 px de large, les sons en mp3
const COMMONS = 'https://upload.wikimedia.org/wikipedia/commons/', nomC = f => encodeURIComponent(f.f.replace(/ /g, '_')).replace(/'/g, '%27');
const image = (f, l = 1280) => !f.w ? `img/${f.id}.jpg` : `${COMMONS}thumb/${f.w}/${nomC(f)}/${l}px-${new TextEncoder().encode(f.f).length > 160 ? 'thumbnail.jpg' : nomC(f)}`;
const photoDe = f => f.i ? {...f.i, id: f.id, t: f.i.c, m: 'photo'} : null;      // l'instrument, montré seulement après la réponse
const son = f => /\.mp3$/i.test(f.f) ? COMMONS + f.w + '/' + nomC(f) : `${COMMONS}transcoded/${f.w}/${nomC(f)}/${nomC(f)}.mp3`;
const aSon = m => m === 'musiques' || m === 'langues', aImage = m => ['lieux', 'plats', 'ciel', 'motifs'].includes(m);
// espaces insécables à la française
const typo = s => s.replace(/« /g, '«\u00a0').replace(/ (»|:|;|\?|!|%)/g, '\u00a0$1').replace(/(\d) (?=\d{3}\b|km|cm|mm|cl|min|kg|g\b|h\b|m\b|°)/g, '$1\u00a0');
for (const L of Object.values(FICHES)) for (const f of L) { for (const k of ['h', 'x', 't']) f[k] = typo(f[k]); if (f.rec) { f.rec = {...f.rec, i: f.rec.i.map(typo), e: f.rec.e.map(typo)}; } }
for (const m of MODES) { m.d = typo(m.d); m.q = typo(m.q); }
const ou = f => !f.v ? f.p : f.v.includes(f.p) ? f.v : f.v + ', ' + f.p;

// ───────── Mémoire de ce navigateur : records, découvertes, défis
const COFFRE = 'hors-carte'; let mem = {rec: {}, vus: {}, tire: {}, jours: {}, parties: 0, tout: false};
try { mem = {...mem, ...JSON.parse(localStorage.getItem(COFFRE) || '{}')}; } catch {}
const garder = () => { try { localStorage.setItem(COFFRE, JSON.stringify(mem)); } catch {} };
const vus = m => (mem.vus[m] || []).filter(id => fiche(m, id));
const decouvrir = f => { const v = mem.vus[f.m] ||= []; if (!v.includes(f.id)) v.push(f.id); garder(); };

// ───────── Tirage
const auj = () => { const d = new Date(); return d.getFullYear() * 10000 + (d.getMonth() + 1) * 100 + d.getDate(); };
const hasard = g => () => { g |= 0; g = g + 0x6D2B79F5 | 0; let t = Math.imul(g ^ g >>> 15, 1 | g); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const melanger = (a, r = Math.random) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = r() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
function tirer(m, n, filtre = () => true) {
  const pool = FICHES[m].filter(filtre), deja = mem.tire[m] || []; let libres = melanger(pool.filter(f => !deja.includes(f.id)));
  if (libres.length < n) { const reste = melanger(pool.filter(f => deja.includes(f.id))); mem.tire[m] = deja.filter(id => !pool.some(f => f.id === id)); libres = [...libres, ...reste]; }
  libres = libres.slice(0, n); mem.tire[m] = [...(mem.tire[m] || []), ...libres.map(f => f.id)]; garder(); return libres;
}
const continent = ({g: [x, y]}) => x < -100 && y < 0 || x > 110 && y < -10 ? 'oceanie' : x < -30 ? 'ameriques' : y > 36 && x < 40 ? 'europe' : y < 36 && x < 34.5 || y < 20 && x < 43.5 || y < 0 && x < 52 ? 'afrique' : 'asie';
const dans = c => f => continent(f) === c, FILTRES = {tout: ['Partout', () => true], europe: ['Europe', dans('europe')], asie: ['Asie', dans('asie')], afrique: ['Afrique', dans('afrique')], ameriques: ['Amériques', dans('ameriques')], oceanie: ['Océanie', dans('oceanie')]};
const NIVEAUX = {facile: ['Facile', f => f.n === 1, 'Des airs que tu as déjà entendus, et des instruments qu’on reconnaît tout de suite.'], moyen: ['Moyen', f => f.n === 2, 'Des traditions connues, sans tube pour t’aider.'], difficile: ['Difficile', f => f.n === 3, 'Des enregistrements rares, à situer à l’oreille.'], tout: ['Tout mélanger', () => true, 'Les trois niveaux, au hasard.']};
const REGLAGE = {lieux: ['Quel terrain ?', FILTRES], musiques: ['Quel niveau ?', NIVEAUX]}, connu = f => f.m !== 'musiques' || f.n < 3;      // le défi et le tour restent dans le facile et le moyen

// ───────── Partie
const PLEIN = 5000, COUT = 500; let P = null, vue = 'accueil';
const total = p => p.res.reduce((s, r) => s + r.s + (r.b || 0), 0), maxi = p => p.f.reduce((s, [m]) => s + PLEIN + (m === 'plats' ? 1000 : 0), 0);
const cour = () => fiche(...P.f[P.i]);
function lancer(type, filtre = 'tout', tirage) {
  const d = auj(); let f;
  if (type === 'defi') { const r = hasard(d); f = melanger(TOUR, r).map(m => { const L = FICHES[m.id].filter(connu); return L[r() * L.length | 0]; }); }
  else if (type === 'tour') f = melanger(TOUR).map(m => tirer(m.id, 1, connu)[0]);
  else f = tirer(type, 5, REGLAGE[type]?.[1][filtre]?.[1]);
  const fiches = f.map(x => [x.m, x.id]); if (tirage === true) return {type, filtre, d, f: fiches};
  if (S) quitterSalon();
  P = {type, filtre, d, f: fiches, i: 0, e: 'cherche', ind: false, pt: null, res: [], q: null};
  aller('jeu'); manche(true);
}
const score = (d, r) => Math.round(PLEIN * Math.exp(-Math.max(0, d - r) / 1491.7));
const mot = s => s >= 4950 ? 'En plein dedans' : s >= 4000 ? 'Tout près' : s >= 2600 ? 'Dans le coin' : s >= 1000 ? 'Assez loin' : 'À l’autre bout du monde';

function barre() {
  $('#pts').innerHTML = P.f.map((_, i) => `<i class="${i < P.res.length ? 'ok' : i === P.i ? 'la' : ''}"></i>`).join('') + `<span class="hors">Manche ${P.i + 1} sur ${P.f.length}</span>`;
  $('#total').textContent = nb(total(P));
}
function manche(neuf) {
  const f = cour(), M = MODE[f.m]; Son.stop(); P.e = 'cherche'; $('#jeu').className = aImage(f.m) ? 'photo' : f.m; $('#jeu').dataset.m = f.m; barre();
  $('#quoi').textContent = M.q; $('#aide').textContent = P.ind ? 'Indice : ' + f.h : regle(f);
  const bi = $('#bIndice'); bi.disabled = P.ind; bi.textContent = P.ind ? 'Indice pris' : `Indice, −${COUT}`; valable();
  scene(f); Globe.monter($('#globe')); Globe.chercher(g => { if (P?.e !== 'cherche') return; P.pt = g; valable(); ici(); }); if (P.pt) Globe.remettre(P.pt); ici();
  if (neuf) Globe.toupie([12, 18]); compte(); if (P.e === 'cherche' && P.multi && P.res.length > P.i) P.e = 'attente'; if (P.e === 'attente') attendre();
  const s = P.f[P.i + 1]; if (s && aImage(s[0])) new Image().src = image(fiche(...s));
}
const regle = f => ({musiques: 'Écoute, puis touche le globe.', langues: 'Écoute, puis touche le globe là où on parle comme ça.', mots: 'Touche le globe à son point de départ.', rues: 'Promène-toi dans la rue, puis touche le globe.'}[f.m] || 'Pince la photo pour chercher des détails, puis touche le globe.');
function ici() { const n = P.pt && Globe.pret ? Globe.pays(P.pt) || 'En mer' : ''; $('#ici').hidden = !n; $('#ici').innerHTML = ico.punaise + esc(n); }
function valable() { const b = $('#bValider'); b.disabled = !P.pt || !Globe.pret; b.textContent = P.pt ? 'Je valide' : 'Touche le globe'; }

function scene(f) {
  const s = $('#scene'); quitterRue(); s.textContent = '';
  if (f.m === 'rues') { rue(s, f); return; }
  if (aImage(f.m)) {
    const im = new Image(); im.alt = 'Image à situer'; im.draggable = false; im.src = image(f); s.append(flou(image(f)), im); im.onerror = () => { s.innerHTML = '<div class="page langues"><p>La photo n’est pas arrivée. Vérifie la connexion, puis reviens à l’île.</p></div>'; };
    loupe(s, im, f.m === 'plats' || f.m === 'motifs'); const b = document.createElement('button'); b.className = 'rond coin'; b.innerHTML = ico.grand; b.setAttribute('aria-label', 'Voir la photo en grand'); b.onclick = () => agrandir(f); s.append(b);
  } else if (f.m === 'musiques') s.append(platine(f));
  else if (f.m === 'langues') { const d = document.createElement('div'); d.className = 'page langues'; d.innerHTML = phrase(f, 'phrase'); s.append(d, lecture(f)); tenir(d); }
  else s.innerHTML = `<div class="page mots"><div><p class="mot">${esc(f.t)}</p><p class="sens">${esc(f.sens)}</p></div></div>`;
}
const flou = u => { const d = document.createElement('div'); d.className = 'flou'; d.style.backgroundImage = `url("${u}")`; return d; };
// sur grand écran, la photo de l'instrument prend la place de la platine une fois la réponse donnée
function devoiler(f) {
  const s = $('#scene'), p = photoDe(f), im = new Image(), l = document.createElement('p'); s.textContent = '';
  im.alt = p.t; im.className = 'entiere'; im.src = image(p, 960); im.onclick = () => agrandir(p); im.onerror = () => { s.textContent = ''; s.append(platine(f)); };
  l.className = 'legende'; l.textContent = p.t; s.append(flou(image(p, 960)), im, l);
}
const phrase = (f, c) => `<p class="${c}${f.k === 'mon' ? ' vert' : ''}" lang="${esc(f.id.split('_')[0].slice(0, 3))}"${f.dir ? ' dir="rtl"' : ''} style="font-size:${c === 'phrase' ? f.s.length > 215 ? 21 : f.s.length > 150 ? 24 : 28 : 20}px">${esc(f.s)}</p>`;

// le corps du texte descend jusqu'à ce que la phrase tienne dans la scène
function tenir(d) {
  const p = d.firstChild, debout = p.classList.contains('vert'), ajuste = () => { if (!d.clientHeight) return; if (debout) p.style.height = d.clientHeight - 36 + 'px'; for (let t = 34; t >= 15; t--) { p.style.fontSize = t + 'px'; if (d.scrollHeight <= d.clientHeight + 1 && d.scrollWidth <= d.clientWidth + 1) break; } };
  new ResizeObserver(ajuste).observe(d); document.fonts?.load('20px Ecritures', p.textContent).then(ajuste, () => {}); document.fonts?.load('20px Phrases').then(ajuste, () => {});
}

// ───────── Musique : une platine, un seul lecteur
const Son = (() => {
  const a = new Audio(), DUREE = 30; a.preload = 'none'; let id = null, deb = 0, rate = false, vues = new Set();
  const fin = () => deb || a.duration > DUREE + 5 ? Math.min(deb + DUREE, a.duration || 1e9) : a.duration || 0;      // une musique : 30 s à partir de son début utile ; une voix : tout
  const etat = v => { const la = id === v.id, l = fin() - deb; return [la && !a.paused && !rate, la && a.duration && l > 0 ? Math.max(0, Math.min(1, (a.currentTime - deb) / l)) : 0, la && rate]; };
  const maj = () => vues.forEach(v => { if (!v.el.isConnected && v.vu) { vues.delete(v); return; } if (v.el.isConnected) v.vu = true; v.f(...etat(v)); });
  ['play', 'pause', 'ended'].forEach(e => a.addEventListener(e, maj));
  a.addEventListener('loadedmetadata', () => { if (deb && a.currentTime < deb) a.currentTime = deb; });
  a.addEventListener('timeupdate', () => { if (id && a.currentTime >= fin() - .05 && !a.paused && a.duration > DUREE) { a.pause(); a.currentTime = deb; } maj(); });
  a.addEventListener('error', () => { if (id) { rate = true; maj(); } });
  const lire = () => a.play().catch(() => {});
  return {
    suivre(el, i, f) { const v = {el, id: i, f}; vues.add(v); f(...etat(v)); },
    bascule(f) { if (id !== f.id || rate) { rate = false; id = f.id; deb = f.s > 0 ? f.s : 0; a.src = son(f); lire(); } else if (a.paused) lire(); else a.pause(); },
    stop() { a.pause(); if (id) { id = null; a.removeAttribute('src'); a.load(); } rate = false; maj(); }
  };
})();
const commande = (b, i) => (j, u, e) => { const t = e ? 'Réessayer' : (j ? ico.pause : ico.play) + (j ? 'Pause' : u > .01 && u < .99 ? 'Reprendre' : 'Écouter'); if (b.dataset.t !== t) { b.dataset.t = t; b.innerHTML = t; } if (i) i.style.width = u * 100 + '%'; };
function lecture(f) {
  const d = document.createElement('div'); d.className = 'lecture'; d.innerHTML = '<button class="b"></button><span><i></i></span>'; const b = d.firstChild; b.onclick = () => Son.bascule(f); Son.suivre(d, f.id, commande(b, d.querySelector('i'))); return d;
}
// un vrai gramophone, photographié au Science Museum : le disque tourne sous le bras, le son sort du pavillon
function platine(f) {
  const d = document.createElement('div'); d.className = 'platine';
  d.innerHTML = `<svg viewBox="40 60 880 1110" aria-hidden="true"><g class="ondes">${[0, 1, 2, 3].map(i => `<ellipse cx="735" cy="385" rx="190" ry="300" transform="rotate(14 735 385)" style="--i:${i}"/>`).join('')}</g>
  <ellipse cx="370" cy="1098" rx="330" ry="46" fill="#3a1f66" opacity=".28"/><g class="machine"><image href="img/gramophone.webp" width="960" height="1199"/><g transform="translate(325.6 861.6) scale(98 34.6)"><g class="disque"><image href="img/disque.webp" x="-1" y="-1" width="2" height="2"/></g><path d="M0 0L-.5-.86A1 1 0 0 1-.17-.98zM0 0L.5.86A1 1 0 0 1 .17.98z" fill="#fff" opacity=".13"/></g><image href="img/bras.webp" x="213" y="818" width="222" height="96"/></g></svg>`; d.append(lecture(f));
  Son.suivre(d, f.id, j => d.classList.toggle('joue', j));
  return d;
}
function lecteur(boite, f) { const b = document.createElement('button'); b.className = 'b'; b.onclick = () => Son.bascule(f); boite.append(b); Son.suivre(b, f.id, (j, u, e) => { const t = e ? 'Le son ne vient pas, réessayer' : j ? ico.pause + 'Pause' : ico.play + 'Réécouter'; if (b.dataset.t !== t) { b.dataset.t = t; b.innerHTML = t; } }); }

// ───────── Rues : images de Mapillary, chargées seulement quand on y joue
let visio = null, tourRue = 0; const charges = {};
const quitterRue = () => { tourRue++; try { visio?.remove(); } catch {} visio = null; };
const script = u => charges[u] ||= new Promise((ok, ko) => { const s = document.createElement('script'); s.src = u; s.onload = ok; s.onerror = () => { delete charges[u]; ko(); }; document.head.append(s); });
async function chercherVue(f) {
  if (f.vue) return f.vue; const [x, y] = f.g;
  for (const [e, pano] of [[.012, 1], [.045, 1], [.02, 0]]) {
    const q = await fetch(`https://graph.mapillary.com/images?access_token=${encodeURIComponent(CLE)}&fields=id,computed_geometry&limit=100${pano ? '&is_pano=true' : ''}&bbox=${[x - e, y - e, x + e, y + e].map(v => v.toFixed(5)).join()}`), r = await q.json().catch(() => ({}));
    if (q.status === 400 && r.error?.code === 190 || q.status === 401) throw 'cle'; const L = (r.data || []).filter(i => i.computed_geometry).map(i => [d3.geoDistance(i.computed_geometry.coordinates, f.g), i.id]).sort((a, b) => a[0] - b[0] || (a[1] < b[1] ? -1 : 1)); if (L.length) return f.vue = L[0][1];
  }
  throw 'vide';
}
async function rue(s, f) {
  const n = ++tourRue, box = document.createElement('div'), mot = document.createElement('div'); box.className = 'rue'; mot.className = 'page rues'; mot.innerHTML = '<p>La rue arrive…</p>'; s.append(box, mot);
  try {
    if (!charges.css) { charges.css = 1; document.head.insertAdjacentHTML('beforeend', '<link rel="stylesheet" href="lib/mapillary.css">'); }
    const [id] = await Promise.all([chercherVue(f), script('lib/mapillary.js')]); if (n !== tourRue) return;
    visio = new mapillary.Viewer({accessToken: CLE, container: box, imageId: id, component: {cover: false}}); const v = visio;
    v.on('image', () => { if (visio === v) mot.hidden = true; }); setTimeout(() => { if (visio === v && !mot.hidden) mot.innerHTML = '<p>C’est long… La connexion est peut-être lente.</p>'; }, 12000);
    const b = document.createElement('button'); b.className = 'b f depart-rue'; b.textContent = 'Revenir au départ'; b.onclick = () => v.moveTo(id).catch(() => {}); s.append(b);
  } catch (e) { if (n !== tourRue) return; mot.hidden = false; mot.innerHTML = `<div><p>${e === 'vide' ? 'Pas d’image de rue trouvée ici.' : e === 'cle' ? 'La clé Mapillary est refusée.' : 'La rue n’est pas arrivée. Vérifie la connexion.'}</p><button class="b">Réessayer</button></div>`; mot.querySelector('button').onclick = () => { box.remove(); mot.remove(); rue(s, f); }; }
}

// ───────── Loupe : pincer, glisser, double toucher, molette
function loupe(box, im, tout) {
  let s = 1, x = 0, y = 0, mi = 1, w = 0, h = 0, W = 0, H = 0; const D = new Map(); let pin = null, der = 0, bouge = false, dep = [0, 0];
  const pose = () => { const bw = w * s, bh = h * s; x = bw <= W ? (W - bw) / 2 : Math.max(W - bw, Math.min(0, x)); y = bh <= H ? (H - bh) / 2 : Math.max(H - bh, Math.min(0, y)); im.style.transform = `translate(${x}px,${y}px) scale(${s})`; };
  const cadre = () => { W = box.clientWidth; H = box.clientHeight; w = im.naturalWidth; h = im.naturalHeight; if (!w || !W) return; const a = Math.min(W / w, H / h), b = Math.max(W / w, H / h); mi = a; s = tout || b / a > 1.3 ? a : b; x = (W - w * s) / 2; y = (H - h * s) / 2; pose(); };
  const vers = (n, px, py) => { n = Math.max(mi, Math.min(6 * mi + 2, n)); x = px - (px - x) * n / s; y = py - (py - y) * n / s; s = n; pose(); };
  const ici = e => { const r = box.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
  im.complete ? cadre() : im.addEventListener('load', cadre); const ro = new ResizeObserver(cadre); ro.observe(box);
  im.addEventListener('pointerdown', e => { try { im.setPointerCapture(e.pointerId); } catch {} D.set(e.pointerId, ici(e)); if (D.size === 1) { bouge = false; dep = ici(e); } else bouge = true; if (D.size === 2) { const [a, b] = [...D.values()]; pin = {d: Math.hypot(a[0] - b[0], a[1] - b[1]), s}; } });
  im.addEventListener('pointermove', e => { if (!D.has(e.pointerId)) return; const o = D.get(e.pointerId), n = ici(e); D.set(e.pointerId, n); if (D.size === 2 && pin) { const [a, b] = [...D.values()]; x += (n[0] - o[0]) / 2; y += (n[1] - o[1]) / 2; vers(pin.s * Math.hypot(a[0] - b[0], a[1] - b[1]) / Math.max(20, pin.d), (a[0] + b[0]) / 2, (a[1] + b[1]) / 2); } else if (D.size === 1) { x += n[0] - o[0]; y += n[1] - o[1]; if (Math.hypot(n[0] - dep[0], n[1] - dep[1]) > 8) bouge = true; pose(); } });
  const fin = e => { if (!D.delete(e.pointerId)) return; pin = null; if (bouge) der = 0; else if (e.type === 'pointerup') { const t = performance.now(), p = ici(e); if (t - der < 320) { vers(s > mi * 2.2 ? mi : s * 2.6, ...p); der = 0; } else der = t; } };
  im.addEventListener('pointerup', fin); im.addEventListener('pointercancel', fin);
  box.onwheel = e => { e.preventDefault(); vers(s * Math.exp(-e.deltaY * .0018), ...ici(e)); };
}
function agrandir(f) {
  const d = $('#loupe'); d.innerHTML = `<button class="rond" aria-label="Fermer la photo">${ico.croix}</button>`; const im = new Image(); im.alt = f.t && P?.e !== 'cherche' ? f.t : 'Image à situer'; im.draggable = false; im.src = image(f, f.m === 'photo' ? 960 : 1920); d.append(im);
  d.querySelector('button').onclick = () => d.close(); d.showModal(); loupe(d, im, true);
}

// ───────── Réponse
const VIDE = () => ({d: null, s: 0, ind: false, pt: null, b: 0, vide: true});
const preparerQuiz = f => f.m === 'plats' ? {o: melanger([...f.oui, ...f.non]), c: [], ok: false} : null;
function valider(force) {
  if (!P || P.e !== 'cherche' || force !== true && (!P.pt || !Globe.pret)) return; const f = cour(), d = P.pt ? d3.geoDistance(P.pt, f.g) * 6371 : null;
  P.res.push(P.pt ? {d, s: Math.max(0, score(d, f.r) - (P.ind ? COUT : 0)), ind: P.ind, pt: P.pt, b: 0} : VIDE());
  if (P.multi) { P.e = 'attente'; attendre(); envoyer({t: 'rep', i: P.i, r: P.res[P.i]}); return; }
  P.e = 'vu'; P.q = preparerQuiz(f); decouvrir(f); reponse(true);
}
function reponse(anime) {
  const f = cour(), r = P.res[P.i], F = $('#feuille'), pile = !r.vide && r.d <= f.r; barre(); compte(); $('#jeu').className = (aImage(f.m) ? 'photo' : f.m) + ' vu'; $('#jeu').dataset.m = f.m;
  if (f.i) devoiler(f); else if (!$('#scene').firstChild) scene(f);
  F.innerHTML = `<div class="verdict"><b>${r.vide ? 'Pas de réponse' : pile ? 'En plein dedans' : 'À ' + nb(r.d < 100 ? r.d : Math.round(r.d / 10) * 10) + '\u00a0km'}</b><span>+${nb(r.s)}</span></div><div class="jauge"><i style="width:${anime ? 0 : r.s / 50}%"></i></div>${P.multi ? '<div class="places" id="manchePlaces"></div>' : ''}<div class="info"></div><div class="suite"><button class="b r" id="bSuite" ${P.multi && !S?.hote ? 'disabled' : ''}>${apres()}</button></div>`; if (P.multi) $('#manchePlaces').innerHTML = places(true);
  F.scrollTop = 0; remplir(F.querySelector('.info'), f, true); $('#bSuite').onclick = suite; requestAnimationFrame(() => requestAnimationFrame(() => { const j = F.querySelector('.jauge i'); if (j) j.style.width = Math.max(1, r.s / 50) + '%'; }));
  Globe.monter($('#globe')); Globe.reveler(P.multi ? paires(f) : [{g: r.pt, a: f.g, r: f.r}], anime ? 1000 : 0, P.multi);
}
const apres = () => P.multi && !S?.hote ? `${nomDe(0)} lance la suite` : P.i + 1 < P.f.length ? 'Manche suivante' : 'Voir le score final';
function suite() { if (P.multi) { if (S?.hote) avancer(); return; } if (P.i + 1 < P.f.length) { P.i++; P.pt = null; P.ind = false; P.q = null; manche(true); } else finir(); }

const lic = l => { const m = l.match(/^CC (BY(?:-SA)?) (\d\.\d)(?: (\w\w))?/); return l === 'CC0' ? 'https://creativecommons.org/publicdomain/zero/1.0/deed.fr' : m ? `https://creativecommons.org/licenses/${m[1].toLowerCase()}/${m[2]}/${m[3] ? m[3] + '/' : 'deed.fr'}` : ''; };
const credit = f => `${aSon(f.m) ? f.m === 'langues' ? 'Voix' : 'Enregistrement' : 'Photo'} : <a target="_blank" rel="noopener" href="https://commons.wikimedia.org/wiki/File:${encodeURIComponent(f.f.replace(/ /g, '_'))}">${esc(f.a)}</a>, ${lic(f.l) ? `<a target="_blank" rel="noopener" href="${lic(f.l)}">${esc(f.l)}</a>` : esc(f.l)}${aSon(f.m) ? ', extrait' : f.w ? '' : ', recadrée'}`;
const TRAD = 'Tous les êtres humains naissent libres et égaux en dignité et en droits. Ils sont doués de raison et de conscience et doivent agir les uns envers les autres dans un esprit de fraternité.';
function remplir(box, f, jeu) {
  const t = f.m === 'mots' ? `« ${f.t} »` : f.t, attend = jeu && P?.q && !P.q.ok;                 // le texte d'un plat vendrait la mèche du quiz
  box.classList.toggle('plat', f.m === 'plats');
  box.innerHTML = `<h2>${esc(t)}</h2><p class="ou">${esc(ou(f))}</p>`
    + (attend ? '' : `<p class="x">${esc(f.x)}</p>`) + (aSon(f.m) ? '<div class="mini"></div>' : '') + (f.m === 'langues' ? phrase(f, 'rappel') : '')
    + (f.i ? `<figure><button class="vignette" aria-label="Voir la photo en grand"><img src="${image(photoDe(f), 960)}" alt="${esc(f.i.c)}"></button><figcaption>${esc(f.i.c)}</figcaption></figure>` : '')
    + (aImage(f.m) ? `<button class="vignette" aria-label="Voir la photo en grand"><img src="${image(f)}" alt="${esc(f.t)}"></button>` : '')
    + (f.m === 'langues' ? `<p class="trad">${TRAD}</p>` : '');
  box.querySelector('.vignette')?.addEventListener('click', () => agrandir(photoDe(f) || f)); const mi = box.querySelector('.mini'); if (mi) lecteur(mi, f); if (f.m === 'musiques') { mi.append(marquePage(f)); const s = document.createElement('p'); s.className = 'spot'; s.innerHTML = lienSpotify(f); mi.after(s); }
  if (f.m === 'plats') { const z = document.createElement('div'); box.append(z); attend ? quiz(z, f) : recette(z, f, jeu && P?.q); }
  if (f.m === 'rues') { const c = document.createElement('p'); c.className = 'cred'; c.innerHTML = 'Images : contributeurs de <a target="_blank" rel="noopener" href="https://www.mapillary.com/">Mapillary</a>, <a target="_blank" rel="noopener" href="https://creativecommons.org/licenses/by-sa/4.0/deed.fr">CC BY-SA 4.0</a>'; box.append(c); }
  if (f.a) { const c = document.createElement('p'); c.className = 'cred'; c.innerHTML = credit(f) + (f.i ? '<br>' + credit(photoDe(f)) : ''); box.append(c); }
  if (jeu) { const s = $('#bSuite'); if (P.multi && !S?.hote) return; s.classList.toggle('r', !attend); if (attend) s.textContent = 'Passer le quiz'; }
}
function quiz(z, f) {
  const q = P.q, puce = () => { z.className = 'quiz'; z.innerHTML = `<h3>Et dedans, il y a quoi ?</h3><p>Choisis quatre ingrédients. Chaque bon choix vaut 250 points.</p><div class="puces">${q.o.map((o, i) => `<button data-i="${i}" aria-pressed="${q.c.includes(o)}">${esc(o)}</button>`).join('')}</div><button class="b r" ${q.c.length === 4 ? '' : 'disabled'}>${q.c.length === 4 ? 'Goûter' : `Encore ${4 - q.c.length}`}</button>`;
    z.querySelectorAll('.puces button').forEach(b => b.onclick = () => { const o = q.o[b.dataset.i], n = q.c.indexOf(o); if (n >= 0) q.c.splice(n, 1); else if (q.c.length < 4) q.c.push(o); puce(); z.querySelector(`[data-i="${b.dataset.i}"]`).focus({preventScroll: true}); });
    z.querySelector('.b').onclick = () => { q.ok = true; P.res[P.i].b = 250 * q.c.filter(o => f.oui.includes(o)).length; if (P.multi) envoyer({t: 'bonus', i: P.i, b: P.res[P.i].b}); barre(); const s = $('#bSuite'); s.classList.add('r'); s.textContent = apres(); const x = document.createElement('p'); x.className = 'x'; x.textContent = f.x; $('#feuille .ou').after(x); recette(z, f, q); z.scrollIntoView({block: 'start', behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth'}); }; };
  puce();
}
function recette(z, f, q) {
  const R = f.rec, n = q ? q.c.filter(o => f.oui.includes(o)).length : 0; z.className = '';
  z.innerHTML = (q?.ok ? `<div class="quiz"><h3>${n === 4 ? 'Les quatre y sont' : n ? pl(n, 'bon ingrédient', 'bons ingrédients') + ' sur 4' : 'Aucun des quatre'}, +${nb(250 * n)}</h3><div class="puces">${q.o.map(o => `<button tabindex="-1" aria-pressed="${q.c.includes(o)}" class="${f.oui.includes(o) ? 'bon' : 'faux'}">${esc(o)}</button>`).join('')}</div></div>` : '')
    + `<div class="recette"><h3>La recette</h3><p class="meta">${R.n >= 8 ? 'Pour ' + R.n : 'Pour ' + R.n + ' personnes'}, ${esc(R.d)}</p><div class="deux"><ul>${R.i.map(x => `<li>${esc(x)}</li>`).join('')}</ul><ol>${R.e.map(x => `<li>${esc(x)}</li>`).join('')}</ol></div><button class="b">Copier la recette</button></div>`;
  z.querySelector('.recette .b').onclick = e => copier(e.currentTarget, `${f.t} (${ou(f)})\nPour ${R.n}, ${R.d}\n\n${R.i.map(x => '- ' + x).join('\n')}\n\n${R.e.map((x, i) => i + 1 + '. ' + x).join('\n')}`);
}
function copier(b, t) { const a = b.textContent; const dire = m => { b.textContent = m; setTimeout(() => b.textContent = a, 1800); }; try { navigator.clipboard.writeText(t).then(() => dire('Copié'), () => dire('La copie est bloquée ici')); } catch { dire('La copie est bloquée ici'); } }

// ───────── Fin de partie
const RANGS = [[.9, 'Cartographe'], [.75, 'Capitaine au long cours'], [.55, 'Guide de caravane'], [.35, 'Voyageur au long nez'], [0, 'Mangé par le serpent de mer']];
const NOM = p => p.type === 'defi' ? 'Défi du jour' : p.type === 'tour' ? 'Tour de l’île' : MODE[p.type].n + (p.filtre && p.filtre !== 'tout' && REGLAGE[p.type]?.[1][p.filtre] ? ', ' + REGLAGE[p.type][1][p.filtre][0].toLowerCase().replace(/^./, c => p.type === 'lieux' ? c.toUpperCase() : c) : '');
const cle = p => REGLAGE[p.type] && p.filtre !== 'tout' ? p.type + '-' + p.filtre : p.type;
const record = id => Math.max(0, ...Object.entries(mem.rec).filter(([k]) => k === id || k.startsWith(id + '-')).map(e => e[1]));
function finir() {
  const t = total(P), k = cle(P); P.e = 'fini'; P.avant = mem.rec[k] || 0; if (t > P.avant && P.type !== 'defi') mem.rec[k] = t; if (P.type === 'defi') mem.jours[P.d] ??= t; mem.parties++; garder(); aller('fin');
}
function dessinerFin() {
  if (P.multi) { finMulti(); return; }
  const t = total(P), mx = maxi(P), rang = RANGS.find(r => t / mx >= r[0])[1], bat = P.type !== 'defi' && t > P.avant && P.avant > 0, F = $('#fin');
  F.innerHTML = `<div class="haut"><div class="large"><button class="b retour" id="fRetour" style="background:none;justify-self:start;padding-left:8px">${ico.retour}L’île</button>${rang === RANGS.at(-1)[1] ? '<svg class="monstre" viewBox="0 0 250 130" aria-hidden="true"><use href="#serpent"/></svg>' : ''}<h1>${esc(rang)}</h1><p class="grand">${nb(t)} <small>sur ${nb(mx)}</small></p><p>${esc(NOM(P))}${bat ? `. Nouveau record, l’ancien était à ${nb(P.avant)}` : P.avant ? `. Ton record est à ${nb(P.avant)}` : ''}.</p></div><div id="finGlobe"></div></div>
  <div class="large"><ul class="manches">${P.f.map(([m, id], i) => { const f = fiche(m, id), r = P.res[i]; return `<li><button data-i="${i}">${tuile(f)}<span><b>${i + 1}. ${esc(f.t)}</b><small>${esc(ou(f))}, ${r.vide ? 'pas de réponse' : r.d <= f.r ? 'en plein dedans' : 'à ' + nb(r.d) + '\u00a0km'}${r.ind ? ', indice pris' : ''}</small></span><em>${nb(r.s + (r.b || 0))}</em></button></li>`; }).join('')}</ul>
  <div class="boutons"><button class="b r" id="fEncore">${P.type === 'defi' ? 'Faire un autre tour de l’île' : 'Rejouer'}</button><button class="b" id="fCopie">Copier le résultat</button></div></div>`;
  F.querySelectorAll('.manches button').forEach(b => b.onclick = () => ouvrir(fiche(...P.f[b.dataset.i]))); $('#fRetour').onclick = () => aller('accueil');
  $('#fEncore').onclick = () => lancer(P.type === 'defi' ? 'tour' : P.type, P.filtre);
  $('#fCopie').onclick = e => copier(e.currentTarget, `Hors carte, ${NOM(P).toLowerCase()}${P.type === 'defi' ? ' du ' + new Date().toLocaleDateString('fr-FR', {day: 'numeric', month: 'long'}).replace('défi du jour du', '') : ''} : ${nb(t)} sur ${nb(mx)}\n` + P.f.map(([m], i) => `${MODE[m].n} : ${nb(P.res[i].s + (P.res[i].b || 0))}`).join('\n'));
  Globe.monter($('#finGlobe')); Globe.reveler(P.f.map(([m, id], i) => ({g: P.res[i].pt, a: fiche(m, id).g, r: 0})), 900);
}
const tuile = (f, tag = 'span') => `<${tag} class="tuile ${f.m}">${aImage(f.m) || f.i ? `<img src="${image(photoDe(f) || f, 330)}" alt="" loading="lazy">` : f.m === 'musiques' ? '<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="48" fill="#1d0a33"/><circle cx="50" cy="50" r="38" fill="none" stroke="#7b52b5"/><circle cx="50" cy="50" r="29" fill="none" stroke="#7b52b5"/><circle cx="50" cy="50" r="18" fill="#e2301f"/><circle cx="50" cy="50" r="2.500" fill="#fff"/></svg>' : f.m === 'rues' ? '<img src="img/rues.webp" alt="" class="plan">' : f.m === 'langues' ? `<span style="font:400 22px Phrases,Ecritures,serif">${esc(f.s.replace(/^["\s]+/, '').slice(0, f.k === 'lat' ? 4 : 2))}</span>` : `<span style="font:400 14px Phrases,serif">${esc(f.t)}</span>`}</${tag}>`;

// ───────── Mettre de côté : une liste gardée dans ce navigateur, à reporter dans Spotify
const gardes = () => (mem.cote ||= []).map(id => fiche('musiques', id)).filter(Boolean);
const lienSpotify = f => f.k ? `Sur Spotify : <a target="_blank" rel="noopener" href="https://open.spotify.com/track/${f.k}">${esc(f.kn)}</a>` : `<a target="_blank" rel="noopener" href="https://open.spotify.com/search/${encodeURIComponent(f.q)}">Chercher ce style sur Spotify</a>`;
const ruban = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3h12v18l-6-5-6 5z" stroke="currentColor" stroke-width="2.400" stroke-linejoin="round"/></svg>';
function marquePage(f) {
  const b = document.createElement('button'), maj = () => { const la = (mem.cote ||= []).includes(f.id); b.setAttribute('aria-pressed', la); b.innerHTML = ruban + (la ? 'Mis de côté' : 'Mettre de côté'); }; b.className = 'b garde';
  b.onclick = () => { const i = mem.cote.indexOf(f.id); if (i < 0) mem.cote.push(f.id); else mem.cote.splice(i, 1); garder(); maj(); if (vue === 'carnet') { const y = scrollY; carnet(); scrollTo(0, y); } }; maj(); return b;
}
function playlist() {
  const L = gardes(), k = L.filter(f => f.k);
  return `<section class="rayon cote" data-m="musiques" id="playlist"><h2>Ma playlist <small>${L.length ? pl(L.length, 'morceau', 'morceaux') : ''}</small></h2>` + (L.length ? `<ol>${L.map(f => `<li><button class="case" data-m="musiques" data-id="${f.id}">${tuile(f)}<span><b>${esc(f.t)}</b><small>${esc(ou(f))}</small></span></button><span class="act">${f.k ? `<a class="b" target="_blank" rel="noopener" href="https://open.spotify.com/track/${f.k}" aria-label="Ouvrir ${esc(f.kn)} dans Spotify">Ouvrir</a>` : `<a class="b" target="_blank" rel="noopener" href="https://open.spotify.com/search/${encodeURIComponent(f.q)}">Chercher</a>`}<button class="rond" data-oter="${f.id}" aria-label="Retirer ${esc(f.t)}">${ico.croix}</button></span></li>`).join('')}</ol>`
    + (k.length ? `<button class="b r" data-spot>${k.length > 1 ? `Copier les ${k.length} morceaux` : 'Copier le morceau'} pour Spotify</button><p>Dans l’application Spotify sur ordinateur, crée une playlist, clique dans sa page et fais Ctrl+V. Si rien ne se passe, passe par « Ouvrir », puis ajoute chaque titre à ta playlist.</p><p>Spotify n’a pas toujours le même enregistrement que le jeu : le lien mène alors à une version proche.</p>` : '')
    : '<p>Quand une musique te plaît, touche « Mettre de côté » après la réponse. Elle t’attend ici, prête à partir dans Spotify.</p>') + '</section>';
}

// ───────── Fiche d'une découverte
function ouvrir(f) { const d = $('#fiche'); d.innerHTML = `<button class="rond ferme" aria-label="Fermer">${ico.croix}</button><div class="dedans info"></div>`; remplir(d.querySelector('.info'), f, false); d.querySelector('.ferme').onclick = () => d.close(); d.showModal(); d.scrollTop = 0; }
$('#fiche').addEventListener('close', () => Son.stop());
for (const d of ['#fiche', '#depart']) $(d).addEventListener('click', e => { if (e.target === e.currentTarget) e.currentTarget.close(); });

// ───────── Carnet
function carnet() {
  const C = $('#carnet'), tot = OUVERTS.reduce((s, m) => s + FICHES[m.id].length, 0), n = OUVERTS.reduce((s, m) => s + vus(m.id).length, 0);
  C.innerHTML = `<div class="tetiere"><div class="large"><button class="b retour" style="background:none;padding-left:8px" data-r>${ico.retour}L’île</button><h1>Carnet</h1><p>${n ? `${pl(n, 'découverte')} sur ${tot}. Touche une case pour revoir la fiche, la recette ou l’enregistrement.` : `Vide pour l’instant : ${tot} découvertes à faire. Chaque manche jouée ajoute sa fiche ici, avec la recette pour les plats.`}</p><button class="b f" data-t>${mem.tout ? 'Cacher ce que je n’ai pas trouvé' : 'Tout montrer, quitte à gâcher la surprise'}</button></div></div><div class="large">` + playlist()
    + OUVERTS.map(m => { const v = vus(m.id), L = FICHES[m.id]; return `<section class="rayon" data-m="${m.id}"><h2>${m.n} <small>${v.length} sur ${L.length}</small></h2>${v.length || mem.tout ? '' : `<p>Rien encore de ce côté de l’île.</p><button class="b" data-j="${m.id}">Jouer</button>`}<div class="grille">${L.filter(f => v.includes(f.id) || mem.tout).map(f => `<button class="case" data-m="${m.id}" data-id="${esc(f.id)}">${tuile(f)}<small>${esc(m.id === 'mots' ? f.p : f.t)}</small></button>`).join('')}${v.length && v.length < L.length && !mem.tout ? `<button class="vide" data-j="${m.id}" aria-label="${pl(L.length - v.length, 'découverte')} à faire, jouer">+${L.length - v.length}</button>` : ''}</div></section>`; }).join('') + `<p style="padding:26px 0 40px"><button class="b" data-z>Effacer mes scores et mon carnet</button></p></div>`;
  C.querySelector('[data-r]').onclick = () => aller('accueil'); C.querySelector('[data-t]').onclick = () => { mem.tout = !mem.tout; garder(); const y = scrollY; carnet(); scrollTo(0, y); };
  C.querySelectorAll('[data-oter]').forEach(b => b.onclick = () => { mem.cote = mem.cote.filter(id => id !== b.dataset.oter); garder(); const y = scrollY; carnet(); scrollTo(0, y); }); const sp = C.querySelector('[data-spot]'); if (sp) sp.onclick = () => copier(sp, gardes().filter(f => f.k).map(f => 'spotify:track:' + f.k).join('\n'));
  C.querySelectorAll('[data-id]').forEach(b => b.onclick = () => ouvrir(fiche(b.dataset.m, b.dataset.id))); C.querySelectorAll('[data-j]').forEach(b => b.onclick = () => choisir(b.dataset.j));
  const z = C.querySelector('[data-z]'); z.onclick = () => { if (!z.dataset.s) { z.dataset.s = 1; z.textContent = 'Toucher encore pour tout effacer'; return; } mem = {rec: {}, vus: {}, tire: {}, jours: {}, parties: 0, tout: false, cote: mem.cote || [], globe: mem.globe}; garder(); carnet(); scrollTo(0, 0); };
}

// ───────── Crédits
function credits() {
  const L = L => L.map(m => `<details><summary>${MODE[m].n} : ${pl(FICHES[m].length, MODE[m].u)}</summary><ul>${FICHES[m].map(f => `<li>${esc(f.t)}. ${credit(f)}${f.i ? '. ' + credit(photoDe(f)) : ''}</li>`).join('')}</ul></details>`).join('');
  $('#credits').innerHTML = `<div class="tetiere"><div class="large"><button class="b retour" style="background:none;padding-left:8px" data-r>${ico.retour}L’île</button><h1>Crédits</h1></div></div><div class="large"><div class="corps">
  <p>Hors carte est un jeu indépendant, sans lien avec GeoGuessr ni Google. </p>
  <h2>Photos</h2><p>Elles viennent de Wikimedia Commons, sous licence libre. Chaque fiche donne l’auteur et la licence. Celles des musiciens et des instruments sont rangées avec les musiques.</p>${L(['lieux', 'plats', 'ciel', 'motifs'])}
  <h2>Musiques et voix</h2><p>Ce sont de vrais enregistrements, publiés sur Wikimedia Commons sous licence libre ou dans le domaine public. La plupart des voix viennent des bénévoles de <a target="_blank" rel="noopener" href="https://librivox.org/">LibriVox</a>. La plupart des photos et tous les sons sont chargés directement depuis les serveurs de Wikimedia, qui voient donc passer ton adresse IP, comme quand tu lis Wikipédia.</p>${L(['musiques', 'langues'])}
  <h2>Textes</h2><p>La phrase des langues est l’article 1 de la Déclaration universelle des droits de l’homme, dans les traductions réunies par le projet <a target="_blank" rel="noopener" href="https://www.unicode.org/udhr/">UDHR in Unicode</a>. Recettes, histoires de mots, fiches et indices ont été rédigés par Claude : une erreur est possible, surtout dans les étymologies, où les spécialistes ne sont pas toujours d’accord.</p>
  <h2>Gramophone et globe</h2><p>Le gramophone est un EMG Mark Xb fabriqué à la main vers 1934, <a target="_blank" rel="noopener" href="https://commons.wikimedia.org/wiki/File:EMG_Mark_Xb_handmade_gramophone,_c_1934._(9660572765).jpg">photo du Science Museum de Londres</a>, <a target="_blank" rel="noopener" href="https://creativecommons.org/licenses/by-sa/2.0/deed.fr">CC BY-SA 2.0</a>, détourée et animée ; les sillons viennent d’un <a target="_blank" rel="noopener" href="https://commons.wikimedia.org/wiki/File:Record,_gramophone_(AM_14129-3).jpg">disque du musée d’Auckland</a>, <a target="_blank" rel="noopener" href="https://creativecommons.org/licenses/by/4.0/deed.fr">CC BY 4.0</a>. Le globe porte les <a target="_blank" rel="noopener" href="https://commons.wikimedia.org/wiki/File:Rand_McNally_%26_Co.%27s_new_twelve_inch_terrestrial_globe_(gores)._LOC_2007627521.jpg">fuseaux d’un globe Rand McNally de 1887</a>, Bibliothèque du Congrès, domaine public. Les frontières et les noms modernes sont dessinés par-dessus : ceux de la gravure sont de son époque.</p>
  <h2>Rues</h2><p>Les images de rue viennent de <a target="_blank" rel="noopener" href="https://www.mapillary.com/">Mapillary</a>, prises par ses contributeurs, sous licence CC BY-SA 4.0. Elles sont chargées depuis ses serveurs, qui appartiennent à Meta et voient passer ton adresse IP.</p>
  <h2>Parties à plusieurs</h2><p>Les navigateurs des joueurs se parlent directement, avec la bibliothèque PeerJS (licence MIT). Le serveur public de PeerJS sert à les mettre en relation. Les autres joueurs peuvent donc techniquement voir ton adresse IP. Rien n’est enregistré : le salon disparaît quand l’hôte ferme sa page.</p>
  <h2>Carte et lettres</h2><p>Fond de carte <a target="_blank" rel="noopener" href="https://www.naturalearthdata.com/">Natural Earth</a>, domaine public, retouché : la Crimée, le Golan et le Sahara occidental y suivent la position de l’ONU. Les territoires peu ou pas reconnus, comme le Kosovo, Taïwan ou le Somaliland, gardent leur nom. Globe dessiné avec d3-geo. Caractères Sofia Sans, Noto et une version réduite de Gentium Book Plus, sous licence OFL. Le détail des licences est dans <a target="_blank" href="LICENCES.txt">LICENCES.txt</a>.</p></div></div>`;
  $('#credits [data-r]').onclick = () => aller('accueil');
}

// ───────── Accueil : l'île
function ile() {
  const E = ILE.e, dec = {ciel: [-6, 0], lieux: [6, -14], langues: [2, 0], plats: [0, 0], motifs: [6, -6], musiques: [-14, 72], mots: [4, 6], rues: [0, 0]}, cote = ILE.cote + ILE.p.ilots + ILE.p.rues;
  $('#ile').innerHTML = [58, 40, 24].map((w, i) => `<path d="${cote}" fill="none" stroke="var(--vague)" stroke-width="${w * 2}" stroke-linejoin="round" opacity="${[.35, .4, .55][i]}"/>`).join('')
    + `<path d="${cote}" transform="translate(7 12)" fill="#06202e" opacity=".34"/><image href="img/ile.webp" width="800" height="880" preserveAspectRatio="none"/><image href="img/rues.webp" x="708" y="40" width="200" height="300"/>`
    + `<g transform="translate(556 790) scale(.86)"><use href="#serpent" width="250" height="130"/></g><text class="dragons" x="30" y="880">Hic sunt dracones</text>`
    + MODES.map(m => { const [x, y] = [E[m.id][0] + dec[m.id][0], E[m.id][1] + dec[m.id][1]], r = record(m.id), w = m.n.length * 17.5 + 40, h = r ? 88 : 60, s = `${nb(r || 0)}`; return `<g class="prov" role="button" tabindex="0" data-m="${m.id}" aria-label="${m.n}${r ? ', record ' + s : ''}"><path d="${ILE.p[m.id]}"/><rect class="ombre" x="${x - w / 2 + 4}" y="${y - 24}" width="${w}" height="${h}" rx="7"/><rect class="pap" x="${x - w / 2}" y="${y - 30}" width="${w}" height="${h}" rx="7"/><text x="${x}" y="${y + 16}">${m.n}</text>${r ? `<text class="s" x="${x}" y="${y + 45}">${s}</text>` : ''}</g>`; }).join('');
  $('#ile').querySelectorAll('.prov').forEach(g => { g.onclick = () => choisir(g.dataset.m); g.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); choisir(g.dataset.m); } }; });
}
function accueil() {
  ile(); const d = auj(), fait = mem.jours[d], n = MODES.reduce((s, m) => s + vus(m.id).length, 0), J = $('#jour'), enCours = P && P.e !== 'fini';
  J.innerHTML = (enCours ? `<button class="b f" id="bReprendre">Reprendre : ${esc(NOM(P))}, manche ${P.i + 1}</button>` : '')
    + (fait != null ? `<button class="b r" id="bTour"><span class="pastille">${ico.punaise}</span><span>Tour de l’île<small>Défi du jour joué : ${nb(fait)} points. Le prochain arrive demain.</small></span></button>` : `<button class="b r" id="bDefi"><span class="pastille">${ico.punaise}</span><span>Défi du jour<small>Sept manches, une par province</small></span></button>`);
  const V = {lieux: '-178px -45px', plats: '-150px -140px', musiques: '-70px -216px', langues: '-60px -124px', mots: '-208px -262px', ciel: '-66px -72px', motifs: '-238px -158px', rues: '0px 0px'};
  $('#jeux').innerHTML = MODES.map(m => `<li><button data-m="${m.id}"><i class="v-${m.id}" style="--x:${V[m.id].split(' ')[0]};--y:${V[m.id].split(' ')[1]}"></i><span><b>${m.n}</b><small>${m.id === 'rues' && !CLE ? 'Bientôt ouvert' : m.q + ' ' + pl(FICHES[m.id].length, m.u)}</small></span><em>${record(m.id) ? nb(record(m.id)) : ''}</em></button></li>`).join('');
  $('#jeux').querySelectorAll('button').forEach(b => b.onclick = () => choisir(b.dataset.m));
  $('#bilan').textContent = n ? `${pl(n, 'découverte')} dans ton carnet` : `${OUVERTS.reduce((s, m) => s + FICHES[m.id].length, 0)} découvertes à faire`;
  $('#bMulti').firstElementChild.nextElementSibling.innerHTML = S ? `Salon ${S.code}<small>Revenir avec les autres</small>` : 'Jouer à plusieurs<small>De 2 à 10, chacun sur son écran</small>'; const nc = gardes().length; $('#bPlaylist').hidden = !nc; $('#bPlaylist').textContent = `Ma playlist, ${pl(nc, 'morceau', 'morceaux')}`; if ($('#bTour')) $('#bTour').onclick = () => lancer('tour'); if ($('#bDefi')) $('#bDefi').onclick = () => lancer('defi'); if ($('#bReprendre')) $('#bReprendre').onclick = reprendre;
}
function reafficher() { P.e === 'vu' ? reponse(false) : manche(false); }
function reprendre() { aller('jeu'); reafficher(); }
const reglage = {lieux: 'tout', musiques: 'facile'};
function choisir(id) {
  const m = MODE[id], D = $('#depart'), [titre, choix] = REGLAGE[id] || [], cl = () => cle({type: id, filtre: reglage[id] || 'tout'});
  D.dataset.m = id;
  D.innerHTML = `<button class="rond ferme" aria-label="Fermer">${ico.croix}</button><div class="bandeau ${id}">${m.b ? `<img src="${image(fiche(id, m.b), 960)}" alt="">` : {langues: 'ა አ 한 ក あ ß ہ', mots: 'gong moka sauna', musiques: '', rues: ''}[id]}</div><div class="dedans"><h2>${m.n}</h2><p>${m.d}</p>${choix ? `<fieldset><legend>${titre}</legend><div class="puces">${Object.entries(choix).map(([k, [n, f]]) => `<button data-f="${k}">${n}<small>${FICHES[id].filter(f).length}</small></button>`).join('')}</div><p class="mot-niveau" aria-live="polite" hidden></p></fieldset>` : ''}<p class="rec"></p><button class="b r" ${id === 'rues' && !CLE ? 'disabled' : ''}>${id === 'rues' && !CLE ? 'Bientôt ouvert' : 'Jouer cinq manches'}</button></div>`;
  const maj = () => { const r = mem.rec[cl()], x = choix?.[reglage[id]]?.[2], N = D.querySelector('.mot-niveau'); D.querySelector('.rec').textContent = `${pl(FICHES[id].length, m.u)} en tout, ${vus(id).length} dans ton carnet.${r ? ' Record : ' + nb(r) + '.' : ''}`; if (N) { N.hidden = !x; N.textContent = x || ''; } D.querySelectorAll('[data-f]').forEach(b => b.setAttribute('aria-pressed', b.dataset.f === reglage[id])); };
  maj(); D.querySelectorAll('[data-f]').forEach(b => b.onclick = () => { reglage[id] = b.dataset.f; maj(); }); D.querySelector('.ferme').onclick = () => D.close(); D.querySelector('.b.r').onclick = () => { D.close(); lancer(id, reglage[id]); }; D.showModal(); D.scrollTop = 0; D.querySelector('.b.r').focus({preventScroll: true});
}

// ───────── À plusieurs : un salon, un code. L'hôte tient l'état de la partie et l'envoie en entier à chaque changement ; chaque page s'y accorde
let S = null, Reseau = null, tic = 0;                 // S = {hote, moi, code, net, etat} ; chez l'hôte, en plus : js (joueurs), reg (réglages), p (partie), minuteur
const TEINTES = ['#e2301f', '#2f6fd6', '#0f8a4c', '#8a3fc7', '#e08600', '#00939b', '#d6337c', '#7a5230', '#52656f', '#8f9900'], TEMPS = {0: 'Sans limite', 60: '1 minute', 90: '1 min 30', 120: '2 minutes'};
const nettoyer = n => String(n ?? '').normalize('NFC').replace(/[^\p{L}\p{N} '’-]/gu, '').trim().slice(0, 14), codePropre = c => String(c ?? '').toUpperCase().replace(/[^A-Z]/g, '').slice(0, 4);
const nomDe = n => S?.etat?.js[n]?.nom || 'L’hôte', lien = c => location.origin + location.pathname.replace(/index\.html$/, '') + (/^(localhost|127\.)/.test(location.hostname) ? location.search : '') + '#salon-' + c;
const liste = a => a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' et ' + a.at(-1);
const cumul = j => j.res.reduce((t, r) => t + (r ? r.s + (r.b || 0) : 0), 0);
let identite; try { identite = sessionStorage.getItem('hors-carte-joueur'); } catch {} identite ||= Array.from(crypto.getRandomValues(new Uint32Array(3)), n => n.toString(36)).join('');
try { sessionStorage.setItem('hors-carte-joueur', identite); } catch {}
const dernierCode = c => { try { if (c != null) sessionStorage.setItem('hors-carte-salon', c); return sessionStorage.getItem('hors-carte-salon') || ''; } catch { return ''; } };

// ── côté hôte
const envoyer = m => { if (!S) return; if (S.hote) recevoir(S.js[0], m); else S.net.envoyer(m); };
function cliche(n) {
  const p = S.p, cache = p && p.e === 'cherche';
  return {t: 'etat', moi: n, code: S.code, reg: S.reg, js: S.js.map((j, i) => ({nom: j.nom, la: j.la, pret: !!(p && j.res[p.i]), res: i === n || !cache ? j.res : j.res.slice(0, p.i)})), p: p && {k: p.k, type: p.type, filtre: p.filtre, d: p.d, f: p.f, i: p.i, e: p.e, reste: p.fin ? Math.max(0, p.fin - Date.now()) : 0}};
}
function diffuser() { if (!S?.hote) return; S.js.forEach((j, n) => { if (n && j.la) j.lien.envoyer(cliche(n)); }); accorder(cliche(0)); }
const nombre = (v, a, b) => Number.isFinite(v) ? Math.max(a, Math.min(b, v)) : 0;
const verifier = r => { const pt = Array.isArray(r?.pt) && r.pt.length === 2 && r.pt.every(Number.isFinite) ? [nombre(r.pt[0], -180, 180), nombre(r.pt[1], -90, 90)] : null; return !pt || r.vide ? VIDE() : {d: nombre(r.d, 0, 20100), s: Math.round(nombre(r.s, 0, PLEIN)), ind: !!r.ind, pt, b: 0}; };
function recevoir(j, m) {
  const p = S?.p; if (!S?.hote) return;
  if (m.t === 'rep' && p && p.e === 'cherche' && m.i === p.i && !j.res[p.i]) { j.res[p.i] = verifier(m.r); diffuser(); tousPrets(); }
  else if (m.t === 'bonus' && p && p.e !== 'cherche' && m.i === p.i && j.res[p.i] && p.f[p.i][0] === 'plats') { j.res[p.i].b = Math.round(nombre(m.b, 0, 1000)); diffuser(); }
  else if (m.t === 'la') diffuser();
}
function tousPrets() { const p = S?.p; if (p?.e === 'cherche' && S.js.every(j => !j.la || j.res[p.i])) devoilerTous(); }
function devoilerTous() { const p = S?.p; if (p?.e !== 'cherche') return; clearTimeout(S.minuteur); S.js.forEach(j => j.res[p.i] ||= VIDE()); p.e = 'vu'; diffuser(); }
function ouvrirManche() { const p = S.p; p.e = 'cherche'; clearTimeout(S.minuteur); p.fin = S.reg.temps ? Date.now() + S.reg.temps * 1000 : 0; if (p.fin) S.minuteur = setTimeout(devoilerTous, S.reg.temps * 1000 + 2500); diffuser(); }
function demarrerPartie() { const {type, filtre} = S.reg, t = lancer(type, filtre, true); S.js = S.js.filter((j, n) => !n || j.la); S.js.forEach(j => j.res = []); S.p = {...t, k: Date.now(), i: 0}; ouvrirManche(); }
function avancer() { const p = S?.p; if (p?.e !== 'vu') return; if (p.i + 1 < p.f.length) { p.i++; ouvrirManche(); } else { p.e = 'fini'; diffuser(); } }
const accueillir = {
  arrive(L, m) {
    if (!S) return 'La partie est fermée.'; const cle = String(m.cle || '').slice(0, 40); let j = S.js.find((x, n) => n && x.cle === cle);
    if (j) { if (j.la && j.lien !== L) j.lien.couper(); } else { if (S.js.length >= TEINTES.length) return 'La partie est complète : dix joueurs au maximum.'; j = {cle, res: []}; S.js.push(j); for (let i = 0; S.p && i < S.p.i + (S.p.e === 'cherche' ? 0 : 1); i++) j.res[i] = VIDE(); }
    let nom = nettoyer(m.nom) || 'Invité', n = 2; const base = nom.slice(0, 12); while (S.js.some(x => x !== j && x.nom === nom)) nom = base + ' ' + n++; Object.assign(j, {nom, lien: L, la: true}); L.j = j;
  },
  part(L) { if (S && L.j?.lien === L) { L.j.la = false; if (!S.p) S.js = S.js.filter(j => j !== L.j); diffuser(); tousPrets(); } },
  recoit(L, m) { if (L.j?.lien === L) recevoir(L.j, m); }
};

// ── toutes les pages : se mettre d'accord avec l'état reçu
function accorder(e) {
  if (!S || !Array.isArray(e?.js)) return; S.etat = e; S.moi = e.moi; const p = e.p, moi = e.js[e.moi];
  if (p && p.e !== 'fini' && p.f.every(([m, id]) => fiche(m, id))) {
    if (P?.k !== p.k) P = {multi: true, k: p.k, type: p.type, filtre: p.filtre, d: p.d, f: p.f, i: -1, e: '', ind: false, pt: null, res: [], q: null, avant: 0};
    if (P.i !== p.i) { P.i = p.i; P.pt = null; P.ind = false; P.q = null; P.res = Array.from({length: p.i}, (_, i) => moi.res[i] || VIDE()); if (moi.res[p.i]) P.res.push(moi.res[p.i]); P.fin = p.reste ? performance.now() + p.reste : 0; aller('jeu'); manche(true); }
    if (p.e === 'vu' && P.e !== 'vu') { P.res[p.i] = moi.res[p.i] || VIDE(); P.e = 'vu'; P.q = preparerQuiz(cour()); decouvrir(cour()); if (vue !== 'jeu') aller('jeu'); reponse(true); }
    else if (P.e === 'attente') attendre(); else if (P.e === 'vu') { const z = $('#manchePlaces'); if (z) z.innerHTML = places(true); }
  } else if (p?.e === 'fini' && P?.k === p.k) { if (P.e !== 'fini') { P.e = 'fini'; mem.parties++; garder(); aller('fin'); } else if (vue === 'fin') $('#finPlaces').innerHTML = places(); }
  if (vue === 'salon') salon();
}
const classer = () => (S?.etat?.js || []).map((j, n) => ({...j, n, tot: cumul(j)})).sort((a, b) => b.tot - a.tot || a.n - b.n);
function places(manche) {
  const L = classer(); return `<ol class="classement">${L.map(j => { const r = manche && j.res[P.i], rg = 1 + L.filter(x => x.tot > j.tot).length; return `<li class="${j.n === S.moi ? 'moi' : ''}${j.la ? '' : ' parti'}"><em>${rg}</em><i style="background:${TEINTES[j.n]}"></i><b>${esc(j.nom)}${j.la ? '' : ' <small>(parti)</small>'}</b>${manche ? `<span>${!r || r.vide ? 'pas de réponse' : nb(r.d) + '\u00a0km'}</span><span>+${nb(r ? r.s + (r.b || 0) : 0)}</span>` : ''}<strong>${nb(j.tot)}</strong></li>`; }).join('')}</ol>`;
}
const paires = f => [{g: null, a: f.g, r: f.r}, ...S.etat.js.map((j, n) => ({g: j.res[P.i]?.pt, a: f.g, r: 0, c: TEINTES[n], nom: j.nom, moi: n === S.moi})).filter(m => m.g).sort((a, b) => a.moi - b.moi)];
function attendre() {
  const J = S?.etat?.js || [], n = J.filter((j, i) => j.la && !j.pret && i !== S?.moi).map(j => j.nom), v = $('#bValider'), i = $('#bIndice');
  Globe.figer(); $('#aide').textContent = n.length ? `C’est noté. On attend ${liste(n)}.` : 'C’est noté.'; v.disabled = true; v.textContent = 'Réponse envoyée'; i.hidden = !S?.hote; i.disabled = false; i.textContent = 'Montrer la réponse'; compte();
}
function compte() {
  clearInterval(tic); const C = $('#chrono'); C.hidden = true; $('#bIndice').hidden = false; if (P?.e === 'attente' && !S?.hote) $('#bIndice').hidden = true;
  if (!P?.multi || !P.fin || P.e !== 'cherche' && P.e !== 'attente') return;
  const pas = () => { if (!P?.fin || P.e !== 'cherche' && P.e !== 'attente') { clearInterval(tic); C.hidden = true; return; } const s = Math.max(0, Math.ceil((P.fin - performance.now()) / 1000)); C.hidden = false; C.textContent = `${s / 60 | 0}:${String(s % 60).padStart(2, '0')}`; C.classList.toggle('presse', s <= 10); if (!s && P.e === 'cherche') valider(true); };
  pas(); tic = setInterval(pas, 250);
}
function finMulti() {
  const L = classer(), moi = L.find(j => j.n === S?.moi), rg = 1 + L.filter(x => x.tot > (moi?.tot || 0)).length, egal = L.filter(x => x.tot === moi?.tot).length > 1, F = $('#fin');
  F.innerHTML = `<div class="haut"><div class="large"><button class="b retour" id="fRetour" style="background:none;justify-self:start;padding-left:8px">${ico.retour}Le salon</button><h1>${rg === 1 ? egal ? 'Premier ex æquo' : L.length > 1 ? 'Tu gagnes la partie' : 'Partie finie' : `${rg}ᵉ sur ${L.length}`}</h1><p class="grand">${nb(total(P))} <small>sur ${nb(maxi(P))}</small></p><p>${esc(NOM(P))}, à plusieurs.</p></div></div>
  <div class="large"><h2 class="inter">Le classement</h2><div class="places" id="finPlaces">${places()}</div><div class="boutons">${S?.hote ? '<button class="b r" id="fEncore">Rejouer, mêmes réglages</button>' : ''}<button class="b${S?.hote ? '' : ' r'}" id="fSalon">Retour au salon</button></div><h2 class="inter">Tes manches</h2><ul class="manches">${P.f.map(([m, id], i) => { const f = fiche(m, id), r = P.res[i] || VIDE(); return `<li><button data-i="${i}">${tuile(f)}<span><b>${i + 1}. ${esc(f.t)}</b><small>${esc(ou(f))}, ${r.vide ? 'pas de réponse' : 'à ' + nb(r.d) + '\u00a0km'}</small></span><em>${nb(r.s + (r.b || 0))}</em></button></li>`; }).join('')}</ul></div>`;
  F.querySelectorAll('.manches button').forEach(b => b.onclick = () => ouvrir(fiche(...P.f[b.dataset.i]))); $('#fRetour').onclick = $('#fSalon').onclick = () => aller('salon'); if (S?.hote) $('#fEncore').onclick = demarrerPartie;
}

// ── le salon
let avis = '', codeVoulu = '', occupe = false;
function quitterSalon() { if (!S) return; const x = S; S = null; clearTimeout(x.minuteur); x.net?.fermer(); dernierCode(''); if (P?.multi) { P = null; compte(); } }
async function ouvrirSalon(code) {
  if (occupe) return; const nom = nettoyer($('#sNom').value); if (!nom) { avis = 'Choisis d’abord un nom.'; salon(); $('#sNom').focus(); return; }
  if (code !== null && code.length !== 4) { avis = 'Le code fait quatre lettres.'; salon(); $('#sCode').focus(); return; }
  mem.nom = nom; garder(); if (P?.multi) P = null; occupe = true; avis = code === null ? 'Création du salon…' : 'Connexion…'; codeVoulu = code || ''; salon();
  try {
    Reseau ||= await import('./reseau.js');
    if (code === null) { const net = await Reseau.creer(accueillir); S = {hote: true, moi: 0, code: net.code, net, js: [{nom, la: true, res: [], cle: identite}], reg: {type: 'tour', filtre: 'tout', temps: 90}, p: null}; avis = ''; occupe = false; if (vue === 'salon') location.replace('#salon-' + S.code); diffuser(); }
    else { const net = await Reseau.rejoindre(code, {nom, cle: identite, recoit: m => { if (m.t === 'etat' && S?.net === net) accorder(m); }, perdu: m => { if (S?.net !== net) return; S = null; if (P?.multi) { P = null; compte(); } codeVoulu = code; avis = m || 'La connexion avec l’hôte est coupée. Tu peux revenir : tes points sont gardés.'; if (m) { codeVoulu = ''; dernierCode(''); } vue === 'salon' ? salon() : aller('salon'); }}); S = {hote: false, moi: -1, code, net, etat: null}; dernierCode(code); avis = ''; occupe = false; if (vue === 'salon') { location.replace('#salon-' + code); salon(); } }
  } catch (e) { occupe = false; avis = Reseau ? Reseau.pourquoi(e) : 'Le module réseau n’a pas pu se charger.'; if (vue === 'salon') salon(); }
}
function salon() {
  const Z = $('#salon'), e = S?.etat, saisie = Z.querySelector('#sNom')?.value, sc = Z.querySelector('#sCode')?.value, tete = (h, t) => `<div class="tetiere"><div class="large"><button class="b retour" style="background:none;padding-left:8px" data-r>${ico.retour}${S ? 'Quitter le salon' : 'L’île'}</button><h1>${h}</h1><p>${t}</p></div></div>`;
  if (!S) {
    Z.innerHTML = tete('À plusieurs', 'De deux à dix, chacun sur son écran. Tout le monde cherche la même chose en même temps, puis les punaises se découvrent ensemble.') + `<div class="large corps"><p class="avis" role="status" ${avis ? '' : 'hidden'}>${esc(avis)}</p><label class="champ">Ton nom<input id="sNom" maxlength="14" autocomplete="nickname" value="${esc(saisie ?? mem.nom ?? '')}"></label>
      <div class="deux-portes"><form id="fRejoindre"><h2>Rejoindre</h2><label class="champ">Code reçu<input id="sCode" class="code" maxlength="4" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="ABCD" value="${esc(sc || codeVoulu || '')}"></label><button class="b${codeVoulu ? ' r' : ''}" ${occupe ? 'disabled' : ''}>Entrer dans la partie</button></form><form id="fCreer"><h2>Créer</h2><p>Tu reçois un code à envoyer aux autres. Garde cette page ouverte : c’est elle qui tient la partie.</p><button class="b${codeVoulu ? '' : ' r'}" ${occupe ? 'disabled' : ''}>Créer un salon</button></form></div></div>`;
    $('#fRejoindre').onsubmit = x => { x.preventDefault(); ouvrirSalon(codePropre($('#sCode').value)); }; $('#fCreer').onsubmit = x => { x.preventDefault(); ouvrirSalon(null); }; $('#sCode').oninput = x => { x.target.value = codePropre(x.target.value); };
  } else {
    const J = e?.js || [], reg = e?.reg || {}, R = REGLAGE[reg.type], jeu = reg.type === 'tour' ? 'Tour de l’île' : MODE[reg.type]?.n, joue = e?.p && e.p.e !== 'fini', puces = (n, L, v) => `<fieldset><legend>${n}</legend><div class="puces">${L.map(([k, t]) => `<button data-${v}="${k}" aria-pressed="${String(reg[v]) === String(k)}">${t}</button>`).join('')}</div></fieldset>`;
    Z.innerHTML = tete('Salon', 'Envoie le lien ou dicte le code.') + `<div class="large corps"><div class="invite"><strong class="code" aria-label="Code ${S.code.split('').join(' ')}">${S.code}</strong><div><button class="b f2" data-lien>Copier le lien</button>${navigator.share ? '<button class="b f2" data-part>Partager</button>' : ''}</div></div>
      <h2>${pl(J.filter(j => j.la).length, 'joueur')}</h2><ul class="joueurs">${J.map((j, n) => `<li class="${j.la ? '' : 'parti'}"><i style="background:${TEINTES[n]}"></i>${esc(j.nom)}${n === S.moi ? ' <small>(toi)</small>' : ''}${n ? '' : ' <small>hôte</small>'}</li>`).join('')}</ul>`
      + (joue ? `<button class="b r" data-jeu>Revenir à la partie</button>` : S.hote ? `<h2>La partie</h2>${puces('Quel jeu ?', [['tour', 'Tour de l’île<small>un de chaque</small>'], ...OUVERTS.map(m => [m.id, m.n])], 'type')}${R ? puces(R[0], Object.entries(R[1]).map(([k, [n]]) => [k, n]), 'filtre') : ''}${puces('Temps par manche', Object.entries(TEMPS), 'temps')}<button class="b r" data-go>${J.filter(j => j.la).length > 1 ? 'Lancer la partie' : 'Lancer, même seul'}</button>`
      : `<h2>La partie</h2><p>${jeu ? `${esc(jeu)}${R && reg.filtre !== 'tout' ? ', ' + esc(R[1][reg.filtre]?.[0].toLowerCase()) : ''}. ${reg.temps ? TEMPS[reg.temps] + ' par manche' : 'Sans limite de temps'}.` : ''} ${esc(nomDe(0))} choisit et lance.</p>`) + '</div>';
    const cp = Z.querySelector('[data-lien]'); cp.onclick = () => copier(cp, lien(S.code)); const sh = Z.querySelector('[data-part]'); if (sh) sh.onclick = () => navigator.share({title: 'Hors carte', text: `Rejoins ma partie de Hors carte, code ${S.code}`, url: lien(S.code)}).catch(() => {});
    const regler = (k, v) => { S.reg[k] = v; if (k === 'type') S.reg.filtre = v === 'musiques' ? 'facile' : 'tout'; const y = scrollY; diffuser(); scrollTo(0, y); Z.querySelector(`[data-${k}="${v}"]`)?.focus({preventScroll: true}); };
    for (const k of ['type', 'filtre', 'temps']) Z.querySelectorAll(`[data-${k}]`).forEach(b => b.onclick = () => regler(k, k === 'temps' ? +b.dataset[k] : b.dataset[k]));
    const go = Z.querySelector('[data-go]'), jx = Z.querySelector('[data-jeu]'); if (go) go.onclick = demarrerPartie; if (jx) jx.onclick = reprendre;
  }
  const q = Z.querySelector('[data-r]'); q.onclick = () => { if (S && S.etat?.js.filter(j => j.la).length > 1 && !q.dataset.s) { q.dataset.s = 1; q.textContent = S.hote ? 'Toucher encore : la partie s’arrête pour tous' : 'Toucher encore pour quitter'; return; } avis = ''; codeVoulu = ''; quitterSalon(); aller('accueil'); };
}
addEventListener('beforeunload', e => { if (S?.hote && S.js.some((j, n) => n && j.la)) e.preventDefault(); });

// ───────── Navigation
const VUES = ['accueil', 'jeu', 'fin', 'carnet', 'credits', 'salon'];
function montrer(v) { vue = v; for (const x of VUES) $('#' + x).hidden = x !== v; if (v !== 'jeu') { Son.stop(); quitterRue(); } document.querySelectorAll('dialog[open]').forEach(d => d.close()); if (v === 'accueil') accueil(); if (v === 'carnet') carnet(); if (v === 'credits') credits(); if (v === 'fin') dessinerFin(); if (v === 'salon') salon(); scrollTo(0, 0); }
const ancre = {accueil: 'accueil', jeu: 'partie', fin: 'score', carnet: 'carnet', credits: 'credits', get salon() { return S ? 'salon-' + S.code : 'salon'; }};
function aller(v) { montrer(v); const h = ancre[v]; if ((location.hash.slice(1) || 'accueil') !== h) location.hash = h; }
function versSalon(h) { const m = h.match(/^salon(?:-([A-Za-z]{4}))?$/); if (!m) return false; const c = codePropre(m[1]); if (c && (!S || S.code !== c)) { quitterSalon(); codeVoulu = c; } else if (!S) codeVoulu ||= dernierCode(); montrer('salon'); return true; }
function route() {
  const h = location.hash.slice(1) || 'accueil'; if (h === ancre[vue]) return;
  if (versSalon(h)) return; if (h === 'carnet' || h === 'credits') montrer(h); else if (h === 'partie' && P && P.e !== 'fini') { montrer('jeu'); reafficher(); } else if (h === 'score' && P?.e === 'fini' && (!P.multi || S)) montrer('fin'); else { montrer('accueil'); if (MODE[h]) choisir(h); }
}
addEventListener('hashchange', route);

// ───────── Commandes de la partie
$('#bCarnet').onclick = () => aller('carnet'); $('#bPlaylist').onclick = () => { aller('carnet'); $('#playlist').scrollIntoView(); }; $('#bCredits').onclick = () => aller('credits'); $('#bQuit').onclick = () => aller(P?.multi && S ? 'salon' : 'accueil'); $('#bMulti').onclick = () => { avis = ''; aller('salon'); };
$('#bValider').onclick = () => valider(); $('#bIndice').onclick = () => { if (P.e === 'attente') { devoilerTous(); return; } P.ind = true; $('#aide').textContent = 'Indice : ' + cour().h; $('#bIndice').disabled = true; $('#bIndice').textContent = 'Indice pris'; };
const habit = () => { const v = mem.globe !== 'moderne'; Globe.habiller(v); $('#bHabit').setAttribute('aria-pressed', v); $('#bHabit').title = v ? 'Globe de 1887, passer à la carte simple' : 'Carte simple, passer au globe de 1887'; }; $('#bHabit').onclick = () => { mem.globe = mem.globe === 'moderne' ? 'ancien' : 'moderne'; garder(); habit(); }; habit();
$('#zPlus').onclick = () => Globe.zoomer(1.8); $('#zMoins').onclick = () => Globe.zoomer(1 / 1.8);
{
  const sans = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[’'\-]/g, ' '), I = $('#iCherche'), U = $('#cherche ul'); let L = [], sel = 0;
  const ALIAS = {Birmanie: 'Myanmar', 'Tchéquie': 'République tchèque', Eswatini: 'Swaziland', 'Royaume-Uni': 'Angleterre Écosse Galles Grande-Bretagne', 'États-Unis': 'USA Amérique', 'RD Congo': 'République démocratique du Congo Zaïre', 'Cap-Vert': 'Cabo Verde', 'Pays-Bas': 'Hollande', 'Biélorussie': 'Bélarus', 'Timor oriental': 'Timor-Leste', 'Centrafrique': 'République centrafricaine'};
  const choix = o => { I.value = ''; U.hidden = true; I.blur(); $('#cherche').classList.remove('on'); const k = o.ville ? 8 : Math.max(1.3, Math.min(12, .62 / Math.sin(Math.min(1.1, Math.max(.03, o.a))))); Globe.voler([o.x, o.y], k, 900); Globe.planter([o.x, o.y]); };
  const maj = () => { const q = sans(I.value.trim()); if (!q || !Globe.pret) { U.hidden = true; return; } const T = [...Globe.noms, ...Globe.villes.map(v => ({...v, ville: true}))], n = o => { const s = sans(o.n + (o.ville ? '' : ' ' + (ALIAS[o.n] || ''))); return s.startsWith(q) ? 0 : s.includes(' ' + q) ? 1 : 9; }; L = T.map(o => [n(o), o]).filter(o => o[0] < 9).sort((a, b) => a[0] - b[0]).slice(0, 7).map(o => o[1]); sel = 0; U.hidden = false; U.innerHTML = L.length ? L.map((o, i) => `<li><button type="button" data-i="${i}" class="${i ? '' : 'sel'}">${esc(o.n)}<small>${o.ville ? 'ville' : 'pays'}</small></button></li>`).join('') : '<li style="padding:10px 16px">Rien à ce nom</li>'; U.querySelectorAll('button').forEach(b => { b.onpointerdown = e => e.preventDefault(); b.onclick = () => choix(L[b.dataset.i]); }); };
  I.oninput = maj; I.onfocus = maj; I.onblur = () => setTimeout(() => { if (document.activeElement !== I) U.hidden = true; }, 150); $('#cherche form').onsubmit = e => { e.preventDefault(); if (L[sel] && !U.hidden) choix(L[sel]); }; $('#cherche form').onclick = () => I.focus();
  I.onkeydown = e => { const d = {ArrowDown: 1, ArrowUp: -1}[e.key]; if (d && L.length) { e.preventDefault(); sel = (sel + d + L.length) % L.length; U.querySelectorAll('button').forEach((b, i) => b.classList.toggle('sel', i === sel)); } };
}

// ───────── Carte : téléchargement avec progression
async function lireCarte() {
  const F = [['data/w50.json', 470000], ['data/w110.json', 108839], ['data/villes.json', 44000]], tot = F.reduce((s, f) => s + f[1], 0), eu = F.map(() => 0), bar = $('#attente b');
  const lire = async ([u, t], i) => { const r = await fetch(u); if (!r.ok) throw r.status; if (!r.body?.getReader) return r.json(); const R = r.body.getReader(), M = []; for (;;) { const {done, value} = await R.read(); if (done) break; M.push(value); eu[i] = Math.min(t, eu[i] + value.length); bar.style.width = eu.reduce((a, b) => a + b) / tot * 100 + '%'; } return JSON.parse(await new Blob(M).text()); };
  const fini = (a, b, v) => { Globe.charger(a, b, v); $('#attente').hidden = true; if (P && vue === 'jeu' && P.e === 'cherche') { valable(); ici(); } };
  try { fini(...await Promise.all(F.map(lire))); }
  catch {                                                             // page ouverte depuis le disque, ou .json refusés par le serveur : même carte, en script
    const s = document.createElement('script'); s.src = 'data/carte.js'; s.onload = () => fini(CARTE.w50, CARTE.w110, CARTE.villes);
    s.onerror = () => { $('#attente').innerHTML = '<span>La carte n’a pas pu se charger.</span><button class="b f">Réessayer</button>'; $('#attente button').onclick = () => location.reload(); }; document.body.append(s);
  }
}

// ───────── Démarrage, en reprenant la partie si la page est republiée pendant le jeu
// (claude.hot n'existe que dans un artifact Claude ; ailleurs, sessionStorage garde la partie si l'onglet est rechargé)
const hot = window.claude?.hot, ONGLET = 'hors-carte-partie'; let reprise = null;
if (hot) { try { hot.snapshot?.(() => ({P: P?.multi ? null : P, vue, reglage})); } catch {} }
else {
  try { reprise = JSON.parse(sessionStorage.getItem(ONGLET)); } catch {}
  const noter = () => { try { sessionStorage.setItem(ONGLET, JSON.stringify({P: P?.multi ? null : P, reglage})); } catch {} };
  addEventListener('pagehide', noter); document.addEventListener('visibilitychange', () => { if (document.hidden) noter(); });
}
function demarrer(d) { if (d?.P?.f?.every?.(([m, id]) => fiche(m, id))) { P = d.P; for (const k in reglage) if (REGLAGE[k][1][d.reglage?.[k]]) reglage[k] = d.reglage[k]; } const h = location.hash.slice(1), v = d?.vue || {partie: 'jeu', score: 'fin'}[h];
  if (v === 'jeu' && P && P.e !== 'fini') { montrer('jeu'); reafficher(); } else if (v === 'fin' && P?.e === 'fini') montrer('fin'); else if (h === 'carnet' || h === 'credits') montrer(h); else if (!versSalon(h)) { montrer('accueil'); if (MODE[h]) choisir(h); } lireCarte(); }
accueil(); if (hot?.ready) hot.ready(demarrer); else demarrer(hot?.data || reprise);
}
