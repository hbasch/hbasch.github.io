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
let finesse=Math.min(devicePixelRatio,2);R.setPixelRatio(finesse);
const petit=etroit();
const h=new Date().getHours();let nuit=(h>=18||h<7)?1:0,cible=nuit;
const temps={value:nuit};
/* chargement, avec avancement */
const barre=$('#charge');let faits=0,total=1;const avance=()=>{barre.style.transform=`scaleX(${Math.min(1,++faits/total)})`};
const J=await(await fetch(ICI+'maquette.json'+VT)).json();
const tl=new T.TextureLoader();tl.setCrossOrigin('anonymous');
const tex=(nom,essai=0)=>new Promise((ok,non)=>tl.load(ICI+'tex/'+nom+'.webp'+VT+(essai?'&e='+essai:''),t=>{t.colorSpace=T.SRGBColorSpace;t.anisotropy=petit?4:8;avance();ok(t)},undefined,e=>essai<2?setTimeout(()=>tex(nom,essai+1).then(ok,non),600):non(e)));
const gros=J.objets.filter(o=>o.uv!==undefined);total=gros.length+1;
const suf=n=>n?'_nuit':'_jour';
const police=Promise.race([document.fonts?document.fonts.load('800 40px "Red Hat Display"','AÉż'):0,new Promise(o=>setTimeout(o,2500))]).catch(()=>{});
const[bin,,...premieres]=await Promise.all([fetch(ICI+'maquette.bin.gz'+VT).then(r=>r.arrayBuffer()).then(b=>new Uint8Array(b)[0]===31?new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer():b).then(b=>(avance(),b)),police,...gros.map(o=>tex(o.nom+suf(cible)))]);
const G=new T.Group(),zones={};S.add(G);
const zone=id=>id&&LIEUX.some(l=>l.id===id)?(zones[id]??=(()=>{const g=new T.Group();g.userData={lieu:id,eclat:{value:0}};G.add(g);return g})()):G;
LIEUX.forEach(l=>zone(l.id));
const fondJ=new T.Color(...J.fond.jour),fondN=new T.Color(...J.fond.nuit),fond={value:new T.Color()};S.background=fond.value;
const vide=new T.DataTexture(new Uint8Array([0,0,0,255]),1,1);vide.needsUpdate=true;
const autres=[];
/* le fichier garde les différences d'un sommet au suivant : on refait les sommes */
const l16=(o,n,c,T_)=>{const q=new Uint8Array(bin,o,n*c*2),r=new T_(n*c),m=n*c;for(let k=0;k<c;k++){let a=0;for(let i=0,j=k*n;i<n;i++,j++){const z=q[j]|q[m+j]<<8;a+=(z>>>1)^-(z&1);r[i*c+k]=a}}return r};
const l8=(o,n)=>{const q=new Uint8Array(bin,o,n*3),r=new Uint8Array(n*4);for(let k=0;k<3;k++){let a=0;for(let i=0,j=k*n;i<n;i++,j++){const z=q[j];a=(a+((z>>>1)^-(z&1)))&127;r[i*4+k]=a<<1}}return r};
const lix=(o,m,n)=>{const q=new Uint8Array(bin,o,m*3),r=n>65535?new Uint32Array(m):new Uint16Array(m);let h=0;for(let i=0;i<m;i++){const v=h-(q[i]|q[m+i]<<8|q[2*m+i]<<16);r[i]=v;if(v===h)h++}return r};
for(const o of J.objets){const g=new T.BufferGeometry();const p=Float32Array.from(l16(o.pos,o.nv,3,Int16Array));for(let i=0;i<p.length;i++)p[i]*=o.pas;g.setAttribute('position',new T.BufferAttribute(p,3));
 g.setIndex(new T.BufferAttribute(lix(o.idx,o.ni,o.nv),1));
 const z=zone(o.zone),eclat=z.userData.eclat||{value:0};let m;
 if(o.uv!==undefined){g.setAttribute('uv',new T.BufferAttribute(l16(o.uv,o.nv,2,Uint16Array),2,true));const i=gros.indexOf(o),u={jour:{value:cible?vide:premieres[i]},nuit:{value:cible?premieres[i]:vide},t:temps,eclat,fond};autres.push([o.nom,u]);
  m=new T.ShaderMaterial({uniforms:u,vertexShader:'varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
   defines:{GN:o.zone==='fond'?'1.':'1.35'},fragmentShader:`uniform sampler2D jour,nuit;uniform float t,eclat;uniform vec3 fond;varying vec2 vUv;void main(){vec3 c=mix(texture2D(jour,vUv).rgb,texture2D(nuit,vUv).rgb*GN,t);${o.zone==='fond'?'vec2 q=abs(vUv-.5)*2.;c=mix(c,fond,smoothstep(.62,.97,max(q.x,q.y)));':''}gl_FragColor=vec4(c*(1.+eclat*.16),1.);\n#include <colorspace_fragment>\n}`})}
 else{g.setAttribute('cj',new T.BufferAttribute(l8(o.cj,o.nv),4,true));g.setAttribute('cn',new T.BufferAttribute(l8(o.cn,o.nv),4,true));
  m=new T.ShaderMaterial({uniforms:{t:temps,eclat},defines:{GN:'1.35'},side:T.DoubleSide,vertexShader:'attribute vec4 cj,cn;uniform float t;varying vec3 vC;void main(){vC=mix(pow(cj.rgb,vec3(2.2)),pow(cn.rgb,vec3(2.2))*GN,t);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
   fragmentShader:'uniform float eclat;varying vec3 vC;void main(){gl_FragColor=vec4(vC*(1.+eclat*.16),1.);\n#include <colorspace_fragment>\n}'})}
 const me=new T.Mesh(g,m);me.userData.fin=o.uv===undefined;z.add(me)}
