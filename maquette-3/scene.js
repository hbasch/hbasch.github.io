import * as T from './three-0.170.0.module.min.js';
const $=s=>document.querySelector(s), esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const D=JSON.parse($('#donnees').textContent), LIEUX=D.lieux;
const calme=matchMedia('(prefers-reduced-motion:reduce)').matches;
const etroit=()=>innerWidth<760;

/* ---------- panneau ---------- */
const pan=$('#panneau');
let ouvert=null, retour=null;
const carte=p=>`<li class="proj"><button type="button" class="vig" ${p.yt?`data-yt="${p.yt}" aria-label="Lire la vidéo ${esc(p.t)}"`:'tabindex="-1" aria-hidden="true"'}><img src="${esc(p.img)}" alt="" loading="lazy" style="transform:scale(${p.z||1})">${p.yt?'<span>Lire</span>':''}</button><h3>${esc(p.t)}</h3><p class="m">${esc(p.a?p.a+' · '+p.m:p.m)}</p><p>${esc(p.d)}</p>${p.s?`<p class="s">${esc(p.s)}</p>`:''}<p class="l">${p.l.map(([t,u])=>`<a href="${esc(u)}">${esc(t)}</a>`).join('')}</p></li>`;
const montre=id=>{
 const l=LIEUX.find(x=>x.id===id);ouvert=l;
 pan.innerHTML=`<div class="tete"><button type="button" id="ferme">Retour au quartier</button></div><h2 tabindex="-1">${esc(l.titre)}</h2><p class="intro">${esc(l.intro)}</p>${l.id==='maison'?`<p class="l"><a href="mailto:hadrienbasch@gmail.com">hadrienbasch@gmail.com</a><a href="../cv/Hadrien-Basch-CV.pdf">CV</a><a href="https://www.linkedin.com/in/hadrien-basch-390b62192/">LinkedIn</a><a href="https://www.artstation.com/hbasch">ArtStation</a></p>`:`<ul>${l.p.map(i=>carte(D.projets[i])).join('')}</ul>`}`;
 pan.hidden=false;pan.scrollTop=0;document.body.classList.add('dedans');
 document.querySelectorAll('[data-lieu]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.lieu===id));
 $('#ferme').onclick=()=>{location.hash=''};
 pan.querySelectorAll('[data-yt]').forEach(b=>b.onclick=()=>{b.outerHTML=`<div class="vig"><iframe src="https://www.youtube-nocookie.com/embed/${b.dataset.yt}?autoplay=1" title="Vidéo" allow="autoplay; encrypted-media; fullscreen" allowfullscreen></iframe></div>`});
 $('#panneau h2').focus({preventScroll:true});
};
const ferme=()=>{ouvert=null;pan.hidden=true;pan.innerHTML='';document.body.classList.remove('dedans');document.querySelectorAll('[data-lieu]').forEach(b=>b.setAttribute('aria-pressed',false));if(retour&&retour.isConnected){retour.focus({preventScroll:true});retour=null}};
const route=()=>{const h=location.hash.slice(1);LIEUX.some(l=>l.id===h)?montre(h):ferme()};
addEventListener('hashchange',route);
addEventListener('keydown',e=>{if(e.key==='Escape'&&ouvert)location.hash=''});
$('#menu').innerHTML=LIEUX.map(l=>`<button type="button" data-lieu="${l.id}" aria-pressed="false">${esc(l.nom)}</button>`).join('');
$('#menu').onclick=e=>{const b=e.target.closest('button');if(b){retour=b;location.hash=b.dataset.lieu}};

/* ---------- 3D ---------- */
let R;
try{R=new T.WebGLRenderer({canvas:$('#c'),antialias:true})}catch(e){document.body.classList.add('sans3d')}
if(R)scene();
route();

function scene(){
const S=new T.Scene(), cam=new T.PerspectiveCamera(20,1,1,400);
R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;
R.setPixelRatio(Math.min(devicePixelRatio,1.75));
const JOUR={fond:0x86bddb,ciel:0xffffff,sol:0x8fa9bd,h:1.45,soleil:0xffeccb,s:1.95,vitre:0xb9c9d3,lum:0,sp:[-19,30,17]},
      NUIT={fond:0x10183a,ciel:0x6f86d8,sol:0x1b2140,h:.62,soleil:0x9db4ff,s:.55,vitre:0xffc56b,lum:1,sp:[20,28,10]};
const hemi=new T.HemisphereLight(0xffffff,0x9fb4c4,1.7);S.add(hemi);
const sun=new T.DirectionalLight(0xffffff,2.5);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);sun.shadow.radius=3;sun.shadow.bias=-.0006;sun.shadow.normalBias=.04;
Object.assign(sun.shadow.camera,{left:-27,right:27,top:24,bottom:-24,near:1,far:90});S.add(sun,sun.target);
const std=(c,o={})=>new T.MeshStandardMaterial({color:c,roughness:1,...o});
const M={blanc:std(0xf6f5f1),gris:std(0xe1e2e0),rue:std(0xc6cccf),carton:std(0xc9a57a),orange:std(0xff5b1c),bois:std(0xd9b88c),
 vitre:new T.MeshBasicMaterial({color:JOUR.vitre}),eteint:new T.MeshBasicMaterial({color:0xaebfca}),trait:new T.LineBasicMaterial({color:0x9aa5ab,transparent:true,opacity:.55})};
const G=new T.Group();S.add(G);
let cur=G;const zones={};
const lieu=(id,x,z,f)=>{const g=new T.Group();g.position.set(x,0,z);g.userData.lieu=id;G.add(g);cur=g;f(g);cur=G;if(id)zones[id]=g};
const ajoute=(geo,mat,x,y,z,arete)=>{const m=new T.Mesh(geo,mat);m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;if(arete)m.add(new T.LineSegments(new T.EdgesGeometry(geo,25),M.trait));cur.add(m);return m};
const boite=(w,h,d,x,y,z,mat=M.blanc,a=true)=>ajoute(new T.BoxGeometry(w,h,d),mat,x,y+h/2,z,a);
const prisme=(pts,prof,x,y,z,mat=M.blanc)=>{const s=new T.Shape(pts.map(p=>new T.Vector2(...p)));const g=new T.ExtrudeGeometry(s,{depth:prof,bevelEnabled:false});return ajoute(g,mat,x,y,z,true)};
// fenêtres
let gr=7;const hasard=()=>(gr=(gr*16807)%2147483647)/2147483647;
const pv=new T.PlaneGeometry(1,1);
const fen=(x,y,z,w=.5,h=.8,ry=0,on)=>{const m=new T.Mesh(pv,(on??hasard()>.38)?M.vitre:M.eteint);m.scale.set(w,h,1);m.position.set(x,y,z);m.rotation.y=ry;cur.add(m);
 const c=new T.Mesh(new T.BoxGeometry(w+.16,.07,.14),M.blanc);c.position.set(x+(ry?.03:0),y-h/2-.03,z+(ry?0:.03));c.rotation.y=ry;c.castShadow=true;cur.add(c)};
const rang=(n,x0,x1,y,z,w,h)=>{for(let i=0;i<n;i++)fen(x0+(x1-x0)*(n>1?i/(n-1):.5),y,z,w,h)};
const cote=(n,z0,z1,y,x,w,h)=>{for(let i=0;i<n;i++)fen(x,y,z0+(z1-z0)*(n>1?i/(n-1):.5),w,h,Math.PI/2)};
// enseignes et images
const enseigne=(txt,w,h,x,y,z,ry=0,fond='#ff5b1c',enc='#fff')=>{const k=128,c=document.createElement('canvas');c.width=w*k;c.height=h*k;const g=c.getContext('2d');g.fillStyle=fond;g.fillRect(0,0,c.width,c.height);g.fillStyle=enc;g.textAlign='center';g.textBaseline='middle';let s=c.height*.74;g.font=`800 ${s}px "Red Hat Display",Arial`;const l=g.measureText(txt).width;if(l>c.width*.88){s*=c.width*.88/l;g.font=`800 ${s}px "Red Hat Display",Arial`}g.fillText(txt,c.width/2,c.height*.54);
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:t}));m.position.set(x,y,z);m.rotation.y=ry;cur.add(m);return m};
const tl=new T.TextureLoader();tl.setCrossOrigin('anonymous');
const cadre=(tex,r,z=1)=>{const i=tex.image.width/tex.image.height;let a=1,b=1;if(i>r)a=r/i;else b=i/r;a/=z;b/=z;tex.repeat.set(a,b);tex.offset.set((1-a)/2,(1-b)/2)};
const charge=(p,r)=>new Promise(ok=>tl.load(p.img+(p.img.startsWith('http')?(p.img.includes('?')?'&':'?')+'c=1':''),t=>{t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;cadre(t,r,p.z||1);ok(t)},undefined,()=>ok(null)));
const image=(p,w,h,x,y,z,ry=0)=>{const mat=new T.MeshBasicMaterial({color:0xd4dade});const m=new T.Mesh(new T.PlaneGeometry(w,h),mat);m.position.set(x,y,z);m.rotation.y=ry;cur.add(m);if(p)charge(p,w/h).then(t=>{if(t){mat.map=t;mat.color.set(0xffffff);mat.needsUpdate=true}});return m};
const P=id=>LIEUX.find(l=>l.id===id).p.map(i=>D.projets[i]);
const arbre=(x,z,s=1)=>{const t=boite(.12*s,.9*s,.12*s,x,0,z,M.bois,false);const f=ajoute(new T.IcosahedronGeometry(.8*s,1),M.blanc,x,1.45*s,z);f.scale.y=1.15;f.rotation.y=x};
const passant=(x,z)=>{const g=new T.Group();const c=new T.Mesh(new T.CapsuleGeometry(.13,.42,3,8),M.gris),t=new T.Mesh(new T.SphereGeometry(.12,10,8),M.gris);c.position.y=.36;t.position.y=.83;c.castShadow=t.castShadow=true;g.add(c,t);g.position.set(x,0,z);G.add(g);return g};
const lampes=[];
const reverbere=(x,z)=>{boite(.07,1.9,.07,x,0,z,M.gris,false);const b=new T.Mesh(new T.SphereGeometry(.16,12,10),M.vitre);b.position.set(x,1.98,z);cur.add(b);lampes.push([x,z])};

