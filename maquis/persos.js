// Personnages : pieces modelisees dans Blender avec la skill (modeles/persos.glb), assemblees en squelette
// et animees ici a la main (marche, course, accroupi, porter, abattre, viser, tomber).
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

const PIECES={};
export async function chargerPersos(b64){
  const s=atob(b64); const u=new Uint8Array(s.length); for(let i=0;i<s.length;i++) u[i]=s.charCodeAt(i);
  const g=await new GLTFLoader().parseAsync(u.buffer,'');
  for(const n of g.scene.children) PIECES[n.name]=n;
  return PIECES;
}

// palettes : maquisards disparates (vetements civils), soldats en feldgrau
const MAQUIS=[
  {Veste:0x5b4a3a,Pantalon:0x3f3a33,Echarpe:0x8a3b2e,Coiffe:0x1e1e22,Cheveux:0x2b2119,coiffe:'Beret'},
  {Veste:0x3e4a55,Pantalon:0x4a4238,Echarpe:0xc9b48a,Coiffe:0x2a2a2a,Cheveux:0x5a4128,coiffe:'Cheveux'},
  {Veste:0x6b5a3d,Pantalon:0x2f3236,Echarpe:0x3c5a6b,Coiffe:0x3a2f28,Cheveux:0x1e1a16,coiffe:'Beret'},
  {Veste:0x4c4f3c,Pantalon:0x3b352d,Echarpe:0x9b6b2e,Coiffe:0x222,Cheveux:0x6b4a2a,coiffe:'Cheveux'},
  {Veste:0x7a6248,Pantalon:0x40403a,Echarpe:0x6b2e2e,Coiffe:0x1b1b1b,Cheveux:0x2a2018,coiffe:'Beret'},
];
const SOLDAT={Veste:0x5e6350,Pantalon:0x55594a,Casque:0x4a5140,Chaussure:0x1c1a18,coiffe:'Casque'};
const BASE={Yeux:0x17120e,Peau:0xc69c7b,Chaussure:0x2a2420,Toile:0x6e6650,Bois:0x6b4a2e,Metal:0x3a3d40,Cheveux:0x2b2119};

const cacheMat=new Map();
function mat(nom,couleur,fog){
  const k=nom+couleur; if(cacheMat.has(k)) return cacheMat.get(k);
  const m=fog(new THREE.MeshStandardMaterial({color:couleur,roughness:nom==='Metal'?0.5:0.95,metalness:nom==='Metal'?0.4:0,flatShading:true}));
  cacheMat.set(k,m); return m;
}
function piece(nom,pal,fog){
  const src=PIECES[nom]; if(!src) return new THREE.Group();
  const n=src.clone(true); n.position.set(0,0,0); n.rotation.set(0,0,0);
  n.traverse(o=>{ if(o.isMesh){ const mn=o.material.name; o.material=mat(mn, pal[mn]??BASE[mn]??0x777777, fog); o.castShadow=true; o.receiveShadow=true; } });
  return n;
}
function pivot(parent,pos,enfant){ const p=new THREE.Group(); p.position.set(...pos); if(enfant) p.add(enfant); parent.add(p); return p; }

// type : 'maquis' (avec un numero de palette) ou 'soldat'
export function creerPerso(type,num,fog){
  const pal=type==='soldat'?SOLDAT:MAQUIS[num%MAQUIS.length];
  const r=new THREE.Group();
  const corps=new THREE.Group(); r.add(corps);
  const hanches=pivot(corps,[0,0.95,0]);
  hanches.add(piece('Bassin',pal,fog));
  if(type==='soldat') hanches.add(piece('Manteau',pal,fog));
  const torse=pivot(hanches,[0,0,0],piece('Torse',pal,fog));
  const tete=pivot(torse,[0,0.56,0],piece('Tete',pal,fog));
  tete.add(piece(pal.coiffe,pal,fog));
  if(type!=='soldat'){ pivot(torse,[0,0.56,0],piece('Echarpe',pal,fog)); torse.add(piece('Sac',pal,fog)); }
  const bras=[], avb=[], cui=[], tib=[];
  for(const [i,s] of [[0,-1],[1,1]]){
    const b=pivot(torse,[s*0.21,0.50,0],piece(s<0?'BrasG':'BrasD',pal,fog)); bras.push(b);
    avb.push(pivot(b,[0,-0.30,0],piece(s<0?'AvantBrasG':'AvantBrasD',pal,fog)));
    const c=pivot(hanches,[s*0.10,0,0],piece(s<0?'CuisseG':'CuisseD',pal,fog)); cui.push(c);
    tib.push(pivot(c,[0,-0.45,0],piece(s<0?'TibiaG':'TibiaD',pal,fog)));
  }
  // accessoires dans la main droite (avant-bras d'indice 1)
  const main=pivot(avb[1],[0,-0.31,0]);
  const hache=piece('Hache',pal,fog); hache.rotation.set(Math.PI/2,0,0); hache.position.set(0,0,-0.05); hache.visible=false; main.add(hache);
  const fusil=piece('Fusil',pal,fog); fusil.rotation.set(Math.PI/2,0,0); fusil.position.set(0,0,0.04); fusil.visible=false; main.add(fusil);   // dans l'axe de l'avant-bras
  const fusilDos=piece('Fusil',pal,fog); fusilDos.rotation.set(-Math.PI/2+0.25,0,0.35); fusilDos.position.set(0.05,0.32,0.17); fusilDos.visible=type==='soldat'; torse.add(fusilDos);   // a l'epaule
  r.userData.os={corps,hanches,torse,tete,bras,avb,cui,tib,hache,fusil,fusilDos};
  r.userData.ph=Math.random()*6; r.userData.type=type;
  return r;
}

