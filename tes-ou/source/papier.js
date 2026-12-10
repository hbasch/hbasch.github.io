// Version téléphone : un théâtre de papier. Chaque objet est une carte imprimée à partir du modèle Blender.
import * as THREE from 'three';
import { U, COMMUN, TAILLE, nuee, TOUFFE, carteSol, guirlandes, LUM, halos, M_FEUILLE } from './rendu.js';
import { RAYON } from './plan.js';
let atlas, FICHES; const COUL = ['#e4472f', '#2e6fd0', '#f0b429', '#2c9a68', '#9450b8', '#ee7fa8'];
const V_COL = (c) => Math.max(0, COUL.indexOf(c));
export function lireCartes(img, fiches) { atlas = new THREE.Texture(img); atlas.colorSpace = THREE.NoColorSpace; atlas.flipY = false; atlas.generateMipmaps = true; atlas.minFilter = THREE.LinearMipmapLinearFilter; atlas.anisotropy = 4; atlas.needsUpdate = true; FICHES = fiches; UC.uAtlas.value = atlas; return img; }
const UC = { ...U, uAtlas: { value: null } };
const CALQUE = /* glsl */`
float calque(vec3 p,float d){float f=voile(p,d);float s=f*5.;return (floor(s)+smoothstep(.35,.65,fract(s)))/5.;}
vec3 papier(vec3 d){float a=atan(d.x,d.z),y=d.y;vec3 c=uHaut*1.25;float b[4];b[0]=.62;b[1]=.40;b[2]=.22;b[3]=.07;for(int i=0;i<4;i++){float k=float(i);float l=b[i]+.035*sin(a*(5.+k*2.)+k*2.1)+.02*sin(a*(11.+k*3.)+k);vec3 q=brume(normalize(vec3(d.x,b[i]-.12,d.z)));q=mix(q,vec3(1.),.05*k);float o=smoothstep(l+.05,l,y);c=mix(c,c*.86,o*step(l,y));c=mix(c,q,step(y,l));c=mix(c,vec3(.97),step(y,l)*step(l-.006,y)*.75);}return c;}`;
const CARTE_V = /* glsl */`attribute vec4 aP; attribute vec4 aR; attribute vec3 aD; uniform float uT; varying vec2 vU; varying vec3 vP; varying float vH;
void main(){vec2 v=cameraPosition.xz-aP.xz;float a=aD.z>-9.?aD.z:atan(v.x,v.y)+sin(uT*.7+aP.x)*.03;float c=cos(a),s=sin(a);vec3 p=vec3(position.x*aD.x,(position.y+.5)*aD.y,0.);p.x+=sin(uT*1.3+aP.z*2.)*.006*p.y*p.y/(1.+p.y*.3);p=vec3(p.x*c,p.y+aP.y,-p.x*s)+vec3(aP.x,0.,aP.z);vP=p;vH=position.y+.5;vU=aR.xy+vec2((aP.w<0.?1.-uv.x:uv.x),1.-uv.y)*aR.zw;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`;
const CARTE_F = COMMUN + CALQUE + /* glsl */`uniform sampler2D uAtlas; varying vec2 vU; varying vec3 vP; varying float vH;
void main(){vec4 t=texture2D(uAtlas,vU);if(t.a<.5)discard;vec3 b=pow(t.rgb,vec3(2.2));vec3 v=vP-cameraPosition;float d=length(v);v/=d;vec3 c=b*(vec3(.80,.82,.90)+uChaud*.22+lampes(vP,vec3(0.,1.,0.),1.)*.22)*(.82+.18*smoothstep(0.,.25,vH));c=mix(c,brume(v),calque(vP,d));gl_FragColor=vec4(c,1.);
#include <colorspace_fragment>
}`;
const M_CARTE = new THREE.ShaderMaterial({ uniforms: UC, side: THREE.DoubleSide, vertexShader: CARTE_V, fragmentShader: CARTE_F });
const EAU_V = `varying vec3 vP; void main(){vec4 p=modelMatrix*vec4(position,1.);vP=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}`;
const M_SOLP = new THREE.ShaderMaterial({ uniforms: U, vertexShader: EAU_V, fragmentShader: COMMUN + CALQUE + /* glsl */`varying vec3 vP; uniform sampler2D uCarte;
void main(){vec3 v=vP-cameraPosition;float d=length(v);v/=d;vec2 q=vP.xz;vec3 m=texture2D(uCarte,q/${TAILLE.toFixed(1)}+.5).rgb;vec3 mo=texture2D(uCarte,(q+vec2(.22,-.22))/${TAILLE.toFixed(1)}+.5).rgb;
float on=(bruit(q*1.1)-.5)*.22,fi=bruit(q*vec2(38.,9.))*.5+bruit(q*vec2(7.,31.))*.5;float e=m.r+on;vec3 ve=mix(vec3(.20,.42,.24),vec3(.28,.50,.26),step(.52,bruit(q*.33)));ve=mix(ve,vec3(.36,.56,.28),step(.72,bruit(q*.27+20.)));
vec3 kr=vec3(.62,.47,.33);vec2 g=fract(q*1.5)-.5;kr=mix(kr,vec3(.74,.60,.45),step(length(g+vec2(alea(floor(q*1.5))-.5)*.5),.2));
vec3 b=mix(ve*(1.-.25*smoothstep(.36,.5,mo.r+on)),kr,step(.5,e));b=mix(b,vec3(.92),step(.45,e)*step(e,.5));b*=.9+.16*fi;vec3 c=b*(vec3(.80,.82,.9)+uChaud*.2+lampes(vP,vec3(0.,1.,0.),1.)*.3)*mix(.55,1.,step(.72,m.g));c=mix(c,brume(v),calque(vP,d));gl_FragColor=vec4(c,1.);
#include <colorspace_fragment>
}` });
const M_CIELP = new THREE.ShaderMaterial({ uniforms: U, side: THREE.BackSide, depthWrite: false, vertexShader: `varying vec3 vD; void main(){vD=position;gl_Position=projectionMatrix*viewMatrix*vec4(position+cameraPosition,1.);}`, fragmentShader: COMMUN + CALQUE + `varying vec3 vD; void main(){vec3 d=normalize(vD);vec3 c=papier(d);c*=.96+.06*bruit(d.xy*160.);gl_FragColor=vec4(c,1.);
#include <colorspace_fragment>
}` });
const M_HERBEP = new THREE.ShaderMaterial({ uniforms: { ...U, uS: { value: 18 } }, side: THREE.DoubleSide, vertexShader: COMMUN + /* glsl */`attribute vec4 aO; uniform sampler2D uCarte; uniform float uS; varying vec3 vC; varying vec3 vP;
void main(){vec2 w=cameraPosition.xz+mod(aO.xy-cameraPosition.xz+uS*.5,uS)-uS*.5;vec3 m=texture2D(uCarte,w/${TAILLE.toFixed(1)}+.5).rgb;float h=.45*(1.-step(.16,m.r))*step(.7,m.g)*(.6+.6*aO.w);if(h<.05)w+=vec2(0.,900.);float a=aO.z*6.28,c=cos(a),s=sin(a);vec3 p=position*vec3(2.2,h,2.2);p.xz=mat2(c,s,-s,c)*p.xz;p.x+=.03*sin(uT*1.4+w.x)*position.y;vP=vec3(w.x,0.,w.y)+p;vC=mix(vec3(.16,.36,.20),vec3(.42,.62,.30),aO.w);gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.);}`,
  fragmentShader: COMMUN + CALQUE + `varying vec3 vC,vP; void main(){vec3 v=vP-cameraPosition;float d=length(v);gl_FragColor=vec4(mix(vC*1.0,brume(v/d),calque(vP,d)),1.);
#include <colorspace_fragment>
}` });

