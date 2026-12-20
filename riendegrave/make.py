# Génère riendegrave/index.html (FR) et riendegrave/en/index.html (EN) à partir d'un seul gabarit.
# Lancer : python3 riendegrave/make.py
import os
ROOT = os.path.dirname(os.path.abspath(__file__))

CARDS = [
  # (pays, parti, langue de la version, lien, accroche dans la langue de la version, bouton, code langue)
  ('France', 'Rassemblement national', 'Français', 'jeu/', "Mai 2027 : l’extrême droite gagne la présidentielle. Huit ans de tournée dans une rue française, avec des faits français sourcés.", 'Jouer', 'fr'),
  ('United Kingdom', 'Reform UK', 'English', 'jeu/index-uk-reform.html', "May 2027: Reform UK wins a snap general election. Eight years of Royal Mail rounds on an English street, with British sources.", 'Play', 'en'),
  ('España', 'Vox, con el PP', 'Español', 'jeu/index-es-vox.html', "Tras las elecciones, Vox entra en el Gobierno con el PP. Ocho años de reparto en una calle española, con fuentes españolas.", 'Jugar', 'es'),
  ('Deutschland', 'AfD', 'Deutsch', 'jeu/index-de-afd.html', "Sachsen-Anhalt, 2026: Die AfD regiert zum ersten Mal ein Bundesland. Acht Jahre Zustellung in einer Straße, mit deutschen Quellen.", 'Spielen', 'de'),
  ('Italia', 'Fratelli d’Italia', 'Italiano', 'jeu/index-it-fdi.html', "Settembre 2027: Fratelli d’Italia vince con la maggioranza assoluta. Otto anni di consegne in una via italiana, con fonti italiane.", 'Gioca', 'it'),
]

T = {
'fr': dict(
  lang='fr', base='', title='Rien de grave', other_href='en/', other='English', other_lang='en',
  desc="Récit interactif gratuit dans le navigateur, en versions France, Royaume-Uni, Espagne, Allemagne et Italie. Tu es factrice, huit ans après la victoire de l’extrême droite. Chaque tampon rouge renvoie à un fait réel et sourcé.",
  tag="Fiction d'anticipation · 20 min · gratuit, sans pub",
  lead="L’extrême droite arrive au pouvoir. Tu es factrice dans une petite ville : pendant huit ans, tu portes les lettres qui changent la vie de ta rue.",
  play='Jouer en français', play_href='jeu/', play2='Play in English', play2_href='jeu/index-en.html', also='Aussi en',
  device="Pensé pour un ordinateur. Ça marche aussi sur téléphone.",
  alt="La rue de Valberne dessinée au trait : maisons jaunes, boulangerie, la factrice à vélo",
  h_versions='Choisis ton pays', p_versions="Le même jeu, la même rue, la même factrice. Ce qui change : le parti au pouvoir et les faits réels du pays. Chaque version est écrite dans sa langue.", trad='La version française existe aussi en traduction :',
  h_how='Comment c\'est fait', how=[
    ('Déjà arrivé', 'real', "un fait réel, en France ou ailleurs, avec sa source"),
    ('Au programme', 'prog', "une mesure annoncée par le parti, avec sa source"),
  ],
  how_p="Ce qui n'a pas de tampon est inventé, toujours à partir de faits réels. Aucune parole inventée n'est attribuée à une personne réelle. Contient des scènes d'arrestation et la mort d'un jeune homme tué par la police.",
  credits="Écriture et développement : Hadrien Basch. Dessins : Olivia Speed. Musique : Gabriel Laurent.",
  itch="Aussi sur itch.io", back='← Tous les projets', back_href='../',
),
'en': dict(
  lang='en', base='../', title='Nothing Serious', other_href='../', other='Français', other_lang='fr',
  desc="A free interactive story in the browser, in versions for France, the UK, Spain, Germany and Italy. You are a postwoman, for eight years after the far right wins. Every red stamp points to a real, sourced fact.",
  tag="Speculative fiction · 20 min · free, no ads",
  lead="The far right comes to power. You are a postwoman in a small town: for eight years, you carry the letters that change your street.",
  play='Play in English', play_href='../jeu/index-en.html', play2='Jouer en français', play2_href='../jeu/', also='Also in',
  device="Designed for a computer. It also works on a phone.",
  alt="The street of Valberne in line drawing: yellow houses, a bakery, the postwoman on her bike",
  h_versions='Choose your country', p_versions="Same game, same street, same postwoman. What changes: the party in power and the country's real facts. Each version is written in its own language.", trad='The French version is also available in translation:',
  h_how='How it is made', how=[
    ('Already happened', 'real', "a real fact, in France or elsewhere, with its source"),
    ("In the programme", 'prog', "a measure announced by the party, with its source"),
  ],
  how_p="Anything without a stamp is invented, always based on real facts. No invented words are attributed to a real person. Contains scenes of arrest and the death of a young man killed by the police.",
  credits="Writing and development: Hadrien Basch. Drawings: Olivia Speed. Music: Gabriel Laurent.",
  itch="Also on itch.io", back='← All projects', back_href='../../en/',
),
}

