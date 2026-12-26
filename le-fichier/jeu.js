// Le Fichier : photographier, mesurer, écrire. Une suite de courtes scènes, un geste par document.
import {Verre} from './verre.js';
import {son,eveille,coupe} from './son.js';
import {CARTES} from './cartes.js';
import {QUI,TRENTE,FUITE} from './qui.js';

// ---------------------------------------------------------------- outils
const $=(s,e=document)=>e.querySelector(s);
const h=(t,c='',x='')=>{const e=document.createElement(t);if(c)e.className=c;if(x)e.innerHTML=x;return e;};
const P=$('#plateau'),TX=$('#texte'),CO=$('#consigne'),LAMPE=$('#lampe');
const borne=(x,a,b)=>Math.max(a,Math.min(b,x)),mix=(a,b,t)=>a+(b-a)*t,hasard=(a,b)=>a+Math.random()*(b-a),lisse=t=>{t=borne(t,0,1);return t*t*(3-2*t);};
const cm=x=>x.toFixed(1).replace('.',',');
const insec=t=>t.replace(/'/g,'’').replace(/ ([:;?!»%])/g,'\u00a0$1').replace(/« /g,'«\u00a0').replace(/(\d) (?=(ans|cm|m|fiches|femmes)\b)/g,'$1\u00a0');
const Q=new URLSearchParams(location.search),VITE=+(Q.get('vite')||1);

// Chaque scène porte un jeton : quand on change de scène, tout ce que l'ancienne attendait s'arrête là.
let jeton=0,arret=new AbortController(),numero=0;
const garde=p=>{const j=jeton;return new Promise((ok,ko)=>p.then(v=>{if(j===jeton)ok(v);},e=>{if(j===jeton)ko(e);}));};
const attend=ms=>garde(new Promise(r=>setTimeout(r,ms/VITE)));
const ecoute=(e,t,f,o={})=>e.addEventListener(t,f,{signal:arret.signal,...o});
function boucle(f){const j=jeton;let t0=0,fini=false;const p=t=>{if(fini||j!==jeton)return;const dt=t0?Math.min(.05,(t-t0)/1000):.016;t0=t;f(dt,t/1000);requestAnimationFrame(p);};requestAnimationFrame(p);return()=>{fini=true;};}
function vide(){arret.abort();arret=new AbortController();P.replaceChildren();consigne();LAMPE.classList.remove('on');document.body.classList.remove('mural');$('.voir')?.remove();}
function consigne(t=''){CO.classList.toggle('vu',!!t);if(!t)return;CO.textContent=insec(t);}

const IMG={};
const url=n=>'img/'+n+(n.includes('.')?'':'.webp'),SRC={};
const lit=src=>new Promise((ok,ko)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=()=>ko(new Error('image '+src));i.src=src;});
// passer par fetch garantit que WebGL a le droit de lire l'image
function image(n){return IMG[n]||(IMG[n]=fetch(url(n)).then(r=>{if(!r.ok)throw 0;return r.blob();}).then(b=>{const u=URL.createObjectURL(b);return lit(u).then(i=>{SRC[n]=u;return i;});}).catch(()=>lit(url(n))).catch(e=>{delete IMG[n];throw e;}));}
const images=(...n)=>garde(Promise.all(n.map(image)));
const pic=(n,c='')=>{const i=new Image();i.alt='';i.draggable=false;if(c)i.className=c;i.src=SRC[n]||url(n);return i;};

// Le texte. « nom » : l'écriture prise sur la vraie fiche, en négatif ; à défaut, un titre composé. Rend le numéro du choix.
const LIBRES=new Set(['bertillon','mathieu','ricken','ricken2','jeanne']);
function dis({nom,date,titre,texte='',boutons=[],pris=-1}){
  const j=jeton,N=$('.nom',TX),d=$('.date',TX),t=$('h1',TX),neuf=titre!==undefined&&insec(titre)!==t.textContent||nom!==undefined&&nom!==(N.dataset.n||''),x=$('.dit',TX),c=$('.choix',TX);
  return garde(new Promise(r=>{
    const pose=()=>{if(j!==jeton)return;if(date!==undefined)d.textContent=date;
      if(titre!==undefined){t.textContent=insec(titre);if(nom===undefined)nom='';}
      if(nom!==undefined&&nom!==(N.dataset.n||'')){N.dataset.n=nom;N.className='nom'+(LIBRES.has(nom)?' libre':'');N.replaceChildren();if(nom){N.append(pic('nom_'+nom));void N.offsetWidth;N.classList.add('ecrit');if(TX.dataset.vu>1)son.plume(.9);}}
      t.classList.toggle('cache',!!(N.dataset.n));x.innerHTML=texte;
      c.classList.remove('fait');c.replaceChildren(...boutons.map((b,i)=>{const e=h('button','bt'+(i===pris?' pris':''));e.type='button';const m=h('span');m.textContent=insec(b);e.append(m);if(i===pris)e.setAttribute('aria-pressed','true');e.onclick=()=>{eveille();son.tic(1);c.classList.add('fait');r(i);};return e;}));
      TX.classList.remove('part');for(const e of [x,c])e.animate([{opacity:0},{opacity:1}],{duration:320});if(!boutons.length)r(-1);};
    if(neuf&&TX.dataset.vu){TX.dataset.vu=2;TX.classList.add('part');setTimeout(pose,240/VITE);}else{TX.dataset.vu=TX.dataset.vu||1;pose();}
  }));
}
const p=(...l)=>l.map(x=>`<p>${insec(x)}</p>`).join('');

// ---------------------------------------------------------------- la personne assise
class Modele{
  constructor({calme=[3.4,4.6],bouge=[1,1.8],force=1,depart=1.1,fige=false}={}){Object.assign(this,{calme,bouge,force,fige});this.x=[0,0,0,1];this.v=[0,0,0,0];this.c=[0,0,0,1];this.etat=fige?'calme':'bouge';this.reste=depart;this.t=Math.random()*9;this.prochain=0;this.tr=[0,0,0,1];}
  avance(dt){this.t+=dt;this.reste-=dt;const f=this.force;
    if(!this.fige&&this.reste<=0){const b=this.etat!=='bouge';this.etat=b?'bouge':'calme';this.reste=hasard(...(b?this.bouge:this.calme));this.prochain=0;if(b)son.chaise();else this.c=[hasard(-.012,.012)*f,hasard(-.003,.008)*f,hasard(-.014,.014)*f,1];}
    if(this.etat==='bouge'){this.prochain-=dt;if(this.prochain<=0){this.prochain=hasard(.24,.5);this.c=[hasard(-.055,.055)*f,hasard(-.012,.020)*f,hasard(-.065,.065)*f,1+hasard(-.012,.02)*f];}}
    const k=this.etat==='bouge'?75:62,am=this.etat==='bouge'?11:14;for(let i=0;i<4;i++){this.v[i]+=((this.c[i]-this.x[i])*k-this.v[i]*am)*dt;this.x[i]+=this.v[i]*dt;}
    const t=this.t;this.tr=[this.x[0]+.0006*Math.sin(t*1.3),this.x[1]+.0010*Math.sin(t*1.7),this.x[2]+.0009*Math.sin(t*1.1),this.x[3]];return this.tr;}
}
const flouDe=l=>{const n=l.length,m=[0,1,2].map(i=>l.reduce((a,q)=>a+q[i],0)/n);return Math.sqrt(l.reduce((a,q)=>a+(q[0]-m[0])**2+(q[1]-m[1])**2+((q[2]-m[2])*.6)**2,0)/n);};

// ---------------------------------------------------------------- la chambre
let V;
function chambre(avecPoire=true){
  const c=h('div','chambre'),f=h('div','fenetre');f.append(V.c);const v=pic('voile','voile');c.append(v,f);
  let q=null;if(avecPoire){q=poire();c.append(q);}
  P.append(c);return{el:c,fen:f,poire:q,voile:v};
}
function poire(){const q=h('button','poire');q.type='button';q.setAttribute('aria-label',"Poire de l'obturateur, maintenir appuyé");q.append(pic('poire0','p0'),pic('poire1','p1'));return q;}
// on compte les secondes à voix haute, comme un photographe
function secondes(){const e=h('div','secondes');P.append(e);let n=0;return{dit(t){const k=Math.min(2,Math.floor(t));if(k!==n){n=k;e.textContent=['','un','deux'][k];son.tic(k>1?1:0);e.animate([{opacity:0},{opacity:1}],{duration:160});}return n;},fin(){e.remove();}};}
// appuyer et lâcher, au doigt, à la souris ou avec la barre d'espace
function pression(q,bas,haut){let on=false;const B=e=>{if(on)return;on=true;eveille();q.classList.add('on');q.classList.remove('invite');son.ouvre();bas(e);},H=()=>{if(!on)return;on=false;q.classList.remove('on');haut();};
  const ac=new AbortController(),o={signal:ac.signal};arret.signal.addEventListener('abort',()=>ac.abort(),{once:true});
  P.addEventListener('pointerdown',e=>{if(e.button)return;e.preventDefault();B(e);},o);addEventListener('pointerup',H,o);addEventListener('pointercancel',H,o);addEventListener('blur',H,o);
  addEventListener('keydown',e=>{if((e.code==='Space'||e.code==='Enter')&&!e.repeat&&!e.target.closest?.('.choix,#haut,dialog')){e.preventDefault();B(e);}},o);addEventListener('keyup',e=>{if(e.code==='Space'||e.code==='Enter')H();},o);
  return()=>{ac.abort();H();};}

// Une pose : on attend le calme, on tient deux secondes, on lâche.
async function pose({img,cr=[0,0,1,1],mod={},aide='',entree=true}){
  if(Q.has('agite'))mod={calme:[.1,.2],bouge:[6,8],force:1.1,depart:.3};
  const [I]=await images(img),C=chambre(),m=new Modele(mod);C.poire.classList.add('invite');consigne(aide);
  let ouvert=false,t=0,t0=0,l=[],lum=entree?0:1,sec=null,fin,oublis=0;const fini=new Promise(r=>fin=r);
  const stop=boucle(dt=>{const tr=m.avance(dt);lum=Math.min(1,lum+dt*1.6);
    if(ouvert){t=(performance.now()-t0)/1000;l.push(tr);const n0=t<2;sec.dit(t);if(!n0&&!sec.lache){sec.lache=1;consigne('Lâche');}}C.voile.style.opacity=ouvert?.25:lisse(lum);
    V.vue(I,cr,tr,{flou:ouvert?.0025:.0048,lum:lisse(lum)*(ouvert?1.12:1)});});
  const libre=pression(C.poire,()=>{ouvert=true;t=0;t0=performance.now();sec=secondes();l=[];consigne('Ne lâche pas');},()=>{ouvert=false;t=(performance.now()-t0)/1000;son.ferme();sec?.fin();if(t<.4||!l.length){oublis++;consigne('Maintiens la poire appuyée, deux secondes');C.poire.classList.add('invite');return;}fin();});
  await garde(fini);libre();consigne();stop();
  const flou=flouDe(l);V.pose(I,cr,l,borne(t/2,.12,2.6));
  C.poire.style.transition='opacity .4s';C.poire.style.opacity=0;C.voile.style.opacity=.12;V.vue(I,cr,m.tr,{lum:.03});
  return{t,flou,C,etat:flou>.012?'flou':t<1.15?'court':t>3.3?'long':'net',rect:()=>C.fen.getBoundingClientRect()};
}
const MOTS={flou:'Floue : ça a bougé pendant la pose.',court:'Pose trop courte : elle sera sombre.',long:'Pose trop longue : elle sera brûlée.',net:'Nette.'};
const APRES={flou:'Ça a bougé : elle est floue.',court:'Pose trop courte : elle est sombre.',long:'Pose trop longue : elle est brûlée.',net:'Elle est nette.'};

