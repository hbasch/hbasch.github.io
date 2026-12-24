"""Fabrique la page d'accueil dans les 6 langues. Lancer : python3 quartier/build.py
Projets : projets.json. Textes des bâtiments et boutons : langues.py. Page : gabarit.html. 3D : scene.js."""
import json,os,html
ICI=os.path.dirname(os.path.abspath(__file__)); R=os.path.dirname(ICI)+'/'
import sys; sys.path.insert(0,ICI); sys.dont_write_bytecode=True
from langues import U,N,NOMS,META
V='19'  # à augmenter à chaque changement de scene.js
S=json.load(open(ICI+'/projets.json')); tpl=open(ICI+'/gabarit.html').read(); e=html.escape
ch=lambda l:'' if l=='fr' else l+'/'
alt=''.join(f'<link rel="alternate" hreflang="{l}" href="https://hadrienbasch.com/{ch(l)}">\n' for l in NOMS)+'<link rel="alternate" hreflang="x-default" href="https://hadrienbasch.com/">\n'
for lang,t in U.items():
    P=[]
    for s in S:
        x=s['textes'].get(lang) or s['textes']['en']
        p=dict(k=s['lieu'],t=x['titre'],m=x.get('infos',''),d=x.get('description',''),s=x.get('mention',''),a=s.get('annee',''),img=s['image'],l=[(t['liens'][l['texte']],l['url'] if lang=='fr' else l.get('url_autres_langues',l['url'])) for l in s['liens']])
        if 'zoom' in s: p['z']=s['zoom']
        if 'youtube' in s: p['yt']=s['youtube']
        if 'phare' in s: p['f']=s['phare']
        P.append(p)
    lieux=[dict(id=i,nom=t['noms'][k],titre=t['titres'][k],intro=t['intros'][k],p=[j for j,p in enumerate(P) if p['k']==i]) for k,i in enumerate(N)]
    cv='/cv/Hadrien-Basch-CV.pdf' if lang=='fr' else '/cv/Hadrien-Basch-Resume-EN.pdf'
    D=json.dumps(dict(projets=P,lieux=lieux,t={k:t[k] for k in('nuit','jour','retour','lire','lirev','tous','ens','promener','vue','aide','entrer','geste','dispo','ecrire','dedans','dehors','autres','bobines','indice','bravo')},cv=cv),ensure_ascii=False).replace('</','<\\/')
    lg=''.join(f'<li><a href="/{ch(l)}" lang="{l}" hreflang="{l}"{" aria-current=page" if l==lang else ""}>{n}</a></li>' for l,n in NOMS.items())
    sec=''.join(f'<h2>{e(l["titre"])}</h2><p>{e(l["intro"])}</p><ul>'+''.join(f'<li><b>{e(P[j]["t"])}</b> {e(P[j]["d"])} '+' '.join(f'<a href="{e(u)}">{e(x)}</a>' for x,u in P[j]['l'])+'</li>' for j in l['p'])+'</ul>' for l in lieux)+f'<p><a href="mailto:hadrienbasch@gmail.com">hadrienbasch@gmail.com</a> <a href="{cv}">CV</a></p>'
    h=tpl
    for a,b in dict(LANG=lang,DIR=' dir="rtl"' if lang=='yi' else '',TITRE=e(META[lang][0]),DESC=e(META[lang][1]),CHEMIN=ch(lang),ALTERNES=alt,INTRO=t['h'],DISPO=t['dispo'],ECRIRE=t['ecrire'],SON=t['son'],GESTE=t['geste'],LISTE=t['liste'],LANGUE=t['langue'],LIEUX=t['lieux'],COURT=lang.upper(),LANGUES=lg,V=V,SECOURS=sec,D=D).items(): h=h.replace('__'+a+'__',b)
    os.makedirs(R+ch(lang),exist_ok=True); open(R+ch(lang)+'index.html','w').write(h); print(lang,len(P),'projets')
