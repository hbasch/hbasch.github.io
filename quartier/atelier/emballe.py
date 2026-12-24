"""Assemble la maquette calculée en fichiers légers pour le site."""
import numpy as np,json,glob,os,sys
from PIL import Image,ImageFilter
F={'jour':[.35,.6,.72],'nuit':[.03,.05,.1]}
INT=len(sys.argv)>2 and sys.argv[2]=='int'  # python emballe.py .. int : cinéma et café
CUIT='cuit_int' if INT else 'cuit';H=('jour',) if INT else ('jour','nuit')
S=sys.argv[1];os.makedirs(S+'/tex',exist_ok=True);PAS=.0012;B=bytearray();O=[]
def met(a):
    while len(B)%4: B.append(0)
    o=len(B);B.extend(a.tobytes());return o
# différences d'un sommet au suivant, octets faibles puis forts : gzip les tasse bien mieux
def d16(a):
    d=np.diff(a.astype('i8'),axis=0,prepend=0);d=((d+32768)%65536-32768).T.ravel();q=((d<<1)^(d>>63)).astype('i8')&0xFFFF;return met(np.concatenate([q&255,q>>8]).astype('u1'))
def d8(a):
    d=np.diff(a.astype('i8')>>1,axis=0,prepend=0);d=((d+64)%128-64).T.ravel();return met((((d<<1)^(d>>63))&255).astype('u1'))
def dix(i):
    h=np.maximum.accumulate(np.concatenate([[-1],i[:-1]]))+1;q=h-i;return met(np.concatenate([q&255,(q>>8)&255,q>>16]).astype('u1'))
srgb=lambda c:np.where(c<=.0031308,c*12.92,1.055*np.clip(c,0,None)**(1/2.4)-.055)
for f in sorted(glob.glob(CUIT+'/*.npz')):
    n=os.path.basename(f)[:-4];z,t=n.split('_');d=np.load(f);pas=PAS*(1.3 if z=='fond' else 1);p=np.round(d['v'][d['li']][:,[0,2,1]]*[1,1,-1]/pas);assert abs(p).max()<32767,z;p=p.astype('<i2')
    o=dict(nom=z,zone=z,pas=pas)
    if t=='gros':
        u=np.round(np.clip(d['uv'],0,1)*65535).astype('<u2');cle=np.concatenate([p.astype('i4'),u.astype('i4')],1)
    else:
        # couleurs par sommet : pow(2.2) dans le site, donc même courbe ici
        cj,cn=[np.round(np.clip(d[h if h in H else 'jour'],0,1)**(1/2.2)*255).astype('u1')&0xFE for h in('jour','nuit')];cle=np.concatenate([p.astype('i4'),cj>>1,cn>>1],1)
    _,pr,inv=np.unique(cle,axis=0,return_index=True,return_inverse=True);inv=inv.reshape(-1);tri=inv.reshape(-1,3);ok=(tri[:,0]!=tri[:,1])&(tri[:,1]!=tri[:,2])&(tri[:,0]!=tri[:,2]);inv=tri[ok].reshape(-1)
    # sommets rangés dans l'ordre où les triangles s'en servent : voisins proches, donc fichier plus petit
    u_,prem=np.unique(inv,return_index=True);ordre=u_[np.argsort(prem)];rang=np.zeros(len(pr),'i8');rang[ordre]=np.arange(len(ordre));pr=pr[ordre];inv=rang[inv]
    nv=len(pr);o.update(nv=nv,ni=len(inv),pos=d16(p[pr]),idx=dix(inv))
    if t=='gros':
        o['uv']=d16(u[pr])
        for h in H:
            im=Image.open(f'{CUIT}/{n}_{h}.png').convert('RGB')
            if z=='fond':
                a=np.asarray(im).astype(float)/255;bord=np.concatenate([a[:12].reshape(-1,3),a[-12:].reshape(-1,3),a[:,:12].reshape(-1,3),a[:,-12:].reshape(-1,3)]).mean(0);F[h]=[round(float(x/12.92 if x<=.04045 else ((x+.055)/1.055)**2.4),5) for x in bord]
            im.save(f'{S}/tex/{"int_" if INT else ""}{z}_{h}.webp',quality=84,method=6)
    else:
        o['cj']=d8(cj[pr])
        if not INT: o['cn']=d8(cn[pr])
    O.append(o)
NOM='interieurs' if INT else 'maquette'
json.dump(dict(objets=O,plans=json.load(open('int.json'))['plans']) if INT else dict(objets=O,plans=json.load(open('modele.json'))['plans'],fond=F,plan=json.load(open('plan.json'))),open(f'{S}/{NOM}.json','w'),separators=(',',':'));import gzip;open(f'{S}/{NOM}.bin.gz','wb').write(gzip.compress(bytes(B),9,mtime=0))
print(len(B)//1024,'Ko bin',os.path.getsize(f'{S}/{NOM}.bin.gz')//1024,'Ko gz',sum(o['ni']//3 for o in O),'triangles',sum(os.path.getsize(x) for x in glob.glob(S+'/tex/*_jour.webp'))//1024,'Ko jour',sum(os.path.getsize(x) for x in glob.glob(S+'/tex/*_nuit.webp'))//1024,'Ko nuit')
