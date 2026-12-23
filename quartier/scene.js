import * as T from './three-0.170.0.module.min.js';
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

/* ---------- 3D ---------- */
try{R=new T.WebGLRenderer({canvas:$('#c'),antialias:true})}catch(e){document.body.classList.add('sans3d')}
if(R)scene();
route();

function scene(){
const S=new T.Scene(), cam=new T.PerspectiveCamera(20,1,1,400);
R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;
R.setPixelRatio(Math.min(devicePixelRatio,1.75));
const JOUR={fond:0xa3d0e4,ciel:0xffffff,sol:0xa9a18f,h:1.4,soleil:0xffedd0,s:2.05,vitre:0xb9c9d3,lum:0,sp:[-19,30,17]},
      NUIT={fond:0x121a40,ciel:0x6f86d8,sol:0x1b2140,h:.62,soleil:0x9db4ff,s:.55,vitre:0xffc56b,lum:1,sp:[20,28,10]};
const hemi=new T.HemisphereLight(0xffffff,0x9fb4c4,1.7);S.add(hemi);
const sun=new T.DirectionalLight(0xffffff,2.5);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);sun.shadow.radius=3;sun.shadow.bias=-.0006;sun.shadow.normalBias=.04;
Object.assign(sun.shadow.camera,{left:-27,right:27,top:24,bottom:-24,near:1,far:90});S.add(sun,sun.target);
const std=(c,o={})=>new T.MeshStandardMaterial({color:c,roughness:1,...o});
const M={blanc:std(0xf6f5f1),gris:std(0xe1e2e0),rue:std(0x99a5ad),carton:std(0xc9a57a),orange:std(0xff5b1c),bois:std(0xc99a68),ardoise:std(0x8c9fae),creme:std(0xefe6d3),fer:std(0x4a5359),mur:std(0xf0e4cc),toit:std(0x7d92a3),feuille:std(0x86b069),feuille2:std(0x9dc078),pelouse:std(0xb9cf8f),trottoir:std(0xede7da),terre:std(0x9c7a58),fl1:std(0xd8433b),fl2:std(0xf6c945),fl3:std(0xf3a3bf),h1:std(0xd8574a),h2:std(0x3f64c9),h3:std(0xf0bf45),h4:std(0x4f8a6d),h5:std(0x6d5a8c),peau:std(0xe3b48f),
 vitre:new T.MeshBasicMaterial({color:JOUR.vitre}),eteint:new T.MeshBasicMaterial({color:0xaebfca}),trait:new T.LineBasicMaterial({color:0x9aa5ab,transparent:true,opacity:.55})};
