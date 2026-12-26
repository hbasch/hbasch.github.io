"""Ajoute un bâtiment à la maquette sans tout recalculer.
   python blender.py cuire archives_gros,archives_fin ; python plan.py ; python emballe.py /tmp/greffe ; python greffe.py /tmp/greffe <dossier quartier> archives
   (cuit/ ne doit contenir que ce bâtiment). Relancer remplace la version précédente : les vieux octets restent, un emballage complet les enlève."""
import json,gzip,sys,shutil,glob,os,zopfli.gzip
A,Q,Z=sys.argv[1:4];J=json.load(open(Q+'/maquette.json'));N=json.load(open(A+'/maquette.json'))
J['objets']=[o for o in J['objets'] if o['zone']!=Z];J['plans']=[p for p in J['plans'] if p['zone']!=Z]
for f,d in(('maquette',0),('details',1)):
    n=f'{f}.bin.gz';B=bytearray(gzip.decompress(open(f'{Q}/{n}','rb').read()));b=gzip.decompress(open(f'{A}/{n}','rb').read())
    while len(B)%4:B.append(0)
    k=len(B);B+=b;open(f'{Q}/{n}','wb').write(zopfli.gzip.compress(bytes(B),numiterations=8))
    for o in N['objets']:
        if o['zone']==Z and bool(o.get('d'))==bool(d):
            for c in('pos','idx','uv','cj','cn'):
                if c in o:o[c]+=k
            assert 'f' not in o;J['objets'].append(o);print(o)
J['plans']+=[p for p in N['plans'] if p['zone']==Z];J['plan']=N['plan']
json.dump(J,open(Q+'/maquette.json','w'),separators=(',',':'))
for f in glob.glob(f'{A}/tex/**/{Z}_*.webp',recursive=True):shutil.copy(f,Q+f[len(A):])
