"""Images fixes de l'accueil (quartier/affiche/), affichées avant que la 3D soit prête.
À relancer quand la maquette, la vue d'ensemble (vise() dans scene.js) ou les enseignes changent.
Lancer un serveur sur le dépôt puis : python3 quartier/atelier/affiche.py http://localhost:8123/"""
import sys,os,io,base64
from playwright.sync_api import sync_playwright
from PIL import Image
U=sys.argv[1];S=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))+'/affiche/'
# k : hauteur couverte par rapport à l'écran ; d, a, e, x, y, z : la caméra de vise()
LARGE=(2200,1040,dict(k=1.3,d=114,a=.5,e=.62,x=0,y=1.2,z=1.2)); TEL=(900,1430,dict(k=1.1,d=152,a=.42,e=.66,x=-7.5,y=1.2,z=-.5))
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    for l in('fr','en','de','tr','pl','yi'):
        c=b.new_context(viewport=dict(width=900,height=560));g=c.new_page()
        g.route(lambda u:not u.startswith(U),lambda r:r.abort())
        g.goto(U+('' if l=='fr' else l+'/')+'?neige=1');g.wait_for_function("window.quartier&&!document.getElementById('affiche')",timeout=240000);g.wait_for_timeout(6000)
        def prend(nom):
            for pre,(w,h,q) in(('',LARGE),('tel-',TEL)):
                d=g.evaluate('([w,h,q])=>quartier.affiche(w,h,q)',[w*2,h*2,q])
                i=Image.open(io.BytesIO(base64.b64decode(d.split(',')[1]))).convert('RGB').resize((w,h),Image.LANCZOS);f=S+pre+nom+'.webp';i.save(f,quality=68,method=6);print(f,os.path.getsize(f))
        prend('nuit-'+l)
        if l=='fr':
            g.evaluate("document.getElementById('heure').click()");g.wait_for_timeout(15000);prend('jour')
        c.close()
