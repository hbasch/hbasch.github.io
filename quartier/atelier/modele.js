/* Modèle du quartier : ne sert qu'à fabriquer la maquette (voir LISEZMOI). Le site charge le résultat, pas ce fichier. */
import{figee,voiture as auto}from'./pieces.js';
export function modele(T,COUL){
const std=(c,o={})=>new T.MeshStandardMaterial({color:c,roughness:1,...o});
const M0={blanc:std(0xf6f5f1),gris:std(0xe1e2e0),rue:std(0x99a5ad),carton:std(0xc9a57a),orange:std(0xff5b1c),bois:std(0xc99a68),ardoise:std(0x8c9fae),creme:std(0xefe6d3),fer:std(0x4a5359),mur:std(0xf0e4cc),toit:std(0x7d92a3),feuille:std(0x86b069),feuille2:std(0x9dc078),pelouse:std(0xb9cf8f),trottoir:std(0xede7da),terre:std(0x9c7a58),fl1:std(0xd8433b),fl2:std(0xf6c945),fl3:std(0xf3a3bf),h1:std(0xd8574a),h2:std(0x3f64c9),h3:std(0xf0bf45),h4:std(0x4f8a6d),h5:std(0x6d5a8c),peau:std(0xe3b48f),
 vitre:new T.MeshBasicMaterial({color:0xb9c9d3}),eteint:new T.MeshBasicMaterial({color:0xaebfca}),trait:new T.LineBasicMaterial({color:0x9aa5ab,transparent:true,opacity:.55})};
const nature={vitre:'vitre',eteint:'eteint',carton:'carton',bois:'bois',fer:'fer',rue:'rue',trottoir:'trottoir',pelouse:'pelouse',terre:'terre',feuille:'feuille',feuille2:'feuille',ardoise:'toit',toit:'toit',orange:'vif'};
const M=M0;for(const k in M){M[k].nature=nature[k]||'peint'}
const G=new T.Group();0;
let cur=G;const zones={};
// matières propres à chaque bâtiment : couleur d'accent (orange), mur, toit
const STYLE={sabotage:{creme:0xf1e3c8,ardoise:0x74899a},films:{mur:0xf4dccb,creme:0xfbf0e2,ardoise:0xb8a49b},jeux:{mur:0xe3e8f4,creme:0xffffff,ardoise:0x9db4e6},rien:{creme:0xf3e3b4},unreal:{mur:0xd7a184,creme:0xf0dcc6,ardoise:0x8d99a2},outils:{creme:0xfff1f4},maison:{creme:0xfbf3df,ardoise:0xc4704d},archives:{}};
const toutes=new Set(Object.values(M));let teinte=['#ff5b1c','#fff'];
const lieu=(id,x,z,f)=>{const g=new T.Group();g.position.set(x,0,z);g.rotation.y=({sabotage:.012,films:-.009,jeux:.011,rien:-.014,unreal:.008,outils:.05,maison:-.03,archives:.02})[id]||0;g.userData.lieu=id;G.add(g);cur=g;const garde={...M},t0=teinte;if(COUL[id]){teinte=COUL[id];M.orange=std(new T.Color(teinte[0]));M.orange.nature='vif';for(const k in STYLE[id]){M[k]=std(STYLE[id][k]);M[k].nature=nature[k]||'peint'}Object.values(M).forEach(m=>toutes.add(m))}f(g);Object.assign(M,garde);teinte=t0;cur=G;if(id)zones[id]=g};
const ajoute=(geo,mat,x,y,z,arete)=>{const m=new T.Mesh(geo,mat);m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;if(arete)m.add(new T.LineSegments(new T.EdgesGeometry(geo,25),M.trait));cur.add(m);return m};
const boite=(w,h,d,x,y,z,mat=M.blanc,a=true)=>ajoute(new T.BoxGeometry(w,h,d),mat,x,y+h/2,z,a);
const prisme=(pts,prof,x,y,z,mat=M.blanc)=>{const s=new T.Shape(pts.map(p=>new T.Vector2(...p)));const g=new T.ExtrudeGeometry(s,{depth:prof,bevelEnabled:false});return ajoute(g,mat,x,y,z,true)};
// fenêtres
let gr=7;const hasard=()=>(gr=(gr*16807)%2147483647)/2147483647;
const pv=new T.PlaneGeometry(1,1);let gr2=11;const hasard2=()=>(gr2=(gr2*16807)%2147483647)/2147483647;
const sousGroupe=(x,y,z,ry,f)=>{const g=new T.Group();g.position.set(x,y,z);g.rotation.y=ry;const p=cur;p.add(g);cur=g;f(g);cur=p;return g};
const plein=(w,h,d,x,y,z,mat=M.blanc)=>{const m=new T.Mesh(new T.BoxGeometry(w,h,d),mat);m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;cur.add(m);return m};
const barre=(p,q,e,mat)=>{const A=new T.Vector3(...p),B=new T.Vector3(...q),d=B.clone().sub(A);const m=new T.Mesh(new T.BoxGeometry(e,d.length(),e),mat);m.position.copy(A).add(B).multiplyScalar(.5);m.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.normalize());m.castShadow=true;cur.add(m)};
// o.v volets, o.b garde-corps, o.on allumée, o.c carreaux (colonnes, rangées)
const fen=(x,y,z,w=.5,h=.8,ry=0,on,o={})=>sousGroupe(x,y,z,ry,()=>{const m=new T.Mesh(pv,(on??hasard()>.38)?M.vitre:M.eteint);m.scale.set(w,h,1);m.position.z=.02;cur.add(m);
 plein(.06,h+.12,.09,-w/2-.03,0,.03);plein(.06,h+.12,.09,w/2+.03,0,.03);plein(w+.24,.08,.15,0,h/2+.05,.05);plein(w+.26,.07,.2,0,-h/2-.05,.07);
 const[cx,cy]=o.c||[2,w>1?1:3];for(let i=1;i<cx;i++)plein(.035,h,.03,-w/2+w*i/cx,0,.025);for(let i=1;i<cy;i++)plein(w,.03,.03,0,-h/2+h*i/cy,.025);
 if(o.v){const l=w*.5;for(const k of[-1,1]){plein(l,h+.06,.05,k*(w/2+l/2+.05),0,.03,M.ardoise);for(let i=0;i<4;i++)plein(l*.8,.03,.03,k*(w/2+l/2+.05),-h*.36+i*h*.24,.065,M.blanc)}}
 if(o.b){plein(w+.2,.035,.035,0,-h/2+.36,.2,M.fer);for(let i=0;i<7;i++)plein(.02,.36,.02,-w/2-.06+i*(w+.12)/6,-h/2+.18,.2,M.fer)}});
