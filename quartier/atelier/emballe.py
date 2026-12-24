"""Assemble la maquette calculée en fichiers légers pour le site.
   python emballe.py <dossier quartier>        → maquette.json, maquette.bin.gz (bâtiments), details.bin.gz (tout le reste), tex/
   python emballe.py <dossier quartier> int    → interieurs.json, interieurs.bin.gz, tex/int_*
   Format : chaque suite de nombres est rangée en différences, octets faibles puis forts ; les couleurs en clarté + deux teintes ;
   chaque feuille d'arbre tient en un centre, un axe, un angle et une couleur (le site refait les 4 coins)."""
import numpy as np,json,glob,os,sys,ctypes,zopfli.zlib,zopfli.gzip
from PIL import Image
ICI=os.path.dirname(os.path.abspath(__file__))
F={'jour':[.35,.6,.72],'nuit':[.03,.05,.1]}
INT=len(sys.argv)>2 and sys.argv[2]=='int';VITE='vite' in sys.argv
CUIT='cuit_int' if INT else 'cuit';H=('jour',) if INT else ('jour','nuit')
S=sys.argv[1];os.makedirs(S+'/tex',exist_ok=True);PAS=.0012;O=[];FI={'base':bytearray(),'details':bytearray()}
def met(B,a):
    while len(B)%4: B.append(0)
    o=len(B);B.extend(np.asarray(a,'u1').tobytes());return o
zz=lambda d:(d<<1)^(d>>63)
def d16(B,a):
    d=np.diff(a.astype('i8'),axis=0,prepend=0);d=((d+32768)%65536-32768).T.ravel();q=zz(d).astype('i8')&0xFFFF;return met(B,np.concatenate([q&255,q>>8]))
def dix(B,i):
    h=np.maximum.accumulate(np.concatenate([[-1],i[:-1]]))+1;q=h-i;return met(B,np.concatenate([q&255,(q>>8)&255,q>>16]))
def dcoul(B,c):
    """couleurs 7 bits → clarté et deux teintes (à demi-précision), en différences"""
    r,g,b=(c.astype('i8')>>1).T;co=r-b;t=b+(co>>1);cg=g-t;y=t+(cg>>1);co=np.clip(np.round(co/2),-63,63).astype('i8');cg=np.clip(np.round(cg/2),-63,63).astype('i8')
    return met(B,np.concatenate([zz(np.diff(x,prepend=0))&255 for x in(y,co,cg)]))
srgb=lambda c:np.clip(c,0,1)**(1/2.2)*255   # pow(2.2) dans le site, donc même courbe ici
_l=ctypes.CDLL(ICI+'/fusion.so')
def fusion(cle,N,C,tol=26,angle=40):
    o=np.argsort(cle,kind='stable');n=len(o);k=C.shape[1];g=np.empty(n,'i4');G=np.empty((n,k),'f4');w=np.empty((n,2),'f4');f=lambda a,t:np.ascontiguousarray(a,t).ctypes.data_as(ctypes.c_void_p)
    a,b,c=np.ascontiguousarray(cle[o],'i4'),np.ascontiguousarray(N[o],'f4'),np.ascontiguousarray(C[o],'f4')
    _l.fond.argtypes=[ctypes.c_int]+[ctypes.c_void_p]*3+[ctypes.c_int,ctypes.c_float,ctypes.c_float]+[ctypes.c_void_p]*3
    m=_l.fond(n,a.ctypes.data,b.ctypes.data,c.ctypes.data,k,float(np.cos(np.radians(angle))),float(tol),g.ctypes.data,G.ctypes.data,w.ctypes.data)
    r=np.empty(n,'i8');r[o]=g;return r,G[:m],o[w[:m,1].astype('i8')]
def range_(inv,pr):
    # sommets rangés dans l'ordre où les triangles s'en servent : voisins proches, donc fichier plus petit
    u_,prem=np.unique(inv,return_index=True);ordre=u_[np.argsort(prem)];rang=np.zeros(len(pr),'i8');rang[ordre]=np.arange(len(ordre));return rang[inv],pr[ordre],ordre