const G=new T.Group();S.add(G);
let cur=G;const zones={};
// matières propres à chaque bâtiment : couleur d'accent (orange), mur, toit
const STYLE={sabotage:{creme:0xf1e3c8,ardoise:0x74899a},films:{mur:0xf4dccb,creme:0xfbf0e2,ardoise:0xb8a49b},jeux:{mur:0xe3e8f4,creme:0xffffff,ardoise:0x9db4e6},rien:{creme:0xf3e3b4},unreal:{mur:0xd7a184,creme:0xf0dcc6,ardoise:0x8d99a2},outils:{creme:0xfff1f4},maison:{creme:0xfbf3df,ardoise:0xc4704d}};
const toutes=new Set(Object.values(M));let teinte=['#ff5b1c','#fff'];
const lieu=(id,x,z,f)=>{const g=new T.Group();g.position.set(x,0,z);g.userData.lieu=id;G.add(g);cur=g;const garde={...M},t0=teinte;if(COUL[id]){teinte=COUL[id];M.orange=std(new T.Color(teinte[0]));for(const k in STYLE[id])M[k]=std(STYLE[id][k]);Object.values(M).forEach(m=>toutes.add(m))}f(g);Object.assign(M,garde);teinte=t0;cur=G;if(id)zones[id]=g};
const ajoute=(geo,mat,x,y,z,arete)=>{const m=new T.Mesh(geo,mat);m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;if(arete)m.add(new T.LineSegments(new T.EdgesGeometry(geo,25),M.trait));cur.add(m);return m};
const boite=(w,h,d,x,y,z,mat=M.blanc,a=true)=>ajoute(new T.BoxGeometry(w,h,d),mat,x,y+h/2,z,a);
const prisme=(pts,prof,x,y,z,mat=M.blanc)=>{const s=new T.Shape(pts.map(p=>new T.Vector2(...p)));const g=new T.ExtrudeGeometry(s,{depth:prof,bevelEnabled:false});return ajoute(g,mat,x,y,z,true)};
// fenêtres
let gr=7;const hasard=()=>(gr=(gr*16807)%2147483647)/2147483647;
const pv=new T.PlaneGeometry(1,1);
const sousGroupe=(x,y,z,ry,f)=>{const g=new T.Group();g.position.set(x,y,z);g.rotation.y=ry;const p=cur;p.add(g);cur=g;f(g);cur=p;return g};
const plein=(w,h,d,x,y,z,mat=M.blanc)=>{const m=new T.Mesh(new T.BoxGeometry(w,h,d),mat);m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;cur.add(m);return m};
const barre=(p,q,e,mat)=>{const A=new T.Vector3(...p),B=new T.Vector3(...q),d=B.clone().sub(A);const m=new T.Mesh(new T.BoxGeometry(e,d.length(),e),mat);m.position.copy(A).add(B).multiplyScalar(.5);m.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.normalize());m.castShadow=true;cur.add(m)};
// o.v volets, o.b garde-corps, o.on allumée, o.c carreaux (colonnes, rangées)
const fen=(x,y,z,w=.5,h=.8,ry=0,on,o={})=>sousGroupe(x,y,z,ry,()=>{const m=new T.Mesh(pv,(on??hasard()>.38)?M.vitre:M.eteint);m.scale.set(w,h,1);m.position.z=.012;cur.add(m);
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
const enseigne=(txt,w,h,x,y,z,ry=0,fond=teinte[0],enc=teinte[1])=>{const k=128,c=document.createElement('canvas');c.width=w*k;c.height=h*k;const g=c.getContext('2d');g.fillStyle=fond;g.fillRect(0,0,c.width,c.height);g.fillStyle=enc;g.textAlign='center';g.textBaseline='middle';let s=c.height*.74;g.font=`800 ${s}px "Red Hat Display","Noto Sans Hebrew",Arial`;const l=g.measureText(txt).width;if(l>c.width*.88){s*=c.width*.88/l;g.font=`800 ${s}px "Red Hat Display","Noto Sans Hebrew",Arial`}g.fillText(txt,c.width/2,c.height*.54);
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:t}));m.position.set(x,y,z);m.rotation.y=ry;cur.add(m);return m};
const tl=new T.TextureLoader();tl.setCrossOrigin('anonymous');
const cadre=(tex,r,z=1)=>{const i=tex.image.width/tex.image.height;let a=1,b=1;if(i>r)a=r/i;else b=i/r;a/=z;b/=z;tex.repeat.set(a,b);tex.offset.set((1-a)/2,(1-b)/2)};
const charge=(p,r)=>new Promise(ok=>tl.load(p.img+(p.img.startsWith('http')?(p.img.includes('?')?'&':'?')+'c=1':''),t=>{t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;cadre(t,r,p.z||1);ok(t)},undefined,()=>ok(null)));
const image=(p,w,h,x,y,z,ry=0)=>{const mat=new T.MeshBasicMaterial({color:0xd4dade});const m=new T.Mesh(new T.PlaneGeometry(w,h),mat);m.position.set(x,y,z);m.rotation.y=ry;cur.add(m);if(p)charge(p,w/h).then(t=>{if(t){mat.map=t;mat.color.set(0xffffff);mat.needsUpdate=true}});return m};
const P=id=>LIEUX.find(l=>l.id===id).p.map(i=>D.projets[i]);
const arbre=(x,z,s=1)=>{plein(.9*s,.03,.9*s,x,.155,z,M.terre);const t=ajoute(new T.CylinderGeometry(.06*s,.1*s,1*s,8),M.bois,x,.14+.5*s,z,false);for(const[u,v,w,q]of[[0,1.55,0,.66],[.38,1.3,.16,.44],[-.36,1.36,-.12,.46],[.05,1.36,-.36,.42],[-.08,1.25,.38,.4]]){const f=ajoute(new T.IcosahedronGeometry(q*s,1),(q>.6||u<0)?M.feuille:M.feuille2,x+u*s,.14+v*s,z+w*s,false);f.rotation.y=x+u}};
let np=0;const passant=(x,z)=>{const g=new T.Group();const c=new T.Mesh(new T.CapsuleGeometry(.13,.42,3,8),M['h'+(1+np++%5)]),t=new T.Mesh(new T.SphereGeometry(.12,10,8),M.peau);c.position.y=.36;t.position.y=.83;c.castShadow=t.castShadow=true;g.add(c,t);g.position.set(x,0,z);G.add(g);return g};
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
 boite(10.6,3.5,7.4,0,.14,0,M.mur);plein(10.76,.4,7.56,0,.34,0,M.gris);plein(10.8,.16,7.6,0,3.62,0,M.gris);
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
 boite(8,4,.26,0,2.2,3.35,M.fer);ecran=image(null,7.5,3.52,0,4.24,3.5);
 boite(9.1,.34,2.1,0,1.78,4.2,M.orange);plein(9.2,.07,2.2,0,2.13,4.2);for(let i=0;i<19;i++){const b=new T.Mesh(new T.SphereGeometry(.07,8,6),M.vitre);b.position.set(-4.35+i*.483,1.95,5.27);cur.add(b)}
 for(const x of[-3.9,3.9])ajoute(new T.CylinderGeometry(.1,.1,1.7,10),M.creme,x,.98,5,false);
 enseigne(TX.ens[0],3.4,.98,0,7.52,3.5);
 for(const x of[-1.15,0,1.15])porte(x,3.33,.86,1.38,M.orange);
 const p=P('films');for(const[k,x]of[[2,-3.1],[0,3.1]]){plein(1.24,1.44,.08,x,1.02,3.33,M.fer);image(p[k],1.1,1.3,x,1.02,3.39)}
 boite(4.2,.1,.9,0,.14,3.9,M.gris);plein(1.5,.03,1.9,0,.17,5,M.orange);for(const k of[-1,1]){for(let i=0;i<3;i++){ajoute(new T.CylinderGeometry(.035,.035,.6,8),M.fl2,k*.95,.44,4.45+i*.7,false);ajoute(new T.SphereGeometry(.06,8,6),M.fl2,k*.95,.76,4.45+i*.7,false)}barre([k*.95,.66,4.45],[k*.95,.66,5.85],.04,M.orange)}
 cote(3,-2.6,2,4.5,4.81,.8,1.3,{c:[2,4]});cote(3,-2.6,2,2.1,4.81,.8,1.3,{c:[2,4]});plein(.1,.1,7,4.84,3.35,-.2);
 boite(1.4,.6,1.1,-2.6,6.85,-1.4,M.gris);ajoute(new T.CylinderGeometry(.32,.32,.4,14),M.gris,2.4,7.05,-1.6,false)});
