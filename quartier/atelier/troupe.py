import bpy,sys,math,os
from mathutils import Vector
M='/home/claude/jeux/petite-ville/nouveau/personnages/modeles/'
mode=sys.argv[sys.argv.index('--')+1] if '--' in sys.argv else sys.argv[1]
sc=bpy.context.scene
for o in list(bpy.data.objects):bpy.data.objects.remove(o)
def charge(n,h):
    av=set(bpy.data.objects);bpy.ops.import_scene.gltf(filepath=M+n+'.glb');nv=[o for o in bpy.data.objects if o not in av];ms=[o for o in nv if o.type=='MESH']
    r=bpy.data.objects.new(n,None);sc.collection.objects.link(r)
    lo=Vector((1e9,)*3);hi=-lo
    for o in ms:
        for c in o.bound_box:
            w=o.matrix_world@Vector(c);lo=Vector(map(min,lo,w));hi=Vector(map(max,hi,w))
    k=h/(hi.z-lo.z);r.scale=(k,k,k)
    for o in nv:
        if o.parent is None:
            o.parent=r;o.matrix_parent_inverse.identity();o.location=o.location-Vector(((lo.x+hi.x)/2,(lo.y+hi.y)/2,lo.z))
    for o in ms:
        for p in o.data.polygons:p.use_smooth=True
        for m in o.data.materials:
            if m and m.use_nodes:
                b=m.node_tree.nodes.get('Principled BSDF')
                if b:b.inputs['Roughness'].default_value=.72;b.inputs['Metallic'].default_value=0
    import json
    Y=next((v.get('yeux',[]) for v in json.load(open(M+'../personnages.json')).values() if v.get('modele')==n),None)
    if Y is None:Y=json.load(open(M+'../personnages.json')).get({'player':'joueur'}.get(n,n),{}).get('yeux',[])
    for x,y,z,nx,ny,nz,rx,ry in Y:
        bpy.ops.mesh.primitive_uv_sphere_add(segments=24,ring_count=16,radius=1);o=bpy.context.object;bpy.ops.object.shade_smooth()
        N=Vector((nx,-nz,ny*.4)).normalized();q=N.to_track_quat('Y','Z');o.rotation_mode='QUATERNION';o.rotation_quaternion=q;o.scale=(rx*1.1,rx*.5,ry*1.1);o.parent=r;o.location=Vector((x-nx*rx*.3,-(z-nz*rx*.3),y-ny*rx*.3))-Vector(((lo.x+hi.x)/2,(lo.y+hi.y)/2,lo.z))
        m=bpy.data.materials.new('oeil');m.use_nodes=True;b=m.node_tree.nodes['Principled BSDF'];b.inputs['Base Color'].default_value=(.012,.01,.01,1);b.inputs['Roughness'].default_value=.22;o.data.materials.append(m)
    print(n,[round(x,2) for x in lo],[round(x,2) for x in hi],len(ms),flush=True);return r
def studio(fond=(.52,.52,.5)):
    bpy.ops.mesh.primitive_plane_add(size=1);p=bpy.context.object;me=p.data;import bmesh
    bm=bmesh.new();R=2.2;P=[(-6,0)]+[(3.2+R*math.sin(a),R-R*math.cos(a)) for a in [i/10*math.pi/2 for i in range(11)]]+[(5.4,9)];V=[[bm.verts.new((x,y,z)) for y,z in P] for x in(-16,16)]
    for i in range(len(P)-1):bm.faces.new((V[0][i],V[1][i],V[1][i+1],V[0][i+1]))
    bm.to_mesh(me);bm.free()
    for q in me.polygons:q.use_smooth=True
    m=bpy.data.materials.new('fond');m.use_nodes=True;b=m.node_tree.nodes['Principled BSDF'];b.inputs['Base Color'].default_value=(*fond,1);b.inputs['Roughness'].default_value=.95;me.materials.append(m)
    w=bpy.data.worlds.new('w');sc.world=w;w.use_nodes=True;w.node_tree.nodes['Background'].inputs[0].default_value=(.92,.93,.93,1);w.node_tree.nodes['Background'].inputs[1].default_value=.45
    for loc,e,s,c in[((-3.5,-5,5.5),420,3,(1,.95,.88)),((4.5,-4,3.5),120,4,(.95,.97,1)),((0,3.0,5.5),110,4,(1,1,1))]:
        l=bpy.data.lights.new('l','AREA');l.energy=e;l.size=s;l.color=c;o=bpy.data.objects.new('l',l);o.location=loc;o.rotation_euler=(Vector((0,0,.8))-Vector(loc)).to_track_quat('-Z','Y').to_euler();sc.collection.objects.link(o)
def camera(loc,vise,f,w,h):
    c=bpy.data.cameras.new('c');c.lens=f;o=bpy.data.objects.new('c',c);o.location=loc;o.rotation_euler=(Vector(vise)-Vector(loc)).to_track_quat('-Z','Y').to_euler();sc.collection.objects.link(o);sc.camera=o;sc.render.resolution_x=w;sc.render.resolution_y=h
sc.render.engine='CYCLES';sc.cycles.device='CPU';sc.cycles.use_denoising=True;sc.cycles.max_bounces=5;sc.view_settings.view_transform='Standard';sc.view_settings.exposure=-.28;sc.view_settings.gamma=1.02
if mode=='un':
    n=sys.argv[-2];r=charge(n,1.5);studio((.47,.47,.44));camera((0,-7.2,1.02),(0,0,.765),134,int(sys.argv[-1]),int(int(sys.argv[-1])*1200/896));sc.cycles.samples=56
else:
    T=['jones','brodie','sam','tom','rosa','player','maya','pemberton','fiona','leo','thief','okafor'];H=dict(jones=1.72,brodie=1.42,sam=1.6,tom=1.62,rosa=1.42,player=1.55,maya=1.6,pemberton=1.62,fiona=1.6,leo=1.5,thief=1.68,okafor=1.66)
    X=[(-4.6,.1),(-3.75,-.25),(-2.95,.15),(-2.1,-.2),(-1.3,.12),(-.45,-.35),(.42,.05),(1.28,-.25),(2.1,.12),(2.92,-.22),(3.75,.12),(4.6,-.15)]
    for n,(x,y) in zip(T,X):
        r=charge(n,H[n]);r.location=(x,y,0);r.rotation_euler=(0,0,-x*.035)
    studio((.47,.47,.44));camera((0,-15.5,2.0),(0,0,.83),50,int(sys.argv[-1]),int(int(sys.argv[-1])*.36));sc.cycles.samples=56
sc.render.filepath='/tmp/da/'+(mode if mode!='un' else 'un_'+sys.argv[-2])+'.png';sc.render.image_settings.file_format='PNG';bpy.ops.render.render(write_still=True)
