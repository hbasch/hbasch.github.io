import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';
import { gunzipSync } from 'fflate';
import { RAYON, hasard } from './plan.js';
import { PAS } from './relief.js';
import { L } from './langue.js';

const lin = (h) => new THREE.Color(h), V3 = (h) => { const c = lin(h); return new THREE.Vector3(c.r, c.g, c.b); }, NL = 8;
export const U = {
  uT: { value: 0 }, uVue: { value: 12 }, uTrame: { value: 5 }, uTrait: { value: 1 }, uSol: { value: new THREE.Vector3() }, uHaut: { value: lin('#000') }, uBas: { value: lin('#000') }, uChaud: { value: lin('#000') }, uEncre: { value: lin('#000') }, uOmbre: { value: lin('#000') },
  uSC: { value: Array.from({ length: 5 }, () => new THREE.Vector3()) }, uFC: { value: Array.from({ length: 3 }, () => new THREE.Vector3()) }, uEau: { value: 0 },
  uL: { value: Array.from({ length: NL }, () => new THREE.Vector4(0, -50, 0, 1)) }, uLC: { value: Array.from({ length: NL }, () => new THREE.Vector3()) }, uCarte: { value: null }, uRelief: { value: null }, uN: { value: 2 }, uO: { value: -1 }, uMer: { value: 0 },
};
// Une palette d'affiche par monde : ciel, brume, soleil, encre, ombre, sols, particules
const PALETTES = {
  foire: { sol: [-0.62, 0.3, -0.72], haut: '#33337a', bas: '#b48fc4', chaud: '#ff9a76', encre: '#1a1238', ombre: '#6a5fc0', sols: ['#2f7a5c', '#6db36a', '#c9b24f', '#8a5560', '#d9a08a'], feuilles: ['#e8542f', '#ffb02e', '#ff7fa6'], eau: 0 },
  abysse: { sol: [0.3, 0.86, -0.4], haut: '#0f5f74', bas: '#0c3350', chaud: '#4fd6b4', encre: '#071226', ombre: '#2f5f9c', sols: ['#1f5f6e', '#3f9a86', '#7a6fb0', '#a98a63', '#e6cc94'], feuilles: ['#bff5ea', '#7de0d8', '#f7b7d2'], eau: 1 },
};
// Le jour qui se lève quand la fumée s'en va
const AUBE = { foire: ['#3f8fd0', '#ffe9bf', '#ffd08a', '#8f86d8'], abysse: ['#37b6d6', '#b9f0dc', '#fff0a8', '#5f9fd0'] }, tmpC = new THREE.Color();
export function aube(m, k) { const p = PALETTES[m], a = AUBE[m]; [['uHaut', 'haut'], ['uBas', 'bas'], ['uChaud', 'chaud'], ['uOmbre', 'ombre']].forEach(([u, c], i) => U[u].value.set(p[c]).lerp(tmpC.set(a[i]), k)); }
export function palette(m) { const p = PALETTES[m]; U.uSol.value.set(...p.sol).normalize(); for (const [u, k] of [['uHaut', 'haut'], ['uBas', 'bas'], ['uChaud', 'chaud'], ['uEncre', 'encre'], ['uOmbre', 'ombre']]) U[u].value.set(p[k]); p.sols.forEach((c, i) => U.uSC.value[i].copy(V3(c))); p.feuilles.forEach((c, i) => U.uFC.value[i].copy(V3(c))); U.uEau.value = p.eau; }
palette('foire');
export const COMMUN = /* glsl */`
uniform float uT,uVue,uTrame,uEau,uMer; uniform vec3 uSol,uHaut,uBas,uChaud,uEncre,uOmbre; uniform vec3 uSC[5]; uniform vec3 uFC[3]; uniform vec4 uL[${NL}]; uniform vec3 uLC[${NL}];
float alea(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float bruit(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(alea(i),alea(i+vec2(1,0)),f.x),mix(alea(i+vec2(0,1)),alea(i+vec2(1,1)),f.x),f.y);}
float voile(vec3 p,float d){float n=bruit(p.xz*.16+uT*vec2(.11,.06))*.6+bruit(p.xz*.4-uT*vec2(.09,.13))*.4;float x=d/uVue;x*=1.+(n-.5)*.45*(1.-smoothstep(.6,1.,x));x+=.12*exp(-max(p.y-cameraPosition.y+1.65,0.)*1.6)*smoothstep(.1,.5,x);x=clamp((x-.12)/.88,0.,1.);return x*x*(3.-2.*x)*.4+.6*x*x;}
vec3 lampes(vec3 p,vec3 n,float enr){vec3 s=vec3(0);for(int i=0;i<${NL};i++){vec3 l=uL[i].xyz-p;float d=length(l);float a=max(0.,1.-d/uL[i].w);s+=uLC[i]*a*a*(enr+(1.-enr)*max(0.,dot(n,l/max(d,.01))));}return s;}
vec3 plat(vec3 b,vec3 p,float ao){vec3 s=lampes(p,vec3(0.,1.,0.),.4);return b*(mix(uOmbre,vec3(1.),smoothstep(.2,.7,ao))*.82+s);}`;
// Le dessin : tout passe par des paliers, et les passages d'un palier à l'autre sont faits de points d'imprimerie.
export const DESSIN = /* glsl */`
float trame(float v){vec2 p=mat2(.866,-.5,.5,.866)*gl_FragCoord.xy/uTrame;float r=length(fract(p)-.5)*1.36;return smoothstep(r-.17,r+.17,v*1.3-.15);}
float palier(float x,float n){x*=n;return (floor(x)+trame(fract(x)))/n;}
vec3 brume(vec3 d){float s=max(dot(d,uSol),0.);float y=palier(clamp((d.y+.12)/.85,0.,1.),4.);vec3 c=mix(uBas,uHaut,y);float g=palier(clamp(pow(s,2.6)*1.05,0.,1.),4.)*(1.-.5*uEau);c=mix(c,uChaud,g*.72);c=mix(c,uChaud*1.15+.22,smoothstep(.975,.978,s)*(1.-uEau));if(uEau>.5){vec2 a=normalize(d.xz+1e-4);float r=bruit(a*4.6+uT*.05)*bruit(a*11.-uT*.08+9.);c+=uChaud*trame(smoothstep(.22,.6,r)*smoothstep(-.2,.8,d.y))*.22;}return c;}
// La mer de fumée au fond des gouffres : les parois s'y enfoncent, et sa surface moutonne à sa vraie distance
vec3 enfume(vec3 c,vec3 p,vec3 v,float f,inout float d){
float e=smoothstep(25.5,27.,f);if(e>0.){float o=bruit(p.xz*.8+uT*.3)-bruit(p.xz*.9-uT*.24);vec3 w=mix(vec3(.05,.36,.62),uHaut,.3);w=mix(w,vec3(.85,.97,1.),smoothstep(.06,.025,abs(o))*.6);c=mix(c,w,e);}
float n0=bruit(p.xz*.22+uT*vec2(.16,.07));float k=palier(smoothstep(0.,1.,(f-2.2-uMer+(n0-.5)*3.6)/6.4),5.);if(k<=0.)return c;
float y=p.y+f-5.6-uMer,r=min(d,(cameraPosition.y-y)/max(.02,-v.y));vec2 s=cameraPosition.xz+v.xz*r;vec2 t1=uT*vec2(.22,.1);float n=bruit(s*.28+t1)*.55+bruit(s*.7-t1*1.4)*.3+bruit(s*1.7+t1)*.15;
vec3 cl=mix(uBas,vec3(1.),.42-.3*uEau),so=mix(uBas*.62,uOmbre,.3);vec3 m=mix(so,cl,palier(smoothstep(.28,.74,n),4.));m=mix(m,uChaud,trame(smoothstep(.62,.8,n)*.8)*.4);m=mix(m,uEncre,smoothstep(.022,.006,abs(n-.5))*.28*(1.-smoothstep(6.,20.,r)));
d=mix(d,max(1.,r*.62),k);return mix(c,m,k);}
vec3 embrume(vec3 c,vec3 p,vec3 v,float d){return mix(c,brume(v),palier(voile(p,d),5.));}
vec3 eclaire(vec3 b,vec3 n,vec3 p,float ao){float l=(dot(n,uSol)*.5+.5)*.7+(n.y*.5+.5)*.3;l*=mix(.35,1.,ao);float m1=trame(smoothstep(.30,.50,l)),m2=smoothstep(.715,.73,l);vec3 c=b*mix(uOmbre,vec3(.94),m1);c=mix(c,b*1.1+uChaud*.12,m2);vec3 s=lampes(p,n,.3)*mix(ao,1.,.4);float i=max(s.r,max(s.g,s.b));if(i>.01){float q=min(palier(i,3.),1.25);c+=b*s/i*q*.85;}return c;}`;
const OBJ_V = /* glsl */`
attribute vec3 aC,aX,aN; varying vec3 vC,vN,vP,vX; uniform float uT,uTrait;
float al(vec3 p){return fract(sin(dot(floor(p*3.),vec3(12.9,78.2,37.7)))*43758.5);}
void main(){vC=pow(aC,vec3(2.2));vX=aX;vec4 p=modelMatrix*vec4(position,1.);
#ifdef VENT
float k=max(0.,position.y-VENT_Y);p.xz+=vec2(sin(uT*1.1+p.x*.4+position.y*.6),cos(uT*.9+p.z*.4+position.y*.5))*VENT*k;
#endif
vN=mat3(modelMatrix)*normal;
#ifdef CONTOUR
float d=distance(p.xyz,cameraPosition);p.xyz+=normalize(mat3(modelMatrix)*aN)*clamp(d*.0030,.003,.05)*uTrait*(.65+.7*al(position));
#endif
vP=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}`;
const OBJ_F = COMMUN + DESSIN + /* glsl */`
uniform vec3 uTeinte; uniform float uFant; varying vec3 vC,vN,vP,vX;
void main(){if(uFant>.5&&trame(.5)<.5)discard;vec3 n=normalize(vN),v=vP-cameraPosition;float d=length(v);v/=d;vec3 b=mix(vC,vC*uTeinte,step(.002,vX.z));b=mix(b,vec3(.75,.85,1.),uFant*.75);
#ifdef CONTOUR
vec3 c=mix(uEncre,b*.25,.22);
#else
vec3 c=eclaire(b,n,vP,vX.x);c=mix(c,c*.6+brume(v)*.5+.06,smoothstep(.70,.74,1.-max(0.,-dot(n,v)))*.35*vX.x);c=mix(c,b*1.35+.1,vX.y);
#endif
c=embrume(c,vP,v,d);
#ifndef CONTOUR
c=mix(c,b*1.5+.08,vX.y*(1.-smoothstep(.5,1.05,d/uVue)));
#endif
gl_FragColor=vec4(c,1.);
#include <colorspace_fragment>
}`;
const obj = (o = {}) => { const m = new THREE.ShaderMaterial({ uniforms: { ...U, uTeinte: { value: lin(o.teinte || '#ffffff') }, uFant: o.fant || { value: 0 } }, vertexShader: OBJ_V, fragmentShader: OBJ_F, defines: { ...(o.vent ? { VENT: o.vent[0].toFixed(3), VENT_Y: o.vent[1].toFixed(2) } : {}), ...(o.contour ? { CONTOUR: 1 } : {}) }, side: o.contour ? THREE.BackSide : THREE.FrontSide }); return m; };
const paire = (o = {}) => ({ m: obj(o), c: obj({ ...o, contour: true }) });
const P_OBJ = paire(), P_VENT = paire({ vent: [0.028, 1.6] }), P_ALGUE = paire({ vent: [0.14, 0.3] }); export const M_OBJ = P_OBJ.m;
const forme = (g, p) => { const a = new THREE.Mesh(g, p.m), b = new THREE.Mesh(g, p.c); b.userData.contour = true; a.add(b); return a; };

