"""Fabrique la page d'accueil dans les 6 langues. Lancer : python3 quartier/build.py
Projets : projets.json. Textes des bâtiments et boutons : langues.py. Page : gabarit.html. 3D : scene.js."""
import json,os,html,re
ICI=os.path.dirname(os.path.abspath(__file__)); R=os.path.dirname(ICI)+'/'
import sys; sys.path.insert(0,ICI); sys.dont_write_bytecode=True
from langues import U,N,NOMS,META
V='26'  # à augmenter à chaque changement de scene.js
TEX=[o['nom'] for o in json.load(open(ICI+'/maquette.json'))['objets'] if 'uv' in o]
def images(u):
    """(grande, vignette) : images du site refaites par vignettes.py ; petites versions officielles pour YouTube, ArtStation et Vimeo"""
    n=os.path.splitext(u.split('?')[0].strip('/').replace('/','-').replace('img-','',1))[0]
    if u.startswith('/'): return tuple(f'/img/{d}/{n}.webp' if os.path.exists(R+f'img/{d}/{n}.webp') else u for d in('g','v'))
    if 'ytimg' in u: return u,re.sub(r'/[a-z0-9]+\.jpg','/mqdefault.jpg',u)
    return u,u.replace('/large/','/small/') if 'artstation' in u else u.replace('-d_1280','-d_640')
S=json.load(open(ICI+'/projets.json')); tpl=open(ICI+'/gabarit.html').read(); e=html.escape
existe=lambda l:'si' not in l or os.path.exists(R+l['si'])  # lien qui n'apparaît que quand le jeu est là
decrit=lambda s,x:x.get('description','')+(' '+x['attente'] if 'attente' in x and not all(existe(l) for l in s['liens']) else '')
ch=lambda l:'' if l=='fr' else l+'/'
alt=''.join(f'<link rel="alternate" hreflang="{l}" href="https://hadrienbasch.com/{ch(l)}">\n' for l in NOMS)+'<link rel="alternate" hreflang="x-default" href="https://hadrienbasch.com/">\n'
LOC=dict(fr='fr_FR',en='en_GB',de='de_DE',tr='tr_TR',pl='pl_PL',yi='yi')
def qui(l):
    """fiche d'identité lue par les moteurs de recherche"""
    return {'@context':'https://schema.org','@graph':[{'@type':'Person','@id':'https://hadrienbasch.com/#moi','name':'Hadrien Basch','url':'https://hadrienbasch.com/','jobTitle':META[l][0].split(' · ')[1],'description':META[l][1],'image':'https://hadrienbasch.com/img/partage-nuit.jpg','email':'mailto:hadrienbasch@gmail.com','sameAs':['https://www.linkedin.com/in/hadrien-basch-390b62192/','https://www.artstation.com/hbasch','https://github.com/hbasch','https://hadrienbasch.itch.io/']},
     {'@type':'WebSite','name':'Hadrien Basch','url':'https://hadrienbasch.com/'+ch(l),'inLanguage':l,'publisher':{'@id':'https://hadrienbasch.com/#moi'}}]}