/* socle : plaque de carton, trottoirs, rues */
boite(41,.7,29,0,-1,0,M.carton);boite(41,.3,29,0,-.3,0,M.rue,false).castShadow=false;
const trot=(w,d,x,z)=>{const m=boite(w,.14,d,x,0,z,M.blanc)};
trot(12.4,10.6,-13.6,-8.6);trot(12.8,10.6,.7,-8.6);trot(11.6,10.6,14.2,-8.6);
trot(10.8,13,-14.4,6.6);trot(15.4,13,.5,6.6);trot(10.3,13,14.8,6.6);
for(let i=0;i<5;i++){const m=boite(.42,.02,1.6,-8.2+0,.01,0,M.blanc,false);m.position.set(-5.9+i*.8,.02,-1.65)}

/* atelier Unreal : toits en dents de scie */
lieu('unreal',-13.6,-8.8,()=>{
 boite(10.6,3.5,7.4,0,.14,0);
 for(let i=0;i<4;i++){prisme([[0,0],[2.65,0],[0,1.7]],7.4,-5.3+i*2.65,3.64,-3.7);
  const v=new T.Mesh(pv,M.vitre);v.scale.set(6.6,1.2,1);v.position.set(-5.32+i*2.65,4.42,0);v.rotation.y=-Math.PI/2;cur.add(v)}
 ajoute(new T.CylinderGeometry(.38,.5,6.2,16),M.blanc,4.2,3.2,-4.4,false);
 const p=P('unreal');[1,8,5].forEach((k,i)=>image(p[k],3,1.75,-3.4+i*3.4,1.95,3.72));
 enseigne('UNREAL ENGINE',5.4,.62,0,3.22,3.73);cote(4,-2.5,2.5,2,5.31,.9,1.5)});
