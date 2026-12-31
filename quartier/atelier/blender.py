import bpy,json,sys,math,time,numpy as np,random
from mathutils import Vector
A=sys.argv[sys.argv.index('--')+1:] if '--' in sys.argv else sys.argv[1:]
import os
INT=bool(os.environ.get('INTERIEUR'));CUIT='cuit_int' if INT else 'cuit'  # INTERIEUR=1 : cinéma et café
J=json.load(open('int.json' if INT else 'modele.json'));BIN=open('int.bin' if INT else 'modele.bin','rb').read()
bpy.ops.wm.read_factory_settings(use_empty=True);sc=bpy.context.scene
sc.render.engine='CYCLES';sc.cycles.device='CPU';sc.render.threads_mode='AUTO'
lin=lambda h:[(c/12.92 if c<=.04045 else ((c+.055)/1.055)**2.4) for c in (int(h[i:i+2],16)/255 for i in (1,3,5))]
# ---------- matières ----------
def N(t,k,**p):
    n=t.nodes.new(k)
    for a,v in p.items(): setattr(n,a,v)
    return n
def matiere(nom):
    m=bpy.data.materials.new(nom);m.use_nodes=True;t=m.node_tree;t.nodes.clear();L=t.links.new
    out=N(t,'ShaderNodeOutputMaterial');b=N(t,'ShaderNodeBsdfDiffuse');L(b.outputs[0],out.inputs[0])
    at=N(t,'ShaderNodeAttribute',attribute_name='base');geo=N(t,'ShaderNodeNewGeometry');pos=geo.outputs['Position'];col=at.outputs['Color']
    def bruit(s,d=2,vec=None):
        n=N(t,'ShaderNodeTexNoise');n.inputs['Scale'].default_value=s;n.inputs['Detail'].default_value=d;L(vec or pos,n.inputs['Vector']);return n.outputs[0]
    def maths(op,a,b2=None,c=None):
        n=N(t,'ShaderNodeMath',operation=op)
        for i,v in enumerate((a,b2,c)):
            if v is None: continue
            if isinstance(v,(int,float)): n.inputs[i].default_value=v
            else: L(v,n.inputs[i])
        return n.outputs[0]
    def carte(v,a,b2,c,d):
        n=N(t,'ShaderNodeMapRange');n.clamp=True;L(v,n.inputs[0])
        for i,q in enumerate((a,b2,c,d)): n.inputs[i+1].default_value=q
        return n.outputs[0]
    def fois(c,f):
        n=N(t,'ShaderNodeVectorMath',operation='SCALE');L(c,n.inputs[0]);L(f,n.inputs['Scale']);return n.outputs[0]
    def mel(f,a,b2):
        n=N(t,'ShaderNodeMix',data_type='RGBA');L(f,n.inputs[0])
        for i,v in ((6,a),(7,b2)):
            if isinstance(v,(list,tuple)): n.inputs[i].default_value=(*v,1)
            else: L(v,n.inputs[i])
        return n.outputs[2]
    sep=N(t,'ShaderNodeSeparateXYZ');L(pos,sep.inputs[0]);x,y,z=sep.outputs  # repère Blender : z vers le haut
    def plan2(ex=1): # coordonnées de façade (horizontal, vertical)
        c=N(t,'ShaderNodeCombineXYZ');nn=N(t,'ShaderNodeSeparateXYZ');L(geo.outputs['True Normal'],nn.inputs[0]);cote=maths('GREATER_THAN',maths('ABSOLUTE',nn.outputs[0]),.6)
        L(maths('ADD',maths('MULTIPLY',x,maths('SUBTRACT',1,cote)),maths('MULTIPLY',y,cote)),c.inputs[0]);L(z,c.inputs[1]);return c.outputs[0]
    def briques(vec,w,h,joint,sombre,var):
        n=N(t,'ShaderNodeTexBrick');L(vec,n.inputs['Vector']);n.inputs['Scale'].default_value=1;n.inputs['Mortar Size'].default_value=joint;n.inputs['Brick Width'].default_value=w;n.inputs['Row Height'].default_value=h
        n.inputs['Color1'].default_value=(1-var,)*3+(1,);n.inputs['Color2'].default_value=(1+var*.6,)*3+(1,);n.inputs['Mortar'].default_value=(sombre,)*3+(1,)
        r=N(t,'ShaderNodeRGBToBW');L(n.outputs[0],r.inputs[0]);return r.outputs[0]
    bev=N(t,'ShaderNodeBevel',samples=2);bev.inputs[0].default_value=.028
    if nom not in('feuille','pelouse','verre','eteint'): L(bev.outputs[0],b.inputs['Normal'])
    usure=None
    if nom in('peint','vif','toit','brique','pierre','trottoir','bois'):
        d=N(t,'ShaderNodeVectorMath',operation='DOT_PRODUCT');L(bev.outputs[0],d.inputs[0]);L(geo.outputs['True Normal'],d.inputs[1])
        ar=carte(d.outputs['Value'],.985,.80,0,1);usure=maths('MULTIPLY',ar,carte(bruit(2.6,4),.40,.60,.10,.85))
    larg=carte(bruit(.9,3),.3,.7,.93,1.05);fin=carte(bruit(38,3),.3,.7,.955,1.04)
    f=maths('MULTIPLY',larg,fin)
    if nom=='rue': f=maths('MULTIPLY',carte(bruit(55,2),.3,.7,.78,1.18),carte(bruit(.5,4),.3,.7,.88,1.08))
    if nom=='pelouse': f=maths('MULTIPLY',carte(bruit(30,4),.3,.7,.62,1.3),carte(bruit(1.6,2),.3,.7,.86,1.1))
    if nom=='feuille': f=maths('MULTIPLY',carte(bruit(17,4),.32,.68,.55,1.32),carte(bruit(.7,1),.3,.7,.85,1.12))
    if nom=='terre': f=carte(bruit(26,4),.3,.7,.7,1.25)
    if nom=='bois':
        mp=N(t,'ShaderNodeMapping');mp.inputs['Scale'].default_value=(1.2,14,14);L(pos,mp.inputs[0]);f=maths('MULTIPLY',carte(bruit(2.2,4,mp.outputs[0]),.3,.7,.78,1.14),fin)
    if nom=='brique': f=maths('MULTIPLY',f,briques(plan2(),.3,.115,.012,1.2,.16))
    if nom=='pierre': f=maths('MULTIPLY',f,briques(plan2(),.72,.34,.012,.84,.035))
    if nom=='trottoir': f=maths('MULTIPLY',f,briques(pos,1.1,1.1,.016,.86,.03))
    if nom=='toit':
        c=N(t,'ShaderNodeCombineXYZ');L(maths('ADD',x,y),c.inputs[0]);L(z,c.inputs[1]);f=maths('MULTIPLY',f,briques(c.outputs[0],.26,.13,.01,.74,.13))
    if nom=='fer': f=carte(bruit(5,3),.3,.7,.85,1.15)
    if nom=='lisse' or nom=='laque': f=carte(bruit(6,2),.3,.7,.96,1.03)
    c=fois(col,f)
    if nom=='carton':  # tranche ondulée de carton
        nn=N(t,'ShaderNodeSeparateXYZ');L(geo.outputs['True Normal'],nn.inputs[0]);cote=maths('LESS_THAN',maths('ABSOLUTE',nn.outputs[2]),.5)
        h=maths('ADD',x,y);v=maths('MULTIPLY',maths('ADD',z,1.0),1/.35);v=maths('SUBTRACT',maths('FRACT',v),.5)
        on=maths('MULTIPLY',maths('SINE',maths('MULTIPLY',h,13)),.36);e=maths('ABSOLUTE',maths('SUBTRACT',v,on));fl=carte(e,.07,.13,1,0);bo=carte(maths('ABSOLUTE',v),.40,.43,0,1);cl=maths('MAXIMUM',fl,bo)
        ombre=mel(cl,(.12,.066,.03),c);c=mel(cote,c,ombre)
    if usure: c=mel(usure,c,lin('#c89b68'))
    L(c,b.inputs['Color'])
    if nom in('laque',):
        b2=N(t,'ShaderNodeBsdfPrincipled')
    if nom=='verre':
        em=N(t,'ShaderNodeEmission');em.name='lueur';em.inputs[0].default_value=(*lin('#ffb95a'),1);k=maths('MULTIPLY',carte(bruit(.62,1),.36,.64,.5,1.15),N(t,'ShaderNodeValue',name='nuit').outputs[0]);L(k,em.inputs[1])
        ad=N(t,'ShaderNodeAddShader');L(b.outputs[0],ad.inputs[0]);L(em.outputs[0],ad.inputs[1]);L(ad.outputs[0],out.inputs[0]);m.cycles.emission_sampling='NONE'
    return m
