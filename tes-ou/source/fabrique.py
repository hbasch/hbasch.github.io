# Fabrique tous les modèles de « T'es où ? » dans Blender, avec les skills object-modeling et vegetation-modeling
# (arthur-pedro/blender-object-bundle, licence MIT). Sortie : modeles.bin (positions + couleurs + ombres de contact).
import sys, math, json, struct, random, os
S = '/home/claude/arthur-pedro/blender-object-bundle/skills/'
sys.path[:0] = [S + 'object-modeling/scripts', S + 'vegetation-modeling/scripts']
import bpy, bmesh
from mathutils import Vector, Matrix
from mathutils.bvhtree import BVHTree
import rings as R, workshop as W, architecture as A, plants as P
ICI = os.path.dirname(os.path.abspath(__file__))
bpy.ops.wm.read_factory_settings(use_empty=True)
MATS = [(k, '#' + v) for k, v in dict(
    Wood='C98249', DarkWood='7A4A35', Plank='E0A468', Iron='3F4560', Stone='8C8BA3', StoneL='AEACBE', StoneD='6C6A86', Cream='FFF1DC', Red='E0402F', RedD='A92A2B',
    Blue='2D6CC9', BlueD='1F478F', Yellow='FFC53A', Green='2FA071', GreenD='1F7057', Pink='FF8FB0', Purple='7D55B5', Teal='35AFA8', Orange='F48A2E', Gold='F2BC4B', White='FBFAF6',
    Skin='F3C39B', Blush='EE9E86', Ink='1E2440', Boot='4A3A48', Sage='86AD6E', Flower='FF7FA6', Clay='C9694A', Water='6FC3D3',
    Bark='8A5A44', BarkDark='5E3A3C', LeafShadow='C2572F', Leaf='EB8A35', LeafLight='FFC04A', LeafDry='D9432F', PineS='23605A', Pine='2F8069', PineL='58A97C', Grass='8DB268', Hay='EBC565', HayD='C9983F',
    Lamp='FFD98A', LampR='FF6A55', LampB='7FC4FF', LampG='9BE88A', LampP='FF9BD0', Sable='E9C98F', SableD='C79A62', Corail='FF6F61', CorailD='C9434F', Rose='F9A7C0', Abysse='1B4E63', Nacre='F3E3F2', Lilas='B79AE0', Rouille='A6532F', RouilleD='74351F', Cuivre='D9823B', Laiton='E8B23F', Verre='BFE9E6', Os='F0E6CE', OsD='CDBD9A', Encre='141529', Vert='3E8E7E', VertL='7CCBA2', LampC='7DF3E0', LampV='C8FF7A', Teinte='F4F4F4', TeinteD='C6C6CC', Navy='28305C').items()]
EMIS = {'LampC': 240, 'LampV': 235, 'Lamp': 255, 'LampR': 235, 'LampB': 235, 'LampG': 225, 'LampP': 235}
OBJ = []
class At(W.Workshop):
    def __init__(s, seed=1): super().__init__(MATS, seed); s.amp = []
    def lathe(s, profile, mat, sides=8, *a, **k):
        q = list(profile) # les profils doux sont arrondis, les arêtes franches gardées
        if max(r for z, r in q) > .1:
            for tour in range(2 if len(q) < 7 else 1):
                n = [q[0]]
                for A, B, C in zip(q, q[1:], q[2:]):
                    u, v = Vector((B[0] - A[0], B[1] - A[1])), Vector((C[0] - B[0], C[1] - B[1]))
                    if u.length > .03 and v.length > .03 and u.angle(v) < 1.15 and B[1] > 1e-6: f = min(.25, .6 * min(u.length, v.length)); n += [tuple(B[i] - u[i] * .25 for i in (0, 1)), tuple(B[i] + v[i] * .25 for i in (0, 1))]
                    else: n.append(B)
                q = n + [q[-1]]
        return super().lathe(q, mat, {5: 10, 6: 12, 7: 16, 8: 18}.get(sides, sides * 2 if sides <= 12 else sides + 10), *a, **k)
    def tube(s, points, radius, mat, sides=6, smooth=1): return super().tube(points, radius, mat, sides + 3, max(2, smooth * 2) if len(points) > 2 else 1)
AMP = {}
def roche(w, p, r, m, *a, **k):
    vs = sphere(w, p, r, m, 9, .8, 8); f = w.rand(0, 9); c = Vector(p)
    for v in vs: d = v.co - c; l = d.length; v.co = c + d * (1 + .13 * math.sin(d.x / r * 2.6 + f) + .1 * math.sin(d.y / r * 3.1 + f * 2) + .07 * math.sin(d.z / r * 4 + f))
    return vs
P.rock = roche
def anneau(w, R0, r, m, rot, pos): vs = w.tube([(math.cos(k / 24 * 6.2832) * R0, math.sin(k / 24 * 6.2832) * R0, 0) for k in range(25)], r, m, 4, .5); return w.move(vs, rot, pos)
def fin(w, nom): AMP[nom] = w.amp; o, r = w.build(nom, 'Foire'); OBJ.append(o); return o
B8 = lambda r, z0, z1, n=4: [(z0 + (z1 - z0) * i / n, r * math.sin(math.pi * (0.06 + 0.88 * i / n))) for i in range(n + 1)]
def boule(w, p, r, m, s=8): return w.lathe([(-r * math.cos(math.pi * i / 6), r * math.sin(math.pi * i / 6) if 0 < i < 6 else 0) for i in range(7)] if r > .07 else [(-r, 0), (-r * .7, r * .72), (0, r), (r * .7, r * .72), (r, 0)], m, s, pos=p)
def ampoule(w, p, m='Lamp', r=.07): w.amp.append([round(p[0], 3), round(p[2], 3), round(-p[1], 3), r, dict(MATS)[m]]); return boule(w, p, r, m, 6)
def jupe(w, n, r0, z0, r1, z1, mats, ep=.07, pos=(0, 0, 0), creux=0.0, seg=3, tour=0.0):
    """Toile tendue en panneaux alternés, légèrement creusée entre les mâts."""
    for k in range(n):
        a0, a1 = 2 * math.pi * k / n + tour, 2 * math.pi * (k + 1) / n + tour
        m = w.mark(); rangs = []
        for i in range(seg + 1):
            t = i / seg; r = r0 + (r1 - r0) * t - creux * math.sin(math.pi * t); z = z0 + (z1 - z0) * t - creux * .6 * math.sin(math.pi * t)
            r = max(r, .03); rangs.append([w.bm.verts.new((math.cos(a) * rr + pos[0], math.sin(a) * rr + pos[1], zz + pos[2])) for a, rr, zz in ((a0, r, z), (a1, r, z), (a1, max(.015, r - ep), z - ep * .6), (a0, max(.015, r - ep), z - ep * .6))])
        for X, Y in zip(rangs, rangs[1:]): R.bridge(w.bm, X, Y)
        w.bm.faces.new(list(reversed(rangs[0]))); w.bm.faces.new(rangs[-1]); w.paint(w.since(m)[1], mats[k % len(mats)])
def feston(w, n, r, z, mats, h=.42, pos=(0, 0, 0), tour=0.0):
    for k in range(n):
        a = 2 * math.pi * (k + .5) / n + tour; l = 2 * math.pi * r / n
        m = w.mark(); pts = [(-l * .5, 0), (-l * .5, -h * .55), (-l * .22, -h), (l * .22, -h), (l * .5, -h * .55), (l * .5, 0)]
        av = [w.bm.verts.new((x, .035, y)) for x, y in pts]; ar = [w.bm.verts.new((x, -.035, y)) for x, y in pts]
        R.bridge(w.bm, av, ar); w.bm.faces.new(av[::-1]); w.bm.faces.new(ar); vs, fs = w.since(m); w.paint(fs, mats[k % len(mats)])
        w.move(vs, (0, 0, math.degrees(a) + 90), (math.cos(a) * r + pos[0], math.sin(a) * r + pos[1], z + pos[2]))