// ---------- Modèles (fabriqués dans Blender, voir modeles/fabrique.py) ----------
export const MOD = {};
export function lireModeles(brut) {
  const b = brut[0] === 31 && brut[1] === 139 ? gunzipSync(brut) : brut, dv = new DataView(b.buffer, b.byteOffset), nt = dv.getUint32(0, true), tete = JSON.parse(new TextDecoder().decode(b.subarray(4, 4 + nt))); let o = 4 + nt;
  for (const [nom, n, ni, e, amp] of tete) {
    const p = new Float32Array(n * 3), nn = new Int8Array(n * 3), ng = new Int8Array(n * 3), c = new Uint8Array(n * 3), x = new Uint8Array(n * 3), id = new Uint32Array(ni);
    for (let i = 0; i < n; i++, o += 18) { for (let k = 0; k < 3; k++) { p[i * 3 + k] = dv.getInt16(o + k * 2, true) * e; nn[i * 3 + k] = dv.getInt8(o + 6 + k); ng[i * 3 + k] = dv.getInt8(o + 9 + k); c[i * 3 + k] = b[o + 12 + k]; } x[i * 3] = b[o + 15]; x[i * 3 + 1] = b[o + 16]; x[i * 3 + 2] = b[o + 17] * 255; }
    for (let i = 0; i < ni; i++, o += 4) id[i] = dv.getUint32(o, true);
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(p, 3)); g.setAttribute('normal', new THREE.BufferAttribute(nn, 3, true)); g.setAttribute('aN', new THREE.BufferAttribute(ng, 3, true)); g.setAttribute('aC', new THREE.BufferAttribute(c, 3, true)); g.setAttribute('aX', new THREE.BufferAttribute(x, 3, true)); g.setIndex(new THREE.BufferAttribute(id, 1)); g.computeBoundingSphere(); MOD[nom] = { g, amp };
  }
}

// ---------- Halos des ampoules ----------
export const M_HALO = new THREE.ShaderMaterial({
  uniforms: U, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
  vertexShader: /* glsl */`attribute vec4 aO; attribute vec4 aK; uniform float uT,uVue,uMer; varying vec2 vU; varying vec3 vK;
  void main(){vU=position.xy*2.;vec4 m=modelViewMatrix*vec4(aO.xyz,1.);float d=length(m.xyz);float s=aO.w*(1.+d*.09);m.xyz*=1.-min(.12,.25/d);m.xy+=position.xy*s;float cl=.72+.28*sin(uT*2.6+aK.w*1.57);vK=pow(aK.rgb,vec3(2.2))*cl*(1.-smoothstep(.4,1.05,d/uVue))*smoothstep(.3,2.,d)*mix(1.,mix(.5,.16,smoothstep(12.,50.,d)),smoothstep(8.,40.,uMer));gl_Position=projectionMatrix*m;}`,
  fragmentShader: COMMUN + DESSIN + /* glsl */`varying vec2 vU; varying vec3 vK; void main(){float r=length(vU);float a=max(0.,1.-r);a=trame(a*a*1.05)*.34*step(r,.98)+smoothstep(.17,.14,r)*.35;gl_FragColor=vec4(vK*a,1.);
  #include <colorspace_fragment>
  }`,
});
const CARRE = new THREE.PlaneGeometry(1, 1);
export function halos(l) { // l : [x, y, z, rayon du halo, couleur]
  const g = new THREE.InstancedBufferGeometry(); g.index = CARRE.index; g.attributes.position = CARRE.attributes.position; const o = new Float32Array(l.length * 4), k = new Float32Array(l.length * 4);
  l.forEach((a, i) => { o.set(a.slice(0, 4), i * 4); const c = new THREE.Color().setStyle(a[4], THREE.LinearSRGBColorSpace); k.set([c.r, c.g, c.b, i % 4], i * 4); });
  g.setAttribute('aO', new THREE.InstancedBufferAttribute(o, 4)); g.setAttribute('aK', new THREE.InstancedBufferAttribute(k, 4)); g.instanceCount = l.length; const m = new THREE.Mesh(g, M_HALO); m.frustumCulled = false; m.renderOrder = 5; return m;
}
const HALO = {};
export function piece(nom, p = P_OBJ) { const m = forme(MOD[nom].g, p === true ? P_VENT : p); const a = MOD[nom].amp; if (a.length) { HALO[nom] ||= halos(a.map(([x, y, z, r, c]) => [x, y, z, r * 8, c])).geometry; const h = new THREE.Mesh(HALO[nom], M_HALO); h.frustumCulled = false; h.renderOrder = 5; m.add(h); } return m; }