NAT={'vitre':'verre'};mats={}
def mat(n):
    n=NAT.get(n,n)
    if n not in mats: mats[n]=matiere(n)
    return mats[n]
# ---------- géométrie ----------
rnd=random.Random(4)
def lire(p):
    v=np.frombuffer(BIN,'<f4',p['nv']*3,p['v']).reshape(-1,3).astype(float);i=np.frombuffer(BIN,'<u4',p['ni'],p['v']+p['nv']*12).reshape(-1,3)
    return np.stack([v[:,0],-v[:,2],v[:,1]],1),i
lots={}
def ajoute(cle,v,f,coul,nat,lisse):
    lots.setdefault(cle,[]).append((v,f,coul,nat,lisse))
def mousse(c,r,g):
    """feuillage de maquettiste : une boule de mousse couverte de petits flocons"""
    import bmesh
    from mathutils import noise
    def ray(d): return 1+.22*noise.noise(d*2.1+Vector((g,0,0)))+.13*noise.noise(d*5+Vector((0,g,0)))
    bm=bmesh.new();bmesh.ops.create_icosphere(bm,subdivisions=2 if r>.3 else 1,radius=1)
    for q in bm.verts: d=q.co.normalized();q.co=d*ray(d)*.93
    v=[q.co[:] for q in bm.verts];f=[[w.index for w in q.verts] for q in bm.faces];bm.free()
    h=random.Random(int(g*1e4)+7);n=int(2700*r*r) if r>.2 else 0
    for k in range(n):
        z=1-2*(k+.5)/n;a=k*2.399963+h.uniform(-.3,.3);d=Vector((math.sqrt(1-z*z)*math.cos(a),math.sqrt(1-z*z)*math.sin(a),z))
        if d.z<-.9: continue
        N_=(d+Vector((h.gauss(0,.38),h.gauss(0,.38),h.gauss(0,.38)+.12))).normalized();u=N_.orthogonal().normalized();w=N_.cross(u);t=h.uniform(0,6.28);u,w=u*math.cos(t)+w*math.sin(t),w*math.cos(t)-u*math.sin(t)
        o=d*(ray(d)*h.uniform(.95,1.08));T_=h.uniform(.066,.108)/r;b=len(v)
        for x,y in((-1,0),(0,-.62),(1,0),(0,.62)): v.append((o+u*x*T_+w*y*T_)[:])
        f+=[[b,b+1,b+2],[b,b+2,b+3]]
    return np.array(v)*r+c,np.array(f)
