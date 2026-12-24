/* Pièces partagées entre la maquette calculée et la scène en direct : figurines et voitures.
   pose(geometrie, couleur, x, y, z, rx, ry, rz, groupe) reçoit chaque morceau. */
/* tenue : haut, bas, coupe (v veste, p pull, m manteau, r robe), cheveux, coiffure (c court, l carré, g chignon, q queue, b barbe et crâne ras, h chapeau, k casquette), accessoire */
const GENS=[
 ['#c9493c','#2f3a56','v','#2b1d16','c','sac'],['#3b5bb8','#cdbb98','p','#6b4226','b','lunettes'],['#e3a72f','#3b3f45','r','#2b1d16','g','sacoche'],['#4f8a6d','#5b4635','v','#8c8c88','h','echarpe'],
 ['#6d5a8c','#24304a','m','#c9a15a','l','sacoche'],['#e4dccb','#7a4a35','p','#3a2a22','q','sac'],['#c97b3f','#2c4a4f','m','#2b1d16','k','echarpe'],['#2f6f78','#38332f','p','#b5532d','l','lunettes'],
 ['#d98ba0','#31405f','v','#6b4226','q','sacoche'],['#37443a','#8a7a5e','m','#d8d4ca','h','lunettes'],['#e9c46a','#4a5a78','p','#2b1d16','c','sac'],['#8d3b4a','#2a2a30','r','#c9a15a','l','echarpe'],
 ['#5f86c4','#e2d8c2','v','#2b1d16','k','sac'],['#b9a27e','#3a4a3f','m','#6b4226','g','sacoche']];