// Lumières posées sur chaque modèle : [x, y, z, portée, couleur, force, rayon du halo]
export const LUM = {
  lampe: [[0, 3.5, 0, 8.5, '#ffc46b', 1.5, 2.6]], manege: [[0, 3.6, 5.4, 10, '#ffb36e', 1.25, 0], [4.6, 3.6, -3, 9, '#ff9ccb', 0.9, 0], [-4.6, 3.6, -3, 9, '#ffc46b', 0.9, 0]], roue: [[0, 2.4, 2.6, 9, '#ff9a7a', 1.1, 0]],
  radio: [[-1.1, 2.2, 1.9, 6.5, '#ffc877', 1.2, 2], [1.65, 2.2, 1.5, 4, '#ffc877', 0.6, 1.4]], clocher: [[0, 7.4, 2.8, 9, '#ffd98a', 0.9, 3.2]], carillon: [[0, 2.4, 1.6, 8, '#ff9bd0', 1.2, 0]], groupe: [[0.62, 1.1, 1.1, 2.5, '#9be88a', 0.5, 0]],
  tente: [[0, 1.5, 2.9, 6, '#ffb86b', 1.0, 0]], stand: [[0, 2.2, 1.2, 5.5, '#ffc46b', 1.15, 0]], fontaine: [[0, 1.3, 0, 6, '#8fe0f0', 0.7, 0]], epave: [[0, 2.6, 2, 7, '#ff9bd0', 0.8, 0]], cloche_plongee: [[0, 2.2, 2.6, 7, '#7df3e0', 1.1, 2]], cabine: [[0, 1.8, 0.2, 6, '#ffd98a', 1.2, 2.4]], source: [[0, 3.2, 0, 8, '#ff7a55', 1.2, 2.2], [1.3, 2.2, -0.5, 5, '#ff7a55', 0.8, 1.6]], coquille: [[0, 1.4, 0.6, 8, '#ff9bd0', 1.4, 3]], phare: [[1.4, 9.9, 0, 14, '#c8ff7a', 1.2, 4], [0, 3, 3, 7, '#c8ff7a', 0.7, 0]], tramway: [[-2.3, 2.4, 1.6, 6, '#7df3e0', 1, 0], [1.2, 2.4, 1.6, 6, '#7df3e0', 1, 0], [3.6, 1.3, 0, 6, '#7df3e0', 0.9, 2.2]], meduse: [[0, 2.7, 0, 8, '#ff9bd0', 1.35, 2.4]], machine: [[0, 2.2, 3.6, 9, '#ffc46b', 0.8, 0]], etabli: [[0.3, 2.4, 0.3, 7, '#ffc46b', 1.3, 2]], banquet: [[-3, 2.4, 0.6, 8, '#ffc46b', 1.2, 0], [3, 2.4, 0.6, 8, '#ffc46b', 1.2, 0]], enseigne: [[-3, 1.2, 2.6, 8, '#ffc46b', 0.6, 0], [3, 1.2, 2.6, 8, '#ffa3cf', 0.5, 0]],
};
export const FAIRE = {
  manege(g, an) { const t = piece('manege_toit'), ch = []; g.add(piece('manege_socle'), t); for (let i = 0; i < 8; i++) { const a = i / 8 * 6.283, c = piece('cheval' + i % 3); c.position.set(Math.cos(a) * 3.8, 1.75, -Math.sin(a) * 3.8); c.rotation.y = a; t.add(c); ch.push(c); } an.push((s) => { t.rotation.y = s * 0.38; ch.forEach((c, i) => { c.position.y = 1.75 + Math.sin(s * 1.9 + i * 1.6) * 0.3; }); }); },
  roue(g, an) { const j = piece('roue_jante'), na = []; j.position.y = 7.2; g.add(piece('roue_socle'), j); for (let i = 0; i < 10; i++) { const n = piece('nacelle' + i % 3); g.add(n); na.push(n); } an.push((s) => { const r = s * 0.09; j.rotation.z = r; na.forEach((n, i) => { const a = i / 10 * 6.283 + r; n.position.set(Math.cos(a) * 6, 7.2 + Math.sin(a) * 6, 0); n.rotation.z = Math.sin(s * 1.3 + i) * 0.05; }); }); },
  clocher(g, an) { const c = piece('cloche_clocher'); c.position.y = 11.7; g.add(piece('clocher'), c); an.push((s) => { c.rotation.z = Math.sin(s * 1.6) * 0.1; }); },
  chien(g, an) { const c = piece('chien'); c.position.set(0.1, 0, 1.15); c.rotation.y = 0.35; g.add(piece('niche'), c); an.push((s) => { c.rotation.z = Math.sin(s * 2) * 0.02; c.scale.y = 1 + Math.sin(s * 3) * 0.015; }); },
  radio(g) { g.add(piece('caravane')); }, carillon(g) { g.add(piece('grand_arbre', true)); }, groupe(g, an) { const m = piece('groupe'); g.add(m); an.push((s) => { m.position.y = Math.sin(s * 60) * 0.008; }); },
  fontaine(g, an) { g.add(piece('fontaine')); gouttes(g, an, 90, (k, i) => { const a = i * 2.4, h = i % 3, r = h ? 0.95 + k * 0.5 : k * 0.75; return [Math.cos(a) * r, h ? 2.15 + k * 0.5 - k * k * 2.1 : 3.8 + k * 1.2 - k * k * 2.8, Math.sin(a) * r]; }); },
  etang(g) { const e = new THREE.Mesh(new THREE.CircleGeometry(5.5, 32).rotateX(-Math.PI / 2), M_EAU); e.position.y = 0.07; g.add(e, piece('etang')); },
  tente(g, an, o) { g.add(piece('tente' + Math.floor(o.teinte * 3))); }, stand(g, an, o) { g.add(piece('stand' + Math.floor(o.teinte * 3))); },
  machine(g, an, o, w) {
    g.add(piece('machine')); const r = piece('machine_roue'); r.position.set(0, 3.25, 1.5); r.scale.setScalar(0.72); g.add(r); const places = [];
    for (let k = 0; k < 4; k++) { const a = (-147 + k * 38) * Math.PI / 180, p = new THREE.Group(); p.position.set(Math.cos(a) * 2.3, 0.64, -Math.sin(a) * 2.3); p.rotation.y = Math.atan2(p.position.x, p.position.z); p.scale.setScalar(1.15); g.add(p); places.push(p); }
    let vit = 0, ang = 0, der = 0; const m = w.machine = { p: 0, marche: false, poser(k, type) { const x = places[k]; if (!x || x.children.length) return; x.add(piece(type)); } };
    an.push((s) => { const dt = Math.min(0.1, Math.max(0, s - der)); der = s; vit += ((m.marche ? 7 : m.p * 4) - vit) * dt * 2; ang += vit * dt; r.rotation.z = ang; g.position.y = vit > 0.2 ? Math.sin(s * 50) * 0.006 * vit : 0; });
  },
  etabli(g) { g.add(piece('etabli')); },
  epave(g) { g.add(piece('epave')); }, baleine(g) { g.add(piece('baleine')); }, cloche_plongee(g) { g.add(piece('cloche_plongee')); }, tramway(g) { g.add(piece('tramway')); }, phare(g) { g.add(piece('phare')); }, cabine(g) { g.add(piece('cabine')); },
  poulpe(g, an) { const c = piece('poulpe'); g.add(c); an.push((s) => { const k = Math.sin(s * 0.9) * 0.02; c.scale.set(1 - k, 1 + k, 1 - k); }); },
  coquille(g, an) { const q = piece('perle'); q.position.set(0, 1.55, -0.1); g.add(piece('coquille'), q); an.push((s) => { q.position.y = 1.55 + Math.sin(s * 1.2) * 0.08; }); },
  source(g, an) { g.add(piece('source')); gouttes(g, an, 60, (k, i) => [Math.cos(i * 2.4) * 0.35 * k + [0, 1.3, -1.1, 0.5, -1.2][i % 5], [3.2, 2.2, 1.7, 1.3, 2.4][i % 5] + k * 4.5, -[0, 0.5, 0.8, -1.3, -0.9][i % 5] + Math.sin(i * 3.1 + k * 5) * 0.25]); },
  corail(g, an, o) { g.scale.setScalar(0.8 + (o.teinte * 7 % 1) * 0.8); g.add(piece('corail' + Math.floor(o.teinte * 3))); },
  algues(g, an, o) { g.scale.setScalar(0.8 + (o.teinte * 7 % 1) * 0.6); g.add(piece('algues', P_ALGUE)); },
  meduse(g, an, o) { const c = piece('meduse'), f = o.teinte * 9; g.add(c); an.push((s) => { const k = Math.sin(s * 1.7 + f); c.position.y = 2.75 + Math.sin(s * 0.7 + f) * 0.3; c.scale.set(1 + k * 0.07, 1 - k * 0.1, 1 + k * 0.07); c.rotation.y = s * 0.15; }); },
  arbre(g, an, o) { g.scale.setScalar(0.95 + (o.teinte * 7 % 1) * 0.5); g.add(piece('arbre' + Math.floor(o.teinte * 3), true)); },
};
function gouttes(g, an, n, f) { const m = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(0.055, 1), M_GOUTTE, n), t = new THREE.Matrix4(); m.frustumCulled = false; g.add(m); an.push((s) => { for (let i = 0; i < n; i++) { const k = (s * 0.7 + i / n * 7.13) % 1; t.makeScale(1, 1.3, 1).setPosition(...f(k, i)); m.setMatrixAt(i, t); } m.instanceMatrix.needsUpdate = true; }); }
const EAU_V = `varying vec3 vP; void main(){vec4 p=modelMatrix*vec4(position,1.);vP=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}`;
const REFLET = /* glsl */`vec3 reflets(vec3 p,vec3 v,vec3 n){vec3 r=reflect(v,n);vec3 c=brume(normalize(vec3(r.x,abs(r.y),r.z)));for(int i=0;i<${NL};i++){vec3 l=uL[i].xyz-p;float d=length(l);c+=uLC[i]*step(.5,pow(max(0.,dot(r,l/d)),70.)*2.)*max(0.,1.-d/(uL[i].w*1.8))*1.6;}return c;}`;
const FIN = `gl_FragColor=vec4(c,1.);
#include <colorspace_fragment>
}`;
const M_EAU = new THREE.ShaderMaterial({ uniforms: U, vertexShader: EAU_V, fragmentShader: COMMUN + DESSIN + REFLET + /* glsl */`varying vec3 vP; void main(){vec3 v=vP-cameraPosition;float d=length(v);v/=d;vec2 q=vP.xz;vec3 n=normalize(vec3(sin(q.x*3.+uT*1.2+sin(q.y*2.1))*.035,1.,cos(q.y*3.3-uT)*.035));float f=.25+.7*pow(1.-max(0.,-v.y),3.);vec3 c=mix(vec3(.05,.25,.36),reflets(vP,v,n),f);float o=bruit(q*1.3+uT*.25)-bruit(q*1.5-uT*.2);c=mix(c,vec3(.75,.9,1.),smoothstep(.035,.0,abs(o))*.5);c=embrume(c,vP,v,d);` + FIN });
const M_GOUTTE = new THREE.ShaderMaterial({ uniforms: U, vertexShader: `varying vec3 vP; void main(){vec4 p=modelMatrix*instanceMatrix*vec4(position,1.);vP=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}`, fragmentShader: COMMUN + DESSIN + `varying vec3 vP; void main(){vec3 v=vP-cameraPosition;float d=length(v);vec3 c=embrume(vec3(.8,.96,1.),vP,v/d,d);` + FIN });
export const TAILLE = 2 * (RAYON + 6);
// Le relief est une texture : le sol, l'herbe et le jeu lisent les mêmes hauteurs
export const RELIEF = /* glsl */`uniform sampler2D uRelief; uniform float uN,uO; float hc(ivec2 i){return texelFetch(uRelief,clamp(i,ivec2(0),ivec2(int(uN)-1)),0).r;} vec2 hd(ivec2 i){return texelFetch(uRelief,clamp(i,ivec2(0),ivec2(int(uN)-1)),0).rg;} vec2 haut2(vec2 w){vec2 q=(w-uO)/${PAS.toFixed(2)};ivec2 i=ivec2(floor(q));vec2 f=fract(q);return mix(mix(hd(i),hd(i+ivec2(1,0)),f.x),mix(hd(i+ivec2(0,1)),hd(i+ivec2(1,1)),f.x),f.y);} float haut(vec2 w){vec2 q=(w-uO)/${PAS.toFixed(2)};ivec2 i=ivec2(floor(q));vec2 f=fract(q);return mix(mix(hc(i),hc(i+ivec2(1,0)),f.x),mix(hc(i+ivec2(0,1)),hc(i+ivec2(1,1)),f.x),f.y);}`;
export const SOL_V = RELIEF + /* glsl */`varying vec3 vP,vN; varying float vF; void main(){vec2 w=position.xz+floor(cameraPosition.xz/${PAS.toFixed(2)}+.5)*${PAS.toFixed(2)};vec2 h2=haut2(w);vF=h2.y-h2.x;vP=vec3(w.x,h2.x,w.y);const float e=${PAS.toFixed(2)};vN=vec3(haut(w-vec2(e,0.))-haut(w+vec2(e,0.)),2.*e,haut(w-vec2(0.,e))-haut(w+vec2(0.,e)));gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.);}`;
export function poserRelief(p) { U.uRelief.value?.dispose(); const n = p.N ?? 2, a = new Float32Array(n * n * 2); if (p.G) for (let i = 0; i < n * n; i++) { a[i * 2] = p.G[i]; a[i * 2 + 1] = p.D[i]; } const t = new THREE.DataTexture(a, n, n, THREE.RGFormat, THREE.FloatType); t.needsUpdate = true; U.uRelief.value = t; U.uN.value = n; U.uO.value = p.O ?? -1; }
export function grille(mat, n, pas = PAS) { const m = new THREE.Mesh(new THREE.PlaneGeometry(n * pas, n * pas, n, n).rotateX(-Math.PI / 2), mat); m.frustumCulled = false; return m; }
const M_SOL = new THREE.ShaderMaterial({ uniforms: U, vertexShader: SOL_V, fragmentShader: COMMUN + DESSIN + REFLET + /* glsl */`varying vec3 vP,vN; varying float vF; uniform sampler2D uCarte;
void main(){vec3 v=vP-cameraPosition;float d=length(v);v/=d;vec2 q=vP.xz;vec3 m=texture2D(uCarte,q/${TAILLE.toFixed(1)}+.5).rgb;float n1=bruit(q*.35),n2=bruit(q*2.3),n3=bruit(q*7.);
vec3 he=mix(uSC[0],uSC[1],trame(smoothstep(.35,.7,n1*.7+n2*.3)));he=mix(he,uSC[2],trame(smoothstep(.68,.95,bruit(q*.8+9.)))*.7);he*=1.-.22*step(.80,n3)*(1.-smoothstep(3.,9.,d));
float bord=m.r+(n2-.5)*.22;float al=step(.5,bord);vec3 te=mix(uSC[3],uSC[4],trame(smoothstep(.25,.75,n1*.6+n2*.4)));
vec2 pa=q*1.55+vec2(n2,n1)*.35;vec2 id=floor(pa);vec2 ce=fract(pa)-.5;vec2 dc=vec2(alea(id)-.5,alea(id+7.)-.5)*.3;float r=length((ce+dc)*vec2(1.,1.15+alea(id+3.)*.4));float ra=.30+.12*alea(id+11.);float pr=1.-smoothstep(7.,13.,d);if(uEau<.5){te=mix(te,uSC[4]*(1.02+.2*alea(id+3.)),step(r,ra)*.9);te=mix(te,uEncre,smoothstep(.035,.02,abs(r-ra))*.55*pr);}else{float o=abs(fract(q.y*.9+n1*2.2+sin(q.x*.5)*.4)-.5);te=mix(te,uSC[3]*.8,smoothstep(.07,.04,o)*.6*pr);}
vec3 b=mix(he,te,al);b=mix(b,uEncre,smoothstep(.05,.03,abs(bord-.5))*.7*pr);
vec3 no=normalize(vN);float rai=(1.-no.y)*2.1+(n2-.5)*.22;float cr=step(.5,rai);float ba=vP.y*1.5+n1*2.2+bruit(vec2(q.x+q.y,vP.y*2.)*1.3)*.5;vec3 ro=mix(uSC[3],uOmbre*.8,.42)*(mod(floor(ba),2.)<.5?1.12:.86);ro=mix(ro,uEncre,smoothstep(.09,.04,abs(fract(ba)-.5)-.41)*0.+smoothstep(.07,.03,min(fract(ba),1.-fract(ba)))*.5*pr);ro=mix(ro,uEncre,step(.93,bruit(vec2(atan(no.x,no.z)*9.+q.x*.8,vP.y*.7)))*.4);b=mix(b,ro,cr);b=mix(b,uEncre,smoothstep(.07,.035,abs(rai-.5))*.75*pr);al*=1.-cr;
float creux=.3+.7*smoothstep(7.,.3,vF);vec3 c=eclaire(b,no,vP,m.g*m.g*creux);c=mix(c,c*uOmbre*.9,1.-trame(smoothstep(.25,.75,m.g)));
if(uEau<.5){float fl=step(.66,bruit(q*.42+31.)+(n3-.5)*.04)*al*step(.8,m.g)*step(.985,no.y);vec3 nn=normalize(vec3(sin(q.x*9.+uT*1.3)*.012,1.,cos(q.y*8.-uT)*.012));c=mix(c,reflets(vP,v,nn),fl*(.4+.5*pow(1.-max(0.,-v.y),2.)));}
else{float k=abs(bruit(q*.9+uT*.22)-bruit(q*1.05-uT*.18+5.));c+=uChaud*smoothstep(.06,.02,k)*.28*m.g;}
c=enfume(c,vP,v,vF,d);c=embrume(c,vP,v,d);` + FIN });
const M_CIEL = new THREE.ShaderMaterial({ uniforms: U, side: THREE.BackSide, depthWrite: false, vertexShader: `varying vec3 vD; void main(){vD=position;gl_Position=projectionMatrix*viewMatrix*vec4(position+cameraPosition,1.);}`, fragmentShader: COMMUN + DESSIN + `varying vec3 vD; void main(){vec3 c=brume(normalize(vD));` + FIN });

