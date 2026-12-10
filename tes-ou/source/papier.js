// Version téléphone : un théâtre de papier. Chaque objet est une carte imprimée à partir du modèle Blender.
import * as THREE from 'three';
import { U, COMMUN, DESSIN, TAILLE, nuee, TOUFFE, carteSol, guirlandes, LUM, halos, M_FEUILLE, palette, lueur, SOL_V, RELIEF, poserRelief, grille, corde, pont } from './rendu.js'; export { aube, echelle, corde, pont, grappin, cible } from './rendu.js'; import { L } from './langue.js';
import { RAYON } from './plan.js';
const FICHES = {}, chargees = {}; let lieuCourant; const COUL = ['#e4472f', '#2e6fd0', '#f0b429', '#2c9a68', '#9450b8', '#ee7fa8'];
const V_COL = (c) => Math.max(0, COUL.indexOf(c));
const tex = (img) => { const t = new THREE.Texture(img); t.colorSpace = THREE.NoColorSpace; t.flipY = false; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; t.anisotropy = 4; t.needsUpdate = true; return t; };
const UC = { ...U, uAtlas: { value: null }, uAtlas2: { value: null } };
async function planche(n) { return chargees[n] ||= (async () => { const [f, b] = await Promise.all([fetch(`papier_${n}.json`).then((r) => r.json()), fetch(`papier_${n}.webp`).then((r) => r.blob())]); return { f: f.c, img: await createImageBitmap(b) }; })(); }
// Planche commune (joueurs, objets, Contrôleur), puis celle du lieu choisi : le téléphone ne charge que ce qu'il montre.
export async function commencer(noms) { const { f, img } = await planche('commun'); Object.assign(FICHES, f); UC.uAtlas.value = tex(img); const r = {}; for (const n of noms) r[n] = vignette(f[n].r, img); return r; }
export async function charger(monde) { if (lieuCourant === monde) return; const p = await planche(monde); for (const [n, c] of Object.entries(p.f)) FICHES[n] = { ...c, r: [c.r[0] + 2, ...c.r.slice(1)] }; UC.uAtlas2.value?.dispose(); UC.uAtlas2.value = tex(p.img); lieuCourant = monde; }
const LIRE = `uniform sampler2D uAtlas,uAtlas2; vec4 lire(vec2 u){return u.x>1.5?texture2D(uAtlas2,u-vec2(2.,0.)):texture2D(uAtlas,u);}`;
const CALQUE = /* glsl */`
float calque(vec3 p,float d){float f=voile(p,d);float s=f*5.;return (floor(s)+smoothstep(.35,.65,fract(s)))/5.;}
vec3 papier(vec3 d){float a=atan(d.x,d.z),y=d.y;vec3 c=uHaut*1.25;float b[4];b[0]=.62;b[1]=.40;b[2]=.22;b[3]=.07;for(int i=0;i<4;i++){float k=float(i);float l=b[i]+.035*sin(a*(5.+k*2.)+k*2.1)+.02*sin(a*(11.+k*3.)+k);vec3 q=brume(normalize(vec3(d.x,b[i]-.12,d.z)));q=mix(q,vec3(1.),.05*k);float o=smoothstep(l+.05,l,y);c=mix(c,c*.86,o*step(l,y));c=mix(c,q,step(y,l));c=mix(c,vec3(.97),step(y,l)*step(l-.006,y)*.75);}return c;}`;
const CARTE_V = /* glsl */`attribute vec4 aP; attribute vec4 aR; attribute vec3 aD; uniform float uT; varying vec2 vU; varying vec3 vP; varying float vH;
void main(){vec2 v=cameraPosition.xz-aP.xz;float a=aD.z>-9.?aD.z:atan(v.x,v.y)+sin(uT*.7+aP.x)*.03;float c=cos(a),s=sin(a);vec3 p=vec3(position.x*aD.x,(position.y+.5)*aD.y,0.);p.x+=sin(uT*1.3+aP.z*2.)*.006*p.y*p.y/(1.+p.y*.3);p=vec3(p.x*c,p.y+aP.y,-p.x*s)+vec3(aP.x,0.,aP.z);vP=p;vH=position.y+.5;vU=aR.xy+vec2((aP.w<0.?1.-uv.x:uv.x),1.-uv.y)*aR.zw;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`;
const CARTE_F = COMMUN + DESSIN + CALQUE + LIRE + /* glsl */`varying vec2 vU; varying vec3 vP; varying float vH;
void main(){vec4 t=lire(vU);if(t.a<.5)discard;vec3 b=pow(t.rgb,vec3(2.2));vec3 v=vP-cameraPosition;float d=length(v);v/=d;vec3 c=b*(vec3(.80,.82,.90)+uChaud*.22+lampes(vP,vec3(0.,1.,0.),1.)*.22)*(.82+.18*smoothstep(0.,.25,vH));c=mix(c,brume(v),calque(vP,d));gl_FragColor=vec4(c,1.);
#include <colorspace_fragment>
}`;
const M_CARTE = new THREE.ShaderMaterial({ uniforms: UC, side: THREE.DoubleSide, vertexShader: CARTE_V, fragmentShader: CARTE_F });
const M_FANT = new THREE.ShaderMaterial({ uniforms: UC, side: THREE.DoubleSide, vertexShader: CARTE_V, fragmentShader: CARTE_F.replace('if(t.a<.5)discard;', 'if(t.a<.5||trame(.5)<.5)discard;t.rgb=mix(t.rgb,vec3(.85,.92,1.),.75);') });
const EAU_V = `varying vec3 vP; void main(){vec4 p=modelMatrix*vec4(position,1.);vP=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}`;
const M_SOLP = new THREE.ShaderMaterial({ uniforms: U, vertexShader: SOL_V, fragmentShader: COMMUN + DESSIN + CALQUE + /* glsl */`varying vec3 vP,vN; varying float vF; uniform sampler2D uCarte;
void main(){vec3 v=vP-cameraPosition;float d=length(v);v/=d;vec2 q=vP.xz;vec3 m=texture2D(uCarte,q/${TAILLE.toFixed(1)}+.5).rgb;vec3 mo=texture2D(uCarte,(q+vec2(.22,-.22))/${TAILLE.toFixed(1)}+.5).rgb;
float on=(bruit(q*1.1)-.5)*.22,fi=bruit(q*vec2(38.,9.))*.5+bruit(q*vec2(7.,31.))*.5;float e=m.r+on;vec3 ve=mix(uSC[0],uSC[1],step(.52,bruit(q*.33)));ve=mix(ve,uSC[2],step(.74,bruit(q*.27+20.)));
vec3 kr=uSC[3]*1.1;vec2 g=fract(q*1.5)-.5;kr=mix(kr,uSC[4],step(length(g+vec2(alea(floor(q*1.5))-.5)*.5),.2));
vec3 b=mix(ve*(1.-.25*smoothstep(.36,.5,mo.r+on)),kr,step(.5,e));b=mix(b,vec3(.92),step(.45,e)*step(e,.5));vec3 no=normalize(vN);float rai=(1.-no.y)*2.1+on*.5;float ba=vP.y*1.3+bruit(q*.35)*2.2;vec3 ro=mix(uSC[3],uOmbre*.8,.42)*(mod(floor(ba),2.)<.5?1.15:.85);ro=mix(ro,vec3(.9),smoothstep(.05,.02,min(fract(ba),1.-fract(ba)))*.5);b=mix(b,ro,step(.5,rai));b=mix(b,vec3(.95),smoothstep(.08,.05,abs(rai-.5)));b*=.6+.4*smoothstep(9.,1.,vF);b*=.9+.16*fi;vec3 c=b*(.84+.16*step(.0,dot(no,uSol)))*(vec3(.80,.82,.9)+uChaud*.2+lampes(vP,vec3(0.,1.,0.),1.)*.3)*mix(.55,1.,step(.72,m.g));c=enfume(c,vP,v,vF,d);c=mix(c,brume(v),calque(vP,d));gl_FragColor=vec4(c,1.);
#include <colorspace_fragment>
}` });
const M_CIELP = new THREE.ShaderMaterial({ uniforms: U, side: THREE.BackSide, depthWrite: false, vertexShader: `varying vec3 vD; void main(){vD=position;gl_Position=projectionMatrix*viewMatrix*vec4(position+cameraPosition,1.);}`, fragmentShader: COMMUN + DESSIN + CALQUE + `varying vec3 vD; void main(){vec3 d=normalize(vD);vec3 c=papier(d);c*=.96+.06*bruit(d.xy*160.);gl_FragColor=vec4(c,1.);
#include <colorspace_fragment>
}` });
const M_HERBEP = new THREE.ShaderMaterial({ uniforms: { ...U, uS: { value: 18 } }, side: THREE.DoubleSide, vertexShader: COMMUN + RELIEF + /* glsl */`attribute vec4 aO; uniform sampler2D uCarte; uniform float uS; varying vec3 vC; varying vec3 vP;
void main(){vec2 w=cameraPosition.xz+mod(aO.xy-cameraPosition.xz+uS*.5,uS)-uS*.5;vec3 m=texture2D(uCarte,w/${TAILLE.toFixed(1)}+.5).rgb;float h=.45*(1.-step(.16,m.r))*step(.7,m.g)*(.6+.6*aO.w);vec2 h2=haut2(w);float hy=h2.x;if(h2.y-h2.x>.5||abs(haut(w+vec2(.45,0.))-hy)+abs(haut(w+vec2(0.,.45))-hy)>.38)h=0.;if(h<.05)w+=vec2(0.,900.);float a=aO.z*6.28,c=cos(a),s=sin(a);vec3 p=position*vec3(2.2,h,2.2);p.xz=mat2(c,s,-s,c)*p.xz;p.x+=.03*sin(uT*1.4+w.x)*position.y;vP=vec3(w.x,hy,w.y)+p;vC=mix(uSC[0]*.75,uSC[1]*1.1,aO.w);gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.);}`,
  fragmentShader: COMMUN + DESSIN + CALQUE + `varying vec3 vC,vP; void main(){vec3 v=vP-cameraPosition;float d=length(v);gl_FragColor=vec4(mix(vC*1.0,brume(v/d),calque(vP,d)),1.);
#include <colorspace_fragment>
}` });

