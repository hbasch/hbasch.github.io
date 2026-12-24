# « Feu vert » : fabrique toutes les voitures dans Blender (bpy). Un nombre changé = une voiture reconstruite.
# Méthode : silhouette de profil -> solide arrondi -> galbe -> vitres et portes creusées -> pare-chocs, feux et baguettes
# taillés dans une peau agrandie de la même carrosserie, pour qu'ils épousent la tôle.
# Repères : X = largeur, -Y = avant, Z = haut. l = distance vers l'avant.
import bpy, bmesh, math, sys, struct, json
from mathutils import Vector, Matrix
from math import sin, cos, pi, radians
bpy.ops.wm.read_factory_settings(use_empty=True)
COL = dict(peinture=(.72,.045,.02), vitre=(.02,.035,.045), noir=(.02,.02,.022), gomme=(.012,.012,.013), chrome=(.72,.73,.75), phare=(1,.93,.75), stop=(.6,.02,.01), orange=(.85,.28,.03), plaque=(.85,.84,.8), jante=(.62,.63,.65), cuir=(.30,.13,.055), valise=(.8,.8,.8))
MT = {}
for n, c in COL.items():
    m = bpy.data.materials.new(n); m.use_nodes = True; b = m.node_tree.nodes['Principled BSDF']; b.inputs['Base Color'].default_value = (*c, 1)
    b.inputs['Roughness'].default_value = dict(peinture=.25, vitre=.05, chrome=.15, jante=.3, phare=.1, stop=.15).get(n, .6); b.inputs['Metallic'].default_value = dict(chrome=1, jante=.9, vitre=.3).get(n, 0)
    if n == 'peinture': b.inputs['Coat Weight'].default_value = 1
    MT[n] = m
S = bpy.context.scene.collection
def ob(bm, nom, mats):
    me = bpy.data.meshes.new(nom); bmesh.ops.recalc_face_normals(bm, faces=bm.faces); bm.to_mesh(me); bm.free()
    for m in mats: me.materials.append(MT[m])
    o = bpy.data.objects.new(nom, me); S.objects.link(o); return o
def fige(o):
    dg = bpy.context.evaluated_depsgraph_get(); me = bpy.data.meshes.new_from_object(o.evaluated_get(dg)); old = o.data; o.modifiers.clear(); o.data = me; bpy.data.meshes.remove(old); return o
def oter(o): bpy.data.meshes.remove(o.data)
def volume(o):
    bm = bmesh.new(); bm.from_mesh(o.data); v = abs(bm.calc_volume()) if len(bm.faces) else 0; ouvert = sum(1 for e in bm.edges if len(e.link_faces) != 2); bm.free(); return v, ouvert
RATES = []
def booleen(o, c, op='DIFFERENCE', garde=False):
    """découpe vérifiée : si le résultat est vide, troué ou de volume impossible, on recommence en décalant l'outil d'un cheveu"""
    v0, vc = volume(o)[0], volume(c)[0]; base = o.data.copy(); mieux = None
    for k in range(8):
        o.data = base.copy(); m = o.modifiers.new('b', 'BOOLEAN'); m.object = c; m.operation = op; m.solver = 'MANIFOLD' if k % 2 == 0 else 'EXACT'; m.material_mode = 'INDEX'; fige(o); v, ouv = volume(o)
        bon = ouv == 0 and ((op == 'INTERSECT' and 1e-7 < v < min(v0, vc)*1.001) or (op == 'DIFFERENCE' and max(v0-vc, 1e-7)*.98 < v < v0*1.0005))
        if bon: mieux = None; break
        if op == 'INTERSECT' and v > 1e-7 or op == 'DIFFERENCE' and v > 0: mieux = mieux or o.data.copy()
        for q in c.data.vertices: q.co += Vector((.0004, -.0003, .0005))*(1 if k % 4 < 2 else -2)
    else:
        RATES.append((o.name, op, round(v, 5)))
        if mieux: o.data = mieux
    if not garde: oter(c)
    return o
def biseau(o, w, seg=2, ang=30):
    m = o.modifiers.new('v', 'BEVEL'); m.width = w; m.segments = seg; m.limit_method = 'ANGLE'; m.angle_limit = radians(ang); m.use_clamp_overlap = True; return fige(o)
def prisme(pts, x0, x1, mat='noir'):
    """polygone (l, z) étiré en largeur"""
    bm = bmesh.new(); A = [bm.verts.new((x0, -l, z)) for l, z in pts]; B = [bm.verts.new((x1, -l, z)) for l, z in pts]; n = len(pts)
    bm.faces.new(A); bm.faces.new(B[::-1])
    for i in range(n): bm.faces.new((A[i], B[i], B[(i+1) % n], A[(i+1) % n]))
    return ob(bm, 'prisme', [mat])
def face(pts, l0, l1, mat='noir'):
    """polygone (x, z) étiré en longueur"""
    bm = bmesh.new(); A = [bm.verts.new((x, -l0, z)) for x, z in pts]; B = [bm.verts.new((x, -l1, z)) for x, z in pts]; n = len(pts)
    bm.faces.new(A); bm.faces.new(B[::-1])
    for i in range(n): bm.faces.new((A[i], B[i], B[(i+1) % n], A[(i+1) % n]))
    return ob(bm, 'face', [mat])
