/* Clé publique Supabase (prévue pour le navigateur, protégée par les règles RLS de la table). */
window.PV_CONFIG = {
  url: 'https://pafnoukayvgibwixqsgl.supabase.co',
  key: 'sb_publishable_uxACSobEnLVOCReVwpv-gw_xgtPy7yu',
  /* la boutique : mode d'emploi dans boutique/LISEZMOI.md ; le prix, la partie gratuite et l'ouverture : boutique/vente.json */
  boutique: { adresse: 'https://boutique.hadrienbasch.com/', service: true, prives: true }
};
/* ?local dans l'adresse = mode test sans serveur */
if (/[?&]local\b/.test(location.search)) window.PV_CONFIG = {};
