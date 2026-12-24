# GPL-3.0 - voir LICENSE
# Extrait la map de FFX Runner (Officine Pixel, GPL-3.0) vers map.bin, dans le repère du jeu : x, y vers le haut, z = -y d'origine, 1 unité = 1 pied d'origine.
import bpy, json, struct, sys
from mathutils import Matrix, Vector
SRC, PORT, OUT = sys.argv[-3:]
bpy.ops.wm.open_mainfile(filepath=SRC, load_ui=False)
O = json.load(open(PORT+'/assets/original.json')); R = json.load(open(PORT+'/tools/route.json'))
def image(m):
    if m and m.node_tree:
        for n in m.node_tree.nodes:
            if n.type == 'TEX_IMAGE' and n.image: return n.image.filepath.replace('\\', '/').split('/')[-1].rsplit('.', 1)[0]
    return ''
P, U, N, objs, cat = [], [], [], [], {}
def ajoute(nom, tris):
    par = {}
    for im, v in tris: par.setdefault(im, []).append(v)
    parts = []
    for im, L in par.items():
        s = len(P)//3
        for v in L:
            for p, n, u in v: P.extend((p[0], p[2], -p[1])); N.extend((n[0], n[2], -n[1])); U.extend(u)
        parts.append([im, s, len(P)//3-s])
    objs.append([nom, parts])
for o in bpy.data.objects:
    if o.type != 'MESH' or o.name == 'cielo': continue
    me = o.data; M = Matrix.Scale(10, 4) @ o.matrix_world; NM = M.to_3x3().inverted().transposed(); me.calc_loop_triangles(); uv = me.uv_layers.active; cn = me.corner_normals; T = []
    flip = M.determinant() < 0
    for t in me.loop_triangles:
        L = list(t.loops); 
        if flip: L.reverse()
        T.append((image(me.materials[t.material_index]) if me.materials else '', [(tuple(M @ me.vertices[me.loops[l].vertex_index].co), tuple((NM @ cn[l].vector).normalized()), tuple(uv.data[l].uv) if uv else (0, 0)) for l in L]))
    cat[o.name] = T; ajoute(o.name, T)
mat = lambda a: Matrix([a[i::4] for i in range(4)])
def clone(src, dst, nom):
    k = mat(O['missing'][nom]['matrix']) @ mat(O['sources'][src]['matrix']).inverted(); k3 = k.to_3x3()
    ajoute(nom, [(im, [(tuple(k @ Vector(p)), tuple(k3 @ Vector(n)), u) for p, n, u in v]) for im, v in cat[src]])
for n in ('CasazzD09', 'CasazzD10', 'CasazzD11'): clone('CasazzD01', None, n)
def corps(nom, sortie, im=''):
    e = O['missing'][nom]; V = e['vertices']; T = []
    for i in range(0, len(e['triangles']), 3):
        p = [Vector(V[j*3:j*3+3]) for j in e['triangles'][i:i+3]]; n = (p[1]-p[0]).cross(p[2]-p[0]); n = n.normalized() if n.length else Vector((0, 0, 1))
        T.append((im, [(tuple(q), tuple(n), ((q.x+q.y)/40, q.z/20)) for q in p]))
    ajoute(sortie, T)
for n in O['missing']:
    if n.startswith('?') and any(k in n for k in ('Alberi', 'ChiusuraBinari', 'PareteCanale', 'Strada06', 'Strada07', 'Salto')): corps(n, '#'+n[1:])
corps("'StradaCavalcavia", '#Cavalcavia'); corps('Capanazz08', 'Capanazz08', 'Hotel10')
def pose(n): m = O['missing'][n]['matrix']; return [round(m[12], 2), round(m[14], 2), round(-m[13], 2), round(m[0], 4), round(m[1], 4)]
extra = dict(gare={n: pose(n) for n in O['missing'] if n.startswith('AutoParc')}, trans=[pose(n) for n in O['missing'] if n.startswith('Transenna')], camion=pose('Camion'),
    route=[[[p[0], p[2], -p[1]] for p in v] for v in R.values() if isinstance(v, list)], cams={k: [[v['position'][0], v['position'][2], -v['position'][1]], [v['target'][0], v['target'][2], -v['target'][1]], v['fov']] for k, v in O['cameras'].items()})
j = json.dumps(dict(objs=objs, n=len(P)//3, **extra), separators=(',', ':')).encode(); j += b' '*(-len(j) % 4)
open(OUT, 'wb').write(struct.pack('<I', len(j))+j+struct.pack(f'<{len(P)}f', *P)+struct.pack(f'<{len(U)}f', *U)+struct.pack(f'<{len(N)}b', *[max(-127, min(127, round(v*127))) for v in N]))
print(len(objs), 'objets', len(P)//9, 'triangles', sorted({p[0] for o in objs for p in o[1]}), extra['gare'], [len(r) for r in extra['route']])
