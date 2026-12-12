// Ambiance : arbres de la skill au vent, herbe, brume au sol, feux (flammes, braises, fumee), ciel, post-traitement.
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { GTAOPass } from 'three/addons/postprocessing/GTAOPass.js';

export const TEMPS={value:0};
export const NEIGE={value:1};   // 1 = hiver : neige posee sur le dessus des branches
export function base64VersTampon(b64){ const s=atob(b64); const u=new Uint8Array(s.length); for(let i=0;i<s.length;i++) u[i]=s.charCodeAt(i); return u.buffer; }

// ---- vent : les materiaux plient avec la hauteur, chaque instance a sa phase ----
// distance en dessous de laquelle le feuillage se dissout (reduite pendant qu'on coupe un arbre, pour qu'il reste visible)
export const FONDU={value:2.0};
export function materiauVent(m, amp, FOG, neigeux=false, fondu=false){
  m.fog=true;
  m.onBeforeCompile=sh=>{
    Object.assign(sh.uniforms,FOG); sh.uniforms.uTemps=TEMPS;
    sh.vertexShader='uniform float uTemps;\n'+sh.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
      #ifdef USE_INSTANCING
        vec3 ip = vec3(instanceMatrix[3][0], instanceMatrix[3][1], instanceMatrix[3][2]);
      #else
        vec3 ip = vec3(modelMatrix[3][0], modelMatrix[3][1], modelMatrix[3][2]);
      #endif
      float hh = max(position.y, 0.0);
      float w = sin(uTemps*1.15 + ip.x*0.11 + ip.z*0.07) + 0.45*sin(uTemps*2.7 + ip.z*0.21 + ip.x*0.05);
      transformed.x += w*hh*hh*${amp.toFixed(6)};
      transformed.z += cos(uTemps*0.95 + ip.x*0.09)*hh*hh*${(amp*0.6).toFixed(6)};
      #ifdef USE_INSTANCING
        vNeige = normalize(mat3(modelMatrix) * mat3(instanceMatrix) * objectNormal).y;
      #else
        vNeige = normalize(mat3(modelMatrix) * objectNormal).y;
      #endif`).replace('void main() {','varying float vNeige;\nvoid main() {');
    // feuillage tout pres de la tete : il se dissout en trame (comme une transparence a petits trous) au lieu de former une dalle pleine
    if(fondu){ sh.uniforms.uFondu=FONDU; sh.fragmentShader='uniform float uFondu;\n'+sh.fragmentShader; }
    if(fondu) sh.fragmentShader=sh.fragmentShader.replace('void main() {',`void main() {
      #ifdef USE_FOG
      if(vFogDepth<uFondu){ float th=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(0.06711056,0.00583715)))); if(th>smoothstep(0.25,uFondu,vFogDepth)) discard; }
      #endif`);
    // lumiere de remplissage : le ciel et la neige renvoient de la lumiere dans les creux (jamais de noir pur) + liseré clair sur les bords, qui detache les arbres du fond
    sh.fragmentShader=sh.fragmentShader.replace('#include <opaque_fragment>',`
      #ifdef USE_FOG
      { float fr=pow(1.0-clamp(abs(dot(normalize(normal),normalize(vViewPosition))),0.0,1.0),3.0);
        outgoingLight += diffuseColor.rgb*uFill*0.8 + uFill*(0.30+fr*0.35); }
      #endif
      #include <opaque_fragment>`);
    if(neigeux){ sh.uniforms.uNeige=NEIGE;
      sh.fragmentShader='uniform float uNeige;\nvarying float vNeige;\n'+sh.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.90,0.93,0.98), smoothstep(0.35,0.75,vNeige)*uNeige*0.85);`); }
  };
  m.customProgramCacheKey=()=>'vent'+amp+(neigeux?'n':'')+(fondu?'f':'');
  return m;
}

// ---- arbres modelises dans Blender avec la skill (modeles/arbres.glb) ----
const TEINTES={ Aiguilles:0x3f5b3c, AiguillesBas:0x354d34, Cime:0x4d6a42, AiguillesDessous:0x24342f, Ecorce:0x5e5348,
  Epicea:0x34503a, EpiceaBas:0x2c4432, EpiceaCime:0x3f5c40, EpiceaDessous:0x1f2d29, EcorceEpicea:0x5a4639 };
export const HAUT_REF={Sapin_A:24,Sapin_B:19,Sapin_C:30,Sapin_D:10,Epicea_A:28,Epicea_B:20,Epicea_C:34,Epicea_D:8};
export async function chargerArbres(b64,FOG){
  const g=await new GLTFLoader().parseAsync(base64VersTampon(b64),''); const v={}; const mats={};
  for(const n of g.scene.children){
    const prims=[];
    n.traverse(o=>{ if(o.isMesh){ const nm=o.material.name;
      if(!mats[nm]){ const mt=new THREE.MeshStandardMaterial({color:TEINTES[nm]??0x3f5b3c,roughness:1,flatShading:true});
        // dessous des branches : jamais noir, la neige du sol renvoie un peu de lumiere vers le haut
        if(nm.endsWith('Dessous')) mt.emissive=new THREE.Color(0x2b3d47);
        mats[nm]=materiauVent(mt, nm.startsWith('Ecorce')?0.00005:0.00028, FOG, !nm.startsWith('Ecorce'), !nm.startsWith('Ecorce')); mats[nm].userData.ecorce=nm.startsWith('Ecorce'); }
      prims.push({geo:o.geometry,mat:mats[nm]}); } });
    v[n.name]=prims;
  }
  return v;
}

// ---- camp (camp.py dans Blender) : une piece par noeud, materiaux mats a facettes, une seule instance par couleur ----
export async function chargerCamp(b64,brancher){
  const g=await new GLTFLoader().parseAsync(base64VersTampon(b64),''); const v={}; const mats={};
  for(const n of g.scene.children){
    n.traverse(o=>{ if(o.isMesh){ const src=o.material, nm=src.name;
      if(!mats[nm]) mats[nm]=brancher(new THREE.MeshStandardMaterial({color:src.color.clone(),roughness:nm==='Metal'?0.55:1,metalness:nm==='Metal'?0.35:0,flatShading:true}));
      o.material=mats[nm]; o.castShadow=true; o.receiveShadow=true; } });
    n.position.set(0,0,0); v[n.name]=n;
  }
  return v;
}

// ---- herbe : touffes en cartes croisees, une seule passe de rendu ----
function texHerbe(){
  const c=document.createElement('canvas'); c.width=64; c.height=128; const g=c.getContext('2d');
  for(let i=0;i<22;i++){ const x=6+Math.random()*52, h=50+Math.random()*74, b=(Math.random()-0.5)*18;
    g.strokeStyle=`rgba(${200+Math.random()*55|0},${210+Math.random()*45|0},${150+Math.random()*60|0},1)`; g.lineWidth=2+Math.random()*2;
    g.beginPath(); g.moveTo(x,128); g.quadraticCurveTo(x+b*0.3,128-h*0.6,x+b,128-h); g.stroke(); }
  const t=new THREE.CanvasTexture(c); t.colorSpace=THREE.SRGBColorSpace; return t;
}
export function herbe(scene,H,densite,zone,n,FOG){
  const geos=[]; for(let i=0;i<3;i++){ const p=new THREE.PlaneGeometry(0.75,0.42); p.translate(0,0.21,0); p.rotateY(i*Math.PI/3); geos.push(p); }
  const geo=new THREE.BufferGeometry();
  const pos=[],uv=[],nor=[],idx=[]; let o=0;
  // chaque carte dans les deux sens d'enroulement, normales vers le ciel : l'herbe s'eclaire comme le sol, jamais de revers noir
  for(const p of geos){ pos.push(...p.attributes.position.array); uv.push(...p.attributes.uv.array); for(let i=0;i<p.attributes.position.count;i++) nor.push(0,1,0);
    const ix=Array.from(p.index.array).map(i=>i+o); idx.push(...ix); for(let t=0;t<ix.length;t+=3) idx.push(ix[t],ix[t+2],ix[t+1]); o+=p.attributes.position.count; }
  geo.setAttribute('position',new THREE.Float32BufferAttribute(pos,3)); geo.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2)); geo.setAttribute('normal',new THREE.Float32BufferAttribute(nor,3)); geo.setIndex(idx);
  const m=materiauVent(new THREE.MeshStandardMaterial({map:texHerbe(),alphaTest:0.45,side:THREE.FrontSide,roughness:1}),0.55,FOG);
  const im=new THREE.InstancedMesh(geo,m,n); im.receiveShadow=true;
  const d=new THREE.Object3D(); const col=new THREE.Color(); let k=0, essais=0;
  while(k<n && essais<n*8){ essais++;
    const x=zone.x0+Math.random()*(zone.x1-zone.x0), z=zone.z0+Math.random()*(zone.z1-zone.z0);
    if(Math.random()>densite(x,z)) continue;
    const s=0.6+Math.random()*0.7; d.position.set(x,H(x,z)-0.04,z); d.rotation.set(0,Math.random()*6.28,0); d.scale.set(s,s*(0.7+Math.random()*0.6),s); d.updateMatrix();
    im.setMatrixAt(k,d.matrix); col.setHSL(0.17+Math.random()*0.07,0.22+Math.random()*0.14,0.20+Math.random()*0.10); im.setColorAt(k,col); k++; }
  im.count=k; im.instanceMatrix.needsUpdate=true; if(im.instanceColor) im.instanceColor.needsUpdate=true;
  scene.add(im); return im;
}

// ---- fleurs de prairie de juin (botons d'or, petites blanches, gentianes) : petites touches de couleur ----
export function fleurs(scene,H,densite,zone,n,FOG){
  const g=new THREE.OctahedronGeometry(0.045,0); g.scale(1,0.6,1); g.translate(0,0.24,0);
  const tige=new THREE.CylinderGeometry(0.006,0.006,0.24,3); tige.translate(0,0.12,0);
  const m=materiauVent(new THREE.MeshStandardMaterial({color:0xffffff,roughness:0.9,emissive:0x000000}),0.9,FOG);
  const im=new THREE.InstancedMesh(g,m,n); const d=new THREE.Object3D(); const c=new THREE.Color();
  const teintes=[0xf2c230,0xf2c230,0xeeeee2,0xeeeee2,0x5566cc,0xc47ab8]; let k=0,e=0;
  while(k<n && e<n*10){ e++; const x=zone.x0+Math.random()*(zone.x1-zone.x0), z=zone.z0+Math.random()*(zone.z1-zone.z0);
    if(Math.random()>densite(x,z)) continue;
    // en petites colonies, comme dans un vrai pre
    const cx=x, cz=z, nb=1+Math.floor(Math.random()*5), coul=teintes[Math.floor(Math.random()*teintes.length)];
    for(let j=0;j<nb && k<n;j++){ const px=cx+(Math.random()-0.5)*1.4, pz=cz+(Math.random()-0.5)*1.4;
      d.position.set(px,H(px,pz)-0.03,pz); const s=0.7+Math.random()*0.7; d.scale.set(s,s,s); d.updateMatrix(); im.setMatrixAt(k,d.matrix); c.set(coul).multiplyScalar(0.8+Math.random()*0.3); im.setColorAt(k,c); k++; } }
  im.count=k; im.instanceMatrix.needsUpdate=true; if(im.instanceColor) im.instanceColor.needsUpdate=true; scene.add(im); return im;
}

// ---- ombre douce au pied des arbres : ancre les troncs dans le sol ----
export function pieds(scene,H,liste){
  const c=document.createElement('canvas'); c.width=c.height=64; const x=c.getContext('2d'); const gr=x.createRadialGradient(32,32,0,32,32,32);
  gr.addColorStop(0,'rgba(0,0,0,0.55)'); gr.addColorStop(0.5,'rgba(0,0,0,0.25)'); gr.addColorStop(1,'rgba(0,0,0,0)'); x.fillStyle=gr; x.fillRect(0,0,64,64);
  const t=new THREE.CanvasTexture(c);
  const g=new THREE.PlaneGeometry(1,1); g.rotateX(-Math.PI/2);
  const m=new THREE.MeshBasicMaterial({map:t,transparent:true,depthWrite:false,fog:false,polygonOffset:true,polygonOffsetFactor:-2});
  const im=new THREE.InstancedMesh(g,m,liste.length); const d=new THREE.Object3D();
  liste.forEach(([x0,z0,r],i)=>{ d.position.set(x0,H(x0,z0)+0.06,z0); d.scale.set(r,1,r); d.updateMatrix(); im.setMatrixAt(i,d.matrix); });
  im.instanceMatrix.needsUpdate=true; im.renderOrder=1; scene.add(im); return im;
}

// ---- neige qui tombe : des flocons autour de la camera, qui derivent ----
export function neige(scene){
  const N=5000, P=new Float32Array(N*3), V=new Float32Array(N); const R=40;
  for(let i=0;i<N;i++){ P[i*3]=(Math.random()-0.5)*R*2; P[i*3+1]=Math.random()*30; P[i*3+2]=(Math.random()-0.5)*R*2; V[i]=0.6+Math.random()*0.8; }
  const g=new THREE.BufferGeometry(); g.setAttribute('position',new THREE.BufferAttribute(P,3));
  const c=document.createElement('canvas'); c.width=c.height=32; const x=c.getContext('2d'); const gr=x.createRadialGradient(16,16,0,16,16,16); gr.addColorStop(0,'rgba(255,255,255,1)'); gr.addColorStop(1,'rgba(255,255,255,0)'); x.fillStyle=gr; x.fillRect(0,0,32,32);
  const m=new THREE.PointsMaterial({size:0.09,map:new THREE.CanvasTexture(c),transparent:true,depthWrite:false,opacity:0.9,fog:false});
  m.onBeforeCompile=sh=>{ sh.vertexShader=sh.vertexShader.replace('#include <logdepthbuf_vertex>','gl_PointSize=min(gl_PointSize,16.0);\n#include <logdepthbuf_vertex>'); };
  const pts=new THREE.Points(g,m); pts.frustumCulled=false; scene.add(pts);
  let ox=0, oz=0;
  return { pts, maj(dt,camPos,jour){
    m.color.set(jour?0xffffff:0xc8d4f0);
    // flocons en coordonnees du monde, recycles autour de la camera : on marche a travers la neige
    for(let i=0;i<N;i++){ let x=P[i*3], y=P[i*3+1]-V[i]*dt*1.1, z=P[i*3+2];
      x+=Math.sin(TEMPS.value*0.7+i)*dt*0.35+dt*0.25; z+=Math.cos(TEMPS.value*0.5+i*1.3)*dt*0.3;
      if(x-camPos.x>R) x-=2*R; else if(x-camPos.x<-R) x+=2*R;
      if(z-camPos.z>R) z-=2*R; else if(z-camPos.z<-R) z+=2*R;
      if(y<camPos.y-12) y+=30; else if(y>camPos.y+18) y-=30;
      P[i*3]=x; P[i*3+1]=y; P[i*3+2]=z; }
    g.attributes.position.needsUpdate=true;
  } };
}

// ---- brume au sol : deux nappes qui suivent le relief, bruit qui derive ----
export function brume(scene,H,zone){
  const N=90, sx=zone.x1-zone.x0, sz=zone.z1-zone.z0;
  const U={uTemps:TEMPS,uCouleur:{value:new THREE.Color(0x9aa6bf)},uOpacite:{value:0.0},uCam:{value:new THREE.Vector3()}};
  const couches=[];
  for(const [dy,op,ech] of [[1.2,1.0,0.018],[4.5,0.55,0.011]]){
    const g=new THREE.PlaneGeometry(sx,sz,N,N); g.rotateX(-Math.PI/2); g.translate((zone.x0+zone.x1)/2,0,(zone.z0+zone.z1)/2);
    const p=g.attributes.position; for(let i=0;i<p.count;i++) p.setY(i,H(p.getX(i),p.getZ(i))+dy);
    const m=new THREE.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{...U,uK:{value:op},uE:{value:ech}},
      vertexShader:`varying vec3 wp; void main(){ vec4 w=modelMatrix*vec4(position,1.0); wp=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`,
      fragmentShader:`uniform float uTemps,uOpacite,uK,uE; uniform vec3 uCouleur,uCam; varying vec3 wp;
        float h(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }
        float n(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.0-2.0*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y); }
        float fbm(vec2 p){ float s=0.0,a=0.5; for(int i=0;i<4;i++){ s+=a*n(p); p*=2.03; a*=0.5; } return s; }
        void main(){ vec2 q=wp.xz*uE+vec2(uTemps*0.012,uTemps*0.007); float d=fbm(q+fbm(q*0.6+uTemps*0.01));
          float pres=smoothstep(3.0,30.0,distance(wp,uCam));
          float a=smoothstep(0.38,0.85,d)*uOpacite*uK*pres; gl_FragColor=vec4(uCouleur,a); }`});
    const me=new THREE.Mesh(g,m); me.renderOrder=2; scene.add(me); couches.push(me);
  }
  return U;
}

// ---- feux : flammes en sprites additifs, braises, fumee ----
function texRond(r,g,b,dur){ const c=document.createElement('canvas'); c.width=c.height=64; const x=c.getContext('2d');
  const gr=x.createRadialGradient(32,32,0,32,32,32); gr.addColorStop(0,`rgba(${r},${g},${b},1)`); gr.addColorStop(dur,`rgba(${r},${g},${b},0.5)`); gr.addColorStop(1,`rgba(${r},${g},${b},0)`);
  x.fillStyle=gr; x.fillRect(0,0,64,64); const t=new THREE.CanvasTexture(c); t.colorSpace=THREE.SRGBColorSpace; return t; }
export const TEX_POINT=texRond(255,255,255,0.3);
const TEX_FLAMME=texRond(255,170,70,0.35), TEX_FUMEE=texRond(170,170,165,0.25);
export function feu(scene,pos,taille=1,fumeeJour=false){
  const g=new THREE.Group(); g.position.copy(pos); scene.add(g);
  const flammes=[]; for(let i=0;i<4;i++){ const s=new THREE.Sprite(new THREE.SpriteMaterial({fog:false,map:TEX_FLAMME,color:i?0xff7a2a:0xffd08a,blending:THREE.AdditiveBlending,depthWrite:false,transparent:true}));
    s.scale.setScalar(taille*(1.2-i*0.18)); s.position.y=taille*0.45; g.add(s); flammes.push(s); }
  const NB=36, bp=new Float32Array(NB*3), bv=[]; for(let i=0;i<NB;i++){ bv.push({t:Math.random()*2,x:0,z:0,vx:0,vz:0}); }
  const bg=new THREE.BufferGeometry(); bg.setAttribute('position',new THREE.BufferAttribute(bp,3));
  const braises=new THREE.Points(bg,new THREE.PointsMaterial({fog:false,map:TEX_POINT,color:0xffb060,size:0.1*taille+0.04,blending:THREE.AdditiveBlending,transparent:true,depthWrite:false})); g.add(braises);
  const fumees=[]; for(let i=0;i<10;i++){ const s=new THREE.Sprite(new THREE.SpriteMaterial({fog:false,map:TEX_FUMEE,transparent:true,depthWrite:false,opacity:0})); g.add(s); fumees.push({s,t:i*0.9}); }
  const lum=new THREE.PointLight(0xff8b3d,0,26*taille,2); lum.position.y=taille*0.8; g.add(lum);
  return { g, lum,
    maj(dt,t,on,jour){
      flammes.forEach((s,i)=>{ s.visible=on; s.position.x=Math.sin(t*9+i*2)*0.06*taille; s.scale.y=taille*(1.3-i*0.2)*(1+Math.sin(t*13+i)*0.15); s.scale.x=taille*(1.0-i*0.15); s.material.opacity=jour?0.5:1; });
      lum.intensity=on?(jour?3:(20+Math.sin(t*11)*4+Math.sin(t*23)*2)*taille):0;
      braises.visible=on;
      for(let i=0;i<NB;i++){ const b=bv[i]; b.t+=dt; if(b.t>2){ b.t=0; b.x=(Math.random()-0.5)*0.4*taille; b.z=(Math.random()-0.5)*0.4*taille; b.vx=(Math.random()-0.5)*0.3; b.vz=(Math.random()-0.5)*0.3; }
        bp[i*3]=b.x+b.vx*b.t+Math.sin(t*3+i)*0.1; bp[i*3+1]=b.t*1.4*taille; bp[i*3+2]=b.z+b.vz*b.t; }
      bg.attributes.position.needsUpdate=true;
      const fu=on && (jour||fumeeJour);
      for(const f of fumees){ f.t+=dt; if(f.t>9) f.t=0; const k=f.t/9; f.s.position.set(Math.sin(f.t*0.7)*0.4+k*1.5,0.8*taille+k*9,Math.cos(f.t*0.5)*0.3); f.s.scale.setScalar(0.6+k*4); f.s.material.opacity=fu?(1-k)*0.28:0; }
    } };
}

// ---- flamme de torche : une goutte de feu qui vacille au bout du baton, quelques etincelles, une lumiere ----
const TEX_GOUTTE=(()=>{ const c=document.createElement('canvas'); c.width=64; c.height=128; const x=c.getContext('2d'); x.filter='blur(3.5px)';
  const g=x.createLinearGradient(0,6,0,122); g.addColorStop(0,'rgba(255,255,255,0.0)'); g.addColorStop(0.35,'rgba(255,255,255,0.7)'); g.addColorStop(1,'rgba(255,255,255,1)');
  x.fillStyle=g; x.beginPath(); x.moveTo(32,5); x.bezierCurveTo(40,34,58,62,52,92); x.bezierCurveTo(48,114,38,122,32,122); x.bezierCurveTo(26,122,16,114,12,92); x.bezierCurveTo(6,62,24,34,32,5); x.fill();
  const t=new THREE.CanvasTexture(c); t.colorSpace=THREE.SRGBColorSpace; return t; })();
export function flammeTorche(parent,taille=1){
  const g=new THREE.Group(); parent.add(g);
  const H0=0.30*taille, W0=0.15*taille;
  const couches=[[0xff4a0a,1.0,1.0,0.0],[0xff9a2a,0.72,0.78,0.012],[0xfff1b0,0.44,0.52,0.02]].map(([col,w,h,dy])=>{
    const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:TEX_GOUTTE,color:col,blending:THREE.AdditiveBlending,depthWrite:false,transparent:true,fog:false}));
    sp.center.set(0.5,0.1); g.add(sp); return {sp,w,h,dy}; });
  const NB=10, bp=new Float32Array(NB*3), bv=[]; for(let i=0;i<NB;i++) bv.push({t:Math.random(),x:0,z:0});
  const bg=new THREE.BufferGeometry(); bg.setAttribute('position',new THREE.BufferAttribute(bp,3));
  const etin=new THREE.Points(bg,new THREE.PointsMaterial({fog:false,map:TEX_POINT,color:0xffb060,size:0.012*taille+0.004,blending:THREE.AdditiveBlending,transparent:true,depthWrite:false})); etin.frustumCulled=false; g.add(etin);
  const lum=new THREE.PointLight(0xff9040,0,24,1.8); lum.position.y=0.12*taille; g.add(lum);
  return { g, lum, maj(dt,t,on){
    g.visible=on; if(!on) return;
    couches.forEach(({sp,w,h,dy},i)=>{ const f=1+Math.sin(t*17+i*2.1)*0.07+Math.sin(t*31+i)*0.04, hh=1+Math.sin(t*13.7+i*1.7)*0.13+Math.sin(t*27.3+i)*0.06;
      sp.scale.set(W0*w*f,H0*h*hh,1); sp.position.set(Math.sin(t*9+i*1.3)*0.012*taille,dy*taille,0); });
    for(let i=0;i<NB;i++){ const b=bv[i]; b.t+=dt*0.9; if(b.t>1){ b.t=0; b.x=(Math.random()-0.5)*0.05; b.z=(Math.random()-0.5)*0.05; }
      bp[i*3]=(b.x+Math.sin(t*4+i)*0.02*b.t)*taille; bp[i*3+1]=(0.12+b.t*0.32)*taille; bp[i*3+2]=b.z*taille; }
    bg.attributes.position.needsUpdate=true;
  } };
}

// ---- empreintes dans la neige : instances multipliees sur le sol, que la neige qui tombe recouvre peu a peu ----
export function empreintes(scene,H,vie=240,surChemin=()=>false){
  const N=2200, c=document.createElement('canvas'); c.width=32; c.height=64; const x=c.getContext('2d');
  x.fillStyle='#fff'; x.fillRect(0,0,32,64); x.filter='blur(2.5px)'; x.fillStyle='#a3a8b2';
  x.beginPath(); x.ellipse(16,22,9,15,0,0,6.29); x.fill(); x.beginPath(); x.ellipse(16,51,7.5,8,0,0,6.29); x.fill();
  const tex=new THREE.CanvasTexture(c); tex.colorSpace=THREE.SRGBColorSpace;
  const geo=new THREE.PlaneGeometry(0.2,0.36); geo.rotateX(-Math.PI/2);
  const mat=new THREE.MeshBasicMaterial({map:tex,blending:THREE.MultiplyBlending,premultipliedAlpha:true,transparent:true,depthWrite:false,fog:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-4});
  mat.onBeforeCompile=sh=>{ sh.fragmentShader=sh.fragmentShader.replace('#include <color_fragment>','').replace('#include <map_fragment>',`#include <map_fragment>
    #if defined(USE_COLOR) || defined(USE_INSTANCING_COLOR)
      diffuseColor.rgb=mix(vec3(1.0),diffuseColor.rgb,vColor.r);
    #endif`); };
  const im=new THREE.InstancedMesh(geo,mat,N); im.frustumCulled=false; im.renderOrder=1; scene.add(im);
  const Z=new THREE.Matrix4().makeScale(0,0,0), col=new THREE.Color(0,0,0); const nes=new Float32Array(N).fill(-1e9);
  for(let i=0;i<N;i++){ im.setMatrixAt(i,Z); im.setColorAt(i,col); }
  const der=new Map(); let k=0, horloge=0, tm=0; const M=new THREE.Matrix4(), Q=new THREE.Quaternion(), P=new THREE.Vector3(), S=new THREE.Vector3(1,1,1), E=new THREE.Euler();
  function poser(x,z,ry,f){ P.set(x,H(x,z)+0.035,z); E.set(0,ry,0); Q.setFromEuler(E); S.setScalar(f); M.compose(P,Q,S); im.setMatrixAt(k,M); nes[k]=horloge; im.setColorAt(k,col.setRGB(1,1,1)); k=(k+1)%N; im.instanceMatrix.needsUpdate=true; im.instanceColor.needsUpdate=true; }
  return {
    pas(id,x,z,taille=1){ const d=der.get(id); if(!d){ der.set(id,{x,z,cote:1}); return; }
      const dx=x-d.x, dz=z-d.z, l=Math.hypot(dx,dz); if(l>6){ d.x=x; d.z=z; return; } if(l<0.62*taille) return;
      const ux=dx/l, uz=dz/l; d.cote=-d.cote; d.x=x; d.z=z; if(surChemin(x,z)) return;
      poser(x+uz*0.11*d.cote, z-ux*0.11*d.cote, Math.atan2(-dx,-dz), taille); },
    maj(dt){ horloge+=dt; tm-=dt; if(tm>0) return; tm=0.4;
      for(let i=0;i<N;i++){ const a=(horloge-nes[i])/vie; im.setColorAt(i,col.setRGB(a>=1?0:Math.pow(1-a,0.7),0,0)); }
      im.instanceColor.needsUpdate=true; }
  };
}