def boite(x0, x1, l0, l1, z0, z1, mat='noir'): return prisme([(l0, z0), (l1, z0), (l1, z1), (l0, z1)], x0, x1, mat)
def cyl(l, z, r, x0, x1, mat='noir', n=28): return prisme([(l + r*cos(2*pi*i/n), z + r*sin(2*pi*i/n)) for i in range(n)], x0, x1, mat)
def rond(pts, r, k=3):
    """arrondit les coins d'un polygone"""
    out = []; n = len(pts)
    for i in range(n):
        p, a, b = Vector(pts[i]), Vector(pts[i-1]), Vector(pts[(i+1) % n]); da, db = (a-p), (b-p); q = min(r, da.length*.45, db.length*.45); A, B = p + da.normalized()*q, p + db.normalized()*q
        for j in range(k+1): t = j/k; out.append(tuple((A*(1-t)+p*t)*(1-t) + (p*(1-t)+B*t)*t))
    return out
def sm(a, b, x): t = max(0, min(1, (x-a)/(b-a))); return t*t*(3-2*t)

class Voiture:
    def __init__(s, nom, prof, W, taille, toit, L, tumble=.80, r=.055, avant=.10, arriere=.05, arc=.07, roues=(), rr=.37, pas=.2):
        s.nom, s.W, s.taille, s.toit, s.L, s.P = nom, W, taille, toit, L, []
        bm = bmesh.new(); A = [bm.verts.new((-W/2, -l, z)) for l, z in prof]; B = [bm.verts.new((W/2, -l, z)) for l, z in prof]; n = len(prof)
        bm.faces.new(A); bm.faces.new(B[::-1])
        for i in range(n): bm.faces.new((A[i], B[i], B[(i+1) % n], A[(i+1) % n]))
        o = biseau(ob(bm, nom, ['peinture', 'noir', 'vitre']), r, 2, 12)
        bm = bmesh.new(); bm.from_mesh(o.data)
        def coupe(co, no): bmesh.ops.bisect_plane(bm, geom=bm.verts[:]+bm.edges[:]+bm.faces[:], plane_co=co, plane_no=no, dist=1e-4)
        k = int(L/pas)+1
        for i in range(-k, k+1): coupe((0, i*pas, 0), (0, 1, 0))
        for z in (taille-.32, taille-.14, taille, taille+(toit-taille)*.5): coupe((0, 0, z), (0, 0, 1))
        for x in (-.75, -.4, 0, .4, .75): coupe((x*W/2, 0, 0), (1, 0, 0))
        for v in bm.verts:
            x, l, z = v.co.x, -v.co.y, v.co.z; u = x/(W/2); a = abs(l)/L
            pl = 1 - (avant if l > 0 else arriere)*max(0, (a-.35)/.65)**2.2
            h = 1 - .05*(1-sm(.3, taille-.1, z)) - .012*sm(taille-.12, taille, z) if z <= taille else .988 - (1-tumble)*((z-taille)/(toit-taille))**1.15
            v.co.x = x*pl*h; v.co.z = z - .035*u*u*sm(taille-.12, taille+.05, z) - .012*u*u*(z > taille)
            v.co.y = -(l - (1 if l > 0 else -1)*arc*u*u*sm(.2, 1, a))
        bm.to_mesh(o.data); bm.free(); s.o = o; s.nu = o.copy(); s.nu.data = o.data.copy()
        # cœur : même forme en retrait, vitre en haut, noir en bas ; il apparaît dans les découpes
        s.c = s.peau(-.022); s.c.data.materials.clear()
        for m in ('noir', 'vitre'): s.c.data.materials.append(MT[m])
        for p in s.c.data.polygons: p.material_index = 1 if p.center.z > taille-.05 else 0
        for l in roues:
            for sg in (-1, 1):
                for q in (s.o, s.c): booleen(q, cyl(l, .33 if rr < .4 else .38, rr, sg*(W/2-.30), sg*(W/2+.2)))
        s.roues, s.rr = roues, rr
    def peau(s, d):
        o = s.nu.copy(); o.data = s.nu.data.copy(); S.objects.link(o); no = [v.normal.copy() for v in o.data.vertices]
        for v, n in zip(o.data.vertices, no): v.co += n*d
        return o
    def creuse(s, c): booleen(s.o, c); return s
    def epouse(s, d, outil, mat, bis=.006, moins=None):
        """pièce qui suit la tôle : peau agrandie de d, taillée par l'outil"""
        q = s.peau(d); booleen(q, outil, 'INTERSECT')
        if moins: booleen(q, moins)
        booleen(q, s.peau(-.03));  # on garde une coque mince
        q.data.materials.clear(); q.data.materials.append(MT[mat])
        for p in q.data.polygons: p.material_index = 0
        if bis: biseau(q, bis, 1, 35)
        s.P.append(q); return q
    def piece(s, o, bis=0, seg=2):
        if bis: biseau(o, bis, seg, 30)
        s.P.append(o); return o
    def ailes(s, d=.028, ep=.05, mat='noir'):
        for l in s.roues:
            zc = .33 if s.rr < .4 else .38
            for sg in (-1, 1): s.epouse(d, cyl(l, zc, s.rr+ep, sg*(s.W/2-.2), sg*(s.W/2+.3)), mat, .01, cyl(l, zc, s.rr-.004, sg*(s.W/2-.4), sg*(s.W/2+.4)))
    def fini(s):
        biseau(s.o, .008, 1, 28); S.objects.link(s.nu) if s.nu.name not in S.objects else None; oter(s.nu)
        # le dessous et l'intérieur ne se voient jamais
        L = [s.o, s.c]+s.P; bpy.context.view_layer.update(); return joindre(L, s.nom)