def fanion(w, p, h, mat, m2='Iron'):
    w.cylinder((p[0], p[1], p[2] + h / 2), .035, h, m2, 5); boule(w, (p[0], p[1], p[2] + h), .08, 'Gold', 6)
    w.prism([(0, 0), (0, .42), (.75, .16)], -.02, .02, mat) and None
    vs = list(w.bm.verts)[-6:]
    for v in vs: v.co += Vector((p[0], p[1] + .03, p[2] + h - .5))

def sphere(w, p, r, m, s=9, ec=1.0, n=7): return w.lathe([(-r * ec * math.cos(math.pi * i / n), r * math.sin(math.pi * i / n) if 0 < i < n else 0) for i in range(n + 1)], m, s, pos=p)
def houppier(w, c, r, mats, n=7, sec=None):
    x, y, z = c; sphere(w, (x, y, z), r * .8, mats[1], 9, .85)
    for k in range(n): a = k / n * 6.283 + w.rand(-.2, .2); h = w.rand(-.35, .5); q = r * .62; sphere(w, (x + math.cos(a) * q, y + math.sin(a) * q, z + h * r), r * w.rand(.42, .58), mats[0] if h < -.1 else mats[1] if h < .28 else mats[2], 8, .9, 6)
    sphere(w, (x + .05, y, z + r * .55), r * .5, mats[2], 8, .85, 6)
    if sec: [P.leaf(w, (x + math.cos(k * 2.4) * r * 1.02, y + math.sin(k * 2.4) * r * 1.02, z + w.rand(-.4, .5) * r), (math.cos(k * 2.4), math.sin(k * 2.4), .4), .34, .2, .03, sec) for k in range(5)]
# ---------- Manège ----------
w = At(3)
w.lathe([(0, 5.15), (.16, 5.15), (.16, 4.95), (.34, 4.9)], 'RedD', 20); w.lathe([(.34, 4.75), (.42, 4.75)], 'Plank', 20)
for k in range(20): a = k / 20 * 6.283; ampoule(w, (math.cos(a) * 5.06, math.sin(a) * 5.06, .26), ['Lamp', 'LampR'][k % 2], .085)
fin(w, 'manege_socle')
w = At(4)
w.lathe([(.42, 1.0), (.7, 1.0), (.7, .8), (3.5, .72), (3.5, .95), (3.8, 1.05)], 'Cream', 10)
for k in range(10):
    a = (k + .5) / 10 * 6.283; c, s = math.cos(a), math.sin(a); w.box((c * .74, s * .74, 2.1), (.08, .3, 1.9), ['Teal', 'Pink'][k % 2], .03, (0, 0, math.degrees(a))); w.box((c * .78, s * .78, 2.1), (.07, .16, 1.1), 'Gold', .02, (0, 0, math.degrees(a)))
jupe(w, 20, 5.35, 4.35, .25, 6.3, ['Red', 'Cream'], .12, creux=.35, seg=4); feston(w, 20, 5.3, 4.5, ['Yellow', 'Blue'], .62); w.lathe([(4.36, 5.42), (4.52, 5.46), (4.62, 5.36)], 'Gold', 20)
w.lathe([(6.15, .5), (6.35, .55), (6.5, .3), (6.8, .42), (7.0, .3), (7.3, 0)], 'Gold', 8); fanion(w, (0, 0, 7.1), 1.1, 'Blue')
for k in range(40): a = k / 40 * 6.283; ampoule(w, (math.cos(a) * 5.5, math.sin(a) * 5.5, 4.5), ['Lamp', 'LampP', 'Lamp', 'LampB'][k % 4], .075)
for k in range(8): a = k / 8 * 6.283; w.cylinder((math.cos(a) * 3.8, math.sin(a) * 3.8, 2.35), .05, 3.9, 'Gold', 6)
fin(w, 'manege_toit')
for i, (robe, crin, selle) in enumerate([('White', 'Pink', 'Blue'), ('Yellow', 'RedD', 'Teal'), ('Teal', 'Cream', 'Red')]):
    w = At(10 + i) # cheval trapu, regard vers +Y
    w.box((0, 0, 0), (.5, 1.15, .52), robe, .13, taper=.9); w.box((0, .62, .42), (.34, .4, .85), robe, .09, (-24, 0, 0), .8); w.box((0, .95, .82), (.32, .62, .34), robe, .08, (-18, 0, 0)); w.box((0, 1.24, .7), (.27, .2, .26), 'Blush', .05, (-18, 0, 0))
    for x in (-.1, .1): w.box((x, .74, 1.06), (.09, .09, .2), robe, .02, taper=.4); boule(w, (x * 1.65, 1.0, .9), .05, 'Ink', 6)
    for k in range(4): w.box((0, .5 - k * .07, .98 - k * .22), (.12, .2, .26), crin, .03, (25, 0, 0))
    w.box((0, .0, .27), (.54, .5, .12), selle, .05); w.box((0, -.2, .38), (.44, .12, .2), selle, .04); w.box((0, 0, .05), (.56, .16, .5), 'Gold', .02)
    for (x, y, rx) in [(-.17, .42, -38), (.17, .42, 18), (-.17, -.42, 30), (.17, -.42, -18)]: w.box((x, y + math.sin(math.radians(rx)) * .3, -.48), (.15, .17, .62), robe, .04, (rx, 0, 0)); w.box((x, y + math.sin(math.radians(rx)) * .6, -.8), (.19, .22, .14), 'Ink', .04, (rx, 0, 0))
    w.tube([(0, -.55, .15), (0, -.8, .1), (0, -.85, -.35)], .1, crin, 5, 2); fin(w, f'cheval{i}')

# ---------- Grande roue ----------
w = At(5)
for k in range(9): w.box((-2.4 + k * .6, 0, .3), (.57, 4.2, .14), ['Plank', 'Wood'][k % 2], .03)
w.box((0, 0, .12), (5.2, 4, .24), 'DarkWood', .1)
for y in (-1.55, 1.55):
    for s in (-1, 1): w.bar((s * 2.5, y * 1.15, .3), (0, y, 7.2), (.3, .26), 'Blue', .06); w.bar((s * 1.65, y * 1.1, 2.6), (-s * 1.15, y * 1.06, 4.0), (.16, .12), 'BlueD', .03)
    w.lathe([(-.16, .5), (.16, .5)], 'Yellow', 10, (90, 0, 0), (0, y, 7.2)); w.lathe([(-.22, .2), (.22, .2)], 'Red', 8, (90, 0, 0), (0, y, 7.2))
w.box((2.1, -1.6, .95), (.8, .7, 1.2), 'Red', .08); w.box((2.1, -1.6, 1.65), (.95, .85, .16), 'Cream', .06); ampoule(w, (2.1, -1.6, 1.83), 'LampG', .12)
for k in range(3): w.box((-2.2 - .25 * k, -1.2, .28 - k * .1), (.3, 1, .12), 'Wood', .02)
fin(w, 'roue_socle')
w = At(6); N = 10
for y in (-.95, .95):
    for r, e, m in ((6, .2, 'Red'), (3.6, .12, 'Cream')):
        for k in range(20): a0, a1 = k / 20 * 6.283, (k + 1) / 20 * 6.283; w.bar((math.cos(a0) * r, y, math.sin(a0) * r), (math.cos(a1) * r, y, math.sin(a1) * r), (e, e), m, .03, .04)
    for k in range(N): a = k / N * 6.283; w.bar((math.cos(a) * .4, y, math.sin(a) * .4), (math.cos(a) * 5.95, y, math.sin(a) * 5.95), (.15, .15), 'Cream', .03); w.lathe([(-.1, .24), (.1, .24)], 'Yellow', 8, (90, 0, 0), (math.cos(a) * 6, y, math.sin(a) * 6))
    for k in range(30): a = (k + .5) / 30 * 6.283; ampoule(w, (math.cos(a) * 6, y * 1.16, math.sin(a) * 6), ['Lamp', 'LampR', 'LampB'][k % 3], .09)
    for k in range(N): a = k / N * 6.283; [ampoule(w, (math.cos(a) * q, y * 1.12, math.sin(a) * q), 'Lamp', .06) for q in (1.6, 2.6, 4.7)]
