/* ---------- Partie ---------- */
let state='title',started=0,time=0,fuel=100,hp=100,retries=0,cp=0,lt=0,shake=0,caught=0,mt=0,wtime=0,camI=1;
const DEP={x:-12.4,z:997.7,h:PI},LS_Z=974;const dep=(back,lat)=>({x:DEP.x+lat,z:DEP.z+back,y:.1,h:PI});
// points de passage le long du parcours d'origine
const ix=(x,z,l)=>l===1?proche(x,z,0,LAP)[0]:proche(x,z,LAP)[0];
const CPA=[[0,'le feu'],[ix(-443,870,1),'la porte de la vieille ville'],[ix(-540,1062,1),'la sortie de la place'],[ix(-265,1208,1),'la sortie du tunnel'],[LAP+2,'le deuxième tour'],[ix(-443,870,2),'la porte de la vieille ville'],[ix(-265,1204,2),'la sortie du tunnel'],[ix(120,1286,2),'le passage à niveau'],[ix(703,1440,2),'le canal'],[ix(703,800,2),'le milieu du canal'],[ix(703,150,2),'la rampe']].map(([i,n])=>({i,s:RT[i].s,n}));
let best=null;try{best=+localStorage.getItem('feuvert.ffx')||null}catch{}
const fmt=t=>floor(t/60)+':'+String(floor(t%60)).padStart(2,'0')+','+floor(t*10%10);
const msg=(t,red,d=2)=>{const m=$('msg');m.textContent=t;m.className='sign on'+(red?' r':'');mt=d};
const flash=()=>{$('flash').style.transition='none';$('flash').style.opacity=.8;requestAnimationFrame(()=>{$('flash').style.transition='opacity .4s';$('flash').style.opacity=0})};

/* Déroulé d'origine : 1er tour, le passage à niveau est fermé ; le tunnel l'ouvre ; au 2e tour le camion sort, puis chantier, canal, et le dernier passage à niveau avant le train */
const seq={};const seqReset=()=>Object.assign(seq,{open:false,vu:false,c1:0,c2:0,t2:false,cam:0,truck:0,fin:0});seqReset();
const joueur=c=>c===player&&!isVan();
dyn.push({s:[41.5,1262,41.5,1306],y:-1,h:9,on:c=>joueur(c)&&!seq.open},{s:[84,1262,84,1306],y:-1,h:9,on:c=>joueur(c)&&!seq.open},{s:[940.5,-196,940.5,-158],y:-1,h:9,on:c=>joueur(c)&&seq.c2>.8&&c.x<942});
const benne=(()=>{const g=new THREE.Group();piece('camion',laque('#4c7a4a'),0,g);g.scale.setScalar(1.45);scene.add(g);return g})(),bz=[0,1,2,3].map(()=>({s:[0,0,0,0],y:0,h:5}));dyn.push(...bz);
const poseBenne=t=>{const x=351,z=1259+24*t;benne.position.set(x,sol(x,z,3),z);benne.rotation.y=0;const q=[[-1.7,-5.8],[1.7,-5.8],[1.7,5.9],[-1.7,5.9]];bz.forEach((d,i)=>{d.s=[x+q[i][0],z+q[i][1],x+q[(i+1)%4][0],z+q[(i+1)%4][1]];d.y=benne.position.y})};poseBenne(0);
// voitures garées aux places d'origine
{let i=0;for(const n in MAP.gare){const[x,y,z,c,s]=MAP.gare[n],bus=/C0[2-7]/.test(n),g=car(bus?'garevan':'civ',bus?'#e8e6df':['#b03a2e','#3f6f8f','#e2dccb','#5c7a5a','#8f8f95','#c7a04a','#2f3f55','#d8d8d4'][i++%8]),h=Math.atan2(s,-c)+PI/2;g.position.set(x,sol(x,z,y+2,3),z);g.rotation.y=h;scene.add(g);bloc(x,z,h,bus?1.9:1.7,bus?4.8:3.9,g.position.y)}}
function suite(p,dt,sm){// déclencheurs
 if(!seq.open){if(hypot(p.x-63,p.z-1284)<140&&p.y<6&&p.y>-3){if(!seq.vu){seq.vu=true;msg('Passage à niveau fermé : prends le tunnel à gauche',1,3);son('gatewhine',.5)}seq.c1=min(1,seq.c1+dt/4)}
  if(p.x>-112&&p.x<-46&&abs(p.z-1051)<24&&p.y<5&&sm>CPA[3].s){seq.open=true;if(!mp){seq.cam=2.8;flash()}msg('Le passage à niveau s\'ouvre. Refais le tour !',0,3.4);son('gatewhine',.5);p.ri=max(p.ri,LAP)}}
 else seq.c1=max(0,seq.c1-dt/3);
 if(seq.open&&!seq.truck&&p.x>121&&p.x<340&&abs(p.z-1285)<40){seq.truck=.001;son('SFXCamion',.5);msg('Attention au camion',1,1.4)}if(seq.truck&&seq.truck<1){seq.truck=min(1,seq.truck+dt/4.8);poseBenne(seq.truck)}
 if(!seq.t2&&p.x>830&&abs(p.z+176)<44&&p.y>-3){seq.t2=true;msg('La barrière se ferme, passe !',1,2.4);son('gatewhine',.7);son('Treno',.5)}if(seq.t2)seq.c2=min(1,seq.c2+dt/5);
 if(seq.t2&&p.x>957&&p.y>-3){son('Treno',.8);return end(1)}if(seq.t2&&seq.c2>=1&&p.x<942&&hypot(p.vx,p.vz)<6)end(0,['Enfermé','La dernière barrière s\'est fermée devant toi. Prends plus de vitesse en sortant du canal.'])}