for k,p in enumerate(J['pieces']):
    v,f=lire(p);lo,hi=v.min(0),v.max(0);ext=np.sort(hi-lo);z=p['zone'];nat=p['nature'];co=lin(p['couleur'])
    if p['type']=='IcosahedronGeometry' and nat=='feuille' and ext[2]>.3:
        v,f=mousse((lo+hi)/2,ext[2]/2*1.02,k*.37);ajoute((z,'fin'),v,f,co,nat,True);continue
    # petites pièces : posées à la main, donc jamais tout à fait droites
    if z!='sol' and ext[2]<2.2 and ext[0]>.02 and p['type']=='BoxGeometry' and nat not in('vitre','eteint','lisse'):
        a=rnd.gauss(0,.006);c=(lo+hi)/2;d=v-c;v=np.stack([d[:,0]*math.cos(a)-d[:,1]*math.sin(a),d[:,0]*math.sin(a)+d[:,1]*math.cos(a),d[:,2]],1)+c
    v=v+np.array([rnd.uniform(-.003,.003) for _ in range(3)])
    n=np.cross(v[f[:,1]]-v[f[:,0]],v[f[:,2]]-v[f[:,0]]);l=np.linalg.norm(n,axis=1);ok=l>1e-9;f=f[ok];n=n[ok]/l[ok][:,None]
    cache=(n[:,1]>2) if INT else (n[:,1]>.7)|(n[:,2]<-.7)
    fin=ext[1]<.105 or (p['type']!='BoxGeometry' and ext[2]<.5) or nat=='lisse' and z!='table'
    if cache.any(): ajoute(('cache','x'),v,f[cache],co,nat,False)
    if (~cache).any(): ajoute((z,'fin' if fin else 'gros'),v,f[~cache],co,nat,p['type'] not in('BoxGeometry','ExtrudeGeometry'))