const rang=(n,x0,x1,y,z,w,h,o)=>{for(let i=0;i<n;i++)fen(x0+(x1-x0)*(n>1?i/(n-1):.5),y,z,w,h,0,undefined,o)};
const cote=(n,z0,z1,y,x,w,h,o)=>{for(let i=0;i<n;i++)fen(x,y,z0+(z1-z0)*(n>1?i/(n-1):.5),w,h,Math.PI/2,undefined,o)};
const porte=(x,z,w,h,mat=M.bois,ry=0,y=.14)=>sousGroupe(x,y,z,ry,()=>{plein(w+.2,h+.12,.08,0,h/2+.06,.02);plein(w,h,.08,0,h/2,.05,mat);plein(w*.7,h*.34,.03,0,h*.7,.095,M.vitre);plein(w+.36,.1,.4,0,.03,.2,M.gris);plein(.05,.05,.07,w*.36,h*.46,.1,M.fer)});
const balustrade=(x0,x1,y,z)=>{plein(x1-x0,.05,.05,(x0+x1)/2,y+.46,z,M.fer);plein(x1-x0,.03,.03,(x0+x1)/2,y+.08,z,M.fer);const n=Math.round((x1-x0)/.17);for(let i=0;i<=n;i++)plein(.022,.46,.022,x0+(x1-x0)*i/n,y+.23,z,M.fer)};
const cheminee=(x,y,z,h=1,n=3)=>{boite(.34+n*.2,h,.5,x,y,z,M.creme);plein(.44+n*.2,.1,.6,x,y+h,z);for(let i=0;i<n;i++){const c=ajoute(new T.CylinderGeometry(.07,.09,.3,8),M.orange,x+(i-(n-1)/2)*.22,y+h+.18,z,false)}};
// enseignes et images
const repere=(o,x,y,z,ry)=>{const m=new T.Object3D();m.position.set(x,y,z);m.rotation.y=ry;m.userData.plan=o;cur.add(m);return m};
const enseigne=(txt,w,h,x,y,z,ry=0,fond=teinte[0],enc=teinte[1])=>repere({type:'enseigne',txt,w,h,fond,enc},x,y,z,ry);
const image=(p,w,h,x,y,z,ry=0)=>repere({type:p?'image':'ecran',p,w,h},x,y,z,ry);
const P=id=>[...Array(20)].map((_,k)=>({lieu:id,k}));
const arbre=(x,z,s=1)=>{plein(.9*s,.03,.9*s,x,.155,z,M.terre);const t=ajoute(new T.CylinderGeometry(.06*s,.1*s,1*s,8),M.bois,x,.14+.5*s,z,false);for(const[u,v,w,q]of[[0,1.55,0,.66],[.38,1.3,.16,.44],[-.36,1.36,-.12,.46],[.05,1.36,-.36,.42],[-.08,1.25,.38,.4]]){const f=ajoute(new T.IcosahedronGeometry(q*s,1),(q>.6||u<0)?M.feuille:M.feuille2,x+u*s,.14+v*s,z+w*s,false);f.rotation.y=x+u}};
const cm=new Map();const mc=h=>{if(!cm.has(h)){const m=std(new T.Color(h));m.nature='lisse';cm.set(h,m)}return cm.get(h)};
const poseur=(g)=>(geo,h,x,y,z,rx=0,ry=0,rz=0)=>{const m=new T.Mesh(geo,mc(h));m.position.set(x,y,z);m.rotation.set(rx,ry,rz);g.add(m)};
const perso=(n,x,z,ry,p='debout',y=.14)=>{const g=new T.Group();g.position.set(x,y,z);g.rotation.y=ry;cur.add(g);figee(T,n,poseur(g),p)};
const lampes=[];
const reverbere=(x,z)=>{boite(.07,1.9,.07,x,0,z,M.fer,false);boite(.2,.3,.2,x,.1,z,M.fer,false);const b=new T.Mesh(new T.SphereGeometry(.16,12,10),M.vitre);b.position.set(x,1.98,z);cur.add(b);lampes.push([x,z])};

/* socle : plaque de carton, trottoirs, rues */
boite(41,.7,29,0,-1,0,M.carton);boite(41,.3,29,0,-.3,0,M.rue,false).castShadow=false;
const trot=(w,d,x,z)=>{boite(w,.14,d,x,0,z,M.trottoir)};
trot(12.4,10.6,-13.6,-8.6);trot(12.8,10.6,.7,-8.6);trot(11.6,10.6,14.2,-8.6);
trot(10.8,13,-14.4,6.6);trot(15.4,13,.5,6.6);trot(10.3,13,14.8,6.6);
for(let i=0;i<5;i++){const m=boite(.42,.02,1.6,-8.2+0,.01,0,M.blanc,false);m.position.set(-5.9+i*.8,.02,-1.65)}

/* atelier Unreal : usine à toits en dents de scie */
lieu('unreal',-13.6,-8.8,()=>{
 M.mur.nature='brique';boite(10.6,3.5,7.4,0,.14,0,M.mur);plein(10.76,.4,7.56,0,.34,0,M.gris);plein(10.8,.16,7.6,0,3.62,0,M.gris);
 for(let i=0;i<4;i++){const x=-5.3+i*2.65;prisme([[0,0],[2.65,0],[0,1.7]],7.4,x,3.64,-3.7,M.ardoise);
  sousGroupe(x-.02,4.44,0,-Math.PI/2,()=>{const v=new T.Mesh(pv,M.vitre);v.scale.set(6.8,1.3,1);cur.add(v);for(let k=0;k<=8;k++)plein(.06,1.34,.06,-3.4+k*.85,0,.03);plein(6.9,.06,.06,0,0,.03);plein(7,.1,.12,0,.68,.02)});
  for(let k=1;k<5;k++)barre([x+k*.52,3.66+1.7*(1-k*.52/2.65),3.72],[x+k*.52,3.66+1.7*(1-k*.52/2.65),-3.72],.05,M.gris)}
 for(let i=0;i<5;i++)plein(.34,3.4,.2,-5.13+i*2.565,1.85,3.76,M.creme);
 for(let i=0;i<4;i++)plein(.2,3.4,.34,5.34,1.85,-3.5+i*2.33,M.creme);
 ajoute(new T.CylinderGeometry(.36,.52,6.4,18),M.creme,4.2,3.3,-4.5,false);for(const y of[5.2,6.2,6.5])ajoute(new T.CylinderGeometry(.46,.46,.1,18),M.orange,4.2,y,-4.5,false);
 const p=P('unreal');[1,8,5].forEach((k,i)=>{const x=-3.85+i*2.565;plein(2.2,1.9,.1,x,1.85,3.7);image(p[k],2.06,1.74,x,1.85,3.77)});
 plein(2.1,2.3,.1,3.85,1.3,3.72,M.orange);for(let i=0;i<6;i++)plein(2.1,.03,.04,3.85,.45+i*.36,3.79,M.fer);
 enseigne('UNREAL ENGINE',5.8,.66,-1.2,3.2,3.9);cote(3,-2.33,2.33,1.95,5.31,1.3,1.7,{c:[4,4]});
 for(const[x,z,h]of[[4.9,4.6,.7],[4.2,4.75,.5],[2.5,4.5,.6]]){boite(.7,h,.7,x,.14,z,M.bois)}
 barre([5.45,.3,3.4],[5.45,3.6,3.4],.1,M.fer)});