// ---------------------------------------------------------------- le bain
async function bain(texte){
  await images('cuvette');const cu=h('div','cuve');cu.append(pic('cuvette'),V.c);P.replaceChildren(cu);LAMPE.classList.add('on');son.lampe();consigne('Glisse pour balancer la cuvette');
  let inc=[0,0],v=[0,0],cible=[0,0],dev=0,agit=0,pris=null,sens=0,pret=false,fin,sortie=0;const fini=new Promise(r=>fin=r);
  ecoute(P,'pointerdown',e=>{e.preventDefault();eveille();pris=[e.clientX,e.clientY];cu.style.cursor='grabbing';});
  ecoute(window,'pointermove',e=>{if(!pris)return;const s=Math.max(140,cu.clientWidth*.42);cible=[borne((e.clientX-pris[0])/s,-1,1),borne((e.clientY-pris[1])/s,-1,1)];});
  const lache=()=>{pris=null;cible=[0,0];cu.style.cursor='';};ecoute(window,'pointerup',lache);ecoute(window,'pointercancel',lache);
  ecoute(window,'keydown',e=>{const d={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];if(d){e.preventDefault();cible=d;}});ecoute(window,'keyup',e=>{if(e.key.startsWith('Arrow'))cible=[0,0];});
  const stop=boucle((dt,T)=>{for(let i=0;i<2;i++){v[i]+=((cible[i]-inc[i])*46-v[i]*4.2)*dt;inc[i]+=v[i]*dt;}
    const vit=Math.hypot(v[0],v[1]);agit=mix(agit,Math.min(1,vit*.42),dt*4);if(!sortie)dev+=dt*(.03+.40*agit);
    const s=Math.sign(v[0]+v[1]*.6);if(s!==sens&&vit>.8){sens=s;son.eau(Math.min(1,vit*.3));}
    cu.style.transform=`translate(-50%,-50%) translate(${inc[0]*4}%,${inc[1]*3}%) perspective(1100px) rotateY(${inc[0]*8}deg) rotateX(${-inc[1]*8}deg)`;
    V.bain(dev,T,inc,0);if(dev>.2&&dev<.3)consigne();
    if(dev>.72&&!pret){pret=true;dis({...texte,boutons:['Sortir la plaque']}).then(()=>fin());}});
  dis(texte);await garde(fini);sortie=1;stop();son.goutte();consigne();const rect=V.c.getBoundingClientRect();
  const ex=borne((dev-1.12)*.22,-.10,.13);LAMPE.classList.remove('on');son.lampe();
  return{dev,ex,etat:dev<.85?'pale':dev>1.75?'voile':'bon',rect:{left:rect.left+rect.width*.0826,top:rect.top+rect.height*.0762,width:rect.width*.8348,height:rect.height*.8476}};
}

// ---------------------------------------------------------------- les fiches
const pose100=(e,[x,y,w,H])=>Object.assign(e.style,{left:x*100+'%',top:y*100+'%',width:w*100+'%',height:H*100+'%'});
function fiche(id,{dos=false,cache=true,verso=true,recto=''}={}){
  const F=CARTES[id]||{},e=h('div','fiche'+(dos?' dos':'')),d=h('div','dedans'),r=h('div','face recto');r.append(pic(recto||id+'_r'));if(F.h)r.style.aspectRatio=1/F.h;let fond=null,v=null;
  if(cache){fond=h('div','pose');pose100(fond,[.052,.036,.896,.845]);fond.style.background='linear-gradient(170deg,#d8ccb2,#c9bb9d)';r.append(fond);}
  d.append(r);if(verso){v=h('div','face verso');v.append(pic(id+'_v'));d.append(v);}e.append(d);P.append(e);
  const o={el:e,recto:r,verso:v,fond,F,retourne(x=true){son.papier();P.querySelectorAll('.note').forEach(n=>n.remove());e.classList.toggle('dos',x);},
    place(tr){e.style.transform=tr;},
    zoome(cx,cy,k){const w=e.clientWidth,H=e.clientHeight;e.style.transform=k===1?'':`translate(${-(cx-.5)*w*k}px,${-(cy-.5)*H*k}px) translate(-50%,-50%) scale(${k})`;}};
  e.animate([{opacity:0},{opacity:1}],{duration:260});return o;
}
// la photo du joueur vole jusqu'à sa place sur la carte, en passant du négatif au positif
async function colle(f,de,ex=0,garder=1){
  const neg=V.cliche(0,ex),pos=V.cliche(1,ex),q=h('div','pose');pose100(q,f.F.vue);q.style.transformOrigin='0 0';q.style.overflow='visible';q.append(pos,neg);f.recto.append(q);
  const b=q.getBoundingClientRect();q.animate([{transform:`translate(${de.left-b.left}px,${de.top-b.top}px) scale(${de.width/b.width},${de.height/b.height})`},{transform:'none'}],{duration:900/VITE,easing:'cubic-bezier(.45,0,.2,1)'});
  neg.animate([{opacity:1},{opacity:1,offset:.35},{opacity:0}],{duration:1250/VITE,fill:'forwards'});son.papier(.8);await attend(1300);f.photo=q;f.copie=pos;return f;
}
// puis la vraie apparaît dessous
async function vraie(f){await attend(950);for(const e of [f.fond,f.photo])e?.animate([{opacity:1},{opacity:0}],{duration:1500/VITE,fill:'forwards',easing:'ease-in-out'});await attend(1500);f.fond?.remove();f.photo?.remove();}

// La plume : on glisse sur la ligne, et l'écriture de 1894 apparaît sous le bec.
async function plume(f,zone,patch,{outil='plume',encre=false}={}){
  const [I]=await images(patch);const b=h('div','mot');pose100(b,zone);const c=h('canvas');c.width=I.width;c.height=I.height;const g=c.getContext('2d');b.append(c);
  if(encre){c.style.opacity=1;}else g.drawImage(I,0,0);
  f.verso.append(b);const o=pic(outil,'outil');P.append(o);
  const guide=h('div','guide');b.append(guide);const ga=guide.animate([{transform:'scaleX(0)',opacity:1},{transform:'scaleX(1)',opacity:1,offset:.6},{transform:'scaleX(1)',opacity:0}],{duration:1500,iterations:Infinity});
  const N=44,vu=new Uint8Array(N);let tient=false,avant=null,fin,dernier=0;const fini=new Promise(r=>fin=r);
  const T=()=>borne(P.clientHeight*.42,190,330);const met=(x,y)=>{const w=T(),H=w*811/620,r=P.getBoundingClientRect();o.style.setProperty('--t',w+'px');o.style.transform=`translate(${x-r.left-.069*w}px,${y-r.top-.947*H}px)`;};
  const depart=()=>{const r=b.getBoundingClientRect();met(r.left+2,r.top+r.height*.7);};await attend(60);depart();
  // image temporaire de l'encre : révélée colonne par colonne quand on écrit sur un blanc
  const trace=(x0,x1)=>{const r=b.getBoundingClientRect(),a=borne(Math.min(x0,x1)-r.width*.03-r.left,0,r.width)/r.width,z=borne(Math.max(x0,x1)+r.width*.015-r.left,0,r.width)/r.width;if(z<=a)return;
    const X=Math.floor(a*c.width),W=Math.ceil((z-a)*c.width);if(encre)g.drawImage(I,X,0,W,I.height,X,0,W,I.height);else g.clearRect(X,0,W,c.height);
    for(let i=Math.floor(a*N);i<Math.ceil(z*N);i++)vu[i]=1;const n=performance.now();if(n-dernier>85){dernier=n;son.plume();}
    if(vu.reduce((s,q)=>s+q,0)>=N*.9)fin();};
  const doigt=e=>e.pointerType==='touch'?[-6,-34]:[0,0];
  ecoute(P,'pointerdown',e=>{e.preventDefault();eveille();tient=true;const d=doigt(e);avant=[e.clientX+d[0],e.clientY+d[1]];met(...avant);});
  ecoute(window,'pointermove',e=>{const d=doigt(e),x=e.clientX+d[0],y=e.clientY+d[1];if(e.pointerType==='touch'&&!tient)return;met(x,y+(tient?0:-5));if(!tient)return;const r=b.getBoundingClientRect(),m=r.height*1.5+24;if(y>r.top-m&&y<r.bottom+m)trace(avant[0],x);avant=[x,y];});
  ecoute(window,'pointerup',()=>{tient=false;});ecoute(window,'pointercancel',()=>{tient=false;});
  ecoute(window,'keydown',async e=>{if((e.code==='Enter'||e.code==='Space')&&!e.target.closest?.('.choix,#haut,dialog')&&!tient){e.preventDefault();const r=b.getBoundingClientRect();for(let i=0;i<=22;i++){const x=r.left+r.width*i/22;met(x,r.top+r.height*.7);trace(x-r.width/22,x);await attend(26);}}});
  return{fini:garde(fini).then(()=>{ga.cancel();guide.remove();if(encre)g.drawImage(I,0,0);else c.animate([{opacity:1},{opacity:0}],{duration:250,fill:'forwards'});o.animate([{opacity:1},{opacity:0}],{duration:380,delay:150,fill:'forwards'});tient=false;setTimeout(()=>{o.remove();if(!encre)b.remove();},700);}),range(){o.remove();b.remove();},zone:b};
}

// Un document qui remplit l'écran : la presse de l'époque, une pièce d'archive.
async function document_(n,{ou='50% 50%',entier=false,cartel=''}={}){await images(n);const d=h('div','doc'+(entier?' entier':''));d.style.setProperty('--ou',ou);d.append(pic(n));if(cartel){const c=h('div','cartel');c.textContent=insec(cartel);d.append(c);}P.replaceChildren(d);d.animate([{opacity:0},{opacity:1}],{duration:700});son.papier(.6);return d;}