// ---- fumee seule (tuyau de poele) : un filet qui monte et se couche dans le vent ----
export function fumee(scene,pos){
  const g=new THREE.Group(); g.position.copy(pos); scene.add(g); const L=[];
  for(let i=0;i<14;i++){ const s=new THREE.Sprite(new THREE.SpriteMaterial({fog:false,map:TEX_FUMEE,transparent:true,depthWrite:false,opacity:0})); g.add(s); L.push({s,t:i*0.6}); }
  return { maj(dt,jour){ for(const f of L){ f.t+=dt; if(f.t>8.4) f.t=0; const k=f.t/8.4;
    f.s.position.set(k*k*3.2+Math.sin(f.t*0.9)*0.15, k*5.5, Math.cos(f.t*0.6)*0.2+k*0.8); f.s.scale.setScalar(0.35+k*2.6);
    f.s.material.color.set(jour?0xd9d9d4:0x5d6472); f.s.material.opacity=Math.min(1,f.t*2)*(1-k)*(jour?0.32:0.22); } } };
}

// ---- ciel : degrade, lune et halo, etoiles qui scintillent, nuages en bandes ----
export function ciel(scene){
  const U={a:{value:new THREE.Color()},b:{value:new THREE.Color()},et:{value:1},nuit:{value:1},
    lune:{value:new THREE.Vector3(-0.35,0.55,0.75).normalize()},soleil:{value:new THREE.Vector3(-0.5,0.35,-0.6).normalize()},cSoleil:{value:new THREE.Color(0xffd9a0)},uTemps:TEMPS};
  const m=new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,uniforms:U,
    vertexShader:'varying vec3 p; void main(){ p=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }',
    fragmentShader:`varying vec3 p; uniform vec3 a,b,lune,soleil,cSoleil; uniform float et,nuit,uTemps;
      float h(vec2 q){ return fract(sin(dot(q,vec2(12.9898,78.233)))*43758.5453); }
      float n(vec2 q){ vec2 i=floor(q),f=fract(q); f=f*f*(3.0-2.0*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y); }
      void main(){ vec3 d=normalize(p); float y=clamp((d.y+0.06)/0.6,0.0,1.0);
        vec3 c=mix(a,b,pow(y,0.65));
        // etoiles
        vec2 g=floor(d.xz/(d.y+1.2)*420.0); float s=step(0.9975,h(g))*(0.6+0.4*sin(uTemps*2.0+h(g+3.0)*30.0));
        c+=s*et*smoothstep(0.05,0.4,d.y)*vec3(0.9,0.95,1.0);
        // lune et halo
        float dl=dot(d,lune); c+=nuit*(smoothstep(0.9993,0.9996,dl)*vec3(1.0,0.97,0.88)*1.6 + pow(max(dl,0.0),60.0)*vec3(0.35,0.45,0.65)*0.5);
        // soleil et halo
        float ds=dot(d,soleil); c+=(1.0-nuit)*(smoothstep(0.9990,0.9994,ds)*cSoleil*3.0 + pow(max(ds,0.0),12.0)*cSoleil*0.45);
        // nuages en bandes, bas sur l'horizon
        vec2 q=d.xz/(d.y+0.25)*1.4+vec2(uTemps*0.004,0.0); float nu=n(q)*0.6+n(q*2.3)*0.3+n(q*5.1)*0.1;
        float bande=smoothstep(0.02,0.12,d.y)*smoothstep(0.45,0.18,d.y);
        vec3 cn=mix(vec3(0.08,0.10,0.16),mix(a,vec3(1.0,0.86,0.72),0.35),1.0-nuit);
        c=mix(c,cn,smoothstep(0.55,0.8,nu)*bande*0.75);
        gl_FragColor=vec4(c,1.0); }`});
  const me=new THREE.Mesh(new THREE.SphereGeometry(2600,32,20),m); me.frustumCulled=false; scene.add(me);
  return {U,me};
}