def morton(p,b=9):
    p=np.clip(((p-p.min(0))/(p.max(0)-p.min(0)+1e-9)*(2**b-1)),0,2**b-1).astype('i8');k=np.zeros(len(p),'i8')
    for i in range(b):
        for a in range(3): k|=((p[:,a]>>i)&1)<<(3*i+a)
    return k
def feuilles(v,li,C):
    """repère les losanges isolés (deux triangles consécutifs qui ne touchent rien d'autre)"""
    from scipy.sparse import coo_matrix
    from scipy.sparse.csgraph import connected_components as cc
    _,id_=np.unique(np.round(v/PAS).astype('i8'),axis=0,return_inverse=True);T=id_.reshape(-1)[li].reshape(-1,3);n=T.max()+1
    g=coo_matrix((np.ones(len(T)*2),(np.r_[T[:,0],T[:,1]],np.r_[T[:,1],T[:,2]])),shape=(n,n));k,lab=cc(g,directed=False);lt=lab[T[:,0]];deux=np.bincount(lt,minlength=k)[lt]==2
    a=np.where(deux)[0][::2]
    if len(a)<500: return None,np.ones(len(T),bool)
    P=v[li].reshape(-1,3,3);X,Y=P[a],P[a+1];c0,c1,c2,c3=X[:,0],X[:,1],X[:,2],Y[:,2]   # losange : c0,c1,c2,c3
    bon=(np.linalg.norm(Y[:,0]-c0,axis=1)<1e-5)&(np.linalg.norm(Y[:,1]-c2,axis=1)<1e-5)&(np.linalg.norm(c0+c2-c1-c3,axis=1)<4e-4)&(np.abs(((c2-c0)*(c3-c1)).sum(1))<1e-4);a=a[bon]
    reste=np.ones(len(T),bool);reste[a]=reste[a+1]=False
    c0,c1,c2,c3=c0[bon],c1[bon],c2[bon],c3[bon];CC=C.reshape(len(T),3,-1)[np.stack([a,a+1],1)].mean((1,2))
    return dict(c=(c0+c2)/2,u=(c2-c0)/2,w=(c3-c1)/2,C=CC),reste
QC,QU=.0048,.0042
def repere_(u):
    """deux axes perpendiculaires à u, calculés pareil dans le site"""
    n=u/np.linalg.norm(u,axis=1,keepdims=True);h=np.where(np.abs(n[:,1:2])<.9,[[0,1,0]],[[1,0,0]]).astype(float);a=np.cross(n,h);a/=np.linalg.norm(a,axis=1,keepdims=True);return a,np.cross(n,a)