// ================================================================ les scènes
const S={};

S.titre=async()=>{
  const L=['clotilde','garnier','veret','guelle','cazal','bordes','hivon','barbichon'];await images('voile',L[0]+'_r','form_'+L[0]);const C=chambre();C.poire.classList.add('invite');let I=await image(L[0]+'_r'),k=0,t=0,m=new Modele({force:.35,calme:[5,6]});
  L.slice(1).forEach(n=>{image(n+'_r');image('form_'+n);});const N=$('.nom',TX);
  // le formulaire en négatif, rempli par une autre main à chaque visage ; le motif, lui, ne change pas
  const montre=n=>{N.className='nom';N.dataset.n='form_'+n;const i=pic('form_'+n);i.alt='';N.replaceChildren(i);i.animate([{opacity:0},{opacity:1}],{duration:420});};
  boucle(dt=>{t+=dt;const tr=m.avance(dt),T=3.4,u=t%T;if(t>(k+1)*T){k++;const n=L[k%L.length];Promise.all([image(n+'_r'),image('form_'+n)]).then(([i])=>{I=i;if(NOMS[numero]==='titre')montre(n);});}const lu=lisse(u/.5)*lisse((T-u)/.4);V.vue(I,CARTES[L[k%L.length]].vue,tr,{lum:lu,flou:.0042});C.voile.style.opacity=.3+.7*lu;});
  let ok;const clic=new Promise(r=>ok=r);const libre=pression(C.poire,()=>{},()=>ok());
  const d=dis({date:'',titre:'Le Fichier',texte:p("Paris, 1891-1894. Tu es photographe à la préfecture de police. On t'amène des gens. Tu les prends en photo, et tu remplis leur fiche.",'Les visages, les dates et les écritures sont vrais.'),boutons:["Passer sous le voile"]});montre(L[0]);
  await Promise.race([d,garde(clic)]);libre();
};

S.bertillon=async()=>{
  const cr=[0,0,1,1];let r,b;
  for(;;){
    P.replaceChildren();dis({nom:'bertillon',date:'',titre:'Monsieur Bertillon',texte:p("Ton premier modèle, c'est le patron. Depuis 1885, un récidiviste peut être envoyé en Guyane pour la vie. Alors beaucoup donnent un faux nom. Alphonse Bertillon a trouvé la parade : il mesure les corps.","Il a aussi sa propre fiche. Sur le verre, tout est à l'envers. C'est normal : l'objectif retourne l'image.")});
    r=await pose({img:'bertillon_face',cr,mod:{depart:2.2,calme:[4.6,5.4],bouge:[1,1.5]},aide:"Attends qu'il ne bouge plus, puis maintiens la poire deux secondes"});
    await dis({texte:p(`<b>${MOTS[r.etat]}</b>`,'Elle est sur une plaque de verre, encore invisible.')});await attend(1100);
    b=await bain({date:'',titre:'Le bain',texte:p("Lampe rouge, parce que la plaque ne la voit pas. Balance la cuvette pour faire monter l'image.","C'est un négatif : ce qui est clair sort en noir.")});
    P.replaceChildren();
    const f=await carteBertillon(cr,b);
    const fin=r.etat==='net'&&b.etat!=='pale'?['Continuer']:['Continuer','Refaire la photo'];
    const mot=b.etat==='pale'?'Sortie trop tôt : elle est restée sombre.':b.etat==='voile'?'Laissée trop longtemps : elle est voilée.':APRES[r.etat];
    const n=await dis({nom:'bertillon',date:'',titre:'Monsieur Bertillon',texte:p(`Ta photo, à sa place. ${mot}`),boutons:fin});
    if(n===1)continue;
    for(const e of [f.photo,f.fond])e.animate([{opacity:1},{opacity:0}],{duration:1300,fill:'forwards'});
    await dis({texte:p('Et voilà la vraie. En haut, ce qu\'on a mesuré sur lui : taille 1 m 78, tête longue de <b>19,4</b> et large de <b>16,8</b>.'),boutons:['Vérifier']});break;
  }
  // mesurer sur la photo
  await mesure({img:'bertillon_profil',zero:212,vrai:19.4,but:696,aide:'Glisse la branche mobile jusqu\'au front',titre:'Mesurer une photo',texte:p('Toutes ses photos sont réduites sept fois, toujours pareil. On peut donc mesurer quelqu\'un sur son portrait.'),fin:x=>p(`Tu lis <b>${cm(x)} cm</b>. Sur sa tête, on avait trouvé <b>19,4</b>.`),bt:'Et la largeur'});
  await mesure({img:'bertillon_large',zero:231,vrai:16.8,but:650,aide:"Glisse la branche jusqu'à l'autre côté de la tête",titre:'Mesurer une photo',texte:p('Même chose de face.'),fin:x=>p(`<b>${cm(x)} cm</b>, contre <b>16,8</b> sur la fiche.`,"On prend onze mesures comme ça. Petit, moyen ou grand à chaque fois : 177 147 cases possibles.","On peut mentir sur son nom. Pas sur la longueur de sa tête."),bt:'Continuer'});
};
async function carteBertillon(cr,b){
  const e=h('div','fiche');e.style.setProperty('--l','min(92cqw,calc(98cqh - 58px))');e.style.top='calc(50% + 24px)';const d=h('div','dedans'),r=h('div','face recto'),im=pic('bertillon');r.append(im);r.style.aspectRatio=1166/1179;d.append(r);e.append(d);P.append(e);await images('bertillon');
  const L=1880,H=1901,vue=[965/L,420/H,760/L,1013/H];const fond=h('div','pose');pose100(fond,[962/L,418/H,772/L,1018/H]);fond.style.background='#cfc3a6';r.append(fond);
  const f={el:e,recto:r,F:{vue},fond};await colle(f,b.rect,b.ex);return f;
}
async function mesure({img,zero,vrai,but,aide,titre,texte,fin,bt}){
  await images(img,'regle','curseur');P.replaceChildren();const m=h('div','mesure');m.append(pic(img,'ph'));const K=24.55/46,W=1684*K,H=846*K,ty=-78;
  const R=pic('regle','regle'),C=h('div','curseur');C.append(pic('curseur'));$('img',C).style.width='100%';const lu=h('div','lu');
  Object.assign(R.style,{left:(zero-.0847*W)/9+'%',top:ty/9.5+'%',width:W/9+'%'});Object.assign(C.style,{top:ty/9.5+'%',width:386*K/9+'%'});m.append(R,C,lu);P.append(m);
  let X=zero+27.5*24.55,dx=null,cran=0;const met=()=>{C.style.left=(X-.238*386*K)/9+'%';lu.style.left=Math.min(innerWidth<innerHeight?70:88,(X+26)/9)+'%';lu.style.top=(ty+H*.60)/9.5+'%';lu.textContent=cm((X-zero)/24.55)+' cm';const n=Math.round((X-zero)/24.55*2);if(n!==cran){cran=n;son.tic();}};met();
  const u=e=>{const r=m.getBoundingClientRect();return(e.clientX-r.left)/r.width*900;};
  let bouge=false,montre;const vu=new Promise(r=>montre=r);const lim=x=>borne(x,zero+60,zero+30*24.55);
  ecoute(P,'pointerdown',e=>{e.preventDefault();eveille();dx=X-u(e);});ecoute(window,'pointermove',e=>{if(dx===null)return;X=lim(u(e)+dx);met();if(!bouge&&X<zero+24*24.55){bouge=true;montre();}});ecoute(window,'pointerup',()=>dx=null);
  ecoute(window,'keydown',e=>{const s={ArrowLeft:-1,ArrowRight:1}[e.key];if(s){e.preventDefault();X=lim(X+s*24.55*(e.shiftKey?1:.2));met();if(!bouge){bouge=true;montre();}}});
  consigne(aide);dis({titre,texte});await garde(vu);
  for(;;){await dis({texte,boutons:['Noter la mesure']});const v=(X-zero)/24.55;if(Math.abs(v-vrai)<2.2)break;consigne(v>vrai?'Trop large : la branche doit toucher la tête':'Trop serré : la branche rentre dans la tête');}
  const v=(X-zero)/24.55;son.metal();consigne();dx=null;await dis({texte:fin(v),boutons:[bt]});
}

S.ravachol=async()=>{
  await images('h_ravachol_r','h_ravachol_v');const f=fiche('h_ravachol',{cache:false});son.papier();
  await dis({date:'Mars 1892',titre:'Ravachol',texte:p('Deux bombes à Paris, chez des magistrats. Des immeubles éventrés, des blessés, pas de mort.','Un garçon de restaurant reconnaît le poseur. Bertillon le mesure et prouve qui il est : François Koenigstein, dit Ravachol.'),boutons:['Retourner la fiche']});
  f.retourne();await attend(700);
  await dis({date:'Mars 1892',titre:'Ravachol',texte:p('Au dos, pas de mesures. La liste de ce qu\'on lui reproche, écrite à la main : cinq affaires de meurtre, « et attentats à la dynamite ».','Il est condamné au bagne à vie, puis rejugé et guillotiné en juillet. Des ouvriers le chantent. La police, elle, se met à chercher les suivants.'),boutons:['Au suivant']});
};

