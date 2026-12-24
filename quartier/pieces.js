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
/* voitures inventées, esprit années 50. o.type : 0 berline, 1 break à boiseries, 2 fourgonnette ; o.toit : couleur du toit.
   Une peau lissée passe par des sections le long de la voiture, les passages de roues sont découpés dedans.
   Groupes pour pose() : 0 caisse, 1 roues avant, 2 roues arrière (articulations dans AXES). */
export const AXES=[[0,.2,0],[.58,.185,0],[-.58,.185,0]];
export function voiture(T,couleur,pose,o={}){
 const type=o.type||0,van=type===2,brk=type===1,CH='#d9d8d2',VI='#2f3d48',NO='#1c1e21',CR='#efe7d6',toit=o.toit||couleur,R=.216;
 const bo=(x,a,b)=>x<a?a:x>b?b:x,pas=(a,b,x)=>{x=bo((x-a)/(b-a),0,1);return x*x*(3-2*x)},bosse=(x,c,l)=>Math.exp(-(((x-c)/l)**2));
 /* surface à partir d'une grille de points ; ombre : bas de caisse assombri (les voitures en marche n'ont pas de lumière calculée) */
 const peau=(G,ferme,ombre)=>{const n=G.length,m=G[0].length,p=new Float32Array(n*m*3),k=[];G.forEach((l,i)=>l.forEach((v,j)=>p.set(v,(i*m+j)*3)));for(let i=0;i<n-1;i++)for(let j=0;j<m-(ferme?0:1);j++){const a=i*m+j,b=i*m+(j+1)%m,c=a+m,d=b+m;k.push(a,c,b,b,c,d)}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(p,3));g.setIndex(k);g.computeVertexNormals();if(ombre){const c=new Float32Array(n*m*3);for(let i=0;i<n*m;i++)c.fill(.46+.54*pas(.14,.44,p[i*3+1]),i*3,i*3+3);g.setAttribute('color',new T.BufferAttribute(c,3))}return g};
 const tour=(P,s)=>new T.LatheGeometry(P.map(q=>new T.Vector2(...q)),s),boite=(x,y,z)=>new T.BoxGeometry(x,y,z),bille=(r,x=1,y=1,z=1)=>new T.SphereGeometry(r,8,5).scale(x,y,z);
 /* --- caisse --- */
 const X=[-.965,-.955,-.925,-.87];for(const c of[-.58,.58])for(let i=0;i<=7;i++)X.push(c-R*Math.cos(i/7*Math.PI));X.push(-.2,.02,.2,.87,.925,.955,.965);X.sort((a,b)=>a-b);
 const large=x=>.415*Math.pow(Math.max(0,1-Math.pow(Math.abs(x)/.972,15)),.36)+.017*(bosse(x,.6,.2)+bosse(x,-.6,.2));
 const haut=x=>{const f=Math.pow(Math.max(0,1-Math.pow(Math.abs(x)/.985,22)),.5);return .3+(van?(x>.5?.325-.1*pas(.5,.95,x):.325):x>.4?.27-.08*pas(.42,.98,x):x<-.6&&!brk?.262-.09*pas(-.6,-.98,x):.27)*f};
 const G=X.map(x=>{const w=large(x),t=haut(x),e=t-Math.min(.11,(t-.2)*.45);let b=.165+.05*pas(.88,.965,Math.abs(x));for(const c of[-.58,.58]){const d=R*R-(x-c)**2;if(d>1e-9)b=Math.max(b,.185+Math.sqrt(d))}b=Math.min(b,e+.015);
  const av=pas(.4,.62,x)*pas(.97,.86,x)*(van?0:1),l=[];for(let i=0;i<3;i++){const y=b+(e-b)*i/3;l.push([w*(1-.075*((e-y)/.35)**2),y])}
  for(let i=0;i<=7;i++){const a=i/7*Math.PI/2,z=w*Math.pow(Math.cos(a),.6),q=e+(t-e)*Math.pow(Math.sin(a),.6);l.push([Math.max(z,0),q-.026*av*bosse(z,w*.62,.055)+.018*av*bosse(z,0,.13)])}
  return[...l.map(([z,y])=>[x,y,z]),...l.slice(0,-1).reverse().map(([z,y])=>[x,y,-z])]});
 pose(peau(G,false,1),couleur,0,0,0);pose(boite(1.7,.2,.6),NO,0,.28,0);pose(boite(1.5,.05,.7),NO,0,.15,0);
 for(const s of[-1,1]){const l=G[s<0?0:G.length-1],c=new T.BufferGeometry(),p=[s*.968,.33,0],k=[];l.forEach(v=>p.push(...v));for(let j=1;j<=l.length;j++){const q=j%l.length+1;s>0?k.push(0,q,j):k.push(0,j,q)}c.setAttribute('position',new T.Float32BufferAttribute(p,3));c.setIndex(k);c.computeVertexNormals();pose(c,couleur,0,0,0)}
 for(const c of[-.58,.58])for(const k of[-1,1])pose(new T.TorusGeometry(R+.004,.012,4,10,Math.PI),couleur,c,.185,k*(large(c)*.98-.005));
 /* morceau de la peau, décollé vers l'extérieur : boiseries, bas de caisse */
 const flanc=(x0,x1,j0,j1,k,d)=>peau((k>0?G:[...G].reverse()).filter(l=>l[0][0]>=x0&&l[0][0]<=x1).map(l=>{const m=l.length;return Array.from({length:j1-j0+1},(_,j)=>{const v=l[k>0?j0+j:m-1-j0-j];return[v[0],v[1],v[2]+k*d]})}),false);
 /* --- habitacle : anneaux empilés ; vitres sombres, montants et toit par-dessus --- */
 const N=32,nn=van?6.5:4.4,an=(y,a0,a1,b,n=nn,r=0)=>[...Array(N)].map((_,i)=>{const t=i/N*Math.PI*2,c=Math.cos(t),s=Math.sin(t),f=(v,q)=>Math.sign(v)*Math.pow(Math.abs(v),2/n)*q;return[(a0+a1)/2+f(c,(a1-a0)/2+r),y,f(s,b+r)]});
 /* chaque étage : hauteur, arrière, avant, demi-largeur */
 const ET=van?[[.58,-.94,.56,.4],[.7,-.94,.515,.398],[.87,-.935,.43,.385],[.955,-.925,.375,.372]]:brk?[[.545,-.915,.43,.374],[.66,-.91,.355,.361],[.77,-.9,.265,.341],[.835,-.89,.2,.323]]:[[.545,-.72,.43,.374],[.66,-.625,.355,.361],[.77,-.515,.265,.341],[.835,-.43,.19,.323]];
 const etage=y=>{let k=0;while(k<ET.length-2&&ET[k+1][0]<y)k++;const u=(y-ET[k][0])/(ET[k+1][0]-ET[k][0]);return ET[k].map((v,i)=>v+(ET[k+1][i]-v)*u)};
 const tranche=(i0,i1,Y,r)=>peau(Y.map(y=>{const p=etage(y),a=an(y,p[1],p[2],p[3],nn,r),q=[];for(let i=i0;i<=i1;i++)q.push(a[(i+N)%N]);return q}),false),YY=ET.map(e=>e[0]);
 pose(peau(ET.map(e=>an(...e)),true),van?couleur:VI,0,0,0);
 if(van){pose(tranche(-3,3,[.675,.78,.9],.005),VI,0,0,0);pose(boite(.014,.25,.014),couleur,.476,.79,0,0,0,.36);
  for(const s of[1,-1]){pose(boite(.25,.19,.01),VI,.255,.79,s*.394,-s*.09,0,0);pose(boite(.014,.2,.016),couleur,.16,.79,s*.395,-s*.09,0,0);pose(boite(.005,.5,.008),NO,.1,.62,s*.402);for(let i=0;i<6;i++)pose(new T.CapsuleGeometry(.009,.25,1,5),couleur,-.04-i*.145,.765,s*.394,-s*.05,0,0);pose(boite(.07,.014,.018),CH,.17,.6,s*.408);pose(boite(.01,.15,.21),VI,-.943,.8,s*.15)}
  pose(boite(.01,.6,.008),NO,-.947,.6,0);pose(boite(.014,.05,.014),CH,-.955,.6,.03)}
 else{pose(tranche(0,N,[.545,.572],.008),couleur,0,0,0);pose(tranche(0,N,[.572,.581],.011),CH,0,0,0);
  for(const s of[1,-1])for(const[a,b]of brk?[[4,5],[8,8.99],[12,13]]:[[4,5],[8,8.99],[11,13]]){if(b%1){const p=[[0,.572],[0,.835]];pose(boite(.028,.268,.012),couleur,-.13,.703,s*.3535,-s*.19,0,0)}else pose(tranche(s>0?a:-b,s>0?b:-a,YY,.006),brk&&a>8?'#d9b27c':couleur,0,0,0)}
  for(const s of[1,-1]){pose(boite(.005,.34,.008),NO,-.13,.395,s*.4165);pose(boite(.005,.3,.008),NO,.29,.42,s*.4155);pose(boite(.07,.014,.018),CH,-.04,.5,s*.419);if(!brk)pose(boite(.07,.014,.018),CH,-.4,.5,s*.424);
   if(brk){const B='#8a5a32',C='#dcb67f';pose(boite(.028,.25,.014),C,-.52,.703,s*.352,-s*.19,0,0);pose(flanc(-.93,-.19,1,4,s,.006),B,0,0,0);pose(flanc(-.93,-.19,4,5,s,.012),C,0,0,0);for(const x of[-.22,-.4,-.58,-.76])pose(boite(.026,x<-.35&&x>-.8?.1:.2,.014),C,x,x<-.35&&x>-.8?.475:.42,s*(large(x)+.004))}
   else pose(boite(1.24,.013,.012),CH,-.03,.445,s*.424)}
  if(brk){pose(boite(.012,.19,.56),'#8a5a32',-.966,.45,0);for(const y of[.36,.45,.54])pose(boite(.018,.022,.58),'#dcb67f',-.968,y,0)}}
 {const e=ET.at(-1),h=van?.055:.052,L=[[0,.02],[.014,.021],[.45*h,.012],[.78*h,-.035],[.97*h,-.11]].map(([d,r])=>an(e[0]-.004+d,e[1]-r,e[2]+r,e[3]+r,van?6:3.8));L.push(L[0].map(()=>[(e[1]+e[2])/2,e[0]-.004+h*1.05,0]));pose(peau(L,true),toit,0,0,0);
  if(!van)pose(peau([an(e[0]-.007,e[1],e[2],e[3],3.8,.02),an(e[0]+.006,e[1],e[2],e[3],3.8,.026)],true),CH,0,0,0);
  if(van)for(const x of[-.7,-.3,.1])pose(new T.CapsuleGeometry(.009,.6,1,5),CH,x,1.022,0,Math.PI/2,0,0)}
 /* --- roues : pneu, flanc blanc, jante ajourée, enjoliveur --- */
 for(const[i,c]of[[1,.58],[2,-.58]])for(const k of[-1,1]){const z=k*.358,p=(P,h,s)=>pose(tour(P,s),h,c,.185,z,k*Math.PI/2,0,0,i);
  p([[.1,-.05],[.172,-.05],[.185,-.018],[.185,.022],[.172,.052],[.11,.056]],NO,16);p([[.146,.0555],[.117,.0575]],CR,16);p([[.117,.057],[.106,.046],[.088,.034],[.062,.048]],van?CR:couleur,12);p([[.064,.047],[.05,.064],[.024,.073],[0,.075]],CH,12);
  for(let q=0;q<5;q++){const a=q/5*Math.PI*2,g=new T.CircleGeometry(.0125,6);g.scale(1.45,1,1);g.rotateZ(a+Math.PI/2);if(k<0)g.rotateY(Math.PI);pose(g,NO,c+Math.cos(a)*.089*k,.185+Math.sin(a)*.089,z+k*.0365,0,0,0,i)}}
 /* --- avant et arrière --- */
 const yp=van?.455:.43;for(const k of[-1,1]){const ph=(P,h,s)=>pose(tour(P,s),h,.905,yp,k*.285,0,0,-Math.PI/2);ph([[.05,-.1],[.06,-.03],[.06,.004]],couleur,12);ph([[.06,.002],[.066,.012],[.054,.024]],CH,12);ph([[.055,.022],[.04,.036],[0,.043]],'#fff1c4',10);
  pose(bille(.02),'#f0a13a',.945,yp-.105,k*.29);pose(bille(.03,.7,1.35,1),'#b3261e',-.955,.41,k*.3);pose(bille(.022,.6,.9,1.2),CH,.36,.618,k*.408);pose(boite(.01,.05,.01),CH,.365,.592,k*.39,k*.6,0,0)}
 {const f=new T.TorusGeometry(.1,.0125,5,16);f.scale(1.75,.72,1);f.rotateY(Math.PI/2);pose(f,CH,.975,.36,0);const d=new T.CircleGeometry(.1,16);d.scale(1.72,.7,1);d.rotateY(Math.PI/2);pose(d,NO,.973,.36,0);for(let i=-2;i<3;i++)pose(boite(.012,.0085,.335*Math.sqrt(1-(i/3.1)**2)),CH,.98,.36+i*.024,0);pose(boite(.016,.135,.014),CH,.984,.36,0)}
 for(const s of[1,-1]){const l=[];for(let j=0;j<=10;j++){const z=-.41+.082*j,x=s*(1.0-.1*Math.pow(Math.abs(z)/.41,3.2));l.push(Array.from({length:7},(_,a)=>{const t=a/6*Math.PI*2;return[x+Math.cos(t)*.019,.222+Math.sin(t)*.03,z]}))}
  const m=peau(l,false);pose(m,CH,0,0,0);for(const k of[-1,1])pose(new T.CapsuleGeometry(.016,.06,1,6),CH,s*1.018,.237,k*.17)}
 pose(boite(.012,.055,.2),CR,-.978,van?.42:.3,0);pose(boite(.012,.05,.18),CR,1.0,.285,0);
}