const QUAD = new THREE.PlaneGeometry(1, 1);
class Cartes { // toutes les cartes d'un lieu en un seul affichage : très léger
  constructor(n) { const g = this.g = new THREE.InstancedBufferGeometry(); g.index = QUAD.index; g.attributes.position = QUAD.attributes.position; g.attributes.uv = QUAD.attributes.uv; this.P = new THREE.InstancedBufferAttribute(new Float32Array(n * 4), 4); this.R = new THREE.InstancedBufferAttribute(new Float32Array(n * 4), 4); this.D = new THREE.InstancedBufferAttribute(new Float32Array(n * 3), 3); g.setAttribute('aP', this.P); g.setAttribute('aR', this.R); g.setAttribute('aD', this.D); g.instanceCount = 0; this.mesh = new THREE.Mesh(g, M_CARTE); this.mesh.frustumCulled = false; }
  ajouter(nom, x, y, z, e = 1, rot = -99) { const i = this.g.instanceCount++; this.placer(i, x, y, z); this.changer(i, nom, e, rot); return i; }
  placer(i, x, y, z, miroir) { this.P.setXYZW(i, x, y, z, miroir ? -1 : 1); this.P.needsUpdate = true; }
  changer(i, nom, e = 1, rot = -99) { const f = FICHES.c[nom]; this.R.setXYZW(i, ...f.r); this.D.setXYZ(i, f.w * e, f.h * e, rot); this.R.needsUpdate = this.D.needsUpdate = true; }
}
export function construire(p, { cloture = true } = {}) {
  const monde = new THREE.Group(), K = new Cartes(700), anims = [], lum = [], hl = []; U.uCarte.value?.dispose(); U.uCarte.value = carteSol(p);
  const ciel = new THREE.Mesh(new THREE.SphereGeometry(30, 32, 20), M_CIELP); ciel.frustumCulled = false; ciel.renderOrder = -1;
  monde.add(ciel, new THREE.Mesh(new THREE.PlaneGeometry(TAILLE + 60, TAILLE + 60).rotateX(-Math.PI / 2), M_SOLP), K.mesh, guirlandes(p, true), nuee(TOUFFE, M_HERBEP, 800, 18), nuee(new THREE.PlaneGeometry(0.14, 0.09), M_FEUILLE, 36));
  for (const o of [...p.reperes, ...p.decors]) {
    const cle = o.cle || o.type, v = Math.floor((o.teinte || 0) * 3), e = cle === 'arbre' ? 0.95 + (o.teinte * 7 % 1) * 0.5 : 1; let nom = { tente: 'tente' + v, stand: 'stand' + v, arbre: 'arbre' + v, manege: 'manege_0', roue: 'roue_0', fontaine: 'fontaine_0' }[cle] || cle;
    if (cle === 'etang') { const f = FICHES.c.etang, g = new THREE.PlaneGeometry(f.w, f.h).rotateX(-Math.PI / 2), m = new THREE.Mesh(g, M_PLAT); const uv = g.attributes.uv; for (let i = 0; i < 4; i++) uv.setXY(i, f.r[0] + uv.getX(i) * f.r[2], f.r[1] + (1 - uv.getY(i)) * f.r[3]); m.position.set(o.x, 0.05, o.z); monde.add(m); for (let i = 0; i < 9; i++) { const a = i * 0.698 + 0.3; K.ajouter('roseaux', o.x + Math.cos(a) * 5, 0, o.z + Math.sin(a) * 5, 0.8 + (i % 3) * 0.2); } continue; }
    const i = K.ajouter(nom, o.x, 0, o.z, e); if (['manege', 'roue', 'fontaine'].includes(cle)) anims.push({ i, cle, n: cle === 'fontaine' ? 3 : 4, x: o.x, z: o.z, r: 0 });
    const c = Math.cos(o.rot), s = Math.sin(o.rot); for (const [x, y, z, r, k, f, h] of LUM[cle] || []) { const q = new THREE.Color(k), a = [o.x + x * c + z * s, y, o.z - x * s + z * c]; lum.push({ p: new THREE.Vector3(...a), r, c: new THREE.Vector3(q.r, q.g, q.b).multiplyScalar(f * 1.5) }); if (h && cle === 'lampe') hl.push([o.x, 3.5, o.z, h, k]); }
  }
  if (cloture) { const R = RAYON + 0.5, n = 91; for (let i = 0; i < n; i++) { const a = i / n * 6.2832; K.ajouter('cloture', Math.cos(a) * R, 0, Math.sin(a) * R, 1, -a - Math.PI / 2); } }
  if (hl.length) monde.add(halos(hl)); let der = -1, tic = 0;
  return { monde, animer(s, x, z) { U.uT.value = s; if (Math.abs(s - der) < 0.12) return; der = s; tic++; // images « à la main », 6 à 8 par seconde
    if (tic % 2) for (const a of anims) if (Math.hypot(a.x - x, a.z - z) < 24) { a.r = (a.r + 1) % a.n; K.changer(a.i, `${a.cle}_${a.r}`); }
    for (const l of lum) l.d = Math.hypot(l.p.x - x, l.p.z - z); lum.sort((a, b) => a.d - b.d); for (let i = 0; i < 8; i++) { const l = lum[i]; if (!l) { U.uLC.value[i].set(0, 0, 0); continue; } U.uL.value[i].set(l.p.x, l.p.y, l.p.z, l.r); U.uLC.value[i].copy(l.c).multiplyScalar(Math.max(0, Math.min(1, ((lum[8]?.d ?? 99) - l.d) / 3))); }
  }, liberer() { monde.traverse((o) => { if (o.geometry && o.geometry !== TOUFFE) o.geometry.dispose(); }); } };
}
const M_PLAT = new THREE.ShaderMaterial({ uniforms: UC, vertexShader: `varying vec2 vU; varying vec3 vP; varying float vH; void main(){vU=uv;vH=1.;vec4 p=modelMatrix*vec4(position,1.);vP=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}`, fragmentShader: CARTE_F });

