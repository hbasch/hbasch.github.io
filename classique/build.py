"""Version classique du site : l'accueil et une page par projet. Lancer : python3 classique/build.py
Textes des projets : quartier/projets.json. Durées, choix et textes de la page : donnees.py."""
import json,os,html,re,sys,io,base64,hashlib,glob
ICI=os.path.dirname(os.path.abspath(__file__));R=os.path.dirname(ICI)+'/'
sys.path[:0]=[ICI,R+'quartier'];sys.dont_write_bytecode=True
import donnees as D
from PIL import Image
BASE='/classique/';FAITES=set()
LG=('fr','en');SITE='https://hadrienbasch.com';VERSION='1'
e=lambda s:html.escape(s,quote=True)
S=json.load(open(R+'quartier/projets.json',encoding='utf-8'));LIENS={}
COUL=dict(sabotage=('#b9cdb8','#111'),films=('#f4b9b3','#111'),jeux=('#adc3e6','#111'),rien=('#f6dc94','#111'),unreal=('#ffbe98','#111'),outils=('#d8c3e4','#111'),archives=('#d8c8ac','#111'))  # les mêmes que dans quartier/scene.js
CAT=dict(sabotage='jeux',rien='jeux');MAIL='mailto:hadrienbasch@gmail.com';LI='https://www.linkedin.com/in/hadrien-basch-390b62192/'
def insec(s,l):return re.sub(r' ([:;?!»])','\u00a0\\1',re.sub(r'« ','«\u00a0',s)) if l=='fr' else s
def taille(f):
    with Image.open(R+f.lstrip('/')) as i:return i.size
def reduit(f,w,q=74):
    """une image du site en webp à la bonne largeur, refaite seulement si l'original change"""
    o=R+f.lstrip('/');h=hashlib.md5(open(o,'rb').read()).hexdigest()[:6];n=re.sub(r'^img-','',os.path.splitext(f.strip('/'))[0].replace('/','-'))
    c=f'{ch("fr")}i/{n}-{w}-{h}.webp';FAITES.add(R+c[1:])
    if not os.path.exists(R+c[1:]):
        os.makedirs(R+ch('fr')[1:]+'i',exist_ok=True)
        with Image.open(o) as i:i.convert('RGB').resize((w,round(i.height*w/i.width)),Image.LANCZOS).save(R+c[1:],quality=q,method=6)
    return c
def image(u):
    """(adresse par défaut, liste des tailles)"""
    if u.startswith('/'):
        o=u.split('?')[0];w=taille(o)[0];t=[x for x in(400,640,960,1280,1600) if x<w]+([w] if w<1600 else [])
        return reduit(o,next((x for x in t if x>=960),t[-1])),', '.join(f'{reduit(o,x)} {x}w' for x in t)
    if 'ytimg' in u:
        g=u.replace('/vi/','/vi_webp/').replace('.jpg','.webp');return g,f"{re.sub(r'/[a-z0-9]+.webp$','/mqdefault.webp',g)} 320w, {g} 1280w"
    if 'artstation' in u:return u.replace('/large/','/medium/'),f"{u.replace('/large/','/small/')} 800w, {u.replace('/large/','/medium/')} 1600w"
    return u,f"{u.replace('-d_1280','-d_640')} 640w, {u} 1280w"
def flou(u):
    """l'image en tout petit, écrite dans la page : elle s'affiche avec le texte, avant l'arrivée de la vraie"""
    if not u.startswith('/'):return ''
    with Image.open(R+u.split('?')[0][1:]) as i:
        b=io.BytesIO();i.convert('RGB').resize((20,11),Image.BOX).save(b,'WEBP',quality=30,method=6)
    return f"background:url(data:image/webp;base64,{base64.b64encode(b.getvalue()).decode()}) center/cover"
def temps(d,l,long=False):
    if not d:return ''
    if d<60:return f'{d}\u00a0s'
    return f'{round(d/60)}\u00a0min' if d>=600 or d%60==0 else f'{d//60}\u00a0min\u00a0{d%60:02d}'
