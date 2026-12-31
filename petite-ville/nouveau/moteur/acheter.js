/* Les villes achetées. La boutique (dossier boutique/, sur son propre site) vend la suite d'une ville ; ici on ouvre ce qui est payé.
   Au retour, l'adresse du jeu porte « #achat=<numéro> » : le service dit si c'est payé, et relie l'achat au code de la partie, pour les autres appareils.
   Réglages : config.js, clé « boutique ». Sans elle (versions itch.io), rien de tout cela n'apparaît.
     adresse  la boutique ; service  false = répétition sans Stripe. Avant l'ouverture, « ?boutique » montre la vente sur cet appareil seulement (« ?boutique=non » arrête).
     prives  true = les chapitres payants ne sont plus sur le site : le service ne les envoie qu'avec un numéro d'achat valable (outils/site/LISEZMOI.md).
     ailleurs, devise  la démo d'itch.io (outils/itch) : une page de vente par ville, en dollars, ouverte à côté du jeu.
   Tant que « prives » est à false, on peut lire les chapitres 2 et 3 sans payer. À passer à true avant d'ouvrir. */
import { texteJson } from './reseau.js'; import { compter } from './compter.js';
const CFG = window.PV_CONFIG || {}, B = CFG.boutique, CLE = 'chatter_achats', VILLE = /^[a-z]{2,20}$/;
const lire = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch (e) { return d; } }, garder = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* navigation privée */ } };
if (B && /[?&]boutique\b/.test(location.search)) garder('chatter_boutique', /[?&]boutique=non\b/.test(location.search) ? 0 : 1);
/* { ville : [numéro d'achat, 1 si relié à la partie en ligne] } ; un essai ne vaut que pendant la répétition */
const achats = () => lire(CLE, {}), vaut = a => !!a && (B?.service ? a[0].startsWith('cs_') : a[0].startsWith('essai_'));
/* la version à télécharger (itch.io) garde ses chapitres avec elle */
export const prives = !!B?.prives && location.hostname === 'hadrienbasch.com';
export const possede = v => !!B && vaut(achats()[v]);
/* les réglages de la vente, un seul fichier pour le jeu, la boutique et le paiement : boutique/vente.json { ouverte, villes en vente, prix, missions_gratuites }. Gardés d'une visite à l'autre ; sans eux, rien n'est en vente et aucun prix ne s'affiche.
   La version d'itch.io les porte dans config.js (« prix », « visible »), et son chapitre 1 est gratuit en entier. */
let R = B?.prix ? { ouverte: B.visible, prix: B.prix } : lire('chatter_vente', null);
const regles = B && !B.prix ? fetch(B.adresse + 'vente.json', { signal: AbortSignal.timeout(4000) }).then(r => r.ok ? r.json() : null).then(v => { if (v?.prix > 0 && Array.isArray(v.villes)) garder('chatter_vente', R = { ...v, ferme: R?.ferme }); })
  /* là où on ne vend pas (« pays », functions/pays.js), rien ne change : le chapitre 1 reste gratuit en entier. Demandé seulement quand il y a quelque chose à vendre. */
  .then(async () => { if (!R?.pays || !(R.ouverte || lire('chatter_boutique', 0))) return; const d = await (await fetch(B.adresse + 'pays', { signal: AbortSignal.timeout(4000) })).json(); if (d.pays) garder('chatter_vente', R = { ...R, ferme: !R.pays.includes(d.pays) || !!R.sauf?.includes(d.pays + '-' + d.region) }); }).catch(() => { /* on garde les derniers connus */ }) : null;
export const vend = () => !!R, enVente = v => !!R && !R.ferme && (!R.villes || R.villes.includes(v)) && (R.ouverte || !!lire('chatter_boutique', 0));
/* dans une ville en vente et pas achetée, l'histoire s'arrête après ce nombre de missions. Avant l'ouverture, le chapitre 1 reste entier : on n'arrête personne qui ne peut pas acheter. */
export const arret = v => R?.villes && enVente(v) && !possede(v) ? R.missions_gratuites : Infinity;
export const ailleurs = !!B?.ailleurs, lien = (v, aide) => ailleurs ? B.ailleurs[v] : `${B.adresse}?l=${aide}&ville=${v}${R?.ouverte ? '' : '&essai'}`;
export const prix = aide => new Intl.NumberFormat({ en: 'en-IE', fr: 'fr-FR', es: 'es-ES', tr: 'tr-TR' }[aide] || 'en-IE', { style: 'currency', currency: B.devise || 'EUR', currencyDisplay: 'narrowSymbol' }).format(R.prix);