/* salle de jeux : halle à voûte */
lieu('jeux',14.2,-8.8,()=>{
 boite(8.8,5.2,6.6,0,.14,0,M.mur);plein(9,.4,6.8,0,.34,0,M.gris);plein(9.1,.2,6.9,0,5.36,0,M.creme);
 const vo=ajoute(new T.CylinderGeometry(3.3,3.3,8.8,40,1,false,0,Math.PI),M.ardoise,0,5.44,0,true);vo.rotation.set(0,0,Math.PI/2);
 for(let i=0;i<7;i++){const c=ajoute(new T.TorusGeometry(3.34,.06,6,28,Math.PI),M.blanc,-4.35+i*1.45,5.44,0,false);c.rotation.y=Math.PI/2}
 const p=P('jeux');for(let i=0;i<6;i++){const x=-2.75+(i%3)*2.75,y=4.12-Math.floor(i/3)*2.35;plein(2.42,2.02,.1,x,y,3.3,M.fer);image(p[i],2.26,1.86,x,y,3.37)}
 for(let i=0;i<4;i++)plein(.24,5,.3,-4.12+i*2.75,2.66,3.4,M.creme);
 boite(3.6,1.25,.3,0,5.55,3.35,M.creme);enseigne(TX.ens[1],3.2,.95,0,6.17,3.52);
 for(let i=0;i<9;i++){const b=new T.Mesh(new T.SphereGeometry(.07,8,6),M.vitre);b.position.set(-1.7+i*.425,6.88,3.4);cur.add(b)}
 porte(4.42,1.6,1,1.8,M.orange,Math.PI/2);cote(2,-2,0,3.8,4.41,.9,1.4,{c:[3,4]});cote(2,-2,0,1.5,4.41,.9,1.4,{c:[3,4]});fen(4.41,3.8,1.9,.9,1.4,Math.PI/2,true,{c:[3,4]});
 for(const[x,o]of[[-3,1],[3,0]]){boite(.7,1.35,.6,x,.14,4.1,o?M.orange:M.creme);const e=new T.Mesh(pv,M.vitre);e.scale.set(.5,.4,1);e.position.set(x,1.15,4.41);cur.add(e);plein(.6,.06,.24,x,.8,4.5,M.fer)}});