def joindre(L, nom):
    bm = bmesh.new(); mats = list(COL)
    for o in L:
        t = bmesh.new(); t.from_mesh(o.data); t.transform(o.matrix_basis); idx = [mats.index(m.name) for m in o.data.materials] or [0]
        for f in t.faces: f.material_index = idx[min(f.material_index, len(idx)-1)]
        me = bpy.data.meshes.new('t'); t.to_mesh(me); t.free(); bm.from_mesh(me); bpy.data.meshes.remove(me)
    for o in L: oter(o)
    o = ob(bm, nom, mats)
    # normales douces, arêtes franches au-delà de 32°
    for p in o.data.polygons: p.use_smooth = True
    bm = bmesh.new(); bm.from_mesh(o.data); bmesh.ops.dissolve_degenerate(bm, dist=1e-4, edges=bm.edges); 
    for e in bm.edges: e.smooth = not (len(e.link_faces) == 2 and (e.calc_face_angle(0) > radians(32) or e.link_faces[0].material_index != e.link_faces[1].material_index))
    bmesh.ops.triangulate(bm, faces=bm.faces); bm.to_mesh(o.data); bm.free()
    m = o.modifiers.new('n', 'WEIGHTED_NORMAL'); m.keep_sharp = True; m.weight = 60; fige(o); return o
def plaque(s, l, z, av): s.piece(boite(-.29, .29, l-.012, l+.012, z-.085, z+.085, 'noir'), .008, 1); s.piece(boite(-.26, .26, l+(.012 if av else -.018), l+(.018 if av else -.012), z-.06, z+.06, 'plaque'))
def retro(s, l, z, W, mat='noir', h=.13, w=.2):
    for g in (-1, 1): s.piece(prisme(rond([(l-.10, z-h/2), (l+.02, z-h/2), (l+.07, z), (l+.02, z+h/2), (l-.10, z+h/2)], .03, 2), g*(W/2-.02), g*(W/2+w-.03), mat), .015); s.piece(boite(g*(W/2+.02), g*(W/2+w-.05), l-.108, l-.099, z-h/2+.02, z+h/2-.02, 'chrome'))
def poignee(s, l, z, W, mat='noir'):
    for g in (-1, 1): s.epouse(.022, boite(g*(W/2-.2), g*(W/2+.2), l-.09, l+.09, z-.02, z+.02), mat, .006)
def essuie(s, l, z, xs, dl=-.32, dz=.22):
    for x in xs:
        o = boite(-.008, .008, 0, .52, -.006, .010, 'noir'); o.data.transform(Matrix.Rotation(radians(68), 4, 'Z')); a = math.atan2(dz, -dl); 
        o.data.transform(Matrix.Translation((x, -l, z)) @ Matrix.Rotation(0, 4, 'X')); s.piece(o)