/* cinéma : façade à gradins et nervures */
let ecran;
lieu('films',.7,-9,()=>{
 boite(9.6,6.2,7,0,.14,-.2,M.mur);plein(9.8,.4,7.2,0,.34,-.2,M.gris);boite(10,.3,7.4,0,6.34,-.2);boite(9.2,.25,6.6,0,6.6,-.2,M.ardoise);
 boite(7.4,.75,.7,0,6.6,3.1,M.mur);boite(5.4,.65,.6,0,7.35,3.1,M.mur);boite(3.6,.4,.5,0,8,3.1,M.mur);
 for(const k of[-1,1]){for(let i=0;i<3;i++)boite(.16,6.9-i*.5,.3,k*(4.15+i*.26),.14,3.42,M.creme);}
 boite(8,4,.26,0,2.2,3.35,M.fer);ecran=image(null,7.5,3.52,0,4.24,3.55);plein(7.9,.14,.2,0,6.08,3.5,M.fer);plein(7.9,.14,.2,0,2.4,3.5,M.fer);for(const k of[-1,1])plein(.14,3.8,.2,k*3.88,4.24,3.5,M.fer);
 boite(9.1,.34,2.1,0,1.78,4.2,M.orange);plein(9.2,.07,2.2,0,2.13,4.2);for(let i=0;i<19;i++){const b=new T.Mesh(new T.SphereGeometry(.07,8,6),M.vitre);b.position.set(-4.35+i*.483,1.95,5.27);cur.add(b)}
 for(const x of[-3.9,3.9])ajoute(new T.CylinderGeometry(.1,.1,1.7,10),M.creme,x,.98,5,false);
 plein(3.6,1.16,.12,0,7.52,3.53,M.blanc);enseigne('@0',3.4,.98,0,7.52,3.62);
 for(const x of[-1.15,0,1.15])porte(x,3.33,.86,1.38,M.orange);
 const p=P('films');for(const[k,x]of[[2,-3.1],[0,3.1]]){plein(1.24,1.44,.08,x,1.02,3.33,M.fer);image(p[k],1.1,1.3,x,1.02,3.39)}
 boite(4.2,.1,.9,0,.14,3.9,M.gris);plein(1.5,.03,1.9,0,.17,5,M.orange);for(const k of[-1,1]){for(let i=0;i<3;i++){ajoute(new T.CylinderGeometry(.035,.035,.6,8),M.fl2,k*.95,.44,4.45+i*.7,false);ajoute(new T.SphereGeometry(.06,8,6),M.fl2,k*.95,.76,4.45+i*.7,false)}barre([k*.95,.66,4.45],[k*.95,.66,5.85],.04,M.orange)}
 cote(3,-2.6,2,4.5,4.81,.8,1.3,{c:[2,4]});cote(3,-2.6,2,2.1,4.81,.8,1.3,{c:[2,4]});plein(.1,.1,7,4.84,3.35,-.2);
 boite(1.4,.6,1.1,-2.6,6.85,-1.4,M.gris);ajoute(new T.CylinderGeometry(.32,.32,.4,14),M.gris,2.4,7.05,-1.6,false);
 {const c=[2.1,8.25,-.2];for(const k of[-1,1]){const t=ajoute(new T.TorusGeometry(1.2,.1,8,36),M.fer,c[0],c[1],c[2]+k*.2,false);ajoute(new T.CylinderGeometry(.34,.34,.08,20),M.fer,c[0],c[1],c[2]+k*.2,false).rotation.x=Math.PI/2;for(let i=0;i<5;i++){const a=i/5*Math.PI*2+.3;barre([c[0],c[1],c[2]+k*.2],[c[0]+Math.cos(a)*1.2,c[1]+Math.sin(a)*1.2,c[2]+k*.2],.13,M.fer)}}
 ajoute(new T.CylinderGeometry(.86,.86,.3,32),M.orange,c[0],c[1],c[2],false).rotation.x=Math.PI/2;boite(1.6,.28,.7,c[0],6.85,c[2],M.gris)}});
/* salle de jeux : halle à voûte */
lieu('jeux',14.2,-8.8,()=>{
 boite(8.8,5.2,6.6,0,.14,0,M.mur);plein(9,.4,6.8,0,.34,0,M.gris);plein(9.1,.2,6.9,0,5.36,0,M.creme);
 const vo=ajoute(new T.CylinderGeometry(3.3,3.3,8.66,40,1,false,0,Math.PI),M.ardoise,0,5.44,0,true);vo.rotation.set(0,0,Math.PI/2);
 for(let i=0;i<7;i++){const c=ajoute(new T.TorusGeometry(3.34,.06,6,28,Math.PI),M.blanc,-4.35+i*1.45,5.44,0,false);c.rotation.y=Math.PI/2}
 const p=P('jeux');for(let i=0;i<6;i++){const x=-2.75+(i%3)*2.75,y=4.12-Math.floor(i/3)*2.35;plein(2.42,2.02,.1,x,y,3.3,M.fer);image(p[i],2.26,1.86,x,y,3.37)}
 for(let i=0;i<4;i++)plein(.24,5,.3,-4.12+i*2.75,2.66,3.4,M.creme);
 boite(3.6,1.25,.3,0,5.55,3.35,M.creme);enseigne('@1',3.2,.95,0,6.17,3.52);
 for(let i=0;i<9;i++){const b=new T.Mesh(new T.SphereGeometry(.07,8,6),M.vitre);b.position.set(-1.7+i*.425,6.88,3.4);cur.add(b)}
 porte(4.42,1.6,1,1.8,M.orange,Math.PI/2);cote(2,-2,0,3.8,4.41,.9,1.4,{c:[3,4]});cote(2,-2,0,1.5,4.41,.9,1.4,{c:[3,4]});fen(4.41,3.8,1.9,.9,1.4,Math.PI/2,true,{c:[3,4]});
 for(const[x,o]of[[-3,1],[3,0]]){boite(.7,1.35,.6,x,.14,4.1,o?M.orange:M.creme);const e=new T.Mesh(pv,M.vitre);e.scale.set(.5,.4,1);e.position.set(x,1.15,4.41);cur.add(e);plein(.6,.06,.24,x,.8,4.5,M.fer)}
 // mosaïque en pixels sur le mur aveugle
 {const T_=.255,PX={o:'#f5b91f',v:'#3f8f5f',w:'#2c6b4a',b:'#2b4fd8',c:'#8fb4ee',r:'#d8402c',p:'#e8b892',j:'#f2e7cf',n:'#22304f',m:'#b9763f',s:'#ffffff'};
 ['.................oooo..','................oooooo.','...sss..........oooooo.','..sssss....o....oooooo.','...........o.....oooo..','......rr.....ss........','.....rrrr...ssss.......','.....pppp.o........ccc.','.....pppp.........ccccc','....jjjjjj..mmm..ccbbcc','....jjjjjj.......cbbbbc','.....nnnn...vv..cbbbbbb','.....n..n..vvvv.bbbbbbb','vvvvvvvvvvvvvvvvvvwwwww','wwwwwvvvvwwwwwvvvwwwwww','wwwwwwwwwwwwwwwwwwwwwww'].forEach((l,j)=>[...l].forEach((k,i)=>{if(k!=='.'){const g=T_-.022+hasard2()*.008;plein(.05,g,g,-4.415,4.92-j*T_,-2.8+i*T_,mc(PX[k]))}}))}});
