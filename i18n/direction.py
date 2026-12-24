"""Page « Directeur créatif », en français et en anglais. Lancer après i18n/build.py : python3 i18n/direction.py
Images : img/da/ (les étapes viennent de la maquette) et les images des projets."""
import os,re,html,json
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))+'/'
FR,EN='direction-creative/','en/creative-direction/'
YT=lambda k:f'https://i.ytimg.com/vi/{k}/maxresdefault.jpg'
T={
'fr':dict(modele='chatterville/index.html',haut='../',partage='partage',
 titre='Directeur créatif · Hadrien Basch',desc="Hadrien Basch, directeur créatif : films, jeux, images et 3D temps réel, de la première idée au rendu final. Disponible en mission ou en poste.",og="Films, jeux, images et 3D temps réel, de la première idée au rendu final.",
 fil='Direction créative',fil2='Films, jeux, 3D temps réel',h1='Directeur créatif',
 lede="Je pars d'une idée, j'en écris le style et je tiens l'ensemble jusqu'au rendu final. Films, jeux, images, 3D temps réel.",
 fiche=[("Je cherche","Une mission ou un poste de direction créative"),("Où","À distance ou sur place, en France et à l'étranger"),("Outils","Unreal Engine, MetaHuman, Blender, three.js"),("Outils IA","Gemini, Meshy, ElevenLabs, Claude"),("Langues","Français, anglais, espagnol ; allemand, italien, turc et polonais en conversation"),("Certification","Epic Authorized Unreal Instructor")],
 ecrire="M'écrire",cv='Mon CV',cvu='cv/Hadrien-Basch-CV.pdf',
 mur=[(YT('eS3UXfWV_v8'),"Lieux infinis","Film, Biennale de Venise","https://www.youtube.com/watch?v=eS3UXfWV_v8","Des planches et des constructeurs devant le Pavillon français de la Biennale de Venise"),("img/sabotage-rue.jpg","Sabotage","Jeu, lauréat FAJV (CNC)","/sabotage/","Une rue de Montmartre sous l'Occupation, la nuit"),(YT('dxxrtKJYgIA'),"Tout reste à construire","Documentaire, 45 min","https://www.youtube.com/watch?v=dxxrtKJYgIA","Un architecte du Collectif Etc rit pendant une réunion"),(YT('CS33RSZ0aCY'),"Svalbard","Décor, Unreal Engine 5","https://www.artstation.com/artwork/eJY5l6","Un bâtiment dans la neige au coucher du soleil"),("img/de-grands-travaux.jpg","De grands travaux nous attendent","Film, 35 min","https://www.youtube.com/watch?v=-8AHN21kjsg","Des habitants en gilet jaune, bras écartés, dans un verger"),(YT('ay5hkpCiPp8'),"NYC Deer","Cinématique, Unreal Engine 5","https://www.artstation.com/artwork/XgyWP0","Des immeubles de New York au soleil couchant")],
 s4=("Diriger des gens","Pour Rien de grave, j'ai confié le dessin à une illustratrice, Olivia Speed, et la musique à Gabriel Laurent. Chaque façade est dessinée à la main : mon rôle est de donner le cap et de faire tenir l'histoire. J'ai fait la même chose avec les projets de 5e année de l'ICAN, et avec l'équipe de 5 personnes de Sabotage."),rue="Une rue dessinée au trait, avec un facteur, une épicerie et une boulangerie",voir="Voir Rien de grave",
 s2=("Cinq villes, trois styles","Édimbourg et Stockholm en maquette, Coyoacán en affiche, Montmartre et Istanbul à la gouache. Les mêmes habitants passent de l'une à l'autre, parce que le style est une couche à part : il se change sans refaire les décors."),
 villes=[("edimbourg","Édimbourg"),("stockholm","Stockholm"),("coyoacan","Coyoacán"),("montmartre","Montmartre"),("istanbul","Istanbul")],jouer="Jouer à Chatterville",
 s3=("Ce quartier, étape par étape","L'accueil de ce site est une maquette en 3D qu'on visite dans le navigateur. Fais glisser pour la voir se construire : les volumes, les couleurs, la lumière du jour, puis la nuit et la neige."),
 etapes=[("volumes","Volumes"),("couleurs","Couleurs"),("lumiere","Lumière"),("nuit","Nuit et neige")],glisse="Étape de fabrication",entrer="Entrer dans le quartier",
 s5="Ma méthode",methode=[("Des références, puis des règles","Je choisis les images qui comptent et j'en tire une page de consignes que toute l'équipe peut suivre."),("Un seul essai, jugé en situation","Un personnage, un lieu, posés dans le rendu final. Tant que celui-là ne tient pas, on ne produit pas la suite."),("La série, et le tri","On produit beaucoup et je garde peu. Ce qui sort du style est repris ou jeté."),("La mise en scène","Lumière, cadre, rythme, voix : le métier de réalisateur reprend la main.")],
 s6=("D'où je viens","J'ai appris à regarder en faisant des documentaires, entre autres pour le Pavillon français de la Biennale de Venise et le musée KORO de Tromsø. Puis huit ans de décors et de lumière sous Unreal Engine, que j'ai aussi enseigné, notamment à des ingénieurs du CERN."),
 fin=("Une équipe à renforcer, une idée à mettre en image ?","Écris-moi, je réponds sous quelques jours."),suivant=("Projet suivant","Jeu narratif")),
'en':dict(modele='en/chatterville/index.html',haut='../../',partage='partage-en',
 titre='Creative Director · Hadrien Basch',desc="Hadrien Basch, creative director: films, games, images and real-time 3D, from the first idea to the final render. Available for freelance work or a permanent role.",og="Films, games, images and real-time 3D, from the first idea to the final render.",
 fil='Creative direction',fil2='Films, games, real-time 3D',h1='Creative Director',
 lede="I start from an idea, write its style and hold everything together until the final render. Films, games, images, real-time 3D.",
 fiche=[("Looking for","Freelance work or a permanent role in creative direction"),("Where","Remote or on site, in France and abroad"),("Tools","Unreal Engine, MetaHuman, Blender, three.js"),("AI tools","Gemini, Meshy, ElevenLabs, Claude"),("Languages","French, English, Spanish; conversational German, Italian, Turkish and Polish"),("Certification","Epic Authorized Unreal Instructor")],
 ecrire="Write to me",cv='My resume',cvu='cv/Hadrien-Basch-Resume-EN.pdf',
 mur=[(YT('eS3UXfWV_v8'),"Lieux infinis","Film, Venice Biennale","https://www.youtube.com/watch?v=eS3UXfWV_v8","Timber and builders in front of the French Pavilion at the Venice Biennale"),("img/sabotage-rue.jpg","Sabotage","Game, CNC writing grant laureate","/en/sabotage/","A Montmartre street at night during the Occupation"),(YT('dxxrtKJYgIA'),"Tout reste à construire","Documentary, 45 min","https://www.youtube.com/watch?v=dxxrtKJYgIA","An architect from Collectif Etc laughing during a meeting"),(YT('CS33RSZ0aCY'),"Svalbard","Environment, Unreal Engine 5","https://www.artstation.com/artwork/eJY5l6","A building in the snow at sunset"),("img/de-grands-travaux.jpg","De grands travaux nous attendent","Film, 35 min","https://www.youtube.com/watch?v=-8AHN21kjsg","Residents in high-visibility vests, arms outstretched, in an orchard"),(YT('ay5hkpCiPp8'),"NYC Deer","Cinematic, Unreal Engine 5","https://www.artstation.com/artwork/XgyWP0","New York buildings at sunset")],
 s4=("Directing people","For Nothing Serious (Rien de grave), I entrusted the drawing to an illustrator, Olivia Speed, and the music to Gabriel Laurent. Every facade is drawn by hand: my part is to set the course and hold the story together. I did the same with final-year projects at ICAN, a game school in Paris, and with the team of 5 on Sabotage."),rue="A street drawn in line, with a postman, a grocery and a bakery",voir="See Nothing Serious",
 s2=("Five cities, three styles","Edinburgh and Stockholm as scale models, Coyoacán as a poster, Montmartre and Istanbul in gouache. The same residents move from one to the next, because style is a separate layer: it can change without rebuilding the sets."),
 villes=[("edimbourg","Edinburgh"),("stockholm","Stockholm"),("coyoacan","Coyoacán"),("montmartre","Montmartre"),("istanbul","Istanbul")],jouer="Play Chatterville",
 s3=("This neighbourhood, step by step","The home page of this site is a 3D scale model you walk through in the browser. Drag to watch it being built: volumes, colours, daylight, then night and snow."),
 etapes=[("volumes","Volumes"),("couleurs","Colours"),("lumiere","Light"),("nuit","Night and snow")],glisse="Production step",entrer="Step into the neighbourhood",
 s5="How I work",methode=[("References, then rules","I pick the images that matter and turn them into one page of rules the whole team can follow."),("One test, judged in place","One character, one place, set in the final render. Until that one holds, nothing else is produced."),("The series, and the cull","We produce a lot and I keep little. Whatever leaves the style is reworked or thrown away."),("Staging","Light, framing, rhythm, voice: the director takes over again.")],
 s6=("Where I come from","I learned to look by making documentaries, among others for the French Pavilion at the Venice Biennale and the KORO museum in Tromsø. Then came eight years of environments and lighting in Unreal Engine, which I have also taught, notably to engineers at CERN."),
 fin=("A team to strengthen, an idea to bring to the screen?","Write to me, I answer within a few days."),suivant=("Next project","Narrative game"))}
