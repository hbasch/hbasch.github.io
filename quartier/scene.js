import * as T from './three-0.170.0.module.min.js';
import{figure,voiture,OS,PARENT,POSTURES}from'./pieces.js?v=2';
import{creeSon}from'./son.js?v=2';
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
/* les projets phares en grand, les autres repliés dessous */
const MAIL='mailto:hadrienbasch@gmail.com',phares=l=>{const p=l.p.map(i=>D.projets[i]);return[p.filter(x=>x.f).sort((a,b)=>a.f-b.f),p.filter(x=>!x.f)]};
const cartes=l=>{const[a,b]=phares(l);return a.length?`<ul>${a.map(carte).join('')}</ul><details class="reste"><summary>${esc(TX.autres.replace('%',b.length))}</summary><ul>${b.map(carte).join('')}</ul></details>`:`<ul>${b.map(carte).join('')}</ul>`};
const montre=id=>{
 const l=LIEUX.find(x=>x.id===id);ouvert=l;
 peint(pan,id);
 pan.innerHTML=`<div class="bandeau"><div class="tete"><button type="button" id="ferme">${esc(TX.retour)}</button><a href="${MAIL}">${esc(TX.ecrire)}</a></div><h2 tabindex="-1">${esc(l.titre)}</h2><p class="intro">${esc(l.intro)}</p></div>${l.id==='maison'?`<h3>${esc(TX.dispo)}</h3><p class="l"><a href="mailto:hadrienbasch@gmail.com">hadrienbasch@gmail.com</a><a href="${esc(D.cv)}">CV</a><a href="https://www.linkedin.com/in/hadrien-basch-390b62192/">LinkedIn</a><a href="https://www.artstation.com/hbasch">ArtStation</a></p>`:cartes(l)}`;
 pan.hidden=false;pan.classList.remove('tout');pan.scrollTop=0;document.body.classList.add('dedans');document.body.classList.remove('enliste');
 document.querySelectorAll('[data-lieu]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.lieu===id));
 $('#ferme').onclick=()=>{location.hash=''};
 pan.querySelectorAll('[data-yt]').forEach(b=>b.onclick=()=>{b.outerHTML=`<div class="vig"><iframe src="https://www.youtube-nocookie.com/embed/${b.dataset.yt}?autoplay=1" title="Vidéo" allow="autoplay; encrypted-media; fullscreen" allowfullscreen></iframe></div>`});
 $('#panneau h2').focus({preventScroll:true});
};
const liste=()=>{ouvert=null;peint(pan);pan.classList.add('tout');document.body.classList.add('dedans','enliste');
 pan.innerHTML=`<div class="tete">${R?`<button type="button" id="ferme">${esc(TX.retour)}</button>`:''}<a href="${MAIL}">${esc(TX.ecrire)}</a></div><h2 tabindex="-1">${esc(TX.tous)}</h2>${LIEUX.filter(l=>l.p.length).map(l=>`<section class="groupe" style="--c:${COUL[l.id][0]};--e:${COUL[l.id][1]}"><h3>${esc(l.nom)}</h3><ul class="rangs">${phares(l).flat().map(p=>`<li><img src="${esc(p.img)}" alt="" loading="lazy"><div><b>${esc(p.t)}</b>${p.s?`<p class="m">${esc(p.s)}</p>`:''}</div><p class="m">${esc(p.a?p.a+' · '+p.m:p.m)}</p><p class="l">${p.l.map(([t,u])=>`<a href="${esc(u)}">${esc(t)}</a>`).join('')}</p></li>`).join('')}</ul></section>`).join('')}<section class="groupe" style="--c:${COUL.maison[0]};--e:${COUL.maison[1]}"><h3>${esc(LIEUX.at(-1).nom)}</h3><p class="l"><a href="mailto:hadrienbasch@gmail.com">hadrienbasch@gmail.com</a><a href="${esc(D.cv)}">CV</a><a href="https://www.linkedin.com/in/hadrien-basch-390b62192/">LinkedIn</a><a href="https://www.artstation.com/hbasch">ArtStation</a></p></section>`;
 pan.hidden=false;pan.scrollTop=0;if($('#ferme'))$('#ferme').onclick=()=>{location.hash=''};$('#panneau h2').focus({preventScroll:true})};
const ferme=()=>{ouvert=null;pan.hidden=true;pan.innerHTML='';document.body.classList.remove('dedans','enliste');document.querySelectorAll('[data-lieu]').forEach(b=>b.setAttribute('aria-pressed',false));if(retour&&retour.isConnected){retour.focus({preventScroll:true});retour=null}};
const ALIAS={projets:'liste',apropos:'maison',contact:'maison'};
const route=()=>{let h=location.hash.slice(1);h=ALIAS[h]||h;LIEUX.some(l=>l.id===h)?montre(h):h==='liste'||(!R&&!h)?liste():ferme();document.querySelectorAll('#langue a').forEach(a=>a.hash=location.hash)};
addEventListener('hashchange',route);
addEventListener('keydown',e=>{if(e.key==='Escape'&&!pan.hidden)location.hash=''});
$('#ecrire').addEventListener('click',()=>{location.hash='maison'}); /* l'adresse reste visible si aucun logiciel de mail ne s'ouvre */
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
/* la nuit d'abord ; si le visiteur passe au jour, on s'en souvient le temps de sa visite */
let nuit=document.body.classList.contains('nuit')?1:0,cible=nuit;
const temps={value:nuit};
/* chargement, avec avancement */
const barre=$('#charge');let faits=0,total=1;const avance=()=>{barre.style.transform=`scaleX(${Math.min(1,++faits/total)})`};
const J=await(await fetch(ICI+'maquette.json'+VT)).json();
/* images décodées à part, puis envoyées à la carte graphique une par une : pas d'à-coup */
const souffle=()=>new Promise(o=>{const m=new MessageChannel();m.port1.onmessage=()=>o();m.port2.postMessage(0)});
const image_=async(u,l)=>{const q=await fetch(u,{mode:'cors',credentials:'omit'});if(!q.ok)throw Error(q.status+' '+u);const b=await q.blob(),o={imageOrientation:'flipY',premultiplyAlpha:'none',colorSpaceConversion:'none'};const i=await createImageBitmap(b,l?{...o,resizeWidth:l,resizeQuality:'high'}:o);const t=new T.Texture(i);t.flipY=false;t.colorSpace=T.SRGBColorSpace;t.anisotropy=petit?4:8;t.needsUpdate=true;return t};
const file=[];const envoie=t=>new Promise(o=>file.push([t,o]));
const tex=async(nom)=>{for(let e=0;;e++)try{const t=await image_(ICI+'tex/'+nom+'.webp'+VT+(e?'&e='+e:''));avance();return t}catch(x){if(e>1)throw x;await new Promise(o=>setTimeout(o,600))}};
const gros=J.objets.filter(o=>o.uv!==undefined);total=gros.length+1;
const deplie=n=>fetch(ICI+n+VT).then(r=>r.arrayBuffer()).then(b=>new Uint8Array(b)[0]===31?new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer():b);
const suf=n=>n?'_nuit':'_jour';
const police=Promise.race([document.fonts?document.fonts.load('800 40px "Red Hat Display"','AÉż'):0,new Promise(o=>setTimeout(o,2500))]).catch(()=>{});
const[bin,,...premieres]=await Promise.all([deplie('maquette.bin.gz').then(b=>(avance(),b)),police,...gros.map(o=>tex(o.nom+suf(cible)))]);
const G=new T.Group(),zones={};S.add(G);
const zone=id=>id&&LIEUX.some(l=>l.id===id)?(zones[id]??=(()=>{const g=new T.Group();g.userData={lieu:id,eclat:{value:0}};G.add(g);return g})()):G;
LIEUX.forEach(l=>zone(l.id));
const fondJ=new T.Color(...J.fond.jour),fondN=new T.Color(...J.fond.nuit),fond={value:new T.Color()};S.background=fond.value;
const vide=new T.DataTexture(new Uint8Array([0,0,0,255]),1,1);vide.needsUpdate=true;
const autres=[],heure_={value:0};
/* neige : en décembre et janvier (?neige=0 ou ?neige=1 pour forcer) */
const forceN=new URLSearchParams(location.search).get('neige'),NEIGE=forceN?forceN==='1':[11,0].includes(new Date().getMonth());
const neige_={value:NEIGE?1:0},ombreSol={value:null},plan_={value:new T.Vector4(J.plan.x0,J.plan.z0,J.plan.nx*J.plan.pas,J.plan.nz*J.plan.pas)};
{const b=Uint8Array.from(atob(J.plan.soleil),c=>c.charCodeAt(0)),t=new T.DataTexture(b,J.plan.nx/2,J.plan.nz/2,T.RedFormat);t.minFilter=t.magFilter=T.LinearFilter;t.needsUpdate=true;ombreSol.value=t}
const COMMUN=`uniform float t,eclat,heure_,neige_;uniform sampler2D ombreSol;uniform vec4 plan_;varying vec3 vP;
 float h2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}
 float bruit(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
 /* couche de neige : là où la surface regarde le ciel, plus rare et piétinée sur la chaussée */
 vec3 enneige(vec3 c,float d,float n0){\n#ifdef SANS_NEIGE\nreturn c;\n#else\nvec3 n=normalize(cross(dFdx(vP),dFdy(vP)));float b=bruit(vP.xz*1.3)*.6+bruit(vP.xz*4.7)*.4;
  float m=smoothstep(n0,n0+.22,n.y+(b-.5)*.35);float bas=1.-smoothstep(.09,.13,vP.y),sol=1.-smoothstep(.3,.5,vP.y);
  float voie=max((1.-smoothstep(.1,.24,abs(abs(vP.z+.78)-.38))),(1.-smoothstep(.1,.24,abs(abs(vP.z+2.42)-.38))));
  m*=mix(1.,mix(.62,.12,voie)*smoothstep(.2,.55,b),bas);m*=mix(1.,smoothstep(.12,.42,b),sol*(1.-bas));
  float s=mix(1.,textureLod(ombreSol,(vP.xz-plan_.xy)/plan_.zw,0.).r,sol);m*=step(.5,neige_)*step(-.05,vP.y);
  vec3 j=mix(vec3(.36,.45,.62),vec3(.86,.87,.86),s)*d,k=vec3(.15,.21,.37)*d+c*1.15;return mix(c,mix(j,k,t),m*.93);\n#endif\n}
 float nuage(vec2 p){p=p*.05+vec2(heure_*.028,heure_*.011);float n=sin(p.x*2.1+sin(p.y*1.7+heure_*.04))*sin(p.y*2.3+sin(p.x*1.3));return smoothstep(.1,.8,n);}
 vec3 finit(vec3 c){c*=1.-.2*(1.-t)*nuage(vP.xz+vP.y*vec2(.7,-.63));float g=dot(c,vec3(.2126,.7152,.0722));c=mix(vec3(g),c,1.1);return pow(max(c,0.),vec3(1.1))*1.09*(1.+eclat*.16);}\n`;
/* le plan du quartier, tracé sur la table autour de la maquette */
const trace=(()=>{const N=petit?1024:2048,c=document.createElement('canvas');c.width=c.height=N;const g=c.getContext('2d'),k=N/80;g.scale(k,k);g.translate(40,40);g.strokeStyle=g.fillStyle='#fff';
 const l=(a,...p)=>{g.globalAlpha=a;g.beginPath();p.forEach((q,i)=>i?g.lineTo(...q):g.moveTo(...q));g.stroke()},cadre_=(a,x,z,w,d)=>l(a,[x,z],[x+w,z],[x+w,z+d],[x,z+d],[x,z]);
 g.lineWidth=.035;for(let i=-40;i<=40;i+=2)for(const v of[0,1])l(i%10?.2:.42,v?[i,-40]:[-40,i],v?[i,40]:[40,i]);
 g.lineWidth=.1;for(const z of[-3.3,.1])for(const s_ of[-1,1])l(.85,[s_*20.5,z],[s_*40,z]);for(const x of[-9,-7.2,8.2,9.65])for(const s_ of[-1,1])l(.85,[x,s_*14.5],[x,s_*40]);
 g.setLineDash([1,.7]);g.lineWidth=.06;for(const s_ of[-1,1]){l(.7,[s_*20.5,-1.6],[s_*40,-1.6]);for(const x of[-8.1,8.9])l(.7,[x,s_*14.5],[x,s_*40])}g.setLineDash([]);
 g.lineWidth=.08;const lot=(x,z,w,d)=>{cadre_(.75,x,z,w,d);l(.35,[x,z],[x+w,z+d]);l(.35,[x+w,z],[x,z+d])};
 lot(-33,-13,10,7);lot(-32,3,8,9);lot(24,-14,9,8);lot(-19,-27,8,9);lot(-5,-26,11,8);lot(12,-27,8,9);lot(24.5,17,9,8);
 for(const[x,z,q]of[[-23.4,-2-3,.9],[-23.4,2,.9],[23,-4.8,.9],[-10.6,-17.4,.8],[-5.6,-17.2,1],[6.6,-17.4,.9],[11.2,-17.2,.8],[-29,14.6,1.2],[-26.4,15.4,.9],[34.6,1.8,1]]){g.globalAlpha=.7;g.beginPath();g.arc(x,z,q,0,7);g.stroke();l(.7,[x-.2,z],[x+.2,z]);l(.7,[x,z-.2],[x,z+.2])}
 // cotes
 g.lineWidth=.06;const fl=(x,z,dx,dz)=>{g.globalAlpha=.9;g.beginPath();g.moveTo(x,z);g.lineTo(x+dx*.8-dz*.2,z+dz*.8+dx*.2);g.lineTo(x+dx*.8+dz*.2,z+dz*.8-dx*.2);g.fill()};
 l(.9,[-20.5,-16],[20.5,-16]);fl(-20.5,-16,1,0);fl(20.5,-16,-1,0);l(.9,[-22,-14.5],[-22,14.5]);fl(-22,-14.5,0,1);fl(-22,14.5,0,-1);
 const ecrit=(x,z,t_,h,a=0)=>{g.save();g.translate(x,z);g.rotate(a);g.globalAlpha=.95;g.font='700 '+h+'px "Red Hat Display",Arial';g.textAlign='center';g.fillText(t_,0,0);g.restore()};
 ecrit(0,-16.4,'41 m',1);ecrit(-22.5,0,'29 m',1,-Math.PI/2);ecrit(-28,8,'tout reste',1.15);ecrit(-28,9.4,'à construire',1.15);
 const t_=new T.CanvasTexture(c);t_.flipY=false;t_.anisotropy=8;return t_})();
/* le fichier garde les différences d'un sommet au suivant : on refait les sommes */
const l16=(o,n,c,T_,B=bin)=>{const q=new Uint8Array(B,o,n*c*2),r=new T_(n*c),m=n*c;for(let k=0;k<c;k++){let a=0;for(let i=0,j=k*n;i<n;i++,j++){const z=q[j]|q[m+j]<<8;a+=(z>>>1)^-(z&1);r[i*c+k]=a}}return r};
const l8=(o,n,B=bin)=>{const q=new Uint8Array(B,o,n*3),r=new Uint8Array(n*4);for(let k=0;k<3;k++){let a=0;for(let i=0,j=k*n;i<n;i++,j++){const z=q[j];a=(a+((z>>>1)^-(z&1)))&127;r[i*4+k]=a<<1}}return r};
const lix=(o,m,n,B=bin)=>{const q=new Uint8Array(B,o,m*3),r=n>65535?new Uint32Array(m):new Uint16Array(m);let h=0;for(let i=0;i<m;i++){const v=h-(q[i]|q[m+i]<<8|q[2*m+i]<<16);r[i]=v;if(v===h)h++}return r};
for(const o of J.objets){await souffle();const g=new T.BufferGeometry();const p=Float32Array.from(l16(o.pos,o.nv,3,Int16Array));for(let i=0;i<p.length;i++)p[i]*=o.pas;g.setAttribute('position',new T.BufferAttribute(p,3));
 g.setIndex(new T.BufferAttribute(lix(o.idx,o.ni,o.nv),1));
 const z=zone(o.zone),eclat=z.userData.eclat||{value:0};let m;
 if(o.uv!==undefined){g.setAttribute('uv',new T.BufferAttribute(l16(o.uv,o.nv,2,Uint16Array),2,true));const i=gros.indexOf(o),u={jour:{value:cible?vide:premieres[i]},nuit:{value:cible?premieres[i]:vide},t:temps,eclat,fond,heure_,neige_,ombreSol,plan_,trace:{value:trace}};autres.push([o.nom,u]);
  m=new T.ShaderMaterial({uniforms:u,vertexShader:'varying vec2 vUv;varying vec3 vP;void main(){vUv=uv;vP=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
   defines:{GN:o.zone==='fond'?'1.':'1.35',...(o.zone==='fond'||o.zone==='table'?{SANS_NEIGE:1}:{})},fragmentShader:COMMUN+`uniform sampler2D jour,nuit,trace;uniform vec3 fond;varying vec2 vUv;void main(){vec3 a=texture2D(jour,vUv).rgb,o=mix(a,texture2D(nuit,vUv).rgb*GN,t);float L=dot(a,vec3(.33)),F=dot(texture2D(jour,vUv,4.).rgb,vec3(.33));vec3 c=finit(enneige(o,clamp(mix(1.,L/max(F,.02),.55),.6,1.1),.5));${o.zone==='fond'?'float q=max(abs(vP.x),abs(vP.z))/48.;c=mix(c,fond,smoothstep(.5,.95,q));c=mix(c,mix(vec3(1.),vec3(.45,.62,1.),t),texture2D(trace,vP.xz/80.+.5).a*mix(.62,.34,t)*(1.-smoothstep(.36,.76,length(vP.xz)/48.)));':''}gl_FragColor=vec4(c,1.);\n#include <colorspace_fragment>\n}`})}
 else{g.setAttribute('cj',new T.BufferAttribute(l8(o.cj,o.nv),4,true));g.setAttribute('cn',new T.BufferAttribute(l8(o.cn,o.nv),4,true));
  m=new T.ShaderMaterial({uniforms:{t:temps,eclat,heure_,neige_,ombreSol,plan_},defines:{GN:'1.35',...(o.zone==='table'?{SANS_NEIGE:1}:{})},side:T.DoubleSide,vertexShader:'attribute vec4 cj,cn;uniform float t;varying vec3 vC,vP;void main(){vP=position;vC=mix(pow(cj.rgb,vec3(2.2)),pow(cn.rgb,vec3(2.2))*GN,t);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
   fragmentShader:COMMUN+'varying vec3 vC;void main(){gl_FragColor=vec4(finit(enneige(vC,1.,.55)),1.);\n#include <colorspace_fragment>\n}'})}
 const me=new T.Mesh(g,m);me.userData.fin=o.uv===undefined;z.add(me)}
/* l'autre moitié de la journée arrive ensuite, sans bloquer */
const cible0=cible;let pret2=false;const suite=Promise.all(autres.map(async([n,u])=>{const a=cible0?'jour':'nuit',b=cible0?'nuit':'jour';try{const t=await tex(n+suf(!cible0));await envoie(t);u[a].value=t}catch(e){u[a].value=u[b].value}})).then(()=>{pret2=true});

/* images et enseignes posées sur la maquette */
const cadre=(t,r,z=1)=>{const i=t.image.width/t.image.height;let a=1,b=1;if(i>r)a=r/i;else b=i/r;a/=z;b/=z;t.repeat.set(a,b);t.offset.set((1-a)/2,(1-b)/2)};
const gris=new T.DataTexture(new Uint8Array([60,68,74,255]),1,1);gris.needsUpdate=true;
const charge=async(p,r,l=512)=>{try{const t=await image_(p.img+(p.img.startsWith('http')?(p.img.includes('?')?'&':'?')+'c=1':''),l);cadre(t,r,p.z||1);await envoie(t);return t}catch(e){return null}};
const P=id=>LIEUX.find(l=>l.id===id).p.map(i=>D.projets[i]);
const ecrit_=q=>{const txt=q.txt[0]==='@'?TX.ens[+q.txt[1]]:q.txt,k=128,c=document.createElement('canvas');c.width=q.w*k;c.height=q.h*k;const g=c.getContext('2d');g.fillStyle=q.fond;g.fillRect(0,0,c.width,c.height);g.fillStyle=q.enc;g.textAlign='center';g.textBaseline='middle';let s=c.height*.74;const po=()=>g.font=`800 ${s}px "Red Hat Display","Noto Sans Hebrew",Arial`;po();const l=g.measureText(txt).width;if(l>c.width*.88){s*=c.width*.88/l;po()}g.fillText(txt,c.width/2,c.height*.54);
  const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t};
const plans=[];let ecran;
for(const q of J.plans){const mat=new T.MeshBasicMaterial({map:gris});const m=new T.Mesh(new T.PlaneGeometry(q.w,q.h),mat);m.position.set(...q.pos);m.rotation.y=q.ry;zone(q.zone).add(m);
 if(q.type==='enseigne'){const t=ecrit_(q);mat.map=t;plans.push([mat,.92,q.txt.startsWith('HADRIEN')?.22:.85])}
 else{plans.push([mat,.95,q.type==='ecran'?1:q.zone==='rien'?.62:.8]);if(q.type==='ecran')ecran=[mat,q.w/q.h];else{const p=P(q.p.lieu)[q.p.k];if(p)charge(p,q.w/q.h).then(t=>{if(t)mat.map=t})}}}
const affiche=t=>{if(!t)return;ecran[0].map=t;if(ecranInt)ecranInt.map=t};let ecranInt=null;
{const p=P('films').filter(x=>!/Turbine|chantier/i.test(x.t)),vus=[];let k=0,film=null;const attend=n=>new Promise(o=>setTimeout(o,n));
 const extraits=async()=>{if(calme||navigator.connection?.saveData)return;const e=document.createElement('video');e.muted=true;e.playsInline=true;e.preload='auto';e.src=ICI+'video/extraits.mp4'+VT;await new Promise((o,n)=>{e.oncanplaythrough=o;e.onerror=n;setTimeout(n,40000)});const t=new T.VideoTexture(e);t.colorSpace=T.SRGBColorSpace;const v_=e.videoWidth/e.videoHeight;t.repeat.set(1,Math.min(1,v_/ecran[1]));t.offset.set(0,(1-t.repeat.y)/2);film=[e,t]};
 (async()=>{for(;;){if(film){const[e,t]=film;try{e.currentTime=0;await e.play();affiche(t);await new Promise(o=>{e.onended=o;setTimeout(o,60000)})}catch(x){film=null}}
  for(let n=0;n<(film?p.length:2);n++){const i=k++%p.length;if(!(i in vus))vus[i]=await charge(p[i],ecran[1],petit?768:1280);if(vus[i]){affiche(vus[i]);await attend(3800)}else await attend(80)}}})();
 setTimeout(()=>extraits().catch(()=>{}),3500)}

/* ce qui bouge : éclairé en direct, avec une ombre douce au sol */
const hemi=new T.HemisphereLight(0xffffff,0xb0a690,1.7),sun=new T.DirectionalLight(0xffedd0,2);sun.position.set(-19,27,17);S.add(hemi,sun);
const LM=new T.MeshLambertMaterial({vertexColors:true});
/* un seul maillage par objet ; pour les figurines, chaque point suit un os (genoux, coudes, tête) */
const fond_=(fait)=>{const l=[],C=new T.Color(),mt=new T.Matrix4(),e=new T.Euler();fait((geo,coul,x,y,z,rx=0,ry=0,rz=0,k=0)=>{geo.applyMatrix4(mt.makeRotationFromEuler(e.set(rx,ry,rz)).setPosition(x,y,z));C.set(coul);l.push([geo,C.r,C.g,C.b,k])});
 let nv=0,ni=0;for(const[g]of l){nv+=g.attributes.position.count;ni+=g.index?g.index.count:g.attributes.position.count}const P_=new Float32Array(nv*3),N_=new Float32Array(nv*3),K=new Float32Array(nv*3),I=new Uint16Array(nv*4),W_=new Float32Array(nv*4),X=new Uint16Array(ni);let a=0,b=0;
 for(const[g,cr,cv_,cb,k]of l){const n=g.attributes.position.count;P_.set(g.attributes.position.array,a*3);N_.set(g.attributes.normal.array,a*3);for(let i=a;i<a+n;i++){K[i*3]=cr;K[i*3+1]=cv_;K[i*3+2]=cb;I[i*4]=k;W_[i*4]=1}if(g.index){const q=g.index.array;for(let i=0;i<q.length;i++)X[b++]=q[i]+a}else for(let i=0;i<n;i++)X[b++]=a+i;a+=n}
 const g=new T.BufferGeometry();const at=(n,t,k)=>g.setAttribute(n,new T.BufferAttribute(t,k));at('position',P_,3);at('normal',N_,3);at('color',K,3);at('skinIndex',I,4);at('skinWeight',W_,4);g.setIndex(new T.BufferAttribute(X,1));return g};
const assemble=fait=>{const r=new T.Group();r.mat=LM.clone();r.add(new T.Mesh(fond_(fait),r.mat));return r};
const bonhomme=(n,o={})=>{const r=new T.Group();r.mat=LM.clone();const os=r.os=OS.map(()=>new T.Bone());OS.forEach((p,i)=>{const q=PARENT[i];if(q<0){os[i].position.set(...p);r.add(os[i])}else{os[i].position.set(p[0]-OS[q][0],p[1]-OS[q][1],p[2]-OS[q][2]);os[q].add(os[i])}});
 r.updateMatrixWorld(true);const m=r.corps=new T.SkinnedMesh(fond_(f=>figure(T,n,f,o)),r.mat);m.frustumCulled=false;r.add(m);r.updateMatrixWorld(true);m.bind(new T.Skeleton(os));r.t=n*1.7;r.salut=0;return r};
const ot=(()=>{const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d'),d=g.createRadialGradient(32,32,4,32,32,32);d.addColorStop(0,'rgba(20,24,40,.62)');d.addColorStop(.55,'rgba(20,24,40,.3)');d.addColorStop(1,'rgba(20,24,40,0)');g.fillStyle=d;g.fillRect(0,0,64,64);return new T.CanvasTexture(c)})();
const halo=(()=>{const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d'),d=g.createRadialGradient(32,32,2,32,32,32);d.addColorStop(0,'rgba(255,205,110,1)');d.addColorStop(1,'rgba(255,180,60,0)');g.fillStyle=d;g.fillRect(0,0,64,64);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return t})();
const om=new T.MeshBasicMaterial({map:ot,transparent:true,depthWrite:false});
const ombre=(g,w,d,dx=0,dz=0)=>{const m=new T.Mesh(new T.PlaneGeometry(w,d),om);m.rotation.x=-Math.PI/2;m.position.set(dx,.02,dz);g.add(m)};
/* marche : hanche, genou qui plie en passant devant, coudes, épaules en balancier ; à l'arrêt : respiration et regard */
const pas=(g,ph,v_,amp,dt)=>{const o=g.os,s=Math.sin(ph),k=Math.cos(ph),A=amp*v_,r_=1-v_;g.t+=dt;const t=g.t,vite=amp>.7?1:0,R_=Math.sin(t*1.9)*r_;
 o[1].rotation.x=-A*s-.06*v_;o[2].rotation.x=A*s-.06*v_;const gen=(.85+.5*vite)*v_;o[5].rotation.x=.06*v_+gen*Math.max(0,k)**1.3;o[6].rotation.x=.06*v_+gen*Math.max(0,-k)**1.3;o[1].rotation.z=-.03*r_;o[2].rotation.z=.05*r_;
 o[3].rotation.x=A*.8*s+.03*R_;o[4].rotation.x=-A*.8*s-.03*R_;o[3].rotation.z=-.05-.015*R_;o[4].rotation.z=.05+.015*R_;const c_=-(.18+(.25+.85*vite)*v_);o[7].rotation.x=c_-.22*A*Math.max(0,-s);o[8].rotation.x=c_-.22*A*Math.max(0,s);o[8].rotation.z=0;
 o[0].position.y=.42-.42*(1-Math.cos(A*s))*.55+.004*R_+vite*v_*.03*Math.abs(k);o[0].rotation.x=(.03+.12*vite)*v_;o[0].rotation.y=.11*v_*s;o[0].rotation.z=.02*v_*k+.012*Math.sin(t*.7)*r_;
 o[9].rotation.y=-.1*v_*s+r_*.45*Math.sin(t*.43)*Math.sin(t*.19+1);o[9].rotation.x=-.06*vite*v_+.05*Math.sin(t*.6)*r_;
 if(g.salut>.01){const q=g.salut;o[4].rotation.x+=(-.2-o[4].rotation.x)*q;o[4].rotation.z+=(2.35-o[4].rotation.z)*q;o[8].rotation.x*=1-q;o[8].rotation.z=q*(.45+.4*Math.sin(t*11));o[9].rotation.y*=1-q}};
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
const D_=new Float32Array(NX*NZ),de=new Int32Array(NX*NZ);
/* itinéraire le moins coûteux ; « sage » : évite la chaussée et prend le passage piéton */
const chemin=(x0,z0,x1,z1,sage)=>{const A=pres(x0,z0),B=pres(x1,z1);if(A<0||B<0)return null;D_.fill(1e9);de.fill(-1);const tas=[[0,A]];D_[A]=0;
 const met=q=>{let i=tas.push(q)-1;while(i){const p=i-1>>1;if(tas[p][0]<=q[0])break;tas[i]=tas[p];i=p}tas[i]=q},ote=()=>{const t=tas[0],q=tas.pop();if(tas.length){let i=0;for(;;){let e=2*i+1;if(e>=tas.length)break;if(e+1<tas.length&&tas[e+1][0]<tas[e][0])e++;if(tas[e][0]>=q[0])break;tas[i]=tas[e];i=e}tas[i]=q}return t};
 const bx=B%NX,bz=Math.floor(B/NX);while(tas.length){const[,k]=ote();if(k===B)break;const u=k%NX,w=Math.floor(k/NX);for(let j=-1;j<2;j++)for(let i=-1;i<2;i++){if(!i&&!j)continue;const a=u+i,b=w+j,q=b*NX+a;if(a<0||b<0||a>=NX||b>=NZ||!ok_(q)||i&&j&&(!ok_(k+i)||!ok_(k+j*NX)))continue;const d=D_[k]+(i&&j?1.414:1)*(sage?cout[q]:1);if(d<D_[q]-1e-4){D_[q]=d;de[q]=k;met([d+Math.hypot(a-bx,b-bz),q])}}}
 if(A!==B&&de[B]<0)return null;const l=[B];while(l[0]!==A)l.unshift(de[l[0]]);const r=[];let i=0;while(i<l.length-1){let j=Math.min(l.length-1,i+90);while(j>i+1&&!droit(l[i],l[j],sage))j--;r.push([cx(l[j]),cz(l[j])]);i=j}return r.length?r:[[cx(B),cz(B)]]};
const tourne=(g,dx,dz,k)=>{const e=((Math.atan2(dx,dz)-g.rotation.y)%(Math.PI*2)+Math.PI*3)%(Math.PI*2)-Math.PI;g.rotation.y+=e*k};
/* passants : ils vont d'un endroit à l'autre par les trottoirs, et s'arrêtent pour le personnage */
const BUTS=[[-19,3],[-9,3],[-9.2,9.4],[-15.4,12.6],[-10,12.2],[-6.8,12.4],[-1,12.2],[7,12.8],[7.4,4.6],[-5,1.2],[3,1.4],[-9,-3.9],[-7.3,-8],[-5.4,-4.2],[2.9,-4.6],[7.6,-8],[8.9,-4],[14.2,-4.4],[19.4,-5],[11,12.4],[17.6,12.6],[-1.6,10.6],[1.2,5],[-4.8,-1.6]];
const gens=[8,9,4,11,13,6,0,7].map((n,i)=>{const g=bonhomme(n),b=BUTS[[1,13,4,7,20,16,9,18][i]],k=pres(...b);ombre(g,.75,.6,.08,-.04);g.position.set(cx(k),.14,cz(k));g.rotation.y=i*1.3;S.add(g);return{g,l:[],pause:.4*i,ph:i,v:0,al:.78+.05*(i%4)}});
const marcheGens=(dt)=>{for(const p of gens){const q=p.g.position;let va=0;if(!p.l.length){p.pause-=dt;if(p.pause<0){const b=BUTS[Math.floor(Math.random()*BUTS.length)];p.l=chemin(q.x,q.z,b[0],b[1],true)||[];p.pause=1+Math.random()*4;if(p.l.length)break}}
  else{const dx=p.l[0][0]-q.x,dz=p.l[0][1]-q.z,d=Math.hypot(dx,dz);if(d<.09)p.l.shift();else{const ux=dx/d,uz=dz/d;const mx_=pos.x-q.x,mz=pos.z-q.z,dm=Math.hypot(mx_,mz);let bloque=dm<.75&&mx_*ux+mz*uz>0;
    if(!bloque&&cout[case_(q.x+ux*.5,q.z+uz*.5)]===9||q.z>-3.6&&q.z<.4&&q.x<8)for(const c_ of roule)if(!surTrot(q.x+ux*.6,q.z+uz*.6)&&surTrot(q.x,q.z)&&c_.v>.6&&Math.abs(c_.x-q.x)<3)bloque=true;
    if(bloque){if(dm<.9)tourne(p.g,mx_,mz,Math.min(1,dt*6));p.bloc=(p.bloc||0)+dt;if(p.bloc>4&&dm<.9){p.l=[];p.pause=0;p.bloc=0}}else{p.bloc=0;va=1;const e=Math.min(d,p.al*dt);q.x+=ux*e;q.z+=uz*e;tourne(p.g,ux,uz,Math.min(1,dt*7))}}}
  p.v+=(va-p.v)*Math.min(1,dt*8);p.ph+=dt*p.al*7.2*p.v;p.g.salut+=((feux||p.bloc>.15&&p.bloc<3.2?1:0)-p.g.salut)*Math.min(1,dt*7);pas(p.g,p.ph,p.v,.52,dt);const y=surTrot(q.x,q.z)?.14:0;q.y+=(y-q.y)*Math.min(1,dt*14);teinte(p.g,q.x,q.z)}};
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
const moi=bonhomme(3,{bonnet:'#e2482d',echarpe:'#f5b91f',tenue:['#f2e7cf','#2c4f86','v','#3a2417','c','']});moi.scale.setScalar(1.3);ombre(moi,.8,.65,.08,-.04);S.add(moi);
const pos=moi.position.set(.6,.14,7.3);moi.rotation.y=.6;let bonhommeN=null;const ech={value:1};let marche=false,phase=0,vit=0;
const PORTES={sabotage:[-15.4,9.3],films:[.7,-4.3],jeux:[14.2,-4.3],unreal:[-10.6,-3.9],rien:[14.8,12],outils:[-2.6,10.2],maison:[2.7,7.9]};
let route_=null,entre=null,bute=0,passe=0,appris=0;
const libre=(x,z)=>ok_(case_(x,z))&&(passe>0||!roule.some(q=>q.g.visible&&Math.abs(x-q.x)<1.2&&Math.abs(z-q.z)<.68&&!(Math.abs(pos.x-q.x)<1.2&&Math.abs(pos.z-q.z)<.68)));
const vaVers=(x,z,porte)=>{route_=chemin(pos.x,pos.z,x,z);entre=route_?porte||null:null;bute=0;if(!route_&&porte)location.hash=porte};
/* silhouette visible quand un bâtiment le cache */
{const f=new T.MeshBasicMaterial({color:0xe2482d,depthFunc:T.GreaterDepth,polygonOffset:true,polygonOffsetFactor:0,polygonOffsetUnits:-130000,depthWrite:false});const o=new T.SkinnedMesh(moi.corps.geometry,f);o.frustumCulled=false;o.bind(moi.corps.skeleton,moi.corps.bindMatrix);o.renderOrder=1;moi.corps.renderOrder=2;moi.add(o)}
const touches=new Set(),SENS={ArrowUp:[0,-1],KeyW:[0,-1],ArrowDown:[0,1],KeyS:[0,1],ArrowLeft:[-1,0],KeyA:[-1,0],ArrowRight:[1,0],KeyD:[1,0]};
const bp=$('#promener'),AI=$('#aide');
let depuis=0,zo=1,fx=0,fz=0,direB_=()=>{};
const mode=b=>{marche=b;depuis=0;zo=1;fx=fz=0;if(!b){route_=null;entre=null;touches.clear()}document.body.classList.toggle('marche',b);bp.textContent=b?TX.vue:TX.promener;direB_()};
bp.hidden=false;bp.onclick=()=>{mode(!marche);bp.blur()};mode(false);
let proche=null;const doigt=matchMedia('(pointer:coarse)').matches;
addEventListener('keydown',e=>{if(ouvert||document.body.classList.contains('enliste')||e.ctrlKey||e.metaKey||e.altKey)return;if(SENS[e.code]){e.preventDefault();touches.add(e.code);route_=null;entre=null;if(!marche)mode(true)}else if(e.key==='Enter'&&marche&&proche&&!e.target.closest('button,a,summary')){veutEntrer=true;location.hash=proche}else if(e.key==='Escape'&&marche)mode(false)});
addEventListener('keyup',e=>touches.delete(e.code));addEventListener('blur',()=>touches.clear());
const avanceMoi=dt=>{let dx=0,dz=0;if(!ouvert)for(const k of touches){dx+=SENS[k][0];dz+=SENS[k][1]}
 if(dx||dz){const a=c.a,x=dx*Math.cos(a)+dz*Math.sin(a),z=-dx*Math.sin(a)+dz*Math.cos(a),l=Math.hypot(x,z);dx=x/l;dz=z/l}else if(route_&&!ouvert){for(;route_.length;route_.shift()){dx=route_[0][0]-pos.x;dz=route_[0][1]-pos.z;const l=Math.hypot(dx,dz);if(l>.1){dx/=l;dz/=l;break}dx=dz=0}if(!route_.length){route_=null;if(entre){const p=entre;entre=null;veutEntrer=true;location.hash=p}}}
 const va=dx||dz?1:0;vit+=(va-vit)*Math.min(1,dt*10);if(va){let d=(route_?4.6:3.8)*dt;if(route_)d=Math.min(d,Math.hypot(route_[0][0]-pos.x,route_[0][1]-pos.z));const n=Math.ceil(d/.1),x0=pos.x,z0=pos.z;for(let i=0;i<n;i++){const ex=dx*d/n,ez=dz*d/n;if(libre(pos.x+ex,pos.z+ez)){pos.x+=ex;pos.z+=ez}else if(libre(pos.x+ex,pos.z))pos.x+=ex;else if(libre(pos.x,pos.z+ez))pos.z+=ez;else break}
  if(Math.hypot(pos.x-x0,pos.z-z0)<d*.2){vit*=.8;bute+=dt;if(route_&&bute>.7){const f=route_.at(-1);vaVers(f[0],f[1],entre);passe=1.6}}else bute=0;passe-=dt;appris+=dt;tourne(moi,dx,dz,Math.min(1,dt*12))}
 const y=surTrot(pos.x,pos.z)?.14:0;pos.y+=(y-pos.y)*Math.min(1,dt*16);{const n=Math.floor(phase/Math.PI);phase+=dt*4.2*3.75*vit;if(vit>.4&&Math.floor(phase/Math.PI)!==n)son.pas(NEIGE)}pas(moi,phase,vit,.72,dt);teinte(moi,pos.x,pos.z);
 proche=null;if(marche&&!ouvert)for(const k in PORTES)if(Math.hypot(pos.x-PORTES[k][0],pos.z-PORTES[k][1])<(k==='rien'||k==='films'?2.6:2))proche=k;
 AI.hidden=!marche||!!ouvert||!proche&&appris>5;const m=proche?TX.entrer.replace('%',LIEUX.find(l=>l.id===proche).nom):doigt?TX.geste:TX.aide;if(AI.textContent!==m)AI.textContent=m;AI.classList.toggle('porte',!!proche);if(proche)peint(AI,proche)};
AI.onclick=()=>{if(proche){veutEntrer=true;location.hash=proche}};

/* flocons au-dessus de la maquette, et un bonhomme de neige sur la place */
if(NEIGE){const n=petit?900:2200,p=new Float32Array(n*3),q=new Float32Array(n);for(let i=0;i<n;i++){p[i*3]=(Math.random()-.5)*42;p[i*3+1]=Math.random();p[i*3+2]=(Math.random()-.5)*30;q[i]=Math.random()}const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(p,3));g.setAttribute('q',new T.BufferAttribute(q,1));
 const m=new T.Points(g,new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{heure_,t:temps,h:ech},vertexShader:'attribute float q;uniform float heure_,h;varying float a;void main(){float y=fract(position.y-heure_*(.035+q*.03));vec3 p=vec3(position.x+sin(heure_*(.4+q)+q*40.)*.5+(1.-y)*1.5,y*15.,position.z+cos(heure_*(.35+q*.6)+q*70.)*.4);a=smoothstep(0.,.04,y)*(1.-smoothstep(.82,1.,y));vec4 v=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*v;gl_PointSize=max(1.6,(.055+.055*q)*h/-v.z);}',fragmentShader:'uniform float t;varying float a;void main(){float d=length(gl_PointCoord-.5);gl_FragColor=vec4(mix(vec3(1.),vec3(.8,.87,1.),t),a*(1.-smoothstep(.28,.5,d))*mix(.95,.8,t));}'}));m.frustumCulled=false;S.add(m);
 const x=3.6,z=12.35,b=assemble(f=>{const o=(r,y,h='#f6f8fb')=>f(new T.SphereGeometry(r,18,14),h,0,y,0);o(.36,.32);o(.26,.8);o(.18,1.16);f(new T.ConeGeometry(.032,.2,8),'#e8792b',0,1.15,.25,Math.PI/2);for(const k of[-1,1]){f(new T.SphereGeometry(.02,8,6),'#1b1b1d',k*.065,1.21,.165);f(new T.CylinderGeometry(.012,.016,.5,6),'#5a3a28',k*.4,.92,0,0,0,k*-1)}for(let i=0;i<3;i++)f(new T.SphereGeometry(.022,8,6),'#1b1b1d',0,.7+i*.1,.25);f(new T.TorusGeometry(.17,.045,8,20),'#c22f2a',0,1.01,0,Math.PI/2);f(new T.BoxGeometry(.08,.24,.03),'#c22f2a',.09,.88,.25,-.1,0,.1);f(new T.CylinderGeometry(.22,.22,.02,20),'#22262c',0,1.31,-.01,-.08);f(new T.CylinderGeometry(.13,.14,.2,18),'#22262c',0,1.42,-.02,-.08)});
 b.position.set(x,.14,z);b.rotation.y=.5;ombre(b,1.3,1,.15,-.1);S.add(b);bonhommeN=b;for(let j=-3;j<4;j++)for(let i=-3;i<4;i++){const k=case_(x+i*.2,z+j*.2);if(k>=0&&i*i+j*j<9)bits[k>>3]&=~(1<<(k&7))}}

/* jour / nuit */
const mel=(o,a,b,t)=>o.copy(a).lerp(b,t),cJ=new T.Color(0xffffff),cN=new T.Color(0x7f95e0),sJ=new T.Color(0xffedd0),sN=new T.Color(0x8ea6ff);
const eclaire=()=>{temps.value=nuit;mel(fond.value,fondJ,fondN,nuit);mel(hemi.color,cJ,cN,nuit);hemi.intensity=1.7-1.05*nuit;mel(sun.color,sJ,sN,nuit);sun.intensity=2-1.65*nuit;om.opacity=1-.35*nuit;phare.opacity=.75*nuit;if(bonhommeN)teinte(bonhommeN,3.6,12.35)};
const bj=$('#heure');const dit=()=>{bj.textContent=cible?TX.jour:TX.nuit;document.body.classList.toggle('nuit',!!cible)};eclaire();dit();
bj.hidden=false;bj.onclick=async()=>{const v=1-cible;if(!pret2){bj.disabled=true;await Promise.race([suite,new Promise(o=>setTimeout(o,12000))]);bj.disabled=false}cible=v;try{sessionStorage.setItem('heure',v?'nuit':'jour')}catch(e){}if(calme){nuit=cible;eclaire()}dit()};

/* caméra */
let interieur=null,azi=0;
const VUES={films:[.7,4.1,-5.5,25,-.3,.4],jeux:[13.6,3.6,-5.5,27,-.86,.4],unreal:[-13.6,3,-5,28,.82,.5],sabotage:[-14.2,3.4,7.4,25],outils:[-2.6,1.6,8.4,13],maison:[3.9,1.9,5.4,15],rien:[14.8,3.4,9,28]};
const v={x:0,y:1.6,z:0,d:112,a:.5,e:.6};let HV=0,tx=0,ty=0,az=0,px=-7.5,pz=-.5,mx=0,my=0,W=1,H=1;
const taille=()=>{W=innerWidth;H=innerHeight;HV=0;cam.aspect=W/H};addEventListener('resize',taille);taille();
const vise=()=>{const asp=W/H,pt=etroit();if(ouvert&&VUES[ouvert.id]){const q=interieur?PIECES[interieur].vue:VUES[ouvert.id];v.x=q[0];v.y=q[1];v.z=q[2];v.d=q[3]*(pt?1.75*Math.max(1,.62/asp):1.5);v.a=(q[4]??.34)+(interieur?azi:0);v.e=q[5]??.36;tx=pt?0:Math.min(620,W*.46)/2;ty=pt?H*.28:0}
 else if(marche){v.x=pos.x;v.y=1.4;v.z=pos.z;v.d=(pt?46:36)/Math.min(1.6,Math.max(.75,zo));v.a=.5+az*.6;v.e=.5;tx=0;ty=0}
 else{v.x=0;v.y=1.2;v.z=1.2;v.d=Math.max(114,164/asp);if(asp<.8){v.d=70/Math.max(asp,.42);v.x=px;v.z=pz;v.a=.42;v.e=.66}else{v.a=.5+az;v.e=.62}v.x+=fx;v.z+=fz;v.d/=zo;const m=Math.max(0,2-zo);tx=asp<.8?0:-W*.05*m;ty=asp<.8?-H*.045:-H*.02*m}v.sx=tx;v.sy=ty;v.mx=mx;v.my=my};
const vit_={},ressort=(n,T_,dt)=>{const w=2/T_,x=w*dt,q=1/(1+x+.48*x*x+.235*x*x*x),d=c[n]-v[n],u=((vit_[n]||0)+w*d)*dt;vit_[n]=((vit_[n]||0)-w*u)*q;c[n]=v[n]+(d+u)*q};
vise();const c=calme||ouvert?{...v}:{...v,d:v.d*1.45,a:v.a+.55,e:v.e+.28};let depart=0;
/* ---------- intérieurs : chargés seulement quand on pousse la porte ---------- */
const PIECES={films:{z:'cinema',x:-18,vue:[-18,2.3,-.7,34.5,.1,.42],trajet:[[0,4.5],[0,1.28],[-1.5,1.28]],y:z=>.24*Math.max(0,Math.min(4,Math.round((z+1.7)/1.62)))+.22,assis:[-1.6,1.52]},sabotage:{z:'cafe',x:18,vue:[18,1.7,-.4,35,-.12,.48],trajet:[[1.3,5.1],[1.3,1.5],[-1.1,1.2],[-1.6,-1.75]],y:()=>.0}};
let S2=null,salles={},moi2=null,etape=null,faisceau=null,occupe=false;
const noir=$('#fondu'),be=$('#entrer');let veutEntrer=false;const son=creeSon();
let pInt=null;const chargeInt=()=>pInt??=lisInt().catch(e=>{pInt=null;throw e});
const lisInt=async()=>{const[Q,B]=await Promise.all([fetch(ICI+'interieurs.json'+VT).then(r=>r.json()),deplie('interieurs.bin.gz')]);const s2=new T.Scene();s2.background=new T.Color(0x151b2c);
 for(const o of Q.objets){await souffle();const g=new T.BufferGeometry(),p=Float32Array.from(l16(o.pos,o.nv,3,Int16Array,B));for(let i=0;i<p.length;i++)p[i]*=o.pas;g.setAttribute('position',new T.BufferAttribute(p,3));g.setIndex(new T.BufferAttribute(lix(o.idx,o.ni,o.nv,B),1));let m;
  if(o.uv!==undefined){g.setAttribute('uv',new T.BufferAttribute(l16(o.uv,o.nv,2,Uint16Array,B),2,true));m=new T.MeshBasicMaterial({map:await tex('int_'+o.nom+'_jour')})}
  else{const c=l8(o.cj,o.nv,B),f=new Float32Array(o.nv*3);for(let i=0;i<o.nv;i++)for(let k=0;k<3;k++)f[i*3+k]=(c[i*4+k]/255)**2.2;g.setAttribute('color',new T.BufferAttribute(f,3));m=new T.MeshBasicMaterial({vertexColors:true})}
  m.color.setScalar(o.zone==='cinema'?1.6:1.25);(salles[o.zone]??=(()=>{const g=new T.Group();s2.add(g);return g})()).add(new T.Mesh(g,m))}
 for(const q of Q.plans){let w=q.w;const mat=new T.MeshBasicMaterial({map:gris});if(q.type==='ecran'){w=Math.min(q.w,q.h*ecran[1]);mat.map=ecran[0].map;ecranInt=mat}else if(q.type==='enseigne')mat.map=ecrit_(q);else{const p=P(q.p.lieu)[q.p.k];if(p)charge(p,q.w/q.h).then(t=>{if(t)mat.map=t});mat.color.setScalar(.8)}const m=new T.Mesh(new T.PlaneGeometry(w,q.type==='ecran'?w/ecran[1]:q.h),mat);m.position.set(...q.pos);m.rotation.y=q.ry;salles[q.zone].add(m)}
 // faisceau du projecteur
 {const g=new T.BufferGeometry(),a=[-18,2,4.8],c=[[-21.7,1.4],[-14.3,1.4],[-14.3,5.2],[-21.7,5.2]].map(([x,y])=>[x,y,-6]),p=[],u=[];for(let i=0;i<4;i++){p.push(...a,...c[i],...c[(i+1)%4]);u.push(1,0,0)}g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('u',new T.Float32BufferAttribute(u,1));faisceau=new T.Mesh(g,new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending,uniforms:{h:heure_},vertexShader:'attribute float u;varying float a;void main(){a=u;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'uniform float h;varying float a;void main(){gl_FragColor=vec4(vec3(.75,.85,1.)*(.035+.13*a*a)*(.9+.1*sin(h*23.)),1.);}'}));salles.cinema.add(faisceau)}
 s2.add(new T.HemisphereLight(0xffe2c0,0x5a3a30,1.5));const l=new T.DirectionalLight(0xffc890,1.6);l.position.set(3,9,6);s2.add(l);moi2=bonhomme(3,{bonnet:'#e2482d',echarpe:'#f5b91f',tenue:['#f2e7cf','#2c4f86','v','#3a2417','c','']});moi2.scale.setScalar(1.5);ombre(moi2,.8,.65,.05,-.02);s2.add(moi2);
 cam.position.set(60,60,60);try{await R.compileAsync(s2,cam)}catch(e){}S2=s2};
const majEntrer=()=>{const p=ouvert&&PIECES[ouvert.id];be.hidden=!p;if(p){peint(be,ouvert.id);be.textContent=interieur?TX.dehors:TX.dedans;setTimeout(()=>{if(ouvert&&PIECES[ouvert.id])chargeInt().catch(()=>{})},1200)}};
const attend_=n=>new Promise(o=>setTimeout(o,n));
const change=async id=>{if(occupe)return;occupe=true;try{noir.classList.add('noir');await Promise.all([attend_(calme?0:330),id&&chargeInt()]);if(id&&(!ouvert||ouvert.id!==id))id=null;interieur=id;azi=0;if(id){const p=PIECES[id];for(const z in salles)salles[z].visible=z===p.z;etape={p,i:1,ph:0,v:0};const[x,z]=p.trajet[0];moi2.position.set(p.x+x,p.y(z),z);moi2.rotation.y=Math.PI;son.porte()}depuis=0;vise();for(const n in c){c[n]=v[n];vit_[n]=0}if(id&&!calme)c.d*=1.12}catch(e){console.error(e);interieur=null}finally{occupe=false;noir.classList.remove('noir');majEntrer()}};
be.onclick=()=>change(interieur?null:ouvert.id);
const suitRoute=()=>{majEntrer();if(interieur&&(!ouvert||ouvert.id!==interieur))change(null);else if(veutEntrer&&ouvert&&PIECES[ouvert.id])change(ouvert.id);veutEntrer=false};addEventListener('hashchange',suitRoute);
const joueInt=dt=>{const e=etape;if(!e)return;const o=moi2;if(e.i<e.p.trajet.length){const[x,z]=e.p.trajet[e.i],dx=e.p.x+x-o.position.x,dz=z-o.position.z,d=Math.hypot(dx,dz);if(d<.06)e.i++;else{const q=Math.min(d,2.3*dt);o.position.x+=dx/d*q;o.position.z+=dz/d*q;tourne(o,dx,dz,Math.min(1,dt*9));const n=Math.floor(e.ph/Math.PI);e.ph+=q*4.6;if(Math.floor(e.ph/Math.PI)!==n)son.pas(false)}e.v+=(1-e.v)*Math.min(1,dt*8)}else{e.v+=(0-e.v)*Math.min(1,dt*8);e.t=(e.t||0)+dt;tourne(o,0,-1,Math.min(1,dt*6));if(e.p.assis){o.position.x+=(e.p.x+e.p.assis[0]-o.position.x)*Math.min(1,dt*4);o.position.z+=(e.p.assis[1]-o.position.z)*Math.min(1,dt*4)}else o.salut=e.t>.6&&e.t<2.6?Math.min(1,o.salut+dt*4):Math.max(0,o.salut-dt*3)}
 const y=e.p.y(o.position.z)-(e.p.assis&&e.t?.09:0);o.position.y+=(y-o.position.y)*Math.min(1,dt*9);pas(o,e.ph,e.v,.6,dt);
 if(e.p.assis&&e.t){const k=Math.min(1,e.t/.7);for(const i in POSTURES.assis){const a=POSTURES.assis[i],r_=o.os[i].rotation;r_.x+=(a[0]-r_.x)*k;r_.z+=(a[2]-r_.z)*k}o.os[0].position.y=.42}};

/* ---------- 7 bobines cachées ---------- */
const ici=$('#bobines');let lues=[];try{lues=JSON.parse(localStorage.getItem('bobines')||'[]')}catch(e){}const trouvees=new Set(lues.filter(i=>i>=0&&i<7));let feux=null;
const cachettes=[[-19.5,3],[8.1,-8.2],[-6.8,-9],[19.5,12.9],[-19.7,-8.6],[7,12.3],null].map((p,i)=>{const g=assemble(f=>{for(const k of[-1,1]){f(new T.TorusGeometry(.26,.035,8,26),'#f2c14a',0,0,k*.07);for(let j=0;j<5;j++){const a=j/5*Math.PI*2;f(new T.BoxGeometry(.05,.24,.02),'#f2c14a',Math.cos(a)*.13,Math.sin(a)*.13,k*.07,0,0,a-Math.PI/2)}}f(new T.CylinderGeometry(.2,.2,.12,24),'#c22f2a',0,0,0,Math.PI/2)});
 let x=-15.6,y=.78,z=18.2;if(p){const k=pres(...p);x=cx(k);z=cz(k);y=surTrot(x,z)?.62:.48}g.position.set(x,y,z);const h=new T.Mesh(new T.PlaneGeometry(1.5,1.5),new T.MeshBasicMaterial({map:halo,transparent:true,depthWrite:false,blending:T.AdditiveBlending}));g.add(h);g.halo=h;g.visible=!trouvees.has(i);g.y0=y;S.add(g);return g});
const direB=()=>{const n=trouvees.size;ici.hidden=!(marche||n)||(petit&&!marche);if(n===7)ici.innerHTML=`${esc(TX.bravo)} <a href="mailto:hadrienbasch@gmail.com?subject=${encodeURIComponent('7 / 7')}">${esc(TX.ecrire)}</a>`;else ici.textContent=n?TX.bobines.replace('%',n+' / 7'):TX.indice};
const trouve=i=>{if(trouvees.has(i))return;trouvees.add(i);try{localStorage.setItem('bobines',JSON.stringify([...trouvees]))}catch(e){}cachettes[i].pris=.001;son.trouve();direB();if(trouvees.size===7)fete()};
const fete=()=>{const B=14,n=110,p=[],d=[],k=[],t0=[];const C=['#ffd166','#ef476f','#7bdff2','#f7b2d9','#b2f7a5','#ff9f5a'].map(h=>new T.Color(h));for(let b=0;b<B;b++){const o=[(Math.random()-.5)*34,13+Math.random()*6,(Math.random()-.5)*18],q=C[b%6];for(let i=0;i<n;i++){const z=1-2*(i+.5)/n,a=i*2.4,r_=Math.sqrt(1-z*z),v_=3.2+Math.random()*1.2;p.push(...o);d.push(Math.cos(a)*r_*v_,z*v_,Math.sin(a)*r_*v_);k.push(q.r,q.g,q.b);t0.push(b*.85)}setTimeout(()=>son.boum(),b*850)}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('d',new T.Float32BufferAttribute(d,3));g.setAttribute('k',new T.Float32BufferAttribute(k,3));g.setAttribute('t0',new T.Float32BufferAttribute(t0,1));const m=new T.Points(g,new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,uniforms:{s:{value:0},h:ech},vertexShader:'attribute vec3 d,k;attribute float t0;uniform float s,h;varying vec4 c;void main(){float t=s-t0;vec3 p=position+d*(1.-exp(-1.8*t))-vec3(0.,.55*t*t,0.);c=vec4(k,step(0.,t)*(1.-smoothstep(1.1,2.6,t)));vec4 v=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*v;gl_PointSize=.34*h/-v.z;}',fragmentShader:'varying vec4 c;void main(){float r=length(gl_PointCoord-.5);gl_FragColor=vec4(c.rgb,c.a*(1.-smoothstep(.05,.5,r)));}'}));m.frustumCulled=false;S.add(m);feux={m,s:0}};
const joueB=(dt,t)=>{cachettes.forEach((g,i)=>{if(!g.visible)return;g.rotation.y=t*1.4+i;g.position.y=g.y0+Math.sin(t*2+i)*.05;g.halo.rotation.y=-g.rotation.y+c.a;g.halo.material.opacity=.28+.12*Math.sin(t*3+i);if(g.pris){g.pris+=dt;g.position.y+=g.pris*2.2;g.rotation.y=t*14;g.scale.setScalar(Math.max(.01,1.25-g.pris));if(g.pris>1.2)g.visible=false}else if(marche&&Math.hypot(pos.x-g.position.x,pos.z-g.position.z)<.95&&g.position.y<2)trouve(i)});
 if(feux){feux.s+=dt;feux.m.material.uniforms.s.value=feux.s;for(const p of gens)p.bloc=.5;if(feux.s>16){S.remove(feux.m);feux=null}}};
const viseB=e=>{for(let i=0;i<7;i++){const g=cachettes[i];if(!g.visible||g.pris)continue;V.copy(g.position).project(cam);if(Math.hypot((V.x+1)/2*W-e.clientX,(1-V.y)/2*H-e.clientY)<Math.max(e.pointerType==='mouse'?16:26,.42*ech.value/c.d)){trouve(i);return true}}return false};

/* son */
const bs=$('#son');bs.hidden=false;bs.onclick=()=>{bs.setAttribute('aria-pressed',son.bascule());bs.blur()};
const ecoute=()=>{if(!son.actif)return;const zo_=Math.max(.1,Math.min(1,(118/c.d-1)/2)),p=(x,z)=>zo_/(1+((c.x-x)**2+(c.z-z)**2)/30);son.maj({cafe:p(-14.4,9.5),cine:p(.7,-5),jeux:p(14.2,-5),chantier:p(14.8,7),nuit:cible,neige:NEIGE,dedans:interieur})};

direB_=direB;direB();suitRoute();
// étiquettes
const et=LIEUX.map(l=>{const b=document.createElement('button');b.type='button';b.className='et';peint(b,l.id);b.textContent=l.nom;b.onclick=()=>{retour=b;location.hash=l.id};$('#etiquettes').append(b);const bb=new T.Box3().setFromObject(zones[l.id]),m=bb.getCenter(new T.Vector3());return{b,p:new T.Vector3(m.x,l.id==='rien'?6.6:Math.min(bb.max.y,9)+.9,m.z),l}});
// souris et doigt
const ray=new T.Raycaster(),pt=new T.Vector2(),sol=new T.Plane(new T.Vector3(0,1,0),-.1),PV=new T.Vector3();let tire=null,parcouru=0,survol=null;
const cibles=[];for(const id in zones)zones[id].traverse(o=>{if(o.isMesh&&!o.userData.fin)cibles.push(o)});
const vers=e=>{pt.set(e.clientX/W*2-1,1-e.clientY/H*2);ray.setFromCamera(pt,cam)};
const sous=e=>{vers(e);const i=ray.intersectObjects(cibles,false)[0];let o=i&&i.object;while(o&&!o.userData.lieu)o=o.parent;return o?o.userData.lieu:null};
const cv=$('#c');
const doigts=new Map();let ecart=0;
const zoome=(f,x,y)=>{if(ouvert)return;const a=zo;zo=Math.max(W/H<.8?.62:1,Math.min(marche?1.6:3.4,zo*f));if(marche||W/H<.8)return;vers({clientX:x,clientY:y});if(f>1&&ray.ray.intersectPlane(sol,PV)){const k=1-a/zo;fx+=(Math.max(-20,Math.min(20,PV.x))-fx)*k;fz+=(Math.max(-14,Math.min(14,PV.z))-fz)*k}const m=1-1/zo;fx=Math.max(-19*m*1.3,Math.min(19*m*1.3,fx));fz=Math.max(-14*m*1.3,Math.min(14*m*1.3,fz))};
cv.addEventListener('wheel',e=>{if(ouvert||e.ctrlKey)return;e.preventDefault();zoome(Math.exp(-Math.max(-120,Math.min(120,e.deltaY*(e.deltaMode?30:1)))*.0021),e.clientX,e.clientY)},{passive:false});
let survole=null;cv.addEventListener('pointerleave',()=>{survole=null;survol=null});
cv.addEventListener('pointerdown',e=>{doigts.set(e.pointerId,[e.clientX,e.clientY]);if(doigts.size===2){const[a,b]=[...doigts.values()];ecart=Math.hypot(a[0]-b[0],a[1]-b[1])}if(!e.isPrimary){parcouru=99;return}if(e.button)return;tire={x:e.clientX,y:e.clientY,a:interieur?azi:az,px,pz,fx,fz};document.body.classList.add('promene');parcouru=0;cv.setPointerCapture(e.pointerId)});
cv.addEventListener('pointermove',e=>{if(doigts.has(e.pointerId))doigts.set(e.pointerId,[e.clientX,e.clientY]);if(doigts.size===2){const[a,b]=[...doigts.values()],n=Math.hypot(a[0]-b[0],a[1]-b[1]);if(ecart>20&&n>20)zoome(n/ecart,(a[0]+b[0])/2,(a[1]+b[1])/2);ecart=n;parcouru=99;return}if(!e.isPrimary)return;if(e.pointerType==='mouse'){mx=e.clientX/W-.5;my=e.clientY/H-.5}if(tire){const d=e.clientX-tire.x;parcouru=Math.max(parcouru,Math.abs(d)+Math.abs(e.clientY-tire.y));if(interieur){azi=Math.max(-.42,Math.min(.42,tire.a-d/W*2));return}if(!ouvert&&!marche&&W/H<.8){const k=v.d*2*Math.tan(Math.PI/18)/H,u=-d*k,w=-(e.clientY-tire.y)*k/Math.sin(.66);px=Math.max(-13,Math.min(13,tire.px+u*Math.cos(.42)+w*Math.sin(.42)));pz=Math.max(-7,Math.min(8,tire.pz-u*Math.sin(.42)+w*Math.cos(.42)))}else if(!ouvert&&!marche&&zo>1.15){const k=v.d*2*Math.tan(Math.PI/18)/H,u=-d*k,w=-(e.clientY-tire.y)*k/Math.sin(v.e),m=(1-1/zo)*1.3,A_=v.a;fx=Math.max(-19*m,Math.min(19*m,tire.fx+u*Math.cos(A_)+w*Math.sin(A_)));fz=Math.max(-14*m,Math.min(14*m,tire.fz-u*Math.sin(A_)+w*Math.cos(A_)))}else if(!ouvert)az=Math.max(-.6,Math.min(.5,tire.a-d/W*2))}else if(e.pointerType==='mouse')survole={clientX:e.clientX,clientY:e.clientY}});
const leve=e=>{const n=doigts.size;doigts.delete(e.pointerId);if(n===2){tire=null;parcouru=99}};
cv.addEventListener('pointerup',e=>{leve(e);if(!e.isPrimary)return;if(interieur){tire=null;return}if(tire&&parcouru<7&&!ouvert&&viseB(e)){tire=null;return}if(tire&&parcouru<7){const l=sous(e);if(l&&marche&&!ouvert)vaVers(...PORTES[l],l);else if(l)location.hash=l;else if(ouvert)location.hash='';else if(ray.ray.intersectPlane(sol,PV)&&Math.abs(PV.x)<20.4&&Math.abs(PV.z)<14.4){if(!marche)mode(true);vaVers(PV.x,PV.z)}}tire=null});
cv.addEventListener('pointercancel',e=>{leve(e);tire=null});

const V=new T.Vector3();let avant=0,lent=0,nb=0,temps_=0,serre=false;
const image3d=t=>{requestAnimationFrame(image3d);if(document.hidden||document.body.classList.contains('enliste'))return;const brut=t-avant,dt=Math.min(.1,brut/1000);avant=t;depart+=dt;temps_+=calme?0:dt;t=temps_*1000;
 /* si l'appareil peine, on affiche un peu moins fin plutôt que saccadé */
 if(depart>3&&brut<250){lent+=brut;if(++nb===50){if(lent/nb>24&&finesse>.9){finesse=Math.max(.85,finesse*.8);R.setPixelRatio(finesse);HV=0}lent=nb=0}}
 if(survole&&interieur)survole=null;if(survole){survol=sous(survole);cv.style.cursor=survol?'pointer':'grab';survole=null}
 heure_.value=temps_;if((zo>1.25&&!marche)!==serre){serre=!serre;document.body.classList.toggle('serre',serre)}if(file.length){const[t_,o]=file.shift();R.initTexture(t_);o()}
 avanceMoi(dt);vise();if(calme)Object.assign(c,v);else{const T_=tire&&!ouvert?.09:depart<3&&!ouvert&&!marche?.85:marche&&!ouvert&&depuis>1?.2:.36;for(const n in c)ressort(n,n==='mx'||n==='my'?.35:T_,dt)}depuis+=dt;
 const a=c.a+(calme?0:c.mx*.06),e=c.e+(calme?0:c.my*.035);
 cam.position.set(c.x+Math.sin(a)*Math.cos(e)*c.d,c.y+Math.sin(e)*c.d,c.z+Math.cos(a)*Math.cos(e)*c.d);cam.lookAt(c.x,c.y,c.z);
 cam.near=Math.max(1,c.d*.4);cam.far=c.d*2.2+90;
 const hv=ouvert&&etroit()?Math.round(H*.44):H;if(hv!==HV){HV=hv;cv.style.height=hv+'px';R.setSize(W,hv,false)}ech.value=H*finesse/(2*Math.tan(Math.PI/18));cam.setViewOffset(W,H,c.sx,c.sy,W,hv);
 if(nuit!==cible){nuit+=Math.sign(cible-nuit)*dt/1.4;if((cible-nuit)*(cible?1:-1)<0||Math.abs(cible-nuit)<.01)nuit=cible;eclaire()}
 for(const[m,j,n]of plans){const l=j+(n-j)*nuit;m.color.setScalar(l*l)}
 ecoute();if(interieur)joueInt(calme?1:dt);else{avanceAutos(calme?0:dt);marcheGens(calme?0:dt);joueB(dt,temps_);
   for(const f of fum){const u=(t/6500+f.o)%1;f.m.position.set(-9.4+u*1.6,6.9+u*3.4,-13.3+Math.sin(u*5+f.o*9)*.25);f.m.scale.setScalar(.5+u*1.9);f.m.material.opacity=Math.min(1,u*6)*(1-u)*.7}
  for(const q of vol){const u=t/1000*.16+q.o,b=Math.sin(t/110+q.o*30)*.6;q.g.position.set(Math.cos(u)*(13+q.r*1.4)-2,14+q.r*.6+Math.sin(u*2)*.8,Math.sin(u)*(9+q.r)-3);q.g.rotation.y=-u;q.g.visible=nuit<.5;q.a.rotation.z=b;q.b.rotation.z=-b}}
 for(const id in zones){const z=zones[id],s=survol===id&&!ouvert||proche===id?1:0,u=z.userData.eclat;u.value+=(s-u.value)*Math.min(1,dt*10)}
 R.render(interieur&&S2?S2:S,cam);if(!window.dessine){window.dessine=1;document.body.classList.add('dessine')}
 for(const o of et){V.copy(o.p).project(cam);o.b.style.transform=`translate(-50%,-100%) translate3d(${((V.x+1)/2*W).toFixed(2)}px,${((1-V.y)/2*H).toFixed(2)}px,0)`;o.b.classList.toggle('sur',survol===o.l.id||proche===o.l.id)}
};
for(const t_ of premieres){await souffle();R.initTexture(t_)}
for(const t_ of plans.map(p=>p[0].map))R.initTexture(t_);eclaire();cam.position.set(60,60,60);cam.lookAt(0,0,0);cam.updateMatrixWorld();
try{await R.compileAsync(S,cam)}catch(e){}
requestAnimationFrame(t=>{avant=t;image3d(t)});document.body.classList.add('pret');
/* mesure depuis la console : temps réel d'une image, carte graphique comprise */
window.quartier={mesure:(n=60)=>{const g=R.getContext(),p=new Uint8Array(4),l=[];for(let i=0;i<n;i++){const a=performance.now();avanceMoi(.016);avanceAutos(.016);marcheGens(.016);R.render(S,cam);g.readPixels(0,0,1,1,g.RGBA,g.UNSIGNED_BYTE,p);l.push(performance.now()-a)}l.sort((a,b)=>a-b);return{mediane:+l[n>>1].toFixed(2),pire5:+l[Math.floor(n*.95)].toFixed(2),appels:R.info.render.calls,triangles:R.info.render.triangles,finesse,taille:[cv.width,cv.height]}},
 etat:()=>({pos:[pos.x,pos.z],marche,route:route_&&route_.length,entre,proche,autos:roule.map(q=>[+q.x.toFixed(2),+q.v.toFixed(2)]),gens:gens.map(p=>[+p.g.position.x.toFixed(2),+p.g.position.z.toFixed(2),p.l.length,!!ok_(case_(p.g.position.x,p.g.position.z))])}),
 avance:(s)=>{for(let i=0;i<s*30;i++){avanceMoi(1/30);avanceAutos(1/30);marcheGens(1/30)}},va:(x,z,p)=>{mode(true);vaVers(x,z,p)},pose:(x,z)=>{pos.x=x;pos.z=z},portes:PORTES,entre:id=>change(id),trouve,son,interieur:()=>interieur};
}