/* immeuble de Sabotage : café au rez-de-chaussée */
lieu('sabotage',-14.6,5.4,()=>{
 boite(7.6,5.1,6,0,.14,0,M.creme);plein(7.76,.3,6.16,0,.29,0,M.gris);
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
 // devanture
 plein(7.3,.5,.16,0,2.08,3.06,M.orange);enseigne('SABOTAGE',4.6,.46,0,2.08,3.16);
 for(let i=0;i<5;i++)plein(.16,1.7,.18,-3.55+i*1.775,.99,3.07,M.orange);
 for(const i of[0,2,3])fen(-2.66+i*1.775,1.12,3.03,1.4,1.2,0,true,{c:[3,1]});for(const i of[0,2,3])plein(1.5,.36,.1,-2.66+i*1.775,.34,3.05,M.bois);
 porte(-.885,3.02,.95,1.55,M.bois);
 const st=prisme([[0,0],[1.15,-.42],[1.15,-.34],[0,.08]],7.3,3.65,1.86,3.1,M.orange);st.rotation.y=-Math.PI/2;
 for(let i=0;i<18;i++)plein(.2,.14,.03,-3.45+i*.406,1.4,4.24,i%2?M.blanc:M.orange);
 const p=P('sabotage')[0];plein(.08,1.9,2.9,3.82,1.22,-.5,M.fer);image(p,2.74,1.74,3.87,1.22,-.5,Math.PI/2);
 for(let i=0;i<3;i++){const x=-2.4+i*2.2;ajoute(new T.CylinderGeometry(.33,.33,.05,18),M.orange,x,.8,4.9,false);plein(.05,.6,.05,x,.46,4.9,M.fer);for(const k of[-1,1]){plein(.3,.05,.3,x+k*.52,.52,4.9,M.bois);plein(.05,.42,.3,x+k*.66,.74,4.9,M.bois);plein(.04,.36,.26,x+k*.52,.33,4.9,M.fer)}}});
/* place : kiosque des outils, arbres */
lieu('outils',-2.6,8.2,()=>{
 ajoute(new T.CylinderGeometry(1.42,1.5,.22,6),M.gris,0,.25,0,true);ajoute(new T.CylinderGeometry(1.2,1.2,2.2,6),M.creme,0,1.36,0,true);
 ajoute(new T.CylinderGeometry(1.5,1.4,.2,6),M.orange,0,2.5,0,true);ajoute(new T.CylinderGeometry(.35,1.72,.7,6),M.orange,0,2.95,0,true);ajoute(new T.SphereGeometry(.42,16,8,0,Math.PI*2,0,Math.PI/2),M.blanc,0,3.28,0,false);ajoute(new T.ConeGeometry(.07,.6,8),M.fer,0,3.95,0,false);
 for(let i=0;i<6;i++){const a=i*Math.PI/3+Math.PI/6;ajoute(new T.CylinderGeometry(.07,.07,2.2,8),M.fer,Math.sin(a)*1.22,1.36,Math.cos(a)*1.22,false)}
 const p=P('outils');for(const[k,a]of[[0,0],[1,Math.PI/3]])sousGroupe(Math.sin(a)*1.05,1.45,Math.cos(a)*1.05,a,()=>{plein(1.08,1.4,.05,0,0,0,M.fer);image(p[k],.96,1.26,0,0,.04);plein(1.1,.07,.4,0,-.76,.16,M.bois);for(let i=0;i<4;i++)plein(.2,.06,.26,-.36+i*.24,-.7,.17,i%2?M.orange:M.blanc)});
 plein(1.7,.52,.1,0,2.42,1.72);plein(.1,.1,.5,0,2.5,1.45,M.fer);enseigne(TX.ens[2],1.6,.42,0,2.42,1.78);});