S.mathieu=async()=>{
  await images('mathieu_va','mathieu_vb','crayon');const D=h('div','dessin'),c=h('canvas');c.width=720;c.height=960;D.append(pic('mathieu_va'),c);P.append(D);const g=c.getContext('2d');g.lineCap='round';
  const masque=await image('mathieu_masque.png');const o=pic('crayon','outil');P.append(o);const T=()=>borne(P.clientHeight*.46,200,360);
  const met=e=>{const w=T(),H=w*811/620,r=P.getBoundingClientRect(),d=e.pointerType==='touch'?-30:0;o.style.setProperty('--t',w+'px');o.style.transform=`translate(${e.clientX-r.left-.069*w}px,${e.clientY+d-r.top-.947*H}px)`;};
  {const r=D.getBoundingClientRect();met({clientX:r.left+r.width*.80,clientY:r.top+r.height*.60});}
  let on=false,av=null,poils=0,tps=0,vuOk;const assez=new Promise(r=>vuOk=r);
  const pt=e=>{const r=D.getBoundingClientRect(),d=e.pointerType==='touch'?-30:0;return[(e.clientX-r.left)/r.width*720,(e.clientY+d-r.top)/r.height*960];};
  const poil=(x,y,dx,dy)=>{for(let i=0;i<2;i++){const a=x+hasard(-9,9),b=y+hasard(-9,9),r=hasard(13,22),G=g.createRadialGradient(a,b,0,a,b,r);G.addColorStop(0,'rgba(96,68,42,.085)');G.addColorStop(1,'rgba(96,68,42,0)');g.fillStyle=G;g.fillRect(a-r,b-r,2*r,2*r);}
    for(let i=0;i<7;i++){const a=x+hasard(-16,16),b=y+hasard(-15,15),ang=Math.atan2(9+dy*.4,dx*.35+(a-372)*.11)+hasard(-.42,.42),l=hasard(7,17);g.strokeStyle=`rgba(${hasard(84,112)|0},${hasard(60,82)|0},${hasard(36,52)|0},${hasard(.14,.34)})`;g.lineWidth=hasard(.8,1.9);g.beginPath();g.moveTo(a,b);g.quadraticCurveTo(a+Math.cos(ang)*l*.5+hasard(-2,2),b+Math.sin(ang)*l*.5,a+Math.cos(ang+hasard(-.3,.3))*l,b+Math.sin(ang)*l);g.stroke();}poils++;if(poils===60)vuOk();};
  ecoute(P,'pointerdown',e=>{e.preventDefault();eveille();on=true;av=pt(e);met(e);poil(...av,0,1);});
  ecoute(window,'pointermove',e=>{if(e.pointerType==='touch'&&!on)return;met(e);if(!on)return;const q=pt(e),d=Math.hypot(q[0]-av[0],q[1]-av[1]),n=Math.floor(d/6);for(let i=1;i<=n;i++)poil(mix(av[0],q[0],i/n),mix(av[1],q[1],i/n),q[0]-av[0],q[1]-av[1]);if(n)av=q;if(performance.now()-tps>90&&n){tps=performance.now();son.crayon();}});
  ecoute(window,'pointerup',()=>on=false);ecoute(window,'pointercancel',()=>on=false);
  consigne('Dessine-lui une barbe');
  const t={nom:'mathieu',date:'1892',titre:'Gustave Mathieu',texte:p('Lui, on ne le trouve pas. La police le croit complice de Ravachol.',"On n'a que son portrait. Et s'il s'était laissé pousser la barbe ?")};
  dis(t);await garde(assez);
  for(;;){const n=await dis({...t,boutons:["C'est fait",'Effacer']});if(n===0)break;g.clearRect(0,0,720,960);poils=60;}
  consigne();o.remove();on=false;const score=ressemble(c,masque);
  const E=D.cloneNode(false);E.append(pic('mathieu_vb'));E.style.cursor=D.style.cursor='default';P.append(E);const l=innerWidth/innerHeight<1?'46cqw':'min(46cqw,66cqh)';
  for(const [e,x] of [[D,'26%'],[E,'74%']]){e.style.height='auto';e.style.width=l;e.style.left=x;}E.animate([{opacity:0},{opacity:0,offset:.4},{opacity:1}],{duration:1600});son.papier();
  for(const [x,q] of [['26%','La tienne'],['74%','Celle du fichier']]){const n=h('div','note');n.textContent=q;n.style.left=x;n.style.top=innerWidth/innerHeight<1?'calc(50% + 31cqw)':'calc(50% + min(31cqw,44cqh))';P.append(n);}
  await dis({...t,texte:p(`Il existe bien deux tirages du même portrait dans le fichier. Sur l'un des deux, quelqu'un a ajouté une barbe.`,score<.03?'Toi, tu n\'as rien ajouté.':`La tienne la recouvre à <b>${Math.round(score*100)} %</b>.`,'Mathieu est arrêté un an plus tard.'),boutons:['Au suivant']});
};
function ressemble(c,m){const w=36,H=48,q=h('canvas');q.width=w;q.height=H;const g=q.getContext('2d',{willReadFrequently:true});g.drawImage(c,0,0,w,H);const a=g.getImageData(0,0,w,H).data;g.clearRect(0,0,w,H);g.drawImage(m,0,0,w,H);const b=g.getImageData(0,0,w,H).data;let i=0,u=0;for(let k=0;k<w*H;k++){const x=a[k*4+3]>34,y=b[k*4]>110;if(x&&y)i++;if(x||y)u++;}return u?i/u:0;}

const TIROIR=['letellier','martin','schouppe','hebert','poirier','carteau','baerisvyl','pouget','duprat'];
S.ricken=async()=>{
  await images('ricken_r');const f=fiche('ricken',{cache:false,verso:false});f.el.style.setProperty('--l','min(76cqw,62cqh)');const k=h('div','face');k.style.cssText='overflow:hidden;aspect-ratio:1/.98';const im=pic('ricken_r');im.style.cssText='width:118%;max-width:none;margin:-12% 0 0 -9%';k.append(im);f.recto.replaceWith(k);
  await dis({nom:'ricken',date:'Mars 1893',titre:'Franz Ricken',texte:p('Arrêté dans un bar de Bruxelles. Il dit s\'appeler Franz Ricken.','On ne le croit pas. On fait venir ses mesures à Paris.'),boutons:['Lire ses mesures']});son.metal();
  const t={nom:'ricken',date:'Mars 1893',titre:'Franz Ricken',texte:p('Debout : <b>1 m 71</b>. Assis : <b>87 cm</b>.','Si on l\'a déjà mesuré, sa fiche est dans ce tiroir. Les tailles de 1 m 68 à 1 m 74. Cherche les mêmes chiffres.')};
  await images(...TIROIR.map(n=>n==='schouppe'?'schouppe_v':'t_'+n+'_v'));P.replaceChildren();son.bois();
  const B=h('div','tir'),L=TIROIR.map((n,i)=>{const c=h('div','carte');c.append(pic(n==='schouppe'?'schouppe_v':'t_'+n+'_v'));B.append(c);return c;});
  const fl=(c,d,a)=>{const b=h('button','fl '+c,`<svg viewBox="0 0 24 44"><path d="${d}"/></svg>`);b.type='button';b.setAttribute('aria-label',a);return b;},G=fl('g','M19 3L5 22l14 19','Fiche précédente'),Dr=fl('d','M5 3l14 19L5 41','Fiche suivante');B.append(G,Dr);P.append(B);
  let cur=0;const range=()=>{L.forEach((c,i)=>{const d=i-cur;c.style.zIndex=50-Math.abs(d);c.style.opacity=d<-1||d>5?0:d<0?0:1;c.style.filter=d>0?`brightness(${1-Math.min(.6,d*.17)})`:'';c.style.transform=d<0?'translateX(-50%) translateY(30%) rotateX(-52deg)':`translateX(-50%) translateY(${-d*2.4}%) translateZ(${-d*44}px)`;});G.style.visibility=cur?'':'hidden';Dr.style.visibility=cur<L.length-1?'':'hidden';};
  const va=d=>{const n=borne(cur+d,0,L.length-1);if(n!==cur){cur=n;son.papier();range();consigne();}};range();
  B.animate([{transform:'translateY(30%)',opacity:0},{transform:'none',opacity:1}],{duration:600,easing:'cubic-bezier(.2,.7,.2,1)'});
  G.onclick=()=>va(-1);Dr.onclick=()=>va(1);let x0=null;ecoute(P,'pointerdown',e=>{eveille();if(!e.target.closest('button'))x0=e.clientX;});ecoute(window,'pointerup',e=>{if(x0===null)return;const d=e.clientX-x0;x0=null;if(Math.abs(d)>34)va(d<0?1:-1);});
  ecoute(window,'keydown',e=>{if(e.key==='ArrowRight')va(1);if(e.key==='ArrowLeft')va(-1);});let roue=0;ecoute(P,'wheel',e=>{e.preventDefault();if(performance.now()-roue<230)return;roue=performance.now();va(Math.sign(e.deltaY||e.deltaX));},{passive:false});
  consigne('Fais défiler, et lis les lignes Debout et Assis');
  for(;;){await dis({...t,boutons:['C\'est lui']});if(TIROIR[cur]==='schouppe')break;son.coup();consigne('Non, les chiffres ne collent pas');L[cur].animate([{translate:'0'},{translate:'-9px'},{translate:'9px'},{translate:'0'}],{duration:260});}
  son.tic(1);consigne();await images('schouppe_r','ricken_r');P.replaceChildren();const larg=innerWidth/innerHeight<1?'46cqw':'min(45cqw,58cqh)';
  const a=fiche('schouppe',{cache:false,dos:true}),z=fiche('ricken',{cache:false,verso:false});a.el.style.setProperty('--l',larg);z.el.style.setProperty('--l',larg);a.el.style.left='26%';z.el.style.left='74%';z.el.style.opacity=0;
  dis({nom:'ricken2',titre:'Placide Schouppe',texte:p('Même taille, même buste, même homme.')});await attend(900);a.retourne(false);await attend(900);z.el.style.opacity=1;z.el.animate([{opacity:0},{opacity:1}],{duration:600});
  await dis({nom:'ricken2',titre:'Placide Schouppe',texte:p('Condamné pour vol en 1889. Envoyé au bagne de Cayenne. Évadé en 1891. Son vrai nom a été gratté après, sur le négatif.','Il cambriole des maisons de riches. Chez certains anarchistes, ça s\'appelle la reprise individuelle. Avec lui, un nommé Ortiz et sa compagne, Antoinette Cazal. Tu la verras passer.'),boutons:['Continuer']});
};

S.reclus=async()=>{
  await document_('doc_bombe',{ou:'38% 40%',cartel:'Le Petit Journal, 23 décembre 1893'});
  await dis({date:'9 décembre 1893',titre:'La Chambre',texte:p('Auguste Vaillant jette une bombe au milieu des députés. Des dizaines de blessés, aucun mort. Il sera guillotiné quand même.','Trois jours plus tard, une première loi : approuver un attentat, même sans rien faire, devient un délit. Six jours après, une deuxième : fréquenter des anarchistes peut suffire.'),boutons:['Continuer']});
  P.replaceChildren();dis({nom:'reclus',date:'23 décembre 1893',titre:'Paul Reclus',texte:p('Un ingénieur. On le soupçonne d\'avoir su, pour la Chambre.','Photographie-le.')});
  const r=await pose({img:'chaise',cr:[.04,.05,.92,.92],mod:{fige:true},aide:'Prends la photo'});consigne();const rect=r.rect();
  await images('reclus_r','reclus_v');P.replaceChildren();const neg=V.cliche(0,.02),pos=V.cliche(1,.02),q=h('div','dessin');q.style.cursor='default';q.style.overflow='visible';q.append(pos,neg);P.append(q);neg.style.mixBlendMode=pos.style.mixBlendMode='normal';neg.animate([{opacity:1},{opacity:1,offset:.3},{opacity:0}],{duration:1300,fill:'forwards'});son.papier();
  await dis({texte:p('La chaise est vide. Il a filé avant.','On ouvre sa fiche quand même.'),boutons:['Ouvrir sa fiche']});
  P.replaceChildren();const f=fiche('reclus',{cache:false});son.papier();await dis({texte:p("Dessus, un portrait ovale. Sans doute une photo de studio, recopiée. Le 23 décembre, c'est écrit dessous."),boutons:['Retourner la fiche']});
  f.retourne();await attend(700);await dis({texte:p("Derrière, juste son nom. Pour mesurer quelqu'un, il faut l'avoir sous la main.",'Il est parti en Angleterre.'),boutons:['Au suivant']});
};