/* immeuble de Sabotage : café au rez-de-chaussée */
/* devanture relevée sur celle du jeu web (sabotage/jouer) : Le Bougnat, lie-de-vin, vitres croisées de papier en 1939 */
lieu('sabotage',-14.6,5.4,()=>{
 const vin=std(0x7a2620),vin2=std(0x5c1a17),ciment=std(0xb09c7c),ecaille=std(0xd9c39a),charbon=std(0x1d1c1e),jute=std(0x9a7d52),papier=std(0xf0e4c4),laiton=std(0xc99a3e),marbre=std(0xf1ece0),tuile=std(0xb8593a);
 vin.nature=vin2.nature='vif';marbre.nature=charbon.nature=papier.nature=laiton.nature='lisse';M.orange=tuile;
 const pierre=std(0xf1e3c8);pierre.nature='pierre';boite(7.6,5.1,6,0,.14,0,pierre);plein(7.68,.95,6.08,0,.6,0,ciment);plein(7.76,.2,6.16,0,.24,0,M.gris);
 plein(7.8,.12,6.2,0,2.36,0);plein(7.74,.08,6.14,0,3.78,0);boite(8,.16,6.4,0,5.24,0);boite(8.2,.1,6.6,0,5.4,0);
 for(let i=0;i<16;i++)plein(.14,.14,.14,-3.75+i*.5,5.16,3.08);
 prisme([[-3.9,0],[3.9,0],[3.05,1.75],[-3.05,1.75]],6,0,5.5,-3,M.ardoise);plein(6.3,.1,6.1,0,7.28,0);
 rang(5,-3,3,3.06,3.01,.52,1,{v:1});rang(5,-3,3,4.42,3.01,.52,.92,{v:1,b:1});
 cote(3,-1.9,1.9,3.06,3.81,.55,1,{v:1});cote(3,-1.9,1.9,4.42,3.81,.55,.92,{v:1,b:1});
 plein(7.6,.09,.5,0,2.44,3.24);balustrade(-3.75,3.75,2.48,3.46);
 for(const x of[-2.2,0,2.2]){boite(.96,1.1,.7,x,5.6,2.7);prisme([[-.62,0],[.62,0],[0,.42]],.85,x,6.7,2.3,M.ardoise);fen(x,6.14,3.06,.5,.74)}
 for(let i=0;i<5;i++){const x=-3+i*1.5;plein(.6,.13,.16,x,2.56,3.36,M.bois);for(let k=0;k<5;k++)ajoute(new T.IcosahedronGeometry(.085,0),k%2?M.fl1:i%2?M.fl3:M.feuille,x-.24+k*.12,2.68,3.38,false)}
 sousGroupe(.9,7.33,1.6,.6,()=>{const q=ajoute(new T.SphereGeometry(.16,10,8),M.fer,0,.16,0,false);q.scale.set(1.5,1,.9);ajoute(new T.SphereGeometry(.11,10,8),M.fer,.24,.32,0,false);for(const k of[-1,1])ajoute(new T.ConeGeometry(.04,.1,4),M.fer,.24,.45,k*.06,false);barre([-.2,.14,0],[-.42,.42,0],.045,M.fer)});
 plein(.5,.75,.05,3.2,.55,4.35,M.fer);plein(.4,.6,.02,3.2,.57,4.385,M.h4);
 cheminee(-2.5,7.2,-1.2,1.1,4);cheminee(2.2,7.2,-1.6,.95,3);
 for(let i=0;i<11;i++){const x=-2.9+i*.58;plein(.035,.05,5.9,x,7.355,0,M.gris)}plein(6.3,.07,.05,0,7.36,3,M.gris);
 boite(1.5,.22,1.1,-.35,7.33,-1.3);{const v=prisme([[-.8,0],[.8,0],[0,.5]],1.16,-.35,7.55,-1.88,M.vitre);for(let i=0;i<5;i++)for(const k of[-1,1])barre([-.35+k*.8,7.56,-1.86+i*.28],[-.35,8.06,-1.86+i*.28],.04,M.fer);barre([-.35,8.07,-1.9],[-.35,8.07,-.7],.05,M.fer)}
 barre([1,7.3,-2.3],[1,9.1,-2.3],.05,M.fer);barre([.45,8.95,-2.3],[1.55,8.95,-2.3],.035,M.fer);for(let i=0;i<5;i++)barre([.5+i*.25,8.95,-2.6+i*.03],[.5+i*.25,8.95,-2-i*.03],.028,M.fer);
 boite(.7,.16,.7,2.3,7.33,1.5,M.fer);
 // devanture
 const BX=[-2.66,-.885,.89,2.665];
 plein(7.5,.56,.2,0,2.06,3.08,vin);plein(7.7,.09,.42,0,2.38,3.16,vin2);plein(7.56,.06,.28,0,1.76,3.12,vin2);
 enseigne('LE BOUGNAT',2.9,.44,0,2.07,3.19,0,'#7a2620','#f6e6c2');enseigne('VINS · CAFÉ',1.75,.26,-2.62,2.07,3.19,0,'#7a2620','#f6e6c2');enseigne('BOIS CHARBONS',1.9,.26,2.6,2.07,3.19,0,'#7a2620','#f6e6c2');
 for(let i=0;i<5;i++){plein(.2,1.62,.24,-3.55+i*1.775,.95,3.1,vin);plein(.26,.12,.3,-3.55+i*1.775,1.68,3.11,vin2);plein(.26,.22,.3,-3.55+i*1.775,.25,3.11,vin2)}
 for(const i of[0,2,3]){const x=BX[i];plein(1.58,.46,.14,x,.37,3.07,vin);for(const u of[-.38,.38])plein(.6,.3,.05,x+u,.38,3.15,vin2);plein(1.6,.05,.24,x,.62,3.12,vin2);
  const v=new T.Mesh(pv,M.vitre);v.scale.set(1.56,1.12,1);v.position.set(x,1.19,3.07);cur.add(v);plein(1.58,.045,.08,x,1.46,3.1,vin);for(const u of[-.26,.26])plein(.04,1.12,.07,x+u,1.19,3.1,vin);
  if(i!==0)for(const u of[-.52,.52])for(const k of[-1,1])barre([x+u-.21,1.04-k*.36,3.088],[x+u+.21,1.04+k*.36,3.088],.03,papier)}
 // porte vitrée, imposte, plaque de rue
 porte(BX[1],3.0,.95,1.3,vin);{const v=new T.Mesh(pv,M.vitre);v.scale.set(1.3,.24,1);v.position.set(BX[1],1.6,3.07);cur.add(v);for(const u of[-.2,.2])plein(.03,.24,.05,BX[1]+u,1.6,3.09,vin)}for(const u of[-1,1])plein(.12,1.4,.1,BX[1]+u*.6,.86,3.06,vin2);
 plein(.84,.36,.04,-3.24,3.72,3.04,M.creme);enseigne('PLACE DU TERTRE',.78,.3,-3.24,3.72,3.075,0,'#23408c','#ffffff');
 // SABOTAGE en lettres sur le balcon
 plein(4.3,.5,.05,0,2.76,3.52,vin2);enseigne('SABOTAGE',4.18,.42,0,2.76,3.56,0,'#5c1a17','#f6e6c2');
 // enduit tombé, gouttière
 for(const[x,y,w,h]of[[-1.5,4.05,.5,.24],[.78,3.62,.4,.3],[2.25,2.62,.44,.22],[-3.72,4.3,.12,.5],[3.62,3.4,.2,.5]])plein(w,h,.02,x,y,3.01,ecaille);
 for(const[z,y,w,h]of[[1.1,3.7,.6,.3],[-2.5,2.7,.5,.34],[2.6,2.5,.4,.4]])plein(.02,h,w,3.81,y,z,ecaille);
 for(const x of[-3.86,3.86])ajoute(new T.CylinderGeometry(.055,.055,4.9,10),M.fer,x,2.7,2.92,false);
 // affiches du jeu sur le pignon
 const p=P('sabotage');plein(.08,1.96,2.96,3.84,1.3,-.9,M.fer);image(p[1],2.8,1.8,3.89,1.3,-.9,Math.PI/2);
 // terrasse : guéridons de marbre, chaises de bistrot
 for(let i=0;i<2;i++){const x=[-2.75,.35][i],z=i?5.1:4.75;ajoute(new T.CylinderGeometry(.33,.33,.05,20),marbre,x,.8,z,false);ajoute(new T.TorusGeometry(.33,.018,6,20),laiton,x,.8,z,false).rotation.x=Math.PI/2;plein(.05,.6,.05,x,.46,z,M.fer);ajoute(new T.CylinderGeometry(.17,.2,.04,14),M.fer,x,.17,z,false);
  for(const k of[-1,1]){ajoute(new T.CylinderGeometry(.17,.17,.04,14),M.bois,x+k*.52,.52,z,false);for(const u of[-.11,.11])for(const w of[-.11,.11])plein(.028,.36,.028,x+k*.52+u,.33,z+w,M.bois);const d=ajoute(new T.TorusGeometry(.15,.02,6,14,Math.PI),M.bois,x+k*.68,.8,z,false);d.rotation.y=Math.PI/2;for(const u of[-.15,.15])plein(.03,.28,.03,x+k*.68,.67,z+u,M.bois)}
  for(const[k,n,q]of[[[-1,8,'assis'],[1,1,'croise']],[[1,10,'croise']]][i])perso(n,x+k*.55,z,-k*Math.PI/2,q,.185);ajoute(new T.CylinderGeometry(.03,.025,.09,8),M.blanc,x+.1,.87,z+.05,false);ajoute(new T.CylinderGeometry(.035,.04,.2,8),M.h4,x-.08,.92,z-.08,false)}
 // Suzanne balaie devant la porte
 {const g=new T.Group();g.position.set(-1.75,.14,3.95);g.rotation.y=.35;cur.add(g);figee(T,0,poseur(g),'parle',{tenue:['#33527a','#33527a','r','#5a3422','g','']})}
 barre([-1.38,.22,4.35],[-1.5,1.3,4.12],.035,M.bois);{const q=ajoute(new T.ConeGeometry(.13,.3,8),jute,-1.36,.3,4.38,false);q.rotation.x=-.2}
 // charrette à bras du charbonnier, sacs de boulets, fagots
 sousGroupe(2.35,.14,4.3,-.3,()=>{plein(1.25,.06,.72,0,.5,0,M.bois);for(const z of[-.35,.35]){plein(1.25,.16,.04,0,.6,z,M.bois);plein(2.1,.05,.05,-.3,.47,z*.8,M.bois)}plein(.04,.2,.72,.61,.6,0,M.bois);barre([-.95,.45,-.2],[-.95,0,-.2],.05,M.bois);barre([-.95,.45,.2],[-.95,0,.2],.05,M.bois);
  for(const z of[-.44,.44]){const r=ajoute(new T.TorusGeometry(.36,.035,8,26),vin2,.12,.38,z,false);for(let i=0;i<5;i++){const a=i*Math.PI/5,c=Math.cos(a)*.35,d=Math.sin(a)*.35;barre([.12-c,.38-d,z],[.12+c,.38+d,z],.028,vin2)}const m=ajoute(new T.CylinderGeometry(.06,.06,.09,10),M.fer,.12,.38,z,false);m.rotation.x=Math.PI/2}
  for(const[x,z,h]of[[-.3,-.14,.42],[.05,.13,.46],[.38,-.1,.42]]){const q=ajoute(new T.SphereGeometry(.21,12,9),jute,x,.53+h/2,z,false);q.scale.set(1,1.15,.85);for(let i=0;i<6;i++)ajoute(new T.DodecahedronGeometry(.062,0),charbon,x+Math.cos(i*2.4)*.09,.55+h+(i%2)*.04,z+Math.sin(i*2.4)*.08,false)}});
 for(const[x,z]of[[3.55,3.42],[3.2,3.36]]){const q=ajoute(new T.SphereGeometry(.2,12,9),jute,x,.36,z,false);q.scale.set(1,1.2,.85);for(let i=0;i<5;i++)ajoute(new T.DodecahedronGeometry(.06,0),charbon,x+Math.cos(i*2.4)*.08,.6+(i%2)*.03,z+Math.sin(i*2.4)*.07,false)}
 // réverbère à lanterne
 {const x=-3.95,z=4.05;ajoute(new T.CylinderGeometry(.15,.19,.3,10),M.fer,x,.29,z,false);ajoute(new T.CylinderGeometry(.045,.075,1.75,10),M.fer,x,1.3,z,false);ajoute(new T.CylinderGeometry(.1,.1,.05,10),M.fer,x,.95,z,false);plein(.4,.035,.035,x,2.02,z,M.fer);const v=ajoute(new T.CylinderGeometry(.17,.1,.32,4),M.vitre,x,2.37,z,false);v.rotation.y=Math.PI/4;for(const a of[-1,1])for(const c of[-1,1])barre([x+a*.07,2.2,z+c*.07],[x+a*.125,2.54,z+c*.125],.022,M.fer);const t=ajoute(new T.ConeGeometry(.21,.17,4),M.fer,x,2.62,z,false);t.rotation.y=Math.PI/4;ajoute(new T.SphereGeometry(.035,8,6),M.fer,x,2.73,z,false)}});