// ---------- Herbe, nappes de brume, feuilles : suivent la caméra et bouclent ----------
export const M_HERBE = new THREE.ShaderMaterial({ uniforms: { ...U, uS: { value: 24 } }, side: THREE.DoubleSide, vertexShader: COMMUN + RELIEF + /* glsl */`attribute vec4 aO; uniform sampler2D uCarte; uniform float uS; varying vec3 vC2,vP;
void main(){vec2 w=cameraPosition.xz+mod(aO.xy-cameraPosition.xz+uS*.5,uS)-uS*.5;vec3 m=texture2D(uCarte,w/${TAILLE.toFixed(1)}+.5).rgb;float n=bruit(w*.5);float h=(.24+.38*n*aO.w)*(1.-smoothstep(.2,.42,m.r))*smoothstep(.6,.85,m.g)*step(.30,bruit(w*.9+4.)+.25*aO.w)*(1.+uEau*.5);h*=smoothstep(uS*.5,uS*.38,length(w-cameraPosition.xz));vec2 h2=haut2(w);float hy=h2.x;if(h2.y-h2.x>.5||abs(haut(w+vec2(.45,0.))-hy)+abs(haut(w+vec2(0.,.45))-hy)>.38)h=0.;if(h<.04)w+=vec2(0.,900.);float a=aO.z*6.283,c=cos(a),s=sin(a);vec3 p=position;p.xz=mat2(c,s,-s,c)*p.xz*(1.+n*.5);float k=p.y*p.y;p.y*=h;float vt=sin(uT*(1.5-.6*uEau)+w.x*.6+w.y*.3);p.x+=k*h*(.25+(.3+.5*uEau)*vt);p.z+=k*h*.25*cos(uT*1.2+w.y*.7);vec2 e=w+p.xz-cameraPosition.xz;p.xz+=normalize(e+.001)*k*.3*smoothstep(.9,.2,length(e));
vP=vec3(w.x+p.x,hy+p.y,w.y+p.z);vec3 b=mix(uSC[0],uSC[1]*1.1,step(.45,aO.w));b=mix(b,uSC[2]*1.05,step(.86,aO.w));vC2=plat(mix(b*.55,b*1.12,step(.42,position.y)),vP,m.g);gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.);}`,
  fragmentShader: COMMUN + DESSIN + `varying vec3 vC2,vP; void main(){vec3 v=vP-cameraPosition;float d=length(v);vec3 c=embrume(vC2,vP,v/d,d);` + FIN });