S.clotilde=async()=>{
  const id='clotilde',F=CARTES[id],base={nom:'clotilde',date:'7 janvier 1894',titre:'Clotilde Adnet'};let r,b,f;
  dis({...base,texte:p("Le 1er janvier, à quatre heures du matin, les commissaires ont ouvert des enveloppes scellées. Dedans, des listes de noms. 552 perquisitions dans toute la France, le même jour.",'Clotilde a 19 ans. Elle est brodeuse.')});
  r=await pose({img:id+'_r',cr:F.vue,mod:{depart:1.6,calme:[2.9,3.6],bouge:[1.1,1.9]},aide:"Attends qu'elle ne bouge plus"});
  await dis({texte:p(`<b>${MOTS[r.etat]}</b>`)});await attend(700);
  b=await bain({...base,texte:p('Balance la cuvette. Sors la plaque quand le négatif est bien noir.')});
  await images(id+'_v',id+'_b',id+'_m',id+'_barbe');P.replaceChildren();f=fiche(id);const vi=pic(id+'_b','vierge');const mask=x=>{vi.style.webkitMaskImage=vi.style.maskImage=`linear-gradient(#0000 ${x-7}%,#000 ${x}%)`;};
  // sous le formulaire vierge, la vraie fiche, dont deux détails sont cachés
  const [bm,bb]=await images(id+'_m',id+'_barbe');const cm1=h('div','mot');pose100(cm1,F.mot);cm1.append(pic(id+'_m'));$('img',cm1).style.cssText='width:100%;height:100%';const cb=h('div','barbe');pose100(cb,F.barbe);cb.append(pic(id+'_barbe'));$('img',cb).style.cssText='width:100%;height:100%';f.verso.append(cm1,cb,vi);
  await colle(f,b.rect,b.ex);dis({...base,texte:p('Ta photo. '+(r.etat==='net'&&b.etat==='pale'?'Sortie trop tôt : elle est sombre.':APRES[r.etat]))});await vraie(f,'La vraie, 7 janvier 1894');
  await dis({...base,texte:p('La vraie est au musée. Quelqu\'un l\'a prise ce jour-là, à ta place.'),boutons:['Retourner la fiche']});
  f.retourne();await attend(800);dis({...base,texte:p('Un commis remplit le formulaire.')});let x=0,tp=0;await garde(new Promise(ok=>{const s=boucle(dt=>{x+=dt*30*VITE;tp-=dt;if(tp<=0){tp=.11;son.plume(.8);}mask(x);if(x>=108){s();vi.remove();ok();}});}));
  await attend(350);const z=innerWidth/innerHeight<1?1.55:1.7;f.zoome(.52,F.barbe[1]+.02,z);dis({...base,texte:p('Il te laisse deux lignes. La première : <b>Barbe</b>.','Le formulaire est fait pour des hommes.')});consigne('Barre « Barbe »');await attend(900);
  let pl=await plume(f,F.barbe,id+'_barbe');cb.remove();await pl.fini;consigne();await attend(600);
  f.zoome(.53,F.mot[1]+.03,z);dis({...base,texte:p('La deuxième : <b>Motif</b>.','Le commis te dicte un seul mot.')});consigne('Glisse sur la ligne pour écrire');await attend(900);pl=await plume(f,F.mot,id+'_m');cm1.remove();await pl.fini;consigne();son.grave(2.4);await attend(900);f.zoome(.5,.5,1);
  await dis({...base,texte:p('<b>Anarchiste.</b>','La fiche ne dit rien d\'autre. En fait, on la soupçonne de vols, avec une petite bande de la rue des Abbesses. On ne prouvera rien.'),boutons:['Et ensuite']});
  await images('jeanne_r');P.replaceChildren();const l=innerWidth/innerHeight<1?'46cqw':'min(45cqw,58cqh)',a=fiche(id,{cache:false}),j=fiche('jeanne',{cache:false,verso:false});a.el.style.setProperty('--l',l);j.el.style.setProperty('--l',l);a.el.style.left='26%';j.el.style.left='74%';son.papier();
  await dis({nom:'jeanne',date:'8 janvier 1894',titre:'Jeanne Adnet',texte:p('Le lendemain, sa sœur aînée. 22 ans, couturière. Même motif.','L\'affaire est classée. Elles ressortent toutes les deux.'),boutons:['Et trois ans après ?']});
  await dis({nom:'',date:'23 mai 1897',titre:'Le parloir',texte:p('Clotilde est en prison en Belgique : six ans, pour fausse monnaie. Jeanne vient la voir, le visage sous un voile. Derrière la grille, elles échangent leurs places et leurs habits.','Le gardien raccompagne Clotilde jusqu\'à la sortie. Quand il s\'en aperçoit, Jeanne éclate de rire. Personne n\'avait pensé à la mesurer.'),boutons:['Continuer']});
};

const RAFLE=[
  ['cazal','28 février 1894','Antoinette Cazal','28 ans d\'après sa fiche, en fait 31. Couturière. La compagne d\'Ortiz, le cambrioleur. Elle a menti à la police.',{depart:1,calme:[2.8,3.4]}],
  ['veret','2 mars 1894','Octave Véret','19 ans, photographe. Il sait tenir une pose.',{fige:true}],
  ['hivon','4 mars 1894','Pierre Hivon','45 ans, lithographe.',null],
  ['guelle','7 mars 1894','Guelle, dit Saint-Denis','72 ans. Il fabrique des malles.',null],
  ['bordes','9 mars 1894','Auguste Bordes','15 ans, garçon chez un marchand de vins.',{depart:1.4,calme:[3.2,4],force:.7}]];
S.rafles=async()=>{
  await document_('doc_terminus',{ou:'46% 40%',cartel:'Arrestation d\'Émile Henry, gravure de presse, février 1894'});
  await dis({date:'12 février 1894',titre:'Le Terminus',texte:p('On revient au début de 1894. Une semaine après l\'exécution de Vaillant, un homme de 21 ans commande une bière au café de la gare Saint-Lazare, puis jette une bombe sur l\'orchestre. Un mort, une vingtaine de blessés.','Il s\'appelle Émile Henry. Il visait n\'importe qui.'),boutons:['Voir sa fiche']});
  await images('h_henry_v');P.replaceChildren();const e0=fiche('h_henry',{cache:false,verso:false,recto:'h_henry_v'});son.papier();
  await dis({date:'12 février 1894',titre:'Émile Henry',texte:p('Lui a vraiment tué, et il est dans le fichier, au milieu des cordonniers. Au dos, le formulaire est resté vide.','Il est guillotiné en mai.'),boutons:['Continuer']});
  P.replaceChildren();const C=chambre(false);let t=0;const T=RAFLE.map(x=>x[0]);let I=await image('cazal_r');boucle(dt=>{t+=dt;V.vue(I,CARTES.cazal.vue,[0,0,0,1],{lum:.10+.05*Math.sin(t*2),flou:.02});});
  T.forEach(n=>{image(n+'_r');image(n+'_v');image(n+'_m');});
  await dis({date:'Fin février 1894',titre:'Les rafles',texte:p("D'autres bombes, le 20 février. Alors on vide les cafés, les ateliers, les chambres.","On n'attend plus que les plaques soient sèches. Tu photographies, tu écris le motif, au suivant."),boutons:['Faire entrer']});
  for(const [id,date,titre,qui,mod] of RAFLE){
    const F=CARTES[id];P.replaceChildren();let f;dis({nom:id,date,titre,texte:p(qui)});
    if(mod){const r=await pose({img:id+'_r',cr:F.vue,mod,aide:id==='cazal'?'Attends le calme, puis deux secondes':''});const de=r.rect();if(r.etat!=='net')dis({texte:p(qui,`${APRES[r.etat]} Pas le temps de la refaire.`)});await images(id+'_v',id+'_m');P.replaceChildren();f=fiche(id);prepare(f,id);await colle(f,de,.0);for(const e of [f.fond,f.photo])e.animate([{opacity:1},{opacity:0}],{duration:600/VITE,fill:'forwards'});await attend(id==='bordes'?1500:750);}
    else{await images(id+'_r',id+'_v',id+'_m');f=fiche(id,{cache:false});prepare(f,id);son.papier();await attend(1150);}
    f.retourne();await attend(720);const z=innerWidth/innerHeight<1?1.45:1.55;f.zoome(borne(F.mot[0]+F.mot[2]/2,.42,.58),F.mot[1]+.03,z);consigne(id==='cazal'||id==='hivon'?'Motif : écris':'');await attend(620);
    const pl=await plume(f,F.mot,id+'_m');f.cache.remove();await pl.fini;consigne();await attend(id==='bordes'?1700:650);
  }
  await images('h_bordesp_r');P.replaceChildren();const lb=innerWidth/innerHeight<1?'46cqw':'min(45cqw,58cqh)',fa=fiche('bordes',{cache:false}),fb=fiche('h_bordesp',{cache:false,verso:false});fa.el.style.setProperty('--l',lb);fb.el.style.setProperty('--l',lb);fa.el.style.left='26%';fb.el.style.left='74%';son.papier();
  await dis({nom:'bordes',date:'9 mars 1894',titre:'Auguste Bordes',texte:p('Il a quinze ans. Plus de quarante policiers sont entrés dans le cabaret où il se trouvait. Une vieille dame est allée dire au commissariat qu\'il n\'avait rien fait, et qu\'on l\'avait battu.','On le relâche. À droite, son père, fiché lui aussi.'),boutons:['Et ensuite']});
  await dis({nom:'bordes',date:'Décembre 1896',titre:'Auguste Bordes',texte:p('Il meurt de maladie, deux ans plus tard. Il a dix-sept ans.'),boutons:['Continuer']});
  const n=await compte([1894,2,28],[1894,3,9]);
  await dis({nom:'',date:'Du 28 février au 9 mars 1894',titre:`${n} fiches`,texte:p(`C'est ce qu'il nous reste de ces dix jours. Tu viens d'en faire cinq. Beaucoup seront relâchés, mais la fiche reste.`),boutons:['Continuer']});
};
function prepare(f,id){const F=CARTES[id],m=h('div','mot');pose100(m,F.mot);m.append(pic(id+'_m'));$('img',m).style.cssText='width:100%;height:100%';f.verso.append(m);f.cache=m;}
let LISTE;const liste=()=>LISTE||(LISTE=fetch('fiches.json').then(r=>r.json()));
async function compte(a,b){const D=await garde(liste()),v=d=>d[0]*1e4+d[1]*100+d[2];return D.f.filter(x=>x.d&&v(x.d)>=v(a)&&v(x.d)<=v(b)).length;}