// etat : 'repos'|'marche'|'course'|'accroupi'|'porte_rondin'|'porte_caisse'|'abattre'|'viser'|'mort'
export function animer(p,etat,dt,vitesse=0){
  const o=p.userData.os; if(!o) return;
  const u=p.userData;
  const cadence=etat==='course'?11:(etat==='repos'||etat==='abattre'||etat==='viser'||etat==='mort')?0:7.5;
  u.ph+=dt*(cadence? cadence*Math.min(1.4,Math.max(0.5,vitesse/3.5)) : 0);
  u.t=(u.t||0)+dt;
  const s=Math.sin(u.ph), c=Math.cos(u.ph);
  // pose de base
  let hy=0.95, tx=0, ty=0, bx=[0,0], bz=[0.08,-0.08], ax=[0,0], cx=[0,0], kx=[0,0], tete=0;
  if(etat==='marche'||etat==='porte_rondin'||etat==='porte_caisse'){
    cx=[-s*0.5, s*0.5]; kx=[Math.max(0,-c)*0.7, Math.max(0,c)*0.7]; bx=[s*0.45,-s*0.45]; ax=[-0.25,-0.25]; hy=0.95-Math.abs(c)*0.025; tx=0.05;
  } else if(etat==='course'){
    cx=[-s*0.8, s*0.8]; kx=[Math.max(0,-c)*1.3+0.2, Math.max(0,c)*1.3+0.2]; bx=[s*0.9,-s*0.9]; ax=[-1.2,-1.2]; hy=0.93-Math.abs(c)*0.05; tx=0.22;
  } else if(etat==='accroupi'){
    const m=vitesse>0.3; cx=[-1.15+(m?-s*0.25:0), -1.15+(m?s*0.25:0)]; kx=[1.9,1.9]; hy=0.55; tx=0.35; bx=[-0.4,-0.4]; ax=[-0.6,-0.6];
  } else if(etat==='repos'){
    tx=Math.sin(u.t*1.6)*0.012; bx=[0.04,-0.04];
  }
  if(etat==='porte_rondin'){ bx=[-2.7,-2.6]; ax=[-1.2,-1.3]; bz=[0.25,-0.25]; }
  if(etat==='porte_caisse'){ bx=[-1.0,-1.0]; ax=[-0.9,-0.9]; tx=0.12; }
  if(etat==='abattre'){ const a=(u.t*1.6)%1; const k=a<0.55? a/0.55 : 1-(a-0.55)/0.45*1.0; const leve=-2.8*(1-k)-0.3; bx=[leve+0.2,leve]; ax=[-0.3,-0.3]; bz=[0.35,-0.35]; tx=0.25*k; cx=[-0.25,0.15]; kx=[0.3,0.3]; }
  if(etat==='viser'){ bx=[-1.35,-1.45]; ax=[-0.25,-0.05]; bz=[0.45,0.1]; tete=0.05; cx=[-0.25,0.2]; kx=[0.25,0.1]; }
  // application, avec lissage pour des transitions douces
  const L=(obj,ax_,v,k=12)=>{ obj.rotation[ax_]+= (v-obj.rotation[ax_])*Math.min(1,dt*k); };
  o.hanches.position.y+= (hy-o.hanches.position.y)*Math.min(1,dt*10);
  L(o.torse,'x',tx); L(o.tete,'x',tete);
  for(let i=0;i<2;i++){ L(o.bras[i],'x',bx[i]); L(o.bras[i],'z',bz[i]); L(o.avb[i],'x',ax[i]); L(o.cui[i],'x',cx[i]); L(o.tib[i],'x',kx[i]); }
  o.hache.visible=etat==='abattre';
  o.fusil.visible=etat==='viser'; o.fusilDos.visible=u.type==='soldat' && etat!=='viser';
  L(o.corps,'x',etat==='mort'?-1.5:0,5); o.corps.position.y+= ((etat==='mort'?0.25:0)-o.corps.position.y)*Math.min(1,dt*5);
}
