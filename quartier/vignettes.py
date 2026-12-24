"""Refait les images des projets en deux tailles légères : img/g/ (panneaux) et img/v/ (listes et affiches de la maquette).
À relancer quand une image change dans projets.json : python3 quartier/vignettes.py"""
import json,os
from PIL import Image,ImageOps
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))+'/'
for s in json.load(open(R+'quartier/projets.json')):
    u=s['image'].split('?')[0]
    if not u.startswith('/'): continue
    n=os.path.splitext(u.strip('/').replace('/','-').replace('img-','',1))[0];im=ImageOps.exif_transpose(Image.open(R+u[1:])).convert('RGB');z=s.get('zoom',1)
    w,h=im.size;os.makedirs(R+'img/g',exist_ok=True);os.makedirs(R+'img/v',exist_ok=True)
    # vignette : image entière (les affiches de la maquette n'ont pas toutes la même forme)
    k=min(1,300/min(w,h));im.resize((round(w*k),round(h*k)),Image.LANCZOS).save(R+f'img/v/{n}.webp',quality=74,method=6)
    # panneau : affichée en 16/9, on ne garde que ce qui se voit
    if w/h>16/9: a=round(h*16/9);i=im.crop(((w-a)//2,0,(w-a)//2+a,h))
    else: a=round(w*9/16);i=im.crop((0,(h-a)//2,w,(h-a)//2+a))
    l=round(1120*z)
    if i.width>l: i=i.resize((l,round(l*9/16)),Image.LANCZOS)
    i.save(R+f'img/g/{n}.webp',quality=80,method=6)
    print(f"{n:28} {os.path.getsize(R+u[1:])//1024:4} Ko → {os.path.getsize(R+f'img/g/{n}.webp')//1024:4} + {os.path.getsize(R+f'img/v/{n}.webp')//1024:3} Ko")
