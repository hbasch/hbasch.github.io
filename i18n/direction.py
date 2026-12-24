"""Page « Directeur artistique IA », en français et en anglais. Lancer après i18n/build.py : python3 i18n/direction.py
Images : img/da/ (la troupe et les modèles 3D sont rendus dans Blender depuis petite-ville/nouveau/personnages, les étapes depuis la maquette)."""
import os,re,html,json
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))+'/'
FR,EN='direction-artistique-ia/','en/ai-art-direction/'
T={
'fr':dict(modele='chatterville/index.html',haut='../',
 titre='Directeur artistique IA · Hadrien Basch',desc="Hadrien Basch, directeur artistique IA : un style tenu de la référence au rendu final, en image, en 3D et en temps réel. Disponible en mission ou en poste.",og="Un style tenu de la référence au rendu final : personnages, villes, jeux et films.",
 fil='Direction artistique',fil2='Image, 3D, temps réel',h1='Directeur artistique IA',
 lede="Je fixe un style, je fais travailler les outils, je trie et je corrige jusqu'à ce que tout tienne ensemble. Puis je mets en scène : lumière, cadre, mouvement, voix, 3D temps réel.",
 fiche=[("Je cherche","Une mission ou un poste de direction artistique IA"),("Où","À distance ou sur place, en France et à l'étranger"),("Outils","Gemini, Meshy, ElevenLabs, Claude, Blender, Unreal Engine, MetaHuman, three.js"),("Langues","Français, anglais, espagnol ; allemand, italien, turc et polonais en conversation")],
 ecrire="M'écrire",cv='Mon CV',cvu='cv/Hadrien-Basch-CV.pdf',
 troupe=("Douze personnages en pâte à modeler alignés : un policier, une postière, un marchand, un boulanger, un notaire, un marin en ciré jaune","Les habitants de Chatterville : douze personnages, un seul style. Références dessinées avec Gemini, modèles 3D avec Meshy, visages et squelettes repris ensuite, image rendue dans Blender."),
 s1=("Un style écrit noir sur blanc","Un outil d'image change d'avis à chaque essai. Je commence donc par des règles : proportions, matière, couleurs, pose, et surtout ce qu'on refuse. Elles partent avec chaque demande, et le premier personnage est testé dans le jeu avant de lancer les autres."),
 consigne=("La consigne commune, extrait","Ce qui est refusé"),
 duos=[("pemberton","Mr Pemberton, notaire"),("jones","PC Jones, policier"),("sam","Sam, marchand")],ref="Référence",mod="Modèle 3D",
 s2=("Cinq villes, trois styles","Édimbourg et Stockholm en maquette, Coyoacán en affiche, Montmartre et Istanbul à la gouache. Les mêmes habitants passent de l'une à l'autre, parce que le style est une couche à part : il se change sans refaire les décors."),
 villes=[("edimbourg","Édimbourg"),("stockholm","Stockholm"),("coyoacan","Coyoacán"),("montmartre","Montmartre"),("istanbul","Istanbul")],jouer="Jouer à Chatterville",
 s3=("Ce quartier, étape par étape","L'accueil de ce site est une maquette en 3D. Les volumes sont écrits en code avec Claude, d'après mes indications et mes corrections. La lumière du jour et de la nuit est calculée dans Blender. Fais glisser pour passer d'une étape à l'autre."),
 etapes=[("volumes","Volumes"),("couleurs","Couleurs"),("lumiere","Lumière"),("nuit","Nuit et neige")],glisse="Étape de fabrication",entrer="Entrer dans le quartier",
 s4=("Savoir s'en passer","Pour Rien de grave, j'ai retiré les décors générés. Tous les dessins sont faits à la main par Olivia Speed, et la musique est de Gabriel Laurent : c'est leur main qu'on doit sentir dans cette rue. Choisir un outil, c'est aussi savoir quand le laisser de côté."),rue="Une rue dessinée au trait, avec un facteur, une épicerie et une boulangerie",voir="Voir Rien de grave",
 s5="Ma méthode",methode=[("Des références, puis des règles","Je choisis les images qui comptent et j'en tire une page de consignes que tout le monde peut suivre, humains et machines."),("Un seul essai, jugé en situation","Un personnage, un lieu, posés dans le rendu final. Tant que celui-là ne tient pas, on ne produit pas la suite."),("La série, et le tri","Je produis beaucoup et je garde peu. Ce qui sort du style est repris ou jeté."),("La mise en scène","Lumière, cadre, rythme, voix : le métier de réalisateur reprend la main.")],
 s6=("Avant l'IA","J'ai appris à regarder en faisant des documentaires, entre autres pour le Pavillon français de la Biennale de Venise et le musée KORO de Tromsø. Puis huit ans d'environnements et de lumière sous Unreal Engine. Je suis instructeur certifié par Epic Games : j'ai formé des ingénieurs du CERN et suivi la direction artistique des projets de 5e année à l'ICAN."),
 fin=("Une équipe à renforcer, une image à trouver ?","Écris-moi, je réponds sous quelques jours."),suivant=("Projet suivant","Jeu pour apprendre une langue")),
'en':dict(modele='en/chatterville/index.html',haut='../../',
 titre='AI Art Director · Hadrien Basch',desc="Hadrien Basch, AI art director: one style held from reference to final render, in images, 3D and real time. Available for freelance work or a permanent role.",og="One style held from reference to final render: characters, cities, games and films.",
 fil='Art direction',fil2='Images, 3D, real time',h1='AI Art Director',
 lede="I set a style, put the tools to work, then sort and correct until everything holds together. Then I stage it: light, framing, movement, voice, real-time 3D.",
 fiche=[("Looking for","Freelance work or a permanent role in AI art direction"),("Where","Remote or on site, in France and abroad"),("Tools","Gemini, Meshy, ElevenLabs, Claude, Blender, Unreal Engine, MetaHuman, three.js"),("Languages","French, English, Spanish; conversational German, Italian, Turkish and Polish")],
 ecrire="Write to me",cv='My resume',cvu='cv/Hadrien-Basch-Resume-EN.pdf',
 troupe=("Twelve clay characters in a row: a policeman, a postmistress, a stallholder, a baker, a solicitor, a boy in a yellow raincoat","The residents of Chatterville: twelve characters, one style. References drawn with Gemini, 3D models with Meshy, faces and rigs reworked afterwards, rendered in Blender."),
 s1=("A style, written down","An image tool changes its mind with every try. So I start with rules: proportions, material, colours, pose, and above all what we refuse. They go out with every request, and the first character is tested in the game before the others are made."),
 consigne=("The shared brief, excerpt","What is refused"),
 duos=[("pemberton","Mr Pemberton, solicitor"),("jones","PC Jones, policeman"),("sam","Sam, stallholder")],ref="Reference",mod="3D model",
 s2=("Five cities, three styles","Edinburgh and Stockholm as scale models, Coyoacán as a poster, Montmartre and Istanbul in gouache. The same residents move from one to the next, because style is a separate layer: it can change without rebuilding the sets."),
 villes=[("edimbourg","Edinburgh"),("stockholm","Stockholm"),("coyoacan","Coyoacán"),("montmartre","Montmartre"),("istanbul","Istanbul")],jouer="Play Chatterville",
 s3=("This neighbourhood, step by step","The home page of this site is a 3D scale model. The volumes are written in code with Claude, following my directions and corrections. Day and night light is computed in Blender. Drag to move from one step to the next."),
 etapes=[("volumes","Volumes"),("couleurs","Colours"),("lumiere","Light"),("nuit","Night and snow")],glisse="Production step",entrer="Step into the neighbourhood",
 s4=("Knowing when to do without","For Nothing Serious (Rien de grave), I removed the generated sets. Every drawing is made by hand by Olivia Speed, and the music is by Gabriel Laurent: theirs is the hand you should feel in this street. Choosing a tool also means knowing when to put it down."),rue="A street drawn in line, with a postman, a grocery and a bakery",voir="See Nothing Serious",
 s5="How I work",methode=[("References, then rules","I pick the images that matter and turn them into one page of rules that everyone can follow, people and machines."),("One test, judged in place","One character, one place, set in the final render. Until that one holds, nothing else is produced."),("The series, and the cull","I produce a lot and keep little. Whatever leaves the style is reworked or thrown away."),("Staging","Light, framing, rhythm, voice: the director takes over again.")],
 s6=("Before AI","I learned to look by making documentaries, among others for the French Pavilion at the Venice Biennale and the KORO museum in Tromsø. Then came eight years of environments and lighting in Unreal Engine. I am an Epic Games authorized instructor: I have trained CERN engineers and overseen art direction for the final-year projects at ICAN, a game school in Paris."),
 fin=("A team to strengthen, an image to find?","Write to me, I answer within a few days."),suivant=("Next project","A game for learning a language"))}