lieu('maison',3.9,4.6,()=>{
 boite(3.4,2.5,3.2,0,.14,0,M.creme);plein(3.56,.26,3.36,0,.27,0,M.gris);prisme([[-1.7,0],[1.7,0],[0,1.45]],3.2,0,2.64,-1.6,M.creme);
 for(const k of[-1,1])for(let i=0;i<1;i++){const t=plein(2.5,.12,3.9,k*1,3.4,0,M.ardoise);t.rotation.z=-k*.707}
 plein(.16,.16,3.95,0,4.2,0,M.orange);cheminee(.95,3.2,-.7,1.15,2);
 porte(-.85,1.61,.7,1.4,M.orange);prisme([[-.62,0],[.62,0],[0,.34]],.6,-.85,1.86,1.62,M.ardoise);
 fen(.7,1.25,1.62,.8,.9,0,true,{v:1});fen(0,3.2,1.62,.5,.55,0,true);cote(2,-.75,.75,1.3,1.71,.55,.9,{v:1});
 enseigne('H. B.',.8,.3,.7,2.12,1.64,0,'#ffffff','#111');
 for(let i=0;i<12;i++)if(i!==3&&i!==4){plein(.1,.5,.05,-2.1+i*.38,.39,2.9)}plein(1.05,.05,.04,-1.68,.45,2.88);plein(2.75,.05,.04,.8,.45,2.88);for(let i=0;i<4;i++)plein(.5,.04,.24,-.85,.16,2+i*.34,M.gris);
 boite(.24,.7,.2,-1.55,.14,3.05,M.orange)});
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
const voiture=(x,z,ry,mat)=>sousGroupe(x,0,z,ry,()=>{plein(1.9,.36,.86,0,.36,0,mat);const c=ajoute(new T.ExtrudeGeometry(new T.Shape([[-.62,0],[.55,0],[.32,.36],[-.42,.36]].map(q=>new T.Vector2(...q))),{depth:.74,bevelEnabled:false}),mat,0,.54,-.37,true);for(const k of[-1,1]){plein(.68,.24,.02,-.05,.7,k*.375,M.eteint);for(const w of[-.58,.58]){const r=ajoute(new T.CylinderGeometry(.18,.18,.1,14),M.fer,w,.19,k*.41,false);r.rotation.x=Math.PI/2}}plein(.03,.1,.6,.96,.42,0,M.vitre)});
voiture(-8.4,7.6,Math.PI/2,M.h4);voiture(9.05,9.3,Math.PI/2,M.blanc);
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
/* fusion : tout ce qui est fixe et du même matériau devient un seul objet, bien plus léger pour la carte graphique */
const partages=toutes;
const fusion=racine=>{racine.updateMatrixWorld(true);const inv=racine.matrixWorld.clone().invert(),lots=new Map(),aOter=[];
 const visite=o=>{for(const f of o.children){if(f===grue||(f!==racine&&f.userData.lieu))continue;if((f.isMesh||f.isLineSegments)&&partages.has(f.material)){const cle=f.material.uuid+(f.isLineSegments?'l':'')+(f.castShadow?'o':'')+(f.receiveShadow?'r':'');if(!lots.has(cle))lots.set(cle,[]);lots.get(cle).push(f);aOter.push(f)}visite(f)}};
 visite(racine);const neufs=[];
 for(const l of lots.values()){const gs=l.map(m=>{const g=(m.geometry.index?m.geometry.toNonIndexed():m.geometry.clone());g.applyMatrix4(new T.Matrix4().multiplyMatrices(inv,m.matrixWorld));return g});
  const geo=new T.BufferGeometry();for(const n of l[0].isLineSegments?['position']:['position','normal']){const tot=gs.reduce((a,g)=>a+g.attributes[n].array.length,0),t=new Float32Array(tot);let i=0;for(const g of gs){t.set(g.attributes[n].array,i);i+=g.attributes[n].array.length}geo.setAttribute(n,new T.BufferAttribute(t,3))}
  const m=l[0].isLineSegments?new T.LineSegments(geo,l[0].material):new T.Mesh(geo,l[0].material);m.castShadow=l[0].castShadow;m.receiveShadow=l[0].receiveShadow;neufs.push(m)}
 aOter.forEach(m=>m.removeFromParent());racine.add(...neufs)};