for k in range(N): a = k / N * 6.283; w.bar((math.cos(a) * 6, -1, math.sin(a) * 6), (math.cos(a) * 6, 1, math.sin(a) * 6), (.11, .11), 'Iron', .02)
w.lathe([(-1.4, .34), (1.4, .34)], 'Iron', 8, (90, 0, 0)); fin(w, 'roue_jante')
for i, (c, d) in enumerate([('Yellow', 'Red'), ('Teal', 'Cream'), ('Pink', 'Purple')]):
    w = At(20 + i); w.box((0, 0, -1.25), (1.5, 1.25, .7), c, .22, taper=1.12); w.box((0, 0, -.93), (1.72, 1.45, .13), d, .24); w.box((0, 0, -1.63), (1.1, .9, .12), d, .15)
    for x in (-.68, .68): w.cylinder((x, 0, -.45), .045, .95, 'Iron', 5)
    jupe(w, 8, .98, -.1, .05, .34, [d, 'Cream'], .07); ampoule(w, (0, 0, -.22), 'Lamp', .1); fin(w, f'nacelle{i}')

# ---------- Clocher ----------
w = At(7); mur = w.box((0, 0, 4.5), (3.7, 3.7, 9), 'Cream', .35)
for s in range(4):
    vs = w.stones(-1.75, 1.75, 0, 1.15, .3, ['Stone', 'StoneL', 'StoneD'], y=-1.88, rows=2, size=.62)
    for x in (-1.7,):
        for k in range(9): vs |= w.box((x + (.1 if k % 2 else 0), -1.78, 1.5 + k * .85), (.62 if k % 2 else .42, .26, .42), ['Stone', 'StoneL', 'StoneD'][k % 3], .05, (0, w.rand(-2, 2), 0))
    if s: vs |= w.box((0, -1.82, 5.4), (.95, .2, 1.5), 'StoneD', .1) | w.box((0, -1.87, 5.4), (.6, .2, 1.15), 'Navy', .06)
    vs |= w.box((0, -1.95, 8.95), (4.35, .34, .34), 'Stone', .06, segments=3)
    w.move(vs, (0, 0, 90 * s))
for s in (0, 2): # horloges
    vs = w.lathe([(-.1, .95), (.1, .95)], 'RedD', 12, (90, 0, 0), (0, -1.88, 7.4)) | w.lathe([(-.05, .78), (.12, .78)], 'Lamp', 12, (90, 0, 0), (0, -1.92, 7.4)) | w.box((0, -2.06, 7.65), (.09, .05, .6), 'Ink') | w.box((.17, -2.06, 7.4), (.42, .05, .09), 'Ink'); w.move(vs, (0, 0, 90 * s))
w.box((0, -1.85, 1.35), (1.75, .3, 2.7), 'StoneD', .2); w.planks(-.65, .65, .1, 2.45, .16, 'Wood', .3, y=-2.02, mats=['Wood', 'DarkWood']); [w.box((0, -2.12, z), (1.2, .06, .13), 'Iron', .02) for z in (.6, 1.9)]; boule(w, (.42, -2.15, 1.25), .08, 'Gold', 6); w.box((0, -2.3, .1), (2.1, .8, .2), 'Stone', .08)
[w.box((x * 1.62, y * 1.62, 10.5), (.5, .5, 3), 'Cream', .1) for x in (-1, 1) for y in (-1, 1)]; w.box((0, 0, 12), (4.1, 4.1, .35), 'Stone', .2); w.box((0, 0, 11.75), (.2, 3.4, .22), 'DarkWood')
for k in range(7): # flèche en rangs de tuiles
    r0, z0 = 2.75 - k * .37 - .1 * math.sin(k), 12.1 + k * .72
    for j in range(8): a = (j + .5 + (k % 2) * .5) / 8 * 6.283; ra = max(.2, r0 * .88); w.box((math.cos(a) * ra, math.sin(a) * ra, z0 + .35), (.13, 2 * max(.22, r0) * .42, .95), ['BlueD', 'Blue', 'Navy'][(j + k) % 3], .03, (0, -27, math.degrees(a)))
w.lathe([(12.1, 2.3), (14.5, 1.15), (17, .05)], 'Navy', 8); w.cylinder((0, 0, 17.4), .05, 1.2, 'Gold', 5); boule(w, (0, 0, 17.1), .2, 'Gold'); w.prism([(-.5, 17.75), (.1, 17.6), (.5, 17.95), (.15, 18.2), (-.2, 17.95)], -.04, .04, 'Gold')
fin(w, 'clocher')
w = At(8); w.lathe([(-1.25, .98), (-1.1, .85), (-.6, .62), (-.15, .5), (0, .2)], 'Gold', 10); w.lathe([(-1.02, .9), (-.92, .84)], 'Wood', 10); boule(w, (0, 0, -1.3), .19, 'Iron'); fin(w, 'cloche_clocher')

# ---------- Fontaine ----------
w = At(9); w.lathe([(0, 2.5), (.2, 2.5), (.2, 2.3), (.55, 2.2), (.55, 2.42), (.78, 2.42), (.78, 2.05), (.5, 2.0)], 'Stone', 12)
for k in range(12): a = (k + .5) / 12 * 6.283; w.box((math.cos(a) * 2.28, math.sin(a) * 2.28, .72), (.42, 1.13, .2), ['StoneL', 'Stone', 'StoneL', 'StoneD'][k % 4], .05, (0, w.rand(-2, 2), math.degrees(a)))
w.lathe([(.62, 2.06), (.64, 2.06)], 'Water', 12); w.lathe([(.5, .6), (.8, .55), (1.0, .3), (1.7, .26), (1.95, .42), (2.1, 1.15), (2.28, 1.2), (2.28, 1.0), (2.2, .98)], 'StoneL', 10); w.lathe([(2.21, .98), (2.23, .98)], 'Water', 10); w.lathe([(2.2, .25), (2.7, .2), (2.85, .34), (2.95, .2)], 'StoneL', 8)
# petit poisson cracheur
w.lathe([(2.9, .1), (3.1, .3), (3.4, .33), (3.7, .18), (3.8, .22)], 'Gold', 8); [boule(w, (x, -.22, 3.45), .06, 'Ink', 6) for x in (-.14, .14)]; w.box((0, .3, 3.2), (.06, .35, .4), 'Orange', .01, (20, 0, 0)); fin(w, 'fontaine')