# la table
T=48.
if not INT: ajoute(('fond','gros'),np.array([[-T,-T,-1.],[T,-T,-1.],[T,T,-1.],[-T,T,-1.]]),np.array([[0,1,2],[0,2,3]]),lin('#9fcde2'),'lisse',False)
objs={}
for cle,l in lots.items():
    vs=[];fs=[];cs=[];ms=[];ls=[];o=0;noms=[]
    for v,f,c,n,s in l:
        # soude les sommets identiques d'une pièce pour lisser les ronds
        u,inv=np.unique(np.round(v,5),axis=0,return_inverse=True);f=inv.reshape(-1)[f];bon=(f[:,0]!=f[:,1])&(f[:,1]!=f[:,2])&(f[:,0]!=f[:,2]);f=f[bon]
        n=NAT.get(n,n)
        if n not in noms: noms.append(n)
        vs.append(u);fs.append(f+o);o+=len(u);cs+=[c]*len(f);ms+=[noms.index(n)]*len(f);ls+=[s]*len(f)
    me=bpy.data.meshes.new('_'.join(cle));V=np.concatenate(vs);F=np.concatenate(fs);me.from_pydata(V.tolist(),[],F.tolist())
    for n in noms: me.materials.append(mat(n))
    me.polygons.foreach_set('material_index',ms);me.polygons.foreach_set('use_smooth',ls)
    a=me.color_attributes.new('base','FLOAT_COLOR','CORNER');a.data.foreach_set('color',np.repeat(np.concatenate([np.array(cs),np.ones((len(cs),1))],1),3,0).ravel())
    if any(ls): 
        try: me.set_sharp_from_angle(angle=math.radians(38))
        except Exception as e: print(e)
        se=me.attributes.get('sharp_edge')
        if se and 'feuille' in noms:
            k=noms.index('feuille');vu=np.zeros(len(me.edges),bool);le=np.empty(len(me.loops),'i4');me.loops.foreach_get('edge_index',le);vu[le.reshape(-1,3)[np.array(ms)==k].ravel()]=True
            x=np.zeros(len(me.edges),bool);se.data.foreach_get('value',x);x[vu]=False;se.data.foreach_set('value',x)
    ob=bpy.data.objects.new('_'.join(cle),me);sc.collection.objects.link(ob);objs[cle]=ob
print({('_'.join(k)):len(o.data.polygons) for k,o in objs.items()},flush=True)
# ---------- lumière ----------
w=bpy.data.worlds.new('w');sc.world=w;w.use_nodes=True;bg=w.node_tree.nodes.get('Background') or w.node_tree.nodes.new('ShaderNodeBackground')
if not any(n.type=='OUTPUT_WORLD' for n in w.node_tree.nodes): w.node_tree.links.new(bg.outputs[0],w.node_tree.nodes.new('ShaderNodeOutputWorld').inputs[0])
sl=bpy.data.lights.new('soleil','SUN');so=bpy.data.objects.new('soleil',sl);sc.collection.objects.link(so);LN=[]
def lampe(pos,e,c,r=.12):
    q=bpy.data.lights.new('l','POINT');q.energy=e;q.color=c;q.shadow_soft_size=r;ob=bpy.data.objects.new('l',q);ob.location=(pos[0],-pos[2],pos[1]);sc.collection.objects.link(ob);LN.append(ob)
chaud=(1,.62,.27)
if INT:
    for q in J['lampes']: lampe(q['p'],q['e'],lin(q['c']),q['r'])