/* cinéma */
let ecran;
lieu('films',.7,-9,()=>{
 boite(9.6,6.4,7,0,.14,-.2);boite(10.2,.35,7.6,0,6.54,-.2);
 boite(8.2,4.1,.3,0,2.2,3.35,M.gris);ecran=image(null,7.6,3.55,0,4.27,3.52);
 boite(9,.28,2,0,1.86,4.1,M.orange);enseigne('FILMS',3.4,.95,0,7.4,2.6);boite(3.6,1.1,.16,0,6.86,2.5,M.blanc);
 for(let i=0;i<4;i++)fen(-2.7+i*1.8,1,3.31,1.15,1.4,0,true);
 cote(3,-2.4,2,4.4,4.81,.8,1.2);cote(3,-2.4,2,2,4.81,.8,1.2)});
/* salle de jeux : vitrines en grille */
lieu('jeux',14.2,-8.8,()=>{
 boite(8.8,5.6,6.6,0,.14,0);
 ajoute(new T.CylinderGeometry(3.3,3.3,8.8,40,1,false,0,Math.PI),M.blanc,0,5.74,0,true).rotation.set(0,0,Math.PI/2);
 const p=P('jeux');for(let i=0;i<6;i++)image(p[i],2.35,2.05,-2.75+(i%3)*2.75,4.3-Math.floor(i/3)*2.5,3.32);
 enseigne('JEUX',3,.85,0,6.55,3.42);boite(3.2,1,.12,0,6.05,3.33,M.blanc);
 cote(3,-2,2,3.8,4.41,.8,1.3);cote(3,-2,2,1.6,4.41,.8,1.3)});