# ---------------------------------------------------------------- la rouge : citadine carrée des années 80
def rouge():
    W, T = 1.60, .885
    prof = [(-1.74,.30),(1.72,.27),(1.80,.42),(1.80,.66),(1.74,.76),(.98,.875),(.40,1.405),(.22,1.445),(-1.28,1.45),(-1.42,1.41),(-1.70,.92),(-1.78,.80),(-1.78,.42)]
    s = Voiture('rouge', prof, W, T, 1.45, 1.8, tumble=.80, r=.06, roues=(1.15, -1.15), rr=.375)
    # vitres latérales
    s.creuse(prisme(rond([(.80,.945),(.33,1.355),(-.36,1.365),(-.36,.93)], .05), -1, 1)); s.creuse(prisme(rond([(-.45,.93),(-.45,1.365),(-1.17,1.36),(-1.36,.985),(-1.28,.93)], .05), -1, 1))
    s.creuse(face(rond([(-.66,.93),(.66,.93),(.555,1.375),(-.555,1.375)], .06), .1, 2.5)); s.creuse(face(rond([(-.60,1.0),(.60,1.0),(.53,1.36),(-.53,1.36)], .07), -1.2, -2.5))
    # joints de portes, capot, hayon
    j = .0055
    for l0, l1 in ((.80, .72), (-.405, -.405)): s.creuse(prisme([(l1-j,.37),(l1+j,.37),(l0+j,.93),(l0-j,.93)], -1, 1))
    s.creuse(boite(-1, 1, -.41, .73, .37-j, .37+j)); s.creuse(boite(-.60, .60, .985-j, .985+j, .84, 1.0))
    for g in (-1, 1): s.creuse(boite(g*.60-j, g*.60+j, .98, 1.735, .70, 1.0)); s.creuse(boite(g*.66-j, g*.66+j, -1.9, -1.45, .56, 1.42))
    s.creuse(boite(-.665, .665, -1.9, -1.6, .555-j, .555+j))
    # calandre creusée, lames
    s.creuse(boite(-.44, .44, 1.70, 1.9, .60, .725)); [s.piece(boite(-.45, .45, 1.745, 1.785, z-.011, z+.011, 'noir')) for z in (.632, .662, .692)]
    s.piece(face(rond([(-.075,.625),(.075,.625),(.075,.70),(-.075,.70)], .02), 1.77, 1.80, 'chrome'), .006)
    for g in (-1, 1):
        s.epouse(.012, face(rond([(g*.46,.595),(g*.735,.595),(g*.735,.735),(g*.46,.735)], .03), 1.3, 2.2), 'phare', .008); s.epouse(.012, boite(g*.742, g*.95, 1.40, 1.9, .60, .725), 'orange', .006)
        s.epouse(.012, face(rond([(g*.55,.60),(g*.95,.60),(g*.95,.84),(g*.55,.84)], .02), -1.55, -2.2), 'stop', .008, face([(g*.55,.665),(g*.95,.665),(g*.95,.70),(g*.55,.70)], -1.5, -2.3)); s.epouse(.011, face([(g*.555,.668),(g*.95,.668),(g*.95,.697),(g*.555,.697)], -1.55, -2.2), 'orange', 0)
        s.piece(cyl(1.0, 0, .001, 0, .001)) if False else None
    # pare-chocs enveloppants et liseré rouge
    s.epouse(.05, boite(-1, 1, 1.46, 2.3, .30, .56), 'noir', .016); s.epouse(.05, boite(-1, 1, -2.3, -1.50, .33, .57), 'noir', .016)
    s.epouse(.056, boite(-1, 1, 1.50, 2.3, .50, .518), 'chrome', 0); s.epouse(.056, boite(-1, 1, -2.3, -1.55, .51, .528), 'chrome', 0)
    s.epouse(.024, boite(-1, 1, -.70, .70, .545, .60), 'noir', .008); s.epouse(.02, boite(-1, 1, -.72, .72, .27, .37), 'noir', .008)
    s.ailes(.026, .05); poignee(s, -.24, .80, W); retro(s, .66, .99, W); plaque(s, 1.875, .42, True); plaque(s, -1.86, .44, False)
    for g in (-1, 1): s.piece(boite(g*.02-.0, g*.02+.012, .985, .995, .88, .885, 'noir')) if False else None
    # essuie-glaces, gouttières, échappement, antenne, becquet
    for x in (-.42, .10): s.piece(prisme([(.945,.925),(.955,.94),(.74,1.13),(.73,1.115)], x, x+.018, 'noir'))
    s.epouse(.010, boite(-.62, .62, -2.0, -1.36, 1.405, 1.50), 'noir', .008)
    s.piece(cyl(0, 0, .03, -.02, .02)) if False else None
    e = cyl(0, 0, .032, -.11, .11, 'chrome', 12); e.data.transform(Matrix.Translation((-.48, 1.74, .27)) @ Matrix.Rotation(pi/2, 4, 'Z')); s.piece(e)
    a = cyl(0, 0, .006, 0, .55, 'noir', 6); a.data.transform(Matrix.Translation((.45, -.28, 1.43)) @ Matrix.Rotation(radians(-62), 4, 'Y') @ Matrix.Rotation(0, 4, 'Z')); s.piece(a)
    # galerie de toit
    for g in (-1, 1):
        s.piece(boite(g*.60-.018, g*.60+.018, -1.16, .30, 1.525, 1.56, 'noir'), .008, 1)
        for l in (-1.0, .16): s.piece(prisme([(l-.04,1.40),(l+.04,1.40),(l+.02,1.54),(l-.02,1.54)], g*.60-.02, g*.60+.02, 'noir'), .006, 1)
    for i in range(6): l = -1.10+i*.265; s.piece(boite(-.61, .61, l-.02, l+.02, 1.53, 1.555, 'noir'), .006, 1)
    return s.fini()