STYLE="""<style>
.p-da{--c:#111;--e:#fff;--c-nuit:#ffc56b}
.p-da main .bouton{background:#ffc56b;color:#111}.p-da main .bouton.clair{background:var(--fond-2);color:var(--encre)}.p-da main .bouton:hover{background:#111;color:#fff}
html[data-palette="nuit"] .p-da main .bouton:hover{background:#fff;color:#111}html[data-palette="nuit"] .p-da .suivant{border-color:var(--encre)}
.p-da .bloc h2,html[data-palette="nuit"] .p-da .bloc h2{color:var(--encre)}
.p-da .actions{display:flex;flex-wrap:wrap;gap:10px;margin-top:22px}
.p-da figure{margin:0}.p-da figcaption{font-size:15px;line-height:1.45;margin-top:10px;color:var(--doux);max-width:62em}
.p-da .projet-titre{text-wrap:balance}
.mur{display:grid;grid-template-columns:repeat(3,1fr);gap:clamp(4px,.5vw,8px);width:100vw;margin:clamp(28px,3.6vw,48px) 0 clamp(40px,6vw,86px) calc(50% - 50vw)}.mur i{display:block;overflow:hidden}.mur a{position:relative;display:block;color:#111;text-decoration:none}.mur img{display:block;width:100%;aspect-ratio:16/9;object-fit:cover;transition:transform .5s}.mur a:hover img{transform:scale(1.03)}.mur .scope img{transform:scale(1.36)}.mur a:hover .scope img{transform:scale(1.4)}
.mur span{position:absolute;left:0;bottom:0;max-width:100%;background:#fff;padding:8px 14px;line-height:1.25;font-size:15px}.mur b{display:block;font-size:17px;font-weight:800}.mur a:hover span{background:#ffc56b}
.large{margin:clamp(26px,3.4vw,46px) 0 clamp(40px,6vw,86px)}
.villes{display:grid;grid-template-columns:repeat(6,1fr);gap:clamp(6px,.8vw,12px)}.villes figure{grid-column:span 2;position:relative}.villes figure:nth-child(n+4){grid-column:span 3}.villes img{display:block;width:100%;height:100%;aspect-ratio:16/9;object-fit:cover}
.villes figcaption{position:absolute;left:0;bottom:0;margin:0;background:#fff;color:#111;font-weight:750;padding:7px 13px}
.etapes-3d .vue{position:relative;aspect-ratio:8/5;overflow:hidden;background:#d9d9d4}.etapes-3d .vue img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.etapes-3d .vue img+img{opacity:0}
.etapes-3d input{display:block;width:100%;height:44px;margin:6px 0 0;accent-color:#ea7a35;cursor:ew-resize;touch-action:pan-y}
.crans{display:grid;grid-template-columns:repeat(4,auto);justify-content:space-between;gap:6px}.crans button{border:0;background:none;color:var(--doux);font:inherit;font-weight:750;font-size:16px;padding:8px 0;min-height:44px;cursor:pointer}.crans button[aria-pressed=true]{color:var(--encre);text-decoration:underline;text-decoration-color:#ffc56b;text-decoration-thickness:4px;text-underline-offset:7px}
.rue img{display:block;width:100vw;max-width:none;margin-left:calc(50% - 50vw);height:auto;min-height:220px;object-fit:cover}
.fin{margin-top:clamp(36px,5vw,70px);border-top:4px solid var(--encre);padding:clamp(26px,4vw,54px) 0 clamp(40px,6vw,80px)}.fin h2{margin:0;font-size:clamp(32px,4.6vw,64px);font-weight:850;letter-spacing:-.035em;line-height:1;color:var(--encre);text-wrap:balance;max-width:16em}.fin p{font-size:19px;margin:14px 0 0}
@media (max-width:1000px){.mur{gap:18px 6px}.mur span,.mur a:hover span{position:static;display:block;background:none;color:var(--doux);font-size:14px;padding:8px 14px 0}.mur b{font-size:16px;color:var(--encre)}}
@media (max-width:760px){.mur{grid-template-columns:1fr 1fr}.villes figure,.villes figure:nth-child(n+4){grid-column:span 3}.villes figure:first-child{grid-column:1/-1}.crans button{font-size:14px}}
</style>
"""
JS="""<script>
(function(){var b=document.querySelector('.etapes-3d'),i=b.querySelector('input'),v=b.querySelectorAll('.vue img'),k=b.querySelectorAll('.crans button'),anim=0;
function dit(){var x=+i.value;v.forEach(function(e,n){e.style.opacity=n?Math.max(0,Math.min(1,x-n+1)):1});k.forEach(function(e,n){e.setAttribute('aria-pressed',Math.round(x)===n)});i.setAttribute('aria-valuetext',k[Math.round(x)].textContent)}
function va(c){cancelAnimationFrame(anim);var a=+i.value,t0=0;anim=requestAnimationFrame(function f(t){t0=t0||t;var u=Math.min(1,(t-t0)/(420*Math.max(1,Math.abs(c-a))));i.value=a+(c-a)*u*u*(3-2*u);dit();if(u<1)anim=requestAnimationFrame(f)})}
i.addEventListener('input',function(){cancelAnimationFrame(anim);dit()});i.addEventListener('change',function(){va(Math.round(i.value))});k.forEach(function(e,n){e.onclick=function(){va(n)}});dit();
if('IntersectionObserver'in window&&!matchMedia('(prefers-reduced-motion:reduce)').matches){var o=new IntersectionObserver(function(e){if(e[0].isIntersecting){o.disconnect();if(+i.value===0)setTimeout(function(){if(+i.value===0)va(3)},700)}},{threshold:.6});o.observe(b.querySelector('.vue'))}})();
</script>
"""
e=html.escape
# espaces insécables devant la ponctuation double, en français
def insec(x):
    if isinstance(x,str):return re.sub(r' ([:;?!»])','\u00a0\\1',x)
    if isinstance(x,tuple):return tuple(map(insec,x))
    if isinstance(x,list):return [insec(i) for i in x]
    return x