const PEAU=['#ecbf9c','#c98d62','#80523a','#f2cdae','#a86f49'];
/* articulations : 0 buste, 1/2 cuisses, 3/4 bras, 5/6 tibias, 7/8 avant-bras, 9 tête */
export const OS=[[0,.42,0],[-.056,.42,0],[.056,.42,0],[-.132,.715,0],[.132,.715,0],[-.058,.225,0],[.058,.225,0],[-.152,.57,0],[.152,.57,0],[0,.79,0]],PARENT=[-1,0,0,0,0,1,2,3,4,0];
export function figure(T,n,pose,o={}){
 const[haut,bas,coupe,chev,tete,acc]=o.tenue||GENS[n%GENS.length],peau=PEAU[(n*3+1)%5],q=o.leger?7:12,robe=coupe==='r',jambe=robe?peau:bas,cuir='#5a3a28';
 const caps=(r,l)=>new T.CapsuleGeometry(r,l,o.leger?2:4,q),bou=(r,sx=1,sy=1,sz=1)=>{const g=new T.SphereGeometry(r,o.leger?q:q+2,o.leger?q-2:q-2);g.scale(sx,sy,sz);return g},tour=(pts,z=.7)=>{const g=new T.LatheGeometry(pts.map(p=>new T.Vector2(p[0],p[1])),q+4);g.scale(1,1,z);return g};
 for(const k of[-1,1]){const c=k<0?1:2,t=k<0?5:6,b=k<0?3:4,a=k<0?7:8;
  // jambe : cuisse, tibia, chaussure à bout rond avec semelle
  pose(caps(.05,.13),jambe,k*.057,.32,0,0,0,0,c);pose(caps(.041,.13),jambe,k*.058,.14,-.002,0,0,0,t);
  pose(bou(.052,.86,.72,1.45),coupe==='p'?'#efe9dc':'#2a2320',k*.06,.034,.03,0,0,0,t);if(!o.leger)pose(new T.BoxGeometry(.074,.014,.135),coupe==='p'?'#c8c2b4':'#191513',k*.06,.007,.028,0,0,0,t);
  // bras : manche, avant-bras, poignet, main
  pose(caps(.039,.105),haut,k*.143,.64,0,0,0,k*.1,b);pose(caps(.034,.09),haut,k*.154,.51,.004,0,0,k*.03,a);pose(bou(.031,.8,1.25,1),peau,k*.157,.418,.01,0,0,0,a)}
 // buste : taille marquée, épaules rondes ; manteau et robe descendent
 const bas_=robe?[[0,.2],[.165,.2],[.16,.225],[.115,.4]]:coupe==='m'?[[0,.27],[.137,.27],[.135,.29],[.118,.44]]:coupe==='v'?[[0,.375],[.121,.375],[.122,.39],[.114,.45]]:[[0,.385],[.108,.385],[.113,.4],[.11,.45]];
 pose(tour([...bas_,[.1,.53],[.118,.63],[.125,.69],[.108,.745],[.066,.775],[0,.782]]),haut,0,0,0,0,0,0,0);
 if(!robe&&coupe!=='m')pose(tour([[0,.35],[.085,.35],[.106,.38],[.105,.42],[0,.42]]),bas,0,0,0,0,0,0,0);
 if(coupe==='v'||coupe==='m'){const f=new T.CylinderGeometry(.034,.002,.1,3);f.scale(1,1,.3);f.rotateY(Math.PI);pose(f,'#efe9dc',0,.715,.078,-.3,0,0,0);if(!o.leger)for(let i=0;i<3;i++)pose(bou(.0085),'#efe0b8',.018,.6-i*.055,.083,0,0,0,0)}
 if(robe)pose(tour([[.1,.505],[.106,.505],[.107,.535],[.1,.535]]),cuir,0,0,0,0,0,0,0);
 // cou, tête, oreilles, nez, yeux
 pose(new T.CylinderGeometry(.034,.038,.08,q),peau,0,.8,0,0,0,0,9);pose(bou(.1,.9,1.06,.96),peau,0,.905,.004,0,0,0,9);
 for(const k of[-1,1]){pose(bou(.019,.6,1,.9),peau,k*.09,.9,-.004,0,0,0,9);pose(bou(.0125,.9,1.25,.6),'#1d1714',k*.036,.915,.094,0,0,0,9);if(!o.leger)pose(new T.BoxGeometry(.03,.007,.01),chev,k*.037,.942,.093,-.2,0,-k*.12,9)}
 pose(bou(.016,.85,1,1.1),peau,0,.893,.1,0,0,0,9);if(!o.leger)pose(new T.BoxGeometry(.034,.007,.008),'#8d4a3c',0,.862,.092,.2,0,0,9);
 // coiffure
 const cal=(r,sy,dz,inc,ph=.56)=>{const g=new T.SphereGeometry(r,q+4,q-3,0,Math.PI*2,0,Math.PI*ph);g.scale(.95,sy,1.02);pose(g,chev,0,.915,dz,inc,0,0,9)};
 if(o.bonnet){const g=new T.SphereGeometry(.112,q+4,q-3,0,Math.PI*2,0,Math.PI*.5);g.scale(.95,1.08,1);pose(g,o.bonnet,0,.935,-.006,-.14,0,0,9);pose(new T.TorusGeometry(.099,.02,8,q+8),o.bonnet,0,.94,-.004,Math.PI/2-.14,0,0,9);pose(bou(.034),'#fff8ea',0,1.066,-.024,0,0,0,9);pose(bou(.075,1.05,.75,.7),chev,0,.89,-.048,0,0,0,9)}
 else if(tete==='h'){cal(.106,.95,-.012,-.3);pose(new T.CylinderGeometry(.155,.16,.014,q+8),'#4a3a2c',0,.965,-.004,-.06,0,0,9);pose(new T.CylinderGeometry(.088,.1,.085,q+4),'#5a4736',0,1.01,-.007,-.06,0,0,9);pose(new T.CylinderGeometry(.1,.102,.02,q+4),'#c9a25a',0,.982,-.005,-.06,0,0,9)}
 else if(tete==='k'){cal(.105,.9,-.014,-.35,.5);const g=new T.SphereGeometry(.11,q+4,q-4,0,Math.PI*2,0,Math.PI*.5);g.scale(.95,.86,1);pose(g,'#38465e',0,.945,-.004,-.1,0,0,9);pose(new T.CylinderGeometry(.075,.075,.012,q+2),'#38465e',0,.95,.085,.14,0,0,9)}
 else if(tete==='b'){cal(.103,1.03,-.008,-.42,.42);const g=new T.SphereGeometry(.092,q+2,q-3,0,Math.PI*2,Math.PI*.55,Math.PI*.45);g.scale(.92,1.15,1);pose(g,chev,0,.902,.014,-.22,0,0,9)}
 else{cal(.109,1.04,-.012,-.36);pose(bou(.055,1.35,.55,.7),chev,.02,.99,.05,.5,0,-.15,9);
  if(tete==='l'){pose(bou(.1,1.02,1.05,.72),chev,0,.875,-.042,0,0,0,9);for(const k of[-1,1])pose(caps(.024,.07),chev,k*.084,.87,.018,0,0,k*.08,9)}
  if(tete==='g')pose(bou(.05),chev,0,.985,-.105,0,0,0,9);if(tete==='q'){pose(bou(.032),chev,0,.95,-.115,0,0,0,9);pose(caps(.03,.1),chev,0,.87,-.135,.22,0,0,9)}}
 // accessoires
 const ec=o.echarpe||(acc==='echarpe'?['#c22f2a','#2b4fd8','#f0bf45'][n%3]:null);
 if(ec){const g=new T.TorusGeometry(.062,.028,8,q+4);g.scale(1,.9,1);pose(g,ec,0,.785,.004,Math.PI/2,0,0,0);pose(new T.BoxGeometry(.045,.16,.018),ec,.04,.69,.096,-.12,0,.08,0)}
 if(acc==='sac'){const g=caps(.075,.1);g.scale(1,1,.62);pose(g,['#d08b2f','#355e8a','#a8472c'][n%3],0,.62,-.125,0,0,0,0);for(const k of[-1,1])pose(new T.BoxGeometry(.018,.2,.012),'#3a2f28',k*.065,.66,.082,-.1,0,0,0)}
 if(acc==='sacoche'){pose(new T.BoxGeometry(.045,.12,.15),cuir,.15,.4,-.01,0,0,.05,0);const g=new T.TorusGeometry(.185,.007,5,20,Math.PI);g.scale(.72,1,1);pose(g,'#3a2a20',.01,.58,.0,0,1.25,-.62,0)}
 if(acc==='lunettes'&&!o.leger){for(const k of[-1,1])pose(new T.TorusGeometry(.021,.0045,5,14),'#1d1d1f',k*.036,.915,.104,0,0,0,9);pose(new T.BoxGeometry(.03,.005,.005),'#1d1d1f',0,.918,.106,0,0,0,9)}
}
/* postures : angles (x,y,z) par articulation */
export const POSTURES={
 debout:{0:[0,0,.03],1:[-.05,0,-.03],2:[.06,0,.05],3:[.06,0,-.05],4:[-.05,0,.05],7:[-.22,0,0],8:[-.25,0,0],9:[.04,.2,0]},
 parle:{0:[.03,0,-.03],1:[.04,0,-.05],2:[-.06,0,.04],3:[-.3,0,-.12],4:[-.45,0,.12],7:[-1.1,0,.2],8:[-1.55,0,-.25],9:[.02,-.15,.06]},
 hanches:{1:[0,0,-.09],2:[0,0,.09],3:[.3,0,-.75],4:[.3,0,.75],7:[-.5,0,1.35],8:[-.5,0,-1.35],9:[-.12,.1,0]},
 telephone:{0:[.05,0,0],1:[-.04,0,-.02],2:[.05,0,.04],3:[-.1,0,-.06],4:[-.5,0,-.05],7:[-.3,0,0],8:[-1.5,0,-.3],9:[.42,.1,0]},
 montre:{0:[0,.1,0],1:[.06,0,-.05],2:[-.08,0,.05],3:[.05,0,-.08],4:[-1.75,0,.25],7:[-.2,0,0],8:[-.12,0,0],9:[-.18,0,0]},
 assis:{0:[-.06,0,0],1:[-1.5,0,-.08],2:[-1.5,0,.08],5:[1.45,0,0],6:[1.5,0,0],3:[-.55,0,-.08],4:[-.7,0,.08],7:[-1.05,0,.3],8:[-.95,0,-.3],9:[.06,.1,0]},
 croise:{0:[-.12,0,0],1:[-1.45,0,-.05],2:[-1.62,0,-.22],5:[1.4,0,0],6:[1.15,0,0],3:[-.2,0,-.1],4:[-.75,0,.05],7:[-.9,0,.35],8:[-1.2,0,-.35],9:[-.02,-.25,.04]}};
