"""Assemble la maquette calculée en fichiers légers pour le site."""
import numpy as np,json,glob,os,sys
from PIL import Image,ImageFilter
F={'jour':[.35,.6,.72],'nuit':[.03,.05,.1]}
S=sys.argv[1];os.makedirs(S+'/tex',exist_ok=True);PAS=.0012;B=bytearray();O=[]
def met(a):
    while len(B)%4: B.append(0)
    o=len(B);B.extend(a.tobytes());return o
srgb=lambda c:np.where(c<=.0031308,c*12.92,1.055*np.clip(c,0,None)**(1/2.4)-.055)
for f in sorted(glob.glob('cuit/*.npz')):
    n=os.path.basename(f)[:-4];z,t=n.split('_');d=np.load(f);p=np.round(d['v'][d['li']][:,[0,2,1]]*[1,1,-1]/PAS).astype('<i2')
    o=dict(nom=z,zone=z,pas=PAS)
    if t=='gros':
        u=np.round(np.clip(d['uv'],0,1)*65535).astype('<u2');cle=np.concatenate([p.astype('i4'),u.astype('i4')],1)
    else:
        # couleurs par sommet : pow(2.2) dans le site, donc même courbe ici
        cj,cn=[np.round(np.clip(d[h],0,1)**(1/2.2)*255).astype('u1')&0xFE for h in('jour','nuit')];cle=np.concatenate([p.astype('i4'),cj>>1,cn>>1],1)
    _,pr,inv=np.unique(cle,axis=0,return_index=True,return_inverse=True);inv=inv.reshape(-1);tri=inv.reshape(-1,3);ok=(tri[:,0]!=tri[:,1])&(tri[:,1]!=tri[:,2])&(tri[:,0]!=tri[:,2]);inv=tri[ok].reshape(-1)
    nv=len(pr);o.update(nv=nv,ni=len(inv),pos=met(p[pr]),idx=met(inv.astype('<u4' if nv>65535 else '<u2')))
    if t=='gros':
        o['uv']=met(u[pr])
        for h in('jour','nuit'):
            im=Image.open(f'cuit/{n}_{h}.png').convert('RGB')
            if z=='fond':
                a=np.asarray(im).astype(float)/255;bord=np.concatenate([a[:12].reshape(-1,3),a[-12:].reshape(-1,3),a[:,:12].reshape(-1,3),a[:,-12:].reshape(-1,3)]).mean(0);F[h]=[round(float(x/12.92 if x<=.04045 else ((x+.055)/1.055)**2.4),5) for x in bord]
            im.save(f'{S}/tex/{z}_{h}.webp',quality=84,method=6)
    else:
        v4=lambda c:np.concatenate([c[pr],np.full((nv,1),255,'u1')],1).astype('u1');o['cj']=met(v4(cj));o['cn']=met(v4(cn))
    O.append(o)
json.dump(dict(objets=O,plans=json.load(open('modele.json'))['plans'],fond=F),open(S+'/maquette.json','w'),separators=(',',':'));import gzip;open(S+'/maquette.bin.gz','wb').write(gzip.compress(bytes(B),9,mtime=0))
print(len(B)//1024,'Ko bin',os.path.getsize(S+'/maquette.bin.gz')//1024,'Ko gz',sum(o['ni']//3 for o in O),'triangles',sum(os.path.getsize(x) for x in glob.glob(S+'/tex/*_jour.webp'))//1024,'Ko jour',sum(os.path.getsize(x) for x in glob.glob(S+'/tex/*_nuit.webp'))//1024,'Ko nuit')