BRIEF="Handmade plasticine miniature, slightly imperfect hand-sculpted surfaces, soft fingerprints, matte clay, muted warm colours. Not realistic, not glossy. Big round head, about 40% of total height. Short legs, clearly separated.";NON="realistic, long coat, long dress, fused legs, props, bag, backpack, open mouth, glossy, text"
STYLE="""<style>
.p-da{--c:#111;--e:#fff;--c-nuit:#ffc56b}
.p-da main .bouton{background:#ffc56b;color:#111}.p-da main .bouton.clair{background:var(--fond-2);color:var(--encre)}.p-da main .bouton:hover{background:#111;color:#fff}
html[data-palette="nuit"] .p-da main .bouton:hover{background:#fff;color:#111}html[data-palette="nuit"] .p-da .suivant{border-color:var(--encre)}
.p-da .bloc h2,html[data-palette="nuit"] .p-da .bloc h2{color:var(--encre)}
.p-da .actions{display:flex;flex-wrap:wrap;gap:10px;margin-top:22px}
.p-da figure{margin:0}.p-da figcaption{font-size:15px;line-height:1.45;margin-top:10px;color:var(--doux);max-width:62em}
.p-da .troupe{margin:clamp(28px,3.6vw,48px) 0 clamp(34px,5vw,70px)}.p-da .projet-titre{text-wrap:balance}.troupe img{display:block;width:100vw;max-width:none;margin-left:calc(50% - 50vw);height:auto;min-height:230px;object-fit:cover}
.large{margin:clamp(26px,3.4vw,46px) 0 clamp(40px,6vw,86px)}
.duos{display:grid;grid-template-columns:repeat(3,1fr);gap:clamp(14px,2.2vw,32px)}
.duo{display:grid;grid-template-columns:1fr 1fr}.duo div{position:relative}.duo img{display:block;width:100%;height:auto}
.duo span{position:absolute;left:0;bottom:0;background:#fff;color:#111;font-size:13px;font-weight:750;padding:5px 10px}.duo div+div span{background:#ffc56b}
.consigne{display:grid;grid-template-columns:2fr 1fr;gap:clamp(14px,2.2vw,32px);margin:0 0 clamp(22px,3vw,40px)}
.consigne div{background:var(--fond-2);padding:20px 24px;border-top:4px solid #ffc56b}.consigne b{display:block;font-size:15px;font-weight:800;color:var(--encre);margin-bottom:8px}.consigne p{margin:0;font:500 15px/1.6 ui-monospace,Consolas,monospace;color:var(--texte)}
.villes{display:grid;grid-template-columns:repeat(6,1fr);gap:clamp(6px,.8vw,12px)}.villes figure{grid-column:span 2;position:relative}.villes figure:nth-child(n+4){grid-column:span 3}.villes img{display:block;width:100%;height:100%;aspect-ratio:16/9;object-fit:cover}
.villes figcaption{position:absolute;left:0;bottom:0;margin:0;background:#fff;color:#111;font-weight:750;padding:7px 13px}
.etapes-3d .vue{position:relative;aspect-ratio:8/5;overflow:hidden;background:#d9d9d4}.etapes-3d .vue img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.etapes-3d .vue img+img{opacity:0}
.etapes-3d input{display:block;width:100%;height:44px;margin:6px 0 0;accent-color:#ea7a35;cursor:ew-resize;touch-action:pan-y}
.crans{display:grid;grid-template-columns:repeat(4,auto);justify-content:space-between;gap:6px}.crans button{border:0;background:none;color:var(--doux);font:inherit;font-weight:750;font-size:16px;padding:8px 0;min-height:44px;cursor:pointer}.crans button[aria-pressed=true]{color:var(--encre);text-decoration:underline;text-decoration-color:#ffc56b;text-decoration-thickness:4px;text-underline-offset:7px}
.rue img{display:block;width:100vw;max-width:none;margin-left:calc(50% - 50vw);height:auto;min-height:220px;object-fit:cover}
.fin{margin-top:clamp(36px,5vw,70px);border-top:4px solid var(--encre);padding:clamp(26px,4vw,54px) 0 clamp(40px,6vw,80px)}.fin h2{margin:0;font-size:clamp(32px,4.6vw,64px);font-weight:850;letter-spacing:-.035em;line-height:1;color:var(--encre);text-wrap:balance;max-width:16em}.fin p{font-size:19px;margin:14px 0 0}
@media (max-width:760px){.duos{grid-template-columns:1fr;gap:26px}.consigne{grid-template-columns:1fr}.villes figure,.villes figure:nth-child(n+4){grid-column:span 3}.villes figure:first-child{grid-column:1/-1}.crans button{font-size:14px}}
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
T['fr']={k:(v if k in('modele','haut','cvu') else insec(v)) for k,v in T['fr'].items()}
for l,t in T.items():
    H=t['haut'];s=open(R+t['modele'],encoding='utf-8').read();tete=s[:s.index('<main')];pied=s[s.index('<footer'):];img=H+'img/da/'
    # en-tête repris de la page Chatterville, avec ses adresses à elle
    ici,autre=(FR,EN) if l=='fr' else (EN,FR);a,b=('../chatterville/','../en/chatterville/') if l=='fr' else ('../../chatterville/','../../en/chatterville/')
    tete=tete.replace(f'href="{b}"','href="@EN@"').replace(f'href="{a}"','href="@FR@"').replace('@EN@',H+EN).replace('@FR@',H+FR)
    tete=re.sub(r'<title>.*?</title>',f"<title>{e(t['titre'])}</title>",tete);tete=re.sub(r'<meta name="description" content="[^"]*">',lambda m:f"<meta name=\"description\" content=\"{e(t['desc'])}\">",tete)
    tete=re.sub(r'<meta property="og:title" content="[^"]*">',lambda m:f"<meta property=\"og:title\" content=\"{e(t['titre'])}\">",tete);tete=re.sub(r'<meta property="og:description" content="[^"]*">',lambda m:f"<meta property=\"og:description\" content=\"{e(t['og'])}\">",tete);tete=re.sub(r'<meta property="og:image" content="[^"]*">','<meta property="og:image" content="https://hadrienbasch.com/img/da/partage.jpg">\n<meta name="twitter:card" content="summary_large_image">',tete)
    qui={'@context':'https://schema.org','@type':'ProfilePage','url':'https://hadrienbasch.com/'+ici,'inLanguage':l,'mainEntity':{'@type':'Person','@id':'https://hadrienbasch.com/#moi','name':'Hadrien Basch','jobTitle':t['h1'],'description':t['desc'],'url':'https://hadrienbasch.com/','image':'https://hadrienbasch.com/img/da/partage.jpg','knowsAbout':['AI art direction','Direction artistique IA','Real-time 3D','Unreal Engine','Blender','Character design','Documentary film'],'sameAs':['https://www.linkedin.com/in/hadrien-basch-390b62192/','https://www.artstation.com/hbasch']}}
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

<figure class="troupe"><img src="{img}troupe.webp" srcset="{img}troupe-petite.webp 1000w, {img}troupe.webp 2000w" sizes="100vw" width="2000" height="580" alt="{e(t['troupe'][0])}"><figcaption>{e(t['troupe'][1])}</figcaption></figure>

{bloc(t['s1'])}
<div class="large">
<div class="consigne"><div><b>{e(t['consigne'][0])}</b><p lang="en">{BRIEF}</p></div><div><b>{e(t['consigne'][1])}</b><p lang="en">{NON}</p></div></div>
<div class="duos">
{''.join(f'<figure><div class="duo"><div><img src="{img}{n}-reference.webp" width="560" height="750" alt="{e(t["ref"])} : {e(c)}" loading="lazy"><span>{e(t["ref"])}</span></div><div><img src="{img}{n}-3d.webp" width="560" height="750" alt="{e(t["mod"])} : {e(c)}" loading="lazy"><span>{e(t["mod"])}</span></div></div><figcaption>{e(c)}</figcaption></figure>{chr(10)}' for n,c in t['duos'])}</div>
</div>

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

{bloc(t['s4'])}
<div class="large rue"><img src="{img}rien-de-grave.webp" width="1920" height="600" alt="{e(t['rue'])}" loading="lazy">
<div class="actions"><a class="bouton" href="https://hadrienbasch.com/riendegrave/{'en/' if l=='en' else ''}">{e(t['voir'])}</a></div></div>

<section class="bloc">
<h2>{e(t['s5'])}</h2>
<div class="corps"><ol class="points">
{''.join(f'<li><h3>{e(a)}</h3><p>{e(b)}</p></li>{chr(10)}' for a,b in t['methode'])}</ol></div>
</section>

{bloc(t['s6'])}
<section class="fin"><h2>{e(t['fin'][0])}</h2><p>{e(t['fin'][1])}</p>
<div class="actions"><a class="bouton" href="mailto:hadrienbasch@gmail.com">{e(t['ecrire'])}</a><a class="bouton clair" href="{H}{t['cvu']}">{e(t['cv'])}</a><a class="bouton clair" href="https://www.linkedin.com/in/hadrien-basch-390b62192/">LinkedIn</a></div></section>

<a class="suivant" href="{H}{'chatterville/' if l=='fr' else 'en/chatterville/'}">
<span class="haut"><span>{e(t['suivant'][0])}</span><span>{e(t['suivant'][1])}</span></span>
<span class="bas"><span class="grand">Chatterville →</span><img src="{H}img/chatterville-edimbourg.jpg" alt="" loading="lazy"></span>
</a>
</main>

'''
    os.makedirs(R+ici,exist_ok=True);open(R+ici+'index.html','w',encoding='utf-8').write(tete+m+JS+pied);print(ici,len(tete+m+JS+pied)//1024,'Ko')