Object.values(zones).forEach(fusion);fusion(G);if(grue){const g=grue;grue=null;fusion(g);grue=g}
R.shadowMap.autoUpdate=false;R.shadowMap.needsUpdate=true;let nb=0;
/* gens */
const gens=[[-7.6,-4.6,18,0],[8,-4.4,-16,0],[-7.4,12.2,14,0],[-3.4,6.2,0,0],[-1.2,7.6,0,0],[2,7.4,0,0],[-12.8,10.6,0,0],[-16.4,10.9,0,0],[.7,-3.7,0,0],[1.4,-3.9,0,0],[12.6,12.2,0,0],[17,12.1,0,0],[-3.4,3,0,0]].map(([x,z,l,k])=>({g:passant(x,z),x,z,l,k,o:hasard()*9}));
/* voitures qui roulent et fumée de l'atelier */
const roule=[[M.h1,-.75,1,8,2.1],[M.h2,-2.4,-1,27,1.7],[M.h3,-.75,1,33,2.1]].map(([mat,z,s,o,v])=>{const g=voiture(0,z,s>0?0:Math.PI,mat);fusion(g);G.add(g);return{g,s,o,v}});
const fum=[...Array(6)].map((_,i)=>{const m=new T.Mesh(new T.IcosahedronGeometry(.34,1),new T.MeshStandardMaterial({color:0xffffff,roughness:1,transparent:true}));G.add(m);return{m,o:i/6}});
const vol=[...Array(6)].map((_,i)=>{const g=new T.Group(),geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute([0,0,.09,0,0,-.09,.46,.05,-.05],3));geo.computeVertexNormals();const m=new T.MeshBasicMaterial({color:0xffffff,side:T.DoubleSide});const a=new T.Mesh(geo,m),b=new T.Mesh(geo,m);b.scale.x=-1;g.add(a,b);S.add(g);return{g,a,b,o:i*.21+(i%2)*.1,r:i%3}});
const table=new T.Mesh(new T.PlaneGeometry(160,160),new T.ShadowMaterial({opacity:.16}));table.rotation.x=-Math.PI/2;table.position.y=-1.02;table.receiveShadow=true;S.add(table);
/* lumière de nuit */
const pl=[[.7,3.2,-3.2,30],[-14.6,1.7,11,11],[14.2,3,-3,26],[-13.6,2.4,-3,22],[-2.6,2,10.6,9],[14.8,2,13.2,10],[3.9,1.8,7.4,10]].map(([x,y,z,i])=>{const l=new T.PointLight(0xffb45e,0,11,1.7);l.position.set(x,y,z);l.userData.i=i;S.add(l);return l});
/* le film du cinéma change tout seul */
{const p=P('films');let k=0;const tex=[];const suite=async()=>{const i=k++%p.length;if(!(i in tex))tex[i]=await charge(p[i],7.6/3.55);if(tex[i]){ecran.material.map=tex[i];ecran.material.color.set(0xffffff);ecran.material.needsUpdate=true}setTimeout(suite,tex[i]?3500:50)};let n=0;const essai=suite;essai()}

/* jour / nuit */
let nuit=0,cible=0;const A=new T.Color(),B=new T.Color(),mel=(a,b,t)=>A.set(a).lerp(B.set(b),t);
const eclaire=()=>{const t=nuit,L=(k)=>JOUR[k]+(NUIT[k]-JOUR[k])*t;S.background=(S.background||new T.Color()).copy(mel(JOUR.fond,NUIT.fond,t));hemi.color.copy(mel(JOUR.ciel,NUIT.ciel,t));hemi.groundColor.copy(mel(JOUR.sol,NUIT.sol,t));hemi.intensity=L('h');sun.color.copy(mel(JOUR.soleil,NUIT.soleil,t));sun.intensity=L('s');sun.position.set(...JOUR.sp.map((v,i)=>v+(NUIT.sp[i]-v)*t));
 M.vitre.color.copy(mel(JOUR.vitre,NUIT.vitre,t));M.eteint.color.copy(mel(0xaebfca,0x26305c,t));M.trait.color.copy(mel(0x9aa5ab,0x3b4675,t));pl.forEach(l=>l.intensity=l.userData.i*t);plaque.material.color.copy(mel(0xffffff,0x4b4a63,t))};