/* place : kiosque des outils, arbres */
lieu('outils',-2.6,8.2,()=>{
 ajoute(new T.CylinderGeometry(1.42,1.5,.22,6),M.gris,0,.25,0,true);ajoute(new T.CylinderGeometry(1.2,1.2,2.2,6),M.creme,0,1.36,0,true);
 ajoute(new T.CylinderGeometry(1.5,1.4,.2,6),M.orange,0,2.5,0,true);ajoute(new T.CylinderGeometry(.35,1.72,.7,6),M.orange,0,2.95,0,true);ajoute(new T.SphereGeometry(.42,16,8,0,Math.PI*2,0,Math.PI/2),M.blanc,0,3.28,0,false);ajoute(new T.ConeGeometry(.07,.6,8),M.fer,0,3.95,0,false);
 for(let i=0;i<6;i++){const a=i*Math.PI/3+Math.PI/6;ajoute(new T.CylinderGeometry(.07,.07,2.2,8),M.fer,Math.sin(a)*1.22,1.36,Math.cos(a)*1.22,false)}
 const p=P('outils');for(const[k,a]of[[0,0],[1,Math.PI/3]])sousGroupe(Math.sin(a)*1.05,1.45,Math.cos(a)*1.05,a,()=>{plein(1.08,1.4,.05,0,0,0,M.fer);image(p[k],.96,1.26,0,0,.04);plein(1.1,.07,.4,0,-.76,.16,M.bois);for(let i=0;i<4;i++)plein(.2,.06,.26,-.36+i*.24,-.7,.17,i%2?M.orange:M.blanc)});
 plein(1.7,.52,.1,0,2.42,1.72);plein(.1,.1,.5,0,2.5,1.45,M.fer);enseigne('@2',1.6,.42,0,2.42,1.78);});