else:
  for x,z in [[-5.9,5.8],[.4,6],[6.9,3],[2.6,11.8],[-8.2,-4.1],[7.1,-4.1],[-10,1.2],[-18.9,-4],[19,-4]]: lampe((x,1.78,z),52,chaud)
  for x,y,z,e in [[-16.6,1.25,9.6,24],[-14.4,1.25,9.7,24],[-12.4,1.25,9.6,24],[-1.6,1.5,-3.4,42],[.7,1.5,-3.2,42],[3,1.5,-3.4,42],[11.4,1.6,-4.3,24],[14.2,1.6,-4.2,24],[17,1.6,-4.3,24],[-2.6,2.9,8.2,46],[-4.2,2.8,9.9,16],[-.9,2.8,9.9,16],[-4.2,2.8,6.6,16],[-.9,2.8,6.8,16],[3.05,1.9,6.9,12],[4.7,1.4,6.7,14],[12.2,3.9,12.1,30],[17,3.9,12.1,30],[14.4,4.6,7,40],[4.2,2,11.7,20],[6.4,2.4,9.9,11],[-16,2.9,-4.4,26],[-12.4,2.9,-4.4,26],[-9.7,2.6,-4.4,18]]: lampe((x,y,z),e*1.25,chaud,.2)
aires=[]
for p in J['plans']:
    if p['type']=='enseigne' or not p['w']>1.9: continue
    q=bpy.data.lights.new('a','AREA');q.shape='RECTANGLE';q.size=p['w'];q.size_y=p['h'];q.energy=p['w']*p['h']*((34 if p['type']=='ecran' else 0) if INT else 5 if p['type']=='ecran' else 2.2);q.color=(1,.86,.72) if p['type']=='ecran' else (.75,.85,1);ob=bpy.data.objects.new('a',q)
    d=Vector((math.sin(p['ry']),-math.cos(p['ry']),0));ob.location=Vector((p['pos'][0],-p['pos'][2],p['pos'][1]))+d*.08;ob.rotation_euler=d.to_track_quat('-Z','Z').to_euler();sc.collection.objects.link(ob);LN.append(ob)
def heure(nuit):
    if INT: bg.inputs[0].default_value=(.45,.5,.75,1);bg.inputs[1].default_value=.09;sl.energy=0;mats['verre'].node_tree.nodes['nuit'].outputs[0].default_value=1.6;return
    if nuit: bg.inputs[0].default_value=(.10,.16,.42,1);bg.inputs[1].default_value=.21;sl.energy=.2;sl.color=(.55,.68,1);sl.angle=.06;d=Vector((-20,10,-28))
    else: bg.inputs[0].default_value=(.80,.90,1,1);bg.inputs[1].default_value=.52;sl.energy=1.95;sl.color=(1,.925,.80);sl.angle=.075;d=Vector((19,17,-27))
    so.rotation_euler=d.to_track_quat('-Z','Y').to_euler()
    for o in LN: o.hide_render=not nuit
    mats['verre'].node_tree.nodes['nuit'].outputs[0].default_value=1.0 if nuit else 0
sc.view_settings.view_transform='Standard';sc.cycles.max_bounces=5;sc.cycles.diffuse_bounces=4;sc.cycles.use_denoising=True;sc.cycles.sample_clamp_indirect=3
if A and A[0]=='vue':
    c=bpy.data.cameras.new('c');co=bpy.data.objects.new('c',c);sc.collection.objects.link(co);sc.camera=co;c.angle=math.radians(34);c.clip_end=500
    def cadre(x,y,z,d,a,e): 
        p=Vector((x+math.sin(a)*math.cos(e)*d,-(z+math.cos(a)*math.cos(e)*d),y+math.sin(e)*d));co.location=p;co.rotation_euler=(Vector((x,-z,y))-p).to_track_quat('-Z','Y').to_euler()
    sc.render.resolution_x=1366;sc.render.resolution_y=768;sc.cycles.samples=int(A[1])
    VU={'cinema':(-18,2.2,-.6,40,.16,.44),'cafe':(18,1.6,-.4,40,-.16,.5),'jeux':(13.6,3.6,-5.5,40,-.86,.4),'tout':(0,1.2,1.5,112,.5,.62),'sabotage':(-14.2,3.4,7.4,38,.34,.36),'films':(.7,4,-5.5,38,-.2,.32),'place':(-.5,1.6,7,34,.4,.5),'archives':(4.2,2,9.7,17,.5,.36)}
    c.angle=2*math.atan(math.tan(math.radians(10))*1366/768)
    for v in A[2:]:
        n,h=v.split(':');heure(h=='nuit');cadre(*VU[n]);sc.render.filepath=f'/tmp/v_{n}_{h}.png';t=time.time();bpy.ops.render.render(write_still=True);print(v,round(time.time()-t),'s',flush=True)

