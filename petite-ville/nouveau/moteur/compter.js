/* Combien de gens viennent, d'où, et jusqu'où ils jouent. Des totaux par jour (supabase/sql/compteurs.sql) : ni cookie, ni numéro de visiteur, ni adresse gardée, rien d'écrit dans le navigateur.
   D'où : « ?de=insta » dans l'adresse donnée, sinon le site d'avant. Pour ne pas se compter soi-même : ouvrir une fois le jeu avec « ?moi » (« ?pasmoi » pour revenir).
   Servi aussi à la page de présentation (dépôt hbasch.github.io). Sans réseau, sans réglage ou hors du site, il ne fait rien. */
const CFG = window.PV_CONFIG || {}, Q = new URLSearchParams(location.search);
const moi = () => { try { if (Q.has('moi')) localStorage.setItem('chatter_moi', '1'); if (Q.has('pasmoi')) localStorage.removeItem('chatter_moi'); return !!localStorage.getItem('chatter_moi'); } catch (e) { return false; } };
const SITES = [[/(^|\.)instagram\.com$/, 'insta'], [/(^|\.)(youtube\.com|youtu\.be)$/, 'youtube'], [/(^|\.)tiktok\.com$/, 'tiktok'], [/(^|\.)reddit\.com$/, 'reddit'], [/^news\.ycombinator\.com$/, 'hn'], [/(^|\.)itch\.io$/, 'itch'], [/(^|\.)(google|bing|duckduckgo|ecosia|qwant)\.[a-z.]+$/, 'recherche'], [/(^|\.)hadrienbasch\.com$/, 'site']];
export function source(de = Q.get('de'), avant = document.referrer) {
  if (de && /^[a-z0-9-]{1,20}$/.test(de)) return de; if (!avant) return 'direct';
  try { const h = new URL(avant).hostname; return SITES.find(([r]) => r.test(h))?.[1] || 'autre'; } catch (e) { return 'autre'; }
}
const S = source(), ACTIF = !!CFG.url && location.hostname === 'hadrienbasch.com' && !navigator.webdriver && !moi();
/* une page préparée d'avance par le navigateur ne compte que si on l'ouvre vraiment */
const vue = document.prerendering ? new Promise(r => document.addEventListener('prerenderingchange', r, { once: true })) : Promise.resolve();
const faits = new Set(); /* une fois par page ouverte et par ville */
export function compter(evenement, ville = '', aide = '') {
  const k = evenement + ville; if (!ACTIF || faits.has(k)) return; faits.add(k);
  vue.then(() => fetch(`${CFG.url}/rest/v1/rpc/compter`, { method: 'POST', keepalive: true, headers: { apikey: CFG.key, 'Content-Type': 'application/json' }, body: JSON.stringify({ evenement, ville, aide, source: S, appareil: matchMedia('(pointer:coarse)').matches ? 'tel' : 'ordi' }) })).catch(() => { /* le jeu n'en dépend pas */ });
}
/* les liens vers les réseaux */
document.addEventListener('click', e => { if (e.target.closest?.('[data-suivre]')) compter('suivre'); });