/* immeuble de Sabotage : café au rez-de-chaussée */
lieu('sabotage',-14.6,5.4,()=>{
 boite(7.6,5,6,0,.14,0);boite(7.9,.18,6.3,0,5.14,0);
 prisme([[-3.8,0],[3.8,0],[3,1.7],[-3,1.7]],5.8,0,5.32,-2.9);
 for(let e=0;e<2;e++){rang(5,-3,3,2.95+e*1.35,3.01,.55,.95);cote(4,-2.2,2.2,2.95+e*1.35,3.81,.55,.95)}
 for(const x of[-2,0,2]){boite(.9,1.1,.5,x,5.5,2.7);fen(x,6.05,2.96,.5,.7)}
 for(const x of[-2.4,2])boite(.6,1.1,1.2,x,7,-.6);
 enseigne('SABOTAGE',5,.62,-.6,2.05,3.03);
 prisme([[0,0],[1.3,-.55],[1.3,-.43],[0,.12]],7,-3.5,1.72,3,M.orange).rotation.y=0;
 cur.children.at(-1).rotation.y=-Math.PI/2;cur.children.at(-1).position.set(3.5,1.72,3);
 for(let i=0;i<4;i++)fen(-2.6+i*1.75,.85,3.02,1.35,1.15,0,true);
 const p=P('sabotage')[0];image(p,3.3,2.3,3.83,1.5,-.6,Math.PI/2);
 for(let i=0;i<3;i++){ajoute(new T.CylinderGeometry(.34,.34,.06,16),M.orange,-2.2+i*2,.78,5,false);boite(.06,.64,.06,-2.2+i*2,.14,5,M.gris,false)}});
/* place : kiosque des outils, arbres */
lieu('outils',-2.6,8.2,()=>{
 ajoute(new T.CylinderGeometry(1.25,1.25,2.3,6),M.blanc,0,1.29,0,true);
 ajoute(new T.CylinderGeometry(.15,1.85,1,6),M.orange,0,2.94,0,true);
 const p=P('outils');for(const[k,a]of[[0,0],[1,Math.PI/3]]){const g=image(p[k],1.05,1.35,Math.sin(a)*1.1,1.3,Math.cos(a)*1.1,a)}
 enseigne('OUTILS',1.7,.46,0,2.3,1.95);});