# ---------- Caravane ----------
w = At(11); c = w.box((0, 0, 1.55), (4.4, 2.1, 1.0), 'Teal', .3); w.box((0, 0, 2.35), (4.34, 2.04, .9), 'Cream', .3, taper=.94); w.box((0, 0, 2.88), (4.2, 2.0, .2), 'Teal', .35, taper=.86); w.box((0, 0, 1.98), (4.5, 2.16, .12), 'Red', .3); w.box((0, 0, 1.0), (4.1, 1.9, .2), 'Iron', .2)
def fen(x, l, h=.7): w.box((x, -1.06, 2.3), (l + .24, .14, h + .24), 'White', .05); w.box((x, -1.1, 2.3), (l, .12, h), 'Lamp', .03); w.box((x, -1.17, 2.3), (.07, .05, h), 'White'); w.box((x, -1.2, 1.88), (l + .4, .3, .1), 'Red', .03)
fen(-1.1, 1.0); fen(1.65, .6)
w.box((.55, -1.04, 1.75), (.86, .14, 1.62), 'Red', .08); w.box((.55, -1.1, 2.2), (.5, .1, .5), 'Lamp', .1); boule(w, (.85, -1.15, 1.65), .06, 'Gold', 6); w.box((.55, -1.4, .55), (.9, .55, .14), 'Wood', .04); w.box((.55, -1.75, .28), (.9, .5, .14), 'Wood', .04)
for k in range(7): w.box((-2.0 + k * .3, -1.45, 2.9 - .0), (.29, .95, .07), ['Red', 'Cream'][k % 2], .02, (20, 0, 0))
for x in (-1.0, 1.15):
    for y in (-.95, .95): w.lathe([(-.16, .42), (-.1, .5), (.1, .5), (.16, .42)], 'Ink', 12, (90, 0, 0), (x, y, .5)); w.lathe([(-.19, .22), (.19, .22)], 'Cream', 8, (90, 0, 0), (x, y, .5))
w.bar((2.1, 0, .95), (3.0, 0, .7), (.14, .14), 'Iron'); w.cylinder((2.95, 0, .4), .05, .8, 'Iron', 5); w.cylinder((-1.5, .4, 3.2), .13, .6, 'Iron', 7); w.lathe([(3.5, .24), (3.62, .24), (3.72, 0)], 'Iron', 7, pos=(-1.5, .4, 0))
w.box((-1.35, -1.55, .42), (1.1, .5, .12), 'Plank', .04); [w.box((x, -1.55, .2), (.1, .4, .4), 'Wood') for x in (-1.75, -.95)]; w.box((-1.55, -1.55, .7), (.6, .26, .4), 'Red', .06); [w.lathe([(-.03, .13), (.03, .13)], 'Cream', 8, (90, 0, 0), (-1.7 + i * .3, -1.69, .68)) for i in range(2)]; w.tube([(-1.3, -1.5, .9), (-1.15, -1.5, 1.35)], .015, 'Iron', 4)
for k in range(9): ampoule(w, (-2.1 + k * .52, -1.12, 2.78 - .12 * math.sin(math.pi * (k % 3) / 2)), ['LampR', 'Lamp', 'LampB', 'LampG'][k % 4], .06)
A.potted_plant and w.move(A.potted_plant(w, .22, .4, 6), pos=(1.75, -1.45, 0)); fin(w, 'caravane')

# ---------- Groupe électrogène, niche, chien ----------
w = At(12); w.box((0, 0, .95), (2.1, 1.15, 1.0), 'Yellow', .16, taper=.95); w.box((0, 0, 1.5), (2.2, 1.25, .14), 'Iron', .16); w.box((0, 0, .42), (2.3, 1.25, .16), 'Iron', .1); [w.box((-.72 + k * .2, -.59, .95), (.09, .08, .62), 'Ink', .01) for k in range(5)]; w.box((.62, -.6, 1.05), (.55, .08, .42), 'Cream', .04); ampoule(w, (.5, -.67, 1.12), 'LampG', .06); ampoule(w, (.74, -.67, 1.12), 'LampR', .06)
for x in (-.75, .75):
    for y in (-.62, .62): w.lathe([(-.1, .34), (.1, .34)], 'Ink', 10, (90, 0, 0), (x, y, .34)); w.lathe([(-.13, .14), (.13, .14)], 'Cream', 8, (90, 0, 0), (x, y, .34))
w.tube([(.8, .2, 1.5), (.8, .2, 2.0), (1.0, .2, 2.25)], .09, 'StoneD', 7, 3); w.tube([(-1.05, 0, .6), (-1.6, -.3, .06), (-2.2, .2, .05), (-2.7, -.1, .05)], .05, 'Ink', 5, 3); fin(w, 'groupe')
w = At(13); corps = w.planks(-.75, .75, 0, 1.0, .12, 'Wood', .3, y=-.2, mats=['Wood', 'Plank']) | w.box((0, .55, .5), (1.5, 1.4, 1.0), 'Wood', .05); w.prism([(-.75, 1.0), (.75, 1.0), (0, 1.75)], -.14, 1.2, 'Wood')
g = [v for v in w.bm.verts if v not in corps]; [setattr(v, 'co', Vector((v.co.y, v.co.x, v.co.z))) for v in g]
w.lathe([(-.1, .42), (.1, .42)], 'DarkWood', 10, (90, 0, 0), (0, -.25, .5)); w.lathe([(-.12, .34), (.12, .34)], 'Ink', 10, (90, 0, 0), (0, -.26, .48)); w.box((0, -.28, 1.22), (.62, .07, .24), 'Cream', .04)
t = w.roof(1.7, 1.0, .95, ['Red', 'RedD'], (.42, .5, .07), curl=.1); w.move(t, (0, 0, 90), (0, .5, .92)); w.lathe([(0, .26), (.12, .3), (.12, .22), (.06, .2)], 'Blue', 8, pos=(1.05, -.5, 0)); fin(w, 'niche')
w = At(14) # chien assis, museau vers -Y
w.box((0, .1, .42), (.46, .62, .62), 'Plank', .14, (18, 0, 0), .8); w.box((0, -.12, .42), (.3, .2, .5), 'Cream', .08, (8, 0, 0)); w.box((0, -.15, .95), (.52, .5, .46), 'Plank', .13); w.box((0, -.45, .86), (.3, .28, .24), 'Cream', .07); boule(w, (0, -.6, .93), .07, 'Ink', 6)
for x in (-1, 1): boule(w, (x * .14, -.41, 1.04), .05, 'Ink', 6); w.box((x * .3, -.1, .95), (.12, .28, .42), 'Wood', .04, (0, x * 14, 0)); w.box((x * .15, -.25, .15), (.15, .22, .3), 'Cream', .05); w.box((x * .24, .25, .1), (.2, .42, .2), 'Plank', .07)
w.box((0, -.1, .72), (.44, .42, .09), 'Red', .12); w.tube([(0, .42, .2), (0, .65, .35), (0, .68, .6)], .07, 'Wood', 5, 3); fin(w, 'chien')

# ---------- Tentes et stands ----------
for i, (a, b, c) in enumerate([('Red', 'Cream', 'Yellow'), ('Blue', 'White', 'Pink'), ('Purple', 'Yellow', 'Teal')]):
    w = At(30 + i); jupe(w, 16, 2.45, 2.15, 2.62, 0, [a, b], .08, seg=1); jupe(w, 16, 2.85, 2.1, .12, 4.3, [b, a], .1, creux=.38, seg=4); feston(w, 16, 2.82, 2.2, [c, c, b], .46); w.lathe([(4.2, .2), (4.45, .24), (4.6, 0)], 'Gold', 8); fanion(w, (0, 0, 4.45), 1.05, c)
    for s in (-1, 1): # rideaux ouverts
        w.box((s * .55, -2.62, 1.0), (.5, .2, 2.0), c, .07, (0, s * 8, 0), .6); w.box((s * .62, -2.74, 1.0), (.46, .12, .13), 'Gold', .03)
    w.box((0, -2.5, .95), (1.0, .16, 1.9), 'Ink', .1, taper=.7)
    for k in range(8): an = (k + .5) / 8 * 6.283; p = (math.cos(an) * 3.15, math.sin(an) * 3.15); w.bar((p[0], p[1], .02), (math.cos(an) * 2.8, math.sin(an) * 2.8, 2.1), (.035, .035), 'Cream', 0.005); w.box((p[0], p[1], .1), (.1, .1, .3), 'Wood', .02, (w.rand(-15, 15), 0, 0))
    for k in range(16): an = k / 16 * 6.283; ampoule(w, (math.cos(an) * 2.92, math.sin(an) * 2.92, 2.24), ['Lamp', 'LampP'][k % 2], .06)
    fin(w, f'tente{i}')