async function appeler(corps, ms) {
  const r = await fetch(`${CFG.url}/functions/v1/boutique`, { method: 'POST', headers: { apikey: CFG.key, 'Content-Type': 'application/json' }, body: JSON.stringify(corps), signal: AbortSignal.timeout(ms) });
  if (!r.ok) throw new Error('boutique ' + r.status); return r.json();
}
const code = () => { const s = lire('chatter_partie', {}); return s.rev && !s.non ? s.code : undefined; };
const poser = (v, a) => { const l = achats(); if (a) l[v] = a; else delete l[v]; garder(CLE, l); };
/* rend la ville si l'achat est bon ; un achat remboursé referme la ville ; sans réponse, rien ne change */
async function verifier(a, ms) {
  if (!B.service) { const v = /^essai_([a-z]+)$/.exec(a)?.[1]; if (v) poser(v, [a, 0]); return v; }
  const r = await appeler({ action: 'ouvrir', achat: a, code: code() }, ms);
  if (r.etat === 'paye' && VILLE.test(r.ville)) { poser(r.ville, [a, r.lie ? 1 : 0]); return r.ville; }
  if (r.etat === 'rembourse' && achats()[r.ville]?.[0] === a) poser(r.ville, null);
}
/* un chapitre payant : { h: le déroulé, t: les répliques }, demandé une fois par visite. « refuse » : l'achat ne vaut plus rien, la ville se referme. */
const recus = {}, sons = {};
export const son = f => sons[f];
/* la démo d'itch.io n'a droit qu'à mille fichiers : les voix d'une langue y tiennent dans un seul, « audio/<langue>.bin », et leur place dans « audio/<langue>.json » */
export async function voixGroupees(l) {
  if (!window.PV_GROUPE || recus['voix-' + l]) return; recus['voix-' + l] = 1;
  try { const [ou, tout] = await Promise.all(['json', 'blob'].map((t, i) => fetch(`../audio/${l}.${i ? 'bin' : 'json'}`).then(r => { if (!r.ok) throw new Error(r.status); return r[t](); }))); for (const [f, [a, b]] of Object.entries(ou)) sons[f] = URL.createObjectURL(tout.slice(a, b, 'audio/mpeg')); } catch (e) { delete recus['voix-' + l]; }
}
export function chapitre(v, n) {
  const k = v + '-' + n, demander = async () => {
    for (let i = 0; ; i++) try {
      const r = await appeler({ action: 'chapitre', achat: achats()[v]?.[0] || '', ville: v, n }, 20000); if (r.refuse) { poser(v, null); throw Object.assign(new Error('achat refusé'), { refuse: 1 }); }
      Object.assign(sons, r.sons); const c = texteJson(r.contenu); return { h: c.histoire, t: c.textes };
    } catch (e) { if (e.refuse || i === 3) throw e; await new Promise(s => setTimeout(s, 500 * (i + 1))); }
  };
  return recus[k] = recus[k] || demander().catch(e => { delete recus[k]; throw e; });
}
/* avant le jeu, après sauvegarde.js qui a posé la partie */
export async function debut() {
  if (!B) return; if (!R) await regles; const m = /^#achat=(cs_\w+|essai_[a-z]+)$/.exec(location.hash), l = new URLSearchParams(location.search).get('l'); if (/^(en|fr|es)$/.test(l || '') && !localStorage.getItem('chatter_aide')) localStorage.setItem('chatter_aide', l);
  if (m) {
    history.replaceState(null, '', location.pathname + location.search); let v = null; for (let n = 0; n < 2 && !v; n++) try { v = await verifier(m[1], 8000); break; } catch (e) { /* on redemande une fois */ }
    /* le chapitre 1 est fini : on entre dans le deuxième */
    if (v) { compter('achat', v, l || ''); history.replaceState(null, '', location.pathname + location.search + '#' + v); if (lire('chatter_fini_' + v, 0) && lire('chatter_chapitre_' + v, 1) < 2) garder('chatter_chapitre_' + v, 2); }
  }
  if (B.service) rapporter().catch(() => {});
}
/* sans faire attendre le jeu : les villes payées depuis un autre appareil, les achats à relier, les remboursements */
async function rapporter() {
  for (const [a] of Object.values(achats())) if (a.startsWith('cs_')) await verifier(a, 12000).catch(() => {});
  if (!code()) return; const { villes } = await appeler({ action: 'villes', code: code() }, 12000); for (const [v, a] of Object.entries(villes || {})) if (VILLE.test(v) && !possede(v)) poser(v, [a, 1]);
}