lieu('maison',3.9,4.6,()=>{
 boite(3.4,2.5,3.2,0,.14,0);prisme([[-1.95,0],[1.95,0],[0,1.6]],3.5,0,2.64,-1.75);
 boite(.45,1.1,.45,.9,3.4,-.6);boite(.7,1.35,.08,-.8,.14,1.62,M.orange);fen(.6,1.3,1.62,.95,.95,0,true);cote(2,-.8,.8,1.35,1.71,.7,.9);
 enseigne('H. B.',1,.42,-.8,1.85,1.63,0,'#ffffff','#111')});
arbreGroupe();
function arbreGroupe(){for(const[x,z,s]of[[-5.6,2.6,1.15],[-3.4,3.4,.95],[-.6,2.2,1.05],[1,9.6,1.1],[6.4,11,.95],[6.6,7.4,1.15],[-5.7,10.8,1.1],[-8,-12.6,1],[7.4,-12.4,1.1],[-18.8,11.6,1.05],[-10.4,11.4,.9]])arbre(x,z,s);
 for(const[x,z]of[[-5.9,5.8],[.4,6],[6.9,3],[2.6,11.8],[-8.2,-4.1],[7.1,-4.1],[-10,1.2],[-18.9,-4],[19,-4]])reverbere(x,z);
 for(const x of[-4.6,1.8]){boite(1.6,.1,.5,x,.5,10.9,M.bois,false);boite(.1,.4,.4,x-.6,.12,10.9,M.gris,false);boite(.1,.4,.4,x+.6,.12,10.9,M.gris,false)}}
/* chantier : palissade « Rien de grave » et grue */
let grue;
lieu('rien',14.8,6.4,()=>{
 boite(8.4,2.75,.14,0,.14,4.6);const q=image(P('rien')[0],8.1,2.45,0,1.5,4.69);
 boite(.14,2.1,8.6,4.2,.14,.3);boite(.14,2.1,8.6,-4.2,.14,.3);
 boite(6.4,.25,5.4,0,.14,-.4,M.gris);for(const x of[-2.7,0,2.7])for(const z of[-2.6,1.6])boite(.35,2.4,.35,x,.35,z,M.gris,false);
 boite(6.4,.28,5.4,0,2.75,-.4);for(const x of[-2.7,0,2.7])boite(.35,2,.35,x,3,-2.6,M.gris,false);boite(3.4,.28,2.2,-1.5,5,-2);
 for(let i=0;i<4;i++)boite(1.8,.16,.4,1.6,3.03+i*.17,.6,M.bois,false);
 enseigne('RIEN DE GRAVE',4,.55,0,3.2,4.7);boite(4.1,.62,.1,0,2.89,4.62,M.blanc);
 boite(.5,10.5,.5,3,.14,-3.4,M.orange);grue=new T.Group();grue.position.set(3,10.8,-3.4);cur.add(grue);const g=cur;cur=grue;
 boite(9.4,.34,.34,-3.1,0,0,M.orange);boite(.7,.8,.7,0,-.5,0,M.blanc);boite(1,.8,.8,1.5,-.55,0,M.gris);boite(.04,4,.04,-6.2,-4,0,M.gris,false);boite(1.5,.16,.5,-6.2,-4.15,0,M.bois,false);cur=g});
