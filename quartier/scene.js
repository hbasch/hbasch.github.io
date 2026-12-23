import * as T from './three-0.170.0.module.min.js';
import{figure,voiture}from'./pieces.js?v=1';
const $=s=>document.querySelector(s), esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const D=JSON.parse($('#donnees').textContent), LIEUX=D.lieux,TX=D.t;
/* code couleur : une teinte par rubrique (c) et la couleur du texte posé dessus (e) */
const COUL={sabotage:['#1f5c46','#fff'],films:['#c22f2a','#fff'],jeux:['#2b4fd8','#fff'],rien:['#f5b91f','#111'],unreal:['#ea7a35','#111'],outils:['#f09ab8','#111'],maison:['#54b9b0','#111']};
const peint=(el,id)=>{const q=COUL[id];if(q){el.style.setProperty('--c',q[0]);el.style.setProperty('--e',q[1])}else{el.style.removeProperty('--c');el.style.removeProperty('--e')}};
const calme=matchMedia('(prefers-reduced-motion:reduce)').matches;
const etroit=()=>innerWidth<760;

/* ---------- panneau ---------- */
const pan=$('#panneau');
let R,ouvert=null, retour=null;
const carte=p=>`<li class="proj"><button type="button" class="vig" ${p.yt?`data-yt="${p.yt}" aria-label="${esc(TX.lirev)} : ${esc(p.t)}"`:'tabindex="-1" aria-hidden="true"'}><img src="${esc(p.img)}" alt="" loading="lazy" style="transform:scale(${p.z||1})">${p.yt?`<span>${esc(TX.lire)}</span>`:''}</button><h3>${esc(p.t)}</h3><p class="m">${esc(p.a?p.a+' · '+p.m:p.m)}</p><p>${esc(p.d)}</p>${p.s?`<p class="s">${esc(p.s)}</p>`:''}<p class="l">${p.l.map(([t,u])=>`<a href="${esc(u)}">${esc(t)}</a>`).join('')}</p></li>`;
const montre=id=>{
 const l=LIEUX.find(x=>x.id===id);ouvert=l;
 peint(pan,id);
 pan.innerHTML=`<div class="bandeau"><div class="tete"><button type="button" id="ferme">${esc(TX.retour)}</button></div><h2 tabindex="-1">${esc(l.titre)}</h2><p class="intro">${esc(l.intro)}</p></div>${l.id==='maison'?`<p class="l"><a href="mailto:hadrienbasch@gmail.com">hadrienbasch@gmail.com</a><a href="${esc(D.cv)}">CV</a><a href="https://www.linkedin.com/in/hadrien-basch-390b62192/">LinkedIn</a><a href="https://www.artstation.com/hbasch">ArtStation</a></p>`:`<ul>${l.p.map(i=>carte(D.projets[i])).join('')}</ul>`}`;
 pan.hidden=false;pan.classList.remove('tout');pan.scrollTop=0;document.body.classList.add('dedans');document.body.classList.remove('enliste');
 document.querySelectorAll('[data-lieu]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.lieu===id));
 $('#ferme').onclick=()=>{location.hash=''};
 pan.querySelectorAll('[data-yt]').forEach(b=>b.onclick=()=>{b.outerHTML=`<div class="vig"><iframe src="https://www.youtube-nocookie.com/embed/${b.dataset.yt}?autoplay=1" title="Vidéo" allow="autoplay; encrypted-media; fullscreen" allowfullscreen></iframe></div>`});
 $('#panneau h2').focus({preventScroll:true});
};
const liste=()=>{ouvert=null;peint(pan);pan.classList.add('tout');document.body.classList.add('dedans','enliste');
 pan.innerHTML=`<div class="tete">${R?`<button type="button" id="ferme">${esc(TX.retour)}</button>`:''}</div><h2 tabindex="-1">${esc(TX.tous)}</h2>${LIEUX.filter(l=>l.p.length).map(l=>`<section class="groupe" style="--c:${COUL[l.id][0]};--e:${COUL[l.id][1]}"><h3>${esc(l.nom)}</h3><ul class="rangs">${l.p.map(i=>D.projets[i]).map(p=>`<li><img src="${esc(p.img)}" alt="" loading="lazy"><div><b>${esc(p.t)}</b>${p.s?`<p class="m">${esc(p.s)}</p>`:''}</div><p class="m">${esc(p.a?p.a+' · '+p.m:p.m)}</p><p class="l">${p.l.map(([t,u])=>`<a href="${esc(u)}">${esc(t)}</a>`).join('')}</p></li>`).join('')}</ul></section>`).join('')}<section class="groupe" style="--c:${COUL.maison[0]};--e:${COUL.maison[1]}"><h3>${esc(LIEUX.at(-1).nom)}</h3><p class="l"><a href="mailto:hadrienbasch@gmail.com">hadrienbasch@gmail.com</a><a href="${esc(D.cv)}">CV</a><a href="https://www.linkedin.com/in/hadrien-basch-390b62192/">LinkedIn</a><a href="https://www.artstation.com/hbasch">ArtStation</a></p></section>`;
 pan.hidden=false;pan.scrollTop=0;if($('#ferme'))$('#ferme').onclick=()=>{location.hash=''};$('#panneau h2').focus({preventScroll:true})};
const ferme=()=>{ouvert=null;pan.hidden=true;pan.innerHTML='';document.body.classList.remove('dedans','enliste');document.querySelectorAll('[data-lieu]').forEach(b=>b.setAttribute('aria-pressed',false));if(retour&&retour.isConnected){retour.focus({preventScroll:true});retour=null}};
const ALIAS={projets:'liste',apropos:'maison',contact:'maison'};
const route=()=>{let h=location.hash.slice(1);h=ALIAS[h]||h;LIEUX.some(l=>l.id===h)?montre(h):h==='liste'||(!R&&!h)?liste():ferme();document.querySelectorAll('#langue a').forEach(a=>a.hash=location.hash)};
addEventListener('hashchange',route);
addEventListener('keydown',e=>{if(e.key==='Escape'&&!pan.hidden)location.hash=''});
$('#menu').innerHTML=LIEUX.map(l=>`<button type="button" data-lieu="${l.id}" style="--c:${COUL[l.id][0]};--e:${COUL[l.id][1]}" aria-pressed="false">${esc(l.nom)}</button>`).join('');
$('#menu').onclick=e=>{const b=e.target.closest('button');if(b){retour=b;location.hash=b.dataset.lieu}};

/* ---------- 3D ----------
   La maquette (formes, matières, lumière du jour et de la nuit) est calculée d'avance dans Blender : maquette.json, maquette.bin et tex/.
   Ici on l'affiche, et on anime ce qui bouge : passants, voitures, fumée, oiseaux, personnage. */
try{R=new T.WebGLRenderer({canvas:$('#c'),antialias:true})}catch(e){document.body.classList.add('sans3d')}
if(R)scene().catch(e=>{console.error(e);R=null;document.body.classList.add('sans3d');route()});
route();

async function scene(){
const ICI=new URL('.',import.meta.url).href,VT='?v='+(new URL(import.meta.url).searchParams.get('v')||1);
const S=new T.Scene(),cam=new T.PerspectiveCamera(20,1,1,400);
R.setPixelRatio(Math.min(devicePixelRatio,2));
const petit=etroit();
const h=new Date().getHours();let nuit=(h>=18||h<7)?1:0,cible=nuit;
const temps={value:nuit};
/* chargement, avec avancement */
const barre=$('#charge');let faits=0,total=1;const avance=()=>{barre.style.transform=`scaleX(${Math.min(1,++faits/total)})`};
const J=await(await fetch(ICI+'maquette.json'+VT)).json();
const tl=new T.TextureLoader();tl.setCrossOrigin('anonymous');
const tex=(nom)=>new Promise((ok,non)=>tl.load(ICI+'tex/'+nom+'.webp'+VT,t=>{t.colorSpace=T.SRGBColorSpace;t.anisotropy=petit?4:8;avance();ok(t)},undefined,non));
const gros=J.objets.filter(o=>o.uv!==undefined);total=gros.length+1;
const suf=n=>n?'_nuit':'_jour';
const[bin,...premieres]=await Promise.all([fetch(ICI+'maquette.bin.gz'+VT).then(r=>r.arrayBuffer()).then(b=>new Uint8Array(b)[0]===31?new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer():b).then(b=>(avance(),b)),...gros.map(o=>tex(o.nom+suf(cible)))]);
const G=new T.Group(),zones={};S.add(G);
const zone=id=>id&&LIEUX.some(l=>l.id===id)?(zones[id]??=(()=>{const g=new T.Group();g.userData={lieu:id,eclat:{value:0}};G.add(g);return g})()):G;
LIEUX.forEach(l=>zone(l.id));
const fondJ=new T.Color(...J.fond.jour),fondN=new T.Color(...J.fond.nuit),fond={value:new T.Color()};S.background=fond.value;
const vide=new T.DataTexture(new Uint8Array([0,0,0,255]),1,1);vide.needsUpdate=true;
const autres=[];
for(const o of J.objets){const g=new T.BufferGeometry();const p=new Float32Array(new Int16Array(bin,o.pos,o.nv*3));for(let i=0;i<p.length;i++)p[i]*=o.pas;g.setAttribute('position',new T.BufferAttribute(p,3));
 g.setIndex(new T.BufferAttribute(o.nv>65535?new Uint32Array(bin,o.idx,o.ni):new Uint16Array(bin,o.idx,o.ni),1));
 const z=zone(o.zone),eclat=z.userData.eclat||{value:0};let m;
 if(o.uv!==undefined){g.setAttribute('uv',new T.BufferAttribute(new Uint16Array(bin,o.uv,o.nv*2),2,true));const i=gros.indexOf(o),u={jour:{value:cible?vide:premieres[i]},nuit:{value:cible?premieres[i]:vide},t:temps,eclat,fond};autres.push([o.nom,u]);
  m=new T.ShaderMaterial({uniforms:u,vertexShader:'varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
   defines:{GN:o.zone==='fond'?'1.':'1.35'},fragmentShader:`uniform sampler2D jour,nuit;uniform float t,eclat;uniform vec3 fond;varying vec2 vUv;void main(){vec3 c=mix(texture2D(jour,vUv).rgb,texture2D(nuit,vUv).rgb*GN,t);${o.zone==='fond'?'vec2 q=abs(vUv-.5)*2.;c=mix(c,fond,smoothstep(.62,.97,max(q.x,q.y)));':''}gl_FragColor=vec4(c*(1.+eclat*.16),1.);\n#include <colorspace_fragment>\n}`})}
 else{g.setAttribute('cj',new T.BufferAttribute(new Uint8Array(bin,o.cj,o.nv*4),4,true));g.setAttribute('cn',new T.BufferAttribute(new Uint8Array(bin,o.cn,o.nv*4),4,true));
  m=new T.ShaderMaterial({uniforms:{t:temps,eclat},defines:{GN:'1.35'},side:T.DoubleSide,vertexShader:'attribute vec4 cj,cn;uniform float t;varying vec3 vC;void main(){vC=mix(pow(cj.rgb,vec3(2.2)),pow(cn.rgb,vec3(2.2))*GN,t);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
   fragmentShader:'uniform float eclat;varying vec3 vC;void main(){gl_FragColor=vec4(vC*(1.+eclat*.16),1.);\n#include <colorspace_fragment>\n}'})}
 const me=new T.Mesh(g,m);me.userData.fin=o.uv===undefined;z.add(me)}
/* l'autre moitié de la journée arrive ensuite, sans bloquer */
const cible0=cible;let pret2=false;const suite=Promise.all(autres.map(async([n,u])=>{u[cible0?'jour':'nuit'].value=await tex(n+suf(!cible0))})).then(()=>{pret2=true});

/* images et enseignes posées sur la maquette */
const cadre=(t,r,z=1)=>{const i=t.image.width/t.image.height;let a=1,b=1;if(i>r)a=r/i;else b=i/r;a/=z;b/=z;t.repeat.set(a,b);t.offset.set((1-a)/2,(1-b)/2)};
const charge=(p,r)=>new Promise(ok=>tl.load(p.img+(p.img.startsWith('http')?(p.img.includes('?')?'&':'?')+'c=1':''),t=>{t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;cadre(t,r,p.z||1);ok(t)},undefined,()=>ok(null)));
const P=id=>LIEUX.find(l=>l.id===id).p.map(i=>D.projets[i]);
const plans=[];let ecran;
for(const q of J.plans){const mat=new T.MeshBasicMaterial({color:0x222a30});const m=new T.Mesh(new T.PlaneGeometry(q.w,q.h),mat);m.position.set(...q.pos);m.rotation.y=q.ry;zone(q.zone).add(m);
 if(q.type==='enseigne'){const txt=q.txt[0]==='@'?TX.ens[+q.txt[1]]:q.txt,k=128,c=document.createElement('canvas');c.width=q.w*k;c.height=q.h*k;const g=c.getContext('2d');g.fillStyle=q.fond;g.fillRect(0,0,c.width,c.height);g.fillStyle=q.enc;g.textAlign='center';g.textBaseline='middle';let s=c.height*.74;const po=()=>g.font=`800 ${s}px "Red Hat Display","Noto Sans Hebrew",Arial`;po();const l=g.measureText(txt).width;if(l>c.width*.88){s*=c.width*.88/l;po()}g.fillText(txt,c.width/2,c.height*.54);
  const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;mat.map=t;plans.push([mat,.92,q.txt.startsWith('HADRIEN')?.22:.85])}
 else{plans.push([mat,.95,q.type==='ecran'?1:q.zone==='rien'?.62:.8]);if(q.type==='ecran')ecran=[mat,q.w/q.h];else{const p=P(q.p.lieu)[q.p.k];if(p)charge(p,q.w/q.h).then(t=>{if(t){mat.map=t;mat.pret=1;mat.needsUpdate=true}})}}}
{const p=P('films');let k=0;const vus=[];const suivant=async()=>{const i=k++%p.length;if(!(i in vus))vus[i]=await charge(p[i],ecran[1]);if(vus[i]){ecran[0].map=vus[i];ecran[0].pret=1;ecran[0].needsUpdate=true}setTimeout(suivant,vus[i]?3800:80)};suivant()}

/* ce qui bouge : éclairé en direct, avec une ombre douce au sol */
const hemi=new T.HemisphereLight(0xffffff,0xb0a690,1.7),sun=new T.DirectionalLight(0xffedd0,2);sun.position.set(-19,27,17);S.add(hemi,sun);
const LM=new T.MeshLambertMaterial({vertexColors:true});
const PIV=[[0,0,0],[-.062,.4,0],[.062,.4,0],[-.158,.72,0],[.158,.72,0]];
const assemble=(fait)=>{const lots=[[],[],[],[],[]],C=new T.Color(),mt=new T.Matrix4(),e=new T.Euler();fait((geo,coul,x,y,z,rx,ry,rz,k)=>{const g=geo.index?geo.toNonIndexed():geo;g.applyMatrix4(mt.makeRotationFromEuler(e.set(rx,ry,rz)).setPosition(x-PIV[k][0],y-PIV[k][1],z-PIV[k][2]));C.set(coul);const n=g.attributes.position.count,c=new Float32Array(n*3);for(let i=0;i<n;i++)c.set([C.r,C.g,C.b],i*3);lots[k].push([g.attributes.position.array,g.attributes.normal.array,c])});
 const r=new T.Group();r.membres=[];lots.forEach((l,k)=>{if(!l.length)return;const g=new T.BufferGeometry();['position','normal','color'].forEach((n,j)=>{const t=new Float32Array(l.reduce((a,b)=>a+b[j].length,0));let i=0;for(const b of l){t.set(b[j],i);i+=b[j].length}g.setAttribute(n,new T.BufferAttribute(t,3))});const m=new T.Mesh(g,LM);m.position.set(...PIV[k]);r.add(m);r.membres[k]=m});return r};
const ot=(()=>{const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d'),d=g.createRadialGradient(32,32,4,32,32,32);d.addColorStop(0,'rgba(20,24,40,.62)');d.addColorStop(.55,'rgba(20,24,40,.3)');d.addColorStop(1,'rgba(20,24,40,0)');g.fillStyle=d;g.fillRect(0,0,64,64);return new T.CanvasTexture(c)})();
const om=new T.MeshBasicMaterial({map:ot,transparent:true,depthWrite:false});
const ombre=(g,w,d,dx=0,dz=0)=>{const m=new T.Mesh(new T.PlaneGeometry(w,d),om);m.rotation.x=-Math.PI/2;m.position.set(dx,.02,dz);g.add(m)};
const pas=(g,ph,amp)=>{const s=Math.sin(ph)*amp;g.membres[1].rotation.x=s;g.membres[2].rotation.x=-s;g.membres[3].rotation.x=-s*.8;g.membres[4].rotation.x=s*.8;g.membres[0].position.y=Math.abs(Math.cos(ph))*.025*(amp>.1?1:0)};
const gens=[[8,-7.6,-4.55,16],[9,17,-3.85,-22],[10,-18.8,12.4,9],[11,-5.4,12.6,12],[13,19.4,12.7,-9]].map(([n,x,z,l],i)=>{const g=assemble(f=>figure(T,n,f));ombre(g,.75,.6,.08,-.04);S.add(g);return{g,x,z,l,o:i*7.3}});
const roule=[['#d1452f',-.78,1,8,2.1],['#3d6fb5',-2.42,-1,27,1.7],['#e3c04a',-.78,1,34,2.1]].map(([c,z,s,o,v])=>{const g=assemble(f=>voiture(T,c,f));ombre(g,2.7,1.7,.15,-.1);g.position.z=z;g.rotation.y=s>0?0:Math.PI;S.add(g);return{g,s,o,v}});
const fum=[...Array(6)].map((_,i)=>{const m=new T.Mesh(new T.IcosahedronGeometry(.34,2),new T.MeshLambertMaterial({color:0xffffff,transparent:true}));S.add(m);return{m,o:i/6}});
const vol=[...Array(6)].map((_,i)=>{const g=new T.Group(),geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute([0,0,.09,0,0,-.09,.46,.05,-.05],3));const m=new T.MeshBasicMaterial({color:0xffffff,side:T.DoubleSide});const a=new T.Mesh(geo,m),b=new T.Mesh(geo,m);b.scale.x=-1;g.add(a,b);S.add(g);return{g,a,b,o:i*.21+(i%2)*.1,r:i%3}});

/* le personnage : flèches, ZQSD ou un clic au sol */
const moi=assemble(f=>figure(T,3,f,{bonnet:'#e2482d',tenue:['#f2e7cf','#2c4f86']}));moi.scale.setScalar(1.3);ombre(moi,.8,.65,.08,-.04);S.add(moi);
const pos=moi.position.set(.6,.14,7.3);moi.rotation.y=.6;let marche=false,but=null,phase=0,vit=0;
const MURS=[[-18.95,-8.2,-12.6,-4.95],[-4.2,5.6,-12.8,-5.4],[9.7,18.7,-12.2,-5.3],[-18.5,-10.7,2.3,8.5],[2.1,5.7,2.9,6.3],[10.5,19.1,2,11.15],[-7.9,-7.2,7.6,9.6],[8.1,9,8.6,10.6],[1.8,2.6,7.35,7.65],[3.4,6.3,7.35,7.65]],
 RONDS=[[-2.6,8.2,1.5],[-.6,4.7,.5],[6.6,1,.5],[-5.6,2.6,.25],[-3.4,3.4,.25],[-.6,2.2,.25],[1,9.6,.25],[6.4,11,.25],[6.6,7.4,.25],[-5.7,10.8,.25],[-18.8,11.6,.3],[-10.4,11.4,.3],[-4.6,10.9,.7],[1.8,10.9,.7]],
 TROT=[[-13.6,-8.6,12.4,10.6],[.7,-8.6,12.8,10.6],[14.2,-8.6,11.6,10.6],[-14.4,6.6,10.8,13],[.5,6.6,15.4,13],[14.8,6.6,10.3,13]],
 PORTES={sabotage:[-15.4,9.3],films:[.7,-4.3],jeux:[14.2,-4.3],unreal:[-9.8,-4.2],rien:[14.8,12],outils:[-2.6,10.1],maison:[3,7]};
const libre=(x,z)=>Math.abs(x)<20.1&&z>-14&&z<14.1&&!MURS.some(m=>x>m[0]-.22&&x<m[1]+.22&&z>m[2]-.22&&z<m[3]+.22)&&!RONDS.some(r=>Math.hypot(x-r[0],z-r[1])<r[2]+.2);
const touches=new Set(),SENS={ArrowUp:[0,-1],KeyW:[0,-1],ArrowDown:[0,1],KeyS:[0,1],ArrowLeft:[-1,0],KeyA:[-1,0],ArrowRight:[1,0],KeyD:[1,0]};
const bp=$('#promener'),AI=$('#aide');
const mode=b=>{marche=b;if(!b){but=null;touches.clear()}document.body.classList.toggle('marche',b);bp.textContent=b?TX.vue:TX.promener};
bp.hidden=false;bp.onclick=()=>{mode(!marche);bp.blur()};mode(false);
let proche=null;
addEventListener('keydown',e=>{if(ouvert||document.body.classList.contains('enliste')||e.ctrlKey||e.metaKey||e.altKey)return;if(SENS[e.code]){e.preventDefault();touches.add(e.code);but=null;if(!marche)mode(true)}else if(e.key==='Enter'&&marche&&proche&&!e.target.closest('button,a,summary')){location.hash=proche}else if(e.key==='Escape'&&marche)mode(false)});
addEventListener('keyup',e=>touches.delete(e.code));addEventListener('blur',()=>touches.clear());
const avanceMoi=dt=>{let dx=0,dz=0;if(!ouvert)for(const k of touches){dx+=SENS[k][0];dz+=SENS[k][1]}
 if(dx||dz){const a=c.a,x=dx*Math.cos(a)+dz*Math.sin(a),z=-dx*Math.sin(a)+dz*Math.cos(a),l=Math.hypot(x,z);dx=x/l;dz=z/l}else if(but){dx=but[0]-pos.x;dz=but[1]-pos.z;const l=Math.hypot(dx,dz);if(l<.12){but=null;dx=dz=0}else{dx/=l;dz/=l}}
 const va=dx||dz?1:0;vit+=(va-vit)*Math.min(1,dt*10);if(va){const d=3.6*dt;let b=false;if(libre(pos.x+dx*d,pos.z)){pos.x+=dx*d;b=Math.abs(dx)>.05}if(libre(pos.x,pos.z+dz*d)){pos.z+=dz*d;b=b||Math.abs(dz)>.05}if(!b)but=null;const r=Math.atan2(dx,dz);let e=(r-moi.rotation.y+Math.PI*3)%(Math.PI*2)-Math.PI;moi.rotation.y+=e*Math.min(1,dt*12)}
 const y=TROT.some(t=>Math.abs(pos.x-t[0])<t[2]/2&&Math.abs(pos.z-t[1])<t[3]/2)?.14:0;pos.y+=(y-pos.y)*Math.min(1,dt*16);phase+=dt*11*vit;pas(moi,phase,.75*vit);
 proche=null;if(marche&&!ouvert)for(const k in PORTES)if(Math.hypot(pos.x-PORTES[k][0],pos.z-PORTES[k][1])<(k==='rien'||k==='films'?2.6:2))proche=k;
 AI.hidden=!marche||!!ouvert;const m=proche?TX.entrer.replace('%',LIEUX.find(l=>l.id===proche).nom):TX.aide;if(AI.textContent!==m)AI.textContent=m;AI.classList.toggle('porte',!!proche);if(proche)peint(AI,proche)};
AI.onclick=()=>{if(proche)location.hash=proche};

/* jour / nuit */
const mel=(o,a,b,t)=>o.copy(a).lerp(b,t),cJ=new T.Color(0xffffff),cN=new T.Color(0x7f95e0),sJ=new T.Color(0xffedd0),sN=new T.Color(0x8ea6ff);
const eclaire=()=>{temps.value=nuit;mel(fond.value,fondJ,fondN,nuit);mel(hemi.color,cJ,cN,nuit);hemi.intensity=1.7-1.05*nuit;mel(sun.color,sJ,sN,nuit);sun.intensity=2-1.65*nuit;om.opacity=1-.35*nuit};
const bj=$('#heure');const dit=()=>{bj.textContent=cible?TX.jour:TX.nuit;document.body.classList.toggle('nuit',!!cible)};eclaire();dit();
bj.hidden=false;bj.onclick=async()=>{const v=1-cible;if(!pret2){bj.disabled=true;await suite;bj.disabled=false}cible=v;if(calme){nuit=cible;eclaire()}dit()};

/* caméra */
const VUES={films:[.7,4,-5.5,26,-.2,.32],jeux:[13.6,3.6,-5.5,27,-.86,.4],unreal:[-13.6,3,-5,28,.82,.5],sabotage:[-14.2,3.4,7.4,25],outils:[-2.6,1.6,8.4,13],maison:[3.9,1.9,5.4,15],rien:[14.8,3.4,9,28]};
const v={x:0,y:1.6,z:0,d:112,a:.5,e:.6};let HV=0,sx=0,sy=0,tx=0,ty=0,az=0,px=-7.5,pz=-.5,mx=0,my=0,W=1,H=1;
const taille=()=>{W=innerWidth;H=innerHeight;HV=0;cam.aspect=W/H};addEventListener('resize',taille);taille();
const vise=()=>{const asp=W/H,pt=etroit();if(ouvert&&VUES[ouvert.id]){const q=VUES[ouvert.id];v.x=q[0];v.y=q[1];v.z=q[2];v.d=q[3]*(pt?1.75*Math.max(1,.62/asp):1.5);v.a=q[4]??.34;v.e=q[5]??.36;tx=pt?0:Math.min(620,W*.46)/2;ty=pt?H*.28:0}
 else if(marche){v.x=pos.x;v.y=1.4;v.z=pos.z;v.d=pt?52:40;v.a=.5+az*.6;v.e=.56;tx=0;ty=0}
 else{v.x=0;v.y=1.2;v.z=1.2;v.d=Math.max(114,164/asp);if(asp<.8){v.d=70/Math.max(asp,.42);v.x=px;v.z=pz;v.a=.42;v.e=.66}else{v.a=.5+az;v.e=.62}tx=asp<.8?0:-W*.05;ty=asp<.8?-H*.045:-H*.02}};
vise();const c=calme||ouvert?{...v}:{...v,d:v.d*1.45,a:v.a+.55,e:v.e+.28};let depart=0;
// étiquettes
const et=LIEUX.map(l=>{const b=document.createElement('button');b.type='button';b.className='et';peint(b,l.id);b.textContent=l.nom;b.onclick=()=>{retour=b;location.hash=l.id};$('#etiquettes').append(b);const bb=new T.Box3().setFromObject(zones[l.id]),m=bb.getCenter(new T.Vector3());return{b,p:new T.Vector3(m.x,l.id==='rien'?6.6:Math.min(bb.max.y,9)+.9,m.z),l}});
// souris et doigt
const ray=new T.Raycaster(),pt=new T.Vector2(),sol=new T.Plane(new T.Vector3(0,1,0),-.1),PV=new T.Vector3();let tire=null,parcouru=0,survol=null;
const cibles=[];G.traverse(o=>{if(o.isMesh&&!o.userData.fin)cibles.push(o)});
const vers=e=>{pt.set(e.clientX/W*2-1,1-e.clientY/H*2);ray.setFromCamera(pt,cam)};
const sous=e=>{vers(e);const i=ray.intersectObjects(cibles,false)[0];let o=i&&i.object;while(o&&!o.userData.lieu)o=o.parent;return o?o.userData.lieu:null};
const cv=$('#c');
cv.addEventListener('pointerdown',e=>{tire={x:e.clientX,y:e.clientY,a:az,px,pz};document.body.classList.add('promene');parcouru=0;cv.setPointerCapture(e.pointerId)});
cv.addEventListener('pointermove',e=>{mx=e.clientX/W-.5;my=e.clientY/H-.5;if(tire){const d=e.clientX-tire.x;parcouru=Math.max(parcouru,Math.abs(d)+Math.abs(e.clientY-tire.y));if(!ouvert&&!marche&&W/H<.8){const k=v.d*2*Math.tan(Math.PI/18)/H,u=-d*k,w=-(e.clientY-tire.y)*k/Math.sin(.66);px=Math.max(-13,Math.min(13,tire.px+u*Math.cos(.42)+w*Math.sin(.42)));pz=Math.max(-7,Math.min(8,tire.pz-u*Math.sin(.42)+w*Math.cos(.42)))}else if(!ouvert)az=Math.max(-.6,Math.min(.5,tire.a-d/W*2))}else if(e.pointerType==='mouse'){survol=sous(e);cv.style.cursor=survol?'pointer':'grab'}});
cv.addEventListener('pointerup',e=>{if(tire&&parcouru<7){const l=sous(e);if(l)location.hash=l;else if(ouvert)location.hash='';else if(ray.ray.intersectPlane(sol,PV)&&Math.abs(PV.x)<20.4&&Math.abs(PV.z)<14.4){but=[PV.x,PV.z];if(!marche)mode(true)}}tire=null});
cv.addEventListener('pointercancel',()=>tire=null);

const V=new T.Vector3();let avant=0;
const image3d=t=>{requestAnimationFrame(image3d);if(document.hidden||document.body.classList.contains('enliste'))return;const dt=Math.min(.1,(t-avant)/1000);avant=t;depart+=dt;
 avanceMoi(dt);vise();const k=calme?1:1-Math.exp(-dt*(tire&&!ouvert?16:depart<3.2&&!ouvert&&!marche?1.5:4.2));for(const n in c)c[n]+=(v[n]-c[n])*k;sx+=(tx-sx)*k;sy+=(ty-sy)*k;
 const a=c.a+(calme?0:mx*.05),e=c.e+(calme?0:my*.03);
 cam.position.set(c.x+Math.sin(a)*Math.cos(e)*c.d,c.y+Math.sin(e)*c.d,c.z+Math.cos(a)*Math.cos(e)*c.d);cam.lookAt(c.x,c.y,c.z);
 cam.near=Math.max(1,c.d*.4);cam.far=c.d*2.2+90;
 const hv=ouvert&&etroit()?Math.round(H*.44):H;if(hv!==HV){HV=hv;cv.style.height=hv+'px';R.setSize(W,hv,false)}cam.setViewOffset(W,H,sx,sy,W,hv);
 if(nuit!==cible){nuit+=Math.sign(cible-nuit)*dt/1.4;if((cible-nuit)*(cible?1:-1)<0||Math.abs(cible-nuit)<.01)nuit=cible;eclaire()}
 for(const[m,j,n]of plans){const l=j+(n-j)*nuit;if(m.map)m.color.setScalar(l*l)}
 if(!calme){for(const q of roule){const u=((t/1000*q.v+q.o)%52);q.g.position.x=q.s*(u-26);const b=(20.2-Math.abs(q.g.position.x))/1.1;q.g.visible=b>0;q.g.scale.setScalar(Math.max(.01,Math.min(1,b)))}
  for(const f of fum){const u=(t/6500+f.o)%1;f.m.position.set(-9.4+u*1.6,6.9+u*3.4,-13.3+Math.sin(u*5+f.o*9)*.25);f.m.scale.setScalar(.5+u*1.9);f.m.material.opacity=Math.min(1,u*6)*(1-u)*.7}
  for(const q of vol){const u=t/1000*.16+q.o,b=Math.sin(t/110+q.o*30)*.6;q.g.position.set(Math.cos(u)*(13+q.r*1.4)-2,14+q.r*.6+Math.sin(u*2)*.8,Math.sin(u)*(9+q.r)-3);q.g.rotation.y=-u;q.g.visible=nuit<.5;q.a.rotation.z=b;q.b.rotation.z=-b}}
 gens.forEach(p=>{const L=Math.abs(p.l),q=((calme?0:t/1000*.85)+p.o)%(L*2),d=q>L?L*2-q:q,s=Math.sign(p.l)*(q>L?-1:1);p.g.position.set(p.x+Math.sign(p.l)*d,.14,p.z);p.g.rotation.y=s*Math.PI/2;pas(p.g,t/125+p.o,.55)});
 for(const id in zones){const z=zones[id],s=survol===id&&!ouvert||proche===id?1:0,u=z.userData.eclat;u.value+=(s-u.value)*Math.min(1,dt*10)}
 R.render(S,cam);window.appels=R.info.render.calls;if(!window.dessine){window.dessine=1;document.body.classList.add('dessine')}
 for(const o of et){V.copy(o.p).project(cam);o.b.style.transform=`translate(-50%,-100%) translate(${((V.x+1)/2*W).toFixed(1)}px,${((1-V.y)/2*H).toFixed(1)}px)`;o.b.classList.toggle('sur',survol===o.l.id||proche===o.l.id)}
};
requestAnimationFrame(image3d);document.body.classList.add('pret');
}