// ---- post-traitement : halo des lumieres, etalonnage, vignettage, grain ----
const ETALON={ uniforms:{tDiffuse:{value:null},uTemps:TEMPS,uVig:{value:0.42},uGrain:{value:0.035},uOmbre:{value:new THREE.Color(0x1d2a3a)},uLeve:{value:0.06},uSat:{value:1.06}},
  vertexShader:'varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }',
  fragmentShader:`uniform sampler2D tDiffuse; uniform float uTemps,uVig,uGrain,uLeve,uSat; uniform vec3 uOmbre; varying vec2 vUv;
    float h(vec2 q){ return fract(sin(dot(q,vec2(12.9898,78.233)))*43758.5453); }
    void main(){ vec4 t=texture2D(tDiffuse,vUv); vec3 c=t.rgb;
      float l=dot(c,vec3(0.2126,0.7152,0.0722)); c=mix(vec3(l),c,uSat);
      c+=uOmbre*uLeve*(1.0-smoothstep(0.0,0.35,l));            // ombres teintees, jamais noires
      float v=smoothstep(0.85,0.2,distance(vUv,vec2(0.5))); c*=mix(1.0-uVig,1.0,v);
      c+=(h(vUv*vec2(1920.0,1080.0)+fract(uTemps)*91.0)-0.5)*uGrain*max(l,0.05);
      gl_FragColor=vec4(c,t.a); }`};