def stand(w, a, b):
    w.planks(-1.6, 1.6, 0, 1.0, .12, 'Wood', .36, y=-.8, mats=[a, b]); w.box((0, -.75, 1.05), (3.5, .62, .13), 'Plank', .05, segments=3); w.box((0, .72, 1.35), (3.2, .13, 2.7), 'DarkWood', .04)
    for x in (-1.55, 1.55): w.box((x, -.8, 1.45), (.15, .15, 2.9), 'Wood', .03); w.box((x, 0, .75), (.1, 1.5, 1.5), a, .02); w.box((x, .65, 1.45), (.15, .15, 2.9), 'Wood', .03)
    for k in range(9): vs = w.box((0, 0, 0), (.4, 2.2, .09), [a, 'Cream'][k % 2], .02); w.move(vs, (9, 0, 0), (-1.6 + k * .4, -.15, 2.95)); vs = w.box((-1.6 + k * .4, -1.25, 2.6), (.39, .08, .36), [a, 'Cream'][k % 2], .12)
    w.box((0, -.95, 3.35), (2.5, .16, .62), b, .12, (-6, 0, 0)); w.box((0, -1.04, 3.35), (2.2, .08, .4), 'Cream', .08, (-6, 0, 0))
    for k in range(9): ampoule(w, (-1.6 + k * .4, -1.3, 2.42), ['Lamp', 'LampR', 'LampG'][k % 3], .07)
def texte(w, t, taille, c, mat, lmax):
    cu = bpy.data.curves.new('t', 'FONT'); cu.body = t; cu.font = bpy.data.fonts.load(ICI + '/bungee.ttf'); cu.size = taille; cu.align_x = 'CENTER'; cu.extrude = .03; cu.resolution_u = 1; o = bpy.data.objects.new('t', cu); bpy.context.scene.collection.objects.link(o); me = o.evaluated_get(bpy.context.evaluated_depsgraph_get()).to_mesh(); m = w.mark(); w.bm.from_mesh(me); vs, fs = w.since(m); e = min(1, lmax / max(v.co.x for v in vs)); w.paint(fs, mat)
    for v in vs: v.co.x *= e; v.co.y *= e
    w.move(vs, (84, 0, 0), c); bpy.data.objects.remove(o)
w = At(40); stand(w, 'Red', 'Yellow'); texte(w, 'TIR', .42, (0, -1.11, 3.2), 'RedD', .95) # chamboule-tout
for r in range(3):
    for k in range(3 - r): w.lathe([(0, .13), (.3, .13)], ['Blue', 'Teal', 'Yellow'][(r + k) % 3], 8, pos=(-.3 + (k + r * .5) * .3, .3, 1.15 + r * .31))
w.box((0, .3, 1.1), (1.3, .4, .1), 'Plank'); [boule(w, (-1.1 + k * .24, -.7, 1.2), .09, ['Red', 'Cream', 'Blue'][k % 3], 6) for k in range(4)]
for k in range(3): # peluches
    x = -1.05 + k * 1.05; m = ['Pink', 'Plank', 'LampB'][k] if k < 2 else 'Teal'; boule(w, (x, .5, 2.0), .23, m); boule(w, (x, .42, 2.36), .18, m); [boule(w, (x + s * .13, .42, 2.52), .07, m, 6) for s in (-1, 1)]; [boule(w, (x + s * .06, .25, 2.4), .025, 'Ink', 5) for s in (-1, 1)]
[w.box((0, 0, 0), (.01, .01, .01), 'Cream') and None for _ in ()]; fin(w, 'stand0')
w = At(41); stand(w, 'Pink', 'Teal'); texte(w, 'BARBE À PAPA', .42, (0, -1.11, 3.24), 'RedD', .98) # barbe à papa
w.lathe([(1.12, .5), (1.4, .55), (1.4, .48), (1.25, .4)], 'StoneL', 10, pos=(-.7, -.1, 0)); w.lathe([(1.25, .2), (1.45, .36), (1.6, .2)], 'Pink', 8, pos=(-.7, -.1, 0))
for k in range(5): x = .1 + k * .32; w.cylinder((x, -.7, 1.3), .025, .4, 'Cream', 5); w.bush((x, -.7, 1.42), .2, ['Pink', 'White', 'LampB', 'Pink', 'Yellow'][k] if k != 2 else 'Teal')
w.bush((1.45, -.9, 3.2), .42, 'Pink'); w.cylinder((1.45, -.9, 3.05), .05, .5, 'Cream', 5); fin(w, 'stand1')
w = At(42); stand(w, 'Blue', 'Orange'); texte(w, 'CANARDS', .42, (0, -1.11, 3.22), 'BlueD', .98) # pêche aux canards
w.box((0, -.15, 1.1), (2.7, .75, .22), 'BlueD', .1); w.box((0, -.15, 1.2), (2.5, .58, .06), 'Water', .08)
def canard(w, p, e=1.0, tour=0):
    n0 = w.mark(); w.lathe([(-.11, 0), (-.1, .06), (-.07, .125), (.0, .16), (.07, .135), (.11, .07), (.12, 0)], 'Yellow', 11); w.box((0, -.17, .07), (.12, .13, .09), 'Yellow', .03, (30, 0, 0), .5); sphere(w, (0, .09, .18), .1, 'Yellow', 10, 1, 9); w.box((0, .21, .165), (.1, .1, .045), 'Orange', .02); [boule(w, (s * .05, .165, .21), .018, 'Ink', 5) for s in (-1, 1)]
    vs = w.since(n0)[0]
    for v in vs: v.co *= e
    w.move(vs, (0, 0, tour), p)
for k in range(6): canard(w, (-1.05 + k * .42, -.15 + (k % 2) * .16 - .08, 1.3), 1.0, 60 + k * 47)
for k in range(3): w.bar((-.9 + k * .9, -.7, 1.15), (-1.2 + k * .9, -1.1, 2.2), (.035, .035), 'Plank', .005)
fin(w, 'stand2')

# ---------- Végétation ----------
def arbre(nom, seed, mats, h, feuille, n, sec='LeafDry'):
    w = At(seed); pts = [(0, 0, -.1), (.05, 0, h * .3), (-.06, .06, h * .62), (.05, .02, h * .8)]; P.tube_radii(w, pts, [.36, .26, .2, .15], 'Bark', 7); w.lathe([(-.1, .55), (.12, .42), (.35, .28)], 'Bark', 7); bouts = [(0, 0, h + .3, 1.0)]
    for k in range(4): a = k * 1.571 + w.rand(-.3, .3); t = (math.cos(a) * w.rand(.9, 1.2), math.sin(a) * w.rand(.9, 1.2), h + w.rand(-.25, .25)); P.tube_radii(w, P.branch_arc(w, (0, 0, h * .6), t, .18, 3), [.13, .1, .08, .05], 'Bark', 5); bouts.append((*t, w.rand(.72, .9)))
    for x, y, z, r in bouts: houppier(w, (x, y, z), r, mats, 5, sec)
    w.lean(w.bm.verts, 0, h + 1, .12, .06); return fin(w, nom)