# ---------------------------------------------------------------- le fourgon : nez court, lignes dures
def fourgon():
    W, T = 1.88, 1.17
    prof = [(-2.36,.38),(2.34,.36),(2.44,.52),(2.44,.92),(2.36,1.06),(1.80,1.20),(1.12,1.98),(.92,2.09),(-2.30,2.12),(-2.40,2.04),(-2.42,.55)]
    s = Voiture('fourgon', prof, W, T, 2.12, 2.44, tumble=.885, r=.07, avant=.09, arriere=.015, arc=.07, roues=(1.5, -1.5), rr=.45, pas=.3)
    s.creuse(prisme(rond([(1.58,1.25),(1.02,1.88),(.42,1.90),(.42,1.23)], .05), -2, 2)); s.creuse(face(rond([(-.80,1.26),(.80,1.26),(.71,1.95),(-.71,1.95)], .07), .5, 3))
    for g in (-1, 1): s.creuse(face(rond([(g*.07,1.32),(g*.72,1.32),(g*.68,1.86),(g*.07,1.86)], .05), -2.2, -3))
    j = .0065
    for l0, l1, a, b in ((1.60,1.52,.52,1.24),(.33,.33,.52,2.03),(-.95,-.95,.60,2.0)): s.creuse(prisme([(l1-j,a),(l1+j,a),(l0+j,b),(l0-j,b)], -2, 2))
    s.creuse(boite(-2, 2, .33, 1.52, .52-j, .52+j)); s.creuse(boite(-2, 2, -.95, .33, .60-j, .60+j)); s.creuse(boite(-j, j, -3, -2.3, .56, 2.05)); s.creuse(boite(-.74, .74, 1.80-j, 1.80+j, 1.05, 1.3))
    for g in (-1, 1): s.creuse(boite(g*.74-j, g*.74+j, 1.8, 2.37, .95, 1.3)); s.creuse(boite(g*.84-j, g*.84+j, -3, -2.3, .56, 2.05))
    s.creuse(boite(-.56, .56, 2.32, 2.6, .74, .97)); [s.piece(boite(-.57, .57, 2.38, 2.425, z-.02, z+.02, 'noir'), .006, 1) for z in (.775, .835, .895, .95)]
    for g in (-1, 1):
        s.epouse(.012, face(rond([(g*.58,.75),(g*.86,.75),(g*.86,.965),(g*.58,.965)], .03), 2.0, 2.9), 'phare', .01); s.epouse(.012, boite(g*.87, g*1.1, 2.08, 2.5, .76, .955), 'orange', .006)
        s.epouse(.014, face(rond([(g*.845,.78),(g*1.1,.78),(g*1.1,1.30),(g*.845,1.30)], .02), -2.2, -2.8), 'stop', .008)
        for z in (.75, 1.65): s.piece(boite(g*.80-.05, g*.80+.05, -2.45, -2.41, z-.04, z+.04, 'noir'), .01, 1)
        # rail de porte coulissante
        s.epouse(.014, boite(g*.6, g*1.2, -2.15, -.98, 1.30, 1.335), 'noir', .004)
    s.epouse(.07, boite(-2, 2, 2.0, 3, .34, .70), 'noir', .025); s.epouse(.07, boite(-2, 2, -3, -2.12, .36, .60), 'noir', .025); s.epouse(.026, boite(-2, 2, -.98, .98, .60, .74), 'noir', .012); s.epouse(.02, boite(-2, 2, -.98, .98, .36, .47), 'noir', .008)
    # antibrouillards et marchepied
    for g in (-1, 1): c = cyl(0, 0, .075, -.03, .03, 'phare', 16); c.data.transform(Matrix.Translation((g*.62, -2.49, .50)) @ Matrix.Rotation(pi/2, 4, 'Z')); s.piece(c, .008, 1)
    s.ailes(.034, .06); poignee(s, .50, 1.08, W); poignee(s, -.78, 1.08, W); retro(s, 1.40, 1.40, W, h=.30, w=.26); plaque(s, 2.53, .53, True); plaque(s, -2.45, .82, False)
    for x in (-.55, .12): s.piece(prisme([(1.80,1.225),(1.815,1.24),(1.45,1.665),(1.435,1.65)], x, x+.024, 'noir'))
    # galerie basse et gyrophare éteint
    for l in (-1.9, -1.0, -.1): s.piece(boite(-.74, .74, l-.03, l+.03, 2.13, 2.165, 'noir'), .008, 1)
    for g in (-1, 1): s.piece(boite(g*.72-.02, g*.72+.02, -2.1, .15, 2.16, 2.20, 'noir'), .008, 1)
    return s.fini()

# ---------------------------------------------------------------- circulation : berline, break, puce
def civile(nom, prof, W, T, H, L, vitres, pb, lun, portes, capot, coffre, zl, stop, cap=.76):
    s = Voiture(nom, prof, W, T, H, L, tumble=.80, r=.075, avant=.13, arriere=.09, arc=.09, roues=(1.15, -1.15), rr=.375)
    for v in vitres: s.creuse(prisme(rond(v, .06), -1, 1))
    s.creuse(face(rond(pb, .07), .1, 3)); s.creuse(face(rond(lun, .07), -.95, -3)); j = .0055
    for l in portes: s.creuse(boite(-1, 1, l-j, l+j, .36, T+.05))
    s.creuse(boite(-1, 1, min(portes), max(portes), .36-j, .36+j)); s.creuse(boite(-.62, .62, capot-j, capot+j, T-.05, T+.15))
    for g in (-1, 1):
        s.creuse(boite(g*.62-j, g*.62+j, capot, L-.10, T-.2, T+.15))
        s.epouse(.012, face(rond([(g*.44,zl-.055),(g*.80,zl-.045),(g*.80,zl+.06),(g*.44,zl+.055)], .03), L-.20, L+.5), 'phare', .008); s.epouse(.011, boite(g*.45, g*1.0, L-.34, L-.205, zl-.04, zl+.05), 'orange', .005)
        s.epouse(.012, face(rond([(g*stop[0],stop[1]),(g*1.0,stop[1]),(g*1.0,stop[2]),(g*stop[0],stop[2])], .025), -L+.35, -L-.5), 'stop', .008)
    s.creuse(boite(-.36, .36, L-.14, L+.3, zl-.045, zl+.045)); [s.piece(boite(-.37, .37, L-.075, L-.045, zl+z-.007, zl+z+.007, 'chrome')) for z in (-.022, .0, .022)]
    s.epouse(.042, boite(-1, 1, max(L-.42, 1.535), L+.5, .29, .53), 'peinture', .014); s.epouse(.042, boite(-1, 1, -L-.5, min(-L+.36, -1.535), .31, .55), 'peinture', .014); s.epouse(.048, boite(-1, 1, max(L-.38, 1.55), L+.5, .39, .43), 'noir', .005); s.epouse(.048, boite(-1, 1, -L-.5, min(-L+.32, -1.55), .41, .45), 'noir', .005)
    s.epouse(.02, boite(-1, 1, -.72, .72, .55, .59), 'noir', .006); s.epouse(.018, boite(-1, 1, -.72, .72, .27, .355), 'noir', .006); s.ailes(.012, .03, 'peinture')
    for l in portes[1:]: poignee(s, l+.17, T-.09, W, 'chrome')
    retro(s, pb[0][1]*0+vitres[0][0][0]-.10, T+.09, W, 'peinture', .12, .19); plaque(s, L+.052, .42, True); plaque(s, -L-.045, .47 if stop[1] > .6 else .42, False)
    return s.fini()