// ---- "graphismes+" : le web n'a pas acces a DLSS (c'est un SDK DirectX/Vulkan), on s'en approche par post-traitement ----
// niveau 0 = comme avant ; 1 = anti-crenelage MSAA x4 + netteté ; 2 = + occlusion ambiante (GTAO : les recoins, le pied des arbres et des cabanes s'assombrissent)
class GtaoSansVoiles extends GTAOPass{
  overrideVisibility(){ const c=this._visibilityCache; this.scene.traverse(o=>{ c.set(o,o.visible); if(o.isPoints||o.isLine||o.isSprite||(o.material&&!Array.isArray(o.material)&&(o.material.transparent||o.material.depthWrite===false))) o.visible=false; }); }
}
const NETTE={ uniforms:{tDiffuse:{value:null},uPas:{value:new THREE.Vector2(1/1920,1/1080)},uForce:{value:0.28}},
  vertexShader:'varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }',
  fragmentShader:`uniform sampler2D tDiffuse; uniform vec2 uPas; uniform float uForce; varying vec2 vUv;
    // netteté adaptative (CAS simplifie) : renforce le detail sans halo sur les contours deja contrastes
    void main(){ vec3 c=texture2D(tDiffuse,vUv).rgb, n=texture2D(tDiffuse,vUv+vec2(0.0,-uPas.y)).rgb, s=texture2D(tDiffuse,vUv+vec2(0.0,uPas.y)).rgb, e=texture2D(tDiffuse,vUv+vec2(uPas.x,0.0)).rgb, w=texture2D(tDiffuse,vUv+vec2(-uPas.x,0.0)).rgb;
      vec3 mn=min(c,min(min(n,s),min(e,w))), mx=max(c,max(max(n,s),max(e,w)));
      vec3 amp=sqrt(clamp(min(mn,1.0-mx)/max(mx,vec3(0.001)),0.0,1.0));
      vec3 k=-amp*mix(0.07,0.2,uForce*3.0);
      vec3 r=(c+(n+s+e+w)*k)/(1.0+4.0*k);
      gl_FragColor=vec4(clamp(r,0.0,1.0),1.0); }`};