const QUAD = new THREE.PlaneGeometry(1, 1);
class Cartes { // toutes les cartes d'un lieu en un seul affichage : très léger
  constructor(n) { const g = this.g = new THREE.InstancedBufferGeometry(); g.index = QUAD.index; g.attributes.position = QUAD.attributes.position; g.attributes.uv = QUAD.attributes.uv; this.P = new THREE.InstancedBufferAttribute(new Float32Array(n * 4), 4); this.R = new THREE.InstancedBufferAttribute(new Float32Array(n * 4), 4); this.D = new THREE.InstancedBufferAttribute(new Float32Array(n * 3), 3); g.setAttribute('aP', this.P); g.setAttribute('aR', this.R); g.setAttribute('aD', this.D); g.instanceCount = 0; this.mesh = new THREE.Mesh(g, M_CARTE); this.mesh.frustumCulled = false; }
  ajouter(nom, x, y, z, e = 1, rot = -99) { const i = this.g.instanceCount++; this.placer(i, x, y, z); this.changer(i, nom, e, rot); return i; }
  placer(i, x, y, z, miroir) { this.P.setXYZW(i, x, y, z, miroir ? -1 : 1); this.P.needsUpdate = true; }
  changer(i, nom, e = 1, rot = -99) { const f = FICHES[nom]; this.R.setXYZW(i, ...f.r); this.D.setXYZ(i, f.w * e, f.h * e, rot); this.R.needsUpdate = this.D.needsUpdate = true; }
}
export function construire(p, { cloture = true } = {}) {
  const monde = new THREE.Group(), K = new Cartes(1500), anims = [], lum = [], hl = [], ab = p.monde === 'abysse', w = { monde }; palette(p.monde || 'foire'); U.uCarte.value?.dispose(); U.uCarte.value = carteSol(p); poserRelief(p); const H = p.HC ?? p.H ?? (() => 0);
  const ciel = new THREE.Mesh(new THREE.SphereGeometry(30, 32, 20), M_CIELP); ciel.frustumCulled = false; ciel.renderOrder = -1;
  const pres = grille(M_SOLP, 150), large = grille(M_SOLP, 200, 1.2); large.visible = false; w.clair = () => { pres.visible = false; large.visible = true; }; monde.add(ciel, pres, large, K.mesh, nuee(TOUFFE, M_HERBEP, 800, 18), nuee(ab ? new THREE.IcosahedronGeometry(0.07, 1) : new THREE.PlaneGeometry(0.14, 0.09), M_FEUILLE, 36)); if (!ab) monde.add(guirlandes(p, true));
  for (const o of [...p.reperes, ...p.decors]) {
    const cle = o.cle || o.type, v = Math.floor((o.teinte || 0) * 3), e = ['arbre', 'corail', 'algues'].includes(cle) ? 0.95 + (o.teinte * 7 % 1) * 0.5 : 1; let nom = { tente: 'tente' + v, stand: 'stand' + v, arbre: 'arbre' + v, manege: 'manege_0', roue: 'roue_0', fontaine: 'fontaine_0', corail: 'corail' + v, source: 'source_0', machine: 'machine_0' }[cle] || cle;
    if (cle === 'etang') { const f = FICHES.etang, g = new THREE.PlaneGeometry(f.w, f.h).rotateX(-Math.PI / 2), m = new THREE.Mesh(g, M_PLAT); const uv = g.attributes.uv; for (let i = 0; i < 4; i++) uv.setXY(i, f.r[0] + uv.getX(i) * f.r[2], f.r[1] + (1 - uv.getY(i)) * f.r[3]); m.position.set(o.x, 0.05 + (o.y0 || 0), o.z); monde.add(m); for (let i = 0; i < 9; i++) { const a = i * 0.698 + 0.3; K.ajouter('roseaux', o.x + Math.cos(a) * 5, o.y0 || 0, o.z + Math.sin(a) * 5, 0.8 + (i % 3) * 0.2); } continue; }
    const i = K.ajouter(nom, o.x, o.y0 || 0, o.z, e); const nA = { manege: 4, roue: 4, fontaine: 3, source: 3 }[cle]; if (nA) anims.push({ i, cle, n: nA, x: o.x, z: o.z, r: 0 }); if (cle === 'machine') { let r = 0, t0 = 0; w.machine = { p: 0, places: {}, poser(k, t) { if (this.places[k]) return; const a = [-1.5, -0.5, 0.5, 1.5][k] * 1.25; this.places[k] = 1; const j = K.ajouter(t, 0, 0, 0, 1.15); this.suivre.push({ j, a }); }, suivre: [], animer(s, x, z) { const c = Math.atan2(x, z); for (const q of this.suivre) K.placer(q.j, Math.cos(c) * q.a + Math.sin(c) * 2.4, 0.6, -Math.sin(c) * q.a + Math.cos(c) * 2.4); if (this.p > 0 && s - t0 > 0.12) { t0 = s; r ^= 1; K.changer(i, 'machine_' + r); } } }; }
    const c = Math.cos(o.rot), s = Math.sin(o.rot); for (const [x, y, z, r, k, f, h] of LUM[cle] || []) { const q = new THREE.Color(k), a = [o.x + x * c + z * s, y + (o.y0 || 0), o.z - x * s + z * c]; lum.push({ p: new THREE.Vector3(...a), r, c: new THREE.Vector3(q.r, q.g, q.b).multiplyScalar(f * 1.5) }); if (h && (cle === 'lampe' || cle === 'meduse')) hl.push([o.x, (o.y0 || 0) + (cle === 'lampe' ? 3.5 : 2.8), o.z, h, k]); }
  }
  for (const q of p.panneaux || []) { const i = K.ajouter('panneau', q.x, q.y0 || 0, q.z); const t = new THREE.Sprite(new THREE.SpriteMaterial({ map: etiquette(L(q.nom), '#7a4a35') })); t.scale.set(1.35, 0.3375, 1); t.renderOrder = 3; t.visible = false; monde.add(t); (w.fleches ||= []).push({ i, t, q }); }
  for (const c of p.cables || []) monde.add(corde(c.a, c.b, '#e0402f')); for (const q of p.ponts || []) monde.add(pont(q.a, q.b, q.l));
  const pousses = []; w.planter = (nom, x, z, e, quand = 0, f = {}) => { if (K.g.instanceCount > 1480) return; const v = Math.floor((f.teinte ?? Math.random()) * 3), n = ['arbre', 'corail'].includes(nom) ? nom + v : nom; pousses.push({ i: K.ajouter(n, x, H(x, z), z, 0.001), n, e, t: U.uT.value + quand }); };
  if (cloture) { const R = RAYON + 0.5, n = Math.ceil(2 * Math.PI * R / (ab ? 3.4 : 3.02)); for (let i = 0; i < n; i++) { const a = i / n * 6.2832; K.ajouter(ab ? 'falaise' : 'cloture', Math.cos(a) * R, H(Math.cos(a) * R, Math.sin(a) * R), Math.sin(a) * R, 1, -a - Math.PI / 2); } }
  if (hl.length) monde.add(halos(hl)); let der = -1, tic = 0; const ba = ab ? Array.from({ length: 10 }, () => K.ajouter('poisson', 0, -9, 0)) : [];
  return Object.assign(w, { animer(s, x, z) { U.uT.value = s; w.machine?.animer(s, x, z); for (const { i, t, q } of w.fleches || []) { const dx = x - q.x, dz = z - q.z, d = Math.hypot(dx, dz) || 1; t.visible = d < Math.min(11, U.uVue.value * 0.8); if (d > 25) continue; const droite = (Math.cos(q.rot) * dz + Math.sin(q.rot) * dx) / d >= 0 ? 1 : -1; K.placer(i, q.x, q.y0 || 0, q.z, droite < 0); t.position.set(q.x + dx / d * 0.12 + dz / d * 0.2 * droite, 2.02 + (q.y0 || 0), q.z + dz / d * 0.12 - dx / d * 0.2 * droite); } for (let i = pousses.length - 1; i >= 0; i--) { const q = pousses[i], k = (s - q.t) / 1.1; if (k < 0) continue; K.changer(q.i, q.n, q.e * (k >= 1 ? 1 : Math.max(0.001, 1 - Math.pow(1 - k, 3) * Math.cos(k * 9)))); if (k >= 1) pousses.splice(i, 1); } if (Math.abs(s - der) < 0.12) return; der = s; tic++; ba.forEach((i, k) => { const g = k < 5 ? 0 : 1, a = s * 0.2 * (g ? -1 : 1) + g * 2 + (k % 5) * 0.11, r = 5.5 + g * 2; K.placer(i, x + Math.cos(a) * r, H(x, z) + 1.7 + g * 0.6 + Math.sin(k * 2.1) * 0.5, z + Math.sin(a) * r, !g); }); // images « à la main », 6 à 8 par seconde
    if (tic % 2) for (const a of anims) if (Math.hypot(a.x - x, a.z - z) < 24) { a.r = (a.r + 1) % a.n; K.changer(a.i, `${a.cle}_${a.r}`); }
    for (const l of lum) l.d = Math.hypot(l.p.x - x, l.p.z - z); lum.sort((a, b) => a.d - b.d); for (let i = 0; i < 8; i++) { const l = lum[i]; if (!l) { U.uLC.value[i].set(0, 0, 0); continue; } U.uL.value[i].set(l.p.x, l.p.y, l.p.z, l.r); U.uLC.value[i].copy(l.c).multiplyScalar(Math.max(0, Math.min(1, ((lum[8]?.d ?? 99) - l.d) / 3))); }
  }, liberer() { monde.traverse((o) => { if (o.geometry && o.geometry !== TOUFFE) o.geometry.dispose(); }); } });
}
const M_PLAT = new THREE.ShaderMaterial({ uniforms: UC, vertexShader: `varying vec2 vU; varying vec3 vP; varying float vH; void main(){vU=uv;vH=1.;vec4 p=modelMatrix*vec4(position,1.);vP=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}`, fragmentShader: CARTE_F });