T['fr']={k:(v if k in('modele','haut','cvu','mur','partage') else insec(v)) for k,v in T['fr'].items()}
for l,t in T.items():
    H=t['haut'];s=open(R+t['modele'],encoding='utf-8').read();tete=s[:s.index('<main')];pied=s[s.index('<footer'):];img=H+'img/da/'
    # en-tête repris de la page Chatterville, avec ses adresses à elle
    ici,autre=(FR,EN) if l=='fr' else (EN,FR);a,b=('../chatterville/','../en/chatterville/') if l=='fr' else ('../../chatterville/','../../en/chatterville/')
    tete=tete.replace(f'href="{b}"','href="@EN@"').replace(f'href="{a}"','href="@FR@"').replace('@EN@',H+EN).replace('@FR@',H+FR)
    tete=re.sub(r'<title>.*?</title>',f"<title>{e(t['titre'])}</title>",tete);tete=re.sub(r'<meta name="description" content="[^"]*">',lambda m:f"<meta name=\"description\" content=\"{e(t['desc'])}\">",tete)
    tete=re.sub(r'<meta property="og:title" content="[^"]*">',lambda m:f"<meta property=\"og:title\" content=\"{e(t['titre'])}\">",tete);tete=re.sub(r'<meta property="og:description" content="[^"]*">',lambda m:f"<meta property=\"og:description\" content=\"{e(t['og'])}\">",tete);tete=re.sub(r'<meta property="og:image" content="[^"]*">',f'<meta property="og:image" content="https://hadrienbasch.com/img/da/{t["partage"]}.jpg">\n<meta property="og:image:width" content="1200">\n<meta property="og:image:height" content="630">\n<meta name="twitter:card" content="summary_large_image">',tete)
    qui={'@context':'https://schema.org','@type':'ProfilePage','url':'https://hadrienbasch.com/'+ici,'inLanguage':l,'mainEntity':{'@type':'Person','@id':'https://hadrienbasch.com/#moi','name':'Hadrien Basch','jobTitle':t['h1'],'description':t['desc'],'url':'https://hadrienbasch.com/','image':'https://hadrienbasch.com/img/da/'+t['partage']+'.jpg','knowsAbout':['Direction créative','Creative direction','Real-time 3D','Unreal Engine','Blender','Game direction','Documentary film'],'sameAs':['https://www.linkedin.com/in/hadrien-basch-390b62192/','https://www.artstation.com/hbasch']}}
    tete=re.sub(r'<link rel="(canonical|alternate)"[^>]*>\n?','',tete)
    tete=tete.replace('</head>',f'<link rel="canonical" href="https://hadrienbasch.com/{ici}">\n<link rel="alternate" hreflang="fr" href="https://hadrienbasch.com/{FR}">\n<link rel="alternate" hreflang="en" href="https://hadrienbasch.com/{EN}">\n<link rel="alternate" hreflang="x-default" href="https://hadrienbasch.com/{FR}">\n<script type="application/ld+json">{json.dumps(qui,ensure_ascii=False)}</script>\n'+STYLE+'</head>',1);tete=re.sub(r'<body class="[^"]*">','<body class="p-da">',tete)
    acc=H if l=='fr' else H+'en/'
    tete=tete.replace(f'<a href="/{ici}">',f'<a href="/{ici}" aria-current="page">')
    bloc=lambda q:f'<section class="bloc">\n<h2>{e(q[0])}</h2>\n<div class="corps"><p>{e(q[1])}</p></div>\n</section>\n'
    m=f'''<main class="conteneur page-projet" style="max-width: 1200px">
<p class="fil"><span><a href="{acc}">Portfolio</a> / {e(t['fil'])}</span><span>{e(t['fil2'])}</span></p>
<h1 class="projet-titre">{e(t['h1'])}</h1>
<div class="chapeau">
<div><p class="lede">{e(t['lede'])}</p>
<div class="actions"><a class="bouton" href="mailto:hadrienbasch@gmail.com">{e(t['ecrire'])}</a><a class="bouton clair" href="{H}{t['cvu']}">{e(t['cv'])}</a></div></div>
<dl class="fiche">
{''.join(f'<div><dt>{e(a)}</dt><dd>{e(b)}</dd></div>{chr(10)}' for a,b in t['fiche'])}</dl>
</div>

<div class="mur">{''.join(f'<a href="{u}"><i{' class="scope"' if n=="Svalbard" else ""}><img src="{i if i.startswith("http") else H+i}" width="1280" height="720" alt="{e(d)}"{" loading=lazy" if k>2 else ""}></i><span><b>{e(n)}</b>{e(g)}</span></a>' for k,(i,n,g,u,d) in enumerate(t['mur']))}</div>

{bloc(t['s4'])}
<div class="large rue"><img src="{img}rien-de-grave.webp" width="1920" height="600" alt="{e(t['rue'])}" loading="lazy">
<div class="actions"><a class="bouton" href="https://hadrienbasch.com/riendegrave/{'en/' if l=='en' else ''}">{e(t['voir'])}</a></div></div>

{bloc(t['s2'])}
<div class="large">
<div class="villes">
{''.join(f'<figure><img src="{H}img/chatterville-{n}.jpg" width="1280" height="720" alt="{e(c)}, Chatterville" loading="lazy"><figcaption>{e(c)}</figcaption></figure>{chr(10)}' for n,c in t['villes'])}</div>
<div class="actions"><a class="bouton" href="https://hadrienbasch.com/petite-ville/nouveau/">{e(t['jouer'])}</a></div>
</div>

{bloc(t['s3'])}
<div class="large etapes-3d">
<div class="vue">{''.join(f'<img src="{img}quartier-{n}.webp" width="1120" height="700" alt="{e(c)}" loading="lazy">' for n,c in t['etapes'])}</div>
<input type="range" min="0" max="3" step="0.01" value="0" aria-label="{e(t['glisse'])}">
<div class="crans">{''.join(f'<button type="button" aria-pressed="false">{e(c)}</button>' for n,c in t['etapes'])}</div>
<div class="actions"><a class="bouton" href="{acc}">{e(t['entrer'])}</a></div>
</div>

<section class="bloc">
<h2>{e(t['s5'])}</h2>
<div class="corps"><ol class="points">
{''.join(f'<li><h3>{e(a)}</h3><p>{e(b)}</p></li>{chr(10)}' for a,b in t['methode'])}</ol></div>
</section>

{bloc(t['s6'])}
<section class="fin"><h2>{e(t['fin'][0])}</h2><p>{e(t['fin'][1])}</p>
<div class="actions"><a class="bouton" href="mailto:hadrienbasch@gmail.com">{e(t['ecrire'])}</a><a class="bouton clair" href="{H}{t['cvu']}">{e(t['cv'])}</a><a class="bouton clair" href="https://www.linkedin.com/in/hadrien-basch-390b62192/">LinkedIn</a></div></section>

<a class="suivant" href="{H}{'sabotage/' if l=='fr' else 'en/sabotage/'}">
<span class="haut"><span>{e(t['suivant'][0])}</span><span>{e(t['suivant'][1])}</span></span>
<span class="bas"><span class="grand">Sabotage →</span><img src="{H}img/sabotage-rue.jpg" alt="" loading="lazy"></span>
</a>
</main>

'''
    os.makedirs(R+ici,exist_ok=True);open(R+ici+'index.html','w',encoding='utf-8').write(tete+m+JS+pied);print(ici,len(tete+m+JS+pied)//1024,'Ko')