def berline(): return civile('berline', [(-1.96,.31),(1.94,.27),(2.02,.42),(2.02,.64),(1.95,.75),(1.02,.86),(.38,1.335),(.18,1.375),(-.82,1.375),(-1.0,1.34),(-1.42,.93),(-1.94,.88),(-2.02,.80),(-2.02,.42)], 1.64, .875, 1.375, 2.02,
    [[(.80,.925),(.33,1.30),(-.16,1.31),(-.16,.92)], [(-.24,.92),(-.24,1.31),(-.80,1.30),(-1.08,.98),(-1.04,.92)]], [(-.66,.92),(.66,.92),(.56,1.31),(-.56,1.31)], [(-.60,.97),(.60,.97),(.53,1.30),(-.53,1.30)], [.80,-.20,-.98], 1.03, -1.45, .665, (.42,.62,.80))
def brk(): return civile('break', [(-1.98,.31),(1.94,.27),(2.02,.42),(2.02,.66),(1.95,.78),(1.02,.89),(.40,1.39),(.20,1.435),(-1.70,1.45),(-1.82,1.41),(-1.98,.95),(-2.02,.80),(-2.02,.42)], 1.66, .90, 1.45, 2.02,
    [[(.80,.95),(.35,1.355),(-.16,1.37),(-.16,.945)], [(-.24,.945),(-.24,1.37),(-.92,1.375),(-.92,.945)], [(-1.0,.945),(-1.0,1.375),(-1.62,1.375),(-1.74,1.0),(-1.68,.945)]], [(-.67,.95),(.67,.95),(.57,1.37),(-.57,1.37)], [(-.64,.99),(.64,.99),(.56,1.37),(-.56,1.37)], [.80,-.20,-.96], 1.03, 0, .68, (.62,.62,.92))
def puce(): return civile('puce', [(-1.62,.31),(1.58,.27),(1.66,.42),(1.66,.68),(1.58,.80),(1.05,.94),(.62,1.43),(.42,1.50),(-1.05,1.52),(-1.26,1.46),(-1.60,.95),(-1.66,.82),(-1.66,.42)], 1.58, .95, 1.52, 1.66,
    [[(.90,1.0),(.56,1.41),(-.28,1.44),(-.28,.99)], [(-.37,.99),(-.37,1.44),(-1.02,1.43),(-1.28,1.05),(-1.22,.99)]], [(-.65,1.0),(.65,1.0),(.55,1.43),(-.55,1.43)], [(-.60,1.05),(.60,1.05),(.53,1.43),(-.53,1.43)], [.86,-.33], 1.06, 0, .70, (.60,.62,.88))

# ---------------------------------------------------------------- le 4x4 noir des poursuivants : caisse carrée, roue de secours
def quatre():
    W, T = 1.84, 1.18
    prof = [(-2.02,.48),(1.98,.46),(2.08,.60),(2.08,1.04),(2.02,1.13),(1.02,1.20),(.72,1.80),(.58,1.87),(-1.92,1.89),(-2.04,1.82),(-2.08,1.10),(-2.08,.62)]
    s = Voiture('quatre', prof, W, T, 1.89, 2.08, tumble=.90, r=.055, avant=.035, arriere=.02, arc=.03, roues=(1.25, -1.25), rr=.47, pas=.25)
    for v in ([(.94,1.25),(.68,1.75),(.10,1.77),(.10,1.24)], [(0,1.24),(0,1.77),(-.86,1.78),(-.86,1.24)], [(-.97,1.24),(-.97,1.78),(-1.86,1.78),(-1.90,1.24)]): s.creuse(prisme(rond(v, .045), -2, 2))
    s.creuse(face(rond([(-.78,1.25),(.78,1.25),(.71,1.77),(-.71,1.77)], .05), .3, 3)); s.creuse(face(rond([(-.70,1.30),(.70,1.30),(.66,1.76),(-.66,1.76)], .05), -1.7, -3)); j = .006
    for l0, l1 in ((.98, .90), (.05, .05), (-.915, -.80)): s.creuse(prisme([(l1-j,.56),(l1+j,.56),(l0+j,1.22),(l0-j,1.22)], -2, 2))
    s.creuse(boite(-2, 2, -.80, .90, .56-j, .56+j)); s.creuse(boite(-.80, .80, 1.06-j, 1.06+j, 1.08, 1.35)); s.creuse(boite(-.78, .78, -3, -1.95, .70-j, .70+j))
    for g in (-1, 1): s.creuse(boite(g*.74-j, g*.74+j, 1.06, 2.0, 1.02, 1.3)); s.creuse(boite(g*.78-j, g*.78+j, -3, -1.95, .70, 1.84))
    s.creuse(boite(-.50, .50, 1.98, 2.3, .74, 1.02)); [s.piece(boite(x-.028, x+.028, 2.03, 2.085, .75, 1.01, 'chrome'), .006, 1) for x in (-.42,-.28,-.14,0,.14,.28,.42)]
    for g in (-1, 1):
        c = cyl(0, 0, .125, -.05, .05, 'phare', 22); c.data.transform(Matrix.Translation((g*.67, -2.07, .89)) @ Matrix.Rotation(pi/2, 4, 'Z')); s.piece(c, .02, 1)
        c = cyl(0, 0, .15, -.035, .035, 'chrome', 22); c.data.transform(Matrix.Translation((g*.67, -2.07, .89)) @ Matrix.Rotation(pi/2, 4, 'Z')); s.piece(c, .008, 1)
        s.epouse(.014, boite(g*.80, g*1.1, 1.86, 2.3, .82, .97), 'orange', .005); s.epouse(.014, face([(g*.80,.78),(g*1.1,.78),(g*1.1,1.12),(g*.80,1.12)], -1.93, -2.6), 'stop', .008)
        # marchepied et barres de toit
        s.piece(boite(g*.90-.09, g*.90+.09, -.72, .74, .40, .46, 'noir'), .015); s.piece(boite(g*.72-.02, g*.72+.02, -1.75, .30, 1.95, 1.99, 'noir'), .008, 1)
        for l in (-1.6, -.7, .2): s.piece(boite(g*.72-.02, g*.72+.02, l-.04, l+.04, 1.84, 1.96, 'noir'))
    s.epouse(.09, boite(-2, 2, 1.80, 3, .44, .68), 'noir', .025); s.epouse(.08, boite(-2, 2, -3, -1.82, .46, .68), 'noir', .025); s.ailes(.055, .075)
    # pare-buffle
    for g in (-1, 1): s.piece(boite(g*.34-.03, g*.34+.03, 2.16, 2.22, .50, 1.08, 'noir'), .012, 1)
    for z in (1.05, .80): s.piece(boite(-.62, .62, 2.17, 2.23, z-.03, z+.03, 'noir'), .012, 1)
    # roue de secours
    for w, r0, m in ((.20, .36, 'gomme'), (.23, .20, 'noir')): c = cyl(0, 0, r0, -w/2, w/2, m, 24); c.data.transform(Matrix.Translation((.10, 2.20, 1.10)) @ Matrix.Rotation(pi/2, 4, 'Z')); s.piece(c, .035 if m == 'gomme' else .01, 1)
    poignee(s, .20, 1.06, W); poignee(s, -.72, 1.06, W); retro(s, .82, 1.30, W, h=.20, w=.24); plaque(s, 2.20, .56, True); plaque(s, -2.17, .57, False)
    for l in (-1.4, -.5): s.piece(boite(-.73, .73, l-.02, l+.02, 1.955, 1.985, 'noir'), .006, 1)
    return s.fini()