/* ---------- Poursuivants ---------- */
const SPOTS=[[-128,-806,0,'colline'],[-496,-797,90],[-479.5,-1100,270],[-380,-1210,180],[34,-1162,270],[350,-1300,180],[305,-1390,30],[705,-561,270],[770,-79*-1,90]].flatMap(([x,y,a,n],k)=>{const z=-y,h=Math.atan2(cos(a*PI/180),-sin(a*PI/180)),o=[];for(const l of[1,2]){if(k>4&&l===1)continue;const[i,d]=l===1?proche(x,z,0,LAP):proche(x,z,LAP);if(d<60)o.push({x,z,h,s:RT[i].s,y:RT[i].y})}return o}).sort((a,b)=>a.s-b.s);
const libre=k=>vanPool.find(m=>m.userData.k===k&&!vans.some(v=>v.mesh===m));
function ajouteV(k,role,p,v=0,o={}){const m=libre(k);if(!m)return;const c=mkV(m,p,v,{r:k==='van'?1.02:1.05,e:k==='van'?1.25:1.45,m:k==='van'?1.6:1.8,max:k==='van'?52:49,acc:k==='van'?18:16,role,att:0,vue:0,...o});c.y=c.gp=sol(p.x,p.z,(p.y??0)+2,3);if(c.y<-900)c.y=c.gp=p.y;vans.push(c);return c}
const vu=(a,b)=>rayon(a.x,a.z,b.x,b.z,max(a.y,b.y)+1.1)>=1;
// réapparaît sur la trace de la cible, hors de vue
function revient(c,e,rec=16){const T=e.tr;if(!T||T.length<rec+2)return false;const i=T.length-1-rec,p=T[i],v=hypot(e.vx,e.vz);if(v<9)return false;const h=Math.atan2(T[i+1].x-p.x,T[i+1].z-p.z);Object.assign(c,{x:p.x,z:p.z,y:p.y,gp:p.y,h,vx:sin(h)*(v+5),vz:cos(h)*(v+5),vy:0,w:0,gr:true,tp:e.tn-rec,stuck:0,rev:0,perdu:0,hp:max(c.hp,60),cache:0});c.mesh.visible=true;last[0]=last[1]=last[0];return true}
const cacher=(c,t)=>{c.cache=1;c.att=t;c.mesh.visible=false;c.vx=c.vz=0;c.hp=100};
function place9(c,e){const s=e.sm??0,q=SPOTS.find(q=>q.s>s+85);if(!q||(e===player&&!seq.open&&q.s>RT[LAP].s&&!isVan()))return cacher(c,2);Object.assign(c,{x:q.x,z:q.z,h:q.h,vx:0,vz:0,vy:0,w:0,gr:true,guet:q,cache:0,perdu:0,stuck:0,rev:0,hp:100});c.y=c.gp=sol(q.x,q.z,q.y+2,3);if(c.y<-900)c.y=c.gp=q.y;c.mesh.visible=true}
function chasse(c,e,dt){const dx=e.x-c.x,dz=e.z-c.z,dist=hypot(dx,dz),cv=hypot(c.vx,c.vz),v=hypot(e.vx,e.vz);let tx,tz;c.lv=(c.lv||0)-dt;if(c.lv<0){c.lv=.12;c.los=dist<48&&abs(e.y-c.y)<7&&vu(c,e)}
 const T=e.tr||NUL,n0=(e.tn||0)-T.length;
 if(c.los){const g=clamp(dist/30,.1,.7);tx=e.x+e.vx*g*.6;tz=e.z+e.vz*g*.6;c.tp=null}
 else{if(c.tp==null||c.tp<n0){let b=-1,d=26;for(let i=T.length;i--;){const q=hypot(T[i].x-c.x,T[i].z-c.z);if(q<d&&abs(T[i].y-c.y)<6){d=q;b=i;if(d<4)break}}c.tp=b<0?null:n0+b}
  if(c.tp!=null){while(c.tp<e.tn-1&&hypot(T[c.tp-n0].x-c.x,T[c.tp-n0].z-c.z)<6+cv*.22)c.tp++;const q=T[c.tp-n0];tx=q.x;tz=q.z}else{tx=e.x;tz=e.z;c.perdu+=dt*2}}
 const d=aim(c,tx,tz);c.boost=dist>90?1.3:dist>45?1.16:dist>14?1.05:.99;let th=1,br=0;if(abs(d)>.55&&cv>24&&dist>12){th=0;br=abs(d)>.9?1:.5}
 if(cv<2.5)c.stuck+=dt;else c.stuck=max(0,c.stuck-dt);if(c.stuck>1.1){c.rev=.9;c.stuck=0;c.nr=(c.nr||0)+1}
 if(c.rev>0){c.rev-=dt;drive(c,0,1,clamp(d*2,-1,1),0,dt)}else drive(c,th,br,clamp(-d*2.7,-1,1),abs(d)>1.2&&cv>16?1:0,dt);
 if(dist>75||(!c.los&&dist>45)||c.nr>2)c.perdu+=dt;else c.perdu=max(0,c.perdu-dt*2);return dist}