def details(m,k,l):
    """« bande-annonce Steam » → « Bande-annonce Steam » ; la durée est déjà sur l'enseigne"""
    m=[q for q in m.split(' · ') if not(k.get('d') and re.fullmatch(r'\d+ min( \d+)?',q))];m=', '.join(m);return insec(m[:1].upper()+m[1:],l)
existe=lambda q:'si' not in q or os.path.exists(R+q['si'])
def projets(l):
    o={}
    for p in S:
        if p['textes']['fr']['titre'] not in D.P: continue  # carte propre au quartier 3D (version web de Sabotage)
        x=p['textes'][l];k=D.P[p['textes']['fr']['titre']];t=k.get('court'+('' if l=='fr' else 'en')) or (k.get('court') if l=='fr' or x['titre'].startswith(k.get('court','§')) else None) or x['titre']
        o[k['s']]=dict(k,t=insec(t,l),complet=insec(x['titre'],l),m=('' if p['lieu']!='films' or x.get('infos','').startswith('Documenta') else 'Film, ')+details(x.get('infos',''),k,l),desc=insec(x.get('description','').rsplit('. ',1)[0]+'.' if k.get('coupe') else x.get('description',''),l),sig=(k.get('sig') or {}).get(l),prix=insec(x.get('mention',''),l),an=p.get('annee',''),lieu=p['lieu'],cat=CAT.get(p['lieu'],p['lieu']),img=p['image'],z=k.get('zoom') or p.get('zoom'),liens=[(q['texte'],q['url'] if l=='fr' else q.get('url_autres_langues',q['url'])) for q in p['liens'] if existe(q)]+k.get('liens',[]),attente='' if all(existe(q) for q in p['liens']) else x.get('attente',''))
    return {s:o[s] for s in D.ORDRE}
def ch(l):return BASE if l=='fr' else BASE+l+'/'
def url(l,p):return f"{ch(l)}{'projets' if l=='fr' else 'projects'}/{p['s']}/"
def img(p,sizes,alt='',lazy=True,prio=False):
    u,ss=image(p['img']);z=f" style=\"scale:{p['z']}\"" if p['z'] else ''
    return f'<span class="im"'+(f' style="{flou(p["img"])}"' if not lazy else '')+f'><img src="{e(u)}"'+(f' srcset="{e(ss)}" sizes="{sizes}"' if ss else '')+f' width="1280" height="720" alt="{e(alt)}"'+(' loading="lazy"' if lazy else '')+(' fetchpriority="high"' if prio else '')+f' decoding="async"{z}></span>'
def geste(p,t,l):
    if p.get('sig'):return p['sig']
    d=temps(p.get('d'),l);return t['g'][p['g']]+(', '+d if d else '')
def enseigne(p,l,t,sizes,lazy=True,prio=False,surt='',cls=''):
    c,f=COUL[p['lieu']];return f'<a class="t{cls}" href="{url(l,p)}" style="--c:{c};--e:{f}">{img(p,sizes,lazy=lazy,prio=prio)}<span class="ens">{f"<i>{e(surt)}</i>" if surt else ""}<b>{e(p["t"])}</b> <span>{e(geste(p,t,l))}</span></span></a>'