# ---------------------------------------------------------------- le camion-benne qui coupe la route
def camion():
    P = []; W = 2.3
    def b(*a, r=.04): o = biseau(boite(*a), r, 2); P.append(o); return o
    cab = biseau(prisme([(2.3,.75),(3.95,.72),(4.02,.95),(3.98,1.7),(3.70,2.75),(2.3,2.8)], -W/2, W/2, 'peinture'), .07, 2)
    for c in (prisme(rond([(3.72,1.75),(3.52,2.55),(2.75,2.58),(2.75,1.75)], .06), -2, 2), face(rond([(-1.0,1.75),(1.0,1.75),(.95,2.58),(-.95,2.58)], .08), 3.0, 5)): booleen(cab, c)
    P.append(cab); v = biseau(prisme([(2.4,1.6),(3.93,1.6),(3.66,2.68),(2.4,2.7)], -W/2+.04, W/2-.04, 'vitre'), .03, 1); P.append(v)
    b(-W/2-.03, W/2+.03, 3.85, 4.12, .55, .98, 'noir'); b(-.7, .7, 3.95, 4.04, 1.05, 1.45, 'noir')
    for g in (-1, 1): b(g*.92-.14, g*.92+.14, 3.92, 4.05, 1.08, 1.32, 'phare', r=.02); b(g*(W/2+.02), g*(W/2+.26), 3.50, 3.60, 1.75, 2.35, 'noir', r=.02); b(g*.95-.12, g*.95+.12, -4.06, -3.96, .85, 1.1, 'stop', r=.01)
    b(-.5, .5, -3.9, 3.6, .55, .85, 'noir')
    # benne nervurée
    P.append(biseau(prisme([(-3.95,.95),(2.1,.95),(2.1,3.05),(-3.2,3.15),(-3.95,2.5)], -W/2, W/2, 'peinture'), .06, 2))
    for l in (-3.2,-2.2,-1.2,-.2,.8,1.8): b(-W/2-.06, W/2+.06, l-.07, l+.07, .98, 2.98, 'peinture', r=.02)
    b(-W/2-.05, W/2+.05, -4.05, -3.85, .92, 2.2, 'noir'); b(-.12, .12, 2.6, 2.9, 2.8, 2.98, 'orange', r=.03)
    for l in (3.0, -1.9, -3.0):
        for g in (-1, 1): P.append(biseau(cyl(l, .52, .52, g*(W/2-.36), g*(W/2+.02), 'gomme', 24), .05, 2)); P.append(cyl(l, .52, .26, g*(W/2-.3), g*(W/2+.04), 'chrome', 16))
    return joindre(P, 'camion')

# ---------------------------------------------------------------- roues et valise
def tour(pts, mat, n=26, rayons=None):
    """profil (x, rayon) tourné autour de l'axe de la roue"""
    bm = bmesh.new(); R = [[bm.verts.new((x, r*cos(2*pi*i/n), r*sin(2*pi*i/n))) for i in range(n)] for x, r in pts]
    for a, b in zip(R, R[1:]):
        for i in range(n): bm.faces.new((a[i], a[(i+1) % n], b[(i+1) % n], b[i]))
    for q in (R[0], R[-1]): bm.faces.new(q)
    return ob(bm, 'tour', [mat])