const M_NAPPE = new THREE.ShaderMaterial({ uniforms: U, transparent: true, depthWrite: false, vertexShader: /* glsl */`attribute vec4 aO; uniform float uT,uVue; varying vec2 vU; varying float vA; varying vec3 vP;
void main(){vU=uv;float S=uVue*2.2;vec2 b=aO.xy*S+uT*vec2(.35,.2)*(.6+aO.w);vec2 w=cameraPosition.xz+mod(b-cameraPosition.xz+S*.5,S)-S*.5;vec3 c=vec3(w.x,.3+aO.z*1.7+cameraPosition.y-1.65,w.y);float d=distance(c,cameraPosition);vA=smoothstep(1.6,4.5,d)*smoothstep(uVue*1.1,uVue*.6,d)*(.6+.4*aO.w);vec4 m=viewMatrix*vec4(c,1.);m.xy+=position.xy*vec2(5.5+aO.w*4.,1.5+aO.z*1.2);vP=c;gl_Position=projectionMatrix*m;}`,
  fragmentShader: COMMUN + DESSIN + /* glsl */`varying vec2 vU; varying float vA; varying vec3 vP; void main(){vec2 q=vU-.5;float n=bruit(vU*vec2(5.,2.5)+vP.x*.3+uT*.1)*.65+bruit(vU*vec2(11.,5.)-uT*.08)*.35;float k=n*smoothstep(.5,.1,length(q));float a=trame(smoothstep(.18,.5,k)*vA*.62);if(a<.02)discard;vec3 v=normalize(vP-cameraPosition);gl_FragColor=vec4(mix(brume(v),vec3(1.),.16),a*.62);
#include <colorspace_fragment>
}` });
export const M_FEUILLE = new THREE.ShaderMaterial({ uniforms: U, side: THREE.DoubleSide, vertexShader: /* glsl */`attribute vec4 aO; uniform float uT,uEau; varying vec3 vP; varying float vK;
void main(){float S=18.;vec2 b=aO.xy*S+uT*vec2(.5,.3)*(1.-.7*uEau)+vec2(sin(uT*.9+aO.w*20.),cos(uT*.7+aO.w*30.))*.5;vec2 w=cameraPosition.xz+mod(b-cameraPosition.xz+S*.5,S)-S*.5;float y=mod(aO.z*7.-uT*(.28+.2*aO.w)*(1.-2.2*uEau),7.);float a=uT*(1.+aO.w)+aO.w*9.,c=cos(a),s=sin(a);vec3 p=position*(1.-.45*uEau);p.yz=mat2(c,s,-s,c)*p.yz;p.xy=mat2(c,-s,s,c)*p.xy;vP=vec3(w.x,y+cameraPosition.y-1.65,w.y)+p;vK=aO.w;gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.);}`,
  fragmentShader: COMMUN + DESSIN + /* glsl */`varying vec3 vP; varying float vK; void main(){vec3 v=vP-cameraPosition;float d=length(v);vec3 c=vK<.35?uFC[0]:vK<.7?uFC[1]:uFC[2];c=embrume(c*1.02,vP,v/d,d);` + FIN });
export function nuee(geo, mat, n, f) { const g = new THREE.InstancedBufferGeometry(); g.index = geo.index; for (const k in geo.attributes) g.setAttribute(k, geo.attributes[k]); const h = hasard(n), a = new Float32Array(n * 4); for (let i = 0; i < n * 4; i++) a[i] = h(); if (f) for (let i = 0; i < n; i++) { a[i * 4] *= f; a[i * 4 + 1] *= f; } g.setAttribute('aO', new THREE.InstancedBufferAttribute(a, 4)); g.instanceCount = n; const m = new THREE.Mesh(g, mat); m.frustumCulled = false; return m; }
export const TOUFFE = (() => { const v = []; for (let i = 0; i < 5; i++) { const a = i * 1.257, x = Math.cos(a) * 0.07, z = Math.sin(a) * 0.07, w = 0.022, t = a + 1.3; v.push(x - Math.cos(t) * w, 0, z - Math.sin(t) * w, x + Math.cos(t) * w, 0, z + Math.sin(t) * w, x * 2.4, 0.75 + (i % 3) * 0.16, z * 2.4); } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(v, 3)); return g; })();

// ---------- Construire un lieu ----------
export function carteSol(p) { // rouge : allées ; vert : ombre de contact sous les objets
  const c = document.createElement('canvas'), n = c.width = c.height = matchMedia('(pointer: coarse)').matches ? 2048 : 4096, x = c.getContext('2d'), k = n / TAILLE, X = (v) => (v + TAILLE / 2) * k; x.fillStyle = '#00ff00'; x.fillRect(0, 0, n, n);
  x.globalCompositeOperation = 'lighter'; x.strokeStyle = x.fillStyle = '#ff0000'; x.lineCap = 'round'; x.lineWidth = 3.3 * k; x.beginPath(); for (const [a, b] of p.allees) { x.moveTo(X(a.x), X(a.z)); x.lineTo(X(b.x), X(b.z)); } for (const o of p.reperes) { if (o.cle === 'etang') continue; const r = (o.r + (o === p.centre ? 3 : 1.8)) * k; x.moveTo(X(o.x) + r, X(o.z)); x.arc(X(o.x), X(o.z), r, 0, 7); } x.filter = `blur(${(0.36 * k).toFixed(1)}px)`; x.stroke(); x.fill(); x.filter = 'none';
  x.globalCompositeOperation = 'multiply'; for (const o of [...p.reperes, ...p.decors]) { if (['fleurs', 'etoiles'].includes(o.type)) continue; const fin = ['arbre', 'algues'].includes(o.type), r = fin ? 1.7 : o.type === 'meduse' ? 1 : o.r * 1.12 + 0.25, g = x.createRadialGradient(X(o.x), X(o.z), 0, X(o.x), X(o.z), r * k * 1.35), f = fin || o.type === 'meduse' ? 120 : o.cle === 'etang' ? 60 : 90; g.addColorStop(0, `rgb(255,${f},255)`); g.addColorStop(0.62, `rgb(255,${f},255)`); g.addColorStop(1, '#fff'); x.fillStyle = g; x.beginPath(); x.arc(X(o.x), X(o.z), r * k * 1.35, 0, 7); x.fill(); }
  const t = new THREE.CanvasTexture(c); t.flipY = false; t.colorSpace = THREE.NoColorSpace; t.generateMipmaps = false; t.minFilter = THREE.LinearFilter; return t;
}
export function guirlandes(p, papier) { // fils d'ampoules entre réverbères, tentes et stands proches
  const pts = [...p.decors, ...p.reperes].map((o) => ({ o, y: (o.y0 || 0) + { lampe: 3.75, tente: 4.3, stand: 3.1, manege: 5.6, radio: 3.0, clocher: 8.6 }[o.type || o.cle], n: 0 })).map((a) => ({ ...a, y: Number.isFinite(a.y) ? a.y : -99 })).filter((a) => a.y > -90), paires = [];
  for (let i = 0; i < pts.length; i++) for (let j = i + 1; j < pts.length; j++) { const a = pts[i], b = pts[j], d = Math.hypot(a.o.x - b.o.x, a.o.z - b.o.z); if (d > 4 && d < 13.5 && (a.o.type === 'lampe' || b.o.type === 'lampe')) paires.push([d, a, b]); }
  paires.sort((a, b) => a[0] - b[0]); const pos = [], c = [], x = [], ha = [], cou = ['#ffd98a', '#ff6a55', '#7fc4ff', '#9be88a', '#ff9bd0'], ico = new THREE.IcosahedronGeometry(0.085, 1).attributes.position.array; let q = 0;
  const tri = (a, col, e) => { for (let i = 0; i < a.length; i += 3) { pos.push(a[i], a[i + 1], a[i + 2]); c.push(...col); x.push(255, e, 0); } };
  for (const [d, a, b] of paires) {
    if (a.n > 2 || b.n > 2) continue; a.n++; b.n++; const n = Math.round(d / 0.62), P = (t) => [a.o.x + (b.o.x - a.o.x) * t, a.y + (b.y - a.y) * t - Math.sin(Math.PI * t) * d * 0.09, a.o.z + (b.o.z - a.o.z) * t];
    for (let i = 0; i < n; i++) { const u = P(i / n), v = P((i + 1) / n), e = 0.012; tri([u[0], u[1] - e, u[2], v[0], v[1] - e, v[2], v[0], v[1] + e, v[2], u[0], u[1] - e, u[2], v[0], v[1] + e, v[2], u[0], u[1] + e, u[2], v[0], v[1] - e, v[2], u[0], u[1] - e, u[2], v[0], v[1] + e, v[2], v[0], v[1] + e, v[2], u[0], u[1] - e, u[2], u[0], u[1] + e, u[2]], [30, 36, 64], 0); if (i && papier) { const k = cou[q++ % 5], col = new THREE.Color().setStyle(k, THREE.LinearSRGBColorSpace), dx = (v[0] - u[0]) * 0.36, dz = (v[2] - u[2]) * 0.36; tri([u[0] - dx, u[1], u[2] - dz, u[0] + dx, u[1], u[2] + dz, u[0], u[1] - 0.42, u[2], u[0] + dx, u[1], u[2] + dz, u[0] - dx, u[1], u[2] - dz, u[0], u[1] - 0.42, u[2]], [col.r * 255, col.g * 255, col.b * 255], 0); } else if (i) { const k = cou[q++ % 5], col = new THREE.Color().setStyle(k, THREE.LinearSRGBColorSpace); tri(Array.from(ico, (w, z) => w + [u[0], u[1] - 0.1, u[2]][z % 3]), [col.r * 255, col.g * 255, col.b * 255], 240); ha.push([u[0], u[1] - 0.1, u[2], 0.8, k]); } }
  }
  if (!pos.length) return new THREE.Group(); const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('aC', new THREE.BufferAttribute(new Uint8Array(c), 3, true)); g.setAttribute('aX', new THREE.BufferAttribute(new Uint8Array(x), 3, true)); g.computeVertexNormals(); g.setAttribute('aN', g.attributes.normal); const m = new THREE.Mesh(g, M_OBJ); m.frustumCulled = false; if (ha.length) m.add(halos(ha)); return m;
}
export function construire(p, { cloture = true } = {}) {
  const monde = new THREE.Group(), objets = [], lum = [], w = { monde }; palette(p.monde || 'foire'); U.uCarte.value?.dispose(); U.uCarte.value = carteSol(p); poserRelief(p); const H = p.HC ?? p.H ?? (() => 0);
  const ciel = new THREE.Mesh(new THREE.SphereGeometry(40, 24, 14), M_CIEL); ciel.frustumCulled = false; ciel.renderOrder = -1; const pres = grille(M_SOL, 196), large = grille(M_SOL, 300, 0.8); large.visible = false; monde.add(ciel, pres, large); w.clair = () => { pres.visible = false; large.visible = true; }; if (p.monde !== 'abysse') monde.add(guirlandes(p));
  for (const o of [...p.reperes, ...p.decors]) {
    const g = new THREE.Group(), la = [], cle = o.cle || o.type; g.position.set(o.x, o.y0 || 0, o.z); g.rotation.y = o.rot; FAIRE[cle] ? FAIRE[cle](g, la, o, w) : g.add(piece(cle)); monde.add(g); objets.push({ g, la, x: o.x, z: o.z, r: o.r + ({ roue: 6, baleine: 7, epave: 4, tramway: 3, phare: 2, machine: 1 }[cle] || 1.5) });
    const c = Math.cos(o.rot), s = Math.sin(o.rot), hl = []; for (const [x, y, z, r, k, f, h] of LUM[cle] || []) { const col = lin(k); lum.push({ p: new THREE.Vector3(o.x + x * c + z * s, y + (o.y0 || 0), o.z - x * s + z * c), r, c: new THREE.Vector3(col.r, col.g, col.b).multiplyScalar(f) }); if (h) hl.push([x, y, z, h, k]); } if (hl.length) g.add(halos(hl));
  }
  for (const q of p.panneaux || []) { const g = piece('panneau'), t = texteBois(q.nom); t.position.set(0.28, 1.75, 0.135); g.add(t); const v = t.clone(); v.rotation.y = Math.PI; v.position.z = -0.135 + 0.0; g.position.set(q.x, q.y0 || 0, q.z); g.rotation.y = q.rot; t.position.z = 0.128; monde.add(g); objets.push({ g, la: [], x: q.x, z: q.z, r: 1 }); v.position.z = 0.03; g.add(v); }
  for (const c of p.cables || []) monde.add(corde(c.a, c.b, '#e0402f')); for (const q of p.ponts || []) monde.add(pont(q.a, q.b, q.l));
  const pousses = []; w.planter = (nom, x, z, e, quand = 0, f = {}) => { const g = new THREE.Group(); (FAIRE[nom] || ((h) => h.add(piece(nom))))(g, [], { teinte: f.teinte ?? Math.random() }, w); const b = g.scale.x * e; g.position.set(x, H(x, z), z); g.rotation.y = Math.random() * 6.28; g.scale.setScalar(0.001); monde.add(g); const o = { g, la: [], x, z, r: 1.5 }; objets.push(o); pousses.push({ g, b, t: U.uT.value + quand }); };
  if (cloture) { const bord = p.monde === 'abysse' ? 'falaise' : 'cloture', l = bord === 'falaise' ? 3.6 : 3.06, R = RAYON + 0.5 + (bord === 'falaise' ? 0.6 : 0), n = Math.floor(2 * Math.PI * R / l); for (let i = 0; i < n; i++) { const a = i / n * 6.2832, m = piece(bord); m.position.set(Math.cos(a) * R, 0, Math.sin(a) * R); m.rotation.y = -a - Math.PI / 2; m.position.y = H(m.position.x, m.position.z) - 0.05; if (bord === 'cloture') m.scale.x = 2 * Math.PI * R / n / l; else m.scale.y = 0.8 + (i * 37 % 10) * 0.06; monde.add(m); objets.push({ g: m, la: [], x: m.position.x, z: m.position.z, r: 1.6 }); } }
  if (p.monde === 'abysse') for (let b = 0; b < 3; b++) { // bancs de poissons qui tournent autour de soi
    const g = new THREE.Group(), l = []; for (let i = 0; i < 7; i++) { const f = piece('poisson'); f.position.set(Math.sin(i * 2.4) * 0.9, Math.cos(i * 1.7) * 0.5, i * 0.45 - 1.4); f.scale.setScalar(0.8 + (i % 3) * 0.2); g.add(f); l.push(f); } monde.add(g); w.poissons = [...(w.poissons || []), (s, x, z) => { const a = s * (0.16 + b * 0.03) * (b % 2 ? 1 : -1) + b * 1.7, r = 6.5 + b * 2.2; g.position.set(x + Math.cos(a) * r, H(x, z) + 1.8 + b * 0.5 + Math.sin(s * 0.5 + b) * 0.4, z + Math.sin(a) * r); g.rotation.y = -a + (b % 2 ? Math.PI : 0); l.forEach((f, i) => { f.rotation.y = Math.sin(s * 9 + i) * 0.22; }); }]; }
  const herbe = nuee(TOUFFE, M_HERBE, qualite === 'beau' ? 9000 : 3000, 24), nappes = nuee(new THREE.PlaneGeometry(1, 1), M_NAPPE, qualite === 'beau' ? 26 : 12), feuilles = nuee(p.monde === 'abysse' ? new THREE.IcosahedronGeometry(0.07, 1) : new THREE.PlaneGeometry(0.14, 0.09), M_FEUILLE, 80); nappes.renderOrder = 6; monde.add(herbe, nappes, feuilles); let der = 0;
  w.animer = (s, x, z) => {
    U.uT.value = s; const vue = U.uVue.value; for (let i = pousses.length - 1; i >= 0; i--) { const q = pousses[i], k = (s - q.t) / 1.1; if (k < 0) continue; const e = k >= 1 ? 1 : 1 - Math.pow(1 - k, 3) * Math.cos(k * 9); q.g.scale.setScalar(Math.max(0.001, q.b * e)); if (k >= 1) pousses.splice(i, 1); } for (const o of objets) { o.g.visible = Math.hypot(o.x - x, o.z - z) - o.r < vue * 1.08; if (o.g.visible) for (const f of o.la) f(s); } w.poissons?.forEach((f) => f(s, x, z));
    if (s - der > 0.05 || s < der) { der = s; for (const l of lum) l.d = Math.hypot(l.p.x - x, l.p.z - z); lum.sort((a, b) => a.d - l0(b)); for (let i = 0; i < NL; i++) { const l = lum[i]; if (!l) { U.uLC.value[i].set(0, 0, 0); continue; } U.uL.value[i].set(l.p.x, l.p.y, l.p.z, l.r); const lim = lum[NL]?.d ?? 99; U.uLC.value[i].copy(l.c).multiplyScalar(Math.max(0, Math.min(1, (lim - l.d) / 3))); } }
  };
  w.liberer = () => monde.traverse((o) => { if (o.geometry && !gardees.has(o.geometry)) o.geometry.dispose(); }); for (const m of Object.values(MOD)) gardees.add(m.g); for (const h of Object.values(HALO)) gardees.add(h); gardees.add(TOUFFE); return w;
}
const gardees = new Set();
const l0 = (l) => l.d;

