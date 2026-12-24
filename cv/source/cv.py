"""CV « Directeur créatif », français et anglais : python3 cv.py → deux PDF d'une page (texte réel, lisible par les logiciels de tri)."""
import html,os,re
from playwright.sync_api import sync_playwright
ICI=os.path.dirname(os.path.abspath(__file__));e=lambda x:html.escape(re.sub(r' ([:;?!])','\u00a0\\1',x),quote=False)
T={'fr':dict(f='Hadrien-Basch-CV',t='Directeur créatif',r='Réalisateur, artiste 3D temps réel, Epic Authorized Unreal Instructor',tel='+33 6 29 85 00 50',url='direction-creative',
 som="Je dirige des jeux, des films et des images, de la première idée au rendu final : j'écris le style, je le fais tenir sur toute une série, puis je le mets en scène en 3D temps réel. J'ai appris le cadre et le récit en réalisant des documentaires, le décor et la lumière en huit ans d'Unreal Engine.",
 dr=[("Direction créative",[
  ("Chatterville, jeu pour apprendre une langue","2026","Conception et direction de tout l'univers : histoires, personnages, voix, cinq villes en 3D (Édimbourg, Montmartre, Coyoacán, Istanbul, Stockholm) et trois styles d'image temps réel : maquette, affiche, gouache."),
  ("hadrienbasch.com, quartier en 3D","2026","Portfolio à visiter comme une maquette, dans le navigateur : volumes, couleurs, lumière du jour et de la nuit, son. Six langues, moins de 2 Mo."),
  ("Rien de grave, récit interactif","2026","Direction d'une illustratrice et d'un musicien. Une rue entièrement dessinée à la main, jouable dans le navigateur."),
  ("ICAN, Paris","2025","Coordination pédagogique et direction artistique des projets de 5ème année du cursus jeu vidéo, en format studio."),
  ("Sabotage, jeu narratif","2024 - 2026","Lauréat de l'aide à l'écriture du FAJV (CNC). Auteur et chef de projet : game design document, MetaHumans, coordination d'une équipe de 5 personnes.")]),
 ("Production Unreal Engine",[
  ("Bande-annonce du jeu Primal Legacy","2026","caméra, montage, lumière, animation, étalonnage."),
  ("Bright","2025 - 2026","avatars MetaHuman sur mesure, synchronisation des lèvres, décor, lumière, rendu 4K."),
  ("Blue Dot Games","2025","environment artist, lumière, végétation, terrain, kits modulaires."),
  ("Immunotherapy VR, Wales Hospital","2023 - 2024","chef de projet, conception, film 360, interactions VR, MetaHuman."),
  ("Agence Phénomène","2021","environment artist principal, création et optimisation.")]),
 ("Réalisation",[
  ("Lieux infinis","2018","Pavillon français de la Biennale d'architecture de Venise. Coréalisation et image."),
  ("Lekeplass","2018","musée d'art public KORO, Tromsø, Norvège. Coréalisation, image et montage.")])],
 ga=[("3D et temps réel",["Unreal Engine 5 : lumière, VR, Sequencer, Niagara, MetaHuman","Blender, Substance Painter, three.js, Megascans, Perforce"]),
  ("Outils IA",["Gemini (image), Meshy (3D), ElevenLabs (voix), Claude (code)"]),
  ("Enseignement",["<b>ECV Bordeaux</b> 2026<br>Workshop UE5, 21 étudiants","<b>CERN, Genève</b> 2023<br>Formation UE5 pour ingénieurs","<b>Les Tracols</b> 2021 - 2022<br>Ateliers cinéma et jeu vidéo"]),
  ("Formation",["<b>Authorized Unreal Instructor</b><br>Epic Games, 2025","<b>Expériences interactives</b><br>Les Gobelins, 2020 - 2021","<b>Réalisation documentaire</b><br>Lussas / Grenoble, 2014 - 2015","<b>Sciences politiques</b><br>Sciences Po Lille, 2008 - 2013"]),
  ("Langues",["Français, anglais, espagnol","En conversation : polonais, allemand, turc, italien"])]),
'en':dict(f='Hadrien-Basch-Resume-EN',t='Creative Director',r='Filmmaker, real-time 3D artist, Epic Authorized Unreal Instructor',tel='+33 6 29 85 00 50',url='en/creative-direction',
 som="I direct games, films and images from the first idea to the final render: I write the style, hold it across a whole series, then stage it in real-time 3D. I learned framing and storytelling by making documentaries, sets and lighting through eight years of Unreal Engine.",
 dr=[("Creative direction",[
  ("Chatterville, a game for learning a language","2026","Concept and direction of the whole world: stories, characters, voices, five cities in 3D (Edinburgh, Montmartre, Coyoacán, Istanbul, Stockholm) and three real-time looks: scale model, poster, gouache."),
  ("hadrienbasch.com, a neighbourhood in 3D","2026","A portfolio you walk through like a scale model, in the browser: volumes, colours, day and night light, sound. Six languages, under 2 MB to load."),
  ("Nothing Serious (Rien de grave), interactive story","2026","Directed an illustrator and a musician. A street drawn entirely by hand, playable in the browser."),
  ("ICAN, Paris","2025","Curriculum coordination and art direction of final-year game projects, run as a studio."),
  ("Sabotage, narrative game","2024 - 2026","Writing grant laureate, FAJV (CNC, French national film board). Author and project lead: game design document, MetaHumans, team of 5.")]),
 ("Unreal Engine production",[
  ("Primal Legacy, game trailer","2026","camera, editing, lighting, animation, VFX, colour grading."),
  ("Bright","2025 - 2026","custom MetaHuman avatars, lip sync, set, lighting, 4K rendering."),
  ("Blue Dot Games","2025","environment artist, lighting, foliage, terrain, modular kits."),
  ("Immunotherapy VR, Wales Hospital","2023 - 2024","project lead, experience design, 360° film, VR interactions, MetaHuman."),
  ("Agence Phénomène","2021","lead environment artist, creation and optimisation.")]),
 ("Film",[
  ("Lieux infinis","2018","French Pavilion, Venice Architecture Biennale. Co‑director and cinematographer."),
  ("Lekeplass","2018","KORO Public Art Norway, Tromsø. Co-director, cinematographer and editor.")])],
 ga=[("3D and real time",["Unreal Engine 5: lighting, VR, Sequencer, Niagara, MetaHuman","Blender, Substance Painter, three.js, Megascans, Perforce"]),
  ("AI tools",["Gemini (image), Meshy (3D), ElevenLabs (voice), Claude (code)"]),
  ("Teaching",["<b>ECV Bordeaux</b> 2026<br>UE5 workshop, 21 students","<b>CERN, Geneva</b> 2023<br>UE5 training for engineers","<b>Les Tracols</b> 2021 - 2022<br>Film and game workshops"]),
  ("Education",["<b>Authorized Unreal Instructor</b><br>Epic Games, 2025","<b>Interactive experiences</b><br>Gobelins, Paris, 2020 - 2021","<b>Documentary filmmaking</b><br>Lussas / Grenoble, 2014 - 2015","<b>Political science</b><br>Sciences Po Lille, 2008 - 2013"]),
  ("Languages",["French, English, Spanish","Conversational: Polish, German, Turkish, Italian"])])}