export function postprod(renderer,scene,cam){
  const comp=new EffectComposer(renderer);
  comp.addPass(new RenderPass(scene,cam));
  const gtao=new GtaoSansVoiles(scene,cam,innerWidth,innerHeight); gtao.enabled=false;
  gtao.updateGtaoMaterial({radius:1.6,distanceExponent:1.6,thickness:1.2,scale:1.1,samples:12,distanceFallOff:1.0,screenSpaceRadius:false});
  gtao.updatePdMaterial({lumaPhi:10,depthPhi:2,normalPhi:3,radius:5,radiusExponent:1,rings:2,samples:12}); gtao.blendIntensity=0.85;
  comp.addPass(gtao);
  // garde-fou : un seul pixel NaN ou infini dans l'image HDR devient, apres le flou du bloom, un grand carre noir
  comp.addPass(new ShaderPass({uniforms:{tDiffuse:{value:null}},
    vertexShader:'varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }',
    fragmentShader:`uniform sampler2D tDiffuse; varying vec2 vUv;
      bool mauvais(vec3 c){ return any(isnan(c)) || any(isinf(c)) || !(c.r<6.0e4 && c.g<6.0e4 && c.b<6.0e4 && c.r>-1.0 && c.g>-1.0 && c.b>-1.0); }
      void main(){ vec4 c=texture2D(tDiffuse,vUv); if(mauvais(c.rgb)) c=vec4(0.0,0.0,0.0,1.0); c.rgb=min(c.rgb,vec3(40.0)); gl_FragColor=c; }`}));
  const bloom=new UnrealBloomPass(new THREE.Vector2(innerWidth,innerHeight),0.6,0.55,0.85); comp.addPass(bloom);
  const etalon=new ShaderPass(ETALON); comp.addPass(etalon);
  comp.addPass(new OutputPass());
  const nette=new ShaderPass(NETTE); nette.enabled=false; comp.addPass(nette);
  const maj=()=>{ const px=renderer.getPixelRatio(); nette.uniforms.uPas.value.set(1/(innerWidth*px),1/(innerHeight*px)); };
  addEventListener('resize',()=>{ comp.setSize(innerWidth,innerHeight); maj(); });
  const res={comp,bloom,etalon,gtao,nette,niveau:0,
    regler(n){ res.niveau=n; const ms=n>=1?Math.min(4,renderer.capabilities.maxSamples||0):0;
      for(const rt of [comp.renderTarget1,comp.renderTarget2]){ if(rt.samples!==ms){ rt.samples=ms; rt.dispose(); } }
      nette.enabled=n>=1; gtao.enabled=n>=2; maj(); } };
  return res;
}