function etiquette(nom, coul) { const c = document.createElement('canvas'); c.width = 384; c.height = 96; const x = c.getContext('2d'); x.font = '42px Bungee, sans-serif'; x.textAlign = 'center'; const l = Math.min(376, x.measureText(nom).width + 44); x.fillStyle = '#fff'; x.fillRect(192 - l / 2, 8, l, 76); x.fillStyle = coul; x.fillRect(192 - l / 2 + 6, 14, l - 12, 64); x.fillStyle = '#16243b'; x.fillRect(192 - l / 2 + 6, 14, l - 12, 56); x.fillStyle = '#fff'; x.fillText(nom, 192, 57, 350); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; }
export function bonhomme(coul, nom, instr) {
  const g = new THREE.Group(), K = new Cartes(2), n = V_COL(coul), w = new THREE.Vector3(); K.ajouter(`perso${n}_face_0`, 0, 0, 0); K.ajouter('inst' + instr, 0, 0, 0, 0.8); K.mesh.frustumCulled = false; const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: etiquette(nom, coul) })); s.scale.set(1.75, 0.4375, 1); s.position.y = 2.9; s.renderOrder = 8; g.add(s);
  const u = g.userData = { pas: 0, cri: 0, salut: 0, i: instr, etiq: s }; u.instrument = (i) => { u.i = i; }; g.add(K.mesh);
  u.animer = (dt, t, marche, camera) => { // la carte se pose directement dans le monde : le shader la tourne vers la caméra
    u.cri = Math.max(0, u.cri - dt); u.salut = Math.max(0, u.salut - dt); if (marche) u.pas += dt * (marche === 2 ? 7 : 4.5); w.setFromMatrixPosition(g.matrixWorld); const e = g.parent?.scale.x ?? 1; let a = Math.atan2(camera.position.x - w.x, camera.position.z - w.z) - g.rotation.y; a = Math.atan2(Math.sin(a), Math.cos(a)); // 0 : on voit le dos (le personnage regarde vers -Z)
    const cote = Math.abs(a) > 0.8 && Math.abs(a) < 2.35, vue = cote ? 'cote' : Math.abs(a) <= 0.8 ? 'dos' : 'face', pose = u.cri > 0 ? 2 : u.salut > 0 ? (Math.floor(t * 6) % 2 ? 2 : 0) : marche ? Math.floor(u.pas) % 2 : 0, mir = cote ? a > 0 : marche && Math.floor(u.pas / 2) % 2 > 0;
    const y = marche ? (Math.floor(u.pas) % 2) * 0.07 : Math.floor(t * 3 + n) % 2 * 0.015; K.changer(0, `perso${n}_${vue}_${pose}`, e); K.placer(0, w.x, w.y + y, w.z, mir); K.mesh.matrixWorld.identity(); K.mesh.matrixWorldAutoUpdate = false;
    const d = Math.atan2(camera.position.x - w.x, camera.position.z - w.z), main = (vue === 'dos' ? 1 : vue === 'face' ? -1 : mir ? -0.35 : 0.35) * 0.5, av = vue === 'dos' ? -0.04 : 0.04, hi = u.cri > 0 ? 1.45 + Math.sin(t * 22) * 0.05 : 0.5; K.changer(1, 'inst' + u.i, u.cri > 0 ? 1.15 * e : 0.85 * e); K.placer(1, w.x + (Math.cos(d) * main + Math.sin(d) * av) * e, w.y + (y + hi) * e, w.z + (-Math.sin(d) * main + Math.cos(d) * av) * e);
  };
  return g;
}
export function main(coul, i) { const f = FICHES.c['inst' + i], g = new THREE.Group(), q = new THREE.PlaneGeometry(f.w, f.h), uv = q.attributes.uv; for (let k = 0; k < 4; k++) uv.setXY(k, f.r[0] + uv.getX(k) * f.r[2], f.r[1] + (1 - uv.getY(k)) * f.r[3]); g.add(new THREE.Mesh(q, M_PLAT)); g.scale.setScalar(0.3); return g; }
export function vignettes(img) { return Array.from({ length: 6 }, (_, i) => { const r = FICHES.c['inst' + i].r, c = document.createElement('canvas'), w = r[2] * img.width, h = r[3] * img.height, n = c.width = c.height = Math.ceil(Math.max(w, h)); c.getContext('2d').drawImage(img, r[0] * img.width, r[1] * img.height, w, h, (n - w) / 2, (n - h) / 2, w, h); return c.toDataURL(); }); }