function etiquette(nom, coul) { const c = document.createElement('canvas'); c.width = 384; c.height = 96; const x = c.getContext('2d'); x.font = '42px Bungee, sans-serif'; x.textAlign = 'center'; const l = Math.min(376, x.measureText(nom).width + 44); x.fillStyle = '#fff'; x.fillRect(192 - l / 2, 8, l, 76); x.fillStyle = coul; x.fillRect(192 - l / 2 + 6, 14, l - 12, 64); x.fillStyle = '#16243b'; x.fillRect(192 - l / 2 + 6, 14, l - 12, 56); x.fillStyle = '#fff'; x.fillText(nom, 192, 57, 350); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; }
class Figure { // un personnage ou un objet mobile : ses cartes se posent directement dans le monde, le shader les tourne vers la caméra
  constructor(noms) { this.g = new THREE.Group(); this.K = new Cartes(noms.length); noms.forEach((n) => this.K.ajouter(n, 0, 0, 0)); this.K.mesh.matrixAutoUpdate = false; this.K.mesh.matrixWorldAutoUpdate = false; this.g.add(this.K.mesh); this.w = new THREE.Vector3(); }
  ou() { this.K.mesh.matrixWorld.identity(); return this.w.setFromMatrixPosition(this.g.matrixWorld); }
  // vue : 0, on voit le dos (tout le monde regarde vers -Z)
  angle(cam) { const a = Math.atan2(cam.position.x - this.w.x, cam.position.z - this.w.z) - this.g.rotation.y; return Math.atan2(Math.sin(a), Math.cos(a)); }
}
export function bonhomme(coul, nom, instr) {
  const n = V_COL(coul), F = new Figure([`perso${n}_face_0`, 'inst' + instr]), { g, K } = F; const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: etiquette(nom, coul) })); s.scale.set(1.75, 0.4375, 1); s.position.y = 2.9; s.renderOrder = 8; g.add(s);
  const u = g.userData = { pas: 0, cri: 0, salut: 0, i: instr, etiq: s, porte: null, f: false }; u.instrument = (i) => { u.i = i; }; u.fantome = (f) => { u.f = f; K.mesh.material = f ? M_FANT : M_CARTE; }; u.porter = (t) => { u.porte = t; };
  u.animer = (dt, t, marche, camera) => {
    u.cri = Math.max(0, u.cri - dt); u.salut = Math.max(0, u.salut - dt); if (marche) u.pas += dt * (marche === 2 ? 7 : marche === 3 ? 2.6 : 4.5); const w = F.ou(), e = g.parent?.scale.x ?? 1, a = F.angle(camera);
    const cote = Math.abs(a) > 0.8 && Math.abs(a) < 2.35, vue = cote ? 'cote' : Math.abs(a) <= 0.8 ? 'dos' : 'face', pose = u.cri > 0 && !u.porte ? 2 : u.salut > 0 ? (Math.floor(t * 6) % 2 ? 2 : 0) : marche ? Math.floor(u.pas) % 2 : 0, mir = cote ? a > 0 : marche && Math.floor(u.pas / 2) % 2 > 0;
    const y = u.f ? 0.25 + Math.sin(t * 1.8) * 0.12 : marche ? (Math.floor(u.pas) % 2) * 0.07 : Math.floor(t * 3 + n) % 2 * 0.015; K.changer(0, `perso${n}_${vue}_${pose}`, e); K.placer(0, w.x, w.y + y, w.z, mir);
    const d = Math.atan2(camera.position.x - w.x, camera.position.z - w.z), po = !!u.porte, crie = u.cri > 0 && !po, main = po ? (cote ? (mir ? -0.45 : 0.45) : 0) : (vue === 'dos' ? 1 : vue === 'face' ? -1 : mir ? -0.35 : 0.35) * 0.5, av = vue === 'dos' ? -0.04 : 0.04, hi = crie ? 1.45 + Math.sin(t * 22) * 0.05 : 0.5; K.changer(1, po ? u.porte : 'inst' + u.i, crie ? 1.15 * e : po ? e : 0.85 * e); K.placer(1, w.x + (Math.cos(d) * main + Math.sin(d) * av) * e, w.y + (y + hi) * e, w.z + (-Math.sin(d) * main + Math.cos(d) * av) * e);
  };
  return g;
}
export function controleur(monde) {
  const k = monde === 'abysse' ? 'ctlb' : 'ctla', F = new Figure([k + '_face_0']), { g, K } = F, u = g.userData = { pas: 0, frappe: 0 };
  u.animer = (dt, t, etat, cam) => { u.pas += dt * (etat ? 4 : 1.6); u.frappe = Math.max(0, u.frappe - dt); const w = F.ou(), a = F.angle(cam), cote = Math.abs(a) > 0.8 && Math.abs(a) < 2.35, vue = cote ? 'cote' : Math.abs(a) <= 0.8 ? 'dos' : 'face', p = u.frappe > 0 ? 1 : Math.floor(u.pas) % 2; K.changer(0, `${k}_${vue}_${etat || u.frappe > 0 ? 1 : 0}`); K.placer(0, w.x, w.y + p * 0.08, w.z, cote ? a > 0 : false); }; return g;
}
export function objet(t) { const F = new Figure([t]), f = Math.random() * 9, l = lueur(); F.g.add(l); F.g.userData.animer = (s, pose) => { l.visible = !pose; const w = F.ou(); F.K.placer(0, w.x, w.y + (pose ? 0 : 0.1 + Math.floor(s * 4 + f) % 2 * 0.06), w.z); }; return F.g; }
export function banquet() { const F = new Figure(['banquet']); F.g.userData.animer = () => { const w = F.ou(); F.K.placer(0, w.x, w.y, w.z); }; return F.g; }
export function chaise(nom, coul) { const F = new Figure(['chaise']), s = new THREE.Sprite(new THREE.SpriteMaterial({ map: etiquette(nom, coul) })); s.scale.set(1.75, 0.4375, 1); s.position.y = 2.5; s.renderOrder = 8; F.g.add(s); F.g.userData.animer = () => { const w = F.ou(); F.K.placer(0, w.x, w.y, w.z); }; return F.g; }
export function bulle() { const F = new Figure(['bulle']), f = Math.random() * 9; F.g.userData.animer = (s) => { const w = F.ou(); F.K.placer(0, w.x, w.y + 0.35 + Math.sin(Math.floor(s * 7) / 7 * 1.6 + f) * 0.15, w.z); }; return F.g; }
// Sa propre main : l'instrument, ou l'objet porté
export function main(coul, i) { const g = new THREE.Group(); let c; g.userData.tenir = (t) => { if (t === c) return; c = t; g.children.forEach((m) => m.geometry.dispose()); g.clear(); const f = FICHES[t], q = new THREE.PlaneGeometry(f.w, f.h), uv = q.attributes.uv; for (let k = 0; k < 4; k++) uv.setXY(k, f.r[0] + uv.getX(k) * f.r[2], f.r[1] + (1 - uv.getY(k)) * f.r[3]); g.add(new THREE.Mesh(q, M_PLAT)); }; g.userData.tenir('inst' + i); g.scale.setScalar(0.3); return g; }
function vignette(r, img) { const c = document.createElement('canvas'), w = r[2] * img.width, h = r[3] * img.height, n = c.width = c.height = Math.ceil(Math.max(w, h)); c.getContext('2d').drawImage(img, r[0] * img.width, r[1] * img.height, w, h, (n - w) / 2, (n - h) / 2, w, h); return c.toDataURL(); }