/* figurine figée dans une posture, pour la maquette calculée */
export function figee(T,n,pose,posture,o={}){const M=[],P=POSTURES[posture]||POSTURES.debout;
 OS.forEach((p,i)=>{const a=P[i]||[0,0,0],m=new T.Matrix4().makeRotationFromEuler(new T.Euler(...a)),q=PARENT[i]<0?p:p.map((v,k)=>v-OS[PARENT[i]][k]);m.setPosition(...q);M[i]=PARENT[i]<0?m:M[PARENT[i]].clone().multiply(m)});
 const e=new T.Euler(),l=new T.Matrix4();figure(T,n,(g,c,x,y,z,rx=0,ry=0,rz=0,k=0)=>{l.makeRotationFromEuler(e.set(rx,ry,rz)).setPosition(x-OS[k][0],y-OS[k][1],z-OS[k][2]);g.applyMatrix4(l).applyMatrix4(M[k]);pose(g,c,0,0,0,0,0,0,0)},{leger:true,...o})}
export function voiture(T,couleur,pose){
 const prof=(pts,l,b)=>{const s=new T.Shape();s.moveTo(...pts[0]);for(const p of pts.slice(1))p.length>2?s.quadraticCurveTo(...p):s.lineTo(...p);const g=new T.ExtrudeGeometry(s,{depth:l-2*b,bevelEnabled:true,bevelSize:b,bevelThickness:b,bevelSegments:3,curveSegments:8});g.translate(0,0,-(l-2*b)/2);return g};
 // caisse aux ailes rondes, habitacle, vitres, pare-chocs, phares, roues
 pose(prof([[-.92,.2],[-.95,.36,-.9,.47],[-.72,.53,-.5,.54],[.38,.54],[.78,.52,.9,.42],[.96,.34,.94,.2]],.84,.045),couleur,0,0,0,0,0,0,0);
 pose(prof([[-.62,.53],[-.58,.8,-.36,.84],[.02,.87,.18,.83],[.34,.72,.42,.53]],.72,.05),couleur,0,0,0,0,0,0,0);
 for(const k of[-1,1]){const v=new T.Shape();v.moveTo(-.5,.57);v.quadraticCurveTo(-.46,.77,-.34,.785);v.lineTo(-.1,.79);v.lineTo(-.1,.57);const w=new T.Shape();w.moveTo(-.05,.57);w.lineTo(-.05,.79);w.quadraticCurveTo(.12,.79,.17,.755);w.quadraticCurveTo(.27,.68,.31,.57);for(const q of[v,w]){const g=new T.ExtrudeGeometry(q,{depth:.012,bevelEnabled:false});pose(g,'#53636d',0,0,k>0?.358:-.37,0,0,0,0)}
  for(const x of[-.58,.58]){pose(new T.CylinderGeometry(.185,.185,.12,20),'#25282b',x,.185,k*.375,Math.PI/2,0,0,0);pose(new T.CylinderGeometry(.1,.1,.13,16),'#d8d6cf',x,.185,k*.378,Math.PI/2,0,0,0)}
  const p=new T.SphereGeometry(.062,10,8);p.scale(.5,1,1);pose(p,'#fff3cf',.93,.41,k*.29,0,0,0,0);pose(new T.BoxGeometry(.03,.07,.1),'#b3261e',-.94,.4,k*.3,0,0,0,0)}
 pose(new T.BoxGeometry(.05,.07,.86),'#c9c7c0',.965,.24,0,0,0,0,0);pose(new T.BoxGeometry(.05,.07,.86),'#c9c7c0',-.965,.24,0,0,0,0,0);
 pose(new T.BoxGeometry(.012,.17,.52),'#53636d',.34,.68,0,0,0,.62,0);pose(new T.BoxGeometry(.012,.16,.5),'#53636d',-.6,.69,0,0,0,-.35,0);
}