CSS="""@page{size:A4;margin:0}@font-face{font-family:R;font-weight:300 900;src:url(../../polices/red-hat-display-latin.woff2);unicode-range:U+0000-00FF,U+0131,U+0152-0153,U+2000-206F,U+20AC}@font-face{font-family:R;font-weight:300 900;src:url(../../polices/red-hat-display-latin-ext.woff2);unicode-range:U+0100-02BA}
*{box-sizing:border-box;margin:0;padding:0}html{-webkit-print-color-adjust:exact}body{width:210mm;height:297mm;font:500 10pt/1.4 R,sans-serif;color:#1a1a1a;background:#fff}
header{background:#111;color:#fff;padding:10mm 14mm 9mm;display:grid;grid-template-columns:1fr 27mm;gap:8mm;align-items:center}header img{width:27mm;height:27mm;display:block}
h1{font-size:33pt;font-weight:850;letter-spacing:-.035em;line-height:.95}.t{font-size:19pt;font-weight:800;letter-spacing:-.02em;color:#ffc56b;line-height:1.15;margin-top:1.4mm}.r{font-size:10pt;font-weight:600;margin-top:1mm}
.k{font-size:9.6pt;font-weight:600;margin-top:2.6mm;display:flex;gap:5mm}.k a{color:#fff}
main{display:grid;grid-template-columns:54mm 1fr;gap:0 8mm;padding:7.5mm 14mm 0}.som{grid-column:1/-1;font-size:11.2pt;line-height:1.45;font-weight:600;margin-bottom:5mm}
h2{font-size:13.2pt;font-weight:850;letter-spacing:-.02em;line-height:1.1;border-top:1.1mm solid #ffc56b;padding-top:1.3mm;margin-bottom:1.6mm}section{margin-bottom:4mm}
h3{font-size:10.6pt;font-weight:800;letter-spacing:-.005em;display:flex;justify-content:space-between;gap:4mm;line-height:1.3}h3 span{font-weight:700;color:#555;white-space:nowrap}
.x{margin-bottom:1.6mm}.c{display:flex;justify-content:space-between;gap:5mm}.c span{font-weight:700;font-size:10pt;color:#555;white-space:nowrap}.c b{font-weight:800;font-size:10.4pt}li{list-style:none;margin-bottom:1.25mm;line-height:1.33}li b{font-weight:800}"""
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome')
    for l,t in T.items():
        sep='\u00a0:' if l=='fr' else ':'
        ga=''.join(f"<section><h2>{e(n)}</h2><ul>{''.join(f'<li>{x}</li>' for x in L)}</ul></section>" for n,L in t['ga'])
        dr=''.join(f"<section><h2>{e(n)}</h2>{''.join((f'<div class=x><h3>{e(a)}<span>{e(d)}</span></h3><p>{e(c)}</p></div>' if i==0 else f'<div class="x c"><p><b>{e(a)}{sep}</b> {e(c)}</p><span>{e(d)}</span></div>') for a,d,c in L)}</section>" for i,(n,L) in enumerate(t['dr']))
        h=f'''<!doctype html><html lang="{l}"><head><meta charset="utf-8"><title>Hadrien Basch, {e(t['t'])}</title><style>{CSS}</style></head><body>
<header><div><h1>Hadrien Basch</h1><p class="t">{e(t['t'])}</p><p class="r">{e(t['r'])}</p><p class="k"><span>{t['tel']}</span><a href="mailto:hadrienbasch@gmail.com">hadrienbasch@gmail.com</a><a href="https://hadrienbasch.com/{t['url']}/">hadrienbasch.com</a></p></div><img src="photo.jpg" alt=""></header>
<main><p class="som">{e(t['som'])}</p><div>{ga}</div><div>{dr}</div></main></body></html>'''
        f=f'{ICI}/{l}.html';open(f,'w',encoding='utf-8').write(h);g=b.new_page(viewport={'width':794,'height':1123});g.goto('file://'+f);g.wait_for_timeout(400)
        print(l,'bas du texte en mm',[round(x/3.7795,1) for x in g.evaluate("[...document.querySelectorAll('main>div')].map(d=>d.lastElementChild.getBoundingClientRect().bottom)")]);g.pdf(path=f"{ICI}/../{t['f']}.pdf",format='A4',print_background=True,prefer_css_page_size=True);g.close()
    b.close()
