import * as THREE from 'three';

// =====================================================================
//  MAQUIS - proto du lot 1, jouable seul ou a plusieurs
//  Mecanique A : la radio, trois feux, l'avion, les conteneurs.
//  Mecanique B : le camp, bati de jour avec ce qu'on a rapporte, a deux, et ca fait du bruit.
//  Boucle : radio -> nuit (parachutage) -> aube -> jour (chantier, mouchard) -> bilan -> nuit suivante.
//
//  Reseau : un joueur est l'hote (le plus petit identifiant de la salle). Lui seul fait evoluer le monde
//  et le diffuse ; les autres envoient leurs actions. Seul, on est son propre hote et des camarades
//  simules completent le groupe a trois. Rien de ce qui arrive du reseau n'est du HTML.
// =====================================================================

import { TB64, TINFO, ARB64 } from './terrain_b64.js';
import { TEMPS, NEIGE, FONDU, chargerArbres, chargerCamp, TEX_POINT, HAUT_REF, herbe, fleurs, pieds, brume, neige, feu, flammeTorche, fumee, empreintes, ciel, postprod } from './decor.js';
import { chargerPersos, creerPerso, animer } from './persos.js';
import ARBRES_GLB from './modeles/arbres_glb.js';
import ARBRES_LOD_GLB from './modeles/arbres_lod_glb.js';
import PERSOS_GLB from './modeles/persos_glb.js';
import CAMP_GLB from './modeles/camp_glb.js';
import TORCHE_GLB from './modeles/torche_glb.js';
import MAINS_GLB from './modeles/mains_glb.js';
import LAMPE_GLB from './modeles/lampe_glb.js';
const TER = TINFO;
const _bin = atob(TB64);
const _u8 = new Uint8Array(_bin.length);
for (let i=0;i<_bin.length;i++) _u8[i] = _bin.charCodeAt(i);
const TBUF = new Uint16Array(_u8.buffer);
const TN = TER.n, TSPAN = TER.taille_m, TRANGE = TER.alt_max - TER.alt_min;

// ---- reglages ----
const R = {
  dureeJour: 420, vieTraces: 240, mouchardA: 0.45, couvert: 4.8,
  placesCabane: 10, placesAbri: 4, arrivants: 8, bois: 6,
  rondinsParArbre: 3, dureeAbattage: 4.0, portee: 9,
  bruitAbattre: 8,
  patrouilles: false,      // pas de patrouilles allemandes pour l'instant (elles viendront plus tard) : passer a true pour les remettre
 bruitPoseLourde: 7,
  mains: false,           // mains en vue subjective : coupees pour l'instant (modele a refaire)
  groupe: 3,              // taille du groupe : les camarades simules completent jusqu'a ce nombre
};

// ---- hasard reproductible : tous les joueurs ont la meme foret ----
function mulberry32(a){ return function(){ a|=0; a=a+0x6D2B79F5|0; let t=Math.imul(a^a>>>15,1|a); t=t+Math.imul(t^t>>>7,61|t)^t; return ((t^t>>>14)>>>0)/4294967296; }; }
const ALEA = mulberry32(1944);

// ============ palette, ambiances ============
const C = { sol:0x2f3a2a, roche:0x4a4a44, sapin:[0x1d2c28,0x23382f,0x2b4238], feu:0xff8b3d,
  bois:0x2a2118, rondin:0x5a4632, toile:0xcfc6ad, toileNuit:0x6b6450 };
const AMB = {
  nuit:{ astre:0xb4ccff, astreI:1.45, hemiC:0x4a5c8a, hemiS:0x3c4860, hemiI:1.05, cielBas:0x46557a, cielHaut:0x0f1734, etoiles:1,
         ramp:[0x27333f,0x3d4a5c,0x6e6a78,0x9a8a92], fill:0x3a4c78, soleilFog:0x5a6890, dens:0.0062, expo:1.38 },
  jour:{ astre:0xffdcb8, astreI:3.4, hemiC:0xb4c6dc, hemiS:0x8a909a, hemiI:1.25, cielBas:0xe6dccf, cielHaut:0x7f97b4, etoiles:0,
         ramp:[0x8a96a0,0xa9b3bb,0xc9cdd0,0xe4ddd4], fill:0x2a3038, soleilFog:0xf3dcc2, dens:0.0026, expo:1.0 },
};

const scene = new THREE.Scene();
scene.fog = new THREE.FogExp2(0x1b2947, 0.00001);
const renderer = new THREE.WebGLRenderer({antialias:true, powerPreference:'high-performance', preserveDrawingBuffer:/[?&](fixe|test|capture)/.test(location.search)});
const PIX_MAX=3.4e6;   // plafond de pixels rendus : au-dela, les cibles MSAA de la post-production peuvent echouer en silence (ecran noir) sur certaines cartes
const ratioMax=()=>Math.max(0.5,Math.min(devicePixelRatio,1.75,Math.sqrt(PIX_MAX/Math.max(1,innerWidth*innerHeight))));
renderer.setPixelRatio(ratioMax());
renderer.setSize(innerWidth, innerHeight);
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.55;
document.body.appendChild(renderer.domElement);
const cam = new THREE.PerspectiveCamera(72, innerWidth/innerHeight, 0.1, 4000);
addEventListener('resize', ()=>{cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight); if(typeof RES!=='undefined'){ RES.max=ratioMax(); RES.r=Math.min(RES.r,RES.max); appliquerResolution(); } });

// ============ brouillard stratifie ============
THREE.ShaderChunk.fog_pars_fragment = `
#ifdef USE_FOG
  uniform vec3 fogColor; varying vec3 vFogWorldPos; varying float vFogDepth;
  uniform vec3 uRamp0; uniform vec3 uRamp1; uniform vec3 uRamp2; uniform vec3 uRamp3;
  uniform float uD1; uniform float uD2; uniform float uD3;
  uniform vec3 uFill; uniform vec3 uSunDir; uniform vec3 uSunFog; uniform float uSunPow;
  uniform float uFogDensite; uniform float uFogSol; uniform float uFogHauteur; uniform vec3 uCamPos;
#endif`;
THREE.ShaderChunk.fog_fragment = `
#ifdef USE_FOG
  float d = vFogDepth;
  vec3 teinte = mix(uRamp0, uRamp1, smoothstep(0.0, uD1, d));
  teinte = mix(teinte, uRamp2, smoothstep(uD1, uD2, d));
  teinte = mix(teinte, uRamp3, smoothstep(uD2, uD3, d));
  vec3 vue = normalize(vFogWorldPos - uCamPos);
  float versSoleil = max(dot(vue, normalize(uSunDir)), 0.0);
  teinte = mix(teinte, uSunFog, pow(versSoleil, uSunPow) * 0.65);
  float hauteur = exp(-max(vFogWorldPos.y - uFogSol, 0.0) / uFogHauteur);
  float f = 1.0 - exp(-uFogDensite * d * mix(0.35, 1.0, hauteur));
  gl_FragColor.rgb = mix(gl_FragColor.rgb, teinte, clamp(f, 0.0, 1.0));
#endif`;
THREE.ShaderChunk.fog_pars_vertex = `
#ifdef USE_FOG
  varying vec3 vFogWorldPos; varying float vFogDepth;
#endif`;
THREE.ShaderChunk.fog_vertex = `
#ifdef USE_FOG
  vFogDepth = -mvPosition.z; vFogWorldPos = (modelMatrix * vec4(transformed, 1.0)).xyz;
#endif`;
const FOG = {
  uRamp0:{value:new THREE.Color()}, uRamp1:{value:new THREE.Color()}, uRamp2:{value:new THREE.Color()}, uRamp3:{value:new THREE.Color()},
  uD1:{value:70}, uD2:{value:240}, uD3:{value:700},
  uSunDir:{value:new THREE.Vector3(-0.6,0.25,0.75).normalize()}, uSunFog:{value:new THREE.Color()}, uSunPow:{value:5.0},
  uFill:{value:new THREE.Color()}, uFogDensite:{value:0.0017}, uFogSol:{value:0}, uFogHauteur:{value:120}, uCamPos:{value:new THREE.Vector3()}
};
function brancherFog(m){ m.fog=true; m.onBeforeCompile=(sh)=>{ Object.assign(sh.uniforms, FOG); }; m.customProgramCacheKey=()=>'fogramp'; return m; }

// ============ ciel, astre ============
const SKY=ciel(scene); const CIEL=SKY.U;
const astre = new THREE.DirectionalLight(0xffffff, 2);
astre.castShadow=true; astre.shadow.mapSize.set(4096,4096); astre.shadow.bias=-0.0004; astre.shadow.normalBias=0.04;
{ const s=astre.shadow.camera; s.left=-80;s.right=80;s.top=80;s.bottom=-80;s.near=1;s.far=1400; s.updateProjectionMatrix(); }
scene.add(astre);
const hemi = new THREE.HemisphereLight(0xffffff, 0x000000, 1); scene.add(hemi);
let ambianceCourante='';
function ambiance(nom){
  if(ambianceCourante===nom) return;
  ambianceCourante=nom; _kCiel=-1; const a=AMB[nom];
  astre.color.set(a.astre); astre.intensity=a.astreI; hemi.color.set(a.hemiC); hemi.groundColor.set(a.hemiS); hemi.intensity=a.hemiI;
  CIEL.a.value.set(a.cielBas); CIEL.b.value.set(a.cielHaut); CIEL.et.value=a.etoiles; CIEL.nuit.value=nom==='nuit'?1:0;
  if(typeof BRUME!=='undefined') BRUME.uCouleur.value.set(nom==='nuit'?0x9aa8c4:0xe4e6ea);
  for(let i=0;i<4;i++) FOG['uRamp'+i].value.set(a.ramp[i]);
  FOG.uFill.value.set(a.fill); FOG.uSunFog.value.set(a.soleilFog); FOG.uFogDensite.value=a.dens; renderer.toneMappingExposure=a.expo;
  matToile.color.set(nom==='jour'?C.toile:C.toileNuit);
}

// ============ arbres reels : lus avant le terrain (ils decident de la couleur du sol) ============
const ARBRES_DATA=(()=>{ const raw=atob(ARB64); const u8=new Uint8Array(raw.length); for(let i=0;i<raw.length;i++) u8[i]=raw.charCodeAt(i); const A=new Int16Array(u8.buffer); const out=[]; for(let i=0;i<A.length;i+=3) out.push([A[i]/10,A[i+1]/10,A[i+2]/10]); return out; })();
const DENS=new Map(); for(const [x,z] of ARBRES_DATA){ const k=Math.floor(x/6)+','+Math.floor(z/6); DENS.set(k,(DENS.get(k)||0)+1); }
function foret(x,z){ let n=0; const cx=Math.floor(x/6), cz=Math.floor(z/6); for(let i=-1;i<=1;i++) for(let j=-1;j<=1;j++) n+=(DENS.get((cx+i)+','+(cz+j))||0)*(i||j?0.6:1); return Math.min(1,n/3.2); }
// ============ terrain ============
// carte compacte : 500 m a la lisiere ouest de la prairie de Darbounouse (LiDAR HD + BD TOPO, rien d'invente)
const SZ=TSPAN, SEG=TN-1, BORD=TSPAN/2-3;
// zone jouable resserree autour du camp et du pre : moins de vide a remplir, plus de detail la ou l'on joue
const DZ  ={x:TER.pre[0],  z:TER.pre[1],  r:Math.min(60,TER.pre_r||40)};
const CAMP={x:TER.camp[0], z:TER.camp[1], r:12};
const JEU={x:Math.max(-BORD+180,Math.min(BORD-180,(CAMP.x+DZ.x)/2)), z:Math.max(-BORD+180,Math.min(BORD-180,(CAMP.z+DZ.z)/2)), demi:180};
function plat(x,z,c){ const d=Math.hypot(x-c.x,z-c.z); return Math.max(0, 1-Math.pow(d/c.r,2.6)); }
function Hbrut(x,z){
  let u=(x+TSPAN/2)/TSPAN*(TN-1), v=(z+TSPAN/2)/TSPAN*(TN-1);
  u=Math.max(0,Math.min(TN-1.001,u)); v=Math.max(0,Math.min(TN-1.001,v));
  const i=u|0, j=v|0, fu=u-i, fv=v-j, g=(a,b)=>TBUF[b*TN+a];
  const a0=g(i,j)*(1-fu)+g(i+1,j)*fu, a1=g(i,j+1)*(1-fu)+g(i+1,j+1)*fu;
  return (a0*(1-fv)+a1*fv)/65535*TRANGE;
}
function H(x,z){
  let h=Hbrut(x,z);
  const ext=Math.max(Math.abs(x),Math.abs(z))-TSPAN/2; if(ext>0) h+=ext*0.08;
  const pc=plat(x,z,CAMP); if(pc>0) h=h*(1-pc*0.9)+Hbrut(CAMP.x,CAMP.z)*pc*0.9;
  return h;
}
// le chemin forestier (patrouilles) et le sentier du camp, tires de la BD TOPO
function distPoly(x,z,poly){ let best=1e9; for(let i=0;i<poly.length-1;i++){ const [ax,az]=poly[i],[bx,bz]=poly[i+1]; const vx=bx-ax,vz=bz-az; const l2=vx*vx+vz*vz||1; let t=((x-ax)*vx+(z-az)*vz)/l2; t=Math.max(0,Math.min(1,t)); best=Math.min(best,Math.hypot(x-ax-vx*t,z-az-vz*t)); } return best; }
const CHEMINS=(TER.chemins||[]), SENTIERS=(TER.sentiers||[]);
// ---- la cabane dans les bois : une foret plus dense autour du camp (du bois a abattre, c'est le but) ----
// Ajoutees a la fin de la liste : les arbres reels gardent leur numero. Elles laissent le sentier vers le pre, les chemins et les pentes raides.
{
  const rnd=mulberry32(4411), bosquet=(x,z)=>{ const q=Math.sin(x*0.071+1.3)*Math.sin(z*0.083+0.4)+Math.sin((x+z)*0.043)*0.6; return 0.55+0.45*Math.max(-1,Math.min(1,q)); };
  const pris=new Map(); const ajout=(x,z)=>{ const k=Math.floor(x/4)+','+Math.floor(z/4); if(!pris.has(k)) pris.set(k,[]); pris.get(k).push([x,z]); };
  const libre=(x,z,d)=>{ const cx=Math.floor(x/4), cz=Math.floor(z/4); for(let i=-1;i<=1;i++) for(let k=-1;k<=1;k++){ const l=pris.get((cx+i)+','+(cz+k)); if(l) for(const [a,b] of l) if((a-x)**2+(b-z)**2<d*d) return false; } return true; };
  for(const [x,z] of ARBRES_DATA) ajout(x,z);
  const ux=DZ.x-CAMP.x, uz=DZ.z-CAMP.z, ul=Math.hypot(ux,uz); let n=0;
  for(let i=0;i<30000 && n<520;i++){
    const ang=rnd()*6.2832, r=15+Math.sqrt(rnd())*68, x=CAMP.x+Math.cos(ang)*r, z=CAMP.z+Math.sin(ang)*r;
    if(rnd()>(r<45?1:1-(r-45)/40)*bosquet(x,z)) continue;              // dense pres de la cabane, rejoint la foret d'origine vers 85 m
    const t=((x-CAMP.x)*ux+(z-CAMP.z)*uz)/(ul*ul), dl=Math.abs((x-CAMP.x)*uz-(z-CAMP.z)*ux)/ul; if(t>0&&t<0.6&&dl<3) continue;
    if(CHEMINS.some(c=>distPoly(x,z,c)<4)||SENTIERS.some(c=>distPoly(x,z,c)<3)) continue;
    if(Math.abs(H(x+2,z)-H(x-2,z))>2.2||Math.abs(H(x,z+2)-H(x,z-2))>2.2) continue;
    if(!libre(x,z,3.4)) continue;
    ajout(x,z); ARBRES_DATA.push([x,z,12+rnd()*rnd()*16]); DENS.set(Math.floor(x/6)+','+Math.floor(z/6),(DENS.get(Math.floor(x/6)+','+Math.floor(z/6))||0)+1); n++; }
}
const TUILES_SOL=[];
{
  const g=new THREE.PlaneGeometry(SZ+360,SZ+360,560,560); g.rotateX(-Math.PI/2);   // 1,6 m par maille
  const p=g.attributes.position; const col=[];
  for(let i=0;i<p.count;i++){
    const x=p.getX(i), z=p.getZ(i), y=H(x,z); p.setY(i,y);
    // prairie doree, sous-bois sombre d'aiguilles, roche sur les pentes fortes
    const f=foret(x,z); const bruit=(Math.sin(x*0.31+z*0.17)*Math.sin(x*0.07-z*0.23))*0.5+0.5;
    // novembre 1943 : la neige couvre le pre, le sous-bois n'en garde que des plaques
    const c=new THREE.Color(0xe6ecf2).lerp(new THREE.Color(0xd6dde6),bruit*0.6).lerp(new THREE.Color(0x8a8f86).lerp(new THREE.Color(0xdfe5ec),bruit>0.45?0.75:0.15),f);
    const hx=(H(x+1,z)-H(x-1,z))/2, hz=(H(x,z+1)-H(x,z-1))/2; const pente=Math.hypot(hx,hz);
    if(pente>0.7) c.lerp(new THREE.Color(0x77736a),Math.min(1,(pente-0.7)*2.5));
    let dc=1e9; for(const p of CHEMINS) dc=Math.min(dc,distPoly(x,z,p)); let ds=1e9; for(const p of SENTIERS) ds=Math.min(ds,distPoly(x,z,p));
    if(dc<2.2) c.lerp(new THREE.Color(0xb8b6b0),0.55*(1-dc/2.2)); else if(ds<1.2) c.lerp(new THREE.Color(0xaeb0ae),0.5*(1-ds/1.2));
    col.push(c.r,c.g,c.b);
  }
  g.setAttribute('color', new THREE.Float32BufferAttribute(col,3)); g.computeVertexNormals();
  const mt=new THREE.MeshStandardMaterial({vertexColors:true, roughness:1, metalness:0});
  mt.fog=true; mt.onBeforeCompile=(sh)=>{ Object.assign(sh.uniforms, FOG);
    // neige : rides de vent en relief (normale perturbee) et paillettes qui scintillent quand on bouge
    sh.fragmentShader=sh.fragmentShader.replace('void main() {',`
      float hS(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }
      float nS(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.0-2.0*f); return mix(mix(hS(i),hS(i+vec2(1,0)),f.x),mix(hS(i+vec2(0,1)),hS(i+vec2(1,1)),f.x),f.y); }
      float rides(vec2 p){ float w=nS(p*0.35); return sin(dot(p,vec2(0.82,0.57))*2.2+w*5.0)*0.5*w + nS(p*1.7)*0.35 + nS(p*5.0)*0.12; }
      void main() {`).replace('#include <normal_fragment_begin>',`#include <normal_fragment_begin>
      #ifdef USE_FOG
      { vec2 sp=vFogWorldPos.xz; float d=distance(vFogWorldPos,cameraPosition); float k=0.10*(1.0-smoothstep(25.0,70.0,d));
        float h0=rides(sp), gx=(rides(sp+vec2(0.06,0.0))-h0)/0.06, gz=(rides(sp+vec2(0.0,0.06))-h0)/0.06;
        normal=normalize(normal+(viewMatrix*vec4(-gx*k,0.0,-gz*k,0.0)).xyz); }
      #endif`).replace('#include <opaque_fragment>',`
      #ifdef USE_FOG
      { vec3 wp=vFogWorldPos; float d=distance(wp,cameraPosition); vec2 c=floor(wp.xz*22.0); float s=hS(c);
        vec3 v=normalize(cameraPosition-wp); float ph=dot(v,vec3(hS(c+3.1)-0.5,hS(c+7.7)-0.5,hS(c+1.3)-0.5))*60.0;
        vec2 fc=fract(wp.xz*22.0)-0.5+vec2(hS(c+5.3),hS(c+9.1))*0.5-0.25; float rond=1.0-smoothstep(0.05,0.13,length(fc)*(1.0+d*0.04));
        float sc=step(0.86,s)*rond*pow(max(0.0,sin(ph)),30.0)*(1.0-smoothstep(5.0,28.0,d));
        float lum=dot(outgoingLight,vec3(0.3,0.5,0.2));
        outgoingLight+=vec3(0.9,0.95,1.0)*sc*clamp(lum*2.2,0.0,1.6)*(0.4+0.6*vColor.b); }
      #endif
      #include <opaque_fragment>`).replace('#include <color_fragment>',`#include <color_fragment>
      #ifdef USE_FOG
        vec2 sp=vFogWorldPos.xz;
        float n1=fract(sin(dot(floor(sp*0.5),vec2(12.9898,78.233)))*43758.5453);
        float n2=sin(sp.x*0.21+sin(sp.y*0.13)*2.0)*sin(sp.y*0.17+sin(sp.x*0.11)*2.0);
        float n3=fract(sin(dot(floor(sp*2.3),vec2(39.3,11.7)))*24634.6345);
        diffuseColor.rgb*=0.86+0.16*n2+0.10*n1+0.06*n3;
      #endif`); };
  mt.customProgramCacheKey=()=>'sol';
  // le sol est decoupe en 8x8 tuiles qui partagent les memes sommets : le frustum culling n'envoie a la carte que celles qu'on voit
  const NT=8, GX=560, PAS=GX/NT, idx=g.index.array, pos=g.attributes.position; TUILES_SOL.length=0;
  for(let ty=0;ty<NT;ty++) for(let tx=0;tx<NT;tx++){
    const l=new Uint32Array(PAS*PAS*6); let k=0;
    for(let cy=ty*PAS;cy<(ty+1)*PAS;cy++) for(let cx=tx*PAS;cx<(tx+1)*PAS;cx++){ const o6=(cy*GX+cx)*6; for(let j=0;j<6;j++) l[k++]=idx[o6+j]; }
    const tg=new THREE.BufferGeometry(); for(const n of ['position','normal','uv','color']) tg.setAttribute(n,g.attributes[n]); tg.setIndex(new THREE.BufferAttribute(l,1));
    const bb=new THREE.Box3(); const v=new THREE.Vector3(); for(let i=0;i<l.length;i+=7) bb.expandByPoint(v.fromBufferAttribute(pos,l[i])); bb.expandByScalar(2);
    tg.boundingBox=bb; tg.boundingSphere=bb.getBoundingSphere(new THREE.Sphere());
    const o=new THREE.Mesh(tg,mt); o.receiveShadow=true; scene.add(o); TUILES_SOL.push(o); }
}

// ============ sapins (instances, abattables, identiques chez tous) ============
function mergeGeos(list){
  let np=0,ni=0; for(const g of list){ np+=g.attributes.position.count; ni+=g.index?g.index.count:0; }
  const pos=new Float32Array(np*3), nor=new Float32Array(np*3), idx=new Uint32Array(ni); let po=0,io=0,vo=0;
  for(const g of list){ pos.set(g.attributes.position.array,po*3); nor.set(g.attributes.normal.array,po*3);
    const ix=g.index.array; for(let i=0;i<ix.length;i++) idx[io+i]=ix[i]+vo; po+=g.attributes.position.count; io+=ix.length; vo=po; }
  const g=new THREE.BufferGeometry(); g.setAttribute('position',new THREE.BufferAttribute(pos,3)); g.setAttribute('normal',new THREE.BufferAttribute(nor,3)); g.setIndex(new THREE.BufferAttribute(idx,1)); return g;
}
function sapinGeo(){
  const gs=[]; for(const [h,r,y] of [[7,2.6,2.2],[5,2.0,5.4],[3.4,1.35,8.2]]){ const c=new THREE.ConeGeometry(r,h,7,1); c.translate(0,y,0); gs.push(c); }
  const tr=new THREE.CylinderGeometry(0.26,0.34,3.2,5); tr.translate(0,1.4,0); gs.push(tr);
  const g=mergeGeos(gs); g.computeVertexNormals(); return g;
}
const GEO_SAPIN=sapinGeo();
const MATS_SAPIN=C.sapin.map(c=>brancherFog(new THREE.MeshStandardMaterial({color:c, roughness:1, flatShading:true})));
const arbres=[];
const VARIANTES=await chargerArbres(ARBRES_GLB,FOG);
const RT0={};   // rayon du tronc au pied, par variante (mesure sur l'ecorce, avant mise a l'echelle)
for(const v in VARIANTES){ let r=0.25; for(const p of VARIANTES[v]){ if(!p.mat.userData.ecorce) continue; const pa=p.geo.attributes.position; let m=0; for(let i=0;i<pa.count;i++) if(pa.getY(i)<1.2) m=Math.max(m,Math.hypot(pa.getX(i),pa.getZ(i))); if(m>0.05) r=m; } RT0[v]=r; }
const VARIANTES_LOD=await chargerArbres(ARBRES_LOD_GLB,FOG);   // memes arbres a ~130 triangles (Blender), pour tout ce qui est au dela de CULL.lod metres
const INST={};   // variante -> {meshes:[InstancedMesh par materiau], n}
const TOUS={};   // variante -> [{x,z,a}] dans l'ordre d'origine (a = l'arbre jouable, ou null pour le decor lointain)
{
  const choix=[], mats={};
  const planter=(x,z,haut,jouable)=>{
    const ep=ALEA()<0.6;
    const v=ep?(haut<11?'Epicea_D':haut>31?'Epicea_C':(ALEA()<0.5?'Epicea_A':'Epicea_B')):(haut<12?'Sapin_D':haut>32?'Sapin_C':(ALEA()<0.5?'Sapin_A':'Sapin_B'));
    const s=Math.max(0.35,Math.min(1.6,haut/HAUT_REF[v])); const y=H(x,z);
    const m=new THREE.Matrix4().compose(new THREE.Vector3(x,y-0.3,z), new THREE.Quaternion().setFromEuler(new THREE.Euler((ALEA()-0.5)*0.05,ALEA()*6.28,(ALEA()-0.5)*0.05)), new THREE.Vector3(s*(0.9+ALEA()*0.2),s,s*(0.9+ALEA()*0.2)));
    (mats[v]=mats[v]||[]).push(m); (TOUS[v]=TOUS[v]||[]).push({x,z,a:null});
    if(jouable) arbres.push({id:arbres.length,x,z,y,r:Math.min(0.5+0.035*haut,1.5),haut:HAUT_REF[v]*s,rt:Math.max(0.12,Math.min(0.9,RT0[v]*s)),v,idx:mats[v].length-1,debout:true,mat:m}), TOUS[v][mats[v].length-1].a=arbres[arbres.length-1];
  };
  for(const [x,z,h] of ARBRES_DATA) planter(x,z,h,true);
  for(let i=0;i<1800;i++){ const ang=ALEA()*6.28, r=TSPAN/2+4+ALEA()*220; const x=Math.cos(ang)*r, z=Math.sin(ang)*r;
    if(Math.max(Math.abs(x),Math.abs(z))<TSPAN/2+3) continue; planter(x,z,14+ALEA()*14,false); }
  for(const v in mats){ INST[v]={meshes:VARIANTES[v].map(p=>{ const im=new THREE.InstancedMesh(p.geo,p.mat,mats[v].length); im.castShadow=true; im.receiveShadow=true;
      mats[v].forEach((m,i)=>im.setMatrixAt(i,m)); im.instanceMatrix.needsUpdate=true; im.frustumCulled=false; scene.add(im); return im; }), tout:Float32Array.from(mats[v].flatMap(m=>m.elements)),
    lod:VARIANTES_LOD[v].map(p=>{ const im=new THREE.InstancedMesh(p.geo,p.mat,mats[v].length); im.castShadow=false; im.receiveShadow=true; im.count=0; im.frustumCulled=false; scene.add(im); return im; })}; }
}
// Tri des instances : on ne garde dans la liste dessinee que les arbres proches ou dans le champ de la camera.
// Refait quand la camera a bouge de 5 m ou tourne de 7 degres, ou qu'un arbre tombe. Mesure : 4 M de triangles avant, voir MAQUIS.PERF.
const CULL={x:1e9,z:1e9,yaw:9,sale:true,actif:true,proche:130,loin:760,marge:0.3,lod:60};   // lod : au dela, l'arbre simplifie (sans ombre portee)
let ombreAJour=true;
function trierArbres(cam,force=false){
  { const dn=FOG.uFogDensite.value||0.0026, L=Math.min(760,Math.max(300,2.1/dn)), P=Math.min(130,Math.max(95,L*0.28)); if(Math.abs(L-CULL.loin)>12){ CULL.loin=L; CULL.proche=P; CULL.lod=Math.min(60,Math.max(44,0.3/dn)); CULL.sale=true; } }   // la nuit la brume est plus dense : on ne dessine pas ce qu'on ne voit pas
  if(!CULL.actif){ if(!CULL.tousVus){ for(const v in INST){ const T=TOUS[v], n=T.length; for(const im of INST[v].meshes){ im.instanceMatrix.array.set(INST[v].tout); im.count=n; im.instanceMatrix.needsUpdate=true; } for(const im of INST[v].lod) im.count=0; } CULL.tousVus=true; } return; }
  CULL.tousVus=false;
  const dir=new THREE.Vector3(); cam.getWorldDirection(dir); const yaw=Math.atan2(dir.x,dir.z), pitch=Math.asin(Math.max(-1,Math.min(1,dir.y)));
  const dx=cam.position.x-CULL.x, dz=cam.position.z-CULL.z, dy=Math.abs(((yaw-CULL.yaw+Math.PI*3)%(Math.PI*2))-Math.PI);
  if(!force && !CULL.sale && dx*dx+dz*dz<25 && dy<0.12) return;
  CULL.x=cam.position.x; CULL.z=cam.position.z; CULL.yaw=yaw; CULL.sale=false;
  const demi=Math.atan(Math.tan(cam.fov*Math.PI/360)*cam.aspect)+CULL.marge, regardeHaut=Math.abs(pitch)>0.6;
  const fx=dir.x, fz=dir.z, fl=Math.hypot(fx,fz)||1, ux=fx/fl, uz=fz/fl, cx=cam.position.x, cz=cam.position.z;
  const lod2=CULL.lod*CULL.lod;
  for(const v in INST){ const T=TOUS[v], src=INST[v].tout; let n=0;
    const meshes=INST[v].meshes, arrs=meshes.map(im=>im.instanceMatrix.array), loins=INST[v].lod, arrsL=loins.map(im=>im.instanceMatrix.array); let nl=0;
    for(let i=0;i<T.length;i++){ const t=T[i]; if(t.a && !t.a.debout) continue;
      const ex=t.x-cx, ez=t.z-cz, d2=ex*ex+ez*ez;
      if(d2>CULL.loin*CULL.loin) continue;
      if(d2>CULL.proche*CULL.proche && !(regardeHaut && d2<260*260)){ const d=Math.sqrt(d2); const c=(ex*ux+ez*uz)/d; if(c<Math.cos(Math.min(Math.PI,demi+Math.asin(Math.min(1,14/d))))) continue; }
      const o=i*16;
      if(d2>lod2){ const w=nl*16; for(const a of arrsL) for(let j=0;j<16;j++) a[w+j]=src[o+j]; nl++; }
      else { const w=n*16; for(const a of arrs) for(let j=0;j<16;j++) a[w+j]=src[o+j]; n++; } }
    for(const im of meshes){ im.count=n; im.instanceMatrix.needsUpdate=true; }
    for(const im of loins){ im.count=nl; im.instanceMatrix.needsUpdate=true; } }
  ombreAJour=true;
}
const CELL=8, GRILLE=new Map();
for(const a of arbres){ const k=Math.floor(a.x/CELL)+','+Math.floor(a.z/CELL); if(!GRILLE.has(k)) GRILLE.set(k,[]); GRILLE.get(k).push(a); }
function arbresPres(x,z,r){
  const out=[]; const n=Math.ceil(r/CELL), cx=Math.floor(x/CELL), cz=Math.floor(z/CELL);
  for(let i=-n;i<=n;i++) for(let j=-n;j<=n;j++){ const l=GRILLE.get((cx+i)+','+(cz+j)); if(l) for(const a of l) if(a.debout && (a.x-x)**2+(a.z-z)**2<r*r) out.push(a); }
  return out;
}
function bloqueFixe(x,z){ const cx=x-CAMP.x, cz=z-CAMP.z; if(Math.abs(cx)<4.0 && cz>-2.95 && cz<3.35) return true; for(const a of arbresPres(x,z,3.5)){ if((x-a.x)**2+(z-a.z)**2 < a.r*a.r) return true; } return false; }
// ---- collisions : des segments epais (rondins, pieces baties, tas) et le mobilier du camp. Reconstruits a chaque image : quelques dizaines de segments. ----
let OBST_STAT=[], OBST_DYN=[], OBST_V=-1; const GRID_O=new Map(), CO=8, VIDE=[];
const cleO=(i,k)=>(i+2048)*4096+(k+2048);
const MARGE=0.32;                       // rayon d'un corps
function ajouterGrille(o){ const r=o.rg+1.0, x0=Math.floor((Math.min(o.ax,o.bx)-r)/CO), x1=Math.floor((Math.max(o.ax,o.bx)+r)/CO), z0=Math.floor((Math.min(o.az,o.bz)-r)/CO), z1=Math.floor((Math.max(o.az,o.bz)+r)/CO);
  for(let i=x0;i<=x1;i++) for(let k=z0;k<=z1;k++){ const c=cleO(i,k); let l=GRID_O.get(c); if(!l){ l=[]; GRID_O.set(c,l); } l.push(o); } }
const listeO=(x,z)=>GRID_O.get(cleO(Math.floor(x/CO),Math.floor(z/CO)))||VIDE;
function majObstacles(){
  if(OBST_V!==BATI_V){ OBST_V=BATI_V; const o=[]; const seg=(ax,az,bx,bz,rg,h)=>o.push({ax,az,bx,bz,rg,h});
    const loc=(b,lx)=>[b.x+lx*Math.cos(b.yaw), b.z-lx*Math.sin(b.yaw)];       // le long de l'axe x local de la piece
    for(const b of BATI){ const nom=PIECES[b.type].nom, bas=b.y-H(b.x,b.z);
      if(nom==='Poteau') seg(b.x,b.z,b.x,b.z,0.17,2.5);
      else if(nom==='Poutre'){ if(bas<1.7){ const [x2,z2]=loc(b,3.4); seg(b.x,b.z,x2,z2,0.15,bas+0.3); } }     // une poutre haute se passe dessous
      else if(nom==='Mur de rondins'){ const [x2,z2]=loc(b,3.4); seg(b.x,b.z,x2,z2,0.2,1.7); }
      else if(nom==='Barrage'){ const [x1,z1]=loc(b,-2.1), [x2,z2]=loc(b,2.1); seg(x1,z1,x2,z2,0.28,1.5); }
      else if(nom==='Banc'){ const [x2,z2]=loc(b,2.0); seg(b.x,b.z,x2,z2,0.22,0.6); } }
    seg(TAS.x-1.5,TAS.z,TAS.x+1.5,TAS.z,0.3,1.1);                           // le tas de rondins
    seg(FOYER.x,FOYER.z,FOYER.x,FOYER.z,0.95,0.4);                          // les pierres du foyer
    seg(RADIO.x,RADIO.z,RADIO.x,RADIO.z,0.45,1.0);                          // le poste sur son billot
    seg(CAISSE.x-0.3,CAISSE.z,CAISSE.x+0.3,CAISSE.z,0.55,0.9);             // les caisses
    OBST_STAT=o; GRID_O.clear(); for(const s of o) ajouterGrille(s); }
  const d=[]; for(const r of RONDINS){ if(r.p) continue; const c=Math.cos(r.dir||0), s=Math.sin(r.dir||0); d.push({ax:r.x-1.5*c,az:r.z+1.5*s,bx:r.x+1.5*c,bz:r.z-1.5*s,rg:0.17,h:0.35}); }
  OBST_DYN=d;
}
function dSeg2(x,z,o){ const vx=o.bx-o.ax, vz=o.bz-o.az, l2=vx*vx+vz*vz; let t=l2>1e-6?((x-o.ax)*vx+(z-o.az)*vz)/l2:0; t=t<0?0:t>1?1:t; const dx=x-(o.ax+vx*t), dz=z-(o.az+vz*t); return dx*dx+dz*dz; }
function heurte(x,z,marge,hmin){ for(const o of listeO(x,z)){ if(o.h<hmin) continue; const r=o.rg+marge; if(dSeg2(x,z,o)<r*r) return true; } for(const o of OBST_DYN){ if(o.h<hmin) continue; const r=o.rg+marge; if(dSeg2(x,z,o)<r*r) return true; } return false; }
function bloque(x,z){ return bloqueFixe(x,z) || heurte(x,z,MARGE,0); }
function masque(x,z){ return bloqueFixe(x,z) || heurte(x,z,0,1.3); }           // ce qui cache a la vue : seulement ce qui est haut
function repousser(x,z,pieds=0){                                               // sort un corps des obstacles en glissant le long d'eux ; en l'air on passe ce qui est plus bas que les pieds
  const un=(o)=>{ if(o.h<pieds-0.05) return; const r=o.rg+MARGE, d2=dSeg2(x,z,o); if(d2<r*r){ const vx=o.bx-o.ax, vz=o.bz-o.az, l2=vx*vx+vz*vz; let t=l2>1e-6?((x-o.ax)*vx+(z-o.az)*vz)/l2:0; t=t<0?0:t>1?1:t;
      const px=o.ax+vx*t, pz=o.az+vz*t; let dx=x-px, dz=z-pz; const d=Math.sqrt(d2); if(d<1e-4){ dx=-vz; dz=vx; const l=Math.hypot(dx,dz)||1; dx/=l; dz/=l; } else { dx/=d; dz/=d; } x=px+dx*r; z=pz+dz*r; } };
  for(let k=0;k<2;k++){ for(const o of listeO(x,z)) un(o); for(const o of OBST_DYN) un(o); }
  return [x,z];
}

// ============ decor fixe ============
const matBois=brancherFog(new THREE.MeshStandardMaterial({color:C.bois,roughness:1,flatShading:true}));
const matToile=brancherFog(new THREE.MeshStandardMaterial({color:C.toileNuit,roughness:1,flatShading:true}));
const matRondin=brancherFog(new THREE.MeshStandardMaterial({color:C.rondin,roughness:1,flatShading:true}));
const matToileJour=brancherFog(new THREE.MeshStandardMaterial({color:C.toile,roughness:1,flatShading:true,side:THREE.DoubleSide}));
function poser(o,x,z,dy=0){ o.position.set(x,H(x,z)+dy,z); o.traverse(c=>{c.castShadow=true; c.receiveShadow=true;}); scene.add(o); return o; }
// le camp, modele dans Blender (camp.py) : cabane en rondins, foyer, poste, caisses, conteneur type C
const CAMPM=await chargerCamp(CAMP_GLB,brancherFog);
const TORCHEM=await chargerCamp(TORCHE_GLB,brancherFog);
const MAINSM=await chargerCamp(MAINS_GLB,brancherFog);
const LAMPEM=await chargerCamp(LAMPE_GLB,brancherFog);   // la lampe electrique d'epoque (lampe.py)   // les mains : modelisees dans Blender (mains.py), doigts articules   // la torche : modelee dans Blender
function poserModele(nom,x,z,ry=0,dy=0,bas=false){ const o=CAMPM[nom].clone(); o.rotation.y=ry; o.updateMatrixWorld(true);
  let y=H(x,z); if(bas){ const b=new THREE.Box3().setFromObject(o); for(const [a,c] of [[b.min.x,b.min.z],[b.max.x,b.min.z],[b.min.x,b.max.z],[b.max.x,b.max.z]]) y=Math.min(y,H(x+a,z+c)); y=Math.max(y,H(x,z)-0.7); }
  return poser(o,x,z,y-H(x,z)+dy); }
const CABANE=poserModele('Cabane',CAMP.x,CAMP.z,0,0.12,true);
const RADIO={x:CAMP.x+4.2, z:CAMP.z-1.2};
poserModele('Poste',RADIO.x,RADIO.z,Math.PI/2);
const FOYER={x:CAMP.x+4, z:CAMP.z+4};
const PAS=empreintes(scene,H,R.vieTraces,(x,z)=>distPoly(x,z,ROUTE)<2.4);
const POELE=fumee(scene,new THREE.Vector3(CAMP.x-1.7,CABANE.position.y+5.5,CAMP.z-1.1));
const FEU_CAMP=feu(scene,new THREE.Vector3(FOYER.x,H(FOYER.x,FOYER.z)+0.1,FOYER.z),0.9,true);
poserModele('Foyer',FOYER.x,FOYER.z);
const TAS={x:CAMP.x-6, z:CAMP.z+5};
const CAISSE={x:CAMP.x-3.2, z:CAMP.z-3.4};
poserModele('Caisses',CAISSE.x,CAISSE.z,0.4);
// Balisage de 1944 (Musee de la Resistance en ligne, doc. 69) : des lampes electriques, trois rouges et une blanche
// disposees en L ; la blanche indique le sens du vent. Au debut de la guerre, c'etaient des feux aux coins du terrain.
const LF=Math.min(36,DZ.r*0.75);
const NB_FEUX=4;
const TEX_HALO=(()=>{ const c=document.createElement('canvas'); c.width=c.height=64; const x=c.getContext('2d'); const g=x.createRadialGradient(32,32,0,32,32,32);
  g.addColorStop(0,'rgba(255,255,255,1)'); g.addColorStop(0.18,'rgba(255,255,255,0.7)'); g.addColorStop(1,'rgba(255,255,255,0)'); x.fillStyle=g; x.fillRect(0,0,64,64); return new THREE.CanvasTexture(c); })();
const FEUX=[{x:DZ.x-LF*0.6, z:DZ.z-LF*0.6, c:0xff3a2a}, {x:DZ.x-LF*0.6, z:DZ.z, c:0xff3a2a}, {x:DZ.x-LF*0.6, z:DZ.z+LF*0.6, c:0xff3a2a}, {x:DZ.x+LF*0.15, z:DZ.z+LF*0.6, c:0xfff2dc}].map((p,i)=>{
  const y=H(p.x,p.z);
  const piquet=new THREE.Mesh(new THREE.CylinderGeometry(0.03,0.04,1.1,5),matBois); piquet.position.set(p.x,y+0.55,p.z); piquet.castShadow=true; scene.add(piquet);
  const boite=new THREE.Mesh(new THREE.BoxGeometry(0.22,0.2,0.18),new THREE.MeshStandardMaterial({color:0x2c2f2a,roughness:0.7,metalness:0.3})); boite.position.set(p.x,y+1.18,p.z); scene.add(boite);
  const verre=new THREE.Mesh(new THREE.SphereGeometry(0.075,8,6),new THREE.MeshBasicMaterial({color:p.c})); verre.position.set(p.x,y+1.2,p.z-0.1); verre.visible=false; scene.add(verre);
  const halo=new THREE.Sprite(new THREE.SpriteMaterial({map:TEX_HALO,color:p.c,blending:THREE.AdditiveBlending,depthWrite:false,transparent:true,fog:false})); halo.scale.setScalar(2.4); halo.position.copy(verre.position); halo.visible=false; scene.add(halo);
  const li=new THREE.PointLight(p.c,0,22,2); li.position.set(p.x,y+1.4,p.z); scene.add(li);
  return {...p,y,i,blanc:i===3,fx:{maj(dt,t,on){ verre.visible=on; halo.visible=on; halo.scale.setScalar(2.2+Math.sin(t*3+i)*0.08); li.intensity=on?(i===3?9:6):0; }}};
});
// la patrouille suit le vrai chemin forestier, sur sa partie comprise dans la zone jouable
const ROUTE=(()=>{ const dedans=([x,z])=>Math.abs(x-JEU.x)<JEU.demi-8 && Math.abs(z-JEU.z)<JEU.demi-8;
  let best=[]; for(const ch of CHEMINS){ let cur=[]; for(const p of ch){ if(dedans(p)) cur.push(p); else { if(cur.length>best.length) best=cur; cur=[]; } } if(cur.length>best.length) best=cur; }
  return best.length>=2? best : [[JEU.x-JEU.demi+20,JEU.z-60],[JEU.x-JEU.demi+20,JEU.z+60]]; })();
function posRoute(t){ const s=t*(ROUTE.length-1), i=Math.min(ROUTE.length-2,Math.floor(s)), f=s-i;
  return {x:ROUTE[i][0]+(ROUTE[i+1][0]-ROUTE[i][0])*f, z:ROUTE[i][1]+(ROUTE[i+1][1]-ROUTE[i][1])*f}; }

// ============ sons : peu, separes, jamais de nappe ============
let AC=null;
function audio(){ if(!AC){ try{ AC=new (window.AudioContext||window.webkitAudioContext)(); }catch(e){} } return AC; }
const BLANC={};
function bruitBlanc(dur){ const a=audio(); const k=dur.toFixed(2); if(BLANC[k]) return BLANC[k]; const b=a.createBuffer(1,Math.ceil(a.sampleRate*dur),a.sampleRate); const d=b.getChannelData(0); for(let i=0;i<d.length;i++) d[i]=Math.random()*2-1; BLANC[k]=b; return b; }
function son(type, x, z, vol=1){
  const a=audio(); if(!a) return;
  const dist=x===undefined?0:Math.hypot(x-J.x,z-J.z); const att=Math.max(0,1-dist/(type==='boum'||type==='boites'?900:(type==='sifflet'?150:220)))*vol; if(att<=0.01) return;
  const g=a.createGain(); g.connect(a.destination); const t=a.currentTime;
  const src=a.createBufferSource(); const f=a.createBiquadFilter(); src.connect(f); f.connect(g);
  if(type==='toc'){ src.buffer=bruitBlanc(0.12); f.type='bandpass'; f.frequency.value=650+Math.random()*200; f.Q.value=3; g.gain.setValueAtTime(0.9*att,t); g.gain.exponentialRampToValueAtTime(0.001,t+0.12); }
  else if(type==='chute'){ src.buffer=bruitBlanc(2.2); f.type='lowpass'; f.frequency.setValueAtTime(2200,t); f.frequency.exponentialRampToValueAtTime(120,t+2.0); g.gain.setValueAtTime(0.0001,t); g.gain.exponentialRampToValueAtTime(0.8*att,t+0.9); g.gain.exponentialRampToValueAtTime(0.001,t+2.2); }
  else if(type==='tir'){ src.buffer=bruitBlanc(0.35); f.type='lowpass'; f.frequency.value=1800; g.gain.setValueAtTime(1.0*att,t); g.gain.exponentialRampToValueAtTime(0.001,t+0.35); }
  else if(type==='pose'){ src.buffer=bruitBlanc(0.25); f.type='lowpass'; f.frequency.value=380; g.gain.setValueAtTime(0.9*att,t); g.gain.exponentialRampToValueAtTime(0.001,t+0.25); }
  else if(type==='boum'){ src.buffer=bruitBlanc(3.0); f.type='lowpass'; f.frequency.setValueAtTime(1400,t); f.frequency.exponentialRampToValueAtTime(60,t+2.8);
    g.gain.setValueAtTime(Math.min(1,1.6*att+0.25),t); g.gain.exponentialRampToValueAtTime(0.001,t+3.0); }
  else if(type==='boites'){ for(let k=0;k<7;k++){ const o=a.createOscillator(); o.type='triangle'; o.frequency.value=1700+Math.random()*1300; const e=a.createGain(); o.connect(e); e.connect(a.destination);
      const t0=t+k*0.07+Math.random()*0.05; e.gain.setValueAtTime(0.0001,t0); e.gain.exponentialRampToValueAtTime(0.06*Math.max(att,0.35),t0+0.005); e.gain.exponentialRampToValueAtTime(0.0001,t0+0.18); o.start(t0); o.stop(t0+0.2); } return; }
  else if(type==='sifflet'){ const o=a.createOscillator(), o2=a.createOscillator(), e=a.createGain(); o.type='sine'; o2.type='sine'; o.frequency.setValueAtTime(2350,t); o.frequency.linearRampToValueAtTime(2750,t+0.18); o.frequency.linearRampToValueAtTime(2250,t+0.55); o2.frequency.value=40; const m=a.createGain(); m.gain.value=90; o2.connect(m); m.connect(o.frequency); o.connect(e); e.connect(a.destination);
    e.gain.setValueAtTime(0.0001,t); e.gain.exponentialRampToValueAtTime(0.32*att,t+0.03); e.gain.exponentialRampToValueAtTime(0.0001,t+0.6); o.start(t); o2.start(t); o.stop(t+0.62); o2.stop(t+0.62); return; }
  else if(type==='pas'){ src.buffer=bruitBlanc(0.12); f.type='bandpass'; f.frequency.value=1300+Math.random()*700; f.Q.value=0.8; g.gain.setValueAtTime(0.0001,t); g.gain.linearRampToValueAtTime(0.3*att,t+0.015); g.gain.exponentialRampToValueAtTime(0.001,t+0.12); }
  else if(type==='clic'){ src.buffer=bruitBlanc(0.04); f.type='highpass'; f.frequency.value=2500; g.gain.setValueAtTime(0.5*att,t); g.gain.exponentialRampToValueAtTime(0.001,t+0.04); }
  src.start(t);
}
// Sons de la nature : jamais une nappe (on joue par-dessus une conversation), des appels espaces, venus d'un cote.
function appel(type){
  const a=audio(); if(!a) return; const t=a.currentTime;
  const pan=a.createStereoPanner? a.createStereoPanner():null; const g=a.createGain(); if(pan){ pan.pan.value=Math.random()*1.6-0.8; g.connect(pan); pan.connect(a.destination); } else g.connect(a.destination);
  const note=(f0,f1,deb,dur,vol,forme='sine')=>{ const o=a.createOscillator(); o.type=forme; const e=a.createGain(); o.connect(e); e.connect(g);
    o.frequency.setValueAtTime(f0,t+deb); o.frequency.exponentialRampToValueAtTime(f1,t+deb+dur);
    e.gain.setValueAtTime(0.0001,t+deb); e.gain.exponentialRampToValueAtTime(vol,t+deb+Math.min(0.04,dur*0.3)); e.gain.exponentialRampToValueAtTime(0.0001,t+deb+dur); o.start(t+deb); o.stop(t+deb+dur+0.05); };
  if(type==='chouette'){ note(420,390,0,0.38,0.05); note(400,370,0.9,0.22,0.04); note(410,380,1.25,0.55,0.05); }        // hulotte
  else if(type==='oiseau'){ const n=3+Math.floor(Math.random()*5), b=2600+Math.random()*1800; for(let i=0;i<n;i++) note(b*(1+Math.random()*0.3),b*(0.8+Math.random()*0.5),i*0.11,0.08,0.025); }   // mesange, pinson
  else if(type==='coucou'){ note(700,690,0,0.28,0.035); note(560,550,0.38,0.42,0.035); }
  else if(type==='chien'){ for(let i=0;i<3;i++) note(320,180,i*0.42,0.16,0.012,'sawtooth'); }         // tres loin, dans la vallee
}
let prochainAppel=6;
function majNature(dt,jour){
  prochainAppel-=dt; if(prochainAppel>0) return;
  const r=Math.random();
  if(jour){ appel(r<0.75?'oiseau':'coucou'); prochainAppel=5+Math.random()*12; }
  else { appel(r<0.7?'chouette':'chien'); prochainAppel=14+Math.random()*22; }
}
let drone=null;
function moteur(on, x, z){
  const a=audio(); if(!a) return;
  if(on && !drone){ const o=a.createOscillator(); o.type='sawtooth'; o.frequency.value=58; const f=a.createBiquadFilter(); f.type='lowpass'; f.frequency.value=260;
    const g=a.createGain(); g.gain.value=0; o.connect(f); f.connect(g); g.connect(a.destination); o.start(); drone={o,g}; }
  if(!on && drone){ drone.g.gain.value=0; drone.o.stop(); drone=null; }
  if(drone){ const d=Math.hypot(x-J.x,z-J.z); drone.g.gain.value=Math.max(0,1-d/700)*0.16; }
}

// =====================================================================
//  ETAT DU MONDE (donnees seules). L'hote le fait evoluer, les autres le recoivent.
// =====================================================================
const G={
  phase:'radio', nuit:1, feux:[0,0,0,0], code:0, notre:3, tGarde:0, avion:null, tAvion:0, alerte:0, livres:0,
  bouches:26, vivres:3, stock:{rondins:2, toiles:0, cordes:1, munitions:20, explosif:1}, boums:[],
  jr:{appel:0,bois:0,soupe:0,piege:0,midi:0,soir:0,matin:0,convoi:0}, malades:0,
  tJour:0, tJourVis:0, mt:-1, vuDuCiel:0, deuxAbris:false, radioT:0, tPhase:0, fin:null,
  msg:{id:0,code:'',a:[]}, pv:{}
};
const CONT=[];          // {x,y,z,e:'air'|'sol'|'porte'|'livre', p:porteur}
const ENN=[];           // ennemis
const BOTS=[];          // camarades simules
const BATI=[];          // {id,type,x,y,z,yaw,appui,pend,t}
// Preparation a beaucoup de pieces : un index par id, un compteur de version, et tout ce qui en derive (instances, grille de collision, accroches, abris) se recalcule seulement quand la version change.
const BATI_ID=new Map(); let BATI_V=0; const MAX_BATI=900;
function batiAjout(b){ BATI.push(b); BATI_ID.set(b.id,b); BATI_V++; }
const RONDINS=[];       // {id,x,z,p,dir}
const KL={};            // touches tenues, par etiquette (AZERTY ou QWERTY)
const COLIS=[];         // {id,x,z,p,h} : colis legers qu'on se passe de main en main
const CORDE=new Map(); // hote : peer -> dernier signal de corde
const CO_RETOUR=10;     // secondes pour rentrer au camp apres le dernier conteneur
const COOP={ init:0, ecoute:null, niv:0, silence:false, passe:null, prochain:18, infoDite:false, tInfo:0, tColis:0, pos:{}, cordeL:[], tire:{}, baroud:{}, morts:{}, lampeP:null, lampeX:0, lampeZ:0, bil:{entendus:0,tenus:0} };
const ABATTUS=[];
// Pieges. Les conteneurs apportaient du plastic et des crayons-allumeurs ; les maquis barraient les routes d'arbres abattus.
//  charge : un pain de plastic et un fil-piege en travers du chemin ; le premier qui accroche le fil saute (1 explosif).
//  fil    : un fil a boites de conserve ; quand ca tinte, on sait que la patrouille passe et ou (1 corde).
//  abattis : un arbre abattu en travers du chemin ; la patrouille bute dessus et rebrousse chemin.
const PIEGES=[];     // {id,type:'charge'|'fil',x,z,yaw,arme,t}
const ABATIS=[];     // {x,z,vu}       // ids d'arbres abattus, dans l'ordre
let prochainId=1;

// ============ messages : des codes, jamais du HTML recu ============
function esc(s){ return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }
// A REMPLACER par des messages personnels d'archive (regle 9). Textes provisoires dans le ton.
// Messages personnels reels (regle 9). Sources :
//  - « Le petit chat est mort » et « Gloire et honneur à ce cochon de popotier » : diffuses le 13 juin 1944, annoncent
//    les parachutages du 14 juin sur les terrains Sous-Main (Meaudre) et Rayon (La Chapelle) - Musee de la Resistance en ligne, doc. 69.
//  - « Nous irons visiter Marrakech » : 13 novembre 1943, premier parachutage sur le plateau, a Darbounouze (meme source).
//  - « Il était sur le quai des Brumes » : terrain Gabin, Vassieux, mars et juillet 1944 (meme source).
//  - « Adolf boira un Pernod », « Cendrillon aime les citrouilles » : terrains de la Drome (carte du patrimoine de la Drome).
//  - « Lisette va bien » : le premier message personnel, 1941.
// Fond de chaque emission : des messages reels de terrains de la Drome, non dates dans la source.
const FOND=['Adolf boira un Pernod.','Cendrillon aime les citrouilles.','Rudolph est bien arrivé.','Cette barcarolle me berce.','La sève monte.','Gilbert boit une coupe de Clairette.'];
// Nuit 1 : le message reel du premier parachutage sur le plateau, a Darbounouze, le 13 novembre 1943.
const MARRAKECH='Nous irons visiter Marrakech.';
// Nuits suivantes : les parachutages etaient rares. Le plus souvent, rien pour nous.
// Quand il y en a un, le message pris dans la liste ci-dessous est reel mais son attribution a notre terrain est une fiction du jeu.
const AUTRES=['Il était sur le quai des Brumes.','Ça ne fait rien c\'est la guerre.'];
let MESSAGES=[...FOND.slice(0,3),MARRAKECH,FOND[3]];
function preparerRadio(nuit){
  const f=FOND.slice().sort(()=>Math.random()-0.5).slice(0,4);
  if(nuit===1){ MESSAGES=[f[0],f[1],f[2],MARRAKECH,f[3]]; G.notre=3; return; }
  if(Math.random()<0.4){ MESSAGES=[f[0],f[1],AUTRES[nuit%2],f[2],f[3]]; G.notre=2; } else { MESSAGES=f; G.notre=-1; }
}
const NOMS_BOTS=['Crainquebille','Le Gone'];
function qui(p){ if(typeof p==='string' && /^b\d$/.test(p)) return NOMS_BOTS[+p.slice(1)]||'Un camarade'; if(p===NET.moi) return 'Tu'; const j=JOUEURS.get(p); return j?esc(j.nom):'Un camarade'; }
const MSG={
  radio:a=>{ const m=esc(String(a[1]||'')); return +a[0]===G.notre?`« ${m} »<br><span class="k">C'est le nôtre. Parachutage cette nuit.</span>${String(a[1]||'').startsWith('Nous irons visiter')?' <span class="d">Terrain « Plume », à Darbounouze.</span>':''}`:`<span class="d">Ici Londres. Les Français parlent aux Français. Voici quelques messages personnels.</span><br>« ${m} »`; },
  pasnous:()=>R.patrouilles?'Rien pour nous ce soir. <span class="d">Nuit de garde : la patrouille monte, il faut tenir jusqu\'à l\'aube.</span>':'Rien pour nous ce soir. <span class="d">Nuit de veille : on attend l\'aube au chaud.</span>',
  garde_fin:()=>R.patrouilles?'Le ciel pâlit sur la neige. <span class="d">La patrouille redescend.</span>':'Le ciel pâlit sur la neige.',
  monter:()=>'Le terrain est en bas, au pré. <span class="d">Trois lampes rouges et la blanche, en L. La blanche donne le vent.</span>',
  abatis:()=>'L\'arbre est tombé en travers du chemin. <span class="k">Un abattis.</span> <span class="d">La patrouille ne passera plus par là.</span>',
  barrage:()=>'Le barrage de rondins coupe le chemin. <span class="d">La patrouille devra faire demi-tour, et elle saura que vous êtes là.</span>',
  traces:()=>'Une patrouille est tombée sur nos traces dans la neige. <span class="d">Elle les suit. Le chemin tassé, lui, ne garde rien.</span>',
  bute:()=>'La patrouille bute sur l\'abattis. <span class="d">Elle fait demi-tour, en cherchant qui l\'a mis là.</span>',
  charge_pose:()=>'Le plastic est enterré, le fil tendu à hauteur de cheville. <span class="d">Retenez où il est.</span>',
  fil_pose:()=>'Le fil à boîtes est tendu. <span class="d">Si ça tinte, quelqu\'un est passé.</span>',
  fil:()=>'<span class="k">Les boîtes tintent.</span> <span class="d">Quelqu\'un passe le fil, du côté du chemin.</span>',
  boum:a=>`<span class="k">L'explosion roule sur tout le plateau.</span> <span class="d">${+a[0]?(+a[0])+' homme'+(+a[0]>1?'s':'')+' à terre. ':''}Les autres vont venir voir.</span>`,
  avion:()=>'Un moteur, au loin, plein sud. <span class="k">La lampe, près de la blanche</span> <span class="d">: envoie la lettre de reconnaissance (F), ou il larguera au hasard.</span>',
  code:()=>'L\'équipage a vu la lettre. <span class="d">Il s\'aligne sur le L.</span>',
  feu:a=>`Lampe ${+a[0]||1} sur 4. <span class="d">Ça se voit d'en haut. Et d'ailleurs.</span>`,
  feux3:()=>'Le L est allumé. <span class="d">On attend le moteur.</span>',
  conts:(n)=>`${n||4} conteneurs. <span class="d">Les lampes ont parlé à tout le plateau. Rentrez.</span>`,
  livre:a=>`${a[0]===NET.moi?'Conteneur rentré':qui(a[0])+' a rentré un conteneur'}. <span class="d">${+a[1]||0} sur ${+a[2]||0}. Une toile, des cordes, des vivres.</span>`,
  aube:()=>'Le jour se lève sur le camp. <span class="d">Ce qui est tombé du ciel doit devenir un toit avant ce soir.</span>',
  matin:()=>'7 h. <span class="d">Le jour se lève sur le plateau, il gèle. <span class="k">Tab</span> : le programme de la journée.</span>',
  appel_ok:a=>`L'appel est fait : <span class="k">${+a[0]||0} présents</span>. <span class="d">Le camp est en ordre, on parlera moins fort ce soir.</span>`,
  midi:()=>'Midi. <span class="d">La soupe attend au foyer.</span>',
  soupe_ok:()=>'La soupe est servie. <span class="d">Un peu de chaud pour ceux qui toussent. Les vivres baissent.</span>',
  bois_ok:()=>'Six rondins au tas. <span class="d">Le poêle tiendra la nuit.</span>',
  soir:()=>'16 h. <span class="d">La lumière baisse. Rentre au foyer avant la nuit.</span>',
  piege_ok:()=>'Piège posé sur la route. <span class="d">Elle passe à moins de six mètres.</span>',
  arrivants:a=>`Huit nouveaux sont montés cette nuit, des réfractaires au STO. <span class="k">${+a[0]||0} bouches</span>. <span class="d">La cabane en loge ${R.placesCabane}. Les autres dorment dehors tant qu'on n'a pas bâti.</span>`,
  arbre:()=>`L'arbre est à terre. <span class="d">${R.rondinsParArbre} rondins à porter au tas. On l'a entendu tomber jusqu'en bas.</span>`,
  mouchard:()=>'Un moteur, haut et lent. <span class="k">Le mouchard.</span> <span class="d">Tout ce qui n\'est pas sous les arbres, il le voit.</span>',
  vu:a=>{ const n=+a[0]||0; return n?`Il a tourné deux fois. <span class="k">${n} chose${n>1?'s':''} visible${n>1?'s':''} d'en haut.</span> <span class="d">Ce soir, ils sauront où regarder.</span>`:'Il est reparti. <span class="d">Rien ne dépassait des arbres.</span>'; },
  lourd:a=>`${(PIECES[+a[0]]||PIECES[0]).nom} : <span class="k">il faut être deux</span>. <span class="d">Quelqu'un doit venir tenir l'autre bout.</span>`,
  tenu:a=>`${(PIECES[+a[0]]||PIECES[0]).nom} en place. <span class="d">À deux, ça tient.</span>`,
  abris2:()=>'Deux abris debout. <span class="d">On peut finir la journée au foyer (E), ou continuer.</span>',
  quinze:()=>'15 h. <span class="d">Il reste une heure de jour. Le bois au tas, puis le foyer avant la nuit.</span>',
  nuit:a=>`Nuit ${+a[0]||1}. <span class="d">La radio, à 21 h 15.</span>`,
  arrive:a=>`${qui(a[0])} rejoint le camp.`,
  deux:a=>`${qui(a[0])} prend l'autre bout du conteneur. <span class="d">À deux, on court presque.</span>`,
  deux_g:a=>`${qui(a[0])} prend l'autre bout de la grume. <span class="d">Seul, on ne la fait pas avancer.</span>`,
  releve:a=>`${qui(a[0])} relève ${qui(a[1])}. <span class="d">Il tient debout, pas plus.</span>`,
  veille_prise:a=>`${qui(a[0])} prend la veille au poste d'écoute. <span class="d">Seul lui entend les moteurs. À lui de prévenir.</span>`,
  retour:()=>'Le dernier conteneur est rentré. <span class="d">Les lampes ont parlé à tout le plateau : tout le monde au camp, dix secondes.</span>',
  retour_ok:()=>'Tout le monde est rentré. <span class="d">On éteint les lampes, le feu retombe.</span>',
  retour_tard:a=>`${a[0]} resté${+a[0]>1?'s':''} dehors. <span class="d">Vus depuis la crête : l'alerte monte.</span>`,
  veille_info:()=>'Un poste d\'écoute, à l\'orée du pré. <span class="k">E</span> pour prendre la veille. <span class="d">Seul celui qui écoute entend les moteurs. Quand ça monte, tout le monde se tait.</span>',
  chut:()=>'Un moteur sur la route. <span class="d">Ne bougez plus, pas de lampe.</span>',
  veille_ok:()=>'Le moteur s\'éloigne. <span class="d">Personne n\'a bougé.</span>',
  veille_mal:a=>`${qui(a[0])}${+a[1]>1?` et ${a[1]-1} autre${a[1]>2?'s':''}`:''} a bougé pendant le passage. <span class="d">Un phare a balayé la lisière. L'alerte monte.</span>`,
  corde:a=>`La corde tient. <span class="d">Le tronc tombe où ${qui(a[0])} l'a tiré, et ça s'entend moitié moins.</span>`,
  chaine:a=>`${qui(a[0])} passe le colis à ${qui(a[1])}. <span class="d">${a[2]} paires de mains.</span>`,
  colis_ok:a=>`Colis rentré. <span class="d">${+a[0]>=3?'De main en main : trois rations de plus.':+a[0]===2?'Une paire de mains de plus aurait aidé.':'Seul, ça rapporte peu.'}</span>`,
  colis_tombe:()=>'Des colis sont tombés avec les conteneurs. <span class="d">Légers, mais loin : passez-les de main en main jusqu\'au camp (E).</span>',
  lampe_prise:a=>`${qui(a[0])} prend la lampe. <span class="d">Il n'y en a qu'une.</span>`,
  lampe_passe:a=>`${qui(a[0])} passe la lampe à ${qui(a[1])}.`,
  baroud:a=>`${qui(a[0])} reste couvrir la retraite. <span class="d">Il ne reviendra pas. Partez.</span>`,
  baroud_mort:a=>`${qui(a[0])} est tombé en couvrant les autres. <span class="d">Il ne reviendra plus.</span>`,
  baroud_ok:a=>`${qui(a[0])} a tenu. <span class="d">Les soldats sont à terre.</span>`,
  reprise:a=>`Le camp reprend, nuit ${a[0]}. <span class="d">Ce que vous avez bâti est là.</span>`,
  grume:()=>'Une grume. <span class="d">Trop lourde seul : il faut un second porteur (E). Elle vaut quatre rondins.</span>',
};
let msgT=0;
function annonce(code,a=[],dur=4.5){ G.msg={id:G.msg.id+1,code,a,dur}; }
function afficher(html,dur=4.5){ const e=document.getElementById('msg'); e.innerHTML=html; e.style.opacity=1; msgT=dur; }
// ---- voix : un narrateur annonce les heures et ce qu'il y a a faire. Tout est aussi ecrit (bandeau du bas), pour tout le monde. F7 coupe la voix. ----
// Synthese vocale du navigateur (aucun fichier audio) : la qualite depend des voix francaises installees (sous Windows/Edge, les voix « Natural » sont bonnes).
const VOIX={ok:false, on:false, voix:null, n:0, attente:null};
{ let s=null; try{ s=localStorage.getItem('maquis_voix'); }catch(e){} VOIX.on=false; }
function choisirVoix(){ if(!VOIX.ok) return; const l=speechSynthesis.getVoices().filter(v=>/^fr/i.test(v.lang)); if(!l.length) return;
  const sc=v=>(/natural|online/i.test(v.name)?6:0)+(/google/i.test(v.name)?2:0)+(/henri|remy|paul|claude|thomas/i.test(v.name)?2:0)+(/^fr[-_]FR/i.test(v.lang)?1:0)+(v.localService?0:1);
  VOIX.voix=l.sort((a,b)=>sc(b)-sc(a))[0]; }
if(VOIX.ok){ choisirVoix(); speechSynthesis.addEventListener&&speechSynthesis.addEventListener('voiceschanged',choisirVoix); }
function texteParle(html){ return String(html||'').replace(/&middot;\s*<span class="k">[^<]*<\/span>/g,'').replace(/<span class="d">&middot; Tab : le programme<\/span>/g,'').replace(/Tab : le programme/g,'')
  .replace(/<br\s*\/?>/g,'. ').replace(/<[^>]+>/g,' ').replace(/&middot;/g,',').replace(/&infin;/g,'').replace(/&nbsp;/g,' ').replace(/&amp;/g,'et').replace(/&[a-z]+;/g,' ').replace(/[«»]/g,'').replace(/\s+/g,' ').replace(/\s+([.,;:!?])/g,'$1').trim(); }
function parler(html,opt={}){ if(!VOIX.ok||!VOIX.on) return false; const txt=texteParle(html); if(!txt) return false;
  if(VOIX.n>=3){ speechSynthesis.cancel(); VOIX.n=0; }
  const u=new SpeechSynthesisUtterance(txt); u.lang='fr-FR'; if(VOIX.voix) u.voice=VOIX.voix; u.rate=opt.radio?0.88:1.02; u.pitch=opt.radio?0.8:0.95; u.volume=0.95;
  VOIX.n++; u.onend=u.onerror=()=>{ VOIX.n=Math.max(0,VOIX.n-1); }; speechSynthesis.speak(u); return true; }
function basculerVoix(){ VOIX.on=!VOIX.on; try{ localStorage.setItem('maquis_voix',VOIX.on?'1':'0'); }catch(e){} if(!VOIX.on&&VOIX.ok) speechSynthesis.cancel(), VOIX.n=0;
  afficher(VOIX.ok?`Voix : <b>${VOIX.on?'activées':'coupées'}</b> <span class="d">&middot; F7 pour changer. Tout reste écrit.</span>`:'Ce navigateur n\'a pas de synthèse vocale. <span class="d">Tout reste écrit.</span>',2.8); }
// une annonce : ecrite pour tous, lue a voix haute ; le texte reste affiche le temps de la lecture
function dire(html,dur,opt={}){ if(!opt.muet) parler(html,opt); const t=texteParle(html); afficher(html,Math.max(dur||4.5, opt.muet?0:1.2+t.length/14)); }

// ============ construction : vocabulaire de cinq pieces ============
function cyl(l,r=0.14){ return new THREE.CylinderGeometry(r,r*1.1,l,7); }
const PIECES=[
  { nom:'Poteau', cout:{rondins:1}, lourd:false, geo(){ const g=cyl(2.5); g.translate(0,1.25,0); return g; }, mat:()=>matRondin, accroches:[[0,0,0],[0,2.5,0]] },
  { nom:'Poutre', cout:{rondins:1}, lourd:true, geo(){ const g=cyl(3.4,0.13); g.rotateZ(Math.PI/2); g.translate(1.7,0,0); return g; }, mat:()=>matRondin, accroches:[[0,0,0],[3.4,0,0],[1.7,0,0]] },
  { nom:'Toile', cout:{toiles:1}, lourd:false, appui:true, geo(){ const g=new THREE.PlaneGeometry(3.6,3.4,2,2); g.rotateX(-Math.PI/2+0.45); g.translate(0,-0.75,1.55); return g; }, mat:()=>matToileJour, accroches:[] },
  { nom:'Mur de rondins', cout:{rondins:3}, lourd:true, geo(){ const gs=[]; for(let i=0;i<5;i++){ const c=cyl(3.4,0.17); c.rotateZ(Math.PI/2); c.translate(1.7,0.18+i*0.34,0); gs.push(c);} const g=mergeGeos(gs); g.computeVertexNormals(); return g; }, mat:()=>matRondin, accroches:[[0,0,0],[3.4,0,0],[0,1.7,0],[3.4,1.7,0]] },
  { nom:'Barrage', cout:{rondins:4}, lourd:true, geo(){ const gs=[]; for(let i=0;i<4;i++){ const c=cyl(4.2,0.2); c.rotateZ(Math.PI/2); c.rotateY((i%2?0.18:-0.12)); c.translate(0,0.2+i*0.3,(i%2)*0.25); gs.push(c);} for(const s of [-1.6,1.6]){ const p=cyl(1.6,0.12); p.rotateZ(0.5); p.translate(s,0.7,-0.3); gs.push(p); } const g=mergeGeos(gs); g.computeVertexNormals(); return g; }, mat:()=>matRondin, accroches:[] },
  { nom:'Banc', cout:{rondins:1}, lourd:false, geo(){ const c=cyl(2.0,0.2); c.rotateZ(Math.PI/2); c.translate(1.0,0.4,0); const a=cyl(0.4,0.1); a.translate(0.2,0.2,0); const b=cyl(0.4,0.1); b.translate(1.8,0.2,0); const g=mergeGeos([c,a,b]); g.computeVertexNormals(); return g; }, mat:()=>matRondin, accroches:[] },
];
PIECES.forEach(p=>p.g=p.geo());
// tout est illimite : rondins, toiles, cordes, cartouches, plastic (seuls les vivres comptent encore)
const INFINI={rondins:true,toiles:true,cordes:true,munitions:true,explosif:true};
function abordable(c){ for(const k in c) if(!INFINI[k] && (G.stock[k]||0)<c[k]) return false; return true; }
let _abV=-1,_abN=0;
function abris(){ if(_abV!==BATI_V){ _abV=BATI_V; _abN=BATI.filter(b=>!b.pend && PIECES[b.type].nom==='Toile' && b.appui).length; } return _abN; }
function places(){ return R.placesCabane + abris()*R.placesAbri; }
function exposees(){ let n=0; for(const b of BATI){ const nom=PIECES[b.type].nom; if(nom!=='Toile'&&nom!=='Mur de rondins') continue; if(arbresPres(b.x,b.z,R.couvert).length===0) n++; } return n; }

// =====================================================================
//  RESEAU
// =====================================================================
const NET={ moi:'moi', hote:'moi', salle:null, mode:'solo', etatT:0, renvoiT:0, presT:0, plein:false };
// PRD : plafond dur a 8 joueurs, refuse par le code. Tout le monde calcule le meme classement (heure d'arrivee puis identifiant) : au dela du 8e, on est spectateur.
const MAX_JOUEURS=8, T0=Date.now();
const JOUEURS=new Map();   // peer -> {x,z,yaw,acc,lampe,ch,nom,w,pret}
function estHote(){ return NET.hote===NET.moi; }
// PRD : un joueur seul a 4 conteneurs a rentrer, trois en ont 8, six en ont 14 (2n+2). Les patrouilles suivent la meme courbe, un peu en dessous.
const nbHumains=()=>Math.min(MAX_JOUEURS,joueursActifs().length);
const nbConteneurs=()=>2*nbHumains()+2;
const patrouillesBase=()=>Math.min(20,Math.ceil(0.5*(2*nbHumains()+2)));
const objectifLivraison=()=>Math.max(1,CONT.length-1);   // on peut perdre un conteneur au fond d'un ravin
function joueursActifs(){ const l=[{peer:NET.moi,x:J.x,z:J.z,acc:J.accroupi,lampe:J.lampe,it:J.objet,w:!!J.travail}]; for(const [p,j] of JOUEURS) if(j.pret) l.push({peer:p,...j}); return l; }
function appliquerPlafond(){
  const l=[{peer:NET.moi,t0:T0}]; for(const [p,j] of JOUEURS) if(j.pretBrut) l.push({peer:p,t0:j.t0});
  l.sort((a,b)=>a.t0-b.t0||(a.peer<b.peer?-1:1)); const admis=new Set(l.slice(0,MAX_JOUEURS).map(x=>x.peer));
  for(const [p,j] of JOUEURS) j.pret=!!j.pretBrut && admis.has(p);
  NET.plein=!admis.has(NET.moi); const el=document.getElementById('plein'); if(el) el.style.display=NET.plein?'flex':'none';
}
function elireHote(){
  // l'hote est le joueur arrive le plus tot (pas le plus petit identifiant : un nouvel arrivant ne doit pas effacer la partie)
  const l=NET.plein?[]:[{peer:NET.moi,t0:T0}]; for(const [p,j] of JOUEURS) if(j.pret) l.push({peer:p,t0:num(j.t0,1e15)});
  l.sort((a,b)=>a.t0-b.t0||(a.peer<b.peer?-1:1)); const avant=NET.hote; NET.hote=(l[0]&&l[0].peer)||NET.hote;
  if(avant!==NET.hote && estHote()) reprendreCommeHote();
}
function envoyer(topic,data){ if(NET.salle) NET.salle.emit(topic,data).catch(()=>{}); }
function action(a){ if(NET.plein) return; a.px=r1(J.x); a.pz=r1(J.z); if(estHote()) appliquerAction(a,NET.moi); else envoyer('action',a); }

async function brancherReseau(code){
  const par=new URLSearchParams(location.search);
  if(par.get('test')==='bc'){ NET.salle=salleLocale(code); }
  else {
    try{
      if(!window.claude || typeof window.claude.use!=='function') return;
      const room=await window.claude.use('room'); if(!room) return;
      NET.salle=await room.join(('maquis-'+code).toLowerCase().replace(/[^a-z0-9_.-]/g,'').slice(0,47));
    }catch(e){ console.warn('salle indisponible',e); return; }
  }
  NET.mode='reseau';
  const s=NET.salle;
  s.onPeers(ch=>{
    for(const p of ch.peers){
      if(p.sameTab){ if(NET.moi!==p.peer){ const ancien=NET.moi; NET.moi=p.peer; if(NET.hote===ancien) NET.hote=p.peer; for(const k in G.pv) if(k===ancien){ G.pv[p.peer]=G.pv[k]; delete G.pv[k]; } } continue; }
      if(p.kind!=='viewer') continue;
      const pr=p.presence||{}; const neuf=!JOUEURS.has(p.peer); const j=JOUEURS.get(p.peer)||{};
      Object.assign(j,{x:num(pr.x),z:num(pr.z),yaw:num(pr.yaw),acc:!!pr.acc,lampe:!!pr.lampe,it:['mains','fusil','hache','torche','carte','plan'].includes(pr.it)?pr.it:'mains',ch:pr.ch==='c'||pr.ch==='r'||pr.ch==='g'||pr.ch==='k'?pr.ch:null,w:!!pr.w,nom:String(pr.nom||'Maquisard').slice(0,24),pretBrut:!!pr.pret,t0:num(pr.t0,Date.now()),sif:num(pr.sif)});
      if(!neuf && j.sif>(j.sifVu||0)){ j.sifVu=j.sif; sifflerRecu(j); } else if(neuf) j.sifVu=j.sif;
      if(neuf) JOUEURS.set(p.peer,j);
      appliquerPlafond();
      if(neuf && estHote() && j.pret){ annonce('arrive',[p.peer]); NET.renvoiT=0.3; }
    }
    for(const p of ch.left){ JOUEURS.delete(p.peer); retirerAvatar(p.peer); }
    appliquerPlafond(); elireHote();
  });
  s.on('etat', m=>{ if(m.sameTab||m.peer!==NET.hote) return; recevoirEtat(m.data); });
  s.on('bati', m=>{ if(m.sameTab||m.peer!==NET.hote) return; recevoirBati(m.data); });
  s.on('abat', m=>{ if(m.sameTab||m.peer!==NET.hote) return; recevoirAbattus(m.data); });
  s.on('action', m=>{ if(m.sameTab||!estHote()) return; appliquerAction(m.data||{}, m.peer); });
}
// salle de test entre onglets du meme navigateur (?test=bc), meme interface que la salle de l'artefact
function salleLocale(code){
  const bc=new BroadcastChannel('maquis-'+code); const moi='t'+Math.random().toString(36).slice(2,10);
  const pairs=new Map(); let pres={}; const ecoute={}; const cbPairs=[];
  const notifier=()=>{ const left=[];
    for(const [p,v] of pairs) if(performance.now()-v.t>4000){ pairs.delete(p); left.push({peer:p}); }
    const lst=[{peer:moi,sameTab:true,kind:'viewer',presence:pres},...[...pairs.entries()].map(([p,v])=>({peer:p,sameTab:false,kind:'viewer',presence:v.pr}))];
    cbPairs.forEach(f=>f({peers:lst,joined:[],left,updated:[]})); };
  bc.onmessage=e=>{ const d=e.data; if(d.k==='pres'){ pairs.set(d.peer,{pr:d.pr,t:performance.now()}); } else if(d.k==='emit'){ (ecoute[d.topic]||[]).forEach(f=>f({peer:d.peer,sameTab:false,data:d.data})); } };
  setInterval(()=>{ bc.postMessage({k:'pres',peer:moi,pr:pres}); notifier(); },150);
  return { emit:(topic,data)=>{ bc.postMessage({k:'emit',peer:moi,topic,data}); return Promise.resolve(); },
    on:(topic,f)=>{ (ecoute[topic]=ecoute[topic]||[]).push(f); return ()=>{}; },
    presence:(patch)=>{ pres={...pres,...patch}; return Promise.resolve(); },
    onPeers:(f)=>{ cbPairs.push(f); setTimeout(notifier,0); return ()=>{}; } };
}
const r1=v=>Math.round(v*10)/10;
const num=(v,d=0)=>Number.isFinite(+v)?+v:d;
function emettreEtat(){
  const d={ rp:R.patrouilles?1:0, ph:G.phase, n:G.nuit, no:G.notre, tg:Math.round(G.tGarde), fx:G.feux, cd:G.code, ta:r1(G.tAvion), al:Math.round(G.alerte), li:G.livres, bch:G.bouches, vi:r1(G.vivres),
    st:[G.stock.rondins,G.stock.toiles,G.stock.cordes,G.stock.munitions,G.stock.explosif], tj:Math.round(G.tJour), jr:[G.jr.appel,G.jr.bois,G.jr.soupe,G.jr.piege,G.jr.midi,G.jr.soir,G.jr.matin,G.jr.convoi], ma:G.malades|0, mt:r1(G.mt), vc:G.vuDuCiel, da:G.deuxAbris?1:0, rt:r1(G.radioT), tp:r1(G.tPhase), fin:G.fin,
    m:[G.msg.id,G.msg.code,G.msg.a,G.msg.dur], pv:G.pv, co:coEtat(),
    av:G.avion?[r1(G.avion.x),r1(G.avion.z),G.avion.largue]:0, op:[OPS.indexOf(OP.etat),Math.round(OP.prog*100),OP.occ,OP.cvOn?1:0], cv:OP.conv.map(v=>[r1(v.x),r1(v.z),Math.round(v.ry*100)/100,CV_E.indexOf(v.e),CV_T.indexOf(v.t)]),
    c:CONT.map(c=>[r1(c.x),r1(c.y),r1(c.z),c.e,c.p||0,c.p2||0]),
    e:ENN.map(e=>[r1(e.x),r1(e.z),Math.round(e.ry*100)/100,e.etat[0],e.mort?1:0,e.tirs|0]),
    b:BOTS.map(b=>[r1(b.x),r1(b.z),Math.round(b.ry*100)/100,b.ch?(b.ch.k+b.ch.i):0,b.marche?1:0]),
    r:RONDINS.slice(0,150).map(r=>[r.id,r1(r.x),r1(r.z),r.p||0,Math.round((r.dir||0)*100)/100,r.g?1:0,r.p2||0]), rl:[...RELEVE].slice(0,8).map(([q,r])=>[q,Math.round(r.t/3*100)]), pg:PIEGES.slice(0,30).map(p=>[p.id,p.type==='charge'?1:0,r1(p.x),r1(p.z),Math.round(p.yaw*100)/100,p.arme?1:0]), bo:G.boums.slice(-4), ab:ABATIS.slice(0,20).map(a=>[r1(a.x),r1(a.z)]), nb:BATI.length, na:ABATTUS.length };
  envoyer('etat',d);
}
function emettreBati(depuis=0){ for(let i=depuis;i<BATI.length;i+=60) envoyer('bati',{l:BATI.slice(i,i+60).map(b=>[b.id,b.type,r1(b.x),Math.round(b.y*100)/100,r1(b.z),Math.round(b.yaw*100)/100,b.appui||0,b.pend?1:0])}); }
function emettreAbattus(){ for(let i=0;i<ABATTUS.length;i+=600) envoyer('abat',{o:i,l:ABATTUS.slice(i,i+600)}); }
function recevoirEtat(d){
  if(!d||typeof d!=='object') return;
  const PH=['radio','balisage','attente','ramassage','retour','garde','aube','jour','bilan'];
  if(PH.includes(d.ph)) G.phase=d.ph;
  if(d.rp&&!R.patrouilles){ R.patrouilles=true; G.represailles=true; }
  G.nuit=num(d.n,1); G.notre=num(d.no,-1); G.tGarde=num(d.tg); if(Array.isArray(d.fx)) G.feux=[0,1,2,3].map(i=>d.fx[i]?1:0); G.code=d.cd?1:0; G.tAvion=num(d.ta);
  G.alerte=num(d.al); G.livres=num(d.li); G.bouches=num(d.bch,26); G.vivres=num(d.vi);
  if(Array.isArray(d.st)) G.stock={rondins:num(d.st[0]),toiles:num(d.st[1]),cordes:num(d.st[2]),munitions:num(d.st[3]),explosif:num(d.st[4])};
  if(Array.isArray(d.jr)){ const J2=['appel','bois','soupe','piege','midi','soir','matin','convoi']; J2.forEach((k,i)=>G.jr[k]=num(d.jr[i])); } G.malades=num(d.ma);
  G.tJour=num(d.tj); G.mt=num(d.mt,-1); G.vuDuCiel=num(d.vc); G.deuxAbris=!!d.da; G.radioT=num(d.rt); G.tPhase=num(d.tp); G.fin=d.fin==='mort'?'mort':null;
  if(Array.isArray(d.m) && MSG[d.m[1]]) G.msg={id:num(d.m[0]),code:d.m[1],a:Array.isArray(d.m[2])?d.m[2].slice(0,4).map(v=>typeof v==='number'?v:String(v).slice(0,40)):[],dur:num(d.m[3],4.5)};
  if(d.pv && typeof d.pv==='object'){ const pv={}; for(const k of Object.keys(d.pv).slice(0,16)) pv[String(k).slice(0,40)]=num(d.pv[k],100); G.pv=pv; }
  if(d.co) coRecevoir(d.co);
  if(Array.isArray(d.op)){ OP.etat=OPS[num(d.op[0])]||'repos'; OP.prog=num(d.op[1])/100; OP.occ=num(d.op[2])|0; OP.cvOn=!!d.op[3]; }
  if(Array.isArray(d.cv)){ OP.conv=d.cv.slice(0,5).map(v=>({x:num(v[0]),z:num(v[1]),ry:num(v[2]),e:CV_E[num(v[3])]||'roule',t:CV_T[num(v[4])]||'esc',s:0})); }
  G.avion=Array.isArray(d.av)?{x:num(d.av[0]),z:num(d.av[1]),largue:num(d.av[2])}:null;
  const porteur=v=>v?String(v).slice(0,40):null;
  if(Array.isArray(d.c)){ CONT.length=0; for(const c of d.c.slice(0,20)) CONT.push({x:num(c[0]),y:num(c[1]),z:num(c[2]),e:['air','sol','porte','livre'].includes(c[3])?c[3]:'sol',p:porteur(c[4]),p2:porteur(c[5])}); }
  if(Array.isArray(d.e)){ ENN.length=0; for(const e of d.e.slice(0,24)) ENN.push({x:num(e[0]),z:num(e[1]),ry:num(e[2]),etat:{p:'patrouille',c:'cherche'}[e[3]]||'combat',mort:!!e[4],tirs:num(e[5])}); }
  if(Array.isArray(d.b)){ BOTS.length=0; d.b.slice(0,4).forEach((b,i)=>BOTS.push({nom:NOMS_BOTS[i]||'',x:num(b[0]),z:num(b[1]),ry:num(b[2]),ch:b[3]?{k:String(b[3])[0],i:num(String(b[3]).slice(1))}:null,marche:!!b[4]})); }
  if(Array.isArray(d.pg)){ PIEGES.length=0; for(const p of d.pg.slice(0,30)) PIEGES.push({id:num(p[0]),type:p[1]?'charge':'fil',x:num(p[2]),z:num(p[3]),yaw:num(p[4]),arme:!!p[5]}); }
  if(Array.isArray(d.bo)) G.boums=d.bo.slice(-4).filter(Array.isArray).map(b=>[num(b[0]),num(b[1]),num(b[2]),num(b[3])]);
  if(Array.isArray(d.ab)){ ABATIS.length=0; for(const a of d.ab.slice(0,20)) ABATIS.push({x:num(a[0]),z:num(a[1])}); }
  if(Array.isArray(d.r)){ RONDINS.length=0; for(const r of d.r.slice(0,150)) RONDINS.push({id:num(r[0]),x:num(r[1]),z:num(r[2]),p:porteur(r[3]),dir:num(r[4]),g:r[5]?1:0,p2:porteur(r[6])}); }
  G.rel={}; if(Array.isArray(d.rl)) for(const e of d.rl.slice(0,8)) if(Array.isArray(e)) G.rel[String(e[0]).slice(0,40)]=num(e[1]);
}
function recevoirBati(d){ if(!d||!Array.isArray(d.l)) return;
  for(const v of d.l.slice(0,60)){ if(!Array.isArray(v)) continue; const id=num(v[0]); const type=Math.max(0,Math.min(PIECES.length-1,num(v[1])|0));
    let b=BATI_ID.get(id); if(!b){ if(BATI.length>=MAX_BATI) continue; b={id,type}; batiAjout(b); }
    const n={type,x:num(v[2]),y:num(v[3]),z:num(v[4]),yaw:num(v[5]),appui:num(v[6])||null,pend:!!v[7]};
    if(b.pend!==n.pend||b.x!==n.x||b.z!==n.z||b.y!==n.y||b.yaw!==n.yaw||b.type!==n.type) BATI_V++;
    Object.assign(b,n); } }
function recevoirAbattus(d){ if(!d||!Array.isArray(d.l)) return; const o=num(d.o);
  d.l.slice(0,600).forEach((id,i)=>{ id=num(id,-1); if(id<0||id>=arbres.length) return; if(ABATTUS[o+i]===undefined) ABATTUS[o+i]=id; }); }

// =====================================================================
//  ACTIONS (executees par l'hote, pour lui-meme comme pour les autres)
// =====================================================================
function posJoueur(p){ if(p===NET.moi) return {x:J.x,z:J.z}; const j=JOUEURS.get(p); return j?{x:j.x,z:j.z}:null; }
function posPorteur(p){ if(typeof p==='string' && /^b\d$/.test(p)) return BOTS[+p.slice(1)]||null; return posJoueur(p); }
const MAX_RONDINS=4;
const RELEVE=new Map();                 // hote : camarade a terre -> {t,last} (3 s de maintien pour le relever)
const relPct=q=>estHote()?(RELEVE.has(q)?RELEVE.get(q).t/3*100:0):((G.rel&&G.rel[q])||0);
const estGrume=p=>RONDINS.find(r=>r.g&&(r.p===p||r.p2===p));
const nbR=p=>{ let n=0; for(const r of RONDINS) if(r.p===p&&!r.g) n++; return n; };
function porte(p){ return CONT.some(c=>c.e==='porte'&&(c.p===p||c.p2===p)) || RONDINS.some(r=>r.p===p||r.p2===p) || COLIS.some(c=>c.p===p); }
function appliquerAction(a,p){
  if(!a||typeof a!=='object') return;
  let pos=posJoueur(p); if(!pos) return;
  // la presence arrive par a-coups : on prend la position jointe a l'action si elle reste plausible
  const px=num(a.px,NaN), pz=num(a.pz,NaN);
  if(Number.isFinite(px) && Number.isFinite(pz) && Math.hypot(px-pos.x,pz-pos.z)<12) pos={x:px,z:pz};
  if((G.pv[p]??100)<=0) return;
  const pres=(o,r)=>Math.hypot(pos.x-o.x,pos.z-o.z)<r;
  const t=a.t;
  if(t==='radio' && G.phase==='radio' && G.radioT<=0 && pres(RADIO,4)){ G.radioT=0.001; }
  else if(t==='feu' && G.phase==='balisage'){ const i=num(a.i,-1); const f=FEUX[i]; if(f && !G.feux[i] && pres(f,4.5)){ G.feux[i]=1; const n=G.feux.reduce((s,v)=>s+v,0); bruitH(f.x,f.z,6);
      if(n<NB_FEUX) annonce('feu',[n]); else { G.phase='attente'; G.tAvion=26; G.code=0; annonce('feux3',[],6); } } }
  else if(t==='prendre_c'){ const c=CONT[num(a.i,-1)]; if(c && c.e==='sol' && !porte(p) && pres(c,4.2)){ c.e='porte'; c.p=p; } }
  else if(t==='aider_c'){ const c=CONT.find(c=>c.e==='porte'&&c.p!==p&&!c.p2&&Math.hypot(c.x-pos.x,c.z-pos.z)<3.6); if(c && !porte(p)){ c.p2=p; annonce('deux',[p],2.5); } }
  else if(t==='poser_c'){ const c=CONT.find(c=>c.e==='porte'&&(c.p===p||c.p2===p)); if(c){
      if(Math.hypot(pos.x-CAMP.x,pos.z-CAMP.z)<CAMP.r*0.75) livrer(c,p);
      else if(c.p2===p) c.p2=null;                                  // le second lache : l'autre garde tout le poids
      else { c.e='sol'; c.p=null; c.p2=null; c.x=pos.x; c.z=pos.z; c.y=H(pos.x,pos.z)+0.5; } } }
  else if(t==='veille'){ if((G.phase==='attente'||G.phase==='ramassage') && Math.hypot(pos.x-VEILLE_POSTE.x,pos.z-VEILLE_POSTE.z)<3.6){ if(COOP.ecoute===p) COOP.ecoute=null; else if(!COOP.ecoute){ COOP.ecoute=p; annonce('veille_prise',[p],4); } } }
  else if(t==='corde'){ if((G.pv[p]??100)>0) CORDE.set(p,performance.now()/1000); }
  else if(t==='colis') coColis(p,pos);
  else if(t==='lampe') coLampe(p,pos);
  else if(t==='traine') coTraine(p,pos,a);
  else if(t==='baroud') coBaroud(p,pos);
  else if(t==='relever'){ const q=String(a.q||'').slice(0,40); if(q!==p && (G.pv[q]??100)<=0 && !COOP.morts[q] && !porte(p)){ const pq=posJoueur(q); if(pq && pres(pq,2.8)){
      const now=performance.now()/1000; let r=RELEVE.get(q); if(!r||now-r.last>1.3) r={t:0,last:now}; r.t+=Math.min(0.6,now-r.last); r.last=now; RELEVE.set(q,r);
      if(r.t>=3){ RELEVE.delete(q); G.pv[q]=40; annonce('releve',[p,q],4); } } } }
  else if(t==='prendre_r' && (RONDINS.find(r=>r.id===num(a.id))||{}).g){ const r=RONDINS.find(r=>r.id===num(a.id));
    if(!porte(p) && pres(r,3.6)){ if(!r.p) { r.p=p; annonce('grume',[],5); } else if(!r.p2 && r.p!==p){ r.p2=p; annonce('deux_g',[p],3); } } }
  else if(t==='prendre_r'){ const r=RONDINS.find(r=>r.id===num(a.id)); if(r && !r.p && !CONT.some(c=>c.e==='porte'&&(c.p===p||c.p2===p)) && nbR(p)<MAX_RONDINS && pres(r,3.4)) r.p=p; }
  else if(t==='poser_r' && estGrume(p)){ const g=estGrume(p);
    if(pres(TAS,5) && g.p2){ RONDINS.splice(RONDINS.indexOf(g),1); for(let k=0;k<4;k++){ G.stock.rondins++; auTas(); } }
    else if(g.p2===p) g.p2=null;
    else if(g.p2){ g.p=g.p2; g.p2=null; }
    else { g.p=null; g.x=pos.x; g.z=pos.z; } }
  else if(t==='poser_r'){ const mine=RONDINS.filter(r=>r.p===p); if(mine.length){ if(pres(TAS,5)){ for(const r of mine){ RONDINS.splice(RONDINS.indexOf(r),1); G.stock.rondins++; auTas(); } }       // au tas : tout ce qu'on porte
      else { const r=mine[mine.length-1]; r.p=null; r.x=pos.x+(Math.random()-0.5)*1.2; r.z=pos.z+(Math.random()-0.5)*1.2; } } }
  else if(t==='abattre'){ const ar=arbres[num(a.i,-1)]; if(ar && ar.debout && !ABATTUS.includes(ar.id) && pres(ar,6)) abattreH(ar,pos,p); }
  else if(t==='poser'){ const type=num(a.type,-1); const P=PIECES[type]; if(!P||!abordable(P.cout)||BATI.length>=MAX_BATI) return;
    const x=num(a.x),y=num(a.y),z=num(a.z); if(Math.hypot(x-pos.x,z-pos.z)>R.portee+1.5) return;
    for(const k in P.cout) if(!INFINI[k]) G.stock[k]-=P.cout[k];
    const b={id:prochainId++,type,x,y,z,yaw:num(a.yaw),appui:num(a.appui)||null,pend:P.lourd,t:0};
    batiAjout(b); emettreBati(BATI.length-1);
    if(P.lourd) annonce('lourd',[type],3.5); else { bruitH(x,z,2); verifierAbris(); } }
  else if(t==='tir') tirH(pos,num(a.yaw));
  else if(t==='caillou'){ const x=num(a.x), z=num(a.z); if(Math.hypot(x-pos.x,z-pos.z)<45) bruitH(x,z,1.3); }
  else if(t==='siffler'){ SIF.x=pos.x; SIF.z=pos.z; SIF.t=6; bruitH(pos.x,pos.z,2.5); }
  else if(t==='piege'){ const ty=a.type==='charge'?'charge':'fil', k=ty==='charge'?'explosif':'cordes';
    if((!INFINI[k] && (G.stock[k]||0)<1) || PIEGES.length>=30) return;
    const x=num(a.x),z=num(a.z); if(Math.hypot(x-pos.x,z-pos.z)>4) return;
    if(!INFINI[k]) G.stock[k]--; PIEGES.push({id:prochainId++,type:ty,x,z,yaw:num(a.yaw),arme:true,t:0}); bruitH(x,z,1); if(G.phase==='jour' && !G.jr.piege && distPoly(x,z,ROUTE)<6){ G.jr.piege=1; annonce('piege_ok',[],4); } else annonce(ty==='charge'?'charge_pose':'fil_pose',[],4); }
  else if(t==='desarmer'){ const p=PIEGES.find(p=>p.id===num(a.id)); if(p && pres(p,3)){ PIEGES.splice(PIEGES.indexOf(p),1); G.stock[p.type==='charge'?'explosif':'cordes']++; } }
  else if(t==='mun' && pres(CAISSE,4)) G.stock.munitions=Math.max(0,G.stock.munitions-Math.max(0,Math.min(30,num(a.n))));
  else if(t==='appel' && G.phase==='jour' && pres(FOYER,4) && !G.jr.appel && heureJeu()<9.5){ G.jr.appel=1; G.alerte=Math.max(0,G.alerte-4); annonce('appel_ok',[G.bouches],5); }
  else if(t==='soupe' && G.phase==='jour' && pres(FOYER,4) && !G.jr.soupe && heureJeu()>=11.5 && heureJeu()<14){ G.jr.soupe=1; G.vivres=Math.max(0,G.vivres-0.25); G.malades=Math.max(0,(G.malades||0)-1); annonce('soupe_ok',[],5); }
  else if(t==='fin_jour' && G.phase==='jour' && pres(FOYER,4) && heureJeu()>=16 && !opOccupeJournee()) bilan();
  else if(t==='tenir') opTenir(num(a.s,-1),p);
  else if(t==='appuyer') opAppuyer(p,pos);
  else if(t==='suite' && G.phase==='bilan' && G.fin!=='mort') nuitSuivante();
}
function tirH(o,yaw){
  const d={x:-Math.sin(yaw),z:-Math.cos(yaw)}; let best=null,bd=1e9;
  for(const e of ENN){ if(e.mort) continue; const vx=e.x-o.x, vz=e.z-o.z, dist=Math.hypot(vx,vz); if(dist>70||dist<0.01) continue; if((vx*d.x+vz*d.z)/dist>0.985 && dist<bd){ bd=dist; best=e; } }
  if(best){ best.pv--; if(best.pv<=0) best.mort=true; }
  bruitH(o.x,o.z,22);
}
function sifflerRecu(j){ son('sifflet',j.x,j.z); const d=Math.round(Math.hypot(j.x-J.x,j.z-J.z)); if(d<=150) afficher(`${j.nom} siffle <span class="d">&middot; ${d} m</span>`,2.2); }
// un bruit fait monter l'alerte ; les patrouilles proches l'entendent (rayon = 4 x force), lui tournent la tete puis vont voir apres un temps de reaction.
// Pas pendant la radio : personne ne vient pendant l'ecoute.
function bruitH(x,z,force,rayon){
  G.alerte=Math.min(100,G.alerte+force*0.5);
  if(G.phase==='radio') return;
  const ray=rayon||force*4;
  for(const e of ENN){ if(e.mort || (e.etat!=='patrouille'&&e.etat!=='piste'&&e.etat!=='cherche')) continue;
    if(Math.hypot(e.x-x,e.z-z)<ray && (rayon||force>=10||Math.random()<0.6)){ if(e.etat!=='cherche') e.delai=1.5+Math.random()*2.5; e.etat='cherche'; e.cx=x; e.cz=z; e.piste=null; } }
}
function livrer(c,p){
  c.e='livre'; c.p=null; c.p2=null; G.livres++;
  G.stock.toiles++; G.stock.cordes++; G.vivres+=0.5; G.stock.munitions+=24; G.stock.explosif++;
  annonce('livre',[p,G.livres,CONT.length],3);
  if(G.livres>=objectifLivraison() && G.phase==='ramassage') retourCamp();
}
function retourCamp(){ G.phase='retour'; G.tPhase=0; annonce('retour',[],7); }
function abattreH(a,pos,cutter){
  ABATTUS.push(a.id); emettreAbattus();
  let dir=Math.atan2(a.x-pos.x, a.z-pos.z), corde=null;
  { const now=performance.now()/1000; let bd=1e9; for(const [q,t] of CORDE){ if(now-t>1.3||q===cutter) continue; const pq=posJoueur(q); if(!pq||(G.pv[q]??100)<=0) continue; const d=Math.hypot(pq.x-a.x,pq.z-a.z); if(d>=4&&d<=26&&d<bd){ bd=d; corde=q; dir=Math.atan2(pq.x-a.x,pq.z-a.z); } } }       // a la corde : le tronc tombe du cote de celui qui tire
  const nr=R.rondinsParArbre+(corde?1:0);
  for(let r=0;r<nr;r++){ const d=2+r*2.6, lat=(r%2?-1:1)*(1.3+0.15*r); RONDINS.push({id:prochainId++,x:a.x+Math.sin(dir)*d+Math.cos(dir)*lat,z:a.z+Math.cos(dir)*d-Math.sin(dir)*lat,p:null,dir}); }       // poses a cote du tronc couche
  if((a.haut||0)>=20) RONDINS.push({id:prochainId++,x:a.x+Math.sin(dir)*(2+nr*2.6+1.8),z:a.z+Math.cos(dir)*(2+nr*2.6+1.8),p:null,p2:null,dir,g:1});
  bruitH(a.x,a.z,R.bruitAbattre*(corde?0.5:1));
  // si le tronc couvre le chemin des patrouilles, c'est un abattis
  let surChemin=false; for(let d=0; d<=16; d+=2){ const x=a.x+Math.sin(dir)*d, z=a.z+Math.cos(dir)*d; if(distPoly(x,z,ROUTE)<2.5){ surChemin=true; ABATIS.push({x,z}); break; } }
  annonce(surChemin?'abatis':(corde?'corde':'arbre'),[corde],5);
}
function auTas(){ if(G.phase!=='jour') return; G.jr.bois++; if(G.jr.bois===R.bois) annonce('bois_ok',[],5); }
function verifierAbris(){ if(abris()>=2 && !G.deuxAbris){ G.deuxAbris=true; annonce('abris2',[],5); } }
function aube(){ G.phase='aube'; G.tPhase=0; annonce('aube',[],6); }
function bilan(){ G.phase='bilan'; G.tPhase=0; }
function nuitSuivante(){
  ENN.length=0; OP.etat='repos'; OP.cvOn=false; OP.conv=[];
  G.nuit++; G.tracesVues=0; G.phase='radio'; G.feux=[0,0,0,0]; G.livres=0; G.avion=null; G.fin=null; G.radioT=0; G.tPhase=0;
  const dehors=Math.max(0,G.bouches-places()); G.malades=Math.max(0,(G.malades||0)+Math.floor(dehors/6)+(G.jr.bois>=R.bois?-1:1));
  G.vivres=Math.max(0,G.vivres-1-dehors*0.01); G.alerte=Math.max(0,G.alerte*0.7); G.pv={}; for(const k in COOP.morts) G.pv[k]=0; COOP.baroud={}; COOP.tire={};
  const n=Math.min(22,patrouillesBase()+Math.floor(G.alerte/25));
  for(let i=0;i<n;i++) nouvelEnnemi(0.08+i*(0.85/n), i%2?1:-1);
  preparerRadio(G.nuit);
  annonce('nuit',[G.nuit],4);
  sauver();
}
function nouvelEnnemi(t,sens){ if(!R.patrouilles) return; const p=posRoute(t); ENN.push({x:p.x,z:p.z,ry:0,t,sens,vit:0.018,etat:'patrouille',alerte:0,pv:2,tir:0,mort:false,tirs:0,cx:0,cz:0}); }
function reprendreCommeHote(){
  for(const e of ENN){ if(e.t===undefined){ Object.assign(e,{t:0.5,sens:1,vit:0.018,alerte:0,pv:e.mort?0:2,tir:0,cx:e.x,cz:e.z}); } }
  prochainId=Math.max(prochainId, ...BATI.map(b=>b.id+1), ...RONDINS.map(r=>r.id+1), 1);
}
for(let i=0;i<2;i++) nouvelEnnemi(0.2+i*0.45, i%2?1:-1);

// =====================================================================
//  SIMULATION (hote seulement)
// =====================================================================
function simuler(dt){
  G.tPhase+=dt;
  const nb=Math.max(0, R.groupe - joueursActifs().length);   // camarades simules : completent le groupe
  while(BOTS.length<nb){ const i=BOTS.length; BOTS.push({nom:NOMS_BOTS[i],x:J.x-2+i*4,z:J.z-2,ry:0,ch:null}); }
  while(BOTS.length>nb){ const i=BOTS.length-1, id='b'+i; BOTS.pop(); for(const c of CONT) if(c.p===id){ c.e='sol'; c.p=null; } for(const r of RONDINS){ if(r.p===id) r.p=null; if(r.p2===id) r.p2=null; } }
  if(G.phase==='radio' && G.radioT>0){ const avant=Math.floor((G.radioT-1)/2.6); G.radioT+=dt; const i=Math.floor((G.radioT-1)/2.6);
    if(i!==avant && i>=0 && i<MESSAGES.length) annonce('radio',[i,MESSAGES[i]], i===G.notre?6:2.6);
    if(i>=MESSAGES.length){ G.radioT=0;
      if(G.notre>=0){ G.phase='balisage'; annonce('monter',[],5); }
      else { G.phase='garde'; G.tGarde=R.patrouilles?150:35; annonce('pasnous',[],6); nouvelEnnemi(0.3,1); } } }
  if(G.phase==='garde'){ G.tGarde-=dt; if(G.tGarde<=0){ annonce('garde_fin',[],5); aube(); } }
  if(G.phase==='attente'){ G.tAvion-=dt; G.alerte=Math.min(100,G.alerte+dt*1.3); if(G.tAvion<=0 && !G.avion){ G.avion={x:DZ.x-420,z:DZ.z-108,t:0,largue:0,nc:nbConteneurs()}; annonce('avion',[],5); } }
  if(G.avion && !G.code && G.avion.x<DZ.x-30){ const blanc=FEUX[3];
    if(joueursActifs().some(j=>j.lampe && Math.hypot(j.x-blanc.x,j.z-blanc.z)<8)){ G.code=1; annonce('code',[],4); } }
  if(G.avion){ const a=G.avion; a.t+=dt; a.x+=62*dt; a.z+=16*dt;
    const nc=a.nc||nbConteneurs(), pas=Math.min(0.55,1.65/Math.max(1,nc-1));   // la rafale garde la meme longueur quel que soit le nombre de conteneurs
    if(a.x>DZ.x-30 && a.largue<nc && a.t>a.largue*pas+3.2){ { const e=G.code?1:3.2; CONT.push({x:a.x+(Math.random()-0.5)*14*e,y:120,z:a.z+(Math.random()-0.5)*20*e,e:'air',p:null}); } a.largue++;
      if(a.largue>=nc){ G.phase='ramassage'; annonce('conts',[nc],6); coSpawnColis(); G.feux=[0,0,0,0]; nouvelEnnemi(0.5,1); } }
    if(a.x>DZ.x+700) G.avion=null; }
  for(const c of CONT){
    if(c.e==='air'){ const s=H(c.x,c.z)+0.5; c.y=Math.max(s, c.y-11*dt); if(c.y<=s) c.e='sol'; }
    if(c.e==='porte'){ const q=posPorteur(c.p);
      if(q){ let x=q.x, z=q.z;
        if(c.p2){ const q2=posPorteur(c.p2); if(q2 && Math.hypot(q2.x-q.x,q2.z-q.z)<7){ x=(q.x+q2.x)/2; z=(q.z+q2.z)/2; } else c.p2=null; }       // a plus de 7 m, le second a lache
        c.x=x; c.z=z; c.y=H(x,z)+1.1; }
      else if(c.p2 && posPorteur(c.p2)){ c.p=c.p2; c.p2=null; }       // le premier est tombe : le second reprend seul
      else { c.e='sol'; c.p=null; c.p2=null; c.y=H(c.x,c.z)+0.5; } } }
  for(const r of RONDINS){ if(r.g){ const q1=r.p&&posPorteur(r.p), q2=r.p2&&posPorteur(r.p2);
      if(!q1&&q2){ r.p=r.p2; r.p2=null; } else if(!q1&&!q2){ r.p=null; r.p2=null; }
      const a1=r.p&&posPorteur(r.p), a2=r.p2&&posPorteur(r.p2); if(a1&&a2){ r.x=(a1.x+a2.x)/2; r.z=(a1.z+a2.z)/2; r.dir=Math.atan2(a2.x-a1.x,a2.z-a1.z); } else if(a1){ r.x=a1.x; r.z=a1.z; }
      continue; }
    if(r.p){ const q=posPorteur(r.p); if(q){ r.x=q.x; r.z=q.z; } else r.p=null; } }
  { const now=performance.now()/1000; for(const [q,r] of RELEVE) if(now-r.last>1.3) RELEVE.delete(q); }
  if(G.phase==='aube' && G.tPhase>2.9){
    G.phase='jour'; G.tPhase=0; ENN.length=0; CONT.length=0; COLIS.length=0; G.feux=[0,0,0,0];
    G.bouches+=R.arrivants; G.tJour=0; G.tJourVis=0; G.jr={appel:0,bois:0,soupe:0,piege:0,midi:0,soir:0,matin:0,convoi:0}; opNouveauJour(); G.mt=-1; G.vuDuCiel=0; G.deuxAbris=abris()>=2; G.pv={}; for(const k in COOP.morts) G.pv[k]=0;
    BOTS.forEach((b,i)=>{ b.x=CAMP.x+3+i*2; b.z=CAMP.z+6; b.ch=null; });
    annonce('arrivants',[G.bouches],7);
  }
  if(G.phase==='jour'){
    G.tJour+=dt*opHorloge(); G.tJourVis=G.tJour;
    { const h=heureJeu(); if(!G.jr.matin && G.tJour>9){ G.jr.matin=1; annonce('matin',[],6); }
      if(!G.jr.midi && h>=11.5){ G.jr.midi=1; annonce('midi',[],5); }
      if(!G.jr.quinze && h>=15 && h<16){ G.jr.quinze=1; annonce('quinze',[],6); }
      if(!G.jr.soir && h>=16){ G.jr.soir=1; annonce('soir',[],6); } }
    if(G.mt<0 && !G.mouchardFait && G.tJour>R.dureeJour*R.mouchardA){ G.mt=0; annonce('mouchard',[],5); }
    if(G.mt>=0){ G.mt+=dt; if(G.mt>28){ G.mt=-1; G.mouchardFait=true; const n=exposees(); G.vuDuCiel=n; G.alerte=Math.min(100,G.alerte+n*9); annonce('vu',[n],6); } }
    if(G.tJour>=R.dureeJour && !opOccupeJournee()) bilan();
    simOperation(dt);
    for(const b of BATI){ if(!b.pend) continue;   // pieces lourdes : deux paires de bras a cote
      const n=joueursActifs().filter(j=>Math.hypot(j.x-b.x,j.z-b.z)<5).length + BOTS.filter(q=>Math.hypot(q.x-b.x,q.z-b.z)<3.2).length;
      if(n>=2){ b.t=(b.t||0)+dt; if(b.t>1.6){ b.pend=false; BATI_V++; emettreBati(BATI.indexOf(b)); bruitH(b.x,b.z,R.bruitPoseLourde);
        if(PIECES[b.type].nom==='Barrage' && distPoly(b.x,b.z,ROUTE)<4){ ABATIS.push({x:b.x,z:b.z}); annonce('barrage',[],5); } else annonce('tenu',[b.type],2.5); verifierAbris(); } } }
  } else G.mouchardFait=false;
  noterTraces(dt);
  if(['balisage','attente','ramassage','garde'].includes(G.phase) || (G.phase==='jour' && ENN.length)) simEnnemis(dt);       // pas de patrouille pendant la radio
  simBots(dt);
  simCoop(dt);
  if(G.phase!=='bilan' && G.phase!=='aube'){ const vivants=joueursActifs().filter(j=>(G.pv[j.peer]??100)>0); if(vivants.length===0){ G.fin='mort'; bilan(); } }
}
function vuPar(e,j){
  const dx=j.x-e.x, dz=j.z-e.z, d=Math.hypot(dx,dz)||0.01;
  let portee=20+(j.lampe?24:0)+(j.it==='torche'?16:0)+G.feux.reduce((s,v)=>s+v,0)*4; if(j.acc) portee*=0.55; if(d>portee) return false;
  if(Math.sin(e.ry)*dx/d+Math.cos(e.ry)*dz/d < 0.55) return false;
  for(let t=0.2;t<1;t+=0.12){ if(masque(e.x+dx*t, e.z+dz*t)) return false; }
  return true;
}
function explosion(x,z){
  const id=prochainId++; G.boums.push([id,r1(x),r1(z),r1(H(x,z))]); if(G.boums.length>4) G.boums.shift();
  let morts=0;
  for(const e of ENN){ if(e.mort) continue; const d=Math.hypot(e.x-x,e.z-z); if(d<7){ e.mort=true; morts++; } else if(d<40){ e.etat='cherche'; e.cx=x; e.cz=z; } }
  for(const j of joueursActifs()){ const d=Math.hypot(j.x-x,j.z-z); if(d<9) G.pv[j.peer]=(G.pv[j.peer]??100)-Math.round(90*(1-d/9)); }
  bruitH(x,z,40,360); G.alerte=Math.min(100,G.alerte+12);
  annonce('boum',[morts],5);
}
function simPieges(dt){
  for(let i=PIEGES.length-1;i>=0;i--){ const p=PIEGES[i];
    if(!p.arme){ p.t-=dt; if(p.t<=0) p.arme=true; continue; }
    const pres=ENN.find(e=>!e.mort && Math.hypot(e.x-p.x,e.z-p.z)<(p.type==='charge'?2.0:2.6));
    if(!pres) continue;
    if(p.type==='charge'){ PIEGES.splice(i,1); explosion(p.x,p.z); }
    else { p.arme=false; p.t=25; G.boums.push([prochainId++,r1(p.x),r1(p.z),-999]); if(G.boums.length>4) G.boums.shift(); annonce('fil',[Math.round(p.x),Math.round(p.z)],5); }
  }
}
// traces dans la neige (hote) : chaque maquisard laisse une piste ; une patrouille qui la croise la remonte.
// Sur le chemin forestier, la neige est tassee : pas de trace.
const TRACES=[], DERN=new Map(); let horloge=0;
function noterTraces(dt){ horloge+=dt;
  const qui=[...joueursActifs().map(j=>[j.peer,j.x,j.z]), ...BOTS.map((b,i)=>['b'+i,b.x,b.z])];
  for(const [id,x,z] of qui){ const d=DERN.get(id); if(d && Math.hypot(x-d[0],z-d[1])<1.6) continue; DERN.set(id,[x,z]);
    if(distPoly(x,z,ROUTE)<2.4) continue; TRACES.push({id,x,z,t:horloge}); }
  while(TRACES.length && (TRACES.length>2500 || horloge-TRACES[0].t>R.vieTraces)) TRACES.shift();
}
function suivreTrace(e){
  if(!e.piste){ for(let i=TRACES.length-1;i>=0;i--){ const q=TRACES[i]; if(Math.hypot(q.x-e.x,q.z-e.z)<3.6){ e.piste={id:q.id,t:q.t}; e.etat='piste'; e.alerte=Math.min(1,e.alerte+0.2);
      if(!G.tracesVues){ G.tracesVues=1; annonce('traces',[],6); G.alerte=Math.min(100,G.alerte+8); } return; } } }
}
function simEnnemis(dt){
  simPieges(dt);
  const js=joueursActifs().filter(j=>(G.pv[j.peer]??100)>0);
  for(const e of ENN){ if(e.mort) continue;
    const cible=js.find(j=>COOP.baroud[j.peer]&&Math.hypot(e.x-j.x,e.z-j.z)<70)||js.find(j=>vuPar(e,j));
    if(cible){ e.etat='combat'; e.cx=cible.x; e.cz=cible.z; e.cible=cible.peer; e.alerte=Math.min(1,e.alerte+dt*0.5); } else e.alerte=Math.max(0,e.alerte-dt*0.4);
    let tx,tz,v;
    if(e.etat==='patrouille'){ e.cT=(e.cT||0)-dt; if(e.cT<=0){ e.cT=0.5; suivreTrace(e); } }
    if(e.etat==='piste'){ const q=TRACES.find(q=>q.id===e.piste.id && q.t>e.piste.t);
      if(!q){ e.etat='cherche'; e.cx=e.x+(Math.random()-0.5)*20; e.cz=e.z+(Math.random()-0.5)*20; e.piste=null; tx=e.cx; tz=e.cz; v=3; }
      else { tx=q.x; tz=q.z; v=2.9; if(Math.hypot(q.x-e.x,q.z-e.z)<1.6) e.piste.t=q.t; } }
    else if(e.etat==='patrouille' && e.conv){ tx=e.x; tz=e.z; v=0.001; }
    else if(e.etat==='patrouille'){ e.t+=e.sens*e.vit*dt; if(e.t>0.97||e.t<0.03) e.sens*=-1; const q=posRoute(e.t); tx=q.x; tz=q.z; v=2.2;
      const ab=ABATIS.find(a=>Math.hypot(a.x-e.x,a.z-e.z)<3.5);
      if(ab){ e.sens*=-1; e.t+=e.sens*0.01; e.alerte=Math.min(1,e.alerte+0.3); if(!ab.vu){ ab.vu=1; annonce('bute',[],5); bruitH(ab.x,ab.z,6); } } }
    else if(e.etat==='cherche'){ tx=e.cx; tz=e.cz; v=3.0; if(e.delai>0){ e.delai-=dt; v=0.001; } else if(Math.hypot(e.x-tx,e.z-tz)<3) e.etat='patrouille'; }       // il s'arrete, tourne la tete, puis va voir
    else { tx=e.cx; tz=e.cz; v=3.9; e.tir-=dt;
      if(e.alerte>0.75 && e.tir<=0){ e.tir=2+Math.random()*1.5; e.tirs++; const j=js.find(j=>j.peer===e.cible);
        if(j && Math.hypot(e.x-j.x,e.z-j.z)<28 && Math.random()<0.4) G.pv[j.peer]=(G.pv[j.peer]??100)-16; }
      if(!cible && js.every(j=>Math.hypot(e.x-j.x,e.z-j.z)>40)) e.etat='cherche'; }
    const dx=tx-e.x, dz=tz-e.z, d=Math.hypot(dx,dz)||1;
    if(d>2){ const nx=e.x+dx/d*v*dt, nz=e.z+dz/d*v*dt; if(!bloque(nx,nz)){ e.x=nx; e.z=nz; } else { e.x+=dz/d*v*dt; e.z-=dx/d*v*dt; } e.ry=Math.atan2(dx,dz); }
    { const [rx,rz]=repousser(e.x,e.z); e.x=rx; e.z=rz; }
  }
}
function simBots(dt){
  SIF.t=Math.max(0,SIF.t-dt); opBots();
  BOTS.forEach((b,i)=>{
    const id='b'+i; let tx,tz;
    if(G.phase==='ramassage' && !b.ch){                               // un camarade libre va d'abord aider a porter un conteneur qu'un humain tient seul
      const kh=CONT.findIndex(c=>c.e==='porte'&&!c.p2&&c.p&&!/^b\d$/.test(c.p)&&Math.hypot(c.x-b.x,c.z-b.z)<40);
      if(kh>=0){ const c=CONT[kh]; tx=c.x+(i?1.3:-1.3); tz=c.z+0.8; if(Math.hypot(b.x-c.x,b.z-c.z)<2.6){ c.p2=id; b.ch={k:'c2',i:kh}; } } }
    if(G.phase==='ramassage' && !b.ch && tx===undefined){ const k=CONT.findIndex(c=>c.e==='sol'); if(k>=0){ const c=CONT[k]; tx=c.x; tz=c.z; if(Math.hypot(b.x-tx,b.z-tz)<2.4){ c.e='porte'; c.p=id; b.ch={k:'c',i:k}; } } }
    if(b.ch && b.ch.k==='c2'){ const c=CONT[b.ch.i]; if(!c||c.e!=='porte'||c.p2!==id) b.ch=null; else { tx=c.x+(i?1.3:-1.3); tz=c.z+0.8; } }
    if(b.ch && b.ch.k==='c'){ const c=CONT[b.ch.i]; if(!c||c.e!=='porte'||c.p!==id) b.ch=null; else { tx=CAMP.x; tz=CAMP.z; if(Math.hypot(b.x-CAMP.x,b.z-CAMP.z)<CAMP.r*0.75){ b.ch=null; livrer(c,id); } } }
    if(G.phase==='jour'){
      if(!b.ch){ const gh=RONDINS.find(r=>r.g&&r.p&&!r.p2&&!/^b\d$/.test(r.p)&&Math.hypot(r.x-b.x,r.z-b.z)<45); if(gh){ tx=gh.x+(i?1.4:-1.4); tz=gh.z+0.8; if(Math.hypot(b.x-gh.x,b.z-gh.z)<2.8){ gh.p2=id; b.ch={k:'h',i:gh.id}; annonce('deux_g',[id],3); } } }
      if(b.ch && b.ch.k==='h'){ const g=RONDINS.find(r=>r.id===b.ch.i); if(!g||g.p2!==id) b.ch=null; else { tx=g.x+(i?1.4:-1.4); tz=g.z+0.8; } }
      const ch=BATI.find(x=>x.pend && (!x.aide||x.aide===id));
      if(ch && !b.ch && !(b.ch&&b.ch.k==='h')){ ch.aide=id; tx=ch.x+0.8; tz=ch.z+0.8; }
      else if(!b.ch){
        const w=i===0 ? joueursActifs().find(j=>j.w) : null;
        if(w){ const a=(w.peer===NET.moi&&J.travail)?J.travail.arbre:null; tx=(a?a.x:w.x)+1.6; tz=(a?a.z:w.z)+1.2; }
        else { const r=RONDINS.find(r=>!r.p&&!r.g); if(r){ tx=r.x; tz=r.z; if(Math.hypot(b.x-tx,b.z-tz)<2.0){ r.p=id; b.ch={k:'r',i:r.id}; } } } }
      if(b.ch && b.ch.k==='r'){ const r=RONDINS.find(r=>r.id===b.ch.i); if(!r||r.p!==id) b.ch=null; else { tx=TAS.x; tz=TAS.z; if(Math.hypot(b.x-TAS.x,b.z-TAS.z)<3){ RONDINS.splice(RONDINS.indexOf(r),1); b.ch=null; G.stock.rondins++; auTas(); } } }
    }
    if(SIF.t>0 && !b.ch){ tx=SIF.x+(i?1.5:-1.5); tz=SIF.z+1.0; }       // sifflet : ils lachent tout et rappliquent
    { const oc=OP.botCible&&OP.botCible[i]; if(oc && !b.ch){ tx=oc.x; tz=oc.z; if(oc.i>=0 && Math.hypot(b.x-tx,b.z-tz)<1.5){ if(oc.i===4) opBotAppuie(); else OP.tenu.set(oc.i+'|'+id,horloge); } } }
    // suit en retrait, de biais, jamais devant la camera
    if(tx===undefined){ const sy=Math.sin(J.yaw), cy=Math.cos(J.yaw), cote=i?2.2:-2.2; tx=J.x+sy*2.6+cy*cote; tz=J.z+cy*2.6-sy*cote;
      if(Math.hypot(b.x-tx,b.z-tz)<3.5 && Math.hypot(b.x-J.x,b.z-J.z)>1.8){ tx=b.x; tz=b.z; } }
    if(COOP.silence){ tx=b.x; tz=b.z; }
    if(G.phase==='retour'){ const a=i*2.4; tx=CAMP.x+Math.cos(a)*3; tz=CAMP.z+Math.sin(a)*3; }
    const dx=tx-b.x, dz=tz-b.z, d=Math.hypot(dx,dz)||1; const v=b.ch?((b.ch.k==='c2'||b.ch.k==='h')?(d>3?5.2:3.4):(b.ch.k==='c'&&CONT[b.ch.i]&&CONT[b.ch.i].p2?3.4:2.6)):((d>12||(SIF.t>0&&d>3))?5.6:3.4);
    if(d>1.2){ let nx=b.x+dx/d*v*dt, nz=b.z+dz/d*v*dt; const df=Math.hypot(nx-FOYER.x,nz-FOYER.z); if(df<1.6){ nx=FOYER.x+(nx-FOYER.x)/df*1.6; nz=FOYER.z+(nz-FOYER.z)/df*1.6; } if(!bloque(nx,nz)){ b.x=nx; b.z=nz; } else { b.x+=dz/d*v*dt; b.z-=dx/d*v*dt; } b.ry=Math.atan2(dx,dz); b.marche=true; } else b.marche=false;
    { const [rx,rz]=repousser(b.x,b.z); b.x=rx; b.z=rz; }
    // ne traverse personne : ecart minimal avec les joueurs et les autres camarades
    const autour=[[J.x,J.z,1.3],...joueursActifs().filter(j=>j.peer!==NET.moi).map(j=>[j.x,j.z,1.3]),...BOTS.filter(q=>q!==b).map(q=>[q.x,q.z,0.9])];
    for(const [ox,oz,rmin] of autour){ const ex=b.x-ox, ez=b.z-oz, de=Math.hypot(ex,ez); if(de<rmin){ const k=de>0.01?1/de:1, ux=de>0.01?ex*k:Math.cos(i*2.1), uz=de>0.01?ez*k:Math.sin(i*2.1); const nx=ox+ux*rmin, nz=oz+uz*rmin; if(!bloque(nx,nz)){ b.x=nx; b.z=nz; } } }
  });
}

// =====================================================================
//  L'EMBUSCADE : piéger la route, attendre le convoi, le frapper, fouiller.
//  A trois (les camarades simules completent) : un tient le levier, un tend le fil, un glisse la charge ;
//  puis l'un tient le contact pendant que l'autre appuie quand le premier camion passe la borne blanche.
//  Les Allemands ne paraissent qu'ici : le reste de la journee, on n'entend que des moteurs, tres loin.
// =====================================================================
const OPS=['repos','pose','pret','embuscade','butin','fini'];
const CV_E=['roule','stop','detruit','fuite'], CV_T=['esc','ravit'];
const OP={init:false,etat:'repos',prog:0,occ:0,tenu:new Map(),conv:[],cvOn:false,cvFait:false,tEmb:0,botCible:null,attente:false,lt1:false,lt2:false,rens:false,
  postes:null,S:null,d:null,n:null,boite:null,cover:null,ch:null,L:null,total:0,sS:0};
Object.assign(MSG,{
  renseignement:()=>'Un gars de la gare est monté ce matin. <span class="k">Un convoi de ravitaillement</span> remontera la route vers 15 h. <span class="d">Trois camions. Une charge sous le virage : à trois, un tient le levier, un tend le fil, un glisse le plastic.</span>',
  lointain:a=>+a[0]?'Des voix, très loin, de l\'autre côté du plateau. <span class="d">Un ordre, peut-être. Personne ne bouge.</span>':'Un moteur, très loin, vers la route. <span class="d">Il s\'éloigne. Personne ne bouge.</span>',
  charge_ok:()=>'La charge est en place sous le virage, le fil file jusqu\'à la boîte, dans les arbres. <span class="d">L\'un tient le contact, l\'autre appuie quand le premier camion passe la borne blanche. Pas avant.</span>',
  convoi_vient:a=>+a[0]?'<span class="k">Des moteurs, au nord. Le convoi monte la route.</span> <span class="d">Tous à la boîte. Le contact, et le plongeur.</span>':'<span class="k">Des moteurs, au nord.</span> <span class="d">Le convoi monte, et la charge n\'est pas posée. Levier, fil, charge : vite !</span>',
  rate:()=>'La charge a sauté dans le vide. <span class="d">Trop tôt, ou trop tard. Il faut en poser une autre avant que le convoi passe.</span>',
  embus:a=>`<span class="k">Le premier camion est en flammes.</span> <span class="d">${+a[0]?(+a[0])+' soldat'+(+a[0]>1?'s descendent':' descend')+' des autres, et remontent le fil vers la boîte.':'Les autres filent vers la vallée.'}</span>`,
  soldats_fin:()=>'Plus un soldat debout. <span class="k">Fouille le camion de ravitaillement</span> <span class="d">: des vivres, des tickets d\'alimentation.</span>',
  retraite:()=>'Les derniers soldats décrochent, en tirant. <span class="d">Le camion de ravitaillement est à vous, vite.</span>',
  butin:()=>'Farine, lard, cartes et tickets d\'alimentation. <span class="k">Deux jours de vivres de plus.</span> <span class="d">Ils reviendront. Rentre au foyer.</span>',
  perdu:()=>'Le camion de ravitaillement a brûlé avec le reste. <span class="d">Les vivres sont perdus. On en saura plus tard sur ceux qui montent.</span>',
  passe:()=>'Le convoi est passé, intact, vers la vallée. <span class="d">Il redescendra chargé de ce qu\'il a pris aux fermes.</span>',
  sanscontact:()=>'Rien ne part. <span class="d">Quelqu\'un doit tenir le contact (E maintenu) pendant que tu appuies.</span>',
  pastot:()=>'Pas encore. <span class="d">Le convoi n\'est pas là.</span>'
});
function opPos(s){ const L=OP.L, P=OP.ch; s=Math.max(0,Math.min(OP.total,s)); let i=1; while(i<L.length-1 && L[i]<s) i++;
  const a=P[i-1], b=P[i], f=(s-L[i-1])/((L[i]-L[i-1])||1), dx=b[0]-a[0], dz=b[1]-a[1]; return {x:a[0]+dx*f, z:a[1]+dz*f, ry:Math.atan2(dx,dz)}; }
function opInit(){
  if(OP.init) return; OP.init=true;
  const dC=p=>Math.hypot(p[0]-CAMP.x,p[1]-CAMP.z);
  let pts=ROUTE.map(p=>[p[0],p[1]]); if(dC(pts[0])<dC(pts[pts.length-1])) pts.reverse();      // le convoi vient du bout le plus loin du camp
  const ext=(a,b)=>{ const dx=a[0]-b[0], dz=a[1]-b[1], l=Math.hypot(dx,dz)||1; return [a[0]+dx/l*70,a[1]+dz/l*70]; };
  pts=[ext(pts[0],pts[1]),...pts,ext(pts[pts.length-1],pts[pts.length-2])];
  const L=[0]; for(let i=1;i<pts.length;i++) L.push(L[i-1]+Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]));
  OP.ch=pts; OP.L=L; OP.total=L[L.length-1];
  OP.sS=L[1]+(L[L.length-2]-L[1])*0.70;
  const S=opPos(OP.sS), S2=opPos(OP.sS+3), d={x:S2.x-S.x,z:S2.z-S.z}, dl=Math.hypot(d.x,d.z)||1; d.x/=dl; d.z/=dl;
  const n={x:-d.z,z:d.x}; if((CAMP.x-S.x)*n.x+(CAMP.z-S.z)*n.z<0){ n.x=-n.x; n.z=-n.z; }
  OP.S={x:S.x,z:S.z}; OP.d=d; OP.n=n;
  const at=(a,b)=>({x:S.x+n.x*a+d.x*b, z:S.z+n.z*a+d.z*b});
  let P=null; ess: for(const a of [24,21,27,30,18,33]) for(const b of [0,-6,6,-12,12]){ const q=at(a,b), q2=at(a,b+3); if(!bloqueFixe(q.x,q.z)&&!bloqueFixe(q2.x,q2.z)&&!bloqueFixe((q.x+q2.x)/2,(q.z+q2.z)/2)){ P=[q,q2]; break ess; } }
  if(!P) P=[at(24,0),at(24,3)];
  const mk=(k,nom,ph,ty,q,r)=>({k,nom,ph,ty,x:q.x,z:q.z,r});
  OP.postes=[ mk('levier','le levier','pose','tenir',at(3.4,2.6),1.9), mk('fil','le fil','pose','tenir',at(3.4,-2.6),1.9), mk('charge','la charge','pose','tenir',at(1.5,0),1.7),
    mk('contact','le contact','pret','tenir',P[0],1.7), mk('plongeur','le plongeur','pret','appuyer',P[1],1.7), mk('butin','le camion','butin','appuyer',{x:S.x,z:S.z},3.4) ];
  OP.postes.forEach((p,i)=>p.i=i); OP.boite=OP.postes[3]; OP.cover=at(11,-9);
}
function opNouveauJour(){ opInit(); OP.etat='pose'; OP.prog=0; OP.occ=0; OP.tenu.clear(); OP.conv=[]; OP.cvOn=false; OP.cvFait=false; OP.attente=false; OP.lt1=OP.lt2=OP.rens=false; OP.botCible=null; }
const opActif=i=>{ const p=OP.postes[i]; return !!p && p.ph===OP.etat; };
function opHorloge(){ if(OP.cvOn||OP.etat==='embuscade'||OP.etat==='butin') return 0; return OP.attente?3:1; }         // le temps s'arrete pendant l'action, file un peu quand on attend le convoi
function opOccupeJournee(){ return OP.cvOn||OP.etat==='embuscade'||OP.etat==='butin'; }
function opOccupe(i){ const p=OP.postes[i];
  for(const [k,ts] of OP.tenu){ if(horloge-ts>0.9){ OP.tenu.delete(k); continue; } const [si,pid]=k.split('|'); if(+si!==i) continue;
    const q=posPorteur(pid); if(q && Math.hypot(q.x-p.x,q.z-p.z)<p.r+0.9) return pid; }
  return null; }
function opTenir(i,peer){ opInit(); const p=OP.postes[i]; if(!p||p.ty!=='tenir'||!opActif(i)) return; OP.tenu.set(i+'|'+peer,horloge); }
function opAppuyer(peer,pos){ opInit(); if(G.phase!=='jour') return;
  if(OP.etat==='pret'){ const p=OP.postes[4]; if(Math.hypot(pos.x-p.x,pos.z-p.z)>p.r+1) return;
    if(!OP.cvOn){ annonce('pastot',[],2.5); return; }
    const c=opOccupe(3); if(!c||c===peer){ annonce('sanscontact',[],3); return; }
    opDetonner(); }
  else if(OP.etat==='butin'){ const p=OP.postes[5]; if(Math.hypot(pos.x-p.x,pos.z-p.z)>p.r+1) return;
    OP.etat='fini'; G.jr.convoi=1; G.vivres+=2; annonce('butin',[],8); } }
function opBotAppuie(){ if(OP.etat!=='pret'||!OP.cvOn) return; const S=OP.S, lead=OP.conv.find(v=>v.e==='roule'&&v.t==='esc'); if(!lead||!opOccupe(3)) return;
  if(Math.hypot(lead.x-S.x,lead.z-S.z)<3.2 && lead.s<OP.sS+1) opDetonner(); }
function opBots(){
  OP.botCible=null; if(G.phase!=='jour'||!BOTS.length||!OP.postes) return;
  if(OP.etat!=='pose'&&OP.etat!=='pret') return;
  const hs=joueursActifs().filter(j=>(G.pv[j.peer]??100)>0), ids=OP.etat==='pose'?[0,1,2]:[3,4], c=OP.etat==='pose'?OP.S:OP.postes[3];
  if(!hs.some(j=>Math.hypot(j.x-c.x,j.z-c.z)<30)) return;                       // ils ne s'y mettent que quand un humain est la
  const libres=ids.filter(i=>!hs.some(j=>Math.hypot(j.x-OP.postes[i].x,j.z-OP.postes[i].z)<1.7)), prises=new Set(), out=[];
  BOTS.forEach((b,k)=>{ let best=-1,bd=1e9;
    for(const i of libres){ if(prises.has(i)) continue; const p=OP.postes[i], d=Math.hypot(b.x-p.x,b.z-p.z)+(i===4?60:0)+(i===2?30:0); if(d<bd){ bd=d; best=i; } }       // ils tiennent d'abord ; l'humain garde le geste qui compte
    if(best>=0){ prises.add(best); out[k]={i:best,x:OP.postes[best].x,z:OP.postes[best].z}; } else out[k]={i:-1,x:OP.cover.x+(k?2:-2),z:OP.cover.z}; });
  OP.botCible=out;
}
function opPlacer(v){ const p=opPos(v.s); v.x=p.x; v.z=p.z; v.ry=p.ry; }
function opLancerConvoi(){ OP.conv=[{t:'esc',s:40},{t:'ravit',s:24},{t:'esc',s:8}].map(v=>({...v,e:'roule',x:0,z:0,ry:0})); OP.conv.forEach(opPlacer); OP.cvOn=true; OP.cvFait=true; }
function opDetonner(){
  const S=OP.S, dans=OP.conv.filter(v=>v.e==='roule'&&Math.hypot(v.x-S.x,v.z-S.z)<9);
  explosion(S.x,S.z); OP.tenu.clear();
  if(!dans.length){ OP.etat='pose'; OP.prog=0; G.jr.piege=0; annonce('rate',[],6); return; }
  for(const v of dans) v.e='detruit';
  if(!R.patrouilles){ R.patrouilles=true; G.represailles=true; }   // le convoi est tombe : a partir de la nuit suivante, les patrouilles reviennent en represailles
  for(const v of OP.conv){ if(v.e!=='roule') continue; v.e=v.s<OP.sS?'stop':'fuite'; }
  const P=OP.boite, ns=1+Math.min(2,nbHumains()); let nsol=0;
  for(const v of OP.conv){ if(v.e!=='stop'||v.t!=='esc') continue;
    for(let k=0;k<ns;k++){ nsol++; ENN.push({x:v.x+OP.n.x*(2.8+k*1.3)-OP.d.x*k*0.6, z:v.z+OP.n.z*(2.8+k*1.3)-OP.d.z*k*0.6, ry:v.ry, t:0.5, sens:1, vit:0.018, etat:'cherche', alerte:0.4, pv:2, tir:1.5, mort:false, tirs:0, cx:P.x, cz:P.z, delai:1.4+k*0.7, conv:true}); } }
  OP.etat='embuscade'; OP.tEmb=0; annonce('embus',[nsol],7);
  if(!nsol) opApresCombat(false);
}
function opApresCombat(retraite){
  if(OP.conv.some(v=>v.t==='ravit'&&v.e==='stop')){ OP.etat='butin'; annonce(retraite?'retraite':'soldats_fin',[],7); }
  else { OP.etat='fini'; G.jr.convoi=1; annonce('perdu',[],6); }
}
function simOperation(dt){
  opInit(); const h=heureJeu();
  if(OP.etat==='repos') OP.etat='pose';
  let occ=0; for(let i=0;i<OP.postes.length;i++) if(opOccupe(i)) occ|=1<<i; OP.occ=occ;
  const bu=OP.conv.find(v=>v.t==='ravit'&&v.e==='stop'); if(bu){ OP.postes[5].x=bu.x+OP.n.x*2.2; OP.postes[5].z=bu.z+OP.n.z*2.2; }
  if(OP.etat==='pose'){ const tout=(occ&7)===7; OP.prog=tout?Math.min(1,OP.prog+dt/5):Math.max(0,OP.prog-dt/3);
    if(OP.prog>=1){ OP.etat='pret'; OP.prog=0; G.jr.piege=1; annonce('charge_ok',[],9); bruitH(OP.S.x,OP.S.z,1.5); } }
  // on attend le convoi a la boite : le temps file, tant que tout le monde y est
  { const att=OP.etat==='pret' && !OP.cvFait && h<14.8 && joueursActifs().every(j=>Math.hypot(j.x-OP.boite.x,j.z-OP.boite.z)<40); OP.attente=att; }
  // la presence lointaine : un renseignement, un moteur, des voix
  if(!OP.rens && h>=9.3){ OP.rens=true; annonce('renseignement',[],10); }
  if(!OP.lt1 && G.tJour>70){ OP.lt1=true; annonce('lointain',[0],6); }
  if(!OP.lt2 && h>=12.2 && h<14){ OP.lt2=true; annonce('lointain',[1],6); }
  if(!OP.cvFait && h>=15){ opLancerConvoi(); annonce('convoi_vient',[OP.etat==='pret'?1:0],8); }
  if(OP.cvOn){
    for(const v of OP.conv){ if(v.e==='roule') v.s+=5.2*dt; else if(v.e==='fuite') v.s+=9*dt; opPlacer(v); }
    OP.conv=OP.conv.filter(v=>!((v.e==='roule'||v.e==='fuite')&&v.s>OP.total+6));
    if(!OP.conv.some(v=>v.e==='roule'||v.e==='fuite')){ OP.cvOn=false; if(OP.etat==='pose'||OP.etat==='pret'){ OP.etat='fini'; G.jr.convoi=1; annonce('passe',[],6); } }
  }
  if(OP.etat==='embuscade'){ OP.tEmb+=dt; const vivants=ENN.filter(e=>e.conv&&!e.mort).length;
    if(vivants===0 && OP.tEmb>2) opApresCombat(false);
    else if(OP.tEmb>150){ ENN.forEach(e=>{ if(e.conv) e.mort=true; }); opApresCombat(true); } }
}
// ---- cote joueur : ou suis-je, que dit le bandeau ----
function opPosteProche(m=0.6){ if(G.phase!=='jour'||!OP.postes) return null; let best=null,bd=1e9;
  for(let i=0;i<OP.postes.length;i++){ if(!opActif(i)) continue; const p=OP.postes[i]; if(i===5&&!OP.conv.some(v=>v.t==='ravit'&&v.e==='stop')) continue; const d=Math.hypot(J.x-p.x,J.z-p.z); if(d<p.r+m&&d<bd){ bd=d; best=p; } }
  return best; }
const nbOcc=m=>((m&1)+((m>>1)&1)+((m>>2)&1));
function opPrompt(){
  const p=opPosteProche(); if(!p) return '';
  const E='<span class="k">E</span>';
  if(p.k==='butin') return `${E} fouiller le camion <span class="d">(vivres, tickets d'alimentation)</span>`;
  if(p.k==='plongeur') return ((OP.occ>>3)&1)?(OP.cvOn?`${E} appuyer <span class="d">(quand le premier camion passe la borne blanche)</span>`:'<span class="d">Le contact est tenu. On attend le convoi.</span>'):'<span class="d">Il faut quelqu\'un au contact (E maintenu) pour que ça parte</span>';
  if(p.k==='contact') return `${E} maintenir le contact <span class="d">(pendant que l'autre appuie)</span>`;
  const verbe={levier:'soulever la planche',fil:'tendre le fil',charge:'glisser la charge'}[p.k], n=nbOcc(OP.occ);
  return `${E} maintenir · ${verbe} <span class="d">(${n}/3 postes tenus${n===3?` · pose ${Math.round(OP.prog*100)} %`:' · il faut les trois en même temps'})</span>`;
}
function opObjectif(){ if(G.phase!=='jour'||!OP.postes) return null; const h=heureJeu();
  if(OP.etat==='butin') return {txt:'Fouille le camion de ravitaillement <span class="d">&middot; vivres et tickets</span>', cible:OP.postes[5]};
  if(OP.etat==='embuscade'){ const n=ENN.filter(e=>!e.mort).length; return {txt:`Les soldats remontent le fil <span class="d">&middot; ${n} debout. Tire, ou décroche.</span>`, cible:null}; }
  if(OP.cvOn&&OP.etat==='pret') return {txt:'Le convoi arrive <span class="d">&middot; contact (E maintenu), plongeur (E) à la boîte</span>', cible:OP.boite};
  if(OP.cvOn&&OP.etat==='pose') return {txt:'Le convoi arrive et la charge n\'est pas prête ! <span class="d">&middot; levier, fil, charge, vite</span>', cible:OP.postes[2]};
  if(OP.etat==='pret'&&h>=13.5) return {txt:'La charge est posée <span class="d">&middot; le convoi passe vers 15 h : à la boîte</span>', cible:OP.boite};
  return null; }
// ---- sons : un moteur qui s'approche (le convoi), un moteur tres loin (la presence) ----
let drone2=null;
function moteurCamion(on,x,z){ const a=audio(); if(!a) return;
  if(on && !drone2){ const o=a.createOscillator(), o2=a.createOscillator(), f=a.createBiquadFilter(), g=a.createGain(), m=a.createGain(); o.type='sawtooth'; o.frequency.value=47; o2.type='sine'; o2.frequency.value=7.5; m.gain.value=0.35; o2.connect(m); m.connect(g.gain);
    f.type='lowpass'; f.frequency.value=230; g.gain.value=0.5; o.connect(f); f.connect(g); const mg=a.createGain(); mg.gain.value=0; g.connect(mg); mg.connect(a.destination); o.start(); o2.start(); drone2={o,o2,mg}; }
  if(!on && drone2){ drone2.mg.gain.value=0; drone2.o.stop(); drone2.o2.stop(); drone2=null; }
  if(drone2){ const d=Math.hypot(x-J.x,z-J.z); drone2.mg.gain.value=Math.max(0,1-d/260)*0.3; } }
function moteurLointain(k){ if(+k) return appel('chien'); const a=audio(); if(!a) return; const t=a.currentTime;
  const o=a.createOscillator(), f=a.createBiquadFilter(), g=a.createGain(), pan=a.createStereoPanner?a.createStereoPanner():null; o.type='sawtooth'; o.frequency.setValueAtTime(52,t); o.frequency.linearRampToValueAtTime(44,t+8);
  f.type='lowpass'; f.frequency.value=180; o.connect(f); f.connect(g); if(pan){ pan.pan.value=Math.random()<0.5?-0.6:0.6; g.connect(pan); pan.connect(a.destination); } else g.connect(a.destination);
  g.gain.setValueAtTime(0.0001,t); g.gain.exponentialRampToValueAtTime(0.05,t+2.5); g.gain.exponentialRampToValueAtTime(0.0001,t+8); o.start(t); o.stop(t+8.2); }
// ---- ce qu'on voit : les postes (anneaux au sol), le levier, la boite, le fil, la borne, les camions (PLACEHOLDERS en boites : a remplacer par des modeles Blender) ----
const OPV={ok:false,g:null,rings:[],camions:[],fil:null,filPts:null,plongeur:null,charge:null,planche:null,flam:null,lum:null};
const opMat=c=>brancherFog(new THREE.MeshStandardMaterial({color:c,roughness:1,flatShading:true}));
function mCamion(type){
  const g=new THREE.Group(), mats=[]; const add=(geo,col,x,y,z)=>{ const m=opMat(col); mats.push([m,col]); const me=new THREE.Mesh(geo,m); me.position.set(x,y,z); me.castShadow=true; g.add(me); return me; };
  add(new THREE.BoxGeometry(2.3,0.55,6.0),0x2b2d27,0,0.75,0);
  add(new THREE.BoxGeometry(2.25,1.35,1.9),0x4d5442,0,1.75,2.15);
  add(new THREE.BoxGeometry(2.5,1.75,3.7),type==='ravit'?0x756d50:0x55583f,0,1.95,-0.8);
  for(const [x,z] of [[-1.1,2.0],[1.1,2.0],[-1.1,-1.8],[1.1,-1.8]]){ const w=add(new THREE.CylinderGeometry(0.5,0.5,0.4,8),0x15161a,x,0.5,z); w.rotation.z=Math.PI/2; }
  g.userData.mats=mats; scene.add(g); return g; }
function opVisuels(){
  if(OPV.ok) return; OPV.ok=true; opInit();
  const g=OPV.g=new THREE.Group(); scene.add(g); const S=OP.S, P=OP.boite, bois=opMat(0x5a4632), clair=opMat(0xd8d2c2), sombre=opMat(0x1d1b18), ferre=opMat(0x4b4f52);
  const poser=(m,x,z,dy=0)=>{ m.position.set(x,H(x,z)+dy,z); m.castShadow=true; g.add(m); return m; };
  // levier : une planche posee sur un appui
  { const p=OP.postes[0]; const pl=new THREE.Mesh(new THREE.BoxGeometry(0.16,0.12,3.4),bois); poser(pl,p.x,p.z,0.55); pl.rotation.set(0.28,Math.atan2(OP.d.x,OP.d.z),0); OPV.planche=pl;
    poser(new THREE.Mesh(new THREE.BoxGeometry(0.4,0.4,0.4),opMat(0x6a6a62)),p.x,p.z,0.2); }
  // fil : une bobine sur un piquet
  { const p=OP.postes[1]; const b=new THREE.Mesh(new THREE.CylinderGeometry(0.34,0.34,0.26,8),ferre); b.rotation.x=Math.PI/2; poser(b,p.x,p.z,0.5); poser(new THREE.Mesh(new THREE.CylinderGeometry(0.04,0.05,0.7,5),bois),p.x,p.z,0.35); }
  // charge : une caisse au bord de la route, puis un tas de terre
  { const p=OP.postes[2]; OPV.charge=poser(new THREE.Mesh(new THREE.BoxGeometry(0.55,0.28,0.4),opMat(0x3e3426)),p.x,p.z,0.16); }
  // boite d'explosion : caisse en bois, plongeur en T
  { poser(new THREE.Mesh(new THREE.BoxGeometry(0.55,0.34,0.42),bois),P.x,P.z,0.17); const pl=OP.postes[4]; poser(new THREE.Mesh(new THREE.BoxGeometry(0.5,0.34,0.4),bois),pl.x,pl.z,0.17);
    const tige=new THREE.Mesh(new THREE.CylinderGeometry(0.03,0.03,0.4,5),ferre); const poign=new THREE.Mesh(new THREE.BoxGeometry(0.3,0.06,0.06),ferre); const gp=new THREE.Group(); tige.position.y=0.2; poign.position.y=0.42; gp.add(tige,poign); gp.position.set(pl.x,H(pl.x,pl.z)+0.34,pl.z); g.add(gp); OPV.plongeur=gp; }
  // borne blanche : repere de tir, de l'autre cote de la route
  { const bx=S.x-OP.n.x*5.5, bz=S.z-OP.n.z*5.5; poser(new THREE.Mesh(new THREE.BoxGeometry(0.16,1.7,0.16),clair),bx,bz,0.85); poser(new THREE.Mesh(new THREE.BoxGeometry(0.7,0.5,0.06),clair),bx,bz,1.55); }
  // fil de la charge a la boite
  { const pts=[]; for(let k=0;k<=12;k++){ const f=k/12, x=S.x+(P.x-S.x)*f, z=S.z+(P.z-S.z)*f; pts.push(new THREE.Vector3(x,H(x,z)+0.1,z)); }
    OPV.fil=new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts),new THREE.LineBasicMaterial({color:0x8a857a,fog:false})); g.add(OPV.fil); }
  // anneaux au sol : ou se tenir
  OP.postes.forEach((p,i)=>{ const r=new THREE.Mesh(new THREE.RingGeometry(p.r*0.5,p.r*0.66,28),new THREE.MeshBasicMaterial({color:0xe8b04a,transparent:true,opacity:0.5,depthWrite:false,fog:false,side:THREE.DoubleSide})); r.rotation.x=-Math.PI/2; r.renderOrder=2; g.add(r); OPV.rings.push(r); });
  // le feu des epaves : une seule lumiere, creee tout de suite (ajouter une lumiere en cours de partie fait recompiler les shaders)
  OPV.lum=new THREE.PointLight(0xff8a40,0,26,2); g.add(OPV.lum);
  OPV.flam=new THREE.Sprite(new THREE.SpriteMaterial({map:TEX_FEU,blending:THREE.AdditiveBlending,transparent:true,depthWrite:false,fog:false})); OPV.flam.visible=false; g.add(OPV.flam);
}
function rendreOperation(dt,t){
  if(G.phase!=='jour' && !OP.conv.length){ if(OPV.g) OPV.g.visible=false; moteurCamion(false); return; }
  opVisuels(); OPV.g.visible=G.phase==='jour'||OP.conv.length>0;
  const jour=G.phase==='jour';
  OPV.rings.forEach((r,i)=>{ const p=OP.postes[i]; const on=jour&&opActif(i)&&(i!==5||OP.conv.some(v=>v.t==='ravit'&&v.e==='stop')); r.visible=on; if(!on) return;
    r.position.set(p.x,H(p.x,p.z)+0.06,p.z); const occ=(OP.occ>>i)&1; r.material.color.set(occ?0x58d27a:0xe8b04a); r.material.opacity=occ?0.7:0.35+0.2*Math.sin(t*3+i); });
  OPV.fil.visible=OP.etat==='pret'; OPV.charge.visible=OP.etat==='pose'; OPV.planche.rotation.x=((OP.occ&1)||OP.etat!=='pose')?0.06:0.28; OPV.plongeur.position.y=H(OP.postes[4].x,OP.postes[4].z)+((OP.etat==='pret')?0.34:0.34)-((OP.occ>>4)&1?0.12:0);
  // camions
  while(OPV.camions.length<OP.conv.length) OPV.camions.push(mCamion(OP.conv[OPV.camions.length].t));
  let feu=null, lead=null;
  OPV.camions.forEach((m,i)=>{ const v=OP.conv[i]; m.visible=!!v; if(!v) return;
    if(m.userData.sx===undefined){ m.userData.sx=v.x; m.userData.sz=v.z; m.userData.sry=v.ry; }
    const k=1-Math.exp(-dt*9); m.userData.sx+=(v.x-m.userData.sx)*k; m.userData.sz+=(v.z-m.userData.sz)*k; m.userData.sry+=(v.ry-m.userData.sry)*k;
    const x=m.userData.sx, z=m.userData.sz, ry=m.userData.sry, sn=Math.sin(ry), cs=Math.cos(ry), hf=H(x+sn*2.6,z+cs*2.6), hb=H(x-sn*2.6,z-cs*2.6);
    m.position.set(x,(hf+hb)/2,z); m.rotation.set(-Math.atan2(hf-hb,5.2),ry,0,'YXZ');
    const mort=v.e==='detruit'; if(mort!==!!m.userData.mort){ m.userData.mort=mort; for(const [mat,col] of m.userData.mats) mat.color.set(mort?0x1b1815:col); }
    if(mort&&!feu) feu=m; if(v.e==='roule'&&!lead) lead=v; });
  if(feu){ OPV.flam.visible=true; const s=3.4+Math.sin(t*13)*0.5+Math.sin(t*7.3)*0.4; OPV.flam.scale.set(s,s*1.3,1); OPV.flam.position.set(feu.position.x,feu.position.y+2.6,feu.position.z);
    OPV.lum.position.set(feu.position.x,feu.position.y+3,feu.position.z); OPV.lum.intensity=jour?70+Math.sin(t*11)*18:0; } else { OPV.flam.visible=false; OPV.lum.intensity=0; }
  if(lead) moteurCamion(true,lead.x,lead.z); else moteurCamion(false);
}

// =====================================================================
//  JOUEUR LOCAL
// =====================================================================
const SIF={x:0,z:0,t:0};   // dernier coup de sifflet entendu par l'hote : les camarades y courent
const J={sif:0,sifCd:0,x:CAMP.x+6,z:CAMP.z+6,y:0,yaw:Math.PI*0.25,pitch:-0.05,vit:0,accroupi:false,lampe:false,travail:null,construire:false,piece:0,rot:0,nom:'Maquisard',balles:5,reserve:10,recharge:0,recul:0,fusil:false,objet:'mains',dernier:'mains',vx:0,vz:0,vy:0,air:false,coyote:0,tampon:0,vise:false,dip:0};
const CHARGEUR=5, PORTE_MAX=30;
const lampe=new THREE.SpotLight(0xfff0d0, 0, 46, 0.42, 0.55, 1.4); scene.add(lampe); scene.add(lampe.target);
const dom=renderer.domElement;
let lock=false, pret=false;
function maCharge(){ const c=CONT.findIndex(c=>c.e==='porte'&&(c.p===NET.moi||c.p2===NET.moi)); if(c>=0) return {k:'c',i:c}; { const g=estGrume(NET.moi); if(g) return {k:'g',i:g.id}; } { const k=COLIS.find(c=>c.p===NET.moi); if(k) return {k:'k',i:k.id}; } const r=RONDINS.find(r=>r.p===NET.moi); return r?{k:'r',i:r.id}:null; }
function monPV(){ return G.pv[NET.moi]??100; }
let BRIEF=false;
{ const c=document.getElementById('code'); let v=null; const m=location.search.match(/[?&]camp=([^&]+)/);
  if(m){ try{ v=decodeURIComponent(m[1]).slice(0,24); }catch(e){} const ai=document.getElementById('campAide'); if(ai) ai.textContent='Camp donné par le lien : les amis qui entrent ce nom jouent avec toi.'; }
  else { try{ v=localStorage.getItem('maquis_camp'); }catch(e){} }
  if(!v){ const a='abcdefghjkmnpqrstuvwxyz23456789'; v='camp-'; for(let i=0;i<4;i++) v+=a[Math.floor(Math.random()*a.length)]; }
  if(c) c.value=v; }
let REPRISE=null;
{ const s=lireSauvegarde(), b=document.getElementById('goReprise'); if(s&&b){ b.style.display='block'; b.textContent=`Reprendre le camp, nuit ${s.nuit}`; b.onclick=(ev)=>{ REPRISE=s; document.getElementById('go').onclick(ev); }; } }
document.getElementById('go').onclick=(ev)=>{
  ev.stopPropagation(); audio();
  if(!pret){ pret=true; J.nom=(document.getElementById('nom').value||'Maquisard').slice(0,24);
    { const cd=(document.getElementById('code').value||'camp').slice(0,24); try{ localStorage.setItem('maquis_camp',cd); }catch(e){} brancherReseau(cd); }
    if(/[?&]bench/.test(location.search)) setTimeout(lancerBench,1500);
    if(REPRISE){ const s=REPRISE; setTimeout(()=>{ if(estHote()) reprendre(s); },3000); }
    if(!REPRISE && G.phase==='radio' && G.nuit===1 && !/[?&](bench|nobrief)/.test(location.search)){ BRIEF=true; majEcrans(); return; } }   // premiere entree : on explique la nuit avant de jouer
  dom.requestPointerLock();
};
document.getElementById('brGo').onclick=(ev)=>{ ev.stopPropagation(); audio(); BRIEF=false; if(!/[?&]nointro/.test(location.search)) debutIntro(); dom.requestPointerLock(); majEcrans(); };
document.addEventListener('pointerlockchange',()=>{ lock=document.pointerLockElement===dom; if(!lock&&CINE.intro) finIntro(); majEcrans(); });
function majEcrans(){ document.getElementById('start').style.display=(lock||G.phase==='bilan'||BRIEF)?'none':'flex'; document.getElementById('briefing').style.display=(BRIEF&&!lock&&G.phase!=='bilan')?'flex':'none'; document.getElementById('go').textContent=pret?'Reprendre':'Entrer dans le camp'; }
addEventListener('mousemove',e=>{ if(!lock)return; const k=0.0022*SENS*(J.vise?0.55:1), mx=Math.max(-250,Math.min(250,e.movementX)), my=Math.max(-250,Math.min(250,e.movementY)); J.yaw-=mx*k; J.pitch=Math.max(-1.3,Math.min(1.3,J.pitch-my*k)); });
const K={};
// ---- debug : les touches enfoncees, affichees en bas a gauche (F3 pour masquer ou montrer) ----
const DBG={on:/[?&]debug/.test(location.search), der:'', t:0};       // panneau des touches : F3 pour l'afficher
const NOM_TOUCHE={Space:'Espace',ShiftLeft:'Maj',ShiftRight:'Maj',ControlLeft:'Ctrl',ControlRight:'Ctrl',AltLeft:'Alt',Tab:'Tab',Escape:'Échap',Enter:'Entrée',Backquote:'²',ArrowUp:'↑',ArrowDown:'↓',ArrowLeft:'←',ArrowRight:'→',Backspace:'Retour'};
const nomTouche=c=>NOM_TOUCHE[c]||c.replace(/^Key/,'').replace(/^Digit/,'').replace(/^Numpad/,'Pav ');
function majTouches(){
  const el=document.getElementById('touches'); el.style.display=DBG.on?'flex':'none'; if(!DBG.on) return;
  const on=Object.keys(K).filter(k=>K[k]), b=document.getElementById('tcEnfonce');
  const h=on.map(k=>`<kbd class="on">${nomTouche(k)}</kbd>`).join('')+(DBG.souris||[]).map(m=>`<kbd class="on">${m}</kbd>`).join('');
  if(b.dataset.h!==h){ b.dataset.h=h; b.innerHTML=h||'<kbd>aucune touche</kbd>'; }
  const d=document.getElementById('tcDer'); const txt=DBG.der?`dernière : ${DBG.der}`:''; if(d.dataset.h!==txt){ d.dataset.h=txt; d.textContent=txt; }
  const pf=document.getElementById('tcPerf'); const t2=`${Math.round(PERF.fps)} fps · rés ${RES.r.toFixed(2)} · ${PERF.calls} appels · ${(PERF.tris/1e6).toFixed(2)} M tri`; if(pf.dataset.h!==t2){ pf.dataset.h=t2; pf.textContent=t2; }
}
let KB='azerty';
const touchesMarche=()=>KB==='azerty'?'<kbd>Z</kbd><kbd>Q</kbd><kbd>S</kbd><kbd>D</kbd>':'<kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd>';
function majKB(k){ if(k===KB) return; KB=k; const el=document.getElementById('kbMove'); if(el) el.innerHTML=touchesMarche(); }
try{ navigator.keyboard&&navigator.keyboard.getLayoutMap&&navigator.keyboard.getLayoutMap().then(m=>majKB(m.get('KeyW')==='z'?'azerty':'qwerty')).catch(()=>{}); }catch(e){}
addEventListener('keydown',e=>{ if(e.code==='KeyW'&&(e.key==='z'||e.key==='Z')) majKB('azerty'); else if(e.code==='KeyW'&&(e.key==='w'||e.key==='W')) majKB('qwerty');
  if(CINE.intro && !/^F\d+$/.test(e.code)){ if(e.code==='Space'||e.code==='Enter'||e.code==='KeyE') finIntro(); e.stopImmediatePropagation(); e.preventDefault(); return; }
  if(e.code==='F3'){ e.preventDefault(); DBG.on=!DBG.on; return; }
  if(e.code==='F4'){ e.preventDefault(); if(pret) lancerBench(); return; }
  if(e.code==='F7'){ e.preventDefault(); return; }
  if(e.code==='F6'){ e.preventDefault(); if(!e.repeat) changerGfx((GFX.n+1)%3); return; }
  if(e.repeat) return; if(e.code==='Tab') e.preventDefault(); DBG.der=`${nomTouche(e.code)} (${e.code})`; if(!lock) K[e.code]=true; },true);
addEventListener('mousedown',e=>{ if(CINE.intro){ finIntro(); e.stopImmediatePropagation(); return; } DBG.souris=[...(DBG.souris||[]).filter(m=>m!==['clic G','clic M','clic D'][e.button]),['clic G','clic M','clic D'][e.button]||'clic']; DBG.der=['clic gauche','clic molette','clic droit'][e.button]||'clic'; },true);
addEventListener('mouseup',e=>{ DBG.souris=(DBG.souris||[]).filter(m=>m!==['clic G','clic M','clic D'][e.button]); },true);
addEventListener('blur',()=>{ for(const k in K) K[k]=false; DBG.souris=[]; });
// ---- objets en main ----
const OBJETS=[{id:'mains',nom:'Mains',ic:'main'},{id:'fusil',nom:'Fusil',ic:'fusil'},{id:'hache',nom:'Hache',ic:'hache'},{id:'torche',nom:'Torche',ic:'torche'},{id:'carte',nom:'Carte',ic:'carte'}];
function choisirObjet(id,calme){
  if(maCharge()||monPV()<=0) return;
  if(J.construire){ J.construire=false; fantome.visible=false; }
  if(id===J.objet) return;
  if(J.objet!=='fusil') J.dernier=J.objet;
  J.objet=id; J.fusil=id==='fusil'; J.vise=false; if(!calme) son(id==='carte'?'pose':'clic',undefined,undefined,0.22);
}
function objetSuivant(d){ const i=OBJETS.findIndex(o=>o.id===J.objet); choisirObjet(OBJETS[(Math.max(0,i)+d+OBJETS.length)%OBJETS.length].id); }
// ---- controles : les lettres suivent l'etiquette de la touche (AZERTY ou QWERTY), le deplacement et les chiffres suivent la position ----
let SENS=1; try{ SENS=Math.max(0.4,Math.min(2.5,+localStorage.getItem('maquis_sens')||1)); }catch(_){}
{ const sl=document.getElementById('sens'); if(sl){ sl.value=SENS; sl.oninput=()=>{ SENS=+sl.value; try{ localStorage.setItem('maquis_sens',SENS); }catch(_){} }; } }
const touche=e=>(e.key&&e.key.length===1)?e.key.toLowerCase():e.code;
addEventListener('keydown',e=>{ if(!lock) return; K[e.code]=true; KL[touche(e)]=true; if(e.repeat) return;
  const k=touche(e);
  if(e.code==='Space'){ J.tampon=0.13; }
  else if(/^Digit[1-9]$/.test(e.code)){ const n=+e.code.slice(5)-1;
    if(J.construire){ if(n<PIECES.length) J.piece=n; } else if(n<OBJETS.length) choisirObjet(OBJETS[n].id); else if(n===5) basculerConstruction(); }
  else if(k==='e') agir();
  else if(k==='f'){ if(COOP.lampeP===NET.moi) J.lampe=!J.lampe; else afficher('Une seule lampe pour tout le monde. <span class="d">Demande-la à celui qui la porte.</span>',2.5); }
  else if(k==='u') coopTraine();
  else if(k==='x' && !J.construire && !maCharge()){ J.objet==='fusil'?choisirObjet(J.dernier||'mains'):choisirObjet('fusil'); }
  else if(k==='t') lancerCaillou();
  else if(k==='v' && J.sifCd<=0 && !maCharge() && monPV()>0){ J.sifCd=4; J.sif++; son('sifflet'); action({t:'siffler'}); }
  else if(k==='m') choisirObjet(J.objet==='carte'?'mains':'carte');
  else if(k==='b') basculerConstruction();
  else if(k==='r'){ if(J.construire) J.rot+=Math.PI/4; else recharger(); }
  else if((k==='g'||k==='h') && !J.construire && !maCharge() && monPV()>0){
    const ty=k==='g'?'charge':'fil', kk=ty==='charge'?'explosif':'cordes';
    if(!INFINI[kk] && (G.stock[kk]||0)<1) afficher(ty==='charge'?'Plus de plastic. <span class="d">Il arrive dans les conteneurs.</span>':'Plus de corde.',2.5);
    else { const d=new THREE.Vector3(0,0,-1).applyQuaternion(cam.quaternion); d.y=0; d.normalize();
      action({t:'piege',type:ty,x:r1(J.x+d.x*1.6),z:r1(J.z+d.z*1.6),yaw:Math.round(J.yaw*100)/100}); son('pose',undefined,undefined,0.3); } }
});
addEventListener('keyup',e=>{ K[e.code]=false; KL[touche(e)]=false; });
document.addEventListener('pointerlockchange',()=>{ if(!document.pointerLockElement){ for(const k in K) K[k]=false; J.vise=false; } });
addEventListener('mousedown',e=>{ if(!lock) return;
  if(e.button===0){ if(J.construire) poserPiece(); else if(J.fusil) tirer(); else agir(); }
  if(e.button===2){ if(J.construire) basculerConstruction(); else if(J.fusil && !maCharge()) J.vise=true; } });
addEventListener('mouseup',e=>{ if(e.button===2) J.vise=false; });
addEventListener('contextmenu',e=>e.preventDefault());
let _roue=0;
addEventListener('wheel',e=>{ if(!lock) return; const n=performance.now(); if(n-_roue<110) return; _roue=n; const d=e.deltaY>0?1:-1;
  if(J.construire) J.piece=(J.piece+(d>0?1:PIECES.length-1))%PIECES.length; else objetSuivant(d); });
function pres(o,r){ return Math.hypot(J.x-o.x,J.z-o.z)<r; }
function agir(){
  if(monPV()<=0||J.construire) return;
  const ch=maCharge();
  { const po=opPosteProche(); if(po && !ch){ if(po.ty==='appuyer') action({t:'appuyer'}); return; } }
  if(G.phase==='radio' && pres(RADIO,3)){ action({t:'radio'}); return; }
  if(G.phase==='jour' && pres(FOYER,3) && !ch){ const h=heureJeu();
    if(!G.jr.appel && heureJeu()<9.5) action({t:'appel'}); else if(!G.jr.soupe && h>=11.5 && h<14) action({t:'soupe'}); else if(h>=16) action({t:'fin_jour'}); else afficher('<span class="d">Trop tôt pour finir la journée. Le soir, vers 16 h.</span>',2.5); return; }
  if(pres(CAISSE,2.6) && !ch){ const manque=PORTE_MAX-(J.balles+J.reserve), n=Math.min(manque,G.stock.munitions);
    if(n>0){ J.reserve+=n; action({t:'mun',n}); son('pose',CAISSE.x,CAISSE.z,0.5); afficher(`Tu prends ${n} cartouches. <span class="d">Elles sont illimitées.</span>`,3); }
    else afficher(manque<=0?'Tu en as assez sur toi.':'<span class="k">La caisse est vide.</span> <span class="d">Il faudra un autre parachutage.</span>',3); return; }
  for(const f of FEUX) if(G.phase==='balisage' && !G.feux[f.i] && pres(f,3.2)){ action({t:'feu',i:f.i}); return; }
  if(coopAgir1()) return;
  if(ch && ch.k==='r' && !pres(TAS,4) && nbR(NET.moi)<MAX_RONDINS){ const r=RONDINS.find(r=>!r.p && pres(r,2.4)); if(r){ action({t:'prendre_r',id:r.id}); return; } }       // on en prend plusieurs
  if(ch){ action({t:ch.k==='c'?'poser_c':'poser_r'}); return; }  // (la grume passe aussi par poser_r)
  for(let i=0;i<CONT.length;i++){ const c=CONT[i]; if(c.e==='sol' && pres(c,3.2)){ action({t:'prendre_c',i}); afficher('Soixante kilos. <span class="d">Tu ne peux pas tirer en portant ça.</span>',3); return; } }
  for(const c of CONT) if(c.e==='porte' && !c.p2 && c.p!==NET.moi && pres(c,3.6)){ action({t:'aider_c'}); afficher('Tu prends l\'autre bout. <span class="d">À deux, ça va presque aussi vite que sans rien.</span>',3); return; }
  for(const r of RONDINS) if(r.g && r.p && !r.p2 && r.p!==NET.moi && pres(r,3.6)){ action({t:'prendre_r',id:r.id}); return; }
  for(const r of RONDINS) if(!r.p && pres(r,r.g?3.0:2.4)){ action({t:'prendre_r',id:r.id}); return; }
  { const p=PIEGES.find(p=>pres(p,2)); if(p){ action({t:'desarmer',id:p.id}); afficher(p.type==='charge'?'Tu désarmes la charge. <span class="d">Le plastic retourne au stock.</span>':'Tu détends le fil.',2.5); return; } }
  if(coopAgir2()) return;
  const a=arbreVise();
  if(a && !J.travail){ J.travail={arbre:a,t:0,s:0,nc:0}; afficher('Tu cognes. <span class="d">Chaque coup s\'entend. Bouger arrête.</span>',2.5); }
}
let _avF=-1,_av=null;
function arbreVise(){
  if(_avF===FRAME) return _av; _avF=FRAME; _av=arbreVise0(); return _av;
}
function arbreVise0(){
  const d=new THREE.Vector3(0,0,-1).applyQuaternion(cam.quaternion); d.y=0; d.normalize(); let best=null, bd=1e9;
  for(const a of arbresPres(J.x,J.z,4.5)){ const v=new THREE.Vector3(a.x-J.x,0,a.z-J.z); const l=v.length(); v.normalize(); if(v.dot(d)>0.6 && l<bd){ bd=l; best=a; } }
  return best;
}
function tirer(){
  if(monPV()<=0||maCharge()||J.travail||J.recharge>0) return;
  if(J.balles<=0){ son('clic'); afficher(J.reserve>0?'Chargeur vide. <span class="k">R</span> pour recharger.':'<span class="k">Plus une cartouche.</span> <span class="d">La caisse est au camp.</span>',2); return; }
  if(!COOP.baroud[NET.moi]) J.balles--; J.recul=1; son('tir'); flash('#ffd9a0',.16,60);
  ECLAIR.intensity=60; setTimeout(()=>ECLAIR.intensity=0,55);
  // impact : le premier point ou la balle touche le sol, ou l'ennemi vise
  const o=cam.position.clone(), d=new THREE.Vector3(0,0,-1).applyQuaternion(cam.quaternion);
  let touche=null; for(const e of ENN){ if(e.mort) continue; const v=new THREE.Vector3(e.x-o.x,0,e.z-o.z); const l=v.length(); if(l<70 && v.normalize().dot(new THREE.Vector3(-Math.sin(J.yaw),0,-Math.cos(J.yaw)))>0.985){ touche=e; break; } }
  if(touche){ impact(new THREE.Vector3(touche.x,H(touche.x,touche.z)+1.3,touche.z),0x8a2a1a); document.getElementById('cross').classList.add('touche'); setTimeout(()=>document.getElementById('cross').classList.remove('touche'),180); }
  else { for(let t=1;t<120;t+=0.5){ const q=o.clone().addScaledVector(d,t); if(q.y<=H(q.x,q.z)){ impact(q,0x8a7a5a); break; } const a=arbresPres(q.x,q.z,1.6)[0]; if(a && q.y<a.y+8){ impact(q,0x5a4632); break; } } }
  action({t:'tir',yaw:Math.round(J.yaw*1000)/1000});
}
function recharger(){
  if(J.objet!=='fusil'||J.recharge>0||J.balles>=CHARGEUR||J.reserve<=0||maCharge()) return;
  J.recharge=1.6; son('clic'); setTimeout(()=>son('pose',undefined,undefined,0.4),900);
}
const ECLAIR=new THREE.PointLight(0xffc880,0,18,2); ECLAIR.position.set(0.25,-0.15,-1.0);
const IMPACTS=[];
function impact(p,couleur){
  const pts=new THREE.BufferGeometry(); const n=14, a=new Float32Array(n*3), v=[];
  for(let i=0;i<n;i++){ a.set([p.x,p.y,p.z],i*3); v.push(new THREE.Vector3((Math.random()-0.5)*2.4,Math.random()*2.8,(Math.random()-0.5)*2.4)); }
  pts.setAttribute('position',new THREE.BufferAttribute(a,3));
  const m=new THREE.Points(pts,new THREE.PointsMaterial({color:couleur,map:TEX_POINT,size:0.16,transparent:true,fog:false,depthWrite:false})); scene.add(m);
  IMPACTS.push({m,v,t:0,p:p.clone()});
}
function majImpacts(dt){
  for(let i=IMPACTS.length-1;i>=0;i--){ const im=IMPACTS[i]; im.t+=dt; const a=im.m.geometry.attributes.position;
    for(let k=0;k<im.v.length;k++){ a.setXYZ(k,im.p.x+im.v[k].x*im.t,im.p.y+im.v[k].y*im.t-4.9*im.t*im.t,im.p.z+im.v[k].z*im.t); }
    a.needsUpdate=true; im.m.material.opacity=Math.max(0,1-im.t/0.7); if(im.t>0.7){ scene.remove(im.m); im.m.geometry.dispose(); IMPACTS.splice(i,1); } }
}
function flash(c,o,ms){ const f=document.getElementById('flash'); f.style.background=c; f.style.opacity=o; setTimeout(()=>f.style.opacity=0,ms); }

// ---- construction locale : fantome et aimantation ----
const fantome=new THREE.Mesh(PIECES[0].g, new THREE.MeshBasicMaterial({color:0x9fd08a,transparent:true,opacity:0.45,depthWrite:false}));
fantome.visible=false; scene.add(fantome);
const FANT={ok:false,pos:new THREE.Vector3(),yaw:0,appui:null,raison:''};
function basculerConstruction(){ if(maCharge()||monPV()<=0) return; J.construire=!J.construire; fantome.visible=J.construire;
  if(J.construire) afficher('Construire. <span class="d">1 à 6 ou molette : la pièce. R : tourner. Clic : poser. B : sortir.</span>',4); }
let _acV=-1,_acL=[];
function accrochesMonde(){ if(_acV===BATI_V) return _acL; _acV=BATI_V; const out=[]; const Y=new THREE.Vector3(0,1,0);
  for(const b of BATI){ if(b.pend) continue; const p=PIECES[b.type]; for(const a of p.accroches){ const v=new THREE.Vector3(...a).applyAxisAngle(Y,b.yaw).add(new THREE.Vector3(b.x,b.y,b.z)); out.push({v,b}); } } return _acL=out; }
function majFantome(){
  if(!J.construire) return;
  const p=PIECES[J.piece]; if(fantome.geometry!==p.g) fantome.geometry=p.g;
  const o=cam.position.clone(); const d=new THREE.Vector3(0,0,-1).applyQuaternion(cam.quaternion);
  let hit=null; for(let t=0.6;t<R.portee;t+=0.08){ const q=o.clone().addScaledVector(d,t); if(q.y<=H(q.x,q.z)){ hit=q; hit.y=H(q.x,q.z); break; } }
  if(!hit){ hit=o.clone().addScaledVector(d,R.portee*0.8); hit.y=H(hit.x,hit.z); }
  let snap=null, best=0.7; const acc=accrochesMonde();
  for(const a of acc){ const wx=a.v.x-o.x, wy=a.v.y-o.y, wz=a.v.z-o.z, along=wx*d.x+wy*d.y+wz*d.z; if(along<0.5||along>R.portee+2) continue; const perp=Math.sqrt(Math.max(0,wx*wx+wy*wy+wz*wz-along*along)); if(perp<best){ best=perp; snap=a; } }
  const pos=snap?snap.v.clone():new THREE.Vector3(Math.round(hit.x*2)/2, hit.y, Math.round(hit.z*2)/2);
  let yaw=J.rot+Math.round(J.yaw/(Math.PI/4))*(Math.PI/4);
  if(snap && p.nom==='Poutre'){ for(const a of acc){ if(a===snap) continue; const v=a.v.clone().sub(pos); const l=Math.hypot(v.x,v.z); if(Math.abs(l-3.4)<0.9 && Math.abs(v.y)<0.6){ yaw=Math.atan2(-v.z,v.x); break; } } }
  FANT.pos.copy(pos); FANT.yaw=yaw; FANT.appui=snap; fantome.position.copy(pos); fantome.rotation.set(0,yaw,0);
  let ok=true, raison='';
  if(!abordable(p.cout)){ ok=false; raison='pas assez de '+Object.keys(p.cout).join(', '); }
  else if(p.appui && !snap){ ok=false; raison='une toile doit s\'appuyer sur un poteau ou une poutre'; }
  else if(p.appui && snap.v.y-H(snap.v.x,snap.v.z)<1.2){ ok=false; raison='trop bas : accroche la toile en haut d\'un poteau'; }
  else if(Math.hypot(pos.x-J.x,pos.z-J.z)>R.portee){ ok=false; raison='trop loin'; }
  else if(BATI.length>=MAX_BATI){ ok=false; raison='le camp est plein de pièces'; }
  FANT.ok=ok; FANT.raison=raison; fantome.material.color.set(ok?0x9fd08a:0xd0705a);
}
function poserPiece(){
  if(!FANT.ok){ afficher(FANT.raison,2); return; }
  action({t:'poser',type:J.piece,x:r1(FANT.pos.x),y:Math.round(FANT.pos.y*100)/100,z:r1(FANT.pos.z),yaw:Math.round(FANT.yaw*100)/100,appui:FANT.appui?FANT.appui.b.id:0});
}

// ---- coupe du bois : eclats a chaque coup, entaille qui grandit sur le tronc, barre de progression ----
const ECL={n:48,pos:new Float32Array(144).fill(-1000),vel:new Float32Array(144),vie:new Float32Array(48),i:0,vivants:0};
const eclGeo=new THREE.BufferGeometry(); eclGeo.setAttribute('position',new THREE.BufferAttribute(ECL.pos,3));
const TEX_ECLAT=(()=>{ const c=document.createElement('canvas'); c.width=c.height=32; const g=c.getContext('2d'); g.fillStyle='#fff'; g.beginPath(); g.arc(16,16,13,0,6.3); g.fill(); return new THREE.CanvasTexture(c); })();
const eclPts=new THREE.Points(eclGeo,new THREE.PointsMaterial({color:0xe6cc92,size:0.07,map:TEX_ECLAT,alphaTest:0.4,sizeAttenuation:true,transparent:true,opacity:1,depthWrite:false})); eclPts.frustumCulled=false; scene.add(eclPts);
// entaille : une ouverture sombre bordee de deux levres de bois clair ; elle s'ouvre avec la progression, et reste sur la souche
const matBoisClair=new THREE.MeshStandardMaterial({color:0xe6cc92,emissive:0x40321c,roughness:1,flatShading:true}), matBoisFond=new THREE.MeshStandardMaterial({color:0x2c1b10,roughness:1,flatShading:true}), matSouche=new THREE.MeshStandardMaterial({color:0x4a3626,roughness:1,flatShading:true});
const BOX1=new THREE.BoxGeometry(1,1,1), CYL9=new THREE.CylinderGeometry(1,1,1,9);
function faireEntaille(){ const g=new THREE.Group(), f=new THREE.Mesh(BOX1,matBoisFond), h=new THREE.Mesh(BOX1,matBoisClair), b=new THREE.Mesh(BOX1,matBoisClair); g.add(f,h,b); g.userData={f,h,b}; return g; }
function reglerEntaille(g,rt,k){ const {f,h,b}=g.userData, w=rt*1.15, prof=rt*(0.25+0.65*k), ouv=0.07+0.38*k*Math.min(1.4,rt/0.28+0.3), D=prof+0.05, lev=0.1;
  f.scale.set(w,ouv,D); f.position.set(0,0,rt+0.03-D/2);
  h.scale.set(w*1.06,lev,D*0.95); h.position.set(0,ouv/2+lev*0.3,rt+0.04-D*0.47); h.rotation.x=0.45;
  b.scale.set(w*1.06,lev,D*0.95); b.position.set(0,-ouv/2-lev*0.3,rt+0.04-D*0.47); b.rotation.x=-0.45; }
const ENTAILLE=faireEntaille(); ENTAILLE.visible=false; scene.add(ENTAILLE);
// souche : reste en place apres la chute, avec son entaille du cote de celui qui a coupe
function faireSouche(a,dir){ const g=new THREE.Group(), rt=a.rt;
  const c=new THREE.Mesh(CYL9,matSouche); c.scale.set(rt*1.05,0.85,rt*1.05); c.position.y=0.075; c.castShadow=true; g.add(c);
  const top=new THREE.Mesh(CYL9,matBoisClair); top.scale.set(rt*0.98,0.03,rt*0.98); top.position.y=0.5; g.add(top);
  const en=faireEntaille(); reglerEntaille(en,rt,1); en.position.y=0.22; en.rotation.y=Math.atan2(-Math.sin(dir),-Math.cos(dir)); g.add(en);
  g.position.set(a.x,a.y,a.z); return g; }
// arbre couche : pivote autour du pied, le pied de l'arbre se retrouve sur la souche, et tout le tronc est releve s'il passerait sous la neige
function leverGisant(a,dir){ const th=1.5, st=Math.sin(th), ct=Math.cos(th), fx=Math.sin(dir), fz=Math.cos(dir), cx=Math.cos(dir), cz=-Math.sin(dir), L=0.3+a.rt, Py=a.y+a.rt; let lift=0;
  for(let s=0;s<=a.haut+0.01;s+=1.0){ const hx=a.x+fx*(L+s*st), hz=a.z+fz*(L+s*st), yc=Py+s*ct, rr=a.rt*Math.max(0.15,1-s/a.haut)+0.04;
    for(const l of [-1,-0.5,0,0.5,1]) lift=Math.max(lift,H(hx+cx*l*rr,hz+cz*l*rr)+0.04-(yc-rr*Math.sqrt(1-l*l))); }
  return Math.min(3.5,Math.max(0,lift)); }
const _gm=[new THREE.Matrix4(),new THREE.Matrix4(),new THREE.Matrix4(),new THREE.Matrix4()], _ax=new THREE.Vector3();
function matGisant(out,a,dir,kk,lift){ const L=0.3+a.rt, Py=a.y+a.rt; _ax.set(Math.cos(dir),0,-Math.sin(dir));
  _gm[0].makeTranslation(a.x,Py,a.z); _gm[1].makeTranslation(-a.x,-Py,-a.z); _gm[2].makeRotationAxis(_ax,kk*1.5); _gm[3].makeTranslation(Math.sin(dir)*L*kk,lift*kk,Math.cos(dir)*L*kk);
  return out.copy(_gm[3]).multiply(_gm[0]).multiply(_gm[2]).multiply(_gm[1]).multiply(a.mat); }
function pointDeCoupe(a){ const dx=J.x-a.x, dz=J.z-a.z, l=Math.hypot(dx,dz)||1, ux=dx/l, uz=dz/l; return {ux,uz,x:a.x,z:a.z,y:a.y+0.8,r:a.rt}; }
function eclatsBois(a){ const p=pointDeCoupe(a);
  for(let k=0;k<12;k++){ const i=ECL.i; ECL.i=(i+1)%ECL.n; ECL.pos[i*3]=p.x+p.ux*p.r; ECL.pos[i*3+1]=p.y+(Math.random()-0.5)*0.2; ECL.pos[i*3+2]=p.z+p.uz*p.r; const s=1.5+Math.random()*2.6;
    ECL.vel[i*3]=p.ux*s+(Math.random()-0.5)*2.2; ECL.vel[i*3+1]=1.0+Math.random()*2.4; ECL.vel[i*3+2]=p.uz*s+(Math.random()-0.5)*2.2; ECL.vie[i]=0.45+Math.random()*0.4; } }
function majCoupe(dt){
  let v=0; for(let i=0;i<ECL.n;i++){ if(ECL.vie[i]<=0){ if(ECL.pos[i*3+1]>-900) ECL.pos[i*3+1]=-1000; continue; } ECL.vie[i]-=dt; ECL.vel[i*3+1]-=9*dt; ECL.pos[i*3]+=ECL.vel[i*3]*dt; ECL.pos[i*3+1]+=ECL.vel[i*3+1]*dt; ECL.pos[i*3+2]+=ECL.vel[i*3+2]*dt; v++; }
  if(v||ECL.vivants) eclGeo.attributes.position.needsUpdate=true; ECL.vivants=v;
  const w=J.travail, bar=document.getElementById('coupe'); FONDU.value+=((w?1.1:2.0)-FONDU.value)*Math.min(1,dt*6);   // l'arbre qu'on coupe ne se dissout pas
  if(w){ const k=Math.min(1,w.t/R.dureeAbattage), p=pointDeCoupe(w.arbre);
    ENTAILLE.visible=true; ENTAILLE.position.set(p.x,p.y,p.z); ENTAILLE.rotation.y=Math.atan2(p.ux,p.uz); reglerEntaille(ENTAILLE,w.arbre.rt,k);
    if(bar){ bar.style.opacity=1; bar.firstChild.style.width=(k*100)+'%'; } }
  else { ENTAILLE.visible=false; if(bar) bar.style.opacity=0; }
}
// ---- cailloux : on les lance pour attirer une patrouille ailleurs (illimites, ca fait un bruit sec la ou ils tombent) ----
const CAILLOUX=Array.from({length:4},()=>{ const m=new THREE.Mesh(new THREE.IcosahedronGeometry(0.08,0),new THREE.MeshStandardMaterial({color:0x8a8780,roughness:1,flatShading:true})); m.visible=false; m.userData.v=new THREE.Vector3(); scene.add(m); return m; });
function lancerCaillou(){
  if(J.cailT>0||J.construire||maCharge()||monPV()<=0) return;
  const m=CAILLOUX.find(c=>!c.visible); if(!m) return;
  J.cailT=0.8; const d=new THREE.Vector3(); cam.getWorldDirection(d);
  m.position.copy(cam.position).addScaledVector(d,0.5); m.position.y-=0.15; m.userData.v.copy(d).multiplyScalar(15).add(new THREE.Vector3(0,3.2,0)); m.visible=true; m.userData.vol=true;
  son('clic',undefined,undefined,0.3);
}
function majCailloux(dt){
  J.cailT=Math.max(0,(J.cailT||0)-dt);
  for(const m of CAILLOUX){ if(!m.visible) continue; const v=m.userData.v; v.y-=12*dt; m.position.addScaledVector(v,dt); m.rotation.x+=dt*9; m.rotation.z+=dt*6;
    const sol=H(m.position.x,m.position.z)+0.06;
    if(m.position.y<=sol || bloque(m.position.x,m.position.z)){ m.visible=false; const x=m.position.x, z=m.position.z; son('toc',x,z,1.1); action({t:'caillou',x:r1(x),z:r1(z)}); } }
}
function majJoueur(dt){
  J.sifCd=Math.max(0,J.sifCd-dt); majCailloux(dt);
  const mort=monPV()<=0;
  if(J.travail && !mort){
    const w=J.travail;
    const aide=BOTS.some(b=>Math.hypot(b.x-w.arbre.x,b.z-w.arbre.z)<3.4) || [...JOUEURS.values()].some(j=>j.pret&&Math.hypot(j.x-w.arbre.x,j.z-w.arbre.z)<3.4);
    w.t+=dt*(aide?2:1)*(J.objet==='hache'?1.35:0.7); w.s+=dt;     // la hache en main va presque deux fois plus vite qu'a mains nues
    { const nc=Math.floor(w.s*1.6+0.45); if(nc>w.nc){ w.nc=nc; son('toc',w.arbre.x,w.arbre.z); eclatsBois(w.arbre); J.dip=Math.max(J.dip,0.03); } }       // un coup tous les 0,62 s, au bas du geste
    if(K['KeyW']||K['KeyS']||K['KeyA']||K['KeyD']||K['Space']||!w.arbre.debout) J.travail=null;
    else if(w.t>=R.dureeAbattage){ action({t:'abattre',i:w.arbre.id}); J.travail=null; }
  }
  if(COOP.lampeP!==NET.moi) J.lampe=false;
  coMajBlesse(dt);
  const ch=maCharge();
  if(KL.o && !mort && !ch && !J.travail){ J.corT=(J.corT||0)-dt; if(J.corT<=0){ J.corT=0.3; action({t:'corde'}); } }
  { J.releve=null; if(!mort&&!ch&&!J.construire&&K['KeyE']) for(const [q,jq] of JOUEURS){ if((G.pv[q]??100)<=0 && Math.hypot(jq.x-J.x,jq.z-J.z)<2.4){ J.releve=q; J.relT=(J.relT||0)-dt; if(J.relT<=0){ J.relT=0.3; action({t:'relever',q}); } break; } } }
  { const po=(!mort&&!ch&&!J.construire)?opPosteProche(0.2):null; if(po && po.ty==='tenir' && K['KeyE']){ J.tient=po.i; J.tientT=(J.tientT||0)-dt; if(J.tientT<=0){ J.tientT=0.3; action({t:'tenir',s:po.i}); } } else J.tient=null; }
  const traine=Object.values(COOP.tire).includes(NET.moi);
  if(J.endu===undefined) Object.assign(J,{endu:1,essouffle:false,hEye:1.72,bobPh:0,bobA:0,roulis:0,kick:0,pasN:0});
  const veut=!!(K['KeyW']||K['KeyS']||K['KeyA']||K['KeyD']||K['ArrowUp']||K['ArrowDown']||K['ArrowLeft']||K['ArrowRight']) && !J.travail && J.tient==null && !mort;
  const sprint=!!K['ShiftLeft'] && veut && !J.vise && !J.accroupi && !J.air && !traine && !J.essouffle && J.endu>0;
  const sp=mort?0:(J.accroupi?2.0:(sprint?7.2:4.1))*(ch?(ch.k==='r'?Math.max(0.4,0.68-0.08*nbR(NET.moi)):(ch.k==='k'?0.88:ch.k==='g'?(((RONDINS.find(r=>r.id===ch.i)||{}).p2)?0.8:0.12):(CONT[ch.i]&&CONT[ch.i].p2?0.82:0.45))):1)*(J.vise?0.55:1)*(traine?0.5:1);
  J.accroupi=!!K['KeyC']||!!K['ControlLeft'];
  let fx=0,fz=0;
  if(!J.travail && J.tient==null){ if(K['KeyW']||K['ArrowUp']) fz-=1; if(K['KeyS']||K['ArrowDown']) fz+=1; if(K['KeyA']||K['ArrowLeft']) fx-=1; if(K['KeyD']||K['ArrowRight']) fx+=1; }
  const l=Math.hypot(fx,fz)||1; fx/=l; fz/=l;
  // vitesse voulue, puis acceleration limitee : on demarre et on s'arrete en quelques centimetres, pas d'un coup ; peu de prise en l'air
  let cvx=(fx*Math.cos(J.yaw)+fz*Math.sin(J.yaw))*sp, cvz=(-fx*Math.sin(J.yaw)+fz*Math.cos(J.yaw))*sp;
  // la pente dans le sens de la marche : la montee ralentit et essouffle, la descente pousse un peu
  let pente=0;
  if(!J.air && (fx||fz)){ const ul=Math.hypot(cvx,cvz)||1, ux=cvx/ul, uz=cvz/ul; pente=(H(J.x+ux*0.8,J.z+uz*0.8)-H(J.x-ux*0.8,J.z-uz*0.8))/1.6; }
  { const kp=pente>0?Math.max(0.38,1-pente*0.85):Math.min(1.16,1-pente*0.22); cvx*=kp; cvz*=kp; }
  // l'endurance : on court environ 6 s, on reprend son souffle en 3 a 5 s ; a bout, il faut attendre
  if(sprint){ J.endu=Math.max(0,J.endu-dt/6.5*(1+Math.max(0,pente)*2.2)); if(J.endu<=0){ J.essouffle=true; if(msgT<=0) afficher('<span class="d">À bout de souffle. Reprends ton souffle.</span>',2); } }
  else { J.endu=Math.min(1,J.endu+dt/(veut?5.5:3)); if(J.essouffle && J.endu>0.3) J.essouffle=false; }
  J.sprintVis=sprint;
  const acc=(J.air?5:(fx||fz?(J.accroupi?26:34):(J.accroupi?30:26)))*dt;
  J.vx+=Math.max(-acc,Math.min(acc,cvx-J.vx)); J.vz+=Math.max(-acc,Math.min(acc,cvz-J.vz));
  const nx=J.x+J.vx*dt, nz=J.z+J.vz*dt;
  // une marche trop haute (roche, talus raide) arrete : on glisse le long, on ne la grimpe pas
  const haut=(x,z)=>J.air || H(x,z)-J.y<0.75;
  if(!bloqueFixe(nx,J.z) && haut(nx,J.z)) J.x=nx; else J.vx=0;
  if(!bloqueFixe(J.x,nz) && haut(J.x,nz)) J.z=nz; else J.vz=0;
  const sol0=H(J.x,J.z);
  { const [rx,rz]=repousser(J.x,J.z,J.y-sol0); J.x=rx; J.z=rz; }
  if(COOP.baroud[NET.moi]&&OP.cover){ const dx=J.x-OP.cover.x, dz=J.z-OP.cover.z, d=Math.hypot(dx,dz); if(d>7){ J.x=OP.cover.x+dx/d*7; J.z=OP.cover.z+dz/d*7; } }
  { const ax=J.x, az=J.z; J.x=Math.max(JEU.x-JEU.demi,Math.min(JEU.x+JEU.demi,J.x)); J.z=Math.max(JEU.z-JEU.demi,Math.min(JEU.z+JEU.demi,J.z));
    if((ax!==J.x||az!==J.z) && msgT<=0) afficher('<span class="d">Trop loin du camp. On ne s\'éloigne pas seul.</span>',2); }
  // saut : tampon de 0,13 s (la touche pressee juste avant de toucher le sol compte) et 0,1 s de grace apres avoir quitte le bord
  const sol=H(J.x,J.z); J.tampon=Math.max(0,J.tampon-dt);
  if(!J.air){ J.coyote=0.1; if(J.y-sol>0.35){ J.air=true; J.vy=0; } else J.y=sol; } else J.coyote=Math.max(0,J.coyote-dt);
  if(J.tampon>0 && (!J.air||J.coyote>0) && !mort && !J.accroupi && !J.travail && !J.construire && !(ch&&(ch.k==='c'||ch.k==='g'))){
    J.vy=ch?4.2:5.6; J.air=true; J.coyote=0; J.tampon=0; J.y=Math.max(J.y,sol)+0.001; son('pose',J.x,J.z,0.12); }
  if(J.air){ J.vy-=20*dt; J.y+=J.vy*dt;
    if(J.y<=sol && J.vy<=0){ const v=-J.vy; J.y=sol; J.vy=0; J.air=false; J.dip=Math.min(0.22,v*0.018); J.kick=Math.min(0.07,v*0.009); if(v>5){ J.vx*=0.55; J.vz*=0.55; } if(v>3 && estHote()) bruitH(J.x,J.z,Math.min(1,v*0.1)); son('pose',J.x,J.z,Math.min(0.5,v*0.06)); } }
  J.dip=Math.max(0,J.dip-dt*1.4);
  J.vit=Math.hypot(J.vx,J.vz)*(J.air?0:1);
  // la tete : hauteur qui s'ajuste en douceur (accroupi, mort), balancement lie aux pas, roulis quand on se deplace de cote
  const hC=(mort?0.5:(J.accroupi?1.05:1.72));
  J.hEye+=(hC-J.hEye)*Math.min(1,dt*(hC<J.hEye?11:7));
  const choc=J.travail?Math.max(0,Math.sin(J.travail.t*10))*0.04:0;
  { const cy=Math.cos(J.yaw), sy=Math.sin(J.yaw), vl=J.vx*cy-J.vz*sy, vf=-(J.vx*sy+J.vz*cy);
    const marche=!J.air && !mort && J.vit>0.4;
    if(marche) J.bobPh+=J.vit*dt*(sprint?3.5:4.2);
    const cibleA=marche?Math.min(1.25,J.vit/4.1)*(J.accroupi?0.45:1)*(sprint?1.25:1)*(ch?0.7:1):0;
    J.bobA+=(cibleA-J.bobA)*Math.min(1,dt*(cibleA>J.bobA?9:6));
    const by=Math.sin(J.bobPh*2)*0.032*J.bobA, bx=Math.sin(J.bobPh)*0.022*J.bobA;
    J.roulis+=((-vl*0.0042+Math.sin(J.bobPh)*0.0035*J.bobA)-J.roulis)*Math.min(1,dt*9);
    J.kick=Math.max(0,J.kick-dt*0.5*(0.4+J.kick*12));
    // un pas touche le sol quand la tete est en bas : le bruit suit le balancement
    const n=Math.floor(J.bobPh/Math.PI); if(marche && n!==J.pasN){ J.pasN=n; son('pas',undefined,undefined,J.accroupi?0.35:(sprint?1:0.7)); } else if(!marche) J.pasN=Math.floor(J.bobPh/Math.PI);
    cam.position.set(J.x+cy*bx,J.y+J.hEye-J.dip-choc+by,J.z-sy*bx);
    cam.rotation.set(0,0,0); cam.rotateY(J.yaw); cam.rotateX(J.pitch-J.kick-(J.air&&J.vy>1?0.01*J.vy:0)); cam.rotateZ(J.roulis); }
  if(COOP.morts[NET.moi]){ const sp=spectateur(); if(sp){ cam.position.set(sp.x+Math.sin(sp.yaw)*3.4,H(sp.x,sp.z)+2.8,sp.z+Math.cos(sp.yaw)*3.4); cam.lookAt(sp.x,H(sp.x,sp.z)+1.4,sp.z); } }
  lampe.position.copy(cam.position);
  const dir=new THREE.Vector3(0,0,-1).applyQuaternion(cam.quaternion);
  lampe.target.position.copy(cam.position.clone().add(dir.multiplyScalar(30))); lampe.intensity=J.lampe?55:0;
  if(J.vit>0.5 && !J.accroupi && estHote()) bruitH(J.x,J.z,(sprint?0.9:0.3)*Math.min(dt,0.1)*3);       // le pas fait monter l'alerte par seconde, pas par image
}
function majPresence(dt){
  NET.presT-=dt;
  if(NET.salle && NET.presT<=0){ NET.presT=0.05; const c=maCharge();
    NET.salle.presence({x:r1(J.x),z:r1(J.z),yaw:Math.round(J.yaw*100)/100,acc:J.accroupi,lampe:J.lampe,it:J.construire?'plan':J.objet,ch:c?c.k:null,w:!!J.travail,nom:J.nom,pret:true,t0:T0,sif:J.sif}).catch(()=>{}); }
}

// =====================================================================
//  RENDU : tout se redessine a partir de l'etat (meme code chez l'hote et chez les autres)
// =====================================================================
await chargerPersos(PERSOS_GLB);
function nouveauPerso(type,num){ const p=creerPerso(type,num,brancherFog); scene.add(p); return p; }
const matFeldgrau=brancherFog(new THREE.MeshStandardMaterial({color:0x3f4536,roughness:1,flatShading:true}));
const matPeau=new THREE.MeshStandardMaterial({color:0x8d7560,roughness:1,flatShading:true});
const matCivil=new THREE.MeshStandardMaterial({color:0x4a4334,roughness:1,flatShading:true});
const COULEURS_J=[0x7a5a3a,0x3a5a7a,0x6a3a3a,0x4a6a3a,0x6a5a2a,0x5a3a6a];
function bonhomme(mat,echarpe){
  const g=new THREE.Group();
  const t=new THREE.Mesh(new THREE.BoxGeometry(0.62,1.0,0.36),mat); t.position.y=1.28; g.add(t);
  const h=new THREE.Mesh(new THREE.BoxGeometry(0.34,0.34,0.34),matPeau); h.position.y=1.95; g.add(h);
  const ja=new THREE.Mesh(new THREE.BoxGeometry(0.52,0.82,0.32),mat); ja.position.y=0.42; g.add(ja);
  if(echarpe!==undefined){ const e=new THREE.Mesh(new THREE.BoxGeometry(0.66,0.14,0.4),new THREE.MeshStandardMaterial({color:echarpe,roughness:1})); e.position.y=1.74; g.add(e); }
  for(const s of [-1,1]){ const b=new THREE.Mesh(new THREE.BoxGeometry(0.17,0.8,0.2),mat); b.position.set(s*0.4,1.25,0); g.add(b); b.name='bras'+(s>0?'D':'G'); }
  g.traverse(o=>{o.castShadow=true;}); scene.add(g); return g;
}
function balancer(m,phase,amp=0.5){ const sw=Math.sin(phase)*amp; const bg=m.getObjectByName('brasG'), bd=m.getObjectByName('brasD'); if(bg){bg.rotation.x=sw; bd.rotation.x=-sw;} }
function placerPerso(m,x,z,ry,dt,etat){
  const ox=m.position.x, oz=m.position.z;
  const k=Math.min(1,dt*12); const saut=Math.hypot(x-ox,z-oz)>15;
  m.position.set(saut?x:ox+(x-ox)*k,0,saut?z:oz+(z-oz)*k); m.position.y=H(m.position.x,m.position.z);
  // un corps colle a la camera remplirait l'ecran de noir : on le cache tant qu'il est dans la tete
  m.visible=Math.hypot(m.position.x-cam.position.x,m.position.z-cam.position.z)>0.9;
  let d=ry-m.rotation.y; d=Math.atan2(Math.sin(d),Math.cos(d)); m.rotation.y+=d*Math.min(1,dt*10);
  const v=Math.hypot(m.position.x-ox,m.position.z-oz)/Math.max(dt,1e-3);
  if(!etat) etat=v>5?'course':(v>0.4?'marche':'repos');
  if(etat==='porte_rondin'||etat==='porte_caisse'||etat==='accroupi'){} else if(etat==='auto') etat=v>5?'course':(v>0.4?'marche':'repos');
  animer(m,etat,dt,v);
}
const V={ cont:[], enn:[], bots:[], joueurs:new Map(), bati:new Map(), batiV:-1, batiVu:new Map(), rondins:new Map(), abattus:0, avion:null, mouchard:null, tas:[], feux:[0,0,0,0], pieges:new Map(), torches:new Map(), abatis:[], boums:new Set(), msg:0, phase:'', tirs:[], pv:100 };
function mCont(){ const g=new THREE.Group(); const b=CAMPM.Conteneur.clone(); b.position.y=-0.27; b.traverse(o=>{o.castShadow=true;}); g.add(b);
  const p=CAMPM.Parachute.clone(); p.traverse(o=>{ if(o.isMesh){ o.material=o.material.clone(); o.material.side=THREE.DoubleSide; } }); p.position.y=2.6; g.add(p); g.userData.p=p; scene.add(g); return g; }
function mAvion(gris){ const g=new THREE.Group(); const m=new THREE.MeshStandardMaterial({color:gris?0x6a6e66:0x14181f,roughness:1,flatShading:true});
  const f=new THREE.Mesh(new THREE.BoxGeometry(gris?1.2:2.4,gris?1.1:2.2,gris?8:15),m); g.add(f); const w=new THREE.Mesh(new THREE.BoxGeometry(gris?14:26,gris?0.25:0.5,gris?1.8:3.2),m); w.position.y=0.6; g.add(w); scene.add(g); return g; }
const TOMBENT=[];
const matPend=new THREE.MeshBasicMaterial({color:0xe8b25c,transparent:true,opacity:0.5,depthWrite:false});
const _ob=new THREE.Object3D();
const IB=PIECES.map(p=>{ const f=(m)=>{ const im=new THREE.InstancedMesh(p.g,m,MAX_BATI); im.castShadow=true; im.receiveShadow=true; im.frustumCulled=false; im.count=0; scene.add(im); return im; }; return {ok:f(p.mat()),pend:f(matPend)}; });
function rendre(dt,t){
  if(V.phase!==G.phase){
    const avant=V.phase; V.phase=G.phase;
    if(G.phase==='jour') ambiance('jour');
    if(G.phase==='radio'){ ambiance('nuit'); if(avant){ J.x=CAMP.x+6; J.z=CAMP.z+6; } }
    if(G.phase==='jour' && avant==='aube'){ J.x=CAMP.x+6+Math.random()*3; J.z=CAMP.z+8; J.lampe=false; }
    if(G.phase==='bilan') montrerBilan(); else document.getElementById('bilan').style.display='none';
    majEcrans();
  }
  const f=document.getElementById('fondu');
  if(G.phase==='aube'){ const k=G.tPhase; f.style.opacity=k<1.6?Math.min(1,k/1.2):Math.max(0,1-(k-1.6)/1.2); if(k>1.5) ambiance('jour'); } else f.style.opacity=0;
  if(G.msg.id!==V.msg && MSG[G.msg.code]){ V.msg=G.msg.id; dire(MSG[G.msg.code](G.msg.a||[]), G.msg.dur||4.5, {radio:G.msg.code==='radio', muet:G.msg.code==='radio' && +G.msg.a[0]!==G.notre}); if(G.msg.code==='lointain') moteurLointain(G.msg.a[0]); }
  FEUX.forEach((fe,i)=>{ const on=!!G.feux[i]; if(on && !V.feux[i]) son('clic',fe.x,fe.z,0.8); V.feux[i]=on; fe.fx.maj(dt,t,on); });
  const jour=ambianceCourante==='jour';
  FEU_CAMP.maj(dt,t,true,jour); POELE.maj(dt,jour);
  // empreintes : chacun laisse les siennes, les patrouilles aussi
  PAS.maj(dt); if(monPV()>0 && !J.air) PAS.pas('moi',J.x,J.z);
  V.bots.forEach((m,i)=>{ if(BOTS[i]) PAS.pas('b'+i,m.position.x,m.position.z); });
  V.enn.forEach((m,i)=>{ const e=ENN[i]; if(e && !e.mort) PAS.pas('e'+i,m.position.x,m.position.z,1.08); });
  for(const [p,m] of V.joueurs) PAS.pas('j'+p,m.position.x,m.position.z);
  // conteneurs
  while(V.cont.length<CONT.length) V.cont.push(mCont());
  V.cont.forEach((m,i)=>{ const c=CONT[i]; m.visible=!!c && c.e!=='livre'; if(!m.visible) return;
    if(c.p===NET.moi){ const d=new THREE.Vector3(0,0,-1).applyQuaternion(cam.quaternion); m.position.set(J.x+d.x*1.2,J.y+1.1,J.z+d.z*1.2); }
    else m.position.set(c.x,c.y,c.z);
    m.userData.p.visible=c.e!=='porte'; if(c.e==='air'){ m.rotation.y+=dt*0.4; m.userData.p.rotation.x=0; m.userData.p.position.set(0,2.6,0); }
    if(c.e==='sol'){ m.userData.p.rotation.x=1.4; m.userData.p.position.set(1.6,-0.2,0.8); } });
  // ennemis
  while(V.enn.length<ENN.length){ const m=nouveauPerso('soldat',V.enn.length); const to=ambianceCourante==='jour'?null:new THREE.SpotLight(0xffe2a8,0,34,0.34,0.6,1.5); if(to){ scene.add(to); scene.add(to.target); } m.userData.to=to; V.enn.push(m); V.tirs.push(0); }
  V.enn.forEach((m,i)=>{ const e=ENN[i]; m.visible=!!e; if(m.userData.to) m.userData.to.intensity=0; if(!e) return;
    placerPerso(m,e.x,e.z,e.ry,dt,e.mort?'mort':(e.etat==='combat'&&e.tirs>0?'viser':(e.etat==='cherche'?'course':'auto')));
    const to=m.userData.to; if(to){ to.intensity=e.mort?0:(e.etat==='patrouille'?38:48); to.position.set(m.position.x,m.position.y+1.7,m.position.z); to.target.position.set(m.position.x+Math.sin(e.ry)*24,m.position.y+0.2,m.position.z+Math.cos(e.ry)*24); }
    if(e.tirs<V.tirs[i]) V.tirs[i]=e.tirs;
    if(e.tirs>V.tirs[i]){ V.tirs[i]=e.tirs; son('tir',e.x,e.z,0.8); const l=new THREE.PointLight(0xffd9a0,60,22,2); l.position.set(e.x,m.position.y+1.6,e.z); scene.add(l); setTimeout(()=>scene.remove(l),70); } });
  // camarades simules
  while(V.bots.length<BOTS.length) V.bots.push(nouveauPerso('maquis',V.bots.length+1));
  V.bots.forEach((m,i)=>{ const b=BOTS[i]; m.visible=!!b; if(!b) return;
    const aide=J.travail && Math.hypot(b.x-J.travail.arbre.x,b.z-J.travail.arbre.z)<3.6 && !b.marche;
    placerPerso(m,b.x,b.z,aide?Math.atan2(J.travail.arbre.x-b.x,J.travail.arbre.z-b.z):b.ry,dt,b.ch?(b.ch.k==='r'?'porte_rondin':'porte_caisse'):(aide?'abattre':'auto')); });
  // les autres joueurs
  for(const [p,j] of JOUEURS){ if(!j.pret) continue;
    if(!V.joueurs.has(p)) V.joueurs.set(p,nouveauPerso('maquis',V.joueurs.size+3));
    const m=V.joueurs.get(p); placerPerso(m,j.x,j.z,j.yaw+Math.PI,dt,(G.pv[p]??100)<=0?'mort':j.w?'abattre':j.ch==='r'?'porte_rondin':(j.ch==='c'||j.ch==='g'||j.ch==='k')?'porte_caisse':j.acc?'accroupi':'auto'); }
  // la torche des autres : le baton et sa flamme, tenus devant eux
  { const jr=ambianceCourante==='jour';
    for(const [p,j] of JOUEURS){ const on=j.pret && j.it==='torche' && (G.pv[p]??100)>0; let T=V.torches.get(p);
      if(on && !T){ const g=new THREE.Group(); g.add((TORCHEM.Torche||Object.values(TORCHEM)[0]).clone(true)); const f=flammeTorche(g,1.4); f.g.position.set(0,0.72,0); g.rotation.order='YXZ'; scene.add(g); T={g,f}; V.torches.set(p,T); }
      if(T && !on){ scene.remove(T.g); V.torches.delete(p); T=null; }
      if(T){ const fx=-Math.sin(j.yaw), fz=-Math.cos(j.yaw), rx=Math.cos(j.yaw), rz=-Math.sin(j.yaw), x=j.x+fx*0.45+rx*0.32, z=j.z+fz*0.45+rz*0.32;
        T.g.position.set(x,H(x,z)+(j.acc?0.7:0.98),z); T.g.rotation.y=j.yaw; T.g.rotation.x=-0.4; T.f.maj(dt,t,true,false); T.f.lum.intensity=jr?5:26+Math.sin(t*11+x)*4; } } }
  // pieces baties : une InstancedMesh par type et par etat (en cours / posee), soit 12 appels quel que soit le nombre de pieces. Les matrices ne sont refaites que si la version change.
  for(let i=0;i<IB.length;i++) IB[i].ok.material=PIECES[i].mat();
  if(V.batiV!==BATI_V){ V.batiV=BATI_V; const n=PIECES.map(()=>[0,0]); let sons=0;
    for(const b of BATI){ const k=b.pend?1:0, im=k?IB[b.type].pend:IB[b.type].ok, i=n[b.type][k]++;
      _ob.position.set(b.x,b.y,b.z); _ob.rotation.set(0,b.yaw,0); _ob.updateMatrix(); im.setMatrixAt(i,_ob.matrix);
      if(V.batiVu.get(b.id)!==b.pend){ if(V.batiVu.has(b.id)||t>6){ if(sons++<3) son('pose',b.x,b.z,b.pend?0.6:1.2); } V.batiVu.set(b.id,b.pend); } }
    for(let i=0;i<IB.length;i++){ IB[i].ok.count=n[i][0]; IB[i].pend.count=n[i][1]; IB[i].ok.instanceMatrix.needsUpdate=true; IB[i].pend.instanceMatrix.needsUpdate=true; } }
  // arbres abattus
  while(V.abattus<ABATTUS.length){ const id=ABATTUS[V.abattus++]; const a=arbres[id]; if(!a||!a.debout) continue; a.debout=false;
    CULL.sale=true;
    const m=new THREE.Group(); for(const p of VARIANTES[a.v]){ const me=new THREE.Mesh(p.geo,p.mat); me.castShadow=true; m.add(me); } m.matrixAutoUpdate=false; scene.add(m);
    const r=RONDINS.find(r=>Math.hypot(r.x-a.x,r.z-a.z)<4); const dir=r?r.dir:Math.random()*6.28;
    scene.add(faireSouche(a,dir)); const direct=t<6;      // a l'ouverture de la page, les arbres deja abattus sont deja couches
    TOMBENT.push({m,a,t:direct?9:0,dir,lift:leverGisant(a,dir)}); if(!direct) son('chute',a.x,a.z,1); if(J.travail&&J.travail.arbre===a) J.travail=null; }
  for(let i=TOMBENT.length-1;i>=0;i--){ const c=TOMBENT[i]; c.t+=dt; const kk=Math.min(1,Math.pow(Math.min(c.t,2.6)/2.0,2.2));
    matGisant(c.m.matrix,c.a,c.dir,kk,c.lift); c.m.matrixWorldNeedsUpdate=true; if(c.t>2.6) TOMBENT.splice(i,1); }       // le tronc reste en place (il ne disparait plus)
  // rondins au sol ou portes (ils apparaissent quand l'arbre a fini de tomber)
  const vus=new Set(), pile=new Map(), nMoi=nbR(NET.moi);
  for(const r of RONDINS){ vus.add(r.id); let m=V.rondins.get(r.id); const k=r.p?(pile.get(r.p)||0):0; if(r.p) pile.set(r.p,k+1);
    if(!m){ if(TOMBENT.some(c=>Math.hypot(c.a.x-r.x,c.a.z-r.z)<9)) continue; m=new THREE.Mesh(r.g?cyl(4.6,0.3):cyl(3.0,0.17),matRondin); m.castShadow=true; scene.add(m); V.rondins.set(r.id,m); }
    if(r.g){ if(r.p===NET.moi||r.p2===NET.moi){ const d=new THREE.Vector3(0,0,-1).applyQuaternion(cam.quaternion); m.position.set(J.x+d.x*0.7,J.y+1.2,J.z+d.z*0.7); m.rotation.set(0,J.yaw,Math.PI/2); } else if(r.p) { m.position.set(r.x,H(r.x,r.z)+1.45,r.z); m.rotation.set(0,r.dir||0,Math.PI/2); } else { m.position.set(r.x,H(r.x,r.z)+0.3,r.z); m.rotation.set(0,r.dir||0,Math.PI/2); } }
    else if(r.p===NET.moi){ const d=new THREE.Vector3(0,0,-1).applyQuaternion(cam.quaternion), o=(k-(nMoi-1)/2)*0.27; m.position.set(J.x+d.x*0.4-d.z*o,J.y+1.55+Math.abs(o)*0.1,J.z+d.z*0.4+d.x*o); m.rotation.set(0,J.yaw+Math.PI/2,Math.PI/2); }
    else if(r.p){ m.position.set(r.x,H(r.x,r.z)+1.55+k*0.3,r.z); m.rotation.set(0,0,Math.PI/2); }
    else { m.position.set(r.x,H(r.x,r.z)+0.18,r.z); m.rotation.set(0,r.dir||0,Math.PI/2); } }
  for(const [id,m] of V.rondins) if(!vus.has(id)){ scene.remove(m); V.rondins.delete(id); }
  // le tas
  const nt=14;
  while(V.tas.length<nt){ const i=V.tas.length; const c=new THREE.Mesh(cyl(3.0,0.17),matRondin); c.rotation.z=Math.PI/2;
    c.position.set(TAS.x+(i%4-1.5)*0.38, H(TAS.x,TAS.z)+0.18+Math.floor(i/4)*0.32, TAS.z); c.castShadow=true; scene.add(c); V.tas.push(c); }
  while(V.tas.length>nt) scene.remove(V.tas.pop());
  // pieges
  const vusP=new Set();
  for(const p of PIEGES){ vusP.add(p.id); let m=V.pieges.get(p.id); if(!m){ m=mPiege(p.type); V.pieges.set(p.id,m); }
    m.position.set(p.x,H(p.x,p.z),p.z); m.rotation.y=p.yaw; }
  for(const [id,m] of V.pieges) if(!vusP.has(id)){ scene.remove(m); V.pieges.delete(id); }
  // abattis : un tronc couche en travers, meme si l'arbre a ete abattu ailleurs
  while(V.abatis.length<ABATIS.length){ const a=ABATIS[V.abatis.length]; const g=new THREE.Group(); if(BATI.some(b=>Math.hypot(b.x-a.x,b.z-a.z)<2.5)){ V.abatis.push(g); continue; }
    for(let k=0;k<3;k++){ const c=new THREE.Mesh(cyl(4.5-k,0.2-k*0.03),matRondin); c.rotation.set(0,Math.random()*0.6+k*0.9,Math.PI/2); c.position.y=0.22+k*0.25; c.castShadow=true; g.add(c); }
    const br=new THREE.Mesh(new THREE.ConeGeometry(1.3,2.6,6),new THREE.MeshStandardMaterial({color:0x2f4430,roughness:1,flatShading:true})); br.rotation.z=Math.PI/2; br.position.set(1.8,0.6,0.4); g.add(br);
    g.position.set(a.x,H(a.x,a.z),a.z); scene.add(g); V.abatis.push(g); }
  // explosions et fils qui tintent
  for(const b of G.boums){ if(V.boums.has(b[0])) continue; V.boums.add(b[0]);
    if(b[3]===-999) son('boites',b[1],b[2]); else effetExplosion(b[1],b[3],b[2]); }
  // avions
  if(G.avion){ if(!V.avion) V.avion=mAvion(false); V.avion.position.set(G.avion.x,86,G.avion.z); V.avion.rotation.y=Math.atan2(62,16)-Math.PI/2; moteur(true,G.avion.x,G.avion.z); }
  else if(V.avion){ scene.remove(V.avion); V.avion=null; moteur(false); }
  if(G.mt>=0){ if(!V.mouchard) V.mouchard=mAvion(true); const a=G.mt*0.22, x=CAMP.x+Math.cos(a)*160, z=CAMP.z+Math.sin(a)*160;
    V.mouchard.position.set(x,H(CAMP.x,CAMP.z)+190,z); V.mouchard.rotation.y=-a; moteur(true,x,z); }
  else if(V.mouchard){ scene.remove(V.mouchard); V.mouchard=null; if(!G.avion) moteur(false); }
  rendreOperation(dt,t);
  rendreCoop(dt,t);
  const pv=monPV(); if(pv<V.pv) flash('#c4442e',.5,220); V.pv=pv;
}
function mPiege(type){
  const g=new THREE.Group();
  if(type==='charge'){
    const tas=new THREE.Mesh(new THREE.SphereGeometry(0.32,6,4,0,6.28,0,1.3),new THREE.MeshStandardMaterial({color:0x3e3426,roughness:1,flatShading:true})); tas.scale.y=0.35; g.add(tas);
    const fil=new THREE.Mesh(new THREE.CylinderGeometry(0.006,0.006,3.2,3),new THREE.MeshBasicMaterial({color:0x7a7a70})); fil.rotation.z=Math.PI/2; fil.position.y=0.12; g.add(fil);
    for(const s of [-1,1]){ const p=new THREE.Mesh(new THREE.CylinderGeometry(0.02,0.02,0.3,4),matRondin); p.position.set(s*1.6,0.12,0); g.add(p); }
  } else {
    const fil=new THREE.Mesh(new THREE.CylinderGeometry(0.005,0.005,4,3),new THREE.MeshBasicMaterial({color:0x8a8a80})); fil.rotation.z=Math.PI/2; fil.position.y=0.35; g.add(fil);
    for(const s of [-1,1]){ const p=new THREE.Mesh(new THREE.CylinderGeometry(0.025,0.03,0.6,4),matRondin); p.position.set(s*2,0.3,0); g.add(p); }
    const bm=new THREE.MeshStandardMaterial({color:0x9a958a,roughness:0.4,metalness:0.6});
    for(let k=0;k<4;k++){ const b=new THREE.Mesh(new THREE.CylinderGeometry(0.04,0.04,0.11,7),bm); b.position.set(-1.2+k*0.8,0.27,0); g.add(b); }
  }
  g.traverse(o=>{ o.castShadow=true; }); scene.add(g); return g;
}
const TEX_FEU=(()=>{ const c=document.createElement('canvas'); c.width=c.height=64; const x=c.getContext('2d'); const g=x.createRadialGradient(32,32,0,32,32,32);
  g.addColorStop(0,'rgba(255,240,200,1)'); g.addColorStop(0.3,'rgba(255,150,50,0.9)'); g.addColorStop(1,'rgba(120,40,10,0)'); x.fillStyle=g; x.fillRect(0,0,64,64); return new THREE.CanvasTexture(c); })();
const TEX_FUMEE=(()=>{ const c=document.createElement('canvas'); c.width=c.height=64; const x=c.getContext('2d'); const g=x.createRadialGradient(32,32,0,32,32,32); g.addColorStop(0,'rgba(255,255,255,1)'); g.addColorStop(0.5,'rgba(255,255,255,0.6)'); g.addColorStop(1,'rgba(255,255,255,0)'); x.fillStyle=g; x.fillRect(0,0,64,64); return new THREE.CanvasTexture(c); })();
const BOUMS=[];
function effetExplosion(x,y,z){
  const boule=new THREE.Sprite(new THREE.SpriteMaterial({map:TEX_FEU,blending:THREE.AdditiveBlending,transparent:true,depthWrite:false,fog:false})); boule.position.set(x,y+1,z); scene.add(boule);
  const fumee=new THREE.Sprite(new THREE.SpriteMaterial({map:TEX_FUMEE,color:0x3a3530,transparent:true,depthWrite:false,opacity:0,fog:false})); fumee.position.set(x,y+2,z); scene.add(fumee);
  const lum=new THREE.PointLight(0xffa050,400,80,2); lum.position.set(x,y+2,z); scene.add(lum);
  for(let k=0;k<4;k++) impact(new THREE.Vector3(x+(Math.random()-0.5)*2,y+0.3,z+(Math.random()-0.5)*2),0x4a3a28);
  BOUMS.push({boule,fumee,lum,t:0});
  son('boum',x,z,1.2);
  const d=Math.hypot(x-J.x,z-J.z); if(d<80) SECOUSSE.v=Math.max(SECOUSSE.v,(1-d/80)*0.35);
}
const SECOUSSE={v:0};
function majBoums(dt){
  for(let i=BOUMS.length-1;i>=0;i--){ const b=BOUMS[i]; b.t+=dt;
    b.boule.scale.setScalar(2+b.t*28); b.boule.material.opacity=Math.max(0,1-b.t/0.5);
    b.fumee.material.opacity=Math.min(0.55,b.t*2)*Math.max(0,1-b.t/7); b.fumee.scale.setScalar(4+b.t*3); b.fumee.position.y+=dt*1.5;
    b.lum.intensity=Math.max(0,400*(1-b.t/0.35));
    if(b.t>7){ scene.remove(b.boule,b.fumee,b.lum); BOUMS.splice(i,1); } }
  if(SECOUSSE.v>0){ cam.position.x+=(Math.random()-0.5)*SECOUSSE.v; cam.position.y+=(Math.random()-0.5)*SECOUSSE.v; SECOUSSE.v=Math.max(0,SECOUSSE.v-dt*0.6); }
}
function retirerAvatar(p){ const m=V.joueurs.get(p); if(m){ scene.remove(m); V.joueurs.delete(p); } const T=V.torches.get(p); if(T){ scene.remove(T.g); V.torches.delete(p); } }

// ============ COOPERATION : retour au camp, veille, corde, blesse traine, colis en chaine, lampe unique, baroud d'honneur, sauvegarde ============
const VEILLE_SEUIL=0.55;
const libreAutour=(x,z)=>{ for(let r=0;r<14;r+=1.2) for(let a=0;a<6.28;a+=0.7){ const px=x+Math.cos(a)*r, pz=z+Math.sin(a)*r; if(!bloqueFixe(px,pz)) return {x:px,z:pz}; } return {x,z}; };
const VEILLE_POSTE=(()=>{ const ux=DZ.x-CAMP.x, uz=DZ.z-CAMP.z, l=Math.hypot(ux,uz)||1; return libreAutour(CAMP.x+ux/l*26, CAMP.z+uz/l*26); })();
const LAMPE_TABLE=libreAutour(CAMP.x+2.4, CAMP.z-4.6);
const compagnonProche=(r)=>{ let b=null,bd=r; for(const j of joueursActifs()){ if(j.peer===NET.moi||(G.pv[j.peer]??100)<=0) continue; const d=Math.hypot(j.x-J.x,j.z-J.z); if(d<bd){ bd=d; b=j.peer; } } return b; };
const nomDe=p=>{ const j=JOUEURS.get(p); return (j&&j.nom)||'un camarade'; };
// --- hote : un pas de simulation de tout ce qui est cooperatif
function simCoop(dt){
  const hum=joueursActifs();
  if(!COOP.init){ COOP.init=1; COOP.lampeP=NET.moi; }
  for(const j of hum){ let q=COOP.pos[j.peer]; if(!q) COOP.pos[j.peer]=q={x:j.x,z:j.z,t:0,v:0}; q.t+=dt; if(q.t>=0.5){ q.v=Math.hypot(j.x-q.x,j.z-q.z)/q.t; q.x=j.x; q.z=j.z; q.t=0; } }
  // la lampe tombe avec son porteur
  if(COOP.lampeP){ const pp=posJoueur(COOP.lampeP); if(!pp||(G.pv[COOP.lampeP]??100)<=0){ COOP.lampeX=pp?pp.x:LAMPE_TABLE.x; COOP.lampeZ=pp?pp.z:LAMPE_TABLE.z; COOP.lampeP=null; } }
  // la veille : un moteur passe sur la route, seul celui qui ecoute le sait
  const nuit=G.phase==='attente'||G.phase==='ramassage';
  if(!nuit){ COOP.niv=0; COOP.silence=false; COOP.passe=null; COOP.ecoute=null; COOP.prochain=16+Math.random()*10; COOP.infoDite=false; }
  else {
    if(!COOP.infoDite){ COOP.infoDite=true; COOP.tInfo=3; }
    if(COOP.tInfo>0){ COOP.tInfo-=dt; if(COOP.tInfo<=0 && G.phase==='attente') annonce('veille_info',[],8); }
    if(COOP.ecoute){ const pp=posJoueur(COOP.ecoute); if(!pp||(G.pv[COOP.ecoute]??100)<=0||Math.hypot(pp.x-VEILLE_POSTE.x,pp.z-VEILLE_POSTE.z)>5) COOP.ecoute=null; }
    if(!COOP.passe){ COOP.niv=0; COOP.silence=false; COOP.prochain-=dt; if(COOP.prochain<=0) COOP.passe={t:0,dur:15+Math.random()*5,amp:0.85+Math.random()*0.2,fautes:{},avert:false}; }
    else { const P=COOP.passe; P.t+=dt; const f=P.t/P.dur; COOP.niv=f>=1?0:Math.pow(Math.sin(Math.PI*f),1.4)*P.amp; COOP.silence=COOP.niv>=VEILLE_SEUIL;
      if(!P.avert && P.t>1.5 && hum.length===1){ P.avert=true; annonce('chut',[],6); }       // seul, pas de camarade pour prevenir : le jeu prévient
      if(COOP.silence) for(const j of hum){ const q=COOP.pos[j.peer]; if(j.lampe||j.w||(q&&q.v>(j.acc?2.6:1.3))) P.fautes[j.peer]=(P.fautes[j.peer]||0)+dt; }
      if(f>=1){ const cou=Object.keys(P.fautes).filter(k=>P.fautes[k]>0.7);
        if(cou.length){ G.alerte=Math.min(100,G.alerte+12+4*cou.length); COOP.bil.entendus++; annonce('veille_mal',[cou[0],cou.length],6); }
        else { COOP.bil.tenus++; annonce('veille_ok',[],5); }
        COOP.passe=null; COOP.niv=0; COOP.silence=false; COOP.prochain=22+Math.random()*16; } }
  }
  // les colis suivent leur porteur
  if(COOP.tColis>0){ COOP.tColis-=dt; if(COOP.tColis<=0 && COLIS.length) annonce('colis_tombe',[],7); }
  for(const c of COLIS) if(c.p){ const q=posJoueur(c.p); if(q&&(G.pv[c.p]??100)>0){ c.x=q.x; c.z=q.z; } else { c.p=null; if(q){ c.x=q.x; c.z=q.z; } } }
  // la corde : valable 1,3 s apres le dernier signal
  { const now=performance.now()/1000; COOP.cordeL=[]; for(const [q,t] of CORDE){ if(now-t>1.3) CORDE.delete(q); else COOP.cordeL.push(q); } }
  // le blesse qu'on traine
  for(const q of Object.keys(COOP.tire)){ const p=COOP.tire[q], pp=posJoueur(p), pq=posJoueur(q); if((G.pv[q]??100)>0||COOP.morts[q]||!pp||!pq||(G.pv[p]??100)<=0||Math.hypot(pp.x-pq.x,pp.z-pq.z)>8) delete COOP.tire[q]; }
  // baroud d'honneur : il tient la position pendant que les autres partent
  for(const p of Object.keys(COOP.baroud)){ if((G.pv[p]??100)<=0 && !COOP.morts[p]){ COOP.morts[p]=1; delete COOP.baroud[p]; annonce('baroud_mort',[p],8); } }
  if(Object.keys(COOP.baroud).length && !ENN.some(e=>e.conv&&!e.mort)){ const p=Object.keys(COOP.baroud)[0]; COOP.baroud={}; annonce('baroud_ok',[p],7); }
  // retour au camp : dix secondes pour que tout le monde soit rentre
  if(G.phase==='retour'){ const hors=hum.filter(j=>(G.pv[j.peer]??100)>0 && Math.hypot(j.x-CAMP.x,j.z-CAMP.z)>CAMP.r+2).length;
    if(!hors){ G.alerte=Math.max(0,G.alerte-6); annonce('retour_ok',[],5); aube(); }
    else if(G.tPhase>=CO_RETOUR){ G.alerte=Math.min(100,G.alerte+9*hors); annonce('retour_tard',[hors],6); aube(); } }
}
function coSpawnColis(){ COLIS.length=0; if(nbHumains()<2) return; const n=Math.min(3,nbHumains()+1);
  for(let i=0;i<n;i++){ const a=i*2.1+0.6, p=libreAutour(DZ.x+Math.cos(a)*16, DZ.z+Math.sin(a)*16); COLIS.push({id:prochainId++,x:p.x,z:p.z,p:null,h:0}); } COOP.tColis=5; }
function coColis(p,pos){
  const mine=COLIS.find(c=>c.p===p);
  if(mine){ let best=null,bd=3.4; for(const j of joueursActifs()){ if(j.peer===p||(G.pv[j.peer]??100)<=0||porte(j.peer)) continue; const d=Math.hypot(j.x-pos.x,j.z-pos.z); if(d<bd){ bd=d; best=j.peer; } }
    if(best){ mine.p=best; mine.h++; annonce('chaine',[p,best,mine.h],3); }
    else if(Math.hypot(pos.x-CAMP.x,pos.z-CAMP.z)<CAMP.r){ COLIS.splice(COLIS.indexOf(mine),1); G.vivres+=mine.h>=3?0.75:mine.h===2?0.5:0.25; annonce('colis_ok',[mine.h],6); }
    else { mine.p=null; mine.x=pos.x; mine.z=pos.z; } }
  else { const k=COLIS.find(c=>!c.p&&Math.hypot(c.x-pos.x,c.z-pos.z)<3.0); if(k&&!porte(p)){ k.p=p; k.h=Math.max(1,k.h); } } }
function coLampe(p,pos){
  if(COOP.lampeP===p){ let best=null,bd=3.6; for(const j of joueursActifs()){ if(j.peer===p||(G.pv[j.peer]??100)<=0) continue; const d=Math.hypot(j.x-pos.x,j.z-pos.z); if(d<bd){ bd=d; best=j.peer; } }
    if(best){ COOP.lampeP=best; annonce('lampe_passe',[p,best],3); } else { COOP.lampeP=null; COOP.lampeX=pos.x; COOP.lampeZ=pos.z; } }
  else if(!COOP.lampeP){ if(Math.hypot(COOP.lampeX-pos.x,COOP.lampeZ-pos.z)<3.0){ COOP.lampeP=p; annonce('lampe_prise',[p],3); } }
  else { const q=posJoueur(COOP.lampeP); if(q&&Math.hypot(q.x-pos.x,q.z-pos.z)<3.2&&!porte(p)){ const av=COOP.lampeP; COOP.lampeP=p; annonce('lampe_passe',[av,p],3); } } }
function coTraine(p,pos,a){
  const q=String(a.q||'').slice(0,40);
  if(!q){ for(const k of Object.keys(COOP.tire)) if(COOP.tire[k]===p) delete COOP.tire[k]; return; }
  if(COOP.tire[q]===p){ delete COOP.tire[q]; return; }
  const pq=posJoueur(q); if(q!==p&&(G.pv[q]??100)<=0&&!COOP.morts[q]&&pq&&Math.hypot(pq.x-pos.x,pq.z-pos.z)<2.8&&!porte(p)&&!Object.values(COOP.tire).includes(p)) COOP.tire[q]=p; }
function coBaroud(p,pos){
  if(nbHumains()<2||COOP.baroud[p]||COOP.morts[p]) return; if(!ENN.some(e=>e.conv&&!e.mort)) return;
  OP.cover||opInit(); if(Math.hypot(pos.x-OP.cover.x,pos.z-OP.cover.z)>6) return;
  COOP.baroud[p]=1; G.pv[p]=Math.max(G.pv[p]??100,100); annonce('baroud',[p],8); }
// --- synchro : tout passe dans une seule cle de l'etat
function coEtat(){ return { vl:[COOP.ecoute||0,Math.round(COOP.niv*100)], lp:[COOP.lampeP||0,r1(COOP.lampeX),r1(COOP.lampeZ)], ck:COLIS.slice(0,6).map(c=>[c.id,r1(c.x),r1(c.z),c.p||0,c.h|0]), ti:Object.entries(COOP.tire).slice(0,8), cd:COOP.cordeL.slice(0,8), br:Object.keys(COOP.baroud).slice(0,8), mo:Object.keys(COOP.morts).slice(0,8) }; }
function coRecevoir(c){
  if(!c||typeof c!=='object') return; const s=v=>String(v).slice(0,40);
  if(Array.isArray(c.vl)){ COOP.ecoute=c.vl[0]?s(c.vl[0]):null; COOP.niv=num(c.vl[1])/100; }
  if(Array.isArray(c.lp)){ COOP.lampeP=c.lp[0]?s(c.lp[0]):null; COOP.lampeX=num(c.lp[1]); COOP.lampeZ=num(c.lp[2]); }
  if(Array.isArray(c.ck)){ COLIS.length=0; for(const k of c.ck.slice(0,6)) COLIS.push({id:num(k[0]),x:num(k[1]),z:num(k[2]),p:k[3]?s(k[3]):null,h:num(k[4])}); }
  if(Array.isArray(c.ti)){ COOP.tire={}; for(const e of c.ti.slice(0,8)) if(Array.isArray(e)) COOP.tire[s(e[0])]=s(e[1]); }
  if(Array.isArray(c.cd)) COOP.cordeL=c.cd.slice(0,8).map(s);
  if(Array.isArray(c.br)){ COOP.baroud={}; for(const k of c.br.slice(0,8)) COOP.baroud[s(k)]=1; }
  if(Array.isArray(c.mo)){ COOP.morts={}; for(const k of c.mo.slice(0,8)) COOP.morts[s(k)]=1; } }
// --- sauvegarde du camp entre deux nuits (navigateur de l'hote)
const SAVE_KEY='maquis_sauvegarde_v1';
function sauver(){ if(!estHote()) return; try{ localStorage.setItem(SAVE_KEY,JSON.stringify({v:1,rp:R.patrouilles?1:0,nuit:G.nuit,bouches:G.bouches,vivres:r1(G.vivres),malades:G.malades|0,alerte:Math.round(G.alerte),stock:G.stock,
  bati:BATI.filter(b=>!b.pend).slice(0,MAX_BATI).map(b=>[b.type,r1(b.x),Math.round(b.y*100)/100,r1(b.z),Math.round(b.yaw*100)/100,b.appui||0]),abattus:ABATTUS.slice(0,4000),morts:Object.keys(COOP.morts)})); }catch(_){} }
function lireSauvegarde(){ try{ const s=JSON.parse(localStorage.getItem(SAVE_KEY)||'null'); return (s&&s.v===1&&s.nuit>=2&&Array.isArray(s.bati))?s:null; }catch(_){ return null; } }
function reprendre(s){
  if(s.rp){ R.patrouilles=true; G.represailles=true; }
  G.nuit=num(s.nuit,2); G.bouches=num(s.bouches,26); G.vivres=num(s.vivres,3); G.malades=num(s.malades); G.alerte=num(s.alerte);
  if(s.stock&&typeof s.stock==='object') for(const k of ['rondins','toiles','cordes','munitions','explosif']) if(Number.isFinite(+s.stock[k])) G.stock[k]=+s.stock[k];
  for(const b of s.bati.slice(0,MAX_BATI)){ if(!Array.isArray(b)||!PIECES[num(b[0],-1)]) continue; batiAjout({id:prochainId++,type:num(b[0]),x:num(b[1]),y:num(b[2]),z:num(b[3]),yaw:num(b[4]),appui:num(b[5]),pend:false,t:0}); }
  for(const id of (s.abattus||[])){ const n=num(id,-1); if(n>=0&&n<arbres.length&&!ABATTUS.includes(n)) ABATTUS.push(n); }
  COOP.morts={}; for(const k of (s.morts||[]).slice(0,8)) COOP.morts[String(k).slice(0,40)]=1;
  G.phase='radio'; G.tPhase=0; G.radioT=0; G.pv={}; for(const k in COOP.morts) G.pv[k]=0; preparerRadio(G.nuit); annonce('reprise',[G.nuit],7);
  emettreAbattus(); emettreBati(); }
// --- joueur local : touches et actions
function coopAgir1(){ const ch=maCharge();
  if((G.phase==='attente'||G.phase==='ramassage') && !ch && pres(VEILLE_POSTE,3.2)){ action({t:'veille'}); return true; }
  if(ch&&ch.k==='k'){ action({t:'colis'}); return true; }
  if(!ch){ const k=COLIS.find(c=>!c.p&&pres(c,2.8)); if(k){ action({t:'colis'}); return true; } }
  return false; }
function coopAgir2(){ const ch=maCharge(); if(ch) return false;
  if(G.phase==='jour' && nbHumains()>=2 && ENN.some(e=>e.conv&&!e.mort) && OP.cover && pres(OP.cover,6) && !COOP.baroud[NET.moi]){ action({t:'baroud'}); return true; }
  const mine=COOP.lampeP===NET.moi;
  if(mine && compagnonProche(3.4)){ action({t:'lampe'}); return true; }
  if(!mine && !COOP.lampeP && pres({x:COOP.lampeX,z:COOP.lampeZ},2.8)){ action({t:'lampe'}); return true; }
  if(!mine && COOP.lampeP){ const q=JOUEURS.get(COOP.lampeP); if(q&&Math.hypot(q.x-J.x,q.z-J.z)<3.0){ action({t:'lampe'}); return true; } }
  return false; }
function coopTraine(){ if(monPV()<=0||J.construire) return;
  if(Object.values(COOP.tire).includes(NET.moi)){ action({t:'traine',q:''}); return; }
  for(const [q,j] of JOUEURS){ if((G.pv[q]??100)<=0&&!COOP.morts[q]&&Math.hypot(j.x-J.x,j.z-J.z)<2.8){ action({t:'traine',q}); return; } } }
function coopPrompt(){
  if(monPV()<=0) return COOP.morts[NET.moi]?'<span class="d">Tu es tombé en couvrant les autres. Tu les suis des yeux.</span>':'';
  const ch=maCharge();
  if(KL.o) return '<span class="k">O</span> tu tiens la corde <span class="d">: le tronc tombera de ton côté</span>';
  if(Object.values(COOP.tire).includes(NET.moi)) return '<span class="k">U</span> lâcher le blessé <span class="d">(tu avances à moitié moins vite)</span>';
  if(ch&&ch.k==='k'){ const q=compagnonProche(3.4); return q?`<span class="k">E</span> passer le colis à ${nomDe(q)}`:(Math.hypot(J.x-CAMP.x,J.z-CAMP.z)<CAMP.r?'<span class="k">E</span> déposer le colis au camp':'<span class="d">Un colis. À plusieurs, de main en main, il rapporte plus.</span>'); }
  if(ch) return '';
  if(G.phase==='attente'||G.phase==='ramassage'){ if(pres(VEILLE_POSTE,3.2)) return COOP.ecoute===NET.moi?'<span class="k">E</span> quitter la veille':(COOP.ecoute?'<span class="d">'+nomDe(COOP.ecoute)+' écoute.</span>':'<span class="k">E</span> prendre la veille <span class="d">(seul toi entends les moteurs)</span>'); if(COLIS.some(c=>!c.p&&pres(c,2.8))) return '<span class="k">E</span> prendre le colis'; }
  for(const [q,j] of JOUEURS) if((G.pv[q]??100)<=0&&!COOP.morts[q]&&Math.hypot(j.x-J.x,j.z-J.z)<2.8) return `<span class="k">E</span> maintenir : relever ${j.nom||'le camarade'} <span class="d">&middot; U : le traîner</span>`;
  if(G.phase==='jour' && nbHumains()>=2 && ENN.some(e=>e.conv&&!e.mort) && OP.cover && pres(OP.cover,6) && !COOP.baroud[NET.moi]) return '<span class="k">E</span> rester couvrir la retraite <span class="d">(baroud d\'honneur : tu ne reviendras pas)</span>';
  if(COOP.lampeP===NET.moi && compagnonProche(3.4)) return `<span class="k">E</span> passer la lampe à ${nomDe(compagnonProche(3.4))}`;
  if(COOP.lampeP!==NET.moi){ if(!COOP.lampeP && pres({x:COOP.lampeX,z:COOP.lampeZ},2.8)) return '<span class="k">E</span> prendre la lampe <span class="d">(il n\'y en a qu\'une)</span>'; const q=COOP.lampeP&&JOUEURS.get(COOP.lampeP); if(q&&Math.hypot(q.x-J.x,q.z-J.z)<3.0) return `<span class="k">E</span> prendre la lampe à ${q.nom||'ton camarade'}`; }
  return ''; }
// --- ce qu'on voit : le poste d'ecoute, la lampe, les colis, la corde ; ce qu'on entend : le moteur, pour celui qui ecoute seulement
const COV={ok:false,g:null,poste:null,lampe:null,colis:[],corde:null,jauge:null,son:null};
function coVisuels(){
  if(COV.ok) return; COV.ok=true; const g=COV.g=new THREE.Group(); scene.add(g);
  const bois=opMat(0x5a4632), laiton=opMat(0x8a6a2c), cuir=opMat(0x6b5236);
  const poste=new THREE.Group(); { const s=new THREE.Mesh(new THREE.CylinderGeometry(0.34,0.38,0.5,7),bois); s.position.y=0.25; poste.add(s);
    const c=new THREE.Mesh(new THREE.CylinderGeometry(0.05,0.2,0.5,7,1,true),opMat(0x3a3f44)); c.material.side=THREE.DoubleSide; c.position.set(0,0.85,0); c.rotation.z=0.5; poste.add(c);
    const r=new THREE.Mesh(new THREE.RingGeometry(1.6,2.1,28),new THREE.MeshBasicMaterial({color:0x7fb8c8,transparent:true,opacity:0.45,depthWrite:false,fog:false,side:THREE.DoubleSide})); r.rotation.x=-Math.PI/2; r.position.y=0.08; poste.add(r); }
  poste.position.set(VEILLE_POSTE.x,H(VEILLE_POSTE.x,VEILLE_POSTE.z),VEILLE_POSTE.z); g.add(poste); COV.poste=poste;
  const lampe=new THREE.Group(); { const b=new THREE.Mesh(new THREE.BoxGeometry(0.2,0.26,0.2),laiton); b.position.y=0.13; lampe.add(b); const v=new THREE.Mesh(new THREE.BoxGeometry(0.14,0.16,0.14),new THREE.MeshBasicMaterial({color:0xffe2a0,fog:false})); v.position.y=0.15; lampe.add(v); const a=new THREE.Mesh(new THREE.TorusGeometry(0.08,0.012,4,8),laiton); a.position.y=0.31; lampe.add(a); }
  g.add(lampe); COV.lampe=lampe;
  for(let i=0;i<6;i++){ const m=new THREE.Group(); const b=new THREE.Mesh(new THREE.BoxGeometry(0.55,0.32,0.4),cuir); b.position.y=0.16; m.add(b); const s=new THREE.Mesh(new THREE.BoxGeometry(0.06,0.34,0.42),opMat(0x2c2a26)); s.position.y=0.16; m.add(s); m.visible=false; g.add(m); COV.colis.push(m); }
  COV.corde=new THREE.Line(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(),new THREE.Vector3()]),new THREE.LineBasicMaterial({color:0xcbb98a,fog:false})); COV.corde.visible=false; COV.corde.frustumCulled=false; g.add(COV.corde);
  const j=COV.jauge=document.createElement('div'); j.id='veille'; j.style.cssText='position:fixed;right:28px;top:50%;transform:translateY(-50%);width:34px;height:190px;border:1px solid rgba(160,200,215,.5);background:rgba(10,18,26,.55);border-radius:3px;opacity:0;transition:opacity .4s;pointer-events:none;z-index:6;font:11px system-ui;color:#9fc4d2';
  j.innerHTML='<div id="veilleF" style="position:absolute;left:0;right:0;bottom:0;height:0;background:#7fb8c8"></div><div style="position:absolute;left:-1px;right:-1px;bottom:'+(VEILLE_SEUIL*100)+'%;border-top:2px solid #e8b04a"></div><div style="position:absolute;top:-20px;left:-14px;white-space:nowrap">Écoute</div>'; document.body.appendChild(j); }
function rendreCoop(dt,t){
  coVisuels(); const nuit=G.phase==='attente'||G.phase==='ramassage';
  COV.poste.visible=nuit;
  if(COOP.lampeP){ COV.lampe.visible=false; } else { COV.lampe.visible=true; COV.lampe.position.set(COOP.lampeX||LAMPE_TABLE.x,H(COOP.lampeX||LAMPE_TABLE.x,COOP.lampeZ||LAMPE_TABLE.z)+0.0,COOP.lampeZ||LAMPE_TABLE.z); }
  COV.colis.forEach((m,i)=>{ const c=COLIS[i]; if(!c){ m.visible=false; return; } m.visible=true;
    if(c.p===NET.moi){ const d=new THREE.Vector3(0,0,-1).applyQuaternion(cam.quaternion); m.position.set(J.x+d.x*0.6,J.y+0.75,J.z+d.z*0.6); m.rotation.set(0,J.yaw,0); }
    else if(c.p){ const q=posJoueur(c.p); m.position.set(c.x,(q?H(c.x,c.z):0)+1.1,c.z); m.rotation.set(0,0,0); }
    else { m.position.set(c.x,H(c.x,c.z),c.z); m.rotation.set(0,i*1.3,0); } });
  // la corde : de celui qui tient jusqu'a l'arbre qu'on coupe
  { const tenus=[...new Set([...COOP.cordeL,...(KL.o&&monPV()>0?[NET.moi]:[])])]; let cible=null;
    if(J.travail&&J.travail.arbre.debout) cible=J.travail.arbre; else for(const [,j] of JOUEURS){ if(!j.w) continue; const ar=arbresPres(j.x,j.z,3.8).find(a=>a.debout); if(ar){ cible=ar; break; } }
    const h=tenus.find(q=>q!==NET.moi)||tenus[0], ph=h&&(h===NET.moi?{x:J.x,z:J.z}:JOUEURS.get(h));
    if(cible&&ph){ const a=COV.corde.geometry.attributes.position; a.setXYZ(0,ph.x,H(ph.x,ph.z)+1.3,ph.z); a.setXYZ(1,cible.x,H(cible.x,cible.z)+(cible.haut||14)*0.55,cible.z); a.needsUpdate=true; COV.corde.visible=true; } else COV.corde.visible=false; }
  // jauge et son du moteur : seulement pour celui qui ecoute
  const ecoute=COOP.ecoute===NET.moi&&nuit, niv=ecoute?COOP.niv:0;
  COV.jauge.style.opacity=ecoute?1:0; { const f=document.getElementById('veilleF'); if(f){ f.style.height=Math.min(100,niv*100)+'%'; f.style.background=niv>=VEILLE_SEUIL?'#d9573c':'#7fb8c8'; } }
  { const a=audio(); if(a){ if(!COV.son&&niv>0.02){ const o=a.createOscillator(), o2=a.createOscillator(), f=a.createBiquadFilter(), g=a.createGain(), m=a.createGain(), mg=a.createGain(); o.type='sawtooth'; o.frequency.value=49; o2.type='sine'; o2.frequency.value=6.5; m.gain.value=0.3; o2.connect(m); m.connect(g.gain); f.type='lowpass'; f.frequency.value=210; g.gain.value=0.5; o.connect(f); f.connect(g); mg.gain.value=0; g.connect(mg); mg.connect(a.destination); o.start(); o2.start(); COV.son={o,o2,mg}; }
      if(COV.son){ COV.son.mg.gain.value=niv*0.34; if(niv<=0.001&&!ecoute){ try{ COV.son.o.stop(); COV.son.o2.stop(); }catch(_){} COV.son=null; } } } }
}
// le blesse qu'on traine suit celui qui le tire ; le camarade tombe en baroud devient spectateur
function coMajBlesse(dt){ if(monPV()>0) return; const p=COOP.tire[NET.moi]; if(!p) return; const pp=JOUEURS.get(p)||(p===NET.moi?null:null); if(!pp) return;
  const tx=pp.x+Math.sin(pp.yaw||0)*1.5, tz=pp.z+Math.cos(pp.yaw||0)*1.5, d=Math.hypot(tx-J.x,tz-J.z); if(d>0.25){ const v=Math.min(5,d*3)*dt, nx=J.x+(tx-J.x)/d*v, nz=J.z+(tz-J.z)/d*v; if(!bloqueFixe(nx,nz)){ J.x=nx; J.z=nz; J.y=H(J.x,J.z); } } }
function spectateur(){ for(const [q,j] of JOUEURS) if(j.pret&&(G.pv[q]??100)>0) return {x:j.x,z:j.z,yaw:j.yaw||0}; const b=BOTS[0]; return b?{x:b.x,z:b.z,yaw:b.ry||0}:null; }

// ============ ambiance : herbe, brume, post-traitement ============
const ZONE={x0:JEU.x-JEU.demi-40,x1:JEU.x+JEU.demi+40,z0:JEU.z-JEU.demi-40,z1:JEU.z+JEU.demi+40};
const HERBE=herbe(scene,H,(x,z)=>{ const f=foret(x,z); let dc=1e9; for(const p of CHEMINS) dc=Math.min(dc,distPoly(x,z,p)); return Math.max(0,(1-f*1.6))*(dc<1.6?0.15:1); },ZONE,80000,FOG);
const FLEURS=fleurs(scene,H,(x,z)=>Math.max(0,1-foret(x,z)*2.2)*0.5,ZONE,14000,FOG);
HERBE.visible=false; FLEURS.visible=false;
const FLOCONS=neige(scene);
pieds(scene,H,arbres.map(a=>[a.x,a.z,a.r*3.2]));
const BRUME=brume(scene,H,ZONE);
const POST=postprod(renderer,scene,cam);
// graphismes : 0 = base, 1 = MSAA x4 + netteté (defaut), 2 = + occlusion ambiante. F6 pour changer, ?gfx=N pour forcer.
const GFX={n:1,noms:['base','nets (anti-crénelage x4 + netteté)','nets + occlusion ambiante']};
{ let s=null; try{ s=localStorage.getItem('maquis_gfx'); }catch(e){} const m=location.search.match(/[?&]gfx=(\d)/); const v=m?+m[1]:(s!==null?+s:1); GFX.n=v>=0&&v<=2?v:1; POST.regler(GFX.n); }
function changerGfx(n){ GFX.n=n; POST.regler(n); try{ localStorage.setItem('maquis_gfx',String(n)); }catch(e){} afficher(`Graphismes : <b>${GFX.noms[n]}</b> <span class="d">&middot; F6 pour changer</span>`,2.6); }
// a la premiere personne : le fusil la nuit, la hache quand on abat
scene.add(cam);
const VUE=new THREE.Group(); cam.add(VUE); cam.add(ECLAIR);
const vueFusil=creerPerso('maquis',0,brancherFog).userData.os.fusil.clone(true); vueFusil.visible=true; vueFusil.position.set(0.2,-0.27,-0.3); vueFusil.rotation.set(0.04,Math.PI+0.06,0.05); vueFusil.scale.setScalar(0.75); VUE.add(vueFusil);
const vueHache=creerPerso('maquis',0,brancherFog).userData.os.hache.clone(true); vueHache.position.set(0.3,-0.3,-0.45); vueHache.rotation.set(0.2,0,0.3); VUE.add(vueHache);
// la torche (modelee dans Blender) : un manche, une tete de chiffons goudronnes ; la flamme et la lumiere sont du jeu
const vueTorche=new THREE.Group(); { const m=(TORCHEM.Torche||Object.values(TORCHEM)[0]).clone(true); vueTorche.add(m); }
vueTorche.position.set(0.30,-0.56,-0.62); vueTorche.rotation.set(-0.30,0.0,-0.14); vueTorche.scale.setScalar(0.9); VUE.add(vueTorche);
// la carte : la carte d'etat-major dessinee a partir du vrai relief, dans les mains
const CARTE={fond:null, T:620, cv:document.createElement('canvas'), tex:null, t:0};
CARTE.cv.width=CARTE.cv.height=CARTE.T;
const vueCarte=new THREE.Group(); VUE.add(vueCarte);
// les mains (Blender, mains.py) : deux mains articulees (2 phalanges par doigt, pouce), manche de laine roulee. Poses, prises et gestes plus bas (majMains).
const MAINS=new THREE.Group(); VUE.add(MAINS);
const HM={};
for(const c of ['D','G']){ const r=MAINSM['Main_'+c]; r.position.set(0,0,0); const f={};
  for(const [k,nom] of [['i','Index'],['m','Majeur'],['a','Annulaire'],['p','Auriculaire'],['t','Pouce']]){ f[k]=[r.getObjectByName(nom+'_1_'+c),r.getObjectByName(nom+'_2_'+c)]; for(const j of f[k]) j.userData.r0=j.rotation.x; }
  r.rotation.order='YXZ'; MAINS.add(r);
  HM[c]={r,f,s:c==='D'?1:-1,cur:{i:[0,0],m:[0,0],a:[0,0],p:[0,0],t:[0,0]},pos:new THREE.Vector3(),rot:new THREE.Vector3(),parent:MAINS}; }
const LAMPEV=LAMPEM.Lampe.clone(true); LAMPEV.position.set(0,-0.030,-0.050); LAMPEV.visible=false; HM.G.r.getObjectByName('Paume_G').add(LAMPEV);
LAMPEV.traverse(o=>{ if(o.isMesh&&o.material.name==='Lentille'){ o.material=o.material.clone(); LAMPEV.userData.lentille=o.material; } });
VUE.traverse(o=>{ if(o.isMesh){ o.castShadow=false; o.material=o.material.clone(); o.material.fog=false; if(o.material.emissive){ o.material.emissive.copy(o.material.color).multiplyScalar(0.45); } } });
{ CARTE.tex=new THREE.CanvasTexture(CARTE.cv); CARTE.tex.colorSpace=THREE.SRGBColorSpace; CARTE.tex.anisotropy=8;
  CARTE.mat=new THREE.MeshBasicMaterial({map:CARTE.tex,fog:false,side:THREE.DoubleSide,toneMapped:false});
  const pl=new THREE.Mesh(new THREE.PlaneGeometry(0.33,0.33),CARTE.mat); pl.rotation.x=-0.30; vueCarte.add(pl);
  const dos=new THREE.Mesh(new THREE.PlaneGeometry(0.344,0.344),new THREE.MeshBasicMaterial({color:0x2a2018,fog:false})); dos.position.set(0,0,-0.003); dos.rotation.x=-0.30; vueCarte.add(dos);
  vueCarte.position.set(0,-0.02,-0.5); }
vueTorche.traverse(o=>{ if(o.isMesh&&o.material.emissive) o.material.emissive.copy(o.material.color).multiplyScalar(0.1); });
const FLAMME=flammeTorche(vueTorche,1); FLAMME.g.position.set(0,0.72,0);

// ---------- les mains : poses (angles de flexion des deux phalanges, en radians, negatif = on ferme), prises, gestes ----------
const POSES={
  repos:{i:[-0.50,-0.65],m:[-0.58,-0.72],a:[-0.68,-0.8],p:[-0.78,-0.85],t:[-0.2,-0.3]},
  ouvert:{i:[0.02,-0.05],m:[0.02,-0.05],a:[0.02,-0.05],p:[0.02,-0.05],t:[0.12,0]},
  poing:{i:[-1.3,-1.3],m:[-1.4,-1.35],a:[-1.45,-1.35],p:[-1.5,-1.35],t:[-0.55,-0.55]},
  porte:{i:[-0.85,-0.9],m:[-0.9,-0.9],a:[-0.9,-0.95],p:[-0.9,-0.95],t:[-0.35,-0.3]},
  indice:{i:[0.0,-0.02],m:[-1.35,-1.3],a:[-1.4,-1.3],p:[-1.45,-1.3],t:[-0.6,-0.5]},
  pince:{i:[-0.65,-0.6],m:[-0.6,-0.55],a:[-0.6,-0.6],p:[-0.65,-0.6],t:[-0.45,-0.4]},
  carte:{i:[-0.45,-0.3],m:[-0.5,-0.3],a:[-0.55,-0.3],p:[-0.6,-0.3],t:[-0.25,-0.2]},
  pousse:{i:[0.05,-0.1],m:[0.05,-0.1],a:[0.0,-0.1],p:[0.0,-0.1],t:[0.25,0.0]},
};
// prises : ou la main se pose sur l'objet tenu (repere de l'objet), a regler a l'ecran
const PRISES={
  hache:{parent:()=>vueHache,D:{p:[-0.03,0.10,0.05],r:[0.7,0.45,Math.PI/2],pose:'poing'},G:{p:[-0.03,0.36,0.05],r:[0.8,-0.5,Math.PI/2],pose:'poing'}},
  torche:{parent:()=>vueTorche,D:{p:[-0.03,0.30,0.05],r:[0.7,0.45,Math.PI/2],pose:'poing'},G:null},
  fusil:{parent:()=>vueFusil,D:{p:[-0.02,-0.06,0.20],r:[0.7,0.4,Math.PI/2],pose:'poing'},G:{p:[-0.02,-0.06,0.78],r:[0.6,-0.5,Math.PI/2],pose:'porte'}},
};
const MX={lagX:0,lagY:0,yaw:0,pitch:0,reach:0,eprev:false,sway:0};
const _mq=new THREE.Euler();
function majMains(dt,t,c){
  const {mort,ch,libre}=c;
  let mode='libre'; const pr=vueHache.visible?'hache':vueFusil.visible?'fusil':vueTorche.visible?'torche':null;
  if(!R.mains){ for(const k of ['D','G']) HM[k].r.visible=false; LAMPEV.visible=false; MAINS.visible=false; return; }
  for(const k of ['D','G']) HM[k].r.visible=true;
  if(mort){ MAINS.visible=false; return; } MAINS.visible=true;
  // inertie : les mains retardent sur le regard
  { let dy=J.yaw-MX.yaw; dy=Math.atan2(Math.sin(dy),Math.cos(dy)); const dp=J.pitch-MX.pitch; MX.yaw=J.yaw; MX.pitch=J.pitch;
    MX.lagX=Math.max(-0.09,Math.min(0.09,MX.lagX+dy*0.45)); MX.lagY=Math.max(-0.07,Math.min(0.07,MX.lagY-dp*0.45));
    const k=Math.exp(-dt*7); MX.lagX*=k; MX.lagY*=k; }
  // geste d'agir : la main droite avance, les doigts se joignent
  { const e=!!K['KeyE']; if(e&&!MX.eprev) MX.reach=0.45; MX.eprev=e; MX.reach=Math.max(0,MX.reach-dt); }
  const reachK=MX.reach>0?Math.sin(Math.PI*(1-MX.reach/0.45)):0;
  const sprint=!!J.sprintVis, marche=Math.min(1,(J.vit||0)/4.1), bA=J.bobA||0, ph=J.bobPh||0;
  const respi=Math.sin(t*1.5)*0.004, vise=J.vise?1:0;
  const lampeMain=COOP.lampeP===NET.moi && !pr && !vueCarte.visible && !ch;
  LAMPEV.visible=lampeMain; if(LAMPEV.userData.lentille){ const m=LAMPEV.userData.lentille; m.emissive.set(0xf2e2a8); m.emissiveIntensity=J.lampe?1.4:0.05; }
  for(const cc of ['D','G']){
    const h=HM[cc], s=h.s, d=cc==='D';
    let parent=MAINS, p=[0,0,0], r=[0,0,0], pose='repos', vis=true;
    const grip=pr&&PRISES[pr][cc];
    if(pr && grip){ parent=PRISES[pr].parent(); p=grip.p.slice(); r=grip.r.slice(); pose=grip.pose;
      if(pr==='hache' && J.travail){ const a=(J.travail.s*1.6)%1; pose='poing'; p[2]+=Math.sin(a*Math.PI)*0.01; } }
    else if(pr && !grip){ vis=false; }                                   // la torche : une seule main
    else if(vueCarte.visible){ parent=vueCarte; p=[s*0.17,-0.13,0.10]; r=[0.5,s*-0.15,s*-0.9]; pose='carte'; }
    else if(ch){ const k=ch.k;
      // on porte : les deux mains devant, ecartees, sous l'objet
      pose=k==='r'||k==='g'?'porte':'ouvert';
      p=[s*(k==='g'?0.30:0.28),-0.40+Math.sin(ph*2)*0.012*bA,-0.40]; r=[-0.05,s*-0.25,s*-0.55];
      if(k==='c'){ p=[s*0.33,-0.34,-0.34]; r=[0.1,s*-0.35,s*-0.9]; pose='porte'; }
      if(k==='k'){ p=[s*0.26,-0.42,-0.36]; r=[0.25,s*-0.3,s*-0.5]; pose='ouvert'; } }
    else {
      // mains libres : posees bas, devant, un peu de souffle ; elles pompent en courant
      p=[s*0.25,-0.19+respi*(d?1:-1),-0.44]; r=[0.5,s*0.3,s*-0.75];
      if(sprint){ const sw=Math.sin(ph)*(d?1:-1); p[2]+=sw*0.07; p[1]+=0.04+Math.abs(sw)*0.02; r[0]+=sw*0.2; pose='poing'; }
      else { p[2]+=Math.cos(ph)*0.012*bA*(d?1:-1); p[1]+=Math.sin(ph*2+(d?0:1.3))*0.008*bA; }
      if(J.accroupi){ p[1]-=0.03; }
      if(!d && lampeMain && !sprint){ p=[s*0.22,J.lampe?-0.16:-0.25,-0.46]; r=[J.lampe?0.10:0.4,s*0.10,s*-0.3]; pose='poing'; }
      if(J.releve){ p=[s*0.14,-0.34,-0.50]; r=[0.9,s*0.1,s*-0.2]; pose='pousse'; }
      else if(J.tient!=null){ p=[s*0.12,-0.22,-0.46]; r=[0.5,s*0.05,s*-0.3]; pose='pousse'; }
      else if(J.travail && J.objet!=='hache'){ const a=(J.travail.s*1.6+(d?0:0.5))%1; const sw=Math.sin(a*Math.PI); p=[s*0.14,-0.16+0.05*sw,-0.52+0.04*sw]; r=[0.4-sw*0.5,s*0.1,s*-0.3]; pose='poing'; }
      else if(J.construire){ p=[s*0.17,-0.26,-0.42]; r=[0.3,s*0.1,s*-0.4]; pose='ouvert'; }
      else if(d && reachK>0){ p[2]-=0.16*reachK; p[1]+=0.10*reachK; r[0]+=0.25*reachK; pose='indice'; }
      else if(!d && reachK>0){ p[1]+=0.02*reachK; }
      if(libre&&J.vise&&!pr){ }
    }
    // retard sur le regard, chute a l'atterrissage, saut
    if(parent===MAINS){ p[0]+=MX.lagX*(d?1:1.1); p[1]+=MX.lagY-(J.kick||0)*0.5+(J.air?0.03:0); }
    else { p[1]+=0; }
    h.r.visible=vis;
    if(h.parent!==parent){ parent.add(h.r); h.parent=parent; const sc=parent.scale.x||1; h.r.scale.setScalar(1/sc);
      h.pos.set(...p); h.rot.set(...r); }
    const kk=Math.min(1,dt*(parent===MAINS?13:20));
    h.pos.x+=(p[0]-h.pos.x)*kk; h.pos.y+=(p[1]-h.pos.y)*kk; h.pos.z+=(p[2]-h.pos.z)*kk;
    h.rot.x+=(r[0]-h.rot.x)*kk; h.rot.y+=(r[1]-h.rot.y)*kk; h.rot.z+=(r[2]-h.rot.z)*kk;
    h.r.position.copy(h.pos); h.r.rotation.set(h.rot.x,h.rot.y,h.rot.z);
    const po=POSES[pose]||POSES.repos, kf=Math.min(1,dt*16);
    for(const f of ['i','m','a','p','t']){ for(let j=0;j<2;j++){ h.cur[f][j]+=(po[f][j]-h.cur[f][j])*kf; h.f[f][j].rotation.x=h.f[f][j].userData.r0+h.cur[f][j]; } }
  }
}
let _fov=72;
function majVue(dt,t){
  const ch=maCharge(), mort=monPV()<=0, libre=!mort && !ch && !J.construire;
  vueHache.visible=libre && (!!J.travail || J.objet==='hache' || (G.phase==='jour' && (J.objet==='mains') && !!arbreVise()));
  vueFusil.visible=libre && !vueHache.visible && J.objet==='fusil';
  vueTorche.visible=libre && !vueHache.visible && J.objet==='torche';
  vueCarte.visible=libre && !vueHache.visible && J.objet==='carte';
  majMains(dt,t,{mort,ch,libre});
  { // la flamme : elle vit toute seule, la lumiere vacille ; au grand jour elle eclaire a peine
    const on=vueTorche.visible, jour=ambianceCourante==='jour'; FLAMME.maj(dt,t,on,false);
    FLAMME.lum.intensity=on?(jour?5:(22+Math.sin(t*11)*3.5+Math.sin(t*23.7)*2+Math.sin(t*5.3)*2)):0; vueTorche.rotation.z=-0.16+Math.sin(t*1.7)*0.015; }
  if(vueCarte.visible){ CARTE.t-=dt; if(CARTE.t<=0){ CARTE.t=0.2; dessinerCarte(); CARTE.tex.needsUpdate=true; }
    const nuit=ambianceCourante!=='jour'; CARTE.mat.color.setScalar(nuit?0.62:0.92); const lv=Math.sin(t*1.3)*0.004; vueCarte.position.set(0,-0.02+lv,-0.5); }
  { const cible=J.vise?50:(72+(J.sprintVis?5:0)); _fov+=(cible-_fov)*Math.min(1,dt*14); if(Math.abs(cam.fov-_fov)>0.05){ cam.fov=_fov; cam.updateProjectionMatrix(); } }
  VUE.position.set(Math.sin(J.bobPh||0)*0.010*(J.bobA||0), -Math.sin((J.bobPh||0)*2)*0.014*(J.bobA||0), 0);       // ce qu'on tient bouge un peu plus que la tete
  if(J.travail){ const a=(J.travail.s*1.6)%1; vueHache.rotation.x=0.2-(a<0.55?a/0.55:1-(a-0.55)/0.45)*1.4; } else vueHache.rotation.x=0.2;
  if(J.recharge>0){ J.recharge-=dt; if(J.recharge<=0){ const n=Math.min(CHARGEUR-J.balles,J.reserve); J.balles+=n; if(!INFINI.munitions) J.reserve-=n; } }
  J.recul=Math.max(0,J.recul-dt*7);
  vueFusil.position.set(0.2,-0.27-(J.recharge>0?0.12:0),-0.3+J.recul*0.06); vueFusil.rotation.x=0.04+J.recul*0.12+(J.recharge>0?0.5:0);
  majImpacts(dt);
  { let e=document.getElementById('endu'); if(!e){ e=document.createElement('div'); e.id='endu'; e.style.cssText='position:fixed;left:50%;bottom:112px;width:150px;height:3px;margin-left:-75px;background:rgba(255,255,255,.12);border-radius:2px;opacity:0;transition:opacity .4s;z-index:5;pointer-events:none'; e.innerHTML='<i style="display:block;height:100%;width:100%;border-radius:2px;background:#e8b25c"></i>'; document.body.appendChild(e); }
    const v=J.endu===undefined?1:J.endu; e.style.opacity=(v<0.985||J.essouffle)?0.9:0; const i=e.firstChild; i.style.width=(v*100).toFixed(0)+'%'; i.style.background=J.essouffle?'#c86a52':'#e8b25c'; }
}

// ============ HUD, bilan ============
function ecrire(el,html){ if(el._h!==html){ el._h=html; el.innerHTML=html; } }
const tl=document.getElementById('tl'), tr=document.getElementById('tr'), obj=document.getElementById('obj'), act=document.getElementById('act'), bar=document.querySelector('#bar i');
const MOIS=['novembre','décembre','janvier'];
// ============ la journee : de 7 h a 17 h 30, un programme, une lumiere qui suit le soleil ============
const H0=7, H1=17.5;
function heureJeu(){ return H0+(H1-H0)*Math.min(1,Math.max(0,G.tJourVis/R.dureeJour)); }
function hhmm(h){ const m=Math.round(h*60); return `${Math.floor(m/60)} h ${String(m%60).padStart(2,'0')}`; }
const hh=h=>`${Math.floor(h)} h${h%1?' '+String(Math.round((h%1)*60)).padStart(2,'0'):''}`;
// Le programme : (id, fenetre, ce qu'il faut faire, ce que ca change)
function programme(){
  const h=heureJeu(), j=G.jr, f=(id,a,b,txt,val,cible)=>{ const fait=cible?val>=cible:!!val; return {id,a,b,txt,val,cible,etat:fait?'fait':(h>b?'manque':(h<a?'avenir':'ouvert'))}; };
  return [
    f('appel',7,9.5,"L'appel au foyer",j.appel),
    f('bois',7.5,12,'Corvée de bois : rondins au tas',j.bois,R.bois),
    f('soupe',11.5,14,'La soupe de midi, au foyer',j.soupe),
    f('abris',7,16,'Deux abris sous les arbres',abris(),2),
    f('piege',11,15,'Piéger la route, à trois : le levier, le fil, la charge',j.piege),
    f('convoi',15,17.5,'Le convoi : à la boîte, le contact et le plongeur',j.convoi),
    f('fin',16,17.5,'Rentrer au foyer avant la nuit',0),
  ];
}
function tacheCourante(){ const l=programme(), h=heureJeu(); return l.find(t=>t.etat==='ouvert' && t.id!=='fin') || l.find(t=>t.id==='fin' && h>=16) || null; }
// le soleil : bas en novembre, il se leve a l'est-sud-est, passe au sud, se couche a l'ouest-sud-ouest
AMB.aube={ astre:0xffb48a, astreI:2.3, hemiC:0xaaa8c6, hemiS:0x6e7080, hemiI:1.0, cielBas:0xf0b89a, cielHaut:0x6f86b0, etoiles:0,
           ramp:[0x7d8896,0x9ca3b4,0xc4b9bc,0xe6c4ae], fill:0x3a3a4c, soleilFog:0xffc090, dens:0.0032, expo:1.05 };
AMB.soir={ astre:0xff9460, astreI:2.7, hemiC:0x8e98c0, hemiS:0x6b6a78, hemiI:1.0, cielBas:0xe99a68, cielHaut:0x42527e, etoiles:0.1,
           ramp:[0x5f6c88,0x7c82a0,0xa8939a,0xd49c78], fill:0x40384c, soleilFog:0xff9860, dens:0.0030, expo:1.15 };
const _c1=new THREE.Color(), _c2=new THREE.Color();
function melanger(a,b,f){ const o={}; for(const k in a){ const va=a[k], vb=b[k]; o[k]=Array.isArray(va)?va.map((x,i)=>_c1.set(x).lerp(_c2.set(vb[i]),f).getHex()):(k==='astre'||k==='hemiC'||k==='hemiS'||k==='cielBas'||k==='cielHaut'||k==='soleilFog'||k==='fill')?_c1.set(va).lerp(_c2.set(vb),f).getHex():va+(vb-va)*f; } return o; }
function soleilJour(k){                                     // k : 0 au lever, 1 au coucher
  const phi=Math.PI*(0.04+0.92*k), elev=(3+23*Math.pow(Math.sin(Math.PI*k),0.75))*Math.PI/180;
  return new THREE.Vector3(Math.cos(phi)*Math.cos(elev), Math.sin(elev), -Math.sin(phi)*Math.cos(elev)).normalize();
}
let _kCiel=-1;
function lumiereJournee(k){
  if(Math.abs(k-_kCiel)<0.004) return; _kCiel=k;
  const a=k<0.2?melanger(AMB.aube,AMB.jour,k/0.2):k>0.72?melanger(AMB.jour,AMB.soir,(k-0.72)/0.28):AMB.jour;
  astre.color.set(a.astre); astre.intensity=a.astreI; hemi.color.set(a.hemiC); hemi.groundColor.set(a.hemiS); hemi.intensity=a.hemiI;
  CIEL.a.value.set(a.cielBas); CIEL.b.value.set(a.cielHaut); CIEL.et.value=a.etoiles;
  for(let i=0;i<4;i++) FOG['uRamp'+i].value.set(a.ramp[i]);
  FOG.uFill.value.set(a.fill); FOG.uSunFog.value.set(a.soleilFog); FOG.uFogDensite.value=a.dens; renderer.toneMappingExposure=a.expo; ombreAJour=true;
}
function dateJeu(){ let j=13+G.nuit-1, m=0; while(j>(m===0?30:31)){ j-=(m===0?30:31); m++; } return `${j} ${MOIS[m]} ${m>=2?1944:1943}`; }
function heure(){ if(G.phase==='jour') return hhmm(heureJeu()); if(G.phase==='aube') return hhmm(H0); return G.phase==='radio'?'21 h 15':'nuit'; }
// ============ carte d'etat-major (M) et boussole ============
// La carte est dessinee une fois a partir du vrai relief : courbes tous les 5 m, foret en vert, chemin en pointilles.
function fondCarte(){
  const T=CARTE.T, c=document.createElement('canvas'); c.width=c.height=T; const g=c.getContext('2d'); const im=g.createImageData(T,T);
  const x0=JEU.x-JEU.demi, z0=JEU.z-JEU.demi, k=2*JEU.demi/T;
  for(let j=0;j<T;j++) for(let i=0;i<T;i++){
    const x=x0+i*k, z=z0+2*JEU.demi-j*k, h=H(x,z)+TER.alt_min;
    const gx=(H(x+2,z)-H(x-2,z))/4, gz=(H(x,z+2)-H(x,z-2))/4, grad=Math.hypot(gx,gz);
    const ombre=Math.max(0.55,Math.min(1.08,0.92-(gx*0.7-gz*0.7)*0.9));
    const f=(foret(x,z)+foret(x+3,z+3)+foret(x-3,z+3)+foret(x+3,z-3)+foret(x-3,z-3))/5, fv=Math.max(0,Math.min(1,(f-0.25)/0.3));
    let r=238-40*fv, gg=228-16*fv, b=200-30*fv;
    // courbes de niveau : un trait d'epaisseur constante a l'ecran, quelle que soit la pente
    const larg=grad*k*0.9+0.02;
    const d5=Math.abs(((h+2.5)%5)-2.5), d25=Math.abs(((h+12.5)%25)-12.5);
    let trait=1; if(d25<larg*1.6) trait=0.42; else if(d5<larg) trait=0.7;
    const o=(j*T+i)*4; im.data[o]=r*ombre*trait+(1-trait)*55; im.data[o+1]=gg*ombre*trait+(1-trait)*30; im.data[o+2]=b*ombre*trait; im.data[o+3]=255;
  }
  g.putImageData(im,0,0);
  const px=(x,z)=>[(x-x0)/k,(z0+2*JEU.demi-z)/k];
  g.setLineDash([6,4]); g.strokeStyle='#7a3b22'; g.lineWidth=2.2;
  for(const ch of CHEMINS){ g.beginPath(); ch.forEach((p,n)=>{ const [a,b2]=px(p[0],p[1]); n?g.lineTo(a,b2):g.moveTo(a,b2); }); g.stroke(); }
  g.setLineDash([2,3]); g.lineWidth=1.2; for(const ch of SENTIERS){ g.beginPath(); ch.forEach((p,n)=>{ const [a,b2]=px(p[0],p[1]); n?g.lineTo(a,b2):g.moveTo(a,b2); }); g.stroke(); }
  g.setLineDash([]); g.fillStyle='#3a2f24'; g.font='italic 21px Georgia,serif';
  const [ax,az]=px(DZ.x,DZ.z); g.fillText('Prairie de Darbounouse',ax-70,az-46);
  const [cx,cz]=px(CAMP.x,CAMP.z); g.fillText('Camp',cx+12,cz+4);
  g.font='13px Georgia,serif'; g.fillText('Équidistance 5 m · d\'après le LiDAR HD de l\'IGN',12,T-12);
  g.strokeStyle='#3a2f24'; g.lineWidth=1; g.strokeRect(4,4,T-8,T-8);
  // nord
  g.beginPath(); g.moveTo(T-34,46); g.lineTo(T-26,24); g.lineTo(T-18,46); g.closePath(); g.fill(); g.font='bold 13px Georgia,serif'; g.fillText('N',T-31,20);
  return c;
}
setTimeout(()=>{ if(!CARTE.fond) CARTE.fond=fondCarte(); },4000);   // calculee pendant l'intro, pas au moment ou on sort la carte
function basculerCarte(){ choisirObjet(J.objet==='carte'?'mains':'carte'); }
function dessinerCarte(){
  if(!CARTE.fond) CARTE.fond=fondCarte();
  const g=CARTE.cv.getContext('2d'); const T=CARTE.T; g.drawImage(CARTE.fond,0,0);
  const x0=JEU.x-JEU.demi, z0=JEU.z-JEU.demi, k=2*JEU.demi/T; const px=(x,z)=>[(x-x0)/k,(z0+2*JEU.demi-z)/k];
  for(const f of FEUX){ const [a,b]=px(f.x,f.z); g.fillStyle=f.blanc?'#fff':'#c0281c'; g.strokeStyle='#222'; g.beginPath(); g.arc(a,b,3.5,0,7); g.fill(); g.stroke(); }
  g.fillStyle='#5a4632'; { const [a,b]=px(CAISSE.x,CAISSE.z); g.fillRect(a-3,b-3,6,6); }
  for(const p of PIEGES){ const [a,b]=px(p.x,p.z); g.strokeStyle=p.type==='charge'?'#a0201a':'#555'; g.lineWidth=2; g.beginPath(); g.moveTo(a-5,b-5); g.lineTo(a+5,b+5); g.moveTo(a+5,b-5); g.lineTo(a-5,b+5); g.stroke(); }
  for(const ab of ABATIS){ const [a,b]=px(ab.x,ab.z); g.fillStyle='#3d2a18'; g.fillRect(a-7,b-2,14,4); }
  for(const bt of BATI){ if(PIECES[bt.type].nom!=='Toile') continue; const [a,b]=px(bt.x,bt.z); g.fillStyle='#8a7d5a'; g.beginPath(); g.moveTo(a,b-5); g.lineTo(a+5,b+4); g.lineTo(a-5,b+4); g.fill(); }
  const fleche=(x,z,yaw,coul)=>{ const [a,b]=px(x,z); g.save(); g.translate(a,b); g.rotate(yaw+Math.PI); g.fillStyle=coul; g.strokeStyle='#111'; g.beginPath(); g.moveTo(0,-9); g.lineTo(6,7); g.lineTo(0,3); g.lineTo(-6,7); g.closePath(); g.fill(); g.stroke(); g.restore(); };
  for(const b of BOTS) fleche(b.x,b.z,b.ry+Math.PI,'#6b6a4a');
  for(const [p,j] of JOUEURS) if(j.pret) fleche(j.x,j.z,j.yaw,'#3a5a8a');
  fleche(J.x,J.z,J.yaw,'#c8902a');
}
function majBoussole(){
  const e=document.getElementById('boussole'); if(!e) return;
  const cap=(((J.yaw+Math.PI)*180/Math.PI)%360+360)%360;     // 0 = nord (+z), sens horaire vers l'est (+x)
  const reperes=[['N',0],['NE',45],['E',90],['SE',135],['S',180],['SO',225],['O',270],['NO',315]];
  const cible=(x,z)=>((Math.atan2(x-J.x,z-J.z)*180/Math.PI)+360)%360;
  const pts=[...reperes.map(([t,a])=>[t,a,'c']),['camp',cible(CAMP.x,CAMP.z),'m'],['pré',cible(DZ.x,DZ.z),'m']];
  let h=''; for(const [t,a,c] of pts){ let d=((a-cap+540)%360)-180; if(Math.abs(d)>60) continue; h+=`<span class="${c}" style="left:${(50+d/60*50).toFixed(1)}%">${t}</span>`; }
  ecrire(e,h);
}
// ---- bandeau d'objectifs : ou on en est, quoi faire, et de quel cote ----
const OE=[...document.querySelectorAll('#oEtapes div')], oBan=document.getElementById('objectif'), oTitre=document.getElementById('oTitre'), oTexte=document.getElementById('oTexte'), oM=document.getElementById('oM'), oFl=document.getElementById('oFl'), oDistEl=document.getElementById('oDist');
function cibleObjectif(){
  const p=G.phase, ch=maCharge(), plus=(liste)=>{ let b=null,bd=1e9; for(const q of liste){ const d=Math.hypot(q.x-J.x,q.z-J.z); if(d<bd){ bd=d; b=q; } } return b; };
  if(p==='radio') return RADIO;
  if(p==='balisage') return plus(FEUX.filter(f=>!G.feux[f.i]));
  if(p==='attente') return FEUX.find(f=>f.blanc)||null;
  if(p==='ramassage') return (ch&&(ch.k==='c'||ch.k==='k'))?CAMP:plus(CONT.filter(c=>c.e==='sol'));
  if(p==='retour') return CAMP;
  if(p==='jour'){ { const oo=opObjectif(); if(oo) return oo.cible; } const tc=tacheCourante(); if(!tc) return null;
    if(tc.id==='piege'){ opInit(); return OP.postes[2]; } if(tc.id==='convoi'){ opInit(); return OP.boite; }
    if(tc.id==='appel'||tc.id==='soupe'||tc.id==='fin') return FOYER;
    if(tc.id==='bois'){ if(ch&&ch.k==='r') return TAS; return plus(RONDINS.filter(r=>!r.p))||TAS; } }
  return null;
}
function majObjectif(o){
  const p=G.phase, idx={radio:0,balisage:1,attente:2,ramassage:3,retour:3,aube:4}[p];
  const titre=p==='jour'?`Journée ${G.nuit} · ${hhmm(heureJeu())}`:`Nuit ${G.nuit} · ${p==='garde'?'garde':'objectif'}`;
  let txt=o; if(p==='jour') txt=txt.replace(/ <span class="d">&middot; Tab : le programme<\/span>/,'');
  if(p==='aube') txt="Le jour se lève. <span class=\"d\">Ce qui est tombé du ciel doit devenir un toit.</span>";
  const sans=idx===undefined;
  const nOn=!!txt && p!=='bilan'; if(oBan.style.opacity!==(nOn?'1':'0')) oBan.style.opacity=nOn?'1':'0';
  if(oBan.classList.contains('sans')!==sans) oBan.classList.toggle('sans',sans);
  ecrire(oTitre,titre); ecrire(oTexte,txt||'');
  if(!sans) OE.forEach((e,i)=>{ const c=i<idx?'fait':(i===idx?'on':''); if(e.className!==c) e.className=c; });
  const c=cibleObjectif();
  if(c && nOn){ const dx=c.x-J.x, dz=c.z-J.z, d=Math.hypot(dx,dz); const cap=(J.yaw+Math.PI)*180/Math.PI, rel=((Math.atan2(dx,dz)*180/Math.PI-cap+540)%360+360)%360-180;
    oDistEl.style.display='flex'; oFl.style.transform=`rotate(${rel.toFixed(0)}deg)`; ecrire(oM,d<6?'ici':Math.round(d)+' m'); }
  else oDistEl.style.display='none';
}
function majHud(dt){
  majBoussole(); dessinerCarte();
  const e=document.getElementById('msg'); if(msgT>0){ msgT-=dt; if(msgT<=0) e.style.opacity=0; }
  const al=Math.round(G.alerte), pl=places(), nj=joueursActifs().length;
  const jg=(lab,val,pct,col)=>`<div><div class="jl"><span class="d">${lab}</span><span>${val}</span></div><div class="jg"><i style="width:${Math.round(Math.max(0,Math.min(1,pct))*100)}%;background:${col}"></i></div></div>`;
  ecrire(tl,`<div class="hh"><span class="hr">${heure()}</span><span class="d">${dateJeu()}</span></div>`+(G.malades?`<div>Malades <span class="k">${G.malades}</span> <span class="d">(le froid)</span></div>`:'')+
    jg('Bouches',`<span class="${G.bouches>pl?'k':''}">${G.bouches}</span> <span class="d">/ ${pl} à l'abri</span>`,pl/Math.max(1,G.bouches),'#e8b25c')+
    jg('Vivres',`<span class="${G.vivres<2?'k':''}">${G.vivres.toFixed(1)} jours</span>`,G.vivres/6,'#e9eef3')+
    (R.patrouilles?jg('Alerte',`<span class="${al>55?'k':''}">${al} %</span>`,al/100,'#d9695a'):'')+
    `<div class="d" style="font-size:12px;padding-top:7px;border-top:1px solid rgba(255,255,255,.1)">${NET.mode==='reseau'?`${nj} joueur${nj>1?'s':''}${estHote()?' &middot; tu héberges':''}`:'seul'}${BOTS.length?` &middot; ${BOTS.length} camarade${BOTS.length>1?'s':''}`:''}</div>`);
  const ch=maCharge();
  ecrire(tr,J.construire?`<div class="k">${PIECES[J.piece].nom}${PIECES[J.piece].lourd?' <span class="d">&middot; à deux</span>':''}</div><div class="d">R tourner &middot; clic poser &middot; B sortir</div>`:
    `${J.objet==='fusil'?`<div><span class="${J.balles?'':'k'}">${J.recharge>0?'recharge…':J.balles+' / '+CHARGEUR}</span> <span class="d">&middot; &infin; en réserve &middot; R</span></div>`:''}`+
    `<div class="d">${ch?(ch.k==='k'?'un colis':ch.k==='g'?'grume (à deux)':ch.k==='r'?(nbR(NET.moi)>1?nbR(NET.moi)+' rondins sur l\'épaule':'un rondin sur l\'épaule'):(CONT[ch.i]&&CONT[ch.i].p2?'conteneur porté à deux':'conteneur sur le dos')):(J.accroupi?'accroupi':'')}</div><div class="d">${J.lampe?'lampe allumée':''}</div>`);
  let o='', okey=G.phase;
  if(G.phase==='radio') o='Écouter la radio de 21 h 15, devant la cabane';
  else if(G.phase==='balisage') o=`Allumer le balisage : trois lampes rouges et la blanche &middot; <span class="k">${G.feux.reduce((s,v)=>s+v,0)}/4</span>`;
  else if(G.phase==='garde') o=`Nuit de garde : tenir jusqu'à l'aube &middot; <span class="k">${Math.max(0,Math.ceil(G.tGarde))}s</span>`;
  else if(G.phase==='attente') o=`Tenir le terrain jusqu'au passage &middot; <span class="k">${Math.max(0,Math.ceil(G.tAvion))}s</span>`;
  else if(G.phase==='ramassage') o=`Rentrer les conteneurs au camp &middot; <span class="k">${G.livres}/${objectifLivraison()}</span>`;
  else if(G.phase==='retour') o=`Tout le monde au camp &middot; <span class="k">${Math.max(0,Math.ceil(CO_RETOUR-G.tPhase))}s</span>`;
  else if(G.phase==='jour'){ const tc=tacheCourante(); okey+=':'+(tc?tc.id:'rien'); o=tc?`${tc.txt}${tc.cible?` &middot; <span class="k">${Math.min(tc.val,tc.cible)}/${tc.cible}</span>`:''} <span class="d">&middot; Tab : le programme</span>`:`Rien de pressant. <span class="d">Bâtis, pose des pièges. Tab : le programme</span>`; { const oo=opObjectif(); if(oo){ okey+=':op'+OP.etat+(OP.cvOn?1:0); o=oo.txt; } } }
  ecrire(obj,''); obj.style.opacity=0; majObjectif(o);
  // le narrateur redit l'objectif quand il change (une fois la voix libre), pas a chaque seconde du decompte
  if(okey!==V.okey && lock && G.phase!=='bilan' && G.phase!=='aube' && !CINE.intro){ V.okey=okey; VOIX.attente='Objectif. '+o; }
  if(VOIX.attente && VOIX.n===0 && VOIX.on && lock && !CINE.intro){ const t=VOIX.attente; VOIX.attente=null; if(G.phase!=='bilan') parler(t); }
  bar.style.width=Math.max(0,monPV())+'%';
  let a2='';
  if(monPV()<=0) a2=(()=>{ const p=relPct(NET.moi); return p>0?`<span class="k">On te relève</span> <span class="d">${Math.round(p)}%</span>`:'<span class="d">Blessé. Un camarade peut te relever.</span>'; })();
  else if(J.construire) a2=FANT.ok?`<span class="k">clic</span> poser ${PIECES[J.piece].nom.toLowerCase()}`:`<span class="d">${FANT.raison}</span>`;
  else if(J.travail) a2=`Abattre &middot; <span class="k">${Math.round(J.travail.t/R.dureeAbattage*100)}%</span>`;
  else if(!ch){
    if(G.phase==='radio' && pres(RADIO,3)) a2='<span class="k">E</span> allumer le poste';
    if(G.phase==='jour' && pres(FOYER,3)){ const h=heureJeu();
      a2=(!G.jr.appel && heureJeu()<9.5)?'<span class="k">E</span> faire l\'appel':(!G.jr.soupe && h>=11.5 && h<14)?'<span class="k">E</span> servir la soupe':h>=16?'<span class="k">E</span> finir la journée':'<span class="d">Trop tôt pour finir la journée (16 h)</span>'; }
    if(pres(CAISSE,2.6)) a2='<span class="k">E</span> prendre des cartouches <span class="d">(illimitées)</span>';
    for(const f of FEUX) if(G.phase==='balisage' && !G.feux[f.i] && pres(f,3.2)) a2=`<span class="k">E</span> allumer la lampe ${f.blanc?'blanche (le vent)':'rouge'}`;
    for(const c of CONT){ if(c.e==='sol'&&pres(c,3.2)) a2='<span class="k">E</span> charger le conteneur'; else if(c.e==='porte'&&!c.p2&&c.p!==NET.moi&&pres(c,3.6)) a2='<span class="k">E</span> aider à porter <span class="d">(à deux)</span>'; }
    { const nr=nbR(NET.moi); for(const r of RONDINS) if(!r.p&&pres(r,2.4)&&nr<MAX_RONDINS&&!(nr&&pres(TAS,4))) a2=nr?`<span class="k">E</span> en prendre un autre <span class="d">(${nr}/${MAX_RONDINS})</span>`:'<span class="k">E</span> prendre le rondin'; }
    for(const p of PIEGES) if(pres(p,2)) a2=`<span class="k">E</span> désarmer ${p.type==='charge'?'la charge':'le fil'}`;
    for(const [q,jq] of JOUEURS) if((G.pv[q]??100)<=0 && Math.hypot(jq.x-J.x,jq.z-J.z)<2.4){ const p=relPct(q); a2=`<span class="k">E</span> maintenir : relever ${jq.nom||'le camarade'}${p>0?` <span class="d">${Math.round(p)}%</span>`:''}`; }
    for(const r of RONDINS) if(r.g && r.p && !r.p2 && r.p!==NET.moi && pres(r,3.6)) a2='<span class="k">E</span> prendre l\'autre bout de la grume <span class="d">(à deux)</span>';
    { const cp=coopPrompt(); if(cp) a2=cp; }
    { const op=opPrompt(); if(op) a2=op; }
    if(!a2 && arbreVise()) a2=J.objet==='hache'?'<span class="k">clic</span> abattre <span class="d">(ça s\'entend)</span>':'<span class="k">E</span> abattre <span class="d">(à mains nues c\'est long : prends la hache, touche 3)</span>';
  } else if(ch.k==='g'){ const g=RONDINS.find(r=>r.id===ch.i); a2=(g&&g.p2)?(pres(TAS,5)?'<span class="k">E</span> poser au tas <span class="d">(+4 rondins)</span>':'<span class="k">E</span> poser'):'<span class="d">Trop lourde seul. Il faut un second porteur.</span> <span class="k">E</span> poser'; }
  else if(ch.k==='r'){ const nr=nbR(NET.moi), autre=nr<MAX_RONDINS && !pres(TAS,4) && RONDINS.some(r=>!r.p&&pres(r,2.4));
    a2=pres(TAS,4)?`<span class="k">E</span> jeter au tas <span class="d">(${nr})</span>`:autre?`<span class="k">E</span> en prendre un autre <span class="d">(${nr}/${MAX_RONDINS})</span>`:'<span class="k">E</span> poser'; }
  else a2=pres(CAMP,CAMP.r*0.75)?'<span class="k">E</span> déposer au camp':'<span class="k">E</span> poser';
  ecrire(act,a2); act.style.opacity=a2?1:0;
}
// ---- barre d'objets (1 a 6) : les mains, le fusil, la hache, la torche, la carte, puis la construction ; en construction elle montre les pieces ----
const SVG=d=>`<svg viewBox="0 0 32 32" width="30" height="30" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
const ICONES={
  main:SVG('<path d="M11 27c-3-3-5-6-6-9 0-1.2 1.2-2 2.2-1.2L10 19V8a1.7 1.7 0 013.4 0v7V6a1.7 1.7 0 013.4 0v9V7a1.7 1.7 0 013.4 0v9V10a1.7 1.7 0 013.4 0v10c0 4-2 7-6 7z"/>'),
  fusil:SVG('<path d="M2 17h20M22 14h5l3 3-3 7h-4l-1-5M9 17l-1 7h4l1-7"/>'),
  hache:SVG('<path d="M9 28L21 9"/><path d="M17 8c4-3 9-1 10 3-3 1-6 0-8 2l-3-2z"/>'),
  torche:SVG('<path d="M10 29l7-14"/><path d="M19 15c-5-1-7-6-3-11 1 4 4 4 5 3 2 2 3 6-2 8z"/>'),
  carte:SVG('<path d="M3 8l8-3 10 3 8-3v19l-8 3-10-3-8 3z"/><path d="M11 5v19M21 8v19"/>'),
  plan:SVG('<path d="M5 27l12-12"/><path d="M14 8l6-4 8 8-4 6-6-2z"/>'),
  'Poteau':SVG('<path d="M16 3v24M11 27h10"/>'),
  'Poutre':SVG('<path d="M3 14h26v5H3z"/>'),
  'Toile':SVG('<path d="M3 25L16 6l13 19z"/><path d="M16 6v19"/>'),
  'Mur de rondins':SVG('<path d="M4 7h24v5H4zM4 13h24v5H4zM4 19h24v5H4z"/>'),
  'Barrage':SVG('<path d="M4 7l24 18M28 7L4 25"/>'),
  'Banc':SVG('<path d="M4 13h24v5H4zM8 18v9M24 18v9"/>'),
};
const barre=document.getElementById('barre'), carnet=document.getElementById('carnet'), carnetIn=document.getElementById('carnetIn');
const NOM_PIECE={ 'Poteau':'Poteau','Poutre':'Poutre','Toile':'Toile','Mur de rondins':'Mur','Barrage':'Barrage','Banc':'Banc' };
function majBarre(){
  let h='';
  if(J.construire){
    h=PIECES.map((p,i)=>{ const cout=Object.entries(p.cout).filter(([k])=>!INFINI[k]).map(([k,v])=>v+k[0]).join(' ');
      return `<div class="case${i===J.piece?' sel':''}"><span class="n">${i+1}</span>${ICONES[p.nom]||''}${p.lourd?'<span class="cout">à deux</span>':''}<span class="l">${p.nom}</span></div>`; }).join('');
  } else {
    h=OBJETS.map((o,i)=>{ const sel=o.id===J.objet; let b='';
      if(o.id==='fusil') b=`<span class="b${J.balles?'':' k'}">${J.recharge>0?'…':J.balles+'/'+CHARGEUR}</span>`;
      return `<div class="case${sel?' sel':''}"><span class="n">${i+1}</span>${ICONES[o.ic]}${b}<span class="l">${o.nom}</span></div>`; }).join('')+
      `<div class="case"><span class="n">6</span>${ICONES.plan}<span class="l">Construire (B)</span></div>`;
  }
  ecrire(barre,h);
}
let _carnetT=0;
function majCarnet(dt){
  const on=!!K['Tab'] && lock; if(carnet.style.display!==(on?'flex':'none')) carnet.style.display=on?'flex':'none'; if(!on) return;
  _carnetT-=dt; if(_carnetT>0) return; _carnetT=0.25;
  const objets=OBJETS.map((o,i)=>`<div class="lig${o.id===J.objet?' k':''}"><span class="t">${i+1}</span>${o.nom}</div>`).join('')+`<div class="lig${J.construire?' k':''}"><span class="t">6</span>Construire <span class="d">(B)</span></div>`+
    `<div class="pied">Molette : changer d'objet<br>F lampe (une seule, à passer) · G charge · H fil à boîtes · V sifflet · T caillou<br>O (tenir) corde pour l'abattage · U traîner un blessé · E colis, lampe, veille<br>Espace sauter · C accroupi · clic droit viser</div>`;
  let prog='';
  if(G.phase==='jour'){ prog=programme().map(t=>`<div class="lig ${t.etat==='fait'?'fait':t.etat==='manque'?'manque':t.etat==='avenir'?'d':''}"><span class="t">${hh(t.a)}</span>${t.txt}${t.cible?` <span class="d">${Math.min(t.val,t.cible)}/${t.cible}</span>`:''}</div>`).join('')+`<div class="pied">${hhmm(heureJeu())} · la nuit tombe vers 17 h 30</div>`; }
  else prog=`<div class="d">${G.phase==='radio'?'La radio de 21 h 15, devant la cabane.':G.phase==='balisage'||G.phase==='attente'||G.phase==='ramassage'?'Le parachutage : balisage, avion, conteneurs.':'Le programme de la journée s\'affiche le matin.'}</div>`;
  const al=Math.round(G.alerte), pl=places();
  const camp=`<div class="lig">Bouches <span class="${G.bouches>pl?'k':''}">${G.bouches}</span> <span class="d">/ ${pl} places</span></div><div class="lig">Vivres <span class="${G.vivres<2?'k':''}">${G.vivres.toFixed(1)} jours</span></div><div class="lig">Alerte <span class="${al>55?'k':''}">${al} %</span></div>`+(G.malades?`<div class="lig">Malades <span class="k">${G.malades}</span></div>`:'')+
    `<div class="lig d">Rondins, toiles, cordes, cartouches, plastic : &infin;</div>`+
    `<div class="pied"><b class="k">Pièces</b><br>${PIECES.map(p=>p.nom).join(' · ')}</div>`;
  ecrire(carnetIn,`<div class="col"><h3>Objets</h3>${objets}</div><div class="col"><h3>Journée ${dateJeu()}</h3>${prog}</div><div class="col"><h3>Camp</h3>${camp}</div>`);
}
function montrerBilan(){
  if(document.pointerLockElement) document.exitPointerLock(); moteur(false);
  const ab=abris(), pl=places(), dehors=Math.max(0,G.bouches-pl), patrouilles=3+Math.floor(G.alerte*0.7/25);
  const e=document.getElementById('bilan'); e.style.display='flex';
  e.querySelector('.in').innerHTML = G.fin==='mort' ?
    `<h1>Personne n'est rentré du pré</h1><h2>Nuit ${G.nuit}</h2><p>Le camp attendra d'autres porteurs.</p><div class="go" id="rejouer">Recommencer</div>` :
    `<div class="st-kicker">Vercors &middot; ${dateJeu()} &middot; 17 h 30</div><h1 class="br-titre">Fin de la journée ${G.nuit}</h1>
     <p class="st-lead">${dehors?`Le camp tient, mais pas pour tout le monde. Ce soir, ${dehors} hommes dormiront dehors.`:`Tout le monde est à l'abri ce soir.`}</p>
     <div class="bl-cartes"><div class="bl-c"><span>Abris debout</span><b>${ab}</b><small>${pl} places</small></div><div class="bl-c${dehors?' bl-r':''}"><span>Bouches</span><b>${G.bouches}</b><small>${dehors?dehors+' dorment dehors':'toutes à l\'abri'}</small></div><div class="bl-c"><span>Vivres</span><b>${G.vivres.toFixed(1)} <em>jours</em></b><small>&nbsp;</small></div></div>
     <div class="br-alerte">${G.vuDuCiel?`Le mouchard a vu <b>${G.vuDuCiel} chose${G.vuDuCiel>1?'s':''}</b>. `:''}${R.patrouilles?`Alerte ${Math.round(G.alerte)} %. <b>Cette nuit, au moins ${patrouilles} hommes en patrouille sur la route.</b>`:(OP.conv.some(v=>v.e==='detruit')?'Le convoi est tombé. <b>Ils sauront d\'où venait le coup, et ils reviendront.</b>':'<b>Rien ne bouge sur la route.</b> Pour l\'instant.')}</div>
     <div class="go st-go" id="rejouer" style="margin-top:22px;display:inline-flex;align-items:center">Nuit suivante</div>`;
  document.getElementById('rejouer').onclick=()=>{ if(G.fin==='mort') location.reload(); else { action({t:'suite'}); dom.requestPointerLock(); } };
}

// ============ boucle ============
const clock=new THREE.Clock();
let t=0, FRAME=0;
// ---- performance : resolution dynamique (vise 55 images/s), compteurs d'appels et de triangles ----
const RES={max:ratioMax(), r:ratioMax(), auto:!/[?&]fixe/.test(location.search), cumul:0, n:0, hausse:0};
const PERF={fps:0,ms:0,calls:0,tris:0,visibles:0};
renderer.shadowMap.autoUpdate=false;
renderer.info.autoReset=false;
function majResolution(dtReel){
  RES.cumul+=dtReel; RES.n++; if(RES.cumul<1.2) return;
  const ms=RES.cumul/RES.n*1000; PERF.ms=ms; PERF.fps=1000/ms; RES.cumul=0; RES.n=0;
  if(!RES.auto) return;
  if(ms>19 && RES.r>0.55){ RES.r=Math.max(0.55,RES.r*0.86); RES.hausse=0; appliquerResolution(); }
  else if(ms<13 && RES.r<RES.max){ if(++RES.hausse>=3){ RES.r=Math.min(RES.max,RES.r*1.1); RES.hausse=0; appliquerResolution(); } } else RES.hausse=0;
}
function appliquerResolution(){ renderer.setPixelRatio(RES.r); POST.comp.setPixelRatio(RES.r); POST.comp.setSize(innerWidth,innerHeight); }
// ---- banc de mesure (PRD : "60 images par seconde en 1080p, mesure") ----
// Un trajet fixe autour du camp et dans la foret, de nuit puis de jour, dans une fenetre 1920x1080. Sort la moyenne et le premier centile.
// Lancer : ?bench=1 puis cliquer sur "Rejoindre", ou F4 en partie. Resultat dans la fenetre et dans window.BENCH_RESULT.
const BENCH={on:false,etape:0,t:0,att:0,ech:[],res:[],ETAPES:['nuit','jour'],DUREE:16,ATTENTE:2.5,calls:0,tris:0,n:0};
function trajetBench(s){ const a=s*Math.PI*2, R=10+40*Math.sin(Math.PI*s)**2, x=CAMP.x+Math.cos(a)*R, z=CAMP.z+Math.sin(a)*R*0.8;
  const a2=(s+0.01)*Math.PI*2, R2=10+40*Math.sin(Math.PI*(s+0.01))**2, x2=CAMP.x+Math.cos(a2)*R2, z2=CAMP.z+Math.sin(a2)*R2*0.8;
  return {x,z,yaw:Math.atan2(-(x2-x),-(z2-z))+Math.sin(s*Math.PI*6)*0.5, pitch:-0.05+0.1*Math.sin(s*Math.PI*4)}; }
function lancerBench(){
  if(BENCH.on) return; BENCH.on=true; BENCH.etape=0; BENCH.res=[]; RES.auto=false; RES.r=1; appliquerResolution(); debutEtapeBench();
}
function debutEtapeBench(){
  BENCH.t=0; BENCH.att=BENCH.ATTENTE; BENCH.ech=[]; BENCH.calls=0; BENCH.tris=0; BENCH.n=0;
  if(BENCH.ETAPES[BENCH.etape]==='jour' && ambianceCourante!=='jour'){ G.phase='aube'; G.tPhase=2.95; BENCH.att=BENCH.ATTENTE+3; }
}
function finEtapeBench(){
  const e=BENCH.ech.slice().sort((a,b)=>a-b), n=e.length, moy=e.reduce((s,v)=>s+v,0)/n, pire=e.slice(Math.floor(n*0.99)), p1=pire.reduce((s,v)=>s+v,0)/Math.max(1,pire.length);
  BENCH.res.push({etape:BENCH.ETAPES[BENCH.etape],images:n,fps_moyen:+(1000/moy).toFixed(1),fps_1pct_bas:+(1000/p1).toFixed(1),ms_moyen:+moy.toFixed(2),ms_pire:+e[n-1].toFixed(1),appels:Math.round(BENCH.calls/BENCH.n),triangles:Math.round(BENCH.tris/BENCH.n)});
  if(++BENCH.etape<BENCH.ETAPES.length){ debutEtapeBench(); return; }
  BENCH.on=false; RES.auto=!/[?&]fixe/.test(location.search);
  const tailleX=Math.round(innerWidth*renderer.getPixelRatio()), tailleY=Math.round(innerHeight*renderer.getPixelRatio());
  window.BENCH_RESULT={fenetre:tailleX+'x'+tailleY,joueurs:1+JOUEURS.size,etapes:BENCH.res}; console.log('BENCH',JSON.stringify(window.BENCH_RESULT));
}
function majBench(dtReel){
  const el=document.getElementById('bench'); if(!BENCH.on){ if(window.BENCH_RESULT && el && !el.dataset.fini){ el.dataset.fini=1; const r=window.BENCH_RESULT;
      el.innerHTML='<b>BANC DE MESURE</b> '+r.fenetre+(r.fenetre!=='1920x1080'?' <span style="color:#e8b25c">(pas 1920x1080)</span>':'')+'<br>'+r.etapes.map(x=>`${x.etape} : <b style="color:${x.fps_moyen>=60?'#9ccf7a':'#e8b25c'}">${x.fps_moyen} i/s</b> en moyenne, ${x.fps_1pct_bas} au 1er centile (pire image ${x.ms_pire} ms) · ${x.appels} appels · ${(x.triangles/1e6).toFixed(2)} M tri`).join('<br>')+'<br><span style="opacity:.6">F4 pour recommencer</span>'; el.style.display='block'; } return; }
  el.dataset.fini=''; el.style.display='block';
  if(BENCH.att>0){ BENCH.att-=dtReel; el.innerHTML=`<b>BANC DE MESURE</b> ${BENCH.ETAPES[BENCH.etape]} : mise en place...`; const p=trajetBench(0); J.x=p.x; J.z=p.z; J.yaw=p.yaw; J.pitch=p.pitch; return; }
  BENCH.t+=dtReel; const s=Math.min(1,BENCH.t/BENCH.DUREE), p=trajetBench(s); J.x=p.x; J.z=p.z; J.yaw=p.yaw; J.pitch=p.pitch;
  if(dtReel<0.5){ BENCH.ech.push(dtReel*1000); BENCH.calls+=PERF.calls; BENCH.tris+=PERF.tris; BENCH.n++; }
  el.innerHTML=`<b>BANC DE MESURE</b> ${BENCH.ETAPES[BENCH.etape]} : ${Math.round(s*100)} % &middot; ${PERF.fps.toFixed(0)} i/s`;
  if(s>=1) finEtapeBench();
}
// ============ ouverture : l'ecran-titre tourne autour du camp, puis un plan d'ouverture (voix + texte) avant la premiere nuit ============
const CINE={t:0,intro:null};
function camTitre(dt){ CINE.t+=dt; const gy=H(CAMP.x,CAMP.z), a=0.6+CINE.t*0.04, r=10.5+Math.sin(CINE.t*0.07)*1.5;
  const x=CAMP.x+Math.cos(a)*r, z=CAMP.z+Math.sin(a)*r, y=Math.max(H(x,z)+2.6,gy+3.6)+Math.sin(CINE.t*0.23)*0.35;
  cam.position.set(x,y,z); cam.lookAt(CAMP.x,gy+2.4,CAMP.z); lampe.position.copy(cam.position); lampe.intensity=0; }
const INTRO_T=17.5, INTRO_BEATS=[
  {t:1.2, k:'Plateau du Vercors', txt:'13 novembre 1943.'},
  {t:5.2, k:'Au camp', txt:'La première neige est tombée. Les réfractaires montent chaque semaine, et il n\'y a ni toit ni vivres pour tous.'},
  {t:11.2, k:'Ce soir', txt:'Londres doit annoncer le premier parachutage.'}];
function debutIntro(){
  document.body.classList.add('en-intro'); const I=CINE.intro={t:0,beat:-1,pos:new THREE.Vector3(),cible:new THREE.Vector3()};
  const ov=document.getElementById('intro'); ov.style.display='block'; document.getElementById('introNoir').style.transition='none'; document.getElementById('introNoir').style.opacity=1;
  document.getElementById('introL').classList.remove('on'); ov.classList.remove('on');
  requestAnimationFrame(()=>requestAnimationFrame(()=>{ document.getElementById('introNoir').style.transition='opacity 2.6s ease'; ov.classList.add('on'); document.getElementById('introNoir').style.opacity=0; }));
  // point de depart : haut, a l'oppose du joueur par rapport au foyer ; arrivee : exactement la vue du joueur
  const dx=CAMP.x-J.x, dz=CAMP.z-J.z, l=Math.hypot(dx,dz)||1; I.de=new THREE.Vector3(CAMP.x+dx/l*12.5, H(CAMP.x+dx/l*12.5,CAMP.z+dz/l*12.5)+11, CAMP.z+dz/l*12.5);
  I.vers=new THREE.Vector3(J.x,J.y+1.72,J.z); I.v0=new THREE.Vector3(CAMP.x,H(CAMP.x,CAMP.z)+3.2,CAMP.z);
  I.dir=new THREE.Vector3(0,0,-1).applyEuler(new THREE.Euler(J.pitch,J.yaw,0,'YXZ')); I.v1=I.vers.clone().addScaledVector(I.dir,10);
}
function majIntro(dt){ const I=CINE.intro; I.t+=dt;
  for(let i=INTRO_BEATS.length-1;i>=0;i--) if(I.t>=INTRO_BEATS[i].t){ if(I.beat!==i){ I.beat=i; const b=INTRO_BEATS[i], L=document.getElementById('introL');
      L.classList.remove('on'); setTimeout(()=>{ if(!CINE.intro) return; L.querySelector('.il-k').textContent=b.k; L.querySelector('.il-t').textContent=b.txt; L.classList.add('on'); },i?450:0); parler(b.txt,{radio:true}); } break; }
  if(I.t>INTRO_T-1.4){ document.getElementById('introL').classList.remove('on'); document.getElementById('intro').classList.remove('on'); }
  const k=Math.min(1,Math.max(0,(I.t-0.6)/(INTRO_T-1.4-0.6))), e=k*k*(3-2*k);
  cam.position.lerpVectors(I.de,I.vers,e); I.cible.lerpVectors(I.v0,I.v1,Math.min(1,e*1.15)); cam.lookAt(I.cible); lampe.position.copy(cam.position); lampe.intensity=0;
  if(I.t>=INTRO_T) finIntro(); }
function finIntro(){ if(!CINE.intro) return; CINE.intro=null; document.body.classList.remove('en-intro'); { const m=document.getElementById('msg'); if(m && m.innerHTML){ m.style.opacity=1; msgT=Math.max(msgT,5); } } const ov=document.getElementById('intro'); ov.classList.remove('on'); document.getElementById('introL').classList.remove('on'); document.getElementById('introNoir').style.opacity=0;
  if(VOIX.ok) speechSynthesis.cancel(), VOIX.n=0; setTimeout(()=>{ if(!CINE.intro) ov.style.display='none'; },900); }
// ============ le jeu explique en jouant : une consigne a la fois, qui disparait des qu'elle est faite ============
const COACH={etape:-1,x0:0,z0:0,t:0,fait:false,html:''};
try{ COACH.fait=localStorage.getItem('maquis_coach')==='1' || /[?&](nobrief|nointro|bench)/.test(location.search); }catch(e){}
function majCoach(dt){ const el=document.getElementById('coach'); if(!el) return;
  if(COACH.fait||!lock||CINE.intro||G.phase!=='radio'||G.nuit!==1||G.livres>0){ if(COACH.etape>=0 && G.phase!=='radio' && !COACH.fait){ COACH.fait=true; try{ localStorage.setItem('maquis_coach','1'); }catch(e){} } el.classList.remove('on'); return; }
  if(COACH.etape<0){ COACH.etape=0; COACH.x0=J.x; COACH.z0=J.z; COACH.t=0; }
  COACH.t+=dt; let h='';
  if(COACH.etape===0){ h=`${touchesMarche()} marcher <span class="cd">&middot; la souris pour regarder</span>`; if(Math.hypot(J.x-COACH.x0,J.z-COACH.z0)>3.5||COACH.t>45){ COACH.etape=1; COACH.t=0; } }
  else if(COACH.etape===1){ h='Rejoins le poste de radio, devant la cabane <span class="cd">&middot; la flèche dorée en haut te le montre</span>'; if(pres(RADIO,3.5)||COACH.t>90){ COACH.etape=2; COACH.t=0; } }
  else if(COACH.etape===2){ h='<kbd>E</kbd> allumer le poste <span class="cd">&middot; <kbd>Tab</kbd> carnet &middot; <kbd>Maj</kbd> courir</span>'; if(G.radioT>0||COACH.t>25){ COACH.fait=true; try{ localStorage.setItem('maquis_coach','1'); }catch(e){} } }
  if(h!==COACH.html){ COACH.html=h; el.innerHTML=h; } el.classList.toggle('on',!!h); }
// le briefing ne parle plus de patrouilles tant qu'il n'y en a pas
if(!R.patrouilles){ const al=document.querySelector('.br-alerte'); if(al) al.innerHTML='<b>Tout ce qui sert se voit.</b> Une lampe, un coup de hache, une toile au milieu du pré : un jour, quelqu\'un finira par les voir. Pour l\'instant, les Allemands ne sont pas montés sur le plateau.';
  document.querySelectorAll('#briefing svg text').forEach(t=>{ if(/patrouilles/.test(t.textContent)) t.textContent='la route'; }); }

// ---- filet de securite : une erreur dans une etape ne doit jamais empecher de dessiner. Les erreurs s'affichent en bas a gauche (pour les signaler).
const RENDU={ok:0,erreurs:{}};
function signaler(nom,e){ const m=nom+' : '+(e&&e.message||e); if(RENDU.erreurs[m]===undefined){ RENDU.erreurs[m]=0; try{ console.error('[maquis]',m,e&&e.stack); }catch(_){}
    let d=document.getElementById('erreurs'); if(!d){ d=document.createElement('div'); d.id='erreurs'; d.style.cssText='position:fixed;left:8px;bottom:8px;max-width:46vw;z-index:99;font:11px/1.35 monospace;color:#ffb4a8;background:rgba(20,6,4,.82);padding:6px 8px;border-radius:6px;pointer-events:none;white-space:pre-wrap'; document.body.appendChild(d); }
    if(d.childElementCount<4){ const l=document.createElement('div'); l.textContent=m.slice(0,200); d.appendChild(l); } }
  RENDU.erreurs[m]++; }
function sur(nom,f){ try{ f(); }catch(e){ signaler(nom,e); } }
{ const cv=renderer.domElement; cv.addEventListener('webglcontextlost',e=>{ e.preventDefault(); signaler('webgl','contexte perdu (carte graphique)'); },false);
  cv.addEventListener('webglcontextrestored',()=>{ location.reload(); },false); }
function boucle(){
  requestAnimationFrame(boucle); FRAME++;
  const dtReel=clock.getDelta(); majResolution(dtReel); majBench(dtReel);
  const dt=Math.min(0.05, dtReel); t+=dt;
  sur('obst',()=>majObstacles());
  if(!(isFinite(J.x)&&isFinite(J.z)&&isFinite(J.y))){ J.x=CAMP.x+6; J.z=CAMP.z+6; J.y=H(J.x,J.z); J.vx=J.vz=J.vy=0; }
  if(lock && G.phase!=='bilan' && !CINE.intro){ sur('joueur',()=>{ majJoueur(dt); majFantome(); }); }
  if(CINE.intro) majIntro(dt); else if(!lock && G.phase!=='bilan') camTitre(dt);
  sur('coach',()=>{ majCoach(dt); majCoupe(dt); });
  if(pret) sur('presence',()=>majPresence(dt));
  if(estHote() && pret){
    sur('simu',()=>simuler(dt));
    NET.etatT-=dt; NET.renvoiT-=dt;
    if(NET.salle && NET.etatT<=0){ NET.etatT=0.2; sur('etat',()=>emettreEtat()); }
    if(NET.salle && NET.renvoiT<=0){ NET.renvoiT=10; sur('bati',()=>{ emettreBati(); emettreAbattus(); }); }
  }
  sur('rendre',()=>rendre(dt,t));
  sur('arbres',()=>trierArbres(cam));
  if(G.phase==='jour'){ if(estHote()) G.tJourVis=G.tJour; else { G.tJourVis+=dt; if(Math.abs(G.tJourVis-G.tJour)>2) G.tJourVis=G.tJour; } }
  const jour=ambianceCourante==='jour';
  let ad;
  if(jour){ const k=G.phase==='jour'?Math.min(1,Math.max(0,G.tJourVis/R.dureeJour)):0; lumiereJournee(k); ad=soleilJour(k).multiplyScalar(420); }
  else { ad=new THREE.Vector3(-300,420,260); }
  astre.position.set(J.x+ad.x, ad.y, J.z+ad.z); astre.target.position.set(J.x,0,J.z); astre.target.updateMatrixWorld();
  FOG.uSunDir.value.copy(ad).normalize(); FOG.uCamPos.value.copy(cam.position);
  TEMPS.value=t; BRUME.uCam.value.copy(cam.position); FLOCONS.maj(dt,cam.position,jour);
  const cible=G.phase==='aube'?0.9:(jour?Math.max(0,0.7-G.tJour/60):0.75); BRUME.uOpacite.value+=(cible-BRUME.uOpacite.value)*Math.min(1,dt*0.5);
  CIEL.soleil.value.copy(ad).normalize(); CIEL.lune.value.copy(ad).normalize();
  POST.bloom.strength=jour?0.25:0.7;
  sur('vue',()=>{ majVue(dt,t); majBoums(dt); });
  if(pret) sur('nature',()=>majNature(dt,jour));
  sur('hud',()=>{ majHud(dt); majBarre(); majCarnet(dt); majTouches(); });
  renderer.shadowMap.needsUpdate=ombreAJour || (FRAME&1)===0; ombreAJour=false;      // les ombres : une image sur deux
  renderer.info.reset();
  try{ POST.comp.render(dt); RENDU.ok++; }catch(e){ signaler('rendu',e); try{ renderer.setRenderTarget(null); renderer.render(scene,cam); }catch(e2){} }
  PERF.calls=renderer.info.render.calls; PERF.tris=renderer.info.render.triangles;
}
ambiance('nuit');
J.y=H(J.x,J.z); cam.position.set(J.x,J.y+1.72,J.z); cam.rotation.set(0,0,0); cam.rotateY(J.yaw); cam.rotateX(J.pitch);
afficher('21 h 15. <span class="d">Le poste est devant la cabane. On écoute les messages personnels.</span>',6);
boucle();

// ---- acces de test (Playwright) : pas utilise par le jeu ----
window.MAQUIS={VUE,vueHache,vueFusil,vueTorche,vueCarte,MAINS,K,H,COOP,COLIS,KL,CORDE,VEILLE_POSTE,LAMPE_TABLE,simCoop,coColis,coLampe,coTraine,coBaroud,coSpawnColis,sauver,lireSauvegarde,reprendre,retourCamp,RELEVE,appliquerAction,avancer:(n,dt=0.05)=>{ for(let i=0;i<n;i++){ majObstacles(); majJoueur(dt); simuler(dt); } },OP,opInit,opDetonner,opLancerConvoi,opPosteProche,simOperation,CINE,COACH,H,GFX,POST,changerGfx,SIF,ECL,ENTAILLE,arbres,nbHumains,nbConteneurs,patrouillesBase,objectifLivraison,lancerBench,BENCH,INST,PERF,RES,CULL,TUILES_SOL,trierArbres,OBST:()=>OBST_STAT.concat(OBST_DYN),BATI_V:()=>BATI_V,batiAjout,repousser,bloque,G,J,R,BOTS,BATI,RONDINS,CONT,ENN,ABATTUS,PIECES,JOUEURS,NET,cam,renderer,scene,
  aller:(x,z,yaw=0,pitch=-0.05)=>{J.x=x;J.z=z;J.yaw=yaw;J.pitch=pitch; NET.presT=0; majPresence(0);},
  verrou:()=>{ lock=true; pret=true; document.getElementById('start').style.display='none'; },
  entrer:(nom,code)=>{ pret=true; lock=true; J.nom=nom; document.getElementById('start').style.display='none'; return brancherReseau(code); },
  force:(ph)=>{ if(ph==='jour'){ G.phase='aube'; G.tPhase=2.95; } },
  V, animer, placerPerso, nbTraces:()=>TRACES.length, TRACES, suivreTrace,
  dessiner:()=>{ majObstacles(); majJoueur(0.016); majFantome(); rendre(0.016,0); trierArbres(cam,true); majVue(0.016,0); majHud(0.016); renderer.shadowMap.needsUpdate=true; POST.comp.render(0.016); },
  basculerCarte, ROUTE, FANT, PIEGES, ABATIS, ENN, explosion, effetExplosion, simPieges, action, CAMP, TAS, FOYER, RADIO, DZ, FEUX, arbresPres, arbres, poserPiece, basculer:basculerConstruction, majFantome, places, abris, exposees, estHote };