lieu('maison',3.9,4.6,()=>{
 boite(3.4,2.5,3.2,0,.14,0,M.creme);plein(3.56,.26,3.36,0,.27,0,M.gris);prisme([[-1.7,0],[1.7,0],[0,1.45]],3.2,0,2.64,-1.6,M.creme);
 for(const k of[-1,1])for(let i=0;i<1;i++){const t=plein(2.5,.12,3.9,k*1,3.4,0,M.ardoise);t.rotation.z=-k*.707}
 plein(.16,.16,3.95,0,4.2,0,M.orange);cheminee(.95,3.2,-.7,1.15,2);
 porte(-.85,1.61,.7,1.4,M.orange);prisme([[-.62,0],[.62,0],[0,.34]],.6,-.85,1.86,1.62,M.ardoise);
 fen(.7,1.25,1.62,.8,.9,0,true,{v:1});fen(0,3.2,1.62,.5,.55,0,true);cote(2,-.75,.75,1.3,1.71,.55,.9,{v:1});
 enseigne('H. B.',.8,.3,.7,2.12,1.64,0,'#ffffff','#111');
 for(let i=0;i<12;i++)if(i!==3&&i!==4){plein(.1,.5,.05,-2.1+i*.38,.39,2.9)}plein(1.05,.05,.04,-1.68,.45,2.88);plein(2.75,.05,.04,.8,.45,2.88);for(let i=0;i<4;i++)plein(.5,.04,.24,-.85,.16,2+i*.34,M.gris);
 boite(.24,.7,.2,-1.55,.14,3.05,M.orange)});
/* archives à jouer : un meuble à fiches grand comme une maison, deux tiroirs ouverts */
lieu('archives',4.2,9.7,()=>{
 const W=2.7,D=1.75,l1=.14+.24,cadre=std(0x7b4b2a),tir=std(0xb07a48),fond_=std(0x4a2d1a),laiton=std(0xd9ab4c),papier=std(0xf4ecd8),buvard=std(0xe3d3ae);cadre.nature=tir.nature=fond_.nature='bois';laiton.nature='peint';papier.nature=buvard.nature='peint';
 plein(W+.36,.24,D+.36,0,.14+.12,0,M.gris);boite(W,3.1,D,0,l1,0,cadre);plein(W+.16,.14,D+.16,0,l1+.07,0,cadre);
 plein(W+.22,.12,D+.22,0,l1+3.16,0,cadre);plein(W+.08,.1,D+.08,0,l1+3.27,0,tir);
 const c=(W-.24)/4,h=.5,y0=l1+.42;
 for(let j=0;j<5;j++)for(let i=0;i<4;i++){if(j<3&&(i===1||i===2))continue;const x=-W/2+.12+c*(i+.5),y=y0+j*(h+.05),ouv=(i===3&&j===4)?.95:(i===0&&j===1)?.55:0,z=D/2+ouv;
  plein(c-.05,h,.09,x,y,z+.03,tir);plein(c*.52,.17,.03,x,y+.1,z+.085,laiton);plein(c*.44,.115,.03,x,y+.1,z+.093,papier);plein(.2,.05,.1,x,y-.1,z+.11,laiton);
  if(ouv){plein(.05,h*.72,ouv,x-c/2+.06,y-.07,D/2+ouv/2,tir);plein(.05,h*.72,ouv,x+c/2-.06,y-.07,D/2+ouv/2,tir);plein(c-.1,.05,ouv,x,y-h*.4,D/2+ouv/2,fond_);
   const n=Math.round(ouv/.1);for(let k=0;k<n;k++){const haut=(k===3||k===6)?.2:0,m=plein(c-.17,.44+(k%3)*.03,.028,x+(k%2?.012:-.01),y+.05+haut,D/2+.09+k*(ouv-.12)/n,k%4===1?buvard:papier);m.rotation.x=.13;if(k%4===2)plein(.12,.07,.03,x-.14+k%3*.12,y+.33+haut,D/2+.09+k*(ouv-.12)/n,M.orange)}}}
 // la porte prend la place de six tiroirs
 plein(c*2+.02,1.72,.1,0,l1+.98,D/2+.01,fond_);porte(0,D/2+.03,c*1.55,1.5,M.orange,0,l1+.02);
 // marches, échelle de bibliothèque
 plein(1.5,.12,.5,0,.2,D/2+.38,M.gris);
 {const x=-W/2+.34,b=[x,.2,D/2+.98],t=[x,l1+3.2,D/2+.13];for(const k of[-.2,.2])barre([b[0]+k,b[1],b[2]],[t[0]+k,t[1],t[2]],.06,cadre);for(let i=1;i<10;i++){const u=i/10;plein(.4,.035,.06,x,b[1]+(t[1]-b[1])*u,b[2]+(t[2]-b[2])*u,tir)}}
 // sur le toit : un paquet de fiches ficelé
 for(let i=0;i<7;i++){const m=plein(.95,.06,.68,-.62,l1+3.36+i*.063,-.36,i%3?papier:buvard);m.rotation.y=.18+(i%2?.04:-.03)}plein(.05,.47,.72,-.62,l1+3.55,-.36,M.fl1).rotation.y=.18;
 // côté : une affiche, éclairée la nuit ; fenêtre derrière
 plein(.08,1.62,1.26,W/2+.03,l1+1.62,.05,fond_);image({lieu:'archives',k:0},1.12,1.48,W/2+.085,l1+1.62,.05,Math.PI/2);
 for(const k of[-.8,.8])plein(.07,.4,.07,k,l1+3.42,D/2+.02,M.fer);plein(2.46,.6,.1,0,l1+3.68,D/2+.06,M.blanc);enseigne('@3',2.34,.5,0,l1+3.68,D/2+.125);
});
arbreGroupe();
function arbreGroupe(){for(const[x,z,s]of[[-5.6,2.6,1.15],[-3.4,3.4,.95],[-.6,2.2,1.05],[1,9.6,1.1],[6.4,11,.95],[6.6,7.4,1.15],[-5.7,10.8,1.1],[-8,-12.6,1],[7.4,-12.4,1.1],[-18.8,11.6,1.05],[-10.4,11.4,.9]])arbre(x,z,s);
 for(const[x,z]of[[-5.9,5.8],[.4,6],[6.9,3],[2.6,11.8],[-8.2,-4.1],[7.1,-4.1],[-10,1.2],[-18.9,-4],[19,-4]])reverbere(x,z);
 for(const x of[-4.6,1.8]){boite(1.6,.1,.5,x,.5,10.9,M.bois,false);boite(.1,.4,.4,x-.6,.12,10.9,M.gris,false);boite(.1,.4,.4,x+.6,.12,10.9,M.gris,false)}}