def roue(nom, r=.315, w=.20, acier=False):
    h = w/2; P = []; t = tour([(-h*.6,r*.60),(-h*.95,r*.66),(-h,r*.82),(-h*.86,r*.95),(-h*.62,r),(-h*.16,r),(-h*.1,r*.97),(h*.1,r*.97),(h*.16,r),(h*.62,r),(h*.86,r*.95),(h,r*.82),(h*.95,r*.66),(h*.6,r*.60)], 'gomme'); P.append(t)
    m = 'noir' if acier else 'jante'
    for g in (-1, 1):
        d = tour([(g*h*.1,r*.58),(g*h*.84,r*.64),(g*h*.92,r*.60),(g*h*.72,r*.56),(g*h*.50,r*.40),(g*h*.62,r*.26),(g*h*.86,r*.19),(g*h*.92,r*.10),(g*h*.92,.002)], m); n = 8
        for i in range(n):
            a = 2*pi*i/n; q = r*.43; k = 7; e = 1 if acier else 1.12
            pts = [(q*cos(a)+r*.082*e*cos(2*pi*u/k+a), q*sin(a)+r*.082*e*sin(2*pi*u/k+a)) for u in range(k)]
            booleen(d, prisme(pts, g*h*.3, g*h*1.3))
        P.append(d); P.append(tour([(g*h*.15,r*.57),(g*h*.3,r*.57)], 'gomme', 20))
        P.append(tour([(g*h*.85,r*.115),(g*h*1.0,r*.10),(g*h*1.02,r*.05)], 'chrome', 14))
        pass
    return joindre(P, nom)
def valise():
    """1 x 1 x 1 à peu près, remise à l'échelle dans le jeu"""
    P = [biseau(boite(-.5, .5, -.31, .31, -.17, .17, 'valise'), .045, 3)]
    P.append(biseau(boite(-.503, .503, -.313, .313, -.008, .008, 'chrome'), .003, 1))
    for x in (-.28, .28): P.append(biseau(boite(x-.035, x+.035, -.322, .322, -.182, .182, 'cuir'), .008, 1)); P.append(biseau(boite(x-.045, x+.045, .318, .335, -.05, .03, 'chrome'), .006, 1))
    for x in (-1, 1):
        for l in (-1, 1):
            for z in (-1, 1): P.append(biseau(boite(x*.5-x*.09, x*.512, l*.31-l*.09, l*.322, z*.17-z*.07, z*.182, 'cuir'), .02, 2))
    h = [(-.12,.02),(-.12,.05),(-.09,.075),(.09,.075),(.12,.05),(.12,.02),(.095,.02),(.095,.04),(.08,.05),(-.08,.05),(-.095,.04),(-.095,.02)]
    bm = bmesh.new(); A = [bm.verts.new((x, -(.31+y), -.018)) for x, y in h]; B = [bm.verts.new((x, -(.31+y), .018)) for x, y in h]; n = len(h); bm.faces.new(A); bm.faces.new(B[::-1]); [bm.faces.new((A[i], B[i], B[(i+1) % n], A[(i+1) % n])) for i in range(n)]
    P.append(biseau(ob(bm, 'poignee', ['cuir']), .005, 1)); return joindre(P, 'valise')

FAB = dict(rouge=rouge, fourgon=fourgon, berline=berline, brk=brk, puce=puce, quatre=quatre, camion=camion, roue=lambda: roue('roue'), roueF=lambda: roue('roueF', .378, .25, True), valise=valise)
def exporte(objs, chemin):
    """un en-tête JSON puis positions int16 et normales int8, triées par matière (repère du jeu : z vers l'avant)"""
    tete, blob = {}, bytearray(); K = 32767/4.5; mats = list(COL)
    for o in objs:
        me = o.data; n = me.corner_normals; par = {}
        for t in me.polygons:
            for li in t.loop_indices: par.setdefault(mats[t.material_index], []).append((tuple(me.vertices[me.loops[li].vertex_index].co), tuple(n[li].vector)))
        d = {}
        for m, L in par.items():
            uniq, idx = {}, []; 
            for p, q in L:
                c = (round(p[0]*K), round(p[2]*K), round(-p[1]*K), round(q[0]*127), round(q[2]*127), round(-q[1]*127)); idx.append(uniq.setdefault(c, len(uniq)))
            while len(blob) % 4: blob.append(0)
            d[m] = [len(blob), len(uniq), len(idx)]
            for c in uniq: blob += struct.pack('<3h3b3x', *c)
            while len(blob) % 4: blob.append(0)
            blob += struct.pack(f'<{len(idx)}H', *idx)
        tete[o.name] = d
    j = json.dumps(tete, separators=(',', ':')).encode(); j += b' '*(-len(j) % 4); open(chemin, 'wb').write(struct.pack('<I', len(j))+j+bytes(blob)); print('export', len(j)+len(blob), 'octets')
if __name__ == '__main__':
    qui = sys.argv[1].split(',') if len(sys.argv) > 1 else list(FAB); L = []
    for q in qui: o = FAB[q](); L.append(o); b = [max(v.co[i] for v in o.data.vertices)-min(v.co[i] for v in o.data.vertices) for i in range(3)]; print(q, len(o.data.polygons), 'triangles', [round(x, 2) for x in b])
    print('découpes ratées', RATES)
    exporte(L, 'voitures3.bin' if len(qui) == len(FAB) else 'essai.bin')
    bpy.ops.wm.save_as_mainfile(filepath=''+('voitures3.blend' if len(qui) == len(FAB) else 'essai.blend'))