S.feneon=async()=>{
  const id='feneon',F=CARTES[id],base={nom:'feneon',date:'Avril 1894',titre:'Félix Fénéon'};
  dis({...base,texte:p('Félix Fénéon. Treize ans qu\'il est employé au ministère de la Guerre. À côté, il écrit sur la peinture, et défend des peintres que personne n\'achète.','Dans son bureau, on a trouvé un flacon de mercure et des détonateurs.')});
  const r=await pose({img:id+'_r',cr:F.vue,mod:{depart:.9,calme:[4,5],force:.6},aide:''});const de=r.rect();await images(id+'_v',id+'_m');P.replaceChildren();const f=fiche(id);await colle(f,de);dis({...base,texte:p('Ta photo. '+APRES[r.etat])});await vraie(f,'La vraie');
  f.retourne();await attend(900);const z=innerWidth/innerHeight<1?1.45:1.5;f.zoome(.52,F.mot[1]+.03,z);const pl=await plume(f,F.mot,id+'_m',{encre:true});consigne('Écris le motif, ou laisse en blanc');
  const ecrit=await Promise.race([pl.fini.then(()=>true),dis({...base,texte:p('Personne n\'a rempli sa fiche. Personne ne te dicte rien.','C\'est toi qui décides.'),boutons:['Laisser en blanc']}).then(()=>false)]);consigne();
  if(!ecrit)pl.range();await attend(ecrit?900:200);f.zoome(.5,.5,1);
  if(ecrit){pl.zone.animate([{opacity:1},{opacity:0}],{duration:2600,delay:500,fill:'forwards'});}
  await dis({...base,texte:p(ecrit?'Tu l\'as écrit. Sur sa vraie fiche, personne ne l\'a fait : le dos est resté blanc.':'Sur sa vraie fiche aussi, le dos est resté blanc.'),boutons:['Et ensuite']});
};

S.proces=async()=>{
  await images('feneon_r','feneon_v');fiche('feneon',{cache:false});son.papier();
  await dis({nom:'',date:'Août 1894',titre:'Le procès des Trente',texte:p('Fénéon attend depuis avril. Ils sont trente sur la liste : dix-neuf écrivains, journalistes et militants, et onze voleurs, dont Ortiz et Antoinette Cazal. On les juge ensemble, pour qu\'ils aient l\'air d\'une seule bande.','Le juge parle à Fénéon du mercure. Il répond que ça sert à faire des baromètres. On l\'a vu causer avec un anarchiste derrière un réverbère. Il demande de quel côté c\'est, derrière un réverbère.'),boutons:['Le verdict']});
  await dis({date:'12 août 1894',titre:'Le procès des Trente',texte:p('Vingt-cinq accusés dans la salle. Vingt-deux sont acquittés, trois condamnés : deux cambrioleurs, et un homme qui portait une arme. Les cinq en fuite seront jugés sans eux.','Fénéon perd quand même sa place au ministère. Plus tard, il vendra des tableaux.'),boutons:['Continuer']});
};

S.juillet=async()=>{
  const D=await garde(liste()),n=D.juillet.length;await document_('doc_carnot',{ou:'60% 42%',cartel:'Le Petit Journal, 2 juillet 1894'});
  await dis({date:'24 juin 1894',titre:'Lyon',texte:p('Un jeune boulanger italien, Sante Caserio, monte sur la voiture du président de la République et le poignarde. Sadi Carnot meurt dans la nuit.','On ressort les listes de janvier.'),boutons:['Continuer']});
  await images('juillet');P.replaceChildren();const pile=h('div','pile');P.append(pile);const cpt=h('div','compte');P.append(cpt);const q=poire();q.classList.add('seule','invite');P.append(q);
  dis({date:'2 juillet 1894',titre:'Tous les autres',texte:p('La file ne s\'arrête pas. Garde la poire en main.')});consigne('Maintiens la poire, ne lâche pas');
  const place=[...Array(n).keys()];for(let a=n-1;a>0;a--){const b=Math.floor(Math.random()*(a+1));[place[a],place[b]]=[place[b],place[a]];}
  let on=false,i=0,reste=.05,fin;const fini=new Promise(r=>fin=r),L=()=>Math.sqrt(P.clientWidth*P.clientHeight/n)*1.42;
  const tire=()=>{const e=h('div','tir1'),W=P.clientWidth,H=P.clientHeight,l=borne(L(),64,190),col=Math.max(3,Math.round(Math.sqrt(n*W/H*.75))),lig=Math.ceil(n/col),k=place[i],cx=(k%col+.5)/col,cy=(Math.floor(k/col)+.5)/lig;e.style.setProperty('--l',l+'px');e.style.setProperty('--r',hasard(-13,13)+'deg');e.style.left=borne(cx*W+hasard(-.35,.35)*W/col,l*.4,W-l*.4)+'px';e.style.top=borne(cy*H+hasard(-.3,.3)*H/lig,l*.5,H-l*.5)+'px';e.style.backgroundPosition=`${(i%8)/7*100}% ${Math.floor(i/8)/8*100}%`;pile.append(e);son.ferme();i++;cpt.textContent=i;};
  boucle(dt=>{if(!on||i>=n)return;reste-=dt*VITE;if(reste<=0){tire();const u=i/n;reste=mix(.72,.085,Math.pow(u,.55));if(i>=n)fin();}});
  const libre=pression(q,()=>{on=true;consigne();},()=>{on=false;if(i<n)consigne(n-i>1?`Il en reste ${n-i}`:'Il en reste un');});
  await garde(fini);libre();q.style.transition='opacity .6s';q.style.opacity=0;consigne();son.grave(3);await attend(900);
  await dis({texte:p(`<b>${n} fiches</b> portent la même date.`,'Le plus jeune a '+D.jeune+' ans. Le plus vieux, '+D.vieux+'.','Le 28 juillet, une troisième loi interdit toute propagande anarchiste.'),boutons:['Continuer']});
};