const bj=$('#heure');const dit=()=>{bj.textContent=cible?TX.jour:TX.nuit;document.body.classList.toggle('nuit',!!cible)};
const h=new Date().getHours();cible=nuit=(h>=18||h<7)?1:0;eclaire();dit();
bj.hidden=false;bj.onclick=()=>{cible=1-cible;if(calme){nuit=cible;eclaire()}dit()};

/* caméra */
const VUES={films:[.7,4,-5.5,26,-.2,.32],jeux:[14.2,3.6,-5.5,26,-.42,.36],unreal:[-13.6,3,-5,28,.82,.5],sabotage:[-14.2,3.4,7.4,25],outils:[-2.6,1.6,8.4,13],maison:[3.9,1.9,5.4,15],rien:[14.8,3.4,9,28]};
const c={x:0,y:1.6,z:0,d:112,a:.5,e:.6},v={...c};let HV=0,sx=0,sy=0,tx=0,ty=0,az=0,px=-7.5,pz=-.5,mx=0,my=0,W=1,H=1;
const taille=()=>{W=innerWidth;H=innerHeight;HV=0;cam.aspect=W/H;cam.updateProjectionMatrix()};addEventListener('resize',taille);taille();
const vise=()=>{const asp=W/H;if(ouvert&&VUES[ouvert.id]){const q=VUES[ouvert.id];const pt=etroit();v.x=q[0];v.y=q[1];v.z=q[2];v.d=q[3]*(pt?1.75*Math.max(1,.62/asp):1.5);v.a=q[4]??.34;v.e=q[5]??.36;tx=pt?0:Math.min(620,W*.46)/2;ty=pt?H*.28:0}
 else{v.x=0;v.y=1.2;v.z=.4;v.d=Math.max(108,156/asp);if(asp<.8){v.d=70/Math.max(asp,.42);v.x=px;v.z=pz;v.a=.42;v.e=.66}else{v.a=.5+az;v.e=.62}tx=asp<.8?0:-W*.045;ty=asp<.8?-H*.045:-H*.035}};
