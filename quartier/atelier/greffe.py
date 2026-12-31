"""Remplace des morceaux de la maquette sans tout recalculer.
   python blender.py cuire sabotage_gros,sabotage_fin,sol_gros ; python plan.py ; mkdir /tmp/greffe ; python emballe.py /tmp/greffe ; python greffe.py /tmp/greffe <dossier quartier> sabotage,sol
   (cuit/ ne doit contenir que les morceaux à poser). Seuls les morceaux présents dans /tmp/greffe sont remplacés, et leurs vieux octets sont enlevés.
   Une zone citée voit aussi ses enseignes et images remplacées."""
import json,gzip,sys,shutil,glob,zopfli.gzip
A,Q=sys.argv[1:3];ZZ=sys.argv[3].split(',');J=json.load(open(Q+'/maquette.json'));N=json.load(open(A+'/maquette.json'))
CH=('pos','idx','uv','cj','cn');cle=lambda o:(o['zone'],bool(o.get('d')))
def champs(o):
    """(dictionnaire, clé) de chaque adresse, feuillage compris"""
    return [(o,c) for c in CH if c in o]+[(o['f'],c) for c in ('c','u','a','cj','cn') if c in o.get('f',{})]
nv=[o for o in N['objets'] if o['zone'] in ZZ];rempl={cle(o) for o in nv};garde=[o for o in J['objets'] if cle(o) not in rempl];jete=[o for o in J['objets'] if cle(o) in rempl]
for f,d in(('maquette',False),('details',True)):
    n=f'{f}.bin.gz';B=gzip.decompress(open(f'{Q}/{n}','rb').read())
    try:b=gzip.decompress(open(f'{A}/{n}','rb').read())
    except FileNotFoundError:b=b''
    ici=lambda l:[r for o in l if bool(o.get('d'))==d for r in champs(o)]
    G,V=ici(garde),ici(nv);bornes=sorted({r[0][r[1]] for r in G+ici(jete)})+[len(B)];fin=dict(zip(bornes,bornes[1:]));bn=sorted({r[0][r[1]] for r in V})+[len(b)];finn=dict(zip(bn,bn[1:]));S=bytearray()
    for src,fi,l in((B,fin,G),(b,finn,V)):
        for o,c in l:
            while len(S)%4:S.append(0)
            a=o[c];o[c]=len(S);S+=src[a:fi[a]]
    open(f'{Q}/{n}','wb').write(zopfli.gzip.compress(bytes(S),numiterations=8));print(n,len(B),'→',len(S))
# même ordre qu'avant
rang=[cle(o) for o in J['objets']];J['objets']=sorted(garde+nv,key=lambda o:rang.index(cle(o)) if cle(o) in rang else 99)
J['plans']=[p for p in J['plans'] if p['zone'] not in ZZ]+[p for p in N['plans'] if p['zone'] in ZZ];J['plan']=N['plan']
json.dump(J,open(Q+'/maquette.json','w'),separators=(',',':'))
for z in ZZ:
    for f in glob.glob(f'{A}/tex/**/{z}_*.webp',recursive=True):shutil.copy(f,Q+f[len(A):]);print(f)