S.mur=async()=>{
  document.body.classList.add('mural');TX.classList.add('part');const D=await garde(liste()),[A]=await images('mur'),n=D.f.length;let MO=null;image('motifs').then(i=>MO=i).catch(()=>{});
  const b=h('div','mur'),c=h('canvas');b.append(c);P.append(b);const g=c.getContext('2d');let G,surv=-1,filtre=null,mots=null,vm=0,rang=0,range=false,t=0,fige=false;const al=new Float32Array(n);
  // deux mises en page : tout l'écran d'abord, puis à côté du texte
  const cases=(x,y,W,H,n)=>{let m=[1e9];for(let k=n<100?2:6;k<60;k++){const l=Math.ceil(n/k),e=Math.abs(Math.log((H/l)/(W/k)/1.25))+(k*l-n)/n*1.4;if(e<m[0])m=[e,k,l];}return{x,y,k:m[1],l:m[2],w:W/m[1],h:H/m[2]};};
  const lignes=(x,y,W,H,max)=>{const N=D.motifs.length;let k=2;while(k<max&&Math.ceil(N/k)*W/k/9>H)k++;const l=Math.min(Math.ceil(N/k),Math.floor(H/(W/k/9)));return{x,y,k,l,n:Math.min(N,k*l),w:W/k,h:H/l};};
  const grille=()=>{const W=P.clientWidth,H=P.clientHeight,r=Math.min(2,devicePixelRatio||1),debout=W<=H,a=debout?[0,50,W,H*.40-50]:[W*.375,56,W*.625,H-56];c.width=W*r;c.height=H*r;G={r,a,debout,A:cases(0,0,W,H,n),B:cases(...a,n),m:lignes(a[0]+(debout?8:0),a[1],a[2]-16,a[3]-8,debout?3:9)};fige=false;petit();};
  // sur un téléphone, les fiches choisies prennent toute la place
  function petit(){G.F=null;if(!filtre||!G.debout)return;const q=[...filtre.keys()].filter(i=>filtre[i]);if(!q.length)return;const r=new Int16Array(n).fill(-1);q.forEach((i,k)=>r[i]=k);G.F={...cases(...G.a,q.length),q,r};al.fill(0);}
  grille();ecoute(window,'resize',grille);
  const dessine=(i,x,y,w,H,a)=>{const sx=i%D.col*88,sy=Math.floor(i/D.col)*110,q=w/H,sw=q>.8?88:110*q,sh=q>.8?88/q:110;g.globalAlpha=a;g.drawImage(A,sx+(88-sw)/2+.6,sy+(110-sh)*.4+.6,sw-1.2,sh-1.2,x,y,w,H);};
  boucle(dt=>{if(fige)return;t+=dt*VITE;g.setTransform(G.r,0,0,G.r,0,0);g.globalAlpha=1;g.clearRect(0,0,c.width,c.height);let bouge=false;
    if(range&&rang<1){rang=Math.min(1,rang+dt*VITE/1.3);bouge=true;}
    const a=G.A,z=G.F||G.B,ou=i=>G.F?G.F.r[i]:i,e=rang<.5?4*rang**3:1-(2-2*rang)**3/2,l=(u,v)=>u+(v-u)*e,w=l(a.w,z.w),H=l(a.h,z.h);
    for(let i=0;i<n;i++){const vis=t>i*.0062?1:0,cible=vis*(filtre&&!filtre[i]?.1:1),d=cible-al[i];if(Math.abs(d)>.004){al[i]+=d*Math.min(1,dt*7);bouge=true;}else al[i]=cible;const o=ou(i);if(al[i]>.01&&o>=0)dessine(i,l(a.x+i%a.k*a.w,z.x+o%z.k*z.w),l(a.y+Math.floor(i/a.k)*a.h,z.y+Math.floor(o/z.k)*z.h),w+.5,H+.5,al[i]);}
    if(Math.abs(vm-(mots?1:0))>.003){vm+=((mots?1:0)-vm)*Math.min(1,dt*3.2);bouge=true;}
    if(vm>.01&&MO){const m=G.m;g.globalAlpha=1;g.fillStyle=`rgba(0,0,0,${vm})`;g.fillRect(0,0,c.width,c.height);for(let j=0;j<m.n;j++){const a=borne(vm*1.9-(j/m.n)*.9,0,1);if(a<=0)continue;g.globalAlpha=a;g.globalCompositeOperation='lighten';const lw=Math.min(m.w,m.h*9),lh=lw/7.09;g.drawImage(MO,j%12*312,Math.floor(j/12)*44,312,44,m.x+(j%m.k)*m.w+(m.w-lw)/2,m.y+Math.floor(j/m.k)*m.h+(m.h-lh)/2,lw,lh);}g.globalAlpha=1;g.globalCompositeOperation='source-over';}
    if(surv>=0&&vm<.5&&rang>=1&&!G.F){const f=2.1,w=z.w*f,H=z.h*f,x=borne(z.x+(surv%z.k+.5)*z.w-w/2,0,P.clientWidth-w),y=borne(z.y+(Math.floor(surv/z.k)+.5)*z.h-H/2,0,P.clientHeight-H);g.shadowColor='rgba(0,0,0,.8)';g.shadowBlur=26*G.r;dessine(surv,x,y,w,H,1);g.shadowBlur=0;}
    if(!bouge&&t>n*.0062+.2)fige=true;});
  const qui=e=>{const r=c.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top,z=mots?G.m:rang<1?G.A:G.F||G.B,i=Math.floor((x-z.x)/z.w),j=Math.floor((y-z.y)/z.h);if(i<0||i>=z.k||j<0||j>=z.l)return -1;const q=i+j*z.k;return mots?(q<z.n?D.motifs[q]:-1):z.q?z.q[q]??-1:q<n?q:-1;};
  ecoute(c,'pointermove',e=>{if(e.pointerType==='touch')return;const i=qui(e);c.style.cursor=i<0?'default':'pointer';if(i!==surv){surv=i;fige=false;}});ecoute(c,'pointerleave',()=>{surv=-1;fige=false;});ecoute(c,'click',e=>{const i=qui(e);if(i>=0)voir(D,i);});
  for(let k=0;k<14;k++)setTimeout(()=>jeton&&son.papier(.35),k*170/VITE);await attend(3300);range=true;fige=false;await attend(700);
  const F=D.filtres.map(x=>({...x}));F.splice(1,0,{nom:'Le procès des Trente',i:D.f.map((x,i)=>TRENTE.test(x.t)?i:-1).filter(i=>i>=0)});
  F[0].nom='Le motif';F[1].texte=`<b>${F[1].i.length} des trente accusés</b> d'août 1894 sont dans ce mur : des écrivains, des peintres, des voleurs, un crémier.`;let choisi=-1;
  for(;;){
    F[0].texte=`<b>${F[0].i.length} fiches sur ${n}</b> portent un seul motif : anarchiste. En voici ${G.m.n===200?'deux cents':G.m.n}, de la main des agents. Touche un mot pour voir de qui il parle.`;
    const T=choisi<0?p('Chacune tient dans une poche : 10 cm et demi sur 7. Elles sont au Metropolitan Museum de New York. Il en reste 462 autres à Paris, aux archives de la police.','Touche un visage pour ouvrir sa fiche.'):p(F[choisi].texte);
    const q=await dis({nom:'',date:'Le fichier des anarchistes',titre:`${n} fiches`,texte:T,boutons:[...F.map(x=>x.nom),'Continuer : et Bertillon ?'],pris:choisi});if(q===F.length)break;
    {choisi=choisi===q?-1:q;mots=choisi===0&&MO&&D.motifs;filtre=choisi<=0?null:Uint8Array.from({length:n},(_,i)=>F[choisi].i.includes(i)?1:0);petit();surv=-1;fige=false;son.tic();}
  }
  mots=null;filtre=new Uint8Array(n);G.F=null;fige=false;await attend(700);document.body.classList.remove('mural');await document_('doc_bordereau',{entier:true,cartel:'Le bordereau, 1894'});
  await dis({nom:'',date:'13 octobre 1894',titre:'Et Bertillon ?',texte:p('L\'armée lui apporte cette lettre, trouvée dans la corbeille à papier de l\'ambassade d\'Allemagne. Est-ce l\'écriture d\'un certain capitaine ? Il n\'est pas expert en écritures. Le soir même, il répond que oui.','Le capitaine s\'appelle Alfred Dreyfus. Il est innocent. Il faudra douze ans pour l\'admettre.'),boutons:['À ton tour']});
};
function voir(D,i){
  $('.voir')?.remove();const v=h('div','voir');v.setAttribute('role','dialog');v.setAttribute('aria-label','Fiche');v.innerHTML='<nav><button class="g" type="button">Précédente</button><button class="d" type="button">Suivante</button><i></i><button class="x" type="button">Fermer</button></nav><div class="duo"><div></div><div></div></div><div class="qui"></div>';document.body.append(v);
  const [r,d]=v.querySelectorAll('.duo div'),ac=new AbortController(),montre=()=>{const f=D.f[i],pl=`url(img/planche${String(Math.floor(i/10)).padStart(2,'0')}.webp)`,j=i%10*2;for(const [e,n] of [[r,j],[d,j+1]]){e.style.backgroundImage=pl;e.style.backgroundPosition=`${n%5/4*100}% ${Math.floor(n/5)/3*100}%`;}
    d.classList.toggle('sans',!f.v);if(!f.v)d.style.backgroundImage='none';d.textContent=f.v?'':'Le musée ne montre pas le dos de cette fiche.';
    const b=QUI.find(q=>q[0].test(f.t)),t=TRENTE.test(f.t);$('.qui',v).innerHTML=p(f.t,b?b[1]:t?FUITE.test(f.t)?'En fuite pendant le procès des Trente, en août 1894.':'Jugé au procès des Trente, en août 1894. Acquitté.':'On ne sait rien de plus ici que ce que dit la fiche.')+(f.v&&!D.deux.includes(i)?'<dl><dt>Aur., Pér.</dt><dd>couleur de l\'œil, au centre puis au bord</dd><dt>Pig., Sang.</dt><dd>teint : le pigment, puis le sang</dd><dt>1/7</dt><dd>réduction de la photo, toujours la même</dd></dl>':'');son.papier();};montre();
  const va=s=>{i=(i+s+D.f.length)%D.f.length;montre();},ferme=()=>{ac.abort();v.remove();};$('.g',v).onclick=()=>va(-1);$('.d',v).onclick=()=>va(1);$('.duo',v).onclick=()=>va(1);$('.x',v).onclick=ferme;
  addEventListener('keydown',e=>{if(e.key==='Escape')ferme();if(e.key==='ArrowRight')va(1);if(e.key==='ArrowLeft')va(-1);},{signal:ac.signal});arret.signal.addEventListener('abort',ferme,{once:true});$('.x',v).focus({preventScroll:true});
}