// étiquettes
const et=LIEUX.map(l=>{const b=document.createElement('button');b.type='button';b.className='et';peint(b,l.id);b.textContent=l.nom;b.onclick=()=>{retour=b;location.hash=l.id};$('#etiquettes').append(b);const z=zones[l.id];const bb=new T.Box3().setFromObject(z);const p=new T.Vector3(z.position.x,l.id==='rien'?6.2:Math.min(bb.max.y,9)+.9,z.position.z);return{b,p,l}});
// souris
const ray=new T.Raycaster(),pt=new T.Vector2();let tire=null,parcouru=0,survol=null;
const sous=e=>{pt.set(e.clientX/W*2-1,1-e.clientY/H*2);ray.setFromCamera(pt,cam);const i=ray.intersectObjects(G.children,true)[0];let o=i&&i.object;while(o&&!o.userData.lieu)o=o.parent;return o?o.userData.lieu:null};
const cv=$('#c');
cv.addEventListener('pointerdown',e=>{tire={x:e.clientX,y:e.clientY,a:az,px,pz};document.body.classList.add('promene');parcouru=0;cv.setPointerCapture(e.pointerId)});
cv.addEventListener('pointermove',e=>{mx=e.clientX/W-.5;my=e.clientY/H-.5;if(tire){const d=e.clientX-tire.x;parcouru=Math.max(parcouru,Math.abs(d)+Math.abs(e.clientY-tire.y));if(!ouvert&&W/H<.8){const k=v.d*2*Math.tan(Math.PI/18)/H,u=-d*k,w=-(e.clientY-tire.y)*k/Math.sin(.66);px=Math.max(-13,Math.min(13,tire.px+u*Math.cos(.42)+w*Math.sin(.42)));pz=Math.max(-7,Math.min(8,tire.pz-u*Math.sin(.42)+w*Math.cos(.42)))}else if(!ouvert)az=Math.max(-.62,Math.min(.5,tire.a-d/W*2))}else if(e.pointerType==='mouse'){survol=sous(e);cv.style.cursor=survol?'pointer':'grab'}});
cv.addEventListener('pointerup',e=>{if(tire&&parcouru<7){const l=sous(e);if(l)location.hash=l;else if(ouvert)location.hash=''}tire=null});
cv.addEventListener('pointercancel',()=>tire=null);
const V=new T.Vector3();let avant=0,premier=true;
const image3d=t=>{requestAnimationFrame(image3d);if(document.hidden||document.body.classList.contains('enliste'))return;const dt=Math.min(.3,(t-avant)/1000);avant=t;
 vise();const k=premier||calme?1:1-Math.exp(-dt*(tire&&!ouvert?16:4.2));premier=false;for(const n in c)c[n]+=(v[n]-c[n])*k;sx+=(tx-sx)*k;sy+=(ty-sy)*k;
 const a=c.a+(calme?0:mx*.05),e=c.e+(calme?0:my*.03);
 cam.position.set(c.x+Math.sin(a)*Math.cos(e)*c.d,c.y+Math.sin(e)*c.d,c.z+Math.cos(a)*Math.cos(e)*c.d);cam.lookAt(c.x,c.y,c.z);const hv=ouvert&&etroit()?Math.round(H*.44):H;if(hv!==HV){HV=hv;cv.style.height=hv+'px';R.setSize(W,hv,false)}cam.setViewOffset(W,H,sx,sy,W,hv);
 if(nuit!==cible){nuit+=Math.sign(cible-nuit)*dt/1.1;if(Math.abs(cible-nuit)<.02||(cible-nuit)*(cible?1:-1)<0)nuit=cible;eclaire()}
 if(!calme){for(const q of roule){const u=((t/1000*q.v+q.o)%52);q.g.position.x=q.s*(u-26);q.g.visible=Math.abs(q.g.position.x)<19.4;const bord=Math.min(1,(19.4-Math.abs(q.g.position.x))/1.2);q.g.scale.setScalar(Math.max(.01,bord))}
 for(const f of fum){const u=(t/6500+f.o)%1;f.m.position.set(-9.4+u*1.6,6.9+u*3.4,-13.3+Math.sin(u*5+f.o*9)*.25);f.m.scale.setScalar(.5+u*1.9);f.m.material.opacity=Math.min(1,u*6)*(1-u)*.85}
 for(const q of vol){const u=t/1000*.16+q.o,b=Math.sin(t/110+q.o*30)*.6;q.g.position.set(Math.cos(u)*(13+q.r*1.4)-2,14+q.r*.6+Math.sin(u*2)*.8,Math.sin(u)*(9+q.r)-3);q.g.rotation.y=-u;q.g.visible=nuit<.5;q.a.rotation.z=b;q.b.rotation.z=-b}
 grue.rotation.y=.35+Math.sin(t/9000)*.55;gens.forEach(p=>{if(p.l){const q=(t/1000*.55+p.o)%(Math.abs(p.l)*2),d=q>Math.abs(p.l)?Math.abs(p.l)*2-q:q,s=Math.sign(p.l)*d;p.k?p.g.position.z=p.z+s*.9:p.g.position.x=p.x+s;p.g.position.y=Math.abs(Math.sin(t/140+p.o))*.05}})}
 zonesSurvol(dt);if(nb++%3===0)R.shadowMap.needsUpdate=true;
 R.render(S,cam);window.appels=R.info.render.calls;if(!window.dessine){window.dessine=1;document.body.classList.add('dessine')}
 for(const o of et){V.copy(o.p).project(cam);o.b.style.transform=`translate(-50%,-100%) translate(${((V.x+1)/2*W).toFixed(1)}px,${((1-V.y)/2*H).toFixed(1)}px)`;o.b.classList.toggle('sur',survol===o.l.id)}
};
const ordre=Object.keys(zones);let ne=0;const zonesSurvol=dt=>{ne+=dt;for(const id in zones){const z=zones[id],y=(survol===id&&!ouvert)?.45:0;const q=calme||ouvert?1:Math.min(1,Math.max(.001,(ne-.15-ordre.indexOf(id)*.13)/.7));z.scale.y=q>=1?1:Math.max(.001,1+2.2*Math.pow(q-1,3)+1.2*Math.pow(q-1,2));z.position.y+=(y-z.position.y)*Math.min(1,dt*10)}};
requestAnimationFrame(image3d);document.body.classList.add('pret');
}