def page(t):
    b = t['base']
    cards = ''.join(f'''
<li class="pays ok" lang="{lg}">
  <p class="etat">{langue}</p>
  <h3>{nom}</h3>
  <p class="parti">{parti}</p>
  <p>{txt}</p>
  <a class="jouer" href="{b}{href}">{btn} →</a>
</li>''' for nom, parti, langue, href, txt, btn, lg in CARDS)
    how = ''.join(f'<li><span class="tampon {k}">{n}</span> {d}</li>' for n, k, d in t['how'])
    return f'''<!DOCTYPE html>
<html lang="{t['lang']}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>{t['title']} · Hadrien Basch</title>
<meta name="description" content="{t['desc']}">
<meta property="og:title" content="{t['title']}">
<meta property="og:description" content="{t['desc']}">
<meta property="og:image" content="https://hadrienbasch.com/riendegrave/img/partage.jpg">
<meta property="og:type" content="website">
<meta name="twitter:card" content="summary_large_image">
<link rel="alternate" hreflang="fr" href="https://hadrienbasch.com/riendegrave/">
<link rel="alternate" hreflang="en" href="https://hadrienbasch.com/riendegrave/en/">
<link rel="alternate" hreflang="it" href="https://hadrienbasch.com/riendegrave/jeu/index-it-fdi.html">
<link rel="alternate" hreflang="es" href="https://hadrienbasch.com/riendegrave/jeu/index-es-vox.html">
<link rel="alternate" hreflang="de" href="https://hadrienbasch.com/riendegrave/jeu/index-de-afd.html">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible:wght@400;700&family=Caveat:wght@700&family=Special+Elite&display=swap" rel="stylesheet">
<style>
:root{{--nuit:#141826;--nuit2:#1f2537;--papier:#fbf7ec;--encre:#17171a;--jaune:#f2c62c;--rouge:#c8323a;--gris:#a9b0c2}}
*{{box-sizing:border-box;min-width:0}}
body{{margin:0;background:var(--nuit);color:var(--papier);font:17px/1.55 "Atkinson Hyperlegible",system-ui,sans-serif;overflow-x:clip}}
a{{color:inherit}}
@media (prefers-reduced-motion:reduce){{*{{animation:none!important;transition:none!important}}}}
.haut{{display:flex;justify-content:space-between;align-items:center;max-width:1180px;margin:0 auto;padding:14px 20px;font-size:15px}}
.haut a{{text-decoration:none;opacity:.85}}.haut a:hover{{opacity:1}}
.langue{{border:1.5px solid rgba(255,255,255,.5);border-radius:4px;padding:6px 12px;font-weight:700}}
.hero{{position:relative;max-width:1180px;margin:0 auto;padding:0 20px}}
.hero img{{width:100%;height:auto;display:block;border-radius:4px;aspect-ratio:1280/400;object-fit:cover}}
.hero .texte{{display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,1fr);gap:28px;padding:20px 0 0;align-items:end}}
@media (max-width:760px){{.hero .texte{{grid-template-columns:1fr;gap:12px}}}}
.tag{{font:15px "Special Elite",monospace;color:var(--gris);letter-spacing:.02em;margin:0}}
h1{{font:700 clamp(52px,9vw,96px)/.95 Caveat,cursive;margin:6px 0 0;color:var(--papier)}}
.lead{{font-size:19px;margin:0 0 14px}}
.boutons{{display:flex;gap:10px;flex-wrap:wrap;margin:6px 0 10px}}
.boutons a{{text-decoration:none;font-weight:700;padding:13px 22px;border-radius:4px;border:2px solid var(--jaune);min-height:48px;display:inline-flex;align-items:center}}
.boutons a.un{{background:var(--jaune);color:var(--encre)}}
.boutons a:focus-visible,.jouer:focus-visible{{outline:3px solid #fff;outline-offset:3px}}
  .autres{{margin:0 0 10px;font-size:15px;color:var(--gris)}}.autres a{{color:var(--papier);font-weight:700}}
.device{{font-size:15px;color:var(--gris);margin:0}}
</style>
</head>
<body>
<nav class="haut"><a href="{t['back_href']}">{t['back']}</a><a class="langue" href="{t['other_href']}" lang="{t['other_lang']}">{t['other']}</a></nav>
<header class="hero">
  <img src="{b}img/rue.jpg" alt="{t['alt']}" width="1280" height="560">
  <div class="texte">
    <div><p class="tag">{t['tag']}</p><h1>{t['title']}</h1></div>
    <div>
      <p class="lead">{t['lead']}</p>
      <p class="device">{t['device']}</p>
    </div>
  </div>
</header>

<section class="versions" id="pays">
  <h2>{t['h_versions']}</h2>
  <p>{t['p_versions']}</p>
  <ul class="grille">{cards}
  </ul>
  <p class="autres">{t['trad']} <a href="{b}jeu/index-en.html" lang="en">English</a> · <a href="{b}jeu/index-es.html" lang="es">Español</a> · <a href="{b}jeu/index-de.html" lang="de">Deutsch</a></p>
</section>


<style>
.versions{{max-width:1180px;margin:18px auto 0;padding:0 20px}}\n.versions .autres{{margin:14px 0 0}}
h2{{font:700 44px/1 Caveat,cursive;margin:0 0 6px}}
.versions > p{{max-width:62ch;color:var(--gris);margin:0 0 18px}}
.grille{{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:12px}}
.pays{{background:var(--nuit2);border-radius:4px;padding:16px 16px 18px;display:flex;flex-direction:column;gap:4px}}
.pays.ok{{background:var(--papier);color:var(--encre)}}
.pays h3{{font:700 30px/1 Caveat,cursive;margin:0}}
.pays .parti{{font:14px "Special Elite",monospace;margin:0;opacity:.75}}
.pays p{{margin:0;font-size:15px}}
.etat{{font:13px "Special Elite",monospace;color:var(--gris);border:1.5px solid currentColor;align-self:flex-start;padding:1px 8px;border-radius:2px;margin-bottom:6px!important}}
.pays.ok .etat{{color:var(--rouge);transform:rotate(-2deg)}}
.jouer{{margin-top:auto;padding-top:10px;font-weight:700;text-decoration:none;color:var(--encre)}}
.jouer:hover{{text-decoration:underline}}
</style>


<style>
.comment{{max-width:1180px;margin:44px auto 0;padding:0 20px;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:28px;align-items:center}}
@media (max-width:760px){{.comment{{grid-template-columns:1fr}}}}
.comment ul{{list-style:none;padding:0;margin:12px 0;display:grid;gap:10px}}
.tampon{{display:inline-block;font:13px "Special Elite",monospace;text-transform:uppercase;padding:2px 8px;border:2px solid;margin-right:6px;transform:rotate(-2deg)}}
.tampon.real{{color:#ff6b73}}.tampon.prog{{color:var(--jaune)}}
.comment p{{color:var(--gris);font-size:15px}}
.comment img{{width:100%;height:auto;border-radius:4px}}
footer{{max-width:1180px;margin:44px auto 0;padding:18px 20px 40px;border-top:1px solid rgba(255,255,255,.15);font-size:15px;color:var(--gris);display:flex;gap:18px;flex-wrap:wrap;justify-content:space-between}}
</style>
<section class="comment">
  <div>
    <h2>{t['h_how']}</h2>
    <ul>{how}</ul>
    <p>{t['how_p']}</p>
  </div>
  <img src="{b}img/rue-an8.jpg" alt="" width="1280" height="400" loading="lazy">
</section>
<footer><span>{t['credits']}</span><a href="https://hadrienbasch.itch.io/rien-de-grave-valberne">{t['itch']} ↗</a></footer>
</body>
</html>
'''

open(os.path.join(ROOT, 'index.html'), 'w', encoding='utf-8').write(page(T['fr']))
open(os.path.join(ROOT, 'en', 'index.html'), 'w', encoding='utf-8').write(page(T['en']))
print('ok')