if A and A[0]=='cuire':
    import os
    os.makedirs(CUIT,exist_ok=True);seul=A[1].split(',') if len(A)>1 and A[1]!='-' else None;ech=float(A[2]) if len(A)>2 else 1
    TA={'sol':2560,'fond':768,'table':1024,'outils':1024,'maison':1024,'archives':1024}
    def actif(o):
        bpy.ops.object.select_all(action='DESELECT');o.select_set(True);bpy.context.view_layer.objects.active=o
    # la marge de cuisson ne doit pas voir l'intérieur : rien à faire, faces cachées déjà à part
    for cle,o in objs.items():
        if cle[0]=='cache' or (seul and '_'.join(cle) not in seul): continue
        nom='_'.join(cle);fic=f'{CUIT}/{nom}.npz'
        if os.path.exists(fic) and not seul: continue
        for k_,o_ in objs.items(): o_.hide_render=cle[0]=='sol' and k_[0]=='archives'  # l'ombre du meuble à fiches est dessinée par scene.js
        t0=time.time();me=o.data;actif(o);res=int((2048 if INT else TA.get(cle[0],1536))*ech);im={}
        if cle[1]=='gros':
            me.uv_layers.new(name='uv')
            if cle[0]=='fond': 
                for l,u in zip(me.uv_layers[0].data,[(0,0),(1,0),(1,1),(0,0),(1,1),(0,1)]): l.uv=u
            else:
                bpy.ops.object.mode_set(mode='EDIT');bpy.ops.mesh.select_all(action='SELECT');bpy.ops.uv.smart_project(angle_limit=math.radians(60),island_margin=2.2/res,area_weight=0,correct_aspect=False,scale_to_bounds=False);bpy.ops.object.mode_set(mode='OBJECT')
            uv=np.empty(len(me.loops)*2,'f4');me.uv_layers[0].data.foreach_get('uv',uv);uv=uv.reshape(-1,2);tuv=time.time()-t0
            for h in (('jour',) if INT else ('jour','nuit')):
                heure(h=='nuit');sc.cycles.samples=(48 if INT else 16) if h=='jour' else 24
                i=bpy.data.images.new(nom+h,res,res,float_buffer=False);i.colorspace_settings.name='sRGB';noeuds=[]
                for m in me.materials:
                    n=m.node_tree.nodes.new('ShaderNodeTexImage');n.image=i;m.node_tree.nodes.active=n;noeuds.append((m,n))
                bpy.ops.object.bake(type='COMBINED',pass_filter={'DIRECT','INDIRECT','DIFFUSE','EMIT'},margin=4,margin_type='EXTEND',use_clear=True,target='IMAGE_TEXTURES')
                i.filepath_raw=f'{CUIT}/{nom}_{h}.png';i.file_format='PNG';i.save()
                for m,n in noeuds: m.node_tree.nodes.remove(n)
                bpy.data.images.remove(i)
            don={'uv':uv};print(nom,res,'uv',round(tuv),'s',flush=True)
        else:
            don={}
            for h in (('jour',) if INT else ('jour','nuit')):
                heure(h=='nuit');sc.cycles.samples=(120 if INT else 64) if h=='jour' else 110
                a=me.color_attributes.new('c_'+h,'FLOAT_COLOR','CORNER');me.color_attributes.active_color=a
                bpy.ops.object.bake(type='COMBINED',pass_filter={'DIRECT','INDIRECT','DIFFUSE','EMIT'},target='VERTEX_COLORS')
                c=np.empty(len(me.loops)*4,'f4');me.color_attributes['c_'+h].data.foreach_get('color',c);don[h]=c.reshape(-1,4)[:,:3]
        v=np.empty(len(me.vertices)*3,'f4');me.vertices.foreach_get('co',v);li=np.empty(len(me.loops),'i4');me.loops.foreach_get('vertex_index',li)
        np.savez(fic,v=v.reshape(-1,3),li=li,**don);print('OK',nom,round(time.time()-t0),'s',flush=True)
