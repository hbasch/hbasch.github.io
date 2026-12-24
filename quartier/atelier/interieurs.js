/* Intérieurs, en coupe comme une maison de poupée : la salle de cinéma (à gauche, x=-18) et le café de Sabotage en 1941 (à droite, x=18). */
import{figee}from'./pieces.js';
export function interieurs(T){
const G=new T.Group(),lampes=[];let cur=G,zone='';const cm=new Map();
const F=3.1;const m=(h,n='peint')=>{const k=h+n;if(!cm.has(k)){const q=new T.MeshStandardMaterial({color:new T.Color(h)});q.nature=n;cm.set(k,q)}return cm.get(k)};
const pose=(g,mat,x,y,z,rx=0,ry=0,rz=0)=>{const q=new T.Mesh(g,mat);q.position.set(x,y,z);q.rotation.set(rx,ry,rz);cur.add(q);return q};
const b=(w,h,d,x,y,z,mat,rx,ry,rz)=>pose(new T.BoxGeometry(w,h,d),mat,x,y+h/2,z,rx,ry,rz);
const cy=(r1,r2,h,x,y,z,mat,n=18)=>pose(new T.CylinderGeometry(r1,r2,h,n),mat,x,y+h/2,z);
const s=(r,x,y,z,mat,sx=1,sy=1,sz=1)=>{const q=pose(new T.SphereGeometry(r,14,10),mat,x,y,z);q.scale.set(sx,sy,sz);return q};
const grp=(x,y,z,ry,f)=>{const g=new T.Group(),p=cur;g.position.set(x,y,z);g.rotation.y=ry;p.add(g);cur=g;f();cur=p};
const gens=(n,x,y,z,ry,p,o)=>grp(x,y,z,ry,()=>{cur.scale.setScalar(1.5);figee(T,n,(g,c)=>pose(g,m(c,'lisse'),0,0,0),p,{leger:false,...o})});
const plan=(o,x,y,z,ry=0)=>{const q=new T.Object3D();q.position.set(x,y,z);q.rotation.y=ry;q.userData.plan=o;cur.add(q)};
const lampe=(x,y,z,e,c='#ffb066',r=.12)=>{const v=cur.localToWorld(new T.Vector3(x,y,z));lampes.push({p:v.toArray(),e:e*(zone==='cinema'?3.4:F),c,r})};
const piece=(id,x,f)=>{const g=new T.Group();g.position.x=x;g.userData.lieu=id;zone=id;G.add(g);cur=g;G.updateMatrixWorld(true);f();cur=G};
/* ---------- cinéma ---------- */
piece('cinema',-18,()=>{
 const velours=m('#a8242a','vif'),velours2=m('#8c1c24','peint'),mur=m('#5a2630'),or=m('#d9a441','lisse'),noir=m('#1d1a1c','lisse'),moq=m('#6f1f2a','pelouse'),bois=m('#6b4128','bois'),creme=m('#e9d9bd');
 b(13.4,.5,13.4,0,-.9,0,m('#c9a57a','carton'));b(13,.4,13,0,-.4,0,m('#3b2a26'));
 b(.35,6.4,13,-6.5,0,0,mur);b(.35,6.4,13,6.5,0,0,mur);b(13.35,6.4,.35,0,0,-6.5,mur);
 b(13.45,.18,.5,0,6.4,-6.5,creme);for(const k of[-1,1])b(.5,.18,13.2,k*6.5,6.4,0,creme);
 // scène, écran, rideaux plissés
 b(11,.55,2.2,0,0,-5.2,bois);b(11.1,.08,2.3,0,.55,-5.2,m('#7c4d30','bois'));b(8.3,4.55,.12,0,1.05,-6.2,noir);plan({type:'ecran',w:7.8,h:4.05},0,3.32,-6.1);
 for(const k of[-1,1])for(let i=0;i<8;i++)cy(.15,.17,5.1,k*(4.35+i*.235),.62,-5.95+(i%2)*.13,i%2?velours:velours2,12);
 for(let i=0;i<32;i++)pose(new T.CylinderGeometry(.17,.19,.75,10),i%2?velours:velours2,-6+i*.387,5.75,-5.85+(i%2)*.08);b(12.5,.14,.34,0,6.08,-5.85,or);for(let i=0;i<32;i++)s(.05,-6+i*.387,5.35,-5.78,or);
 for(let i=0;i<9;i++)s(.07,-4.4+i*1.1,.68,-4.18,m('#fff0c4','vitre'));
 // boiseries, appliques et étoiles de laiton
 for(const k of[-1,1]){b(.1,1.5,12.4,k*6.28,0,.2,bois);b(.16,.09,12.4,k*6.26,1.5,.2,or);for(let i=0;i<4;i++){const z=-3.6+i*2.75;b(.07,3.4,1.5,k*6.3,2.1,z,m('#6b2e38'));b(.1,.06,1.6,k*6.28,5.5,z,or);b(.1,.06,1.6,k*6.28,2.05,z,or);for(let j=0;j<3;j++)pose(new T.CylinderGeometry(.3-j*.08,.12-j*.03,.16,14),j%2?or:m('#ffe2ac','vitre'),k*6.05,3.3+j*.17,z);lampe(k*5.7,3.9,z,26,'#ff9a4a',.2)}}
 // gradins, tapis, fauteuils
 const rang=[];for(let r=0;r<5;r++){const z=-1.7+r*1.62,y=r*.24;b(12.3,.24+y,1.62,0,-.02,z,m('#4a2a30','peint'));b(1.25,.03,1.62,0,.22+y,z,moq);rang.push([z,.22+y]);for(const k of[-1,1])s(.045,k*.72,.3+y,z+.74,m('#ffdf9a','vitre'))}b(12.3,.04,2.2,0,-.01,-3.4,moq);
 const occ={'0,1':[3,'assis'],'0,6':[8,'assis'],'1,2':[4,'assis'],'1,3':[1,'croise'],'1,7':[9,'assis'],'2,0':[7,'assis'],'2,5':[2,'assis'],'2,6':[10,'assis'],'3,2':[12,'croise'],'3,7':[13,'assis'],'4,1':[5,'assis']};
 rang.forEach(([z,y],r)=>{for(let c=0;c<8;c++){const x=(c<4?-5.2:1.6)+(c%4)*1.2;grp(x,y,z,Math.PI,()=>{b(.86,.16,.72,0,.3,.02,velours);b(.86,.5,.16,0,.42,-.36,velours,-.1);{const q=pose(new T.SphereGeometry(.43,18,12),velours,0,.92,-.4,-.1);q.scale.set(1,.42,.2)}for(const k of[-1,1]){b(.09,.62,.62,k*.5,0,-.02,m('#3a2220'));b(.13,.06,.6,k*.5,.62,0,bois)}});const o=occ[r+','+c];if(o)gens(o[0],x,y-.09,z-.02,Math.PI,o[1],{})}});
 // projecteur sur pied, bobines, pop-corn, sortie
 grp(0,1.2,5.6,Math.PI,()=>{b(1.6,.5,1.5,0,-1.2,0,m('#3b2a26'));for(const[x,z]of[[-.4,.35],[.4,.35],[0,-.5]])b(.07,1.1,.07,x,-.7,z,noir);b(.62,.62,1,0,.35,0,m('#58636b','lisse'));pose(new T.CylinderGeometry(.13,.16,.4,16),or,0,.66,.68,Math.PI/2);for(const[y,z]of[[1.25,.18],[1.15,-.52]]){pose(new T.CylinderGeometry(.36,.36,.09,26),velours,0,y,z,0,0,Math.PI/2);for(const k of[-1,1])pose(new T.TorusGeometry(.36,.03,8,26),m('#c9ccd0','lisse'),k*.06,y,z,0,Math.PI/2)}});
 cy(.2,.15,.36,.95,.72,1.4,m('#f4efe2','lisse'));for(let i=0;i<9;i++)s(.065,.95+Math.cos(i*2.4)*.11,1.1+(i%3)*.03,1.4+Math.sin(i*2.4)*.11,m('#f5e3a6','lisse'));
 grp(6.27,1.5,-4.9,-Math.PI/2,()=>{b(1.3,2.3,.1,0,-1.5,0,m('#7a2a30','peint'));b(.9,.3,.12,0,1.05,.02,m('#3fbf7a','lisse'))});lampe(5.6,2.6,-4.9,6,'#5affa0',.1);
 lampe(0,5.4,3,40,'#ffb678',.5);lampe(0,1.2,-4.6,10,'#ffb066',.3)});
/* ---------- café de Sabotage, 1941 ---------- */
piece('cafe',18,()=>{
 const mur=m('#e2cf9f'),lam=m('#5c3d28','bois'),lam2=m('#7a5236','bois'),zinc=m('#aeb6bb','laque'),vert=m('#1f5c46','peint'),noir=m('#24211f','lisse'),blanc=m('#f2ecdc','lisse'),laiton=m('#cf9a3c','lisse');
 b(13.4,.5,11.4,0,-.9,0,m('#c9a57a','carton'));b(13,.3,11,0,-.4,0,m('#3b2f28'));
 for(let i=0;i<17;i++)for(let j=0;j<14;j++)b(.745,.1,.745,-6+i*.75,-.1,-4.95+j*.75,(i+j)%2?m('#d9c7a2','laque'):m('#7d3f33','laque'));
 b(13,5.2,.3,0,0,-5.5,mur);b(.3,5.2,11,-6.5,0,0,mur);
 // mur de droite, percé de deux grandes vitres sur la rue, papier de couvre-feu
 b(.3,.9,11,6.5,0,0,mur);b(.3,1.1,11,6.5,4.1,0,mur);for(const[z,d]of[[-4.9,1.2],[-.9,1],[4.15,2.7]])b(.3,3.4,d,6.5,.8,z,mur);
 for(const[z,w]of[[-2.85,2.9],[1.2,3.2]]){b(.06,3.2,w,6.55,.9,z,m('#6d8bb0','laque'));for(let i=0;i<=3;i++)b(.12,3.2,.07,6.5,.9,z-w/2+w*i/3,vert);b(.14,.09,w,6.5,2.8,z,vert);for(const k of[-1,1])for(let i=0;i<4;i++)cy(.07,.09,3.2,6.25,.95,z+k*(w/2-.05-i*.13),m('#27304a','peint'),10)}
 b(13.1,.16,.42,0,5.2,-5.5,lam);b(.42,.16,11.1,-6.5,5.2,0,lam);b(.42,.16,11.1,6.5,5.2,0,lam);
 // lambris
 b(12.7,1.25,.08,0,0,-5.32,lam);b(12.7,.08,.16,0,1.25,-5.3,lam2);for(let i=0;i<14;i++)b(.05,1.1,.05,-6.1+i*.94,.06,-5.26,lam2);b(.08,1.25,10.8,-6.32,0,0,lam);b(.16,.08,10.8,-6.3,1.25,0,lam2);for(let i=0;i<12;i++)b(.05,1.1,.05,-6.26,.06,-5+i*.92,lam2);
 // comptoir en zinc, étagères, miroir, bouteilles
 b(6.6,1.02,.8,-2.6,0,-3,lam);for(let i=0;i<7;i++)b(.82,.72,.05,-5.4+i*.93,.15,-2.58,lam2);b(6.9,.1,1.05,-2.6,1.02,-3,zinc);b(6.9,.05,.06,-2.6,.2,-2.4,laiton);b(.8,1.02,1.7,-5.7,0,-4.2,lam);b(1,.1,1.9,-5.7,1.02,-4.2,zinc);
 b(5,2.3,.1,-2.4,1.9,-5.28,lam);b(2.5,1.7,.05,-2.4,2.2,-5.2,m('#a9bcc4','laque'));const V=['#2f5d3a','#6b2e1e','#c9a24a','#7a1f2b','#e2d6b8','#3a5f7a','#1f3b2a'];
 for(const y of[1.95,2.75,3.55])for(const[x0,w]of[[-4.3,1.15],[-.5,1.15]]){b(w+.1,.06,.34,x0,y,-5.1,lam2);for(let i=0;i<7;i++){const h=.32+((i*7+y*10)%3)*.05,x=x0-w/2+.1+i*.155;cy(.05,.055,h,x,y+.06,-5.08,m(V[Math.floor(i*3+y*7)%7],'laque'),12);cy(.018,.03,.13,x,y+.06+h,-5.08,m(V[Math.floor(i*3+y*7)%7],'laque'),10)}}
 b(5.2,.14,.4,-2.4,4.2,-5.14,lam2);plan({type:'enseigne',txt:'LE BOUGNAT',w:3.2,h:.46,fond:'#1f5c46',enc:'#f3dfa8'},-2.4,4.62,-5.3);
 // percolateur, caisse, tasses, verres, carafe
 grp(-.35,1.12,-3.1,0,()=>{b(.9,.1,.5,0,0,0,laiton);cy(.24,.26,.62,0,.1,0,zinc,22);s(.24,0,.72,0,laiton,1,.7,1);cy(.03,.03,.2,0,.86,0,noir);for(const k of[-1,1])pose(new T.CylinderGeometry(.025,.025,.3,8),laiton,k*.27,.3,.12,.9)});
 grp(-4.9,1.12,-3,.1,()=>{b(.6,.4,.5,0,0,0,m('#3a4a44','laque'));b(.52,.3,.2,0,.38,-.1,m('#3a4a44','laque'),-.3);for(let i=0;i<8;i++)s(.03,-.2+(i%4)*.13,.42+(i>3?.0:.06),.16-(i>3?0:.07),blanc)});
 for(const[x,z]of[[-3.6,-2.8],[-2.2,-2.85],[-1.3,-2.75]]){cy(.1,.1,.012,x,1.12,z,blanc);cy(.06,.04,.08,x,1.13,z,blanc);cy(.05,.05,.01,x,1.2,z,m('#3b2416','lisse'))}cy(.07,.09,.3,-2.9,1.12,-3.2,m('#7a1f2b','laque'));for(let i=0;i<4;i++)cy(.045,.035,.12,-4.2+i*.13,1.12,-3.3,m('#cfe0e4','lisse'));
 // TSF, horloge, portemanteau, poêle à charbon, sacs de boulets
 grp(-5.75,1.12,-4.4,.6,()=>{b(.8,.55,.35,0,0,0,lam2);pose(new T.CylinderGeometry(.18,.18,.03,20),m('#c9a57a','lisse'),-.18,.3,.18,Math.PI/2);b(.26,.14,.02,.2,.3,.18,m('#ffd88a','vitre'));for(const k of[0,1])s(.035,.1+k*.2,.13,.18,laiton)});
 pose(new T.CylinderGeometry(.42,.42,.09,30),lam2,2.2,3.7,-5.3,Math.PI/2);pose(new T.CylinderGeometry(.36,.36,.1,30),blanc,2.2,3.7,-5.28,Math.PI/2);b(.025,.27,.02,2.2,3.7,-5.21,noir);b(.025,.2,.02,2.28,3.69,-5.21,noir,0,0,-1.2);
 grp(4.9,0,-4.5,0,()=>{cy(.42,.46,.12,0,0,0,noir);cy(.33,.36,1.15,0,.12,0,m('#33363a','lisse'),20);cy(.38,.38,.08,0,1.27,0,noir,20);b(.3,.26,.06,0,.4,.34,m('#ff8a3a','vitre'));for(let i=0;i<4;i++)b(.03,.26,.03,-.12+i*.08,.4,.38,noir);cy(.09,.09,3.7,0,1.35,-.1,noir,14);cy(.13,.13,.05,0,2.6,-.1,noir,14)});lampe(4.9,.6,-3.9,14,'#ff7a2a',.12);
 for(const[x,z,r]of[[3.7,-4.7,.1],[3.2,-4.35,-.4],[5.75,-3.7,.5]]){const q=s(.42,x,.36,z,m('#6e5a3f','terre'),1,1.05,.8);q.rotation.y=r;for(let i=0;i<7;i++)pose(new T.DodecahedronGeometry(.1,0),m('#1d1c1e','lisse'),x+Math.cos(i*2.4)*.17,.76+(i%2)*.05,z+Math.sin(i*2.4)*.13)}
 b(.07,2,.07,1.2,0,-4.9,lam2);for(const a of[0,1.57,3.14,4.7])pose(new T.CylinderGeometry(.02,.02,.4,8),lam2,1.2+Math.cos(a)*.15,1.95,-4.9+Math.sin(a)*.15,Math.sin(a)*.8,0,-Math.cos(a)*.8);s(.2,1.38,1.5,-4.75,m('#3a4a5a','peint'),.8,2.1,.6);cy(.13,.14,.13,1.02,2.02,-4.9,m('#5a4736','peint'));cy(.23,.23,.02,1.02,2,-4.9,m('#5a4736','peint'));
 // cadres : images du jeu
 for(const[k,x,w]of[[0,4.1,2.1],[1,.9,1.5]]){const y=2.75-(k?.05:0),h=w*.58;b(w+.18,h+.18,.07,x,y-h/2-.09,-5.3,lam2);plan({type:'image',p:{lieu:'sabotage',k},w,h},x,y,-5.24)}
 for(const[z,c]of[[-1.2,'#c9a24a'],[1.2,'#7a1f2b'],[3.5,'#3a5f7a']]){b(.06,1.25,.9,-6.31,2.05,z,m('#efe4c6','lisse'));b(.07,.5,.7,-6.3,2.65,z,m(c,'lisse'));for(let i=0;i<3;i++)b(.07,.06,.6-i*.12,-6.3,2.4-i*.12,z,noir)}
 // tables de bistrot et chaises
 const chaise=(x,z,ry)=>grp(x,0,z,ry,()=>{cy(.29,.29,.05,0,.5,0,lam2,20);for(const[a,c]of[[-.18,-.18],[.18,-.18],[-.18,.18],[.18,.18]])cy(.022,.028,.5,a,0,c,noir,8);pose(new T.TorusGeometry(.24,.022,8,20,Math.PI),noir,0,.95,-.24);for(const k of[-1,1])cy(.022,.022,.45,k*.24,.5,-.24,noir,8);b(.4,.05,.02,0,.8,-.24,lam2)});
 const T_=[[-3.2,.7],[.6,-.3],[3.9,-.9],[-.9,3.4],[3.2,3]],ass={0:[[1,3,'croise'],[-1,8,'assis']],1:[[1,10,'assis']],2:[[-1,1,'assis'],[1,7,'croise']],3:[],4:[[-1,5,'assis']]};
 T_.forEach(([x,z],i)=>{cy(.52,.52,.05,x,.78,z,m('#efe7d6','lisse'),28);pose(new T.TorusGeometry(.52,.022,8,30),laiton,x,.805,z,Math.PI/2);cy(.04,.05,.78,x,0,z,noir,12);cy(.28,.32,.05,x,0,z,noir,18);for(const k of[-1,1]){chaise(x+k*.8,z,-k*Math.PI/2);const o=ass[i].find(q=>q[0]===k);if(o){gens(o[1],x+k*.78,.0,z,-k*Math.PI/2,o[2]);cy(.05,.035,.1,x+k*.25,.83,z+.08,k>0?m('#7a1f2b','laque'):blanc,14)}}
  if(i===2||i===0){cy(.06,.075,.24,x,.83,z-.2,m('#2f5d3a','laque'),14);cy(.025,.03,.1,x,1.07,z-.2,m('#2f5d3a','laque'),10)}if(i===1){b(.5,.012,.36,x-.12,.83,z,m('#efe6cc','lisse'),0,.3);for(let j=0;j<5;j++)b(.36,.004,.018,x-.12,.843,z-.1+j*.05,m('#5a564c','lisse'),0,.3)}});
 // Suzanne au comptoir, un client accoudé
 gens(0,-2.55,.05,-4.1,0,'hanches',{tenue:['#33527a','#33527a','r','#5a3422','g','']});grp(-2.55,.05,-4.1,0,()=>{cur.scale.setScalar(1.5);b(.2,.32,.02,0,.24,.155,blanc,-.12)});gens(9,-3.75,0,-1.75,Math.PI-.3,'parle');
 // suspensions
 for(const[x,z]of[[-3.6,-2.6],[-.9,-2.6],[-2.2,1.4],[2.6,.4],[1.4,3.6]]){cy(.012,.012,1.5,x,3.6,z,noir,6);pose(new T.CylinderGeometry(.07,.34,.2,22,1,true),vert,x,3.55,z);pose(new T.CylinderGeometry(.065,.33,.19,22,1,true),blanc,x,3.545,z);s(.09,x,3.44,z,m('#ffe9bd','vitre'));lampe(x,3.2,z,62,'#ffb25e',.14)}
 lampe(4.8,3.3,1.5,30,'#7fa0ff',.8);lampe(-2.4,2.6,-4.6,20,'#ffb25e',.2)});
G.updateMatrixWorld(true);return{G,lampes}}