// ---------- Personnages ----------
const M_T = new Map(), teinte = (c, f) => { const k = c + (f ? 'f' : ''); if (!M_T.has(k)) M_T.set(k, paire({ teinte: c, fant: { value: f ? 1 : 0 } })); return M_T.get(k); };
const M_OMBRE = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, vertexShader: `varying vec2 vU; void main(){vU=uv-.5;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`, fragmentShader: `varying vec2 vU; void main(){gl_FragColor=vec4(.03,.05,.10,.5*smoothstep(.5,.1,length(vU)));}` });
const BOIS = new Map(); function texteBois(nom0) { const nom = L(nom0); if (!BOIS.has(nom)) { const c = document.createElement('canvas'); c.width = 384; c.height = 112; const x = c.getContext('2d'); x.font = '50px Bungee, sans-serif'; x.textAlign = 'center'; x.lineJoin = 'round'; x.lineWidth = 12; x.strokeStyle = '#2a1526'; x.strokeText(nom, 192, 74, 350); x.fillStyle = '#fff1dc'; x.fillText(nom, 192, 74, 350); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; BOIS.set(nom, new THREE.MeshBasicMaterial({ map: t, transparent: true, alphaTest: 0.4, side: THREE.DoubleSide })); } const m = new THREE.Mesh(new THREE.PlaneGeometry(1.42, 0.414), BOIS.get(nom)); return m; }
function etiquette(nom, coul) { const c = document.createElement('canvas'); c.width = 512; c.height = 112; const x = c.getContext('2d'); x.font = '52px Bungee, sans-serif'; x.textAlign = 'center'; const l = Math.min(500, x.measureText(nom).width + 56); x.fillStyle = '#16243b'; x.beginPath(); x.roundRect(256 - l / 2, 8, l, 84, 14); x.fill(); x.fillStyle = coul; x.beginPath(); x.roundRect(256 - l / 2, 78, l, 18, [0, 0, 14, 14]); x.fill(); x.fillStyle = '#fff'; x.fillText(nom, 256, 64, 470); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; }
const vetir = (g, p) => g.traverse((o) => { if (o.material?.defines && o.material.uniforms?.uFant && o.userData.habit) o.material = o.userData.contour ? p.c : p.m; });
export function bonhomme(coul, nom, instr, casque) {
  const g = new THREE.Group(), c = new THREE.Group(), T = teinte(coul), P = (n) => { const m = forme(MOD[n].g, T); m.userData.habit = m.children[0].userData.habit = true; return m; }; g.add(c); c.add(P('corps')); if (casque) { c.add(P('casque')); const v = new THREE.Mesh(BOULE, M_BULLE); v.scale.setScalar(1.06); v.position.y = 1.83; c.add(v); }
  const bras = [-1, 1].map((s) => { const b = P('bras'); b.position.set(s * 0.36, 1.1, 0); b.rotation.z = s * 0.22; c.add(b); return b; }), jambes = [-1, 1].map((s) => { const j = P('jambe'); j.position.set(s * 0.18, 0.46, 0); g.add(j); return j; });
  const om = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 1.5).rotateX(-Math.PI / 2), M_OMBRE); om.position.y = 0.035; g.add(om); const charge = new THREE.Group(); charge.position.set(0, 0.72, -0.62); g.add(charge);
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: etiquette(nom, coul), toneMapped: false })); s.scale.set(1.75, 0.383, 1); s.position.y = casque ? 3.12 : 2.95; s.renderOrder = 8; g.add(s);
  const u = g.userData = { pas: 0, cri: 0, salut: 0, inst: null, corps: c, etiq: s, porte: null }; u.instrument = (i) => { if (u.inst) bras[1].remove(u.inst); u.inst = forme(MOD['inst' + i].g, P_OBJ); u.inst.position.set(0, -0.72, -0.08); bras[1].add(u.inst); }; u.instrument(instr);
  u.fantome = (f) => { vetir(g, teinte(coul, f)); om.visible = !f; u.f = f; }; u.porter = (t) => { if (u.porte === t) return; u.porte = t; charge.clear(); if (t) charge.add(piece(t)); u.inst.visible = !t; };
  u.animer = (dt, t, marche) => {
    const cours = marche === 2, dou = marche === 3; if (marche) u.pas += dt * (cours ? 12.5 : dou ? 4.5 : 8.5); const a = marche && !u.f ? Math.sin(u.pas) * (cours ? 0.85 : dou ? 0.4 : 0.6) : 0; jambes[0].rotation.x = a; jambes[1].rotation.x = -a; u.cri = Math.max(0, u.cri - dt); u.salut = Math.max(0, u.salut - dt);
    const k = Math.min(1, u.cri * 4), sa = Math.min(1, u.salut * 4), po = u.porte ? 1 : 0; bras[0].rotation.x = po ? 1.25 : -a * 0.8 * (1 - sa); bras[0].rotation.z = po ? 0.25 : -0.22 - sa * (2.5 + Math.sin(t * 11) * 0.3); bras[1].rotation.x = po ? 1.25 : a * 0.6 * (1 - k) + (k ? k * (1.95 + Math.sin(t * 24) * 0.07) : 0.25); bras[1].rotation.z = po ? -0.25 : 0.22; if (u.inst) u.inst.rotation.x = 0.2 - k * 1.9;
    c.position.y = marche ? Math.abs(Math.sin(u.pas)) * 0.07 : 0; c.rotation.x = cours ? -0.14 : dou ? -0.28 : marche ? -0.05 : k * 0.06; c.rotation.z = marche ? Math.sin(u.pas) * 0.035 : Math.sin(t * 1.3) * 0.012; const sq = k ? Math.sin(t * 24) * 0.018 : Math.sin(t * 2.1) * 0.008; c.scale.set(1 - sq, 1 + sq, 1 - sq); g.children.forEach((o) => { if (u.f && o !== s) o.position.y += 0; }); if (u.f) c.position.y = 0.25 + Math.sin(t * 1.8) * 0.12;
  };
  return g;
}
// Sa propre main, visible en bas à droite : instrument, ou objet porté
export function main(coul, i) { const g = new THREE.Group(), b = forme(MOD.bras.g, teinte(coul)), n = new THREE.Group(); b.rotation.x = 1.75; b.position.set(0, 0, 0.1); n.position.set(0, 0.16, -0.5); g.add(b, n); g.scale.setScalar(0.36); let c; g.userData.tenir = (t) => { if (t === c) return; c = t; n.clear(); n.add(piece(t)); n.position.y = t.startsWith('inst') ? 0.16 : -0.12; }; g.userData.tenir('inst' + i); g.traverse((o) => { if (o.userData.contour) o.scale.setScalar(1); }); return g; }
export function controleur(monde) {
  const g = new THREE.Group(), c = piece('ctl_corps'), t = piece(monde === 'abysse' ? 'ctl_tete2' : 'ctl_tete'), bras = [-1, 1].map((s) => { const b = piece('ctl_bras'); b.position.set(s * 0.46, 2.22, 0); b.rotation.z = s * 0.12; g.add(b); return b; }), pince = piece('ctl_pince'); bras[1].add(pince); t.position.set(0, 2.62, 0); g.add(c, t); const om = new THREE.Mesh(new THREE.PlaneGeometry(2.2, 2.2).rotateX(-Math.PI / 2), M_OMBRE); om.position.y = 0.035; g.add(om); const u = g.userData = { pas: 0, frappe: 0 };
  u.animer = (dt, s, etat) => { const v = [1.1, 2.6, 3.4][etat] ?? 0; u.pas += dt * v; u.frappe = Math.max(0, u.frappe - dt); const a = Math.sin(u.pas * 2); g.position.y = 0.08 + Math.abs(a) * 0.06; c.rotation.z = a * 0.03; c.rotation.x = etat ? -0.12 : -0.03; t.rotation.y = etat ? Math.sin(s * 5) * 0.12 : Math.sin(s * 0.8) * 0.75; t.rotation.x = Math.sin(s * 1.3) * 0.08; t.position.z = etat ? -0.3 : -0.06; bras[0].rotation.x = etat ? 1.2 + a * 0.15 : a * 0.2; const f = u.frappe > 0 ? Math.sin(u.frappe * 9) * 1.1 : 0; bras[1].rotation.x = (etat ? 1.45 : 0.35) + a * 0.1 + f; };
  return g;
}
const REPERE = () => { const h = halos([[0, 0.55, 0, 1.5, '#ffd98a']]); h.renderOrder = 4; return h; };
export const lueur = REPERE;
const BOULE = new THREE.SphereGeometry(0.62, 28, 20);
export function objet(t) { const g = new THREE.Group(), c = piece(t), l = REPERE(), om = new THREE.Mesh(new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2), M_OMBRE); om.position.y = 0.03; c.position.y = 0.12; g.add(c, om, l); const f = Math.random() * 9; g.userData.animer = (s, pose) => { om.visible = l.visible = !pose; c.position.y = pose ? 0 : 0.16 + Math.sin(s * 2 + f) * 0.05; c.rotation.y = pose ? 0.4 : s * 0.5 + f; }; return g; }
// Échelles et cordes : bâties ici, les mêmes en 3D et en papier
const fusion = (l) => { const n = l.map((g) => g.index ? g.toNonIndexed() : g), k = n.reduce((a, g) => a + g.attributes.position.count, 0), p = new Float32Array(k * 3), q = new Float32Array(k * 3); let o = 0; for (const g of n) { p.set(g.attributes.position.array, o); q.set(g.attributes.normal.array, o); o += g.attributes.position.array.length; } const r = new THREE.BufferGeometry(); r.setAttribute('position', new THREE.BufferAttribute(p, 3)); r.setAttribute('normal', new THREE.BufferAttribute(q, 3)); return r; };
const V = (a) => new THREE.Vector3(...a), tige = (a, b, r, n = 7) => { const d = b.clone().sub(a), g = new THREE.CylinderGeometry(r, r, d.length(), n, 1); g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize())); g.translate((a.x + b.x) / 2, (a.y + b.y) / 2, (a.z + b.z) / 2); return g; };
export function echelle(a, b) { const A = V(a), B = V(b), d = B.clone().sub(A), l = d.length(); d.normalize(); const c = new THREE.Vector3(-d.z, 0, d.x); if (c.length() < 0.01) c.set(1, 0, 0); c.normalize().multiplyScalar(0.34); const up = new THREE.Vector3(0, 0.06, 0), E = B.clone().addScaledVector(d, 0.35), g = []; A.add(up); E.add(up); for (const s of [-1, 1]) g.push(tige(A.clone().addScaledVector(c, s), E.clone().addScaledVector(c, s), 0.055)); for (let k = 0.25; k < l + 0.2; k += 0.42) { const q = A.clone().addScaledVector(d, k); g.push(tige(q.clone().add(c), q.clone().sub(c), 0.038, 6)); } const m = teinteSimple(fusion(g), '#e0a468'); m.frustumCulled = false; return m; }
// Pont de planches avec ses deux garde-corps en corde
export function pont(a, b, l = 1.1) { const A = V(a), B = V(b), d = B.clone().sub(A), n = d.length(), g = []; d.normalize(); const c = new THREE.Vector3(-d.z, 0, d.x).normalize(), rot = Math.atan2(d.x, d.z); for (let k = -0.2, i = 0; k < n + 0.3; k += 0.46, i++) { const b1 = new THREE.BoxGeometry(l * 2 + (i * 7 % 3) * 0.12, 0.09, 0.37); b1.rotateY(rot + ((i * 5 % 3) - 1) * 0.035); const q = A.clone().addScaledVector(d, k); b1.translate(q.x, q.y + 0.05, q.z); g.push(b1); } const bois = teinteSimple(fusion(g), '#c98f5a'), f = [], po = []; for (const s of [-1, 1]) { const P = (t, h) => A.clone().addScaledVector(d, n * t).addScaledVector(c, s * l).add(new THREE.Vector3(0, h - Math.sin(Math.PI * t) * 0.25, 0)); for (const t of [0, 1]) po.push(tige(P(t, -0.7), P(t, 1.15), 0.09, 8)); f.push(tige(P(0, 0.02), P(1, 0.02), 0.05, 6)); for (let k = 0; k < 8; k++) { f.push(tige(P(k / 8, 1), P((k + 1) / 8, 1), 0.035, 5)); if (k) f.push(tige(P(k / 8, 0.25), P(k / 8, 1), 0.02, 5)); } } const r = new THREE.Group(); r.add(bois, teinteSimple(fusion(po), '#7a4a35'), teinteSimple(fusion(f), '#f1d9a6')); r.children.forEach((m) => { m.frustumCulled = false; }); return r; }
// Câble du grappin : un cylindre qu'on étire, et un crochet au bout
export function grappin() { const g = new THREE.Group(), c = new THREE.CylinderGeometry(0.022, 0.022, 1, 6).rotateX(Math.PI / 2).translate(0, 0, 0.5), m = teinteSimple(c, '#2b2340'), k = new THREE.ConeGeometry(0.11, 0.3, 4).rotateX(Math.PI / 2), t = teinteSimple(k, '#ffc53a'); m.frustumCulled = t.frustumCulled = false; g.add(m, t); g.userData.tendre = (a, b) => { g.position.set(...a); m.lookAt(...b); m.scale.z = Math.max(0.01, Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2])); t.position.set(b[0] - a[0], b[1] - a[1], b[2] - a[2]); t.quaternion.copy(m.quaternion); }; return g; }
export function cible() { const m = new THREE.Mesh(new THREE.RingGeometry(0.3, 0.4, 28), new THREE.MeshBasicMaterial({ color: '#ffd23a', side: THREE.DoubleSide, depthTest: false, transparent: true })); m.renderOrder = 9; m.frustumCulled = false; return m; }
export function corde(a, b, coul = '#ffc53a') { const A = V(a), B = V(b), g = new THREE.Group(), bois = []; for (const q of [A, B]) { bois.push(tige(new THREE.Vector3(q.x, q.y - 2.6, q.z), new THREE.Vector3(q.x, q.y + 0.22, q.z), 0.1, 8)); const s = new THREE.SphereGeometry(0.17, 10, 8); s.translate(q.x, q.y + 0.22, q.z); bois.push(s); } const m1 = teinteSimple(fusion(bois), '#7a4a35'), f = [tige(A, B, 0.04, 6)], d = B.clone().sub(A), n = Math.round(d.length() / 4); for (let k = 1; k < n; k++) { const q = A.clone().addScaledVector(d, k / n), t = new THREE.ConeGeometry(0.14, 0.34, 3); t.rotateX(Math.PI); t.translate(q.x, q.y - 0.2, q.z); f.push(t); } const m2 = teinteSimple(fusion(f), coul); m1.frustumCulled = m2.frustumCulled = false; g.add(m1, m2); return g; }
export function banquet() { const g = new THREE.Group(); g.add(piece('banquet')); g.userData.animer = () => {}; return g; }
export function chaise(nom, coul) { const g = new THREE.Group(), s = new THREE.Sprite(new THREE.SpriteMaterial({ map: etiquette(nom, coul), toneMapped: false })); s.scale.set(1.75, 0.383, 1); s.position.y = 2.5; s.renderOrder = 8; g.add(piece('chaise'), s); return g; }
const M_BULLE = new THREE.ShaderMaterial({ uniforms: U, transparent: true, depthWrite: false, vertexShader: `varying vec3 vN,vP; uniform float uT; void main(){vec3 q=position*(1.+.04*sin(uT*3.+position.y*5.)+.03*sin(uT*2.3+position.x*6.));vec4 p=modelMatrix*vec4(q,1.);vP=p.xyz;vN=mat3(modelMatrix)*normal;gl_Position=projectionMatrix*viewMatrix*p;}`,
  fragmentShader: COMMUN + DESSIN + /* glsl */`varying vec3 vN,vP; void main(){vec3 n=normalize(vN),v=vP-cameraPosition;float d=length(v);v/=d;float f=1.-max(0.,-dot(n,v));float h=fract(f*1.3+n.y*.4+uT*.12)*3.;vec3 c=h<1.?vec3(1.,.45,.7):h<2.?vec3(.45,.9,1.):vec3(1.,.85,.35);float bo=step(.86,f);float re=step(.93,dot(n,normalize(vec3(-.5,.7,0.)-v*.6)));float a=max(max(bo,re),trame(smoothstep(.45,.95,f)*.8)*.75);a*=1.-smoothstep(.75,1.,d/uVue);gl_FragColor=vec4(mix(mix(c,uEncre,step(.955,f)),vec3(1.),re),a);
#include <colorspace_fragment>
}` });
export function bulle() { const m = new THREE.Mesh(new THREE.SphereGeometry(0.62, 28, 20), M_BULLE), g = new THREE.Group(); m.position.y = 0.95; g.add(m); const f = Math.random() * 9; g.userData.animer = (s) => { m.position.y = 0.95 + Math.sin(s * 1.6 + f) * 0.15; m.rotation.y = s * 0.4; }; return g; }