const choc=(c,n,k)=>{const p=player;noise(min(.8,n*.07),900,.3);if(n>5)son(n>11?'CRASH3':'crash',min(.7,n*.05));sparks((p.x+c.x)/2,p.y,(p.z+c.z)/2,min(16,n*1.5|0));shake=max(shake,min(1,n*.08));if(n>2.5)hurt(min(17,(n-1.5)*.7)*k)};
function vansStep(dt){if(window.__paix)return;const p=player,hunt=isVan();
 if(!(mp&&!mp.host))for(const c of vans){if(c.net||!started)continue;const F=mp?fuyards():[p];if(!F.length)continue;if(!F.includes(c.tgt))c.tgt=F.reduce((a,b)=>vans.filter(v=>v.tgt===b).length<vans.filter(v=>v.tgt===a).length?b:a);const e=c.tgt;
  if(c.hp<=0){drive(c,0,.3,c.steer,0,dt);c.mortT=(c.mortT||0)+dt;if(Math.random()<.16)puff(c.x+R(.5),c.y+1.4,c.z+R(.5),R(),3,R(),Math.random()<.2?fire:dark,.4,1.3,1,.4);if(c.mortT>7){c.mortT=0;cacher(c,5);if(c.role==='guet')place9(c,e)}continue}
  if(c.cache){c.att-=dt;if(c.att<=0&&(c.role==='guet'||vans.filter(v=>v.tgt===e&&!v.cache&&!v.guet&&v.hp>0).length<2)){if(c.role==='guet')place9(c,e);else if(!revient(c,e))c.att=.5}continue}
  if(c.guet){const q=c.guet,d=hypot(e.x-c.x,e.z-c.z),es=e.sm??0;if(es>q.s+90)place9(c,e);else if(d<34||(d<80&&es>q.s-85&&vu(c,e))){c.guet=null;c.mesh.visible=true;c.ch=0;c.vx=sin(c.h)*9;c.vz=cos(c.h)*9}continue}
  if(c.role==='tour2'&&(e.sm??0)<RT[LAP].s&&!mp){cacher(c,1);continue}
  const d=chasse(c,e,dt);c.ch=(c.ch||0)+dt;
  if(c.perdu>3.2||d>170){c.nr=0;if(c.role==='guet')place9(c,e);else cacher(c,2.5)}
  if(c.hit>10){c.hp-=c.hit*1.3;sparks(c.x,c.y,c.z,8)}if(c.hp<=0){msg('Poursuivant hors service',0,1.4);sparks(c.x,c.y,c.z,16);son('EXPLODE',.4)}else if(c.hp<45&&Math.random()<.2)puff(c.x,c.y+1.2,c.z,R(),2,R(),dark,.5,1.4,1,.45)}
 for(let i=vans.length;i--;){const c=vans[i];if(c.cache)continue;const n=pair(p,c);if(n>1.5){choc(c,n,hunt?0:1);if(!c.net)c.hp-=n*1.2}if(c.net)continue;if(mp)for(const o of mp.cars.values())if(!o.out){const s=[o.x,o.z,o.vx,o.vz,o.w];const k=pair(o,c);[o.x,o.z,o.vx,o.vz,o.w]=s;c.hp-=k*.5}for(let j=0;j<i;j++)if(!vans[j].cache)pair(c,vans[j])}}