S.atoi=async()=>{
  const C=chambre();C.poire.style.opacity=0;C.poire.style.pointerEvents='none';const I=await image('chaise');let t=0,flux=null;const stop0=boucle(dt=>{t+=dt;V.vue(I,[.04,.05,.92,.92],[0,.001*Math.sin(t),0,1],{ret:0});});
  const base={nom:'',date:'Aujourd\'hui',titre:'À ton tour'};const cam=!!navigator.mediaDevices?.getUserMedia;let img=null,cr=null;
  for(;;){const B=cam?["M'asseoir (caméra)",'Choisir une photo','Refuser']:['Choisir une photo','Refuser'];const q=await dis({...base,texte:p('Assieds-toi. Deux secondes sans bouger.','Ton image reste sur ton appareil. Rien n\'est envoyé, rien n\'est gardé.'),boutons:B});const quoi=B[q];
    if(quoi==='Refuser'){stop0();return fin(false);}
    if(quoi.startsWith('Choisir')){const f=await fichier();if(!f)continue;img=f;break;}
    try{const s=await garde(navigator.mediaDevices.getUserMedia({video:{facingMode:'user',width:{ideal:960},height:{ideal:720}},audio:false}));const v=document.createElement('video');v.muted=true;v.playsInline=true;v.srcObject=s;await garde(v.play());while(!v.videoWidth)await attend(60);flux=s;img=v;arret.signal.addEventListener('abort',()=>s.getTracks().forEach(x=>x.stop()),{once:true});break;}
    catch(e){consigne('Pas de caméra ici. Tu peux choisir une photo.');}}
  stop0();consigne();const W=img.videoWidth||img.width,H=img.videoHeight||img.height;cr=W/H>.75?[(1-.75*H/W)/2,0,.75*H/W,1]:[0,(1-W/.75/H)*.3,1,W/.75/H];
  if(img.tagName==='VIDEO'){
    await dis({...base,texte:p('Regarde l\'objectif. Quand tu es prêt, appuie et ne bouge plus.')});const q=C.poire;q.style.opacity=1;q.style.pointerEvents='';q.classList.add('invite');consigne('Maintiens la poire deux secondes');let on=false,n=0,T=0,T0=0,sec=null,ok;const fini=new Promise(r=>ok=r);
    const s=boucle(dt=>{V.vue(img,cr,[0,0,0,1],{ret:0,miroir:1,flou:.0035,lum:1.05});if(on){T=(performance.now()-T0)/1000;V.filme(img,cr,n++);sec.dit(T);if(T>=2){on=false;setTimeout(()=>sec.fin(),500);ok();}}});
    const libre=pression(q,()=>{on=true;T=0;T0=performance.now();n=0;sec=secondes();consigne('Ne bouge plus');},()=>{if(on){on=false;son.ferme();sec?.fin();consigne('Deux secondes, sans lâcher');}});await garde(fini);libre();s();flux.getTracks().forEach(x=>x.stop());
  }else V.pose(img,cr,[[0,0,0,1]],1);
  const de=C.fen.getBoundingClientRect(),ex=V.expo?.()||0;await images('vierge_r','feneon_v');P.replaceChildren();CARTES.toi={...CARTES.feneon,vue:[.0757,.043,.857,.744]};
  const f=fiche('feneon',{recto:'vierge_r',cache:false});f.F=CARTES.toi;await colle(f,de,ex);dis({...base,texte:p('Te voilà dans le fichier.')});await attend(1500);f.retourne();await attend(800);
  // écrire son propre motif, à main levée
  const z=innerWidth/innerHeight<1?1.3:1.35;f.zoome(.5,.36,z);const E=h('canvas');E.width=1100;E.height=1635;E.style.cssText='position:absolute;inset:0;width:100%;height:100%';f.verso.append(E);const g=E.getContext('2d');g.lineCap=g.lineJoin='round';g.strokeStyle='rgba(38,32,28,.92)';const o=pic('plume','outil');P.append(o);let on=false,a=null,ep=3,encre=0,pret;const ecrit=new Promise(r=>pret=r);
  const met=(x,y)=>{const w=borne(P.clientHeight*.42,190,330),H=w*811/620,r=P.getBoundingClientRect();o.style.setProperty('--t',w+'px');o.style.transform=`translate(${x-r.left-.069*w}px,${y-r.top-.947*H}px)`;},pt=e=>{const r=E.getBoundingClientRect(),d=e.pointerType==='touch'?-34:0;return[(e.clientX-r.left)/r.width*1100,(e.clientY+d-r.top)/r.height*1635,e.clientX,e.clientY+d];};await attend(850);{const r=E.getBoundingClientRect();met(r.left+r.width*.3,r.top+r.height*.415);}
  ecoute(P,'pointerdown',e=>{e.preventDefault();on=true;a=pt(e);met(a[2],a[3]);});ecoute(window,'pointermove',e=>{if(e.pointerType==='touch'&&!on)return;const q=pt(e);met(q[2],q[3]);if(!on)return;const d=Math.hypot(q[0]-a[0],q[1]-a[1]);if(d<1.5)return;ep=mix(ep,borne(6.4-d*.12,2.2,6),.35);g.lineWidth=ep;g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(q[0],q[1]);g.stroke();a=q;encre+=d;if(encre>120)pret();if(Math.random()<.2)son.plume(.7);});ecoute(window,'pointerup',()=>on=false);
  consigne('Écris ton nom et ton motif');dis({...base,texte:p('À toi de remplir. Ton nom, ton métier, ton motif.')});await garde(ecrit);
  for(;;){const q=await dis({...base,texte:p('À toi de remplir. Ton nom, ton métier, ton motif.'),boutons:["C'est fini",'Effacer']});if(q===0)break;g.clearRect(0,0,E.width,E.height);}
  o.remove();consigne();f.zoome(.5,.5,1);const png=await garde(compose(f.copie,E)),sauve=await garde(enregistreur());
  // la fiche finie, recto et verso côte à côte
  const url=URL.createObjectURL(png),moitie=x=>{const d=h('div','finie');const i=new Image();i.alt='Ta fiche, recto et verso';i.src=url;d.append(i);if(x)d.style.clipPath=x;P.append(d);return d;};P.replaceChildren();const une=moitie();une.animate([{opacity:0,transform:'translate(-50%,-50%) scale(.96)'},{opacity:1,transform:'translate(-50%,-50%)'}],{duration:500});son.papier();
  for(;;){const B=[...(sauve?['Garder ma fiche']:[]),'La déchirer'];const q=await dis({...base,texte:p('Elle est à toi. Personne d\'autre ne l\'a vue.'),boutons:B});if(B[q].startsWith('Garder')){try{await sauve(png,'ma-fiche.png');}catch(e){}return fin(true);}
    une.remove();son.papier();setTimeout(()=>son.papier(),130);for(const [s,x,r] of [['polygon(0 0,51% 0,48% 18%,52% 37%,47% 58%,51% 79%,49% 100%,0 100%)','-34%','-13deg'],['polygon(100% 0,51% 0,48% 18%,52% 37%,47% 58%,51% 79%,49% 100%,100% 100%)','34%','12deg']])moitie(s).animate([{translate:'0 0',rotate:'0deg',opacity:1},{translate:`${x} 70%`,rotate:r,opacity:0}],{duration:1300,easing:'cubic-bezier(.5,0,.9,.6)',fill:'forwards'});await attend(1350);return fin(true);}
};
function fichier(){return garde(new Promise(r=>{const i=h('input');i.type='file';i.accept='image/*';i.onchange=()=>{const f=i.files[0];if(!f)return r(null);const u=URL.createObjectURL(f),m=new Image();m.onload=()=>{const k=Math.min(1,1200/Math.max(m.width,m.height)),c=h('canvas');c.width=m.width*k;c.height=m.height*k;c.getContext('2d').drawImage(m,0,0,c.width,c.height);URL.revokeObjectURL(u);r(c);};m.onerror=()=>r(null);m.src=u;};i.oncancel=()=>r(null);i.click();}));}
// la fiche complète, recto et verso côte à côte
// un tirage de 1894 n'est jamais net jusqu'au bord : il jaunit, il s'use, il prend la poussière
function bords(g,X,Y,l,t){g.save();g.beginPath();g.rect(X,Y,l,t);g.clip();g.globalCompositeOperation='soft-light';for(const [a,b,c,d] of [[X,0,X+l*.16,0],[X+l,0,X+l*.86,0],[0,Y,0,Y+t*.1],[0,Y+t,0,Y+t*.9]]){const q=g.createLinearGradient(a,b,c,d);q.addColorStop(0,'rgba(240,215,160,.55)');q.addColorStop(1,'rgba(240,215,160,0)');g.fillStyle=q;g.fillRect(X,Y,l,t);}
  g.globalCompositeOperation='source-over';let s=7;const u=()=>(s=s*16807%2147483647)/2147483647;for(let i=0;i<46;i++){g.fillStyle=`rgba(236,218,180,${.10+u()*.35})`;g.beginPath();g.ellipse(X+u()*l,Y+u()*t,.5+u()*1.5,.5+u()*1.1,u()*3,0,7);g.fill();}
  g.strokeStyle='rgba(60,42,28,.5)';g.lineWidth=1.4;g.strokeRect(X+.7,Y+.7,l-1.4,t-1.4);g.restore();}
async function compose(photo,encre){const [a,b]=await images('vierge_r','feneon_v'),w=760,H=Math.round(w*a.height/a.width),c=h('canvas');c.width=w*2+24;c.height=H;const g=c.getContext('2d');g.fillStyle='#000';g.fillRect(0,0,c.width,c.height);g.drawImage(a,0,0,w,H);const q=(x,y,l,t)=>[x*w,y*H,l*w,t*H];const [X,Y,l,t]=q(...CARTES.toi.vue),ch=photo.width*t/l;g.drawImage(photo,0,(photo.height-ch)*.3,photo.width,ch,X,Y,l,t);bords(g,X,Y,l,t);g.drawImage(b,w+24,0,w,H);g.drawImage(encre,w+24,0,w,H);return new Promise(r=>c.toBlob(r,'image/png'));}
async function enregistreur(){
  if(window.claude?.use){const d=await Promise.race([window.claude.use('downloads').catch(()=>null),new Promise(r=>setTimeout(()=>r(null),4000))]);return d?(b,n)=>d.save({filename:n,data:b}):null;}
  return async(b,n)=>{const a=h('a');a.href=URL.createObjectURL(b);a.download=n;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),9000);};}
async function fin(assis){
  consigne();P.replaceChildren();const C=chambre(false),I=await image('chaise');let t=0;boucle(dt=>{t+=dt;V.vue(I,[.04,.05,.92,.92],[0,0,0,1],{lum:mix(1,.5,lisse(t/6))});});
  const q=await dis({nom:'',date:'',titre:assis?'Au suivant':'Tu as refusé',texte:p(...(assis?['Tu as pu choisir ta tête, ton motif, et ce que ta fiche devient. Eux, non.']:['Tu as le choix. Eux ne l\'avaient pas.']),'La loi qui nomme les anarchistes n\'a été abrogée qu\'en 1992. Le délit d\'association de malfaiteurs, lui, existe toujours.'),boutons:['Revoir les visages','Lire les repères','Recommencer']});
  if(q===2)return joue(0);if(q===0)return joue(NOMS.indexOf('mur'));ouvre('reperes');return fin(assis);
}

// ================================================================ le déroulé
const NOMS=['titre','bertillon','ravachol','mathieu','ricken','reclus','clotilde','rafles','feneon','juillet','proces','mur','atoi'];
const AVANT={titre:['bertillon_face','poire0','poire1','cuvette'],bertillon:['h_ravachol_r','h_ravachol_v'],ravachol:['mathieu_va','mathieu_vb','crayon'],mathieu:['ricken_r','schouppe_v'],ricken:['doc_bombe','chaise','reclus_r'],reclus:['clotilde_r','clotilde_v','clotilde_b','plume'],clotilde:['doc_terminus','h_henry_v','cazal_r','cazal_v'],rafles:['feneon_r','feneon_v'],feneon:['doc_carnot','juillet'],juillet:['feneon_r','mur'],proces:['mur','motifs'],mur:['doc_bordereau','chaise'],atoi:[]};
async function joue(i){
  if(i>=NOMS.length)i=0;jeton++;const j=jeton,n=NOMS[i];numero=i;vide();$('#haut .nomj').classList.toggle('vu',i>0);$('#bpasse').textContent=i===NOMS.length-1?'Rejouer':'Passer';
  try{history.replaceState(null,'','#'+n);}catch(e){}
  setTimeout(()=>{if(j===jeton)AVANT[n].forEach(image);},1500);
  try{await S[n]();}catch(e){console.error(e);if(j===jeton){consigne('Une image n\'est pas arrivée. Appuie sur Passer.');}return;}
  if(j===jeton)joue(i+1);
}
P.addEventListener('contextmenu',e=>e.preventDefault());
if(/hadrienbasch\.com$/.test(location.hostname)){const a=h('a');a.href='../archives/';a.textContent='Retour';$('#haut .vide').after(a);}
$('#bpasse').onclick=e=>{eveille();e.currentTarget.blur();joue(numero+1);};
let muet=false;$('#bson').onclick=e=>{eveille();muet=!muet;coupe(muet);e.currentTarget.textContent=muet?'Son coupé':'Son';e.currentTarget.setAttribute('aria-pressed',String(!muet));};
const ouvre=id=>{const d=$('#'+id);if(!d.open)d.showModal();d.scrollTop=0;};
import('./textes.js').then(m=>{for(const [id,b,x] of [['reperes','brep',m.reperes],['sources','bsrc',m.sources]]){const d=$('#'+id);d.innerHTML='<button class="ferme" type="button">Fermer</button>'+insec(x);$('.ferme',d).onclick=()=>d.close();$('#'+b).onclick=e=>{e.currentTarget.blur();ouvre(id);};}});

try{V=new Verre();}catch(e){dis({date:'',titre:'Le Fichier',texte:p('Ton navigateur bloque l\'affichage 3D (WebGL), et tout le jeu passe par là. Essaie avec un autre navigateur.')});}
if(V){window.LF={joue,NOMS,V,S};const depart=d=>{const q=Q.get('scene'),i=NOMS.indexOf(d?.n||(q&&isNaN(q)?q:'')||location.hash.slice(1));joue(q&&!isNaN(q)?+q:Math.max(0,i));};window.claude?.hot?.snapshot?.(()=>({n:NOMS[numero]}));window.claude?.hot?.ready?window.claude.hot.ready(depart):depart(window.claude?.hot?.data);}