// ---------- Moteur ----------
export let qualite = 'beau';
export const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(70, 1, 0.07, 260); cam.rotation.order = 'YXZ'; scene.add(cam);
let rendu, compo, bloom, dens = 1;
export function densite(d) { dens = d; taille(); }
export function demarrer(toile) { rendu = new THREE.WebGLRenderer({ canvas: toile, antialias: true, powerPreference: 'high-performance', preserveDrawingBuffer: matchMedia('(pointer: coarse)').matches }); rendu.info.autoReset = true; }
export function regler(q) { qualite = q; taille(); }
export function taille() {
  const L = innerWidth, H = innerHeight, d = Math.min(devicePixelRatio, qualite === 'beau' ? 1.5 : dens); rendu.setPixelRatio(d); rendu.setSize(L, H, false); U.uTrame.value = 4.6 * d * Math.max(0.85, Math.min(1.5, H / 800)); cam.aspect = L / H; cam.updateProjectionMatrix(); compo?.dispose(); compo = null;
  if (qualite !== 'beau') return;
  compo = new EffectComposer(rendu, new THREE.WebGLRenderTarget(L * d, H * d, { type: THREE.HalfFloatType, samples: 4 })); compo.addPass(new RenderPass(scene, cam)); bloom = new UnrealBloomPass(new THREE.Vector2(L / 2, H / 2), 0.2, 0.6, 1.0); compo.addPass(bloom);
  compo.addPass(new ShaderPass({ uniforms: { tDiffuse: { value: null }, uT: U.uT, uPx: { value: new THREE.Vector2(1 / L / d, 1 / H / d) } }, vertexShader: `varying vec2 vU; void main(){vU=uv;gl_Position=vec4(position.xy,0.,1.);}`, fragmentShader: /* glsl */`uniform sampler2D tDiffuse; uniform float uT; uniform vec2 uPx; varying vec2 vU; float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5);} void main(){vec2 k=uPx*1.1;vec3 c=vec3(texture2D(tDiffuse,vU+k).r,texture2D(tDiffuse,vU).g,texture2D(tDiffuse,vU-k*.8).b);c=c/(1.+max(vec3(0.),c-.8)*.5);float g=dot(c,vec3(.2,.7,.1));c=mix(vec3(g),c,1.12);vec2 p=floor(gl_FragCoord.xy/1.5);c*=.965+.05*h(p)+.02*sin(gl_FragCoord.y*.35+h(vec2(p.x,1.))*2.);vec2 q=vU-.5;c*=1.-dot(q,q)*.34;gl_FragColor=vec4(max(c,0.),1.);
  #include <colorspace_fragment>
  }` }));
}
export function dessiner() { if (compo) compo.render(); else rendu.render(scene, cam); }
// Vignettes (instruments, objets, modules), rendues une fois à partir des vrais modèles
export function vignettes(noms) {
  const n = 144, rt = new THREE.WebGLRenderTarget(n, n, { samples: 4 }), s = new THREE.Scene(), c = new THREE.PerspectiveCamera(26, 1, 0.1, 20), px = new Uint8Array(n * n * 4), sv = [U.uVue.value, U.uTrame.value], so = U.uSol.value.clone(), om = U.uOmbre.value.clone(); U.uVue.value = 900; U.uTrame.value = 3; U.uSol.value.set(-0.4, 0.7, 0.6).normalize(); U.uOmbre.value.set('#9d93d8'); U.uLC.value.forEach((v) => v.set(0, 0, 0)); const r = {}, ROT = { inst0: 2.5, inst1: 0.5, inst2: 2.1, inst3: 2.8, inst4: 2.1, inst5: 2 };
  for (const nom of noms) { const m = forme(MOD[nom].g, P_OBJ), b = MOD[nom].g.boundingSphere; m.rotation.set(0.15, ROT[nom] ?? 0.35, 0); s.add(m); const o = b.center.clone().applyEuler(m.rotation); c.position.set(o.x, o.y + b.radius * 1.2, o.z + b.radius * 4.5); c.lookAt(o); rendu.setRenderTarget(rt); rendu.setClearColor(0, 0); rendu.clear(); rendu.render(s, c); rendu.readRenderTargetPixels(rt, 0, 0, n, n, px); const k = document.createElement('canvas'); k.width = k.height = n; const x = k.getContext('2d'), im = x.createImageData(n, n); for (let y = 0; y < n; y++) for (let q = 0; q < n; q++) { const a = ((n - 1 - y) * n + q) * 4, d = (y * n + q) * 4; for (let z = 0; z < 3; z++) im.data[d + z] = 255 * Math.pow(px[a + z] / 255, 1 / 2.2); im.data[d + 3] = px[a + 3]; } x.putImageData(im, 0, 0); r[nom] = k.toDataURL(); s.remove(m); }
  rendu.setRenderTarget(null); rt.dispose(); U.uVue.value = sv[0]; U.uTrame.value = sv[1]; U.uSol.value.copy(so); U.uOmbre.value.copy(om); return r;
}
// Petite forme d'une seule couleur (sert à l'impression des cartes)
export function teinteSimple(geo, coul) { const g = geo.index ? geo.toNonIndexed() : geo, n = g.attributes.position.count, c = new THREE.Color().setStyle(coul, THREE.LinearSRGBColorSpace), a = new Uint8Array(n * 3), x = new Uint8Array(n * 3); for (let i = 0; i < n; i++) { a.set([c.r * 255, c.g * 255, c.b * 255], i * 3); x[i * 3] = 255; } g.setAttribute('aC', new THREE.BufferAttribute(a, 3, true)); g.setAttribute('aX', new THREE.BufferAttribute(x, 3, true)); g.setAttribute('aN', g.attributes.normal); return forme(g, P_OBJ); }