arbre('arbre0', 50, ('LeafShadow', 'Leaf', 'LeafLight'), 2.5, .5, 42); arbre('arbre1', 51, ('PineS', 'Pine', 'PineL'), 2.9, .5, 42, 'LeafLight')
w = At(52) # sapin en étages
P.tube_radii(w, [(0, 0, -.1), (0, 0, 1.4)], [.28, .2], 'Bark', 7)
for k in range(4):
    r, z = 1.45 - k * .33, .95 + k * .85
    w.lathe([(z + .05, r * .5), (z + .2, r * .72), (z + 1.15, .05)], ['PineS', 'PineS', 'Pine', 'PineL'][k], 8)
    for j in range(10 - k): a = j / (10 - k) * 6.283 + k * .4; w.box((math.cos(a) * r * .72, math.sin(a) * r * .72, z + .28), (r * .75, .46 - k * .04, .13), ['PineS', 'Pine', 'PineL'][min(2, (j + k) % 3)], .1, (0, 36, math.degrees(a)), 1)
w.lean(w.bm.verts, 0, 4.5, .12, .05); fin(w, 'arbre2')
w = At(53) # grand arbre à carillon
P.tube_radii(w, [(0, 0, -.1), (.1, 0, 1.4), (-.1, .1, 2.8), (0, 0, 3.7)], [.65, .46, .36, .26], 'Bark', 8); w.lathe([(-.1, 1.0), (.14, .75), (.5, .5)], 'Bark', 8); bts = [(0, 0, 5.2, 1.35)]
for k in range(5): a = k * 1.257; t = (math.cos(a) * 2.0, math.sin(a) * 2.0, 4.3 + w.rand(-.2, .4)); P.tube_radii(w, P.branch_arc(w, (0, 0, 2.6), t, .3, 4), [.24, .2, .15, .11, .07], 'Bark', 6); bts.append((*t, 1.1))
for x, y, z, r in bts: houppier(w, (x, y, z), r, ('LeafShadow', 'Flower', 'Pink'), 6, 'LeafLight')
for k in range(10): a = k / 10 * 6.283 + .2; q = 1.2 + (k % 3) * .4; w.cylinder((math.cos(a) * q, math.sin(a) * q, 3.1), .012, 1.0, 'Ink', 4); L = .45 + (k % 4) * .16; w.cylinder((math.cos(a) * q, math.sin(a) * q, 2.6 - L / 2), .06, L, ['Gold', 'StoneL'][k % 2], 6)
for k in range(6): a = k / 6 * 6.283 + .7; w.cylinder((math.cos(a) * 1.75, math.sin(a) * 1.75, 2.95), .012, .9, 'Ink', 4); w.lathe([(2.2, .08), (2.25, .2), (2.5, .2), (2.56, .08)], ['LampR', 'Lamp', 'LampP'][k % 3], 8, pos=(math.cos(a) * 1.75, math.sin(a) * 1.75, 0))
fin(w, 'grand_arbre')
w = At(54) # berge de l'étang
for k in range(30): a = k / 30 * 6.283 + w.rand(-.08, .08); q = 5.35 + w.rand(-.12, .3); P.rock(w, (math.cos(a) * q, math.sin(a) * q, .05), w.rand(.4, .85), ['Stone', 'StoneL', 'StoneD'][k % 3])
for k in range(34):
    a = [0.4, 2.1, 3.6, 5.2][k % 4] + w.rand(-.32, .32); q = 4.75 + w.rand(-.4, .4); x, y = math.cos(a) * q, math.sin(a) * q; h = w.rand(1.1, 1.9); w.bar((x, y, 0), (x + w.rand(-.2, .2), y + w.rand(-.2, .2), h), (.035, .035), 'GreenD', 0)
    if k % 2: w.cylinder((x, y, h * .93), .075, .34, 'DarkWood', 6)
    P.leaf(w, (x + .1, y, h * .42), (1, .3, .1), h * .85, .1, .02, ['Pine', 'Grass'][k % 2], 1.57)
for k in range(9):
    a, q = k * 2.4, 1.2 + (k * .77) % 3; r = w.rand(.34, .58); w.lathe([(.1, r), (.14, r)], ['Green', 'Grass', 'Pine'][k % 3], 9, pos=(math.cos(a) * q, math.sin(a) * q, 0))
    if k % 3 == 0: [w.box((math.cos(a) * q + math.cos(j * 1.047) * .1, math.sin(a) * q + math.sin(j * 1.047) * .1, .25), (.2, .1, .05), 'Pink', .03, (0, -45, math.degrees(j * 1.047))) for j in range(6)]; boule(w, (math.cos(a) * q, math.sin(a) * q, .26), .06, 'Yellow', 6)
for k in range(6): w.box((3.9 + k * .42, 0, .34), (.39, 1.2, .1), ['Plank', 'Wood'][k % 2], .03, (w.rand(-1.5, 1.5), 0, w.rand(-2, 2)))
[w.cylinder((x, y, .25), .1, .9, 'DarkWood', 6) for x in (3.95, 5.3) for y in (-.6, .6)]; fin(w, 'etang')

# ---------- Petits décors ----------
w = At(60)
for (x, y, z, s, r) in [(-.35, 0, .42, .84, 4), (.52, .25, .34, .68, -18), (-.25, .05, 1.13, .58, 24)]:
    w.box((x, y, z), (s, s, s), 'Plank', .04, (0, 0, r))
    for q in (-1, 1): vs = w.box((0, q * s / 2, s * .42), (s * 1.04, .07, s * .16), 'Wood', .02) | w.box((0, q * s / 2, -s * .42), (s * 1.04, .07, s * .16), 'Wood', .02) | w.box((q * s / 2, 0, s * .42), (.07, s * 1.04, s * .16), 'Wood', .02) | w.bar((-s * .4, q * s / 2, -s * .35), (s * .4, q * s / 2, s * .35), (.1, .05), 'Wood', .01); w.move(vs, (0, 0, r), (x, y, z))
[boule(w, (.4 + k * .16, .2 + (k % 2) * .14, .74), .1, ['Red', 'Green', 'Red'][k], 6) for k in range(3)]; w.lathe([(0, .32), (.35, .38), (.7, .32)], 'Wood', 9, pos=(.35, -.55, 0)); [w.lathe([(z, .385), (z + .07, .385)], 'Iron', 9, pos=(.35, -.55, 0)) for z in (.14, .5)]; fin(w, 'caisses')
w = At(61); w.lathe([(0, .3), (.12, .3), (.12, .2), (.4, .13), (.55, .17), (.65, .09), (2.6, .07), (2.75, .13), (2.85, .08), (3.15, .08)], 'Navy', 8); w.lathe([(3.12, .16), (3.2, .22), (3.28, .2)], 'Gold', 8); w.lathe([(3.28, .19), (3.5, .28), (3.75, .27), (3.82, .2)], 'Lamp', 8); w.lathe([(3.8, .36), (3.9, .34), (4.05, .14), (4.2, .07), (4.32, 0)], 'Navy', 8)
w.bar((0, 0, 2.5), (.62, 0, 2.62), (.06, .06), 'Navy'); w.cylinder((.55, 0, 2.48), .02, .2, 'Iron', 4); w.lathe([(2.02, .1), (2.08, .24), (2.36, .26), (2.42, .12)], 'Clay', 8, pos=(.55, 0, 0)); w.bush((.55, 0, 2.3), .26, 'Sage', 7); fin(w, 'lampe')
w = At(62)
for (x, y, z, rx, rz) in [(0, 0, .6, 90, 0), (.2, -1.0, .6, 90, 70)]:
    w.lathe([(-.6, .56), (-.5, .6), (.5, .6), (.6, .56)], 'Hay', 10, (rx, 0, rz), (x, y, z)); [w.lathe([(q, .615), (q + .07, .615)], 'HayD', 10, (rx, 0, rz), (x, y, z)) for q in (-.35, .28)]; [w.lathe([(-.615 * 1, r), (.615, r)], m, 10, (rx, 0, rz), (x, y, z)) for r, m in ((.4, 'HayD'), )]; w.lathe([(-.63, .22), (.63, .22)], 'Hay', 8, (rx, 0, rz), (x, y, z))