/* chantier : palissade « Rien de grave » et grue */
let grue;
lieu('rien',14.8,6.4,()=>{
 boite(8.4,2.75,.14,0,.14,4.6);image(P('rien')[0],8.1,2.45,0,1.5,4.69);for(let i=0;i<7;i++)plein(.1,2.75,.24,-4.1+i*1.366,1.5,4.45,M.bois);
 for(const k of[-1,1]){boite(.14,2.1,8.6,k*4.2,.14,.3);for(let i=0;i<8;i++)plein(.2,2.1,.06,k*4.2,1.2,-3.8+i*1.16,M.creme)}
 boite(6.4,.25,5.4,0,.14,-.4,M.gris);for(const x of[-2.7,0,2.7])for(const z of[-2.6,1.6])boite(.35,2.4,.35,x,.35,z,M.gris,false);
 boite(6.4,.28,5.4,0,2.75,-.4);for(const x of[-2.7,0,2.7])boite(.35,2,.35,x,3,-2.6,M.gris,false);boite(3.4,.28,2.2,-1.5,5,-2);
 for(const x of[-2.7,-1,.6])for(const[u,v]of[[-.1,-.1],[.1,-.1],[-.1,.1],[.1,.1]])plein(.03,.7,.03,x+u,5.6,-2.4+v,M.fer);
 boite(2.6,1.5,.2,-1.6,3.03,2,M.orange);for(let i=0;i<3;i++)plein(2.6,.02,.22,-1.6,3.4+i*.38,2,M.creme);
 for(let i=0;i<5;i++)boite(1.8,.1,.3,1.7,3.03+i*.11,.6,M.bois,false);
 // échafaudage
 for(let i=0;i<5;i++)for(const x of[-3.75,-3.3]){plein(.06,5.6,.06,x,2.95,-2.9+i*1.35,M.fer)}for(let e=0;e<3;e++){plein(.5,.06,5.5,-3.52,1.7+e*1.7,-.2,M.bois);plein(.04,.04,5.5,-3.76,2.2+e*1.7,-.2,M.fer);for(let i=0;i<4;i++)barre([-3.76,(e?0:.2)+e*1.7,-2.9+i*1.35],[-3.76,1.7+e*1.7,-1.55+i*1.35],.035,M.fer)}
 boite(4.3,.72,.1,0,2.89,4.62,M.blanc);enseigne('RIEN DE GRAVE',4.1,.56,0,3.24,4.7);
 // grue en treillis
 const e=.27,X=3,Z=-3.4,O=M.orange;boite(1.5,.5,1.5,X,.14,Z,M.gris);for(const[u,v]of[[-e,-e],[e,-e],[-e,e],[e,e]])barre([X+u,.6,Z+v],[X+u,10.7,Z+v],.1,O);
 for(let i=0;i<14;i++){const y=.7+i*.71,k=i%2?1:-1;barre([X-e*k,y,Z+e],[X+e*k,y+.71,Z+e],.055,O);barre([X+e,y,Z-e*k],[X+e,y+.71,Z+e*k],.055,O);barre([X-e,y,Z-e*k],[X-e,y+.71,Z+e*k],.055,O)}
 grue=new T.Group();grue.position.set(X,10.8,Z);cur.add(grue);const g=cur;cur=grue;
 boite(.9,.9,.8,-.1,-.1,.75,M.blanc);plein(.7,.45,.04,-.1,.4,1.17,M.vitre);
 for(const z of[-.22,.22])barre([-8,.1,z],[2.6,.1,z],.08,O);barre([-7.6,.62,0],[0,.62,0],.08,O);
 for(let i=0;i<15;i++){const x=-7.8+i*.52;for(const z of[-.22,.22])barre([x,.1,z],[x+.26,.62,0],.045,O),barre([x+.26,.62,0],[x+.52,.1,z],.045,O)}
 for(const[u,v]of[[-.2,-.2],[.2,-.2],[-.2,.2],[.2,.2]])barre([u,0,v],[0,2.2,0],.08,O);barre([0,2.2,0],[-5.4,.62,0],.035,M.fer);barre([0,2.2,0],[2.4,.15,0],.035,M.fer);
 boite(1,.9,.7,2,-.75,0,M.gris);boite(.4,.16,.5,-6.2,-.06,0,M.fer,false);barre([-6.2,0,0],[-6.2,-3.9,0],.03,M.fer);boite(1.5,.16,.5,-6.2,-4.15,0,M.bois,false);cur=g});
/* rue : voitures, colonne d'affiches, vélos */
const voiture=(x,z,ry,h,o)=>{const g=new T.Group();g.position.set(x,0,z);g.rotation.y=ry;cur.add(g);auto(T,h,poseur(g),o)};
voiture(-7.75,8.6,Math.PI/2,'#3f7d63',{type:1,toit:'#efe7d6'});voiture(8.55,9.6,Math.PI/2,'#e9e3d4',{type:0,toit:'#9c4038'});voiture(-15.4,-2.95,0,'#c9a24a',{type:2});
{const x=6.6,z=1;ajoute(new T.CylinderGeometry(.42,.48,.3,18),M.gris,x,.29,z,false);ajoute(new T.CylinderGeometry(.38,.38,1.9,18),M.creme,x,1.35,z,false);ajoute(new T.CylinderGeometry(.54,.54,.14,18),M.orange,x,2.36,z,false);ajoute(new T.SphereGeometry(.42,16,8,0,Math.PI*2,0,Math.PI/2),M.ardoise,x,2.42,z,false);sousGroupe(x,1.4,z,.4,()=>image(P('sabotage')[0],.5,.8,0,0,.4))}
/* verdure de la place : pelouses, massifs, allée ; fontaine, vélos, bacs, pigeons, chat */
const fleurs=(x,z,w,d,n)=>{boite(w,.16,d,x,.14,z,M.terre,false);for(let i=0;i<n;i++){const u=x+(hasard()-.5)*(w-.16),v=z+(hasard()-.5)*(d-.16);ajoute(new T.IcosahedronGeometry(.09+hasard()*.05,0),[M.fl1,M.fl2,M.fl3,M.feuille][i%4],u,.36+hasard()*.08,v,false)}};
const herbe=(w,d,x,z)=>{plein(w+.16,.05,d+.16,x,.16,z,M.blanc);plein(w,.06,d,x,.175,z,M.pelouse)};
herbe(3.2,2.6,-5.2,3.1);herbe(2.6,2.2,-.6,2.3);herbe(2.2,2.8,-5.6,10.6);herbe(2.6,2.2,1.6,10.2);herbe(2,2.6,6.5,7.4);herbe(1.7,1.7,6.5,11);
fleurs(-3.2,5.5,1.8,.42,16);fleurs(-.1,8.4,.42,1.8,16);fleurs(2.7,7.1,1.1,.3,10);fleurs(5.1,7.1,1,.3,9);
{const x=-.6,z=4.7;ajoute(new T.CylinderGeometry(.44,.52,.2,8),M.gris,x,.24,z,true);ajoute(new T.CylinderGeometry(.24,.3,.55,8),M.h4,x,.6,z,false);for(let i=0;i<4;i++){const a=i*Math.PI/2+.4;plein(.07,.6,.07,x+Math.sin(a)*.2,1.15,z+Math.cos(a)*.2,M.h4)}ajoute(new T.CylinderGeometry(.1,.36,.3,8),M.h4,x,1.6,z,false);ajoute(new T.SphereGeometry(.09,8,6),M.h4,x,1.82,z,false)}
const velo=(x,z,ry,mat)=>sousGroupe(x,.14,z,ry,()=>{for(const k of[-.36,.36]){const q=ajoute(new T.TorusGeometry(.24,.025,6,18),M.fer,k,.26,0,false)}barre([-.36,.26,0],[-.1,.6,0],.04,mat);barre([-.1,.6,0],[.28,.62,0],.04,mat);barre([0,.26,0],[.28,.62,0],.04,mat);barre([-.36,.26,0],[0,.26,0],.04,mat);barre([.36,.26,0],[.26,.74,0],.04,mat);plein(.18,.04,.08,-.12,.66,0,M.fer);plein(.04,.04,.3,.26,.76,0,M.fer)});
velo(-10.1,3.4,1.5,M.h1);velo(-10.1,4.1,1.6,M.h2);velo(10.3,-3.7,.2,M.h3);velo(11.5,-3.7,.1,M.h4);plein(.05,.4,1.5,-9.85,.34,3.75,M.fer);
for(const[x,z]of[[-18.4,10.4],[-10.6,8.9],[-3.6,-3.9],[5,-3.9]]){boite(.55,.42,.55,x,.14,z,M.terre,true);ajoute(new T.IcosahedronGeometry(.36,1),M.feuille,x,.82,z,false)}
for(const[x,z]of[[-1.6,5.8],[-1.3,6.1],[-1.9,6.2],[-4.4,7.3],[-12.4,11.9]]){const q=ajoute(new T.SphereGeometry(.09,8,6),M.fer,x,.24,z,false);q.scale.set(1.5,1,1);ajoute(new T.SphereGeometry(.055,8,6),M.fer,x+.12,.34,z,false)}
for(let i=0;i<5;i++){plein(1.5,.02,.38,-8.4,.02,1.1+i*.62-.6,M.blanc);plein(1.5,.02,.38,9.05,.02,1.1+i*.62-.6,M.blanc)}
for(const[x,z]of[[-12,-1.2],[3,-2.9],[14,-1.3],[9.1,6.2],[-8.4,11.2]])ajoute(new T.CylinderGeometry(.26,.26,.02,16),M.fer,x,.012,z,false);
/* marquage au sol, guirlandes, plaque de la maquette */
for(let i=0;i<13;i++){const x=-18+i*3;if(Math.abs(x+4.6)>2.6&&Math.abs(x-19)>1)plein(1.1,.02,.08,x,.015,-1.65)}
for(let i=0;i<4;i++){plein(.08,.02,1,-8.4,.015,4.9+i*2.6);plein(.08,.02,1,9.05,.015,4.9+i*2.6)}
const guirlande=(a,b,n)=>{const A=new T.Vector3(...a),B=new T.Vector3(...b),pt=k=>{const v=A.clone().lerp(B,k);v.y-=Math.sin(k*Math.PI)*.75;return v};for(let i=0;i<n;i++){barre(pt(i/n).toArray(),pt((i+1)/n).toArray(),.022,M.fer);if(i){const b=new T.Mesh(new T.SphereGeometry(.085,8,6),M.vitre);b.position.copy(pt(i/n));b.position.y-=.1;cur.add(b)}}};
for(const[x,z]of[[-5.4,5.2],[-5.4,11.4],[.6,11.4],[.6,5.6]])barre([x,.14,z],[x,3.5,z],.07,M.fer);
guirlande([-5.4,3.45,5.2],[-2.6,3.95,8.2],9);guirlande([-5.4,3.45,11.4],[-2.6,3.95,8.2],9);guirlande([.6,3.45,11.4],[-2.6,3.95,8.2],9);guirlande([.6,3.45,5.6],[-2.6,3.95,8.2],9);
const plaque=enseigne('HADRIEN BASCH   1:200',7.5,.5,-14.6,-.62,14.52,0,'#c9a57a','#4a3520');