/* fusion : tout ce qui est fixe et du même matériau devient un seul objet, bien plus léger pour la carte graphique */
const partages=new Set(Object.values(M));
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
const gens=[[-7.6,-4.6,18,0],[8,-4.4,-16,0],[-7.4,12.2,14,0],[-3.4,6.2,0,0],[-1.2,7.6,0,0],[2,7.4,0,0],[-12.8,10.6,0,0],[-16.4,10.9,0,0],[.7,-3.7,0,0],[1.4,-3.9,0,0],[12.6,12.2,0,0],[17,12.1,0,0],[-.4,-1.6,12,1]].map(([x,z,l,k])=>({g:passant(x,z),x,z,l,k,o:hasard()*9}));
/* lumière de nuit */
const pl=[[.7,3.2,-3.2,30],[-14.6,1.7,11,11],[14.2,3,-3,26],[-13.6,2.4,-3,22],[-2.6,2,10.6,9],[14.8,2,13.2,10],[3.9,1.8,7.4,10]].map(([x,y,z,i])=>{const l=new T.PointLight(0xffb45e,0,11,1.7);l.position.set(x,y,z);l.userData.i=i;S.add(l);return l});
/* le film du cinéma change tout seul */
{const p=P('films');let k=0;const tex=[];const suite=async()=>{const i=k++%p.length;if(!(i in tex))tex[i]=await charge(p[i],7.6/3.55);if(tex[i]){ecran.material.map=tex[i];ecran.material.color.set(0xffffff);ecran.material.needsUpdate=true}setTimeout(suite,tex[i]?3500:50)};let n=0;const essai=suite;essai()}

/* jour / nuit */
let nuit=0,cible=0;const A=new T.Color(),B=new T.Color(),mel=(a,b,t)=>A.set(a).lerp(B.set(b),t);
const eclaire=()=>{const t=nuit,L=(k)=>JOUR[k]+(NUIT[k]-JOUR[k])*t;S.background=(S.background||new T.Color()).copy(mel(JOUR.fond,NUIT.fond,t));hemi.color.copy(mel(JOUR.ciel,NUIT.ciel,t));hemi.groundColor.copy(mel(JOUR.sol,NUIT.sol,t));hemi.intensity=L('h');sun.color.copy(mel(JOUR.soleil,NUIT.soleil,t));sun.intensity=L('s');sun.position.set(...JOUR.sp.map((v,i)=>v+(NUIT.sp[i]-v)*t));
 M.vitre.color.copy(mel(JOUR.vitre,NUIT.vitre,t));M.eteint.color.copy(mel(0xaebfca,0x26305c,t));M.trait.color.copy(mel(0x9aa5ab,0x3b4675,t));pl.forEach(l=>l.intensity=l.userData.i*t)};
const bj=$('#heure');const dit=()=>{bj.textContent=cible?'Passer au jour':'Allumer la nuit';document.body.classList.toggle('nuit',!!cible)};
const h=new Date().getHours();cible=nuit=(h>=18||h<7)?1:0;eclaire();dit();
bj.hidden=false;bj.onclick=()=>{cible=1-cible;if(calme){nuit=cible;eclaire()}dit()};

/* caméra */
const VUES={films:[.7,4,-5.5,26],jeux:[14.2,3.6,-5.5,26,-.42,.36],unreal:[-13.6,3,-5,28,.82,.5],sabotage:[-14.2,3.4,7.4,25],outils:[-2.6,1.6,8.4,13],maison:[3.9,1.9,5.4,15],rien:[14.8,3.4,9,28]};
const c={x:0,y:1.6,z:0,d:112,a:.5,e:.6},v={...c};let sx=0,sy=0,tx=0,ty=0,az=0,mx=0,my=0,W=1,H=1;
const taille=()=>{W=innerWidth;H=innerHeight;R.setSize(W,H,false);cam.aspect=W/H;cam.updateProjectionMatrix()};addEventListener('resize',taille);taille();
const vise=()=>{const asp=W/H;if(ouvert&&VUES[ouvert.id]){const q=VUES[ouvert.id];const pt=etroit();v.x=q[0];v.y=q[1];v.z=q[2];v.d=q[3]*(pt?1.75*Math.max(1,.62/asp):1.5);v.a=q[4]??.34;v.e=q[5]??.36;tx=pt?0:Math.min(620,W*.46)/2;ty=pt?H*.28:0}
 else{v.x=0;v.y=1.2;v.z=.4;v.d=Math.max(108,156/asp);if(asp<.8)v.d=138/Math.max(asp,.4);v.a=(asp<.8?.42:.5)+az;v.e=.62;tx=asp<.8?0:-W*.045;ty=asp<.8?-H*.01:-H*.035}};