fin(w, 'ballot')
w = At(63); [w.box((0, -.28 + k * .2, .5 + .0), (1.7, .16, .08), ['Plank', 'Wood', 'Plank'][k], .02, segments=3) for k in range(3)]; [w.box((0, .33 + k * .06, .78 + k * .2), (1.7, .07, .16), ['Wood', 'Plank'][k], .02, (-12, 0, 0), segments=3) for k in range(2)]
for x in (-.65, .65): w.box((x, -.05, .25), (.1, .62, .5), 'Iron', .02); w.box((x, .36, .75), (.1, .08, .62), 'Iron', .02, (-12, 0, 0))
w.lathe([(.55, .12), (.8, .16)], 'Red', 8, pos=(.5, -.1, 0)); w.bush((.5, -.1, .76), .17, 'Cream'); fin(w, 'banc')
w = At(64); L = 3.06 # panneau de clôture
for k in range(7): x = -L / 2 + (k + .5) * L / 7; h = 1.25 + .16 * math.sin(k * 2.1); w.box((x, 0, h / 2), (.33, .09, h), ['Red', 'Cream'][k % 2], .03, (0, w.rand(-2, 2), 0)); w.box((x, 0, h + .07), (.24, .09, .2), ['Red', 'Cream'][k % 2], .03, (0, 0, 0), .25)
[w.box((0, .1, z), (L + .05, .09, .13), 'Wood', .02, segments=2) for z in (.35, .95)]; w.box((-L / 2, .12, .8), (.17, .17, 1.6), 'DarkWood', .03); boule(w, (-L / 2, .12, 1.68), .14, 'Gold', 7); fin(w, 'cloture')
w = At(65); P.grass_tuft if 0 else None
for k in range(5): P.rock(w, (w.rand(-.5, .5), w.rand(-.4, .4), .02), w.rand(.2, .45), ['Stone', 'StoneL', 'StoneD'][k % 3])
for k in range(7): x, y, h = w.rand(-.6, .6), w.rand(-.5, .5), w.rand(.25, .45); w.bar((x, y, 0), (x + .04, y, h), (.02, .02), 'GreenD', 0); w.lathe([(h, .03), (h + .03, .09), (h + .07, .05)], ['Flower', 'White', 'Yellow', 'Purple'][k % 4], 6, pos=(x, y, 0))
fin(w, 'fleurs')