for f in sorted(glob.glob(CUIT+'/*.npz')):
    n=os.path.basename(f)[:-4];z,t=n.split('_');d=np.load(f);pas=PAS*(1.3 if z=='fond' else 1);v=d['v'][:,[0,2,1]]*[1,1,-1];li=d['li'].reshape(-1)
    o=dict(nom=z,zone=z,pas=pas);P=v[li].reshape(-1,3,3);N=np.cross(P[:,1]-P[:,0],P[:,2]-P[:,0]);l=np.linalg.norm(N,axis=1,keepdims=True);N/=np.maximum(l,1e-12);B=FI['base' if t=='gros' or INT else 'details']
    if t=='gros':
        p=np.round(P.reshape(-1,3)/pas);u=np.round(np.clip(d['uv'],0,1)*65535).astype('<u2');_,pr,inv=np.unique(np.concatenate([p.astype('i4'),u.astype('i4')],1),axis=0,return_index=True,return_inverse=True);inv=inv.reshape(-1)
    else:
        C=np.concatenate([srgb(d[h]) for h in H],1)
        fe,reste=feuilles(v,li,C) if not INT else (None,np.ones(len(P),bool))
        P=P[reste];N=N[reste];C=C.reshape(-1,3,C.shape[1])[reste].reshape(-1,C.shape[1]);p=np.round(P.reshape(-1,3)/pas);_,cle=np.unique(p.astype('i4'),axis=0,return_inverse=True)
        inv,G,pr=fusion(cle.reshape(-1),np.repeat(N,3,0),C)
    assert abs(p).max()<32767,z
    tri=inv.reshape(-1,3);ok=(tri[:,0]!=tri[:,1])&(tri[:,1]!=tri[:,2])&(tri[:,0]!=tri[:,2]);inv,pr,ordre=range_(tri[ok].reshape(-1),pr)
    nv=len(pr);o.update(nv=nv,ni=len(inv),pos=d16(B,p[pr]),idx=dix(B,inv))
    if t=='gros':
        o['uv']=d16(B,u[pr])
        for h in H:
            im=Image.open(f'{CUIT}/{n}_{h}.png').convert('RGB')
            if z=='fond':
                a=np.asarray(im).astype(float)/255;bord=np.concatenate([a[:12].reshape(-1,3),a[-12:].reshape(-1,3),a[:,:12].reshape(-1,3),a[:,-12:].reshape(-1,3)]).mean(0);F[h]=[round(float(x/12.92 if x<=.04045 else ((x+.055)/1.055)**2.4),5) for x in bord]
            im.save(f'{S}/tex/{"int_" if INT else ""}{z}_{h}.webp',quality=84,method=6)
            if not INT:   # version miniature, pour la toute première image
                os.makedirs(S+'/tex/p',exist_ok=True);k=6 if im.width>2000 else 5;im.resize((im.width//k,im.height//k),Image.LANCZOS).save(f'{S}/tex/p/{z}_{h}.webp',quality=62,method=6)
    else:
        G=np.clip(np.round(G[ordre]),0,255)
        for i,h in enumerate(H): o['c'+h[0]]=dcoul(B,G[:,i*3:i*3+3])
        if fe:
            q=np.argsort(morton(fe['c']));c,u,w,CC=fe['c'][q],fe['u'][q],fe['w'][q],np.clip(np.round(fe['C'][q]),0,255);a,b=repere_(np.round(u/QU)*QU);an=np.round(np.arctan2((w*b).sum(1),(w*a).sum(1))/np.pi*32).astype("i8")%32
            # un losange retourné de 180° est le même : 32 pas sur un demi-tour
            o['f']=dict(n=len(q),qc=QC,qu=QU,k=round(float(np.median(np.linalg.norm(w,axis=1)/np.linalg.norm(u,axis=1))),4),c=d16(B,np.round(c/QC)),u=met(B,(np.round(u/QU).astype('i8')&255).T.ravel()),a=met(B,an),**{'c'+h[0]:dcoul(B,CC[:,i*3:i*3+3]) for i,h in enumerate(H)})
    # encombrement, pour poser les étiquettes sans attendre les détails
    if not INT: o['b']=[round(float(x),2) for x in np.r_[P.reshape(-1,3).min(0),P.reshape(-1,3).max(0)]]
    if not INT and t!='gros': o['d']=1
    O.append(o);print(f"{n:16} coins {len(li):7} → sommets {nv:6}, triangles {len(inv)//3:6}"+(f", feuilles {o['f']['n']}" if 'f' in o else ''))
NOM='interieurs' if INT else 'maquette'
json.dump(dict(objets=O,plans=json.load(open('int.json'))['plans']) if INT else dict(objets=O,plans=json.load(open('modele.json'))['plans'],fond=F,plan=json.load(open('plan.json'))),open(f'{S}/{NOM}.json','w'),separators=(',',':'))
import gzip
for k,B in FI.items():
    if B:
        x=f"{S}/{NOM if k=='base' else 'details'}.bin.gz";open(x,'wb').write(gzip.compress(bytes(B),9,mtime=0) if VITE else zopfli.gzip.compress(bytes(B),numiterations=8));print(k,len(B)//1024,'Ko →',os.path.getsize(x)//1024,'Ko')