// étiquettes
const et=LIEUX.map(l=>{const b=document.createElement('button');b.type='button';b.className='et';b.textContent=l.nom;b.onclick=()=>{retour=b;location.hash=l.id};$('#etiquettes').append(b);const z=zones[l.id];const bb=new T.Box3().setFromObject(z);const p=new T.Vector3(z.position.x,l.id==='rien'?6.2:Math.min(bb.max.y,9)+.9,z.position.z);return{b,p,l}});
// souris
const ray=new T.Raycaster(),pt=new T.Vector2();let tire=null,parcouru=0,survol=null;
const sous=e=>{pt.set(e.clientX/W*2-1,1-e.clientY/H*2);ray.setFromCamera(pt,cam);const i=ray.intersectObjects(G.children,true)[0];let o=i&&i.object;while(o&&!o.userData.lieu)o=o.parent;return o?o.userData.lieu:null};
const cv=$('#c');
cv.addEventListener('pointerdown',e=>{tire={x:e.clientX,a:az};parcouru=0;cv.setPointerCapture(e.pointerId)});
cv.addEventListener('pointermove',e=>{mx=e.clientX/W-.5;my=e.clientY/H-.5;if(tire){const d=e.clientX-tire.x;parcouru=Math.max(parcouru,Math.abs(d));if(!ouvert)az=Math.max(-.62,Math.min(.5,tire.a-d/W*2))}else if(e.pointerType==='mouse'){survol=sous(e);cv.style.cursor=survol?'pointer':'grab'}});
cv.addEventListener('pointerup',e=>{if(tire&&parcouru<7){const l=sous(e);if(l)location.hash=l;else if(ouvert)location.hash=''}tire=null});
cv.addEventListener('pointercancel',()=>tire=null);
const V=new T.Vector3();let avant=0,premier=true;
const image3d=t=>{requestAnimationFrame(image3d);if(document.hidden)return;const dt=Math.min(.3,(t-avant)/1000);avant=t;
 vise();const k=premier||calme?1:1-Math.exp(-dt*4.2);premier=false;for(const n in c)c[n]+=(v[n]-c[n])*k;sx+=(tx-sx)*k;sy+=(ty-sy)*k;
 const a=c.a+(calme?0:mx*.05),e=c.e+(calme?0:my*.03);
 cam.position.set(c.x+Math.sin(a)*Math.cos(e)*c.d,c.y+Math.sin(e)*c.d,c.z+Math.cos(a)*Math.cos(e)*c.d);cam.lookAt(c.x,c.y,c.z);cam.setViewOffset(W,H,sx,sy,W,H);
 if(nuit!==cible){nuit+=Math.sign(cible-nuit)*dt/1.1;if(Math.abs(cible-nuit)<.02||(cible-nuit)*(cible?1:-1)<0)nuit=cible;eclaire()}
 if(!calme){grue.rotation.y=.35+Math.sin(t/9000)*.55;gens.forEach(p=>{if(p.l){const q=(t/1000*.55+p.o)%(Math.abs(p.l)*2),d=q>Math.abs(p.l)?Math.abs(p.l)*2-q:q,s=Math.sign(p.l)*d;p.k?p.g.position.z=p.z+s*.9:p.g.position.x=p.x+s;p.g.position.y=Math.abs(Math.sin(t/140+p.o))*.05}})}
 zonesSurvol(dt);if(nb++%3===0)R.shadowMap.needsUpdate=true;
 R.render(S,cam);window.appels=R.info.render.calls;
 for(const o of et){V.copy(o.p).project(cam);o.b.style.transform=`translate(-50%,-100%) translate(${((V.x+1)/2*W).toFixed(1)}px,${((1-V.y)/2*H).toFixed(1)}px)`;o.b.classList.toggle('sur',survol===o.l.id)}
};
const zonesSurvol=dt=>{for(const id in zones){const z=zones[id],y=(survol===id&&!ouvert)?.45:0;z.position.y+=(y-z.position.y)*Math.min(1,dt*10)}};
requestAnimationFrame(image3d);document.body.classList.add('pret');
}