# ---------- Enseigne de l'accueil ----------
w = At(70); [w.box((x, .1, 2.3), (.32, .32, 4.6), 'DarkWood', .06) for x in (-3.3, 3.3)]; [w.bar((s * 3.3, .2, 2.2), (s * 3.3, 1.5, 0), (.2, .2), 'DarkWood', .04) for s in (-1, 1)]
w.box((0, 0, 4.05), (8.5, .36, 3.0), 'Navy', .55); w.box((0, -.1, 4.05), (8.1, .36, 2.6), 'Red', .45); w.box((0, .0, 5.7), (3.4, .3, .5), 'Yellow', .2); boule(w, (0, -.05, 6.15), .32, 'Gold')
per = []; lx, lz = 4.12, 1.36
for k in range(20): per += [(-lx + .45 + k * (2 * lx - .9) / 19, lz), (-lx + .45 + k * (2 * lx - .9) / 19, -lz)]
for k in range(5): per += [(s * lx, -.9 + k * .45) for s in (-1, 1)]
[ampoule(w, (x, -.27, 4.05 + z), ['Lamp', 'LampP'][i // 2 % 2], .1) for i, (x, z) in enumerate(per)]
for ligne, z, t in (("T'ES OÙ ?", 3.18, 2.75),):
    cu = bpy.data.curves.new('t', 'FONT'); cu.body = ligne; cu.font = bpy.data.fonts.load(ICI + '/bungee.ttf'); cu.size = t; cu.align_x = 'CENTER'; cu.extrude = .17; cu.resolution_u = 2; o = bpy.data.objects.new('t', cu); bpy.context.scene.collection.objects.link(o); dg = bpy.context.evaluated_depsgraph_get(); me = o.evaluated_get(dg).to_mesh(); m = w.mark(); w.bm.from_mesh(me); vs, fs = w.since(m)
    if max(v.co.x for v in vs) > 3.75: e = 3.75 / max(v.co.x for v in vs); [setattr(v, 'co', Vector((v.co.x * e, v.co.y * e, v.co.z))) for v in vs]
    w.paint(fs, 'Lamp'); [w.paint([f], 'Yellow') for f in fs if abs(f.normal.z) < .5]; w.move(vs, (90, 0, 0), (0, -.42, z)); bpy.data.objects.remove(o)
fin(w, 'enseigne')

# ---------- Personnage (regard vers +Y, soit -Z en jeu) ----------
w = At(80); w.lathe([(.36, .4), (.44, .46), (.9, .36), (1.18, .25), (1.24, .16)], 'Teinte', 9); w.lathe([(.34, .43), (.43, .475)], 'TeinteD', 9); [boule(w, (0, .455 - k * .05, .58 + k * .24), .045, 'Gold', 6) for k in range(3)]
w.lathe([(1.12, .28), (1.2, .33), (1.32, .3)], 'Cream', 9); w.box((.2, .3, .95), (.17, .08, .46), 'Cream', .03, (-12, 8, 0)); w.box((0, -.42, .85), (.5, .26, .55), 'DarkWood', .08); w.box((0, -.5, 1.02), (.54, .2, .26), 'Wood', .06)
w.lathe([(1.22, .2), (1.32, .4), (1.6, .46), (1.85, .38), (1.98, .2)], 'Skin', 10); boule(w, (0, .46, 1.55), .085, 'Blush', 7); [boule(w, (s * .19, .4, 1.63), .06, 'Ink', 7) for s in (-1, 1)]; [w.box((s * .19, .405, 1.75), (.13, .06, .035), 'DarkWood', 0, (0, s * 8, 0)) for s in (-1, 1)]; [w.lathe([(-.02, .075), (.02, .06)], 'Blush', 7, (-90, 0, s * -38), (s * .27, .34, 1.47)) for s in (-1, 1)]; w.tube([(-.1, .425, 1.43), (-.05, .445, 1.395), (.05, .445, 1.395), (.1, .425, 1.43)], .02, 'RedD', 5); [boule(w, (s * .46, .0, 1.56), .09, 'Skin', 6) for s in (-1, 1)]
w.lathe([(1.74, .47), (1.92, .5), (1.92, .42)], 'TeinteD', 10); w.lathe([(1.86, .44), (2.05, .39), (2.22, .2), (2.28, .05)], 'Teinte', 10); boule(w, (0, 0, 2.36), .16, 'Cream', 7); fin(w, 'corps')
w = At(81); w.lathe([(-.5, .11), (-.1, .13), (.06, .09)], 'Teinte', 7); w.lathe([(-.53, .12), (-.43, .13)], 'TeinteD', 7); boule(w, (0, 0, -.6), .12, 'Cream', 7); fin(w, 'bras')
w = At(82); w.lathe([(-.34, .12), (.05, .13)], 'Navy', 7); w.box((0, .06, -.38), (.26, .42, .18), 'Boot', .08); w.box((0, .0, -.28), (.25, .26, .14), 'Boot', .06); fin(w, 'jambe')
# Instruments tenus en main (volontairement énormes)
w = At(83); canard(w, (0, .1, .1), 1.7); fin(w, 'inst0')
w = At(84); w.lathe([(-.34, .27), (-.3, .24), (-.05, .17), (.02, .06)], 'Gold', 8); boule(w, (0, 0, -.34), .07, 'Iron', 6); w.tube([(-.1, 0, 0), (-.08, 0, .14), (.08, 0, .14), (.1, 0, 0)], .03, 'RedD', 5, 2); fin(w, 'inst1')
w = At(85); boule(w, (0, -.12, 0), .15, 'RedD'); w.lathe([(0, .05), (.3, .06), (.42, .12), (.55, .27), (.58, .27)], 'Gold', 9, (-90, 0, 0)); fin(w, 'inst2')
w = At(86); w.lathe([(-.1, .13), (0, .2), (.2, .2), (.36, .17), (.42, .05)], 'Wood', 8, pos=(0, .1, 0)); [w.lathe([(0, .095), (.03, .085)], 'Cream', 8, (-90, 0, 0), (s * .085, .27, .26)) for s in (-1, 1)]; [boule(w, (s * .085, .31, .26), .04, 'Ink', 6) for s in (-1, 1)]; w.box((0, .31, .18), (.05, .08, .08), 'Orange', .01, (0, 0, 0), .4); [w.box((s * .12, .1, .44), (.07, .07, .14), 'Wood', .01, (0, s * 15, 0), .3) for s in (-1, 1)]; [w.box((s * .2, .08, .1), (.07, .2, .3), 'DarkWood', .02) for s in (-1, 1)]; fin(w, 'inst3')
w = At(87); w.lathe([(-.1, .06), (.1, .11), (.35, .11), (.46, .06)], 'Blue', 7, (-90, 0, 0)); w.lathe([(0, .07), (.1, .07)], 'Gold', 7, pos=(0, .22, .08)); fin(w, 'inst4')
w = At(88); w.lathe([(-.08, .16), (.08, .16)], 'Red', 10, (0, 90, 0), (0, .12, 0)); w.box((0, .33, .09), (.15, .3, .12), 'Red', .02); w.box((0, .16, .16), (.1, .08, .03), 'Ink'); w.lathe([(-.03, .07), (.03, .07)], 'Gold', 7, (0, 90, 0), (0, -.08, 0)); fin(w, 'inst5')

exec(open(ICI + '/fabrique2.py').read())

# ---------- Export : surfaces lissées, normales de contour, couleur + ombre de contact + lumière propre ----------
random.seed(1); RAYS = []
for k in range(24): u, v = (k + .5) / 24, (k * .618034) % 1; r = math.sqrt(u); RAYS.append((r * math.cos(6.283 * v), r * math.sin(6.283 * v), math.sqrt(1 - u)))
FLOTTE = {'manege_toit', 'cheval0', 'cheval1', 'cheval2', 'roue_jante', 'nacelle0', 'nacelle1', 'nacelle2', 'cloche_clocher', 'bras', 'jambe', 'corps', 'casque', 'machine_roue', 'meduse', 'poisson', 'perle'} | {f'inst{k}' for k in range(6)}
FIN = {o.name for o in OBJ if o.name.startswith(('inst', 'o_', 'm_', 'ctl_')) or o.name in ('bocal', 'billet', 'corps', 'bras', 'jambe', 'chien', 'casque', 'poisson')}
tete, corps, tot, nv = [], bytearray(), 0, 0
HEX = [tuple(int(h[i:i + 2], 16) for i in (1, 3, 5)) for _, h in MATS]
for o in OBJ:
    flotte = o.name in FLOTTE or o.name.startswith(('o_', 'm_', 'ctl_'))
    b = o.modifiers.new('b', 'BEVEL'); b.width = .012 if o.name in FIN else .03; b.segments = 1; b.limit_method = 'ANGLE'; b.angle_limit = math.radians(48); b.use_clamp_overlap = True
    for p in o.data.polygons: p.use_smooth = True
    n = o.modifiers.new('n', 'WEIGHTED_NORMAL'); n.keep_sharp = False; n.weight = 60
    me = o.evaluated_get(bpy.context.evaluated_depsgraph_get()).to_mesh(); me.calc_loop_triangles(); V = [v.co.copy() for v in me.vertices]; CN = [c.vector.copy() for c in me.corner_normals]; bvh = BVHTree.FromPolygons(V, [tuple(t.vertices) for t in me.loop_triangles])
    moy = {} # normale moyenne par position : sert à gonfler la coque du contour sans trou
    for t in me.loop_triangles:
        for i in t.vertices: c = tuple(round(x, 3) for x in V[i]); moy[c] = moy.get(c, Vector()) + t.normal * t.area
    S, idx, memo = {}, [], {}
    for t in me.loop_triangles:
        if t.area < 1e-7: continue
        if not flotte and t.normal.z < -.9 and max(V[i].z for i in t.vertices) < .06: continue
        c = sum((V[i] for i in t.vertices), Vector()) / 3; m = t.material_index; nom = MATS[m][0]; e = EMIS.get(nom, 0)
        for i, l in zip(t.vertices, t.loops):
            n = CN[l]
            if n.dot(t.normal) < .2: n = t.normal
            q = tuple(round(x * 12) for x in n); cle = (i, q); ao = memo.get(cle)
            if ao is None:
                tu = n.cross(Vector((0, 0, 1)) if abs(n.z) < .9 else Vector((1, 0, 0))).normalized(); tv = n.cross(tu); p = V[i].lerp(c, .12) + n * .015; occ = 0
                if not e:
                    for x, y, z in RAYS:
                        d = tu * x + tv * y + n * z; h = bvh.ray_cast(p, d, 1.4); k = (1 - h[3] / 1.4) if h[0] is not None else 0
                        if not flotte and d.z < -.05: u = -p.z / d.z; k = max(k, (1 - u / 1.4) if 0 <= u < 1.4 else 0)
                        occ += k
                ao = memo[cle] = max(40, int(255 * (1 - min(.85, occ / len(RAYS) * 1.2))))
            k = (i, q, m, ao); j = S.get(k)
            if j is None: g = moy[tuple(round(x, 3) for x in V[i])]; g = g.normalized() if g.length > 1e-9 else n; j = S[k] = len(S), (V[i].x, V[i].z, -V[i].y), (n.x, n.z, -n.y), (g.x, g.z, -g.y), (*HEX[m], ao, e, 1 if nom.startswith('Teinte') else 0)
            idx.append(j[0])
    vs = [x[1:] for x in S.values()]; mx = max(max(map(abs, v[0])) for v in vs); tete.append([o.name, len(vs), len(idx), mx / 32000, AMP[o.name]]); tot += len(idx) // 3; nv += len(vs)
    for v in vs: corps += struct.pack('<3h3b3b6B', *(int(round(a / mx * 32000)) for a in v[0]), *(int(round(max(-1, min(1, a)) * 127)) for a in v[1]), *(int(round(a * 127)) for a in v[2]), *v[3])
    for i in idx: corps += struct.pack('<I', i)
    print(o.name, len(idx) // 3)
j = json.dumps(tete).encode(); j += b' ' * ((4 - len(j) % 4) % 4)
open(ICI + '/modeles.bin', 'wb').write(struct.pack('<I', len(j)) + j + corps); print('TOTAL', tot, 'triangles', nv, 'sommets', len(corps) // 1024, 'Ko')
bpy.ops.wm.save_as_mainfile(filepath=ICI + '/foire.blend')