/* l'autre moitié de la journée arrive ensuite, sans bloquer */
const cible0=cible;let pret2=false;const suite=Promise.all(autres.map(async([n,u])=>{const a=cible0?'jour':'nuit',b=cible0?'nuit':'jour';try{const t=await tex(n+suf(!cible0));R.initTexture(t);u[a].value=t}catch(e){u[a].value=u[b].value}})).then(()=>{pret2=true});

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
 const r=new T.Group();r.membres=[];r.mat=LM.clone();lots.forEach((l,k)=>{if(!l.length)return;const g=new T.BufferGeometry();['position','normal','color'].forEach((n,j)=>{const t=new Float32Array(l.reduce((a,b)=>a+b[j].length,0));let i=0;for(const b of l){t.set(b[j],i);i+=b[j].length}g.setAttribute(n,new T.BufferAttribute(t,3))});const m=new T.Mesh(g,r.mat);m.position.set(...PIV[k]);r.add(m);r.membres[k]=m});return r};
const ot=(()=>{const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d'),d=g.createRadialGradient(32,32,4,32,32,32);d.addColorStop(0,'rgba(20,24,40,.62)');d.addColorStop(.55,'rgba(20,24,40,.3)');d.addColorStop(1,'rgba(20,24,40,0)');g.fillStyle=d;g.fillRect(0,0,64,64);return new T.CanvasTexture(c)})();
const om=new T.MeshBasicMaterial({map:ot,transparent:true,depthWrite:false});
const ombre=(g,w,d,dx=0,dz=0)=>{const m=new T.Mesh(new T.PlaneGeometry(w,d),om);m.rotation.x=-Math.PI/2;m.position.set(dx,.02,dz);g.add(m)};
const pas=(g,ph,amp)=>{const s=Math.sin(ph)*amp;g.membres[1].rotation.x=s;g.membres[2].rotation.x=-s;g.membres[3].rotation.x=-s*.8;g.membres[4].rotation.x=s*.8;g.membres[0].position.y=Math.abs(Math.cos(ph))*.025*(amp>.1?1:0)};
/* plan du quartier : où l'on peut marcher (pas de 20 cm) et où le soleil arrive */
const PL=J.plan,NX=PL.nx,NZ=PL.nz,octets=b=>Uint8Array.from(atob(b),c=>c.charCodeAt(0)),bits=octets(PL.libre),soleil=octets(PL.soleil);
const case_=(x,z)=>{const i=Math.floor((x-PL.x0)/PL.pas),j=Math.floor((z-PL.z0)/PL.pas);return i<0||j<0||i>=NX||j>=NZ?-1:j*NX+i};
const ok_=k=>k>=0&&bits[k>>3]>>(k&7)&1,cx=k=>PL.x0+(k%NX+.5)*PL.pas,cz=k=>PL.z0+(Math.floor(k/NX)+.5)*PL.pas;
const lum=(x,z)=>{const u=(x-PL.x0)/(PL.pas*2)-.5,w=(z-PL.z0)/(PL.pas*2)-.5,n=NX/2,m=NZ/2,i=Math.max(0,Math.min(n-2,Math.floor(u))),j=Math.max(0,Math.min(m-2,Math.floor(w))),a=Math.max(0,Math.min(1,u-i)),b=Math.max(0,Math.min(1,w-j)),k=j*n+i;return((soleil[k]*(1-a)+soleil[k+1]*a)*(1-b)+(soleil[k+n]*(1-a)+soleil[k+n+1]*a)*b)/255};
const LAMPES=[[-5.9,5.8],[.4,6],[6.9,3],[2.6,11.8],[-8.2,-4.1],[7.1,-4.1],[-10,1.2],[-18.9,-4],[19,-4],[-14.4,9.7],[.7,-3.2],[14.2,-4.2],[-2.6,8.2],[14.6,12.1],[-14,-4.4],[3.6,6.8]];
const teinte=(g,x,z)=>{let n=0;if(nuit>0)for(const l of LAMPES)n=Math.max(n,1-Math.hypot(x-l[0],z-l[1])/3.6);const j=.56+.44*lum(x,z),q=.75+1.5*Math.max(0,n)**1.5;g.mat.color.setRGB(j+(q-j)*nuit,j+(q*.86-j)*nuit,j+(q*.68-j)*nuit)};
const TROT=[[-13.6,-8.6,12.4,10.6],[.7,-8.6,12.8,10.6],[14.2,-8.6,11.6,10.6],[-14.4,6.6,10.8,13],[.5,6.6,15.4,13],[14.8,6.6,10.3,13]];
const surTrot=(x,z)=>TROT.some(t=>Math.abs(x-t[0])<t[2]/2&&Math.abs(z-t[1])<t[3]/2);
const cout=new Uint8Array(NX*NZ);for(let k=0;k<cout.length;k++){const x=cx(k),z=cz(k);cout[k]=surTrot(x,z)||x>-6.3&&x<-2.3&&z>-3.5&&z<.3?1:9}
const pres=(x,z)=>{const k=case_(Math.max(-19.9,Math.min(19.9,x)),Math.max(-13.9,Math.min(13.9,z)));if(ok_(k))return k;let m=-1,d=1e9;for(let r=1;r<34&&m<0;r++)for(let j=-r;j<=r;j++)for(let i=-r;i<=r;i++)if(Math.max(Math.abs(i),Math.abs(j))===r){const u=k%NX+i,w=Math.floor(k/NX)+j;if(u<0||w<0||u>=NX||w>=NZ)continue;const q=w*NX+u,e=i*i+j*j;if(ok_(q)&&e<d){d=e;m=q}}return m};
const droit=(a,b,sage)=>{const xa=cx(a),za=cz(a),dx=cx(b)-xa,dz=cz(b)-za,n=Math.ceil(Math.hypot(dx,dz)/.08);for(let i=0;i<=n;i++){const k=case_(xa+dx*i/n,za+dz*i/n);if(!ok_(k)||sage&&cout[k]>1)return false}return true};
/* itinéraire le moins coûteux ; « sage » : évite la chaussée et prend le passage piéton */
const chemin=(x0,z0,x1,z1,sage)=>{const A=pres(x0,z0),B=pres(x1,z1);if(A<0||B<0)return null;const D_=new Float32Array(NX*NZ).fill(1e9),de=new Int32Array(NX*NZ).fill(-1),tas=[[0,A]];D_[A]=0;
 const met=q=>{let i=tas.push(q)-1;while(i){const p=i-1>>1;if(tas[p][0]<=q[0])break;tas[i]=tas[p];i=p}tas[i]=q},ote=()=>{const t=tas[0],q=tas.pop();if(tas.length){let i=0;for(;;){let e=2*i+1;if(e>=tas.length)break;if(e+1<tas.length&&tas[e+1][0]<tas[e][0])e++;if(tas[e][0]>=q[0])break;tas[i]=tas[e];i=e}tas[i]=q}return t};
 const bx=B%NX,bz=Math.floor(B/NX);while(tas.length){const[,k]=ote();if(k===B)break;const u=k%NX,w=Math.floor(k/NX);for(let j=-1;j<2;j++)for(let i=-1;i<2;i++){if(!i&&!j)continue;const a=u+i,b=w+j,q=b*NX+a;if(a<0||b<0||a>=NX||b>=NZ||!ok_(q)||i&&j&&(!ok_(k+i)||!ok_(k+j*NX)))continue;const d=D_[k]+(i&&j?1.414:1)*(sage?cout[q]:1);if(d<D_[q]-1e-4){D_[q]=d;de[q]=k;met([d+Math.hypot(a-bx,b-bz),q])}}}
 if(A!==B&&de[B]<0)return null;const l=[B];while(l[0]!==A)l.unshift(de[l[0]]);const r=[];let i=0;while(i<l.length-1){let j=Math.min(l.length-1,i+90);while(j>i+1&&!droit(l[i],l[j],sage))j--;r.push([cx(l[j]),cz(l[j])]);i=j}return r.length?r:[[cx(B),cz(B)]]};
const tourne=(g,dx,dz,k)=>{const e=((Math.atan2(dx,dz)-g.rotation.y)%(Math.PI*2)+Math.PI*3)%(Math.PI*2)-Math.PI;g.rotation.y+=e*k};
/* passants : ils vont d'un endroit à l'autre par les trottoirs, et s'arrêtent pour le personnage */
const BUTS=[[-19,3],[-9,3],[-9.2,9.4],[-15.4,12.6],[-10,12.2],[-6.8,12.4],[-1,12.2],[7,12.8],[7.4,4.6],[-5,1.2],[3,1.4],[-9,-3.9],[-7.3,-8],[-5.4,-4.2],[2.9,-4.6],[7.6,-8],[8.9,-4],[14.2,-4.4],[19.4,-5],[11,12.4],[17.6,12.6],[-1.6,10.6],[1.2,5],[-4.8,-1.6]];
const gens=[8,9,10,11,13,6].map((n,i)=>{const g=assemble(f=>figure(T,n,f)),b=BUTS[[1,13,4,7,20,16][i]],k=pres(...b);ombre(g,.75,.6,.08,-.04);g.position.set(cx(k),.14,cz(k));g.rotation.y=i*1.3;S.add(g);return{g,l:[],pause:.4*i,ph:i,v:0,al:.78+.05*(i%4)}});
const marcheGens=(dt)=>{for(const p of gens){const q=p.g.position;let va=0;if(!p.l.length){p.pause-=dt;if(p.pause<0){const b=BUTS[Math.floor(Math.random()*BUTS.length)];p.l=chemin(q.x,q.z,b[0],b[1],true)||[];p.pause=1+Math.random()*4;if(p.l.length)break}}
  else{const dx=p.l[0][0]-q.x,dz=p.l[0][1]-q.z,d=Math.hypot(dx,dz);if(d<.09)p.l.shift();else{const ux=dx/d,uz=dz/d;const mx_=pos.x-q.x,mz=pos.z-q.z,dm=Math.hypot(mx_,mz);let bloque=dm<.75&&mx_*ux+mz*uz>0;
    if(!bloque&&cout[case_(q.x+ux*.5,q.z+uz*.5)]===9||q.z>-3.6&&q.z<.4&&q.x<8)for(const c_ of roule)if(!surTrot(q.x+ux*.6,q.z+uz*.6)&&surTrot(q.x,q.z)&&c_.v>.6&&Math.abs(c_.x-q.x)<3)bloque=true;
    if(bloque){if(dm<.9)tourne(p.g,mx_,mz,Math.min(1,dt*6));p.bloc=(p.bloc||0)+dt;if(p.bloc>4&&dm<.9){p.l=[];p.pause=0;p.bloc=0}}else{p.bloc=0;va=1;const e=Math.min(d,p.al*dt);q.x+=ux*e;q.z+=uz*e;tourne(p.g,ux,uz,Math.min(1,dt*7))}}}
  p.v+=(va-p.v)*Math.min(1,dt*8);p.ph+=dt*8.6*p.v;pas(p.g,p.ph,.55*p.v);const y=surTrot(q.x,q.z)?.14:0;q.y+=(y-q.y)*Math.min(1,dt*14);teinte(p.g,q.x,q.z)}};
/* voitures : elles freinent pour les piétons et pour celle de devant ; phares la nuit */
const lueur=(()=>{const c=document.createElement('canvas');c.width=128;c.height=64;const g=c.getContext('2d'),i=g.createImageData(128,64);for(let y=0;y<64;y++)for(let x=0;x<128;x++){const u=x/127,w=Math.abs(y-31.5)/31.5,l=.32+.6*u,a=Math.max(0,1-w/l)**1.4*Math.min(1,u*9)*(1-u)**1.5;i.data.set([255,214,150,a*255],(y*128+x)*4)}g.putImageData(i,0,0);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return t})();
const phare=new T.MeshBasicMaterial({map:lueur,transparent:true,depthWrite:false,blending:T.AdditiveBlending,opacity:0});
const roule=[['#d1452f',-.78,1,8,2.1],['#3d6fb5',-2.42,-1,27,1.7],['#e3c04a',-.78,1,34,2.1]].map(([c,z,s,u,vm])=>{const g=assemble(f=>voiture(T,c,f));ombre(g,2.7,1.7,.15,-.1);const h=new T.Mesh(new T.PlaneGeometry(3.4,1.9),phare);h.rotation.x=-Math.PI/2;h.position.set(2.55,.035,0);g.add(h);g.position.z=z;g.rotation.y=s>0?0:Math.PI;S.add(g);return{g,h,s,u,vm,v:vm,z,x:s*(u-26)}});
const avanceAutos=dt=>{for(const q of roule){let libre_=1;const gene=(x,z)=>{const d=(x-q.x)*q.s,l=Math.abs(z-q.z);if(l<.95&&d>-.8&&d<3.4)libre_=Math.min(libre_,Math.max(0,(d-1.7)/1.7))};
  if(marche)gene(pos.x,pos.z);for(const p of gens)gene(p.g.position.x,p.g.position.z);
  for(const o of roule)if(o!==q&&o.s===q.s){const d=(o.u-q.u+52)%52;if(d<4.6)libre_=Math.min(libre_,Math.max(0,(d-3)/1.6))}
  const cv_=q.vm*libre_;q.v+=(cv_-q.v)*Math.min(1,dt*(cv_<q.v?9:1.6));if(q.v<.02)q.v=0;q.u=(q.u+q.v*dt)%52;q.x=q.s*(q.u-26);q.g.position.x=q.x;const b=(20.2-Math.abs(q.x))/1.1;q.g.visible=b>0;q.g.scale.setScalar(Math.max(.01,Math.min(1,b)));q.h.visible=nuit>.02;teinte(q.g,q.x,q.z)}};
const fum=[...Array(6)].map((_,i)=>{const m=new T.Mesh(new T.IcosahedronGeometry(.34,2),new T.MeshLambertMaterial({color:0xffffff,transparent:true}));S.add(m);return{m,o:i/6}});
const vol=[...Array(6)].map((_,i)=>{const g=new T.Group(),geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute([0,0,.09,0,0,-.09,.46,.05,-.05],3));const m=new T.MeshBasicMaterial({color:0xffffff,side:T.DoubleSide});const a=new T.Mesh(geo,m),b=new T.Mesh(geo,m);b.scale.x=-1;g.add(a,b);S.add(g);return{g,a,b,o:i*.21+(i%2)*.1,r:i%3}});

/* le personnage : flèches, ZQSD ou un clic au sol */
const moi=assemble(f=>figure(T,3,f,{bonnet:'#e2482d',tenue:['#f2e7cf','#2c4f86']}));moi.scale.setScalar(1.3);ombre(moi,.8,.65,.08,-.04);S.add(moi);
const pos=moi.position.set(.6,.14,7.3);moi.rotation.y=.6;let marche=false,phase=0,vit=0;
const PORTES={sabotage:[-15.4,9.3],films:[.7,-4.3],jeux:[14.2,-4.3],unreal:[-10.6,-3.9],rien:[14.8,12],outils:[-2.6,10.2],maison:[2.7,7.9]};
let route_=null,entre=null,bute=0,passe=0,appris=0;
const libre=(x,z)=>ok_(case_(x,z))&&(passe>0||!roule.some(q=>q.g.visible&&Math.abs(x-q.x)<1.2&&Math.abs(z-q.z)<.68&&!(Math.abs(pos.x-q.x)<1.2&&Math.abs(pos.z-q.z)<.68)));
const vaVers=(x,z,porte)=>{route_=chemin(pos.x,pos.z,x,z);entre=route_?porte||null:null;bute=0;if(!route_&&porte)location.hash=porte};
/* silhouette visible quand un bâtiment le cache */
{const f=new T.MeshBasicMaterial({color:0xe2482d,depthFunc:T.GreaterDepth,depthWrite:false});for(const m of[...moi.membres]){if(!m)continue;const o=new T.Mesh(m.geometry,f);o.renderOrder=1;m.renderOrder=2;m.add(o)}}
const touches=new Set(),SENS={ArrowUp:[0,-1],KeyW:[0,-1],ArrowDown:[0,1],KeyS:[0,1],ArrowLeft:[-1,0],KeyA:[-1,0],ArrowRight:[1,0],KeyD:[1,0]};
const bp=$('#promener'),AI=$('#aide');
const mode=b=>{marche=b;if(!b){route_=null;entre=null;touches.clear()}document.body.classList.toggle('marche',b);bp.textContent=b?TX.vue:TX.promener};
bp.hidden=false;bp.onclick=()=>{mode(!marche);bp.blur()};mode(false);
let proche=null;const doigt=matchMedia('(pointer:coarse)').matches;
addEventListener('keydown',e=>{if(ouvert||document.body.classList.contains('enliste')||e.ctrlKey||e.metaKey||e.altKey)return;if(SENS[e.code]){e.preventDefault();touches.add(e.code);route_=null;entre=null;if(!marche)mode(true)}else if(e.key==='Enter'&&marche&&proche&&!e.target.closest('button,a,summary')){location.hash=proche}else if(e.key==='Escape'&&marche)mode(false)});
addEventListener('keyup',e=>touches.delete(e.code));addEventListener('blur',()=>touches.clear());
const avanceMoi=dt=>{let dx=0,dz=0;if(!ouvert)for(const k of touches){dx+=SENS[k][0];dz+=SENS[k][1]}
 if(dx||dz){const a=c.a,x=dx*Math.cos(a)+dz*Math.sin(a),z=-dx*Math.sin(a)+dz*Math.cos(a),l=Math.hypot(x,z);dx=x/l;dz=z/l}else if(route_&&!ouvert){for(;route_.length;route_.shift()){dx=route_[0][0]-pos.x;dz=route_[0][1]-pos.z;const l=Math.hypot(dx,dz);if(l>.1){dx/=l;dz/=l;break}dx=dz=0}if(!route_.length){route_=null;if(entre){const p=entre;entre=null;location.hash=p}}}
 const va=dx||dz?1:0;vit+=(va-vit)*Math.min(1,dt*10);if(va){let d=(route_?4.6:3.8)*dt;if(route_)d=Math.min(d,Math.hypot(route_[0][0]-pos.x,route_[0][1]-pos.z));const n=Math.ceil(d/.1),x0=pos.x,z0=pos.z;for(let i=0;i<n;i++){const ex=dx*d/n,ez=dz*d/n;if(libre(pos.x+ex,pos.z+ez)){pos.x+=ex;pos.z+=ez}else if(libre(pos.x+ex,pos.z))pos.x+=ex;else if(libre(pos.x,pos.z+ez))pos.z+=ez;else break}
  if(Math.hypot(pos.x-x0,pos.z-z0)<d*.2){vit*=.8;bute+=dt;if(route_&&bute>.7){const f=route_.at(-1);vaVers(f[0],f[1],entre);passe=1.6}}else bute=0;passe-=dt;appris+=dt;tourne(moi,dx,dz,Math.min(1,dt*12))}
 const y=surTrot(pos.x,pos.z)?.14:0;pos.y+=(y-pos.y)*Math.min(1,dt*16);phase+=dt*11*vit;pas(moi,phase,.75*vit);teinte(moi,pos.x,pos.z);
 proche=null;if(marche&&!ouvert)for(const k in PORTES)if(Math.hypot(pos.x-PORTES[k][0],pos.z-PORTES[k][1])<(k==='rien'||k==='films'?2.6:2))proche=k;
 AI.hidden=!marche||!!ouvert||!proche&&appris>5;const m=proche?TX.entrer.replace('%',LIEUX.find(l=>l.id===proche).nom):doigt?TX.geste:TX.aide;if(AI.textContent!==m)AI.textContent=m;AI.classList.toggle('porte',!!proche);if(proche)peint(AI,proche)};
AI.onclick=()=>{if(proche)location.hash=proche};

/* jour / nuit */
const mel=(o,a,b,t)=>o.copy(a).lerp(b,t),cJ=new T.Color(0xffffff),cN=new T.Color(0x7f95e0),sJ=new T.Color(0xffedd0),sN=new T.Color(0x8ea6ff);
const eclaire=()=>{temps.value=nuit;mel(fond.value,fondJ,fondN,nuit);mel(hemi.color,cJ,cN,nuit);hemi.intensity=1.7-1.05*nuit;mel(sun.color,sJ,sN,nuit);sun.intensity=2-1.65*nuit;om.opacity=1-.35*nuit;phare.opacity=.75*nuit};
const bj=$('#heure');const dit=()=>{bj.textContent=cible?TX.jour:TX.nuit;document.body.classList.toggle('nuit',!!cible)};eclaire();dit();
bj.hidden=false;bj.onclick=async()=>{const v=1-cible;if(!pret2){bj.disabled=true;await Promise.race([suite,new Promise(o=>setTimeout(o,12000))]);bj.disabled=false}cible=v;if(calme){nuit=cible;eclaire()}dit()};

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
let survole=null;cv.addEventListener('pointerleave',()=>{survole=null;survol=null});
cv.addEventListener('pointerdown',e=>{if(!e.isPrimary){parcouru=99;return}if(e.button)return;tire={x:e.clientX,y:e.clientY,a:az,px,pz};document.body.classList.add('promene');parcouru=0;cv.setPointerCapture(e.pointerId)});
cv.addEventListener('pointermove',e=>{if(!e.isPrimary)return;if(e.pointerType==='mouse'){mx=e.clientX/W-.5;my=e.clientY/H-.5}if(tire){const d=e.clientX-tire.x;parcouru=Math.max(parcouru,Math.abs(d)+Math.abs(e.clientY-tire.y));if(!ouvert&&!marche&&W/H<.8){const k=v.d*2*Math.tan(Math.PI/18)/H,u=-d*k,w=-(e.clientY-tire.y)*k/Math.sin(.66);px=Math.max(-13,Math.min(13,tire.px+u*Math.cos(.42)+w*Math.sin(.42)));pz=Math.max(-7,Math.min(8,tire.pz-u*Math.sin(.42)+w*Math.cos(.42)))}else if(!ouvert)az=Math.max(-.6,Math.min(.5,tire.a-d/W*2))}else if(e.pointerType==='mouse')survole={clientX:e.clientX,clientY:e.clientY}});
cv.addEventListener('pointerup',e=>{if(!e.isPrimary)return;if(tire&&parcouru<7){const l=sous(e);if(l&&marche&&!ouvert)vaVers(...PORTES[l],l);else if(l)location.hash=l;else if(ouvert)location.hash='';else if(ray.ray.intersectPlane(sol,PV)&&Math.abs(PV.x)<20.4&&Math.abs(PV.z)<14.4){if(!marche)mode(true);vaVers(PV.x,PV.z)}}tire=null});
cv.addEventListener('pointercancel',()=>tire=null);

const V=new T.Vector3();let avant=0,lent=0,nb=0,temps_=0;
const image3d=t=>{requestAnimationFrame(image3d);if(document.hidden||document.body.classList.contains('enliste'))return;const brut=t-avant,dt=Math.min(.1,brut/1000);avant=t;depart+=dt;temps_+=calme?0:dt;t=temps_*1000;
 /* si l'appareil peine, on affiche un peu moins fin plutôt que saccadé */
 if(depart>3&&brut<250){lent+=brut;if(++nb===50){if(lent/nb>24&&finesse>.9){finesse=Math.max(.85,finesse*.8);R.setPixelRatio(finesse);HV=0}lent=nb=0}}
 if(survole){survol=sous(survole);cv.style.cursor=survol?'pointer':'grab';survole=null}
 avanceMoi(dt);vise();const k=calme?1:1-Math.exp(-dt*(tire&&!ouvert?16:depart<3.2&&!ouvert&&!marche?1.5:4.2));for(const n in c)c[n]+=(v[n]-c[n])*k;sx+=(tx-sx)*k;sy+=(ty-sy)*k;
 const a=c.a+(calme?0:mx*.05),e=c.e+(calme?0:my*.03);
 cam.position.set(c.x+Math.sin(a)*Math.cos(e)*c.d,c.y+Math.sin(e)*c.d,c.z+Math.cos(a)*Math.cos(e)*c.d);cam.lookAt(c.x,c.y,c.z);
 cam.near=Math.max(1,c.d*.4);cam.far=c.d*2.2+90;
 const hv=ouvert&&etroit()?Math.round(H*.44):H;if(hv!==HV){HV=hv;cv.style.height=hv+'px';R.setSize(W,hv,false)}cam.setViewOffset(W,H,sx,sy,W,hv);
 if(nuit!==cible){nuit+=Math.sign(cible-nuit)*dt/1.4;if((cible-nuit)*(cible?1:-1)<0||Math.abs(cible-nuit)<.01)nuit=cible;eclaire()}
 for(const[m,j,n]of plans){const l=j+(n-j)*nuit;if(m.map)m.color.setScalar(l*l)}
 avanceAutos(calme?0:dt);marcheGens(calme?0:dt);
 {  for(const f of fum){const u=(t/6500+f.o)%1;f.m.position.set(-9.4+u*1.6,6.9+u*3.4,-13.3+Math.sin(u*5+f.o*9)*.25);f.m.scale.setScalar(.5+u*1.9);f.m.material.opacity=Math.min(1,u*6)*(1-u)*.7}
  for(const q of vol){const u=t/1000*.16+q.o,b=Math.sin(t/110+q.o*30)*.6;q.g.position.set(Math.cos(u)*(13+q.r*1.4)-2,14+q.r*.6+Math.sin(u*2)*.8,Math.sin(u)*(9+q.r)-3);q.g.rotation.y=-u;q.g.visible=nuit<.5;q.a.rotation.z=b;q.b.rotation.z=-b}}
 for(const id in zones){const z=zones[id],s=survol===id&&!ouvert||proche===id?1:0,u=z.userData.eclat;u.value+=(s-u.value)*Math.min(1,dt*10)}
 R.render(S,cam);if(!window.dessine){window.dessine=1;document.body.classList.add('dessine')}
 for(const o of et){V.copy(o.p).project(cam);o.b.style.transform=`translate(-50%,-100%) translate(${((V.x+1)/2*W).toFixed(1)}px,${((1-V.y)/2*H).toFixed(1)}px)`;o.b.classList.toggle('sur',survol===o.l.id||proche===o.l.id)}
};
requestAnimationFrame(image3d);document.body.classList.add('pret');
/* mesure depuis la console : temps réel d'une image, carte graphique comprise */
window.quartier={mesure:(n=60)=>{const g=R.getContext(),p=new Uint8Array(4),l=[];for(let i=0;i<n;i++){const a=performance.now();avanceMoi(.016);avanceAutos(.016);marcheGens(.016);R.render(S,cam);g.readPixels(0,0,1,1,g.RGBA,g.UNSIGNED_BYTE,p);l.push(performance.now()-a)}l.sort((a,b)=>a-b);return{mediane:+l[n>>1].toFixed(2),pire5:+l[Math.floor(n*.95)].toFixed(2),appels:R.info.render.calls,triangles:R.info.render.triangles,finesse,taille:[cv.width,cv.height]}},
 etat:()=>({pos:[pos.x,pos.z],marche,route:route_&&route_.length,entre,proche,autos:roule.map(q=>[+q.x.toFixed(2),+q.v.toFixed(2)]),gens:gens.map(p=>[+p.g.position.x.toFixed(2),+p.g.position.z.toFixed(2),p.l.length,!!ok_(case_(p.g.position.x,p.g.position.z))])}),
 avance:(s)=>{for(let i=0;i<s*30;i++){avanceMoi(1/30);avanceAutos(1/30);marcheGens(1/30)}},va:(x,z,p)=>{mode(true);vaVers(x,z,p)},pose:(x,z)=>{pos.x=x;pos.z=z},portes:PORTES};
}
