# Après extrait_map.py : ajoute à l'en-tête de map.bin les bonus et la densité des textures (bonus.json).
# python3 ajoute_bonus.py ../map.bin
import json,struct,sys
f=sys.argv[1];b=open(f,'rb').read();n=struct.unpack('<I',b[:4])[0];h=json.loads(b[4:4+n]);h.update(json.load(open('bonus.json')))
j=json.dumps(h,separators=(',',':')).encode();j+=b' '*(-len(j)%4);open(f,'wb').write(struct.pack('<I',len(j))+j+b[4+n:])
