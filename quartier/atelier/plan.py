"""Carte des obstacles (pas de .2 m) et des ombres du soleil, pour le personnage et les passants. Écrit plan.json."""
import bpy,json,base64,numpy as np
from mathutils import Vector
from mathutils.bvhtree import BVHTree
J=json.load(open('modele.json'));B=open('modele.bin','rb').read();P=.2;X0,Z0,NX,NZ=-20.4,-14.4,204,144
V=[];F=[];n=0;occ=np.zeros((NZ,NX),bool)
for p in J['pieces']:
    if p['zone']=='table': continue
    v=np.frombuffer(B,'<f4',p['nv']*3,p['v']).reshape(-1,3);i=np.frombuffer(B,'<u4',p['ni'],p['v']+p['nv']*12).reshape(-1,3)
    V.append(v);F.append(i+n);n+=len(v)
    if p['nature']!='feuille':
        t=v[i];t=t[(t[:,:,1].max(1)>.34)&(t[:,:,1].min(1)<1.25)]
        for q in t:   # échantillonne le triangle, seulement entre .34 et 1.25 m
            m=max(np.ptp(q[:,0]),np.ptp(q[:,1]),np.ptp(q[:,2]));k=min(120,int(m/.09)+2);a,b=np.meshgrid(np.linspace(0,1,k),np.linspace(0,1,k));o=a+b<=1.0001;a,b=a[o],b[o]
            s=q[0]+(q[1]-q[0])*a[:,None]+(q[2]-q[0])*b[:,None];s=s[(s[:,1]>.34)&(s[:,1]<1.25)]
            x=((s[:,0]-X0)/P).astype(int);z=((s[:,2]-Z0)/P).astype(int);g=(x>=0)&(x<NX)&(z>=0)&(z<NZ);occ[z[g],x[g]]=True
# remplit l'intérieur : tout ce qui n'est pas relié à la rue est interdit, et on garde un pas de marge
gros=occ.copy();gros[1:]|=occ[:-1];gros[:-1]|=occ[1:];gros[:,1:]|=occ[:,:-1];gros[:,:-1]|=occ[:,1:]
xs=X0+(np.arange(NX)+.5)*P;zs=Z0+(np.arange(NZ)+.5)*P
gros[:,(np.abs(xs)>20)]=True;gros[np.abs(zs)>14]=True
vu=np.zeros_like(gros);pile=[(int((-1.6-Z0)/P),int((0-X0)/P))];assert not gros[pile[0]]
while pile:
    z,x=pile.pop()
    if vu[z,x] or gros[z,x]: continue
    vu[z,x]=True;pile+=[(z+1,x),(z-1,x),(z,x+1),(z,x-1)]
T=BVHTree.FromPolygons(np.concatenate(V).tolist(),np.concatenate(F).tolist());d=Vector((-19,27,17)).normalized()
omb=np.zeros((NZ//2,NX//2))
for j in range(NZ//2):
    for i in range(NX//2): omb[j,i]=np.mean([T.ray_cast(Vector((X0+(i+.5)*.4+a,h,Z0+(j+.5)*.4+b)),d)[0] is None for a,b,h in((-.1,-.1,.5),(.1,.1,.9),(.1,-.1,.7))])
e=np.pad(omb,1,'edge');omb=sum(e[1+a:1+a+NZ//2,1+b:1+b+NX//2]*w for a,b,w in((0,0,.4),(1,0,.15),(-1,0,.15),(0,1,.15),(0,-1,.15)))
json.dump(dict(pas=P,x0=X0,z0=Z0,nx=NX,nz=NZ,libre=base64.b64encode(np.packbits(vu.ravel(),bitorder='little')).decode(),soleil=base64.b64encode((omb*255).astype('u1').tobytes()).decode()),open('plan.json','w'))
from PIL import Image
im=np.zeros((NZ,NX,3),'u1');im[vu]=[200,200,200];im[occ]=[200,40,40];o=np.kron(omb,np.ones((2,2)));im[vu]=(im[vu]*(.35+.65*o[vu][:,None])).astype('u1')
for k,(x,z) in dict(sabotage=[-15.4,9.3],films=[.7,-4.3],jeux=[14.2,-4.3],unreal=[-9.8,-4.2],rien=[14.8,12],outils=[-2.6,10.1],maison=[3,7],moi=[.6,7.3]).items():
    a,b=int((z-Z0)/P),int((x-X0)/P);print(k,vu[a,b]);im[a-1:a+2,b-1:b+2]=[0,255,0]
for x,z,l in((-7.6,-4.55,16),(17,-3.85,-22),(-18.8,12.4,9),(-5.4,12.6,12),(19.4,12.7,-9)):
    a=int((z-Z0)/P)
    for x_ in np.arange(min(x,x+l),max(x,x+l),P):
        b=int((x_-X0)/P);im[a,b]=[0,90,255] if vu[a,b] else [255,0,255]
Image.fromarray(im).resize((NX*6,NZ*6),0).save('/tmp/plan.png')