function depart(){// les trois voitures d'origine : deux 4x4 et un fourgon
 ajouteV('van','suit',dep(11,.6));ajouteV('van','guet',dep(12,-6));ajouteV('fourgon','tour2',dep(21,-3))}
function pose(i){const q=RT[i],n=RT[min(RT.length-1,i+3)],h=Math.atan2(n.x-q.x,n.z-q.z);Object.assign(player,mkV(player.mesh,{x:q.x,z:q.z,y:q.y,h},0,{}));player.y=player.gp=sol(q.x,q.z,q.y+2.5,3)}
function reset(full){if(!mp)ride(0);for(const v of vans)v.mesh.visible=false;vans.length=0;caught=0;last[0]=last[1]=null;player.tr=[];player.tn=0;player.roll=0;player.zn=0;player.ok=null;
 if(full){cp=0;time=0;fuel=100;hp=100;retries=0;items.forEach(i=>{i.on=true;i.o.visible=true});started=0;lt=0;setLight(false)}else{retries++;fuel=max(fuel,85);hp=100;items.forEach(i=>{if(i.s2>CPA[cp].s-20){i.on=true;i.o.visible=true}})}
 seqReset();seq.open=cp>=4;poseBenne(0);if(cp>7){seq.truck=1;poseBenne(1)}barrages.forEach(b=>{b.position.set(b.home[0],b.home[1],b.home[2]);b.rotation.set(0,b.home[3],0);b.v=null});train.position.set(trainC[0],0,trainC[2]);train.visible=true;
 if(cp){pose(CPA[cp].i);started=1}else{const q=dep(0,0);Object.assign(player,mkV(player.mesh,q,0,{}));player.y=player.gp=sol(q.x,q.z,2)}player.pit=0;camI=1;player.ri=CPA[cp].i;player.sm=RT[player.ri].s;
 if(cp){for(const[k,r]of[['van','suit'],['van','guet'],['fourgon','tour2']]){const c=ajouteV(k,r,{x:player.x,z:player.z,h:0,y:player.y});if(c)cacher(c,r==='suit'?3:r==='guet'?.5:6)}}else depart()}
function end(win,why){if(state!=='run')return;if(mp)return mpEnd(win,why);state=win?'win':'dead';$('h').textContent=win?'Semés !':why[0];$('t').textContent=win?'Le train te sépare d\'eux. Tu ne sauras jamais ce qu\'ils voulaient.':why[1];$('keys').hidden=true;$('cred').hidden=true;
 let nb=false;if(win&&(!best||time<best)){best=time;nb=true;try{localStorage.setItem('feuvert.ffx',time)}catch{}}
 $('stats').innerHTML=[['Temps',fmt(time)+(nb?' (record)':best?' · record '+fmt(best):'')],['Tour',seq.open?'2 sur 2':'1 sur 2'],['Reprises',retries]].map(r=>`<dt>${r[0]}</dt><dd>${r[1]}</dd>`).join('');$('stats').hidden=false;$('go').textContent=win?'Rejouer':'Reprendre à '+CPA[cp].n;$('again').hidden=win;$('multi').hidden=!win;
 setTimeout(()=>{if(state==='win'||state==='dead'){$('menu').hidden=false;$('go').focus()}},win?6500:900)}
function start(full){audio();sonsCharge();reset(full);state='run';$('menu').hidden=true;$('hud').hidden=false;$('cible').hidden=true;size();document.activeElement?.blur()}
$('go').onclick=()=>{if(state==='pause'){state='run';$('menu').hidden=true;audio();return}if(mp)return;start(state!=='dead')};$('again').onclick=()=>start(true);
function pause(){if(mp){if(state==='run'||state==='win')mpMenu($('menu').hidden);return}if(state==='run'){state='pause';$('h').textContent='Pause';$('t').textContent=seq.open?'Deuxième tour : passe le passage à niveau, traverse le chantier, saute dans le canal et sors par la dernière barrière.':'Premier tour : monte la colline, traverse la vieille ville, prends le tunnel.';$('go').textContent='Continuer';$('again').hidden=false;$('stats').hidden=true;$('keys').hidden=false;$('multi').hidden=true;$('menu').hidden=false;$('go').focus()}else if(state==='pause')$('go').click()}