POLICES=re.sub(r'/\*.*?\*/\n?','',open(R+'polices/polices.css',encoding='utf-8').read(),flags=re.S)
CSS=open(ICI+'/style.css',encoding='utf-8').read();JS=open(ICI+'/page.js',encoding='utf-8').read()
ICONE='<svg class="lune" viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.500 10.500z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg><svg class="soleil" viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><circle cx="12" cy="12" r="4.200" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>'
def page(l,titre,desc,ici,corps,og,classe,autre,ld=''):
    t=D.T[l];h=ch(l);n=t['nav']
    alt=''.join(f'<link rel="alternate" hreflang="{q}" href="{SITE}{autre[q]}">\n' for q in LG)
    lg=''.join(f'<a href="{autre[q]}" lang="{q}" hreflang="{q}"{" aria-current=true" if q==l else ""}>{q.upper()}</a>' for q in LG)
    return f'''<!doctype html>
<html lang="{l}" data-palette="jour">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>{e(titre)}</title>
<meta name="description" content="{e(desc)}">
<link rel="canonical" href="{SITE}{ici}">
{alt}<meta property="og:type" content="website">
<meta property="og:title" content="{e(titre)}">
<meta property="og:description" content="{e(desc)}">
<meta property="og:image" content="{e(og if og.startswith('http') else SITE+og)}">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#ffffff">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' fill='%23111'/%3E%3Ctext x='32' y='43' font-family='Arial,sans-serif' font-weight='800' font-size='30' fill='%23fff' text-anchor='middle'%3EHB%3C/text%3E%3C/svg%3E">
<link rel="preload" as="font" type="font/woff2" crossorigin href="/polices/red-hat-display-latin.woff2">
<style>{POLICES}{CSS}</style>
<script>try{{if((new URLSearchParams(location.search).get('palette')||localStorage.getItem('palette'))==='nuit')document.documentElement.dataset.palette='nuit'}}catch(e){{}}</script>
<script type="speculationrules">{{"prerender":[{{"where":{{"href_matches":"{BASE}*"}},"eagerness":"moderate"}}]}}</script>
{ld}</head>
<body class="{classe}">
<a class="evite" href="#projets">{e(t['evite'])}</a>
<header class="tete"><a class="nom" href="{h}">Hadrien Basch</a>
<nav aria-label="{e(t['navl'])}"><a href="{h}#projets">{e(n[0])}</a><a class="pt pa" href="{h}#archives">{e(t['arch'])}</a><a class="pt" href="{h}#moi">{e(n[1])}</a><a class="pt" href="{t['cv']}">{e(n[2])}</a><a class="bt" href="{MAIL}">{e(n[3])}</a></nav>
<a class="q3" href="/{'' if l=='fr' else 'en/'}">{e(t['q3'])}</a>
<div class="outils"><span class="lg" role="group" aria-label="{e(t['langue'])}">{lg}</span><button type="button" class="theme" data-j="{e(t['jn'][0])}" data-n="{e(t['jn'][1])}" aria-label="{e(t['jn'][0])}">{ICONE}</button></div></header>
<main>
{corps}
</main>
<footer class="fin"><h2>{e(insec(t['fin'],l))}</h2><p>{e(t['finp'])}</p>
<p class="bts"><a class="bt" href="{MAIL}">hadrienbasch@gmail.com</a><a class="bt c" href="{t['cv']}">{e(n[2])}</a><a class="bt c" href="{LI}">LinkedIn</a><a class="bt c" href="https://www.artstation.com/hbasch">ArtStation</a></p>
<p class="pied">© 2026 Hadrien Basch</p></footer>
<script>{JS}</script>
</body>
</html>
'''
def ecrit(p,s):
    f=R+p.strip('/')+'/index.html';os.makedirs(os.path.dirname(f),exist_ok=True);open(f,'w',encoding='utf-8').write(s)