/* l'établi : pots de peinture aux couleurs des rubriques, pinceau, crayon, réglet, cutter */
const etabli=new T.Group();etabli.userData.lieu='table';G.add(etabli);cur=etabli;
{const bas=-1;const mat=(h,n='lisse')=>{const m=std(new T.Color(h));m.nature=n;return m};let i=0;
 for(const[id,x,z]of[['sabotage',-15.6,18.2],['films',-13,19.6],['jeux',-10.6,18],['rien',-8.3,20],['unreal',-5.9,18.3],['outils',-3.2,20.1],['maison',-.9,18.4]]){const c=COUL[id][0];
  ajoute(new T.CylinderGeometry(.92,.86,1.35,36),mat('#e9e6dd'),x,bas+.675,z);ajoute(new T.CylinderGeometry(.935,.9,.62,36),mat(c,'vif'),x,bas+.72,z);ajoute(new T.TorusGeometry(.9,.05,10,36),mat('#d9d5ca'),x,bas+1.35,z).rotation.x=Math.PI/2;ajoute(new T.CylinderGeometry(.84,.84,.05,36),mat(c,'laque'),x,bas+1.345,z);i++}
 const l1=ajoute(new T.CylinderGeometry(.96,.96,.18,36),mat('#e9e6dd'),-18.3,bas+.09,20.4);ajoute(new T.CylinderGeometry(.8,.8,.03,36),mat('#1f5c46','laque'),-18.3,bas+.19,20.4);
 const ligne=(x,z,ry,f)=>{const g=new T.Group();g.position.set(x,bas,z);g.rotation.y=ry;const p=cur;p.add(g);cur=g;f();cur=p};const tige=(r1,r2,l,x,y,m,n=6)=>{const c=ajoute(new T.CylinderGeometry(r1,r2,l,n),m,x,y,0);c.rotation.z=Math.PI/2;return c};
 ligne(8.2,18.4,.16,()=>{tige(.3,.3,11,0,.27,mat('#e8b02a','vif'));tige(.02,.3,1.1,-6.05,.27,mat('#d9b48a','bois'),20);tige(.0,.085,.32,-6.44,.27,mat('#2b2b2d'),12);tige(.31,.31,.6,5.8,.27,mat('#b9bcc0'),20);tige(.28,.28,.55,6.35,.27,mat('#d9776a'),20)});
 ligne(-3.5,23.4,-.2,()=>{tige(.17,.1,8,2,.19,mat('#a8472c','laque'),16);tige(.2,.17,1.5,-2.7,.2,mat('#c9ccd0'),18);tige(.05,.19,1.3,-4.05,.2,mat('#5a3b28','bois'),16);tige(.0,.16,.5,-4.9,.17,mat('#2b4fd8','vif'),12)});
 ligne(24.6,2,1.53,()=>{plein(19,.06,1.7,0,.04,0,mat('#c3c8cc'));for(let k=0;k<=72;k++)plein(.03,.012,k%10===0?.8:k%5===0?.55:.32,-9+k*.25,.075,.84-(k%10===0?.4:k%5===0?.275:.16),mat('#3a3f44'))});}
cur=G;
/* gens immobiles : terrasse, file du cinéma, place, chantier */
for(const[n,x,z,a,p]of[[1,-12.8,11.6,2.6,'parle'],[4,-13.2,11.75,.6,'hanches'],[2,-16.4,11.9,-.4,'telephone'],[12,.45,-3.75,3,'debout'],[11,.95,-3.3,3.3,'parle'],[5,.4,-2.85,2.9,'telephone'],[2,2.9,-3.7,-2.4,'debout'],[6,-1.3,7,-1.1,'montre'],[7,-1.75,7.1,1.5,'debout'],[5,1.9,8.6,.7,'debout'],[3,13,12.3,2.9,'montre'],[9,13.5,12.4,3.3,'hanches'],[10,11.7,-4,3.1,'parle'],[13,16.9,-4.1,2.8,'telephone']])perso(n,x,z,a,p);

G.updateMatrixWorld(true);return G}