for lang,t in U.items():
    P=[]
    for s in S:
        x=s['textes'].get(lang) or s['textes']['en']
        p=dict(k=s['lieu'],t=x['titre'],m=x.get('infos',''),d=decrit(s,x),s=x.get('mention',''),a=s.get('annee',''),img=images(s['image'])[0],v=images(s['image'])[1],l=[(t['liens'][l['texte']],l['url'] if lang=='fr' else l.get('url_autres_langues',l['url'])) for l in s['liens'] if existe(l)])
        if 'zoom' in s: p['z']=s['zoom']
        if 'youtube' in s: p['yt']=s['youtube']
        if 'phare' in s: p['f']=s['phare']
        P.append(p)
    lieux=[dict(id=i,nom=t['noms'][k],titre=t['titres'][k],intro=t['intros'][k],p=[j for j,p in enumerate(P) if p['k']==i]) for k,i in enumerate(N)]
    cv='/cv/Hadrien-Basch-CV.pdf' if lang=='fr' else '/cv/Hadrien-Basch-Resume-EN.pdf'
    D=json.dumps(dict(projets=P,lieux=lieux,t={k:t[k] for k in('nuit','jour','retour','lire','lirev','tous','ens','promener','vue','aide','entrer','geste','ecrire','dedans','dehors','autres','bobines','indice','bravo','da','dat','coll')},cv=cv,da='/classique/' if lang=='fr' else '/classique/en/'),ensure_ascii=False).replace('</','<\\/')
    lg=''.join(f'<li><a href="/{ch(l)}" lang="{l}" hreflang="{l}"{" aria-current=page" if l==lang else ""}>{n}</a></li>' for l,n in NOMS.items())
    sec=f'<p><a href="{"/classique/" if lang=="fr" else "/classique/en/"}">{e(t["da"])}</a></p>'+''.join(f'<h2>{e(l["titre"])}</h2><p>{e(l["intro"])}</p><ul>'+''.join(f'<li><b>{e(P[j]["t"])}</b> {e(P[j]["d"])} '+' '.join(f'<a href="{e(u)}">{e(x)}</a>' for x,u in P[j]['l'])+'</li>' for j in l['p'])+'</ul>' for l in lieux)+f'<p><a href="mailto:hadrienbasch@gmail.com">hadrienbasch@gmail.com</a> <a href="{cv}">CV</a></p>'
    h=tpl
    for a,b in dict(LANG=lang,DIR=' dir="rtl"' if lang=='yi' else '',TITRE=e(META[lang][0]),DESC=e(META[lang][1]),CHEMIN=ch(lang),ALTERNES=alt,INTRO=t['h'],DA=t['da'],DAURL='/classique/' if lang=='fr' else '/classique/en/',ECRIRE=t['ecrire'],SON=t['son'],GESTE=t['geste'],LISTE=t['liste'],LANGUE=t['langue'],LIEUX=t['lieux'],COURT=lang.upper(),LANGUES=lg,TEXTURES=' '.join(TEX),LOCALE=LOC[lang],IDENTITE=json.dumps(qui(lang),ensure_ascii=False).replace('</','<\\/'),V=V,SECOURS=sec,D=D).items(): h=h.replace('__'+a+'__',b)
    os.makedirs(R+ch(lang),exist_ok=True); open(R+ch(lang)+'index.html','w').write(h); print(lang,len(P),'projets')
# plan du site pour les moteurs de recherche : seulement les pages publiques
B='https://hadrienbasch.com/'
def u(p,alts=()): return f'<url><loc>{B}{p}</loc>'+''.join(f'<xhtml:link rel="alternate" hreflang="{l}" href="{B}{q}"/>' for l,q in alts)+'</url>'
acc=[(l,ch(l)) for l in NOMS]+[('x-default','')]
PAGES=[u(ch(l),acc) for l in NOMS]
import glob
for f in ['classique/']+sorted(p+'/' for p in glob.glob('classique/projets/*',root_dir=R)):
    n=re.search(r'hreflang="en" href="https://hadrienbasch.com/([^"]+)"',open(R+f+'index.html').read())[1]
    PAGES+=[u(f,[('fr',f),('en',n)]),u(n,[('fr',f),('en',n)])]
for p in('sabotage/','chatterville/','contact.html'): PAGES+=[u(p,[('fr',p),('en','en/'+p)]),u('en/'+p,[('fr',p),('en','en/'+p)])]
PAGES+=[u('riendegrave/',[('fr','riendegrave/'),('en','riendegrave/en/')]),u('riendegrave/en/',[('fr','riendegrave/'),('en','riendegrave/en/')])]
PAGES+=[u(p) for p in('chatterville/play/','crue/','archives/','le-fichier/','rien-n-a-bouge/','le-carrefour/','lache-moi/','fuite-en-avant/','tes-ou/','strates/','rangement-express/','la_juste_part/','la_juste_part/pendant-ce-temps/','la_juste_part/depenser/','coupdepouce/','objets-a-toucher/','outils.html','dossier/','budget/','guichet/','urgence/','carnet-piscine/','ma-commune/saint-laurent-en-royans/','ma-commune/marseille/','ma-commune/communes/','mediator/','devine-la-recette/')]
open(R+'sitemap.xml','w').write('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n'+'\n'.join(PAGES)+'\n</urlset>\n')