for l in LG:
    t=D.T[l];P=projets(l);L=list(P.values());nb=dict(jeux=0,archives=0,unreal=0,films=0,outils=0)
    cats=lambda p:'jeux archives' if p['cat']=='archives' else p['cat']  # un jeu d'archives est aussi un jeu
    for p in L:
        for c in cats(p).split():nb[c]+=1
    murs=''
    for i,(k,s) in enumerate(D.TEMPS):
        o=''
        for j,x in enumerate(s):
            r=j//3;grand=(j%3==0 and r==0) or (j%3==0 and r==2);cl=' gd' if grand else ''
            o+=enseigne(P[x],l,t,'(max-width:760px) 100vw, 66vw' if grand else '(max-width:760px) 100vw, 34vw',lazy=bool(i or j>2),prio=not i and not j,cls=cl)
        murs+=f'<div class="mur m{len(s)}" id="t-{k}"{" hidden" if i else ""}>{o}</div>\n'
    nom=lambda k:t['temps'].get(k) or t['t'+k]
    puces=''.join(f'<button type="button" aria-pressed="{"true" if not i else "false"}" data-t="{k}">{e(nom(k))}</button>' for i,(k,_) in enumerate(D.TEMPS))
    filtres=f'<button type="button" aria-pressed="true" data-c="">{e(t["tout"])} <span>{len(L)}</span></button>'+''.join(f'<button type="button" aria-pressed="false" data-c="{c}" style="--c:{COUL[c][0]};--e:{COUL[c][1]}">{e(t["cat"][c])} <span>{nb[c]}</span></button>' for c in nb)
    grille=''.join(f'<li data-c="{cats(p)}"><a class="v" href="{url(l,p)}" style="--c:{COUL[p["lieu"]][0]};--e:{COUL[p["lieu"]][1]}">{img(p,"(max-width:760px) 50vw, (max-width:1200px) 33vw, 25vw")}<span class="act">{e(geste(p,t,l))}</span><b>{e(p["t"])}</b><span class="m">{e(p["m"]+(", "+p["an"] if p["an"] else ""))}</span></a></li>' for p in L)
    corps=f'''<section class="ouv"><h1>{e(t['h1'])}</h1><p class="avant">{e(t['avant'])}</p>
<div class="temps" role="group" aria-labelledby="q"><h2 id="q">{e(insec(t['q'],l))}</h2><div class="puces">{puces}</div></div></section>
<div id="projets" tabindex="-1" aria-live="polite">
{murs}</div>
<section class="arch" id="archives"><div class="hd"><h2>{e(t['arch'])}</h2><p>{e(insec(t['archp'],l))}</p></div>
<div class="mur a3">{''.join(enseigne(P[x],l,t,'(max-width:760px) 100vw, 34vw',surt=t['archd'][i]) for i,x in enumerate(D.ARCHIVES))}</div>
<p class="bts"><a class="bt c" href="/archives/"{' hreflang="fr"' if l!='fr' else ''}>{e(t['archb'])}</a></p></section>
<section class="tous" id="tous"><div class="hd"><h2>{e(t['tous'])}</h2><div class="puces f">{filtres}</div></div>
<ul class="gr">{grille}</ul></section>
<section class="qu"><a href="/{'' if l=='fr' else 'en/'}"><span class="im"><img src="{image("/img/da/quartier-nuit.webp")[0]}" srcset="{image("/img/da/quartier-nuit.webp")[1]}" sizes="(max-width:760px) 100vw, 60vw" width="1120" height="700" loading="lazy" decoding="async" alt="{e(t['qa'])}"></span><span class="tx"><b>{e(t['qt'])}</b><span>{e(insec(t['qp'],l))}</span><span class="bt">{e(t['qb'])}</span></span></a></section>
<section class="moi" id="moi"><h2>{e(t['moi'])}</h2><div>{''.join(f'<p>{e(insec(x,l))}</p>' for x in t['moip'])}<p class="bts"><a class="bt" href="{t['cv']}">{e(t['nav'][2])}</a></p></div><div class="refs"><h3>{e(t['pour'])}</h3><ul>{''.join(f'<li>{e(insec(x,l))}</li>' for x in t['refs'])}</ul></div></section>'''
    ecrit(ch(l),page(l,t['titre'],t['desc'].format(n=len(L)),ch(l),corps,'/img/partage-nuit.jpg?v=2','ac',{q:ch(q) for q in LG}))
    # une page par projet
    autres={q:projets(q) for q in LG}
    court=[p for p in L if p['g']=='r' and p.get('d',0)<=100];longs=[p for p in L if p['g']=='r' and p.get('d',0)>100];jeux=[p for p in L if p['g']=='j']
    suiv=lambda F,p:next(q for q in (F[(F.index(p)+1)%len(F):]+F if p in F else F[(L.index(p)*3+1)%len(F):]+F) if q['s']!=p['s'])
    for p in L:
        c,f=COUL[p['lieu']];lk=dict((a,b) for a,b in p['liens']);j=next((b for a,b in p['liens'] if a in(1,2,7)),None);gr=img(p,'100vw',alt=p['complet'],lazy=False,prio=True)
        if p['g']=='r':
            src=[f"https://www.youtube-nocookie.com/embed/{y}?autoplay=1&rel=0&hl={l}" for y in p.get('yt',[])] or [f"https://player.vimeo.com/video/{p['vimeo']}?autoplay=1&dnt=1"]
            media=f'<div class="media"><button type="button" class="lire" data-src="{e(src[0])}" data-t="{e(p["complet"])}">{gr}<span class="ens gros"><svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true"><path d="M6 3.500v17l14-8.500z" fill="currentColor"/></svg><b>{e(geste(p,t,l))}</b></span></button></div>'
            if len(src)>1:media+='<div class="puces ep" role="group">'+''.join(f'<button type="button" data-src="{e(x)}">{e(t["jour"])} {i+1}</button>' for i,x in enumerate(src))+'</div>'
        elif p['g'] in 'jo' and j:media=f'<div class="media"><a class="lire" href="{e(j)}">{gr}<span class="ens gros"><b>{e(t["g"][p["g"]])}</b> <span>{e(t["jouerici"])}</span></span></a></div>'
        else:media=f'<div class="media">{gr}</div>'
        txt={0:t['page'],3:t['yt'],4:t['yt'],5:t['vimeo'],6:t['art'],8:None}
        import langues as Q
        bt=''
        if p.get('page'):bt+=f'<a class="bt" href="{p["page"] if l=="fr" else "/en"+p["page"]}">{e(t["page"])}</a>'
        for a,b in p['liens']:
            if a==0 or (p['g'] in 'jo' and b==j):continue
            bt+=f'<a class="bt{" c" if bt else ""}" href="{e(b)}">{e(Q.U[l]["liens"][a])}</a>'
        if p.get('presse'):bt+=f'<a class="bt c" href="{p["presse"]}">{e(t["presse"])}</a>'
        if p.get('affiche'):bt+=f'<a class="bt c" href="/img/{p["affiche"]}">{e(t["affiche"])}</a>'
        fiche=''.join(f'<div><dt>{e(a)}</dt><dd>{e(b)}</dd></div>' for a,b in((t['annee'],p['an']),(t['duree'],temps(p.get('d'),l) if p['g']=='r' else ''),(t['prix'],p['prix'])) if b)
        plus=''.join(f'<img src="{image("/img/"+x)[0]}" srcset="{image("/img/"+x)[1]}" sizes="(max-width:760px) 100vw, {"100vw" if len(p["plus"])==1 else "50vw"}" width="{taille("img/"+x)[0]}" height="{taille("img/"+x)[1]}" alt="" loading="lazy" decoding="async">' for x in p.get('plus',[]))
        enc=[(t['e1'],suiv(court,p)),(t['e2'],suiv(longs,p)),(t['e3'],suiv(jeux,p))]
        corps=f'''<article class="pr" id="projets" style="--c:{c};--e:{f}">{media}
<div class="tx"><div><h1>{e(p['complet'])}</h1><p class="m">{e(p['m'])}</p></div><div class="de"><p class="lede">{e(p['desc'])}</p>{f'<p class="att">{e(p["attente"])}</p>' if p['attente'] else ''}{f'<p class="bts">{bt}</p>' if bt else ''}<dl>{fiche}</dl></div></div>
{f'<div class="plus p{len(p["plus"])}">{plus}</div>' if plus else ''}</article>
<section class="enc"><h2>{e(insec(t['encore'],l))}</h2><div class="mur m3e">{''.join(enseigne(q,l,t,'(max-width:760px) 100vw, 34vw',surt=n) for n,q in enc)}</div><p class="bts"><a class="bt c" href="{ch(l)}#tous">{e(t['retour'])}</a></p></section>'''
        og=p['img'].split('?')[0];ecrit(url(l,p),page(l,f"{p['complet']}, Hadrien Basch",p['desc'][:300],url(l,p),corps,og,'pj',{q:url(q,autres[q][p['s']]) for q in LG}))
    print(l,len(L),'projets',nb)
for f in glob.glob(R+ch('fr')[1:]+'i/*.webp'):
    if f not in FAITES:os.remove(f)
