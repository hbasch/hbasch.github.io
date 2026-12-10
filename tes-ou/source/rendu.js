import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';
import { gunzipSync } from 'fflate';
import { RAYON, hasard } from './plan.js';

const lin = (h) => new THREE.Color(h), NL = 8;
export const U = {
  uT: { value: 0 }, uVue: { value: 12 }, uSol: { value: new THREE.Vector3(-0.62, 0.2, -0.76).normalize() },
  uHaut: { value: lin('#3f5a86') }, uBas: { value: lin('#92a5c2') }, uChaud: { value: lin('#ff9d7a') },
  uL: { value: Array.from({ length: NL }, () => new THREE.Vector4(0, -50, 0, 1)) }, uLC: { value: Array.from({ length: NL }, () => new THREE.Vector3()) },
  uCarte: { value: null }, uNb: { value: null },
};
export const COMMUN = /* glsl */`
uniform float uT,uVue; uniform vec3 uSol,uHaut,uBas,uChaud; uniform vec4 uL[${NL}]; uniform vec3 uLC[${NL}];
float alea(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float bruit(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(alea(i),alea(i+vec2(1,0)),f.x),mix(alea(i+vec2(0,1)),alea(i+vec2(1,1)),f.x),f.y);}
vec3 brume(vec3 d){float s=max(dot(normalize(vec3(d.x,d.y*.6,d.z)),uSol),0.);vec3 c=mix(uBas,uHaut,smoothstep(-.1,.7,d.y));return c+uChaud*(pow(s,3.)*.34+pow(s,14.)*.3)*smoothstep(1.,.0,d.y);}
float voile(vec3 p,float d){float n=bruit(p.xz*.16+uT*vec2(.11,.06))*.6+bruit(p.xz*.4-uT*vec2(.09,.13))*.4;float x=d/uVue;x*=1.+(n-.5)*.5*(1.-smoothstep(.6,1.,x));x+=.12*exp(-max(p.y,0.)*1.6)*smoothstep(.1,.5,x);x=clamp((x-.1)/.9,0.,1.);return x*x*(3.-2.*x)*.35+.65*x*x;}
vec3 lampes(vec3 p,vec3 n,float enr){vec3 s=vec3(0);for(int i=0;i<${NL};i++){vec3 l=uL[i].xyz-p;float d=length(l);float a=max(0.,1.-d/uL[i].w);s+=uLC[i]*a*a*(enr+(1.-enr)*max(0.,dot(n,l/max(d,.01))));}return s;}
vec3 eclaire(vec3 b,vec3 n,vec3 p,float ao){vec3 sol=vec3(.30,.30,.34),ciel=uBas*.95+.12;float w=max(0.,(dot(n,uSol)+.45)/1.45);return b*((mix(sol,ciel,n.y*.5+.5))*ao+uChaud*w*w*.75*mix(ao,1.,.4)+lampes(p,n,.3)*mix(ao,1.,.3));}`;
const OBJ_V = /* glsl */`
attribute vec3 aC,aX; varying vec3 vC,vN,vP,vX;
#ifdef VENT
uniform float uT;
#endif
void main(){vC=pow(aC,vec3(2.2));vX=aX;vec4 p=vec4(position,1.);vec3 n=normal;
#ifdef USE_INSTANCING
p=instanceMatrix*p;n=mat3(instanceMatrix)*n;
#endif
p=modelMatrix*p;
#ifdef VENT
float k=max(0.,position.y-1.6);p.xz+=vec2(sin(uT*1.1+p.x*.4+position.y),cos(uT*.9+p.z*.4+position.x*2.))*.028*k;
#endif
vP=p.xyz;vN=mat3(modelMatrix)*n;gl_Position=projectionMatrix*viewMatrix*p;}`;
const OBJ_F = COMMUN + /* glsl */`
uniform vec3 uTeinte; varying vec3 vC,vN,vP,vX;
void main(){vec3 n=normalize(vN),v=vP-cameraPosition;float d=length(v);v/=d;vec3 b=mix(vC,vC*uTeinte,step(.002,vX.z));
vec3 c=eclaire(b,n,vP,vX.x*vX.x*.85+.15);float f=voile(vP,d);c+=brume(v)*pow(1.-max(0.,-dot(n,v)),3.)*.3*vX.x;
c=mix(c,brume(v),f);c=mix(c,b*1.5+.08,vX.y*(1.-smoothstep(.55,1.5,d/uVue)));gl_FragColor=vec4(c,1.);
#include <colorspace_fragment>
}`;
const obj = (o = {}) => new THREE.ShaderMaterial({ uniforms: { ...U, uTeinte: { value: lin(o.teinte || '#ffffff') } }, vertexShader: OBJ_V, fragmentShader: OBJ_F, defines: o.vent ? { VENT: 1 } : {} });
export const M_OBJ = obj(); const M_VENT = obj({ vent: true }), M_T = new Map();
const teinte = (c) => { if (!M_T.has(c)) M_T.set(c, obj({ teinte: c })); return M_T.get(c); };

// ---------- Modèles (fabriqués dans Blender, voir modeles/fabrique.py) ----------
export const MOD = {};
export function lireModeles(brut) {
  const b = brut[0] === 31 && brut[1] === 139 ? gunzipSync(brut) : brut, dv = new DataView(b.buffer, b.byteOffset), nt = dv.getUint32(0, true), tete = JSON.parse(new TextDecoder().decode(b.subarray(4, 4 + nt))); let o = 4 + nt;
  for (const [nom, n, e, amp] of tete) {
    const p = new Float32Array(n * 3), c = new Uint8Array(n * 3), x = new Uint8Array(n * 3);
    for (let i = 0; i < n; i++, o += 12) { for (let k = 0; k < 3; k++) { p[i * 3 + k] = dv.getInt16(o + k * 2, true) * e; c[i * 3 + k] = b[o + 6 + k]; } x[i * 3] = b[o + 9]; x[i * 3 + 1] = b[o + 10]; x[i * 3 + 2] = b[o + 11] * 255; }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(p, 3)); g.setAttribute('aC', new THREE.BufferAttribute(c, 3, true)); g.setAttribute('aX', new THREE.BufferAttribute(x, 3, true)); g.computeVertexNormals(); g.computeBoundingSphere();
    MOD[nom] = { g, amp };
  }
}

// ---------- Halos des ampoules ----------
export const M_HALO = new THREE.ShaderMaterial({
  uniforms: U, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
  vertexShader: /* glsl */`attribute vec4 aO; attribute vec4 aK; uniform float uT,uVue; varying vec2 vU; varying vec3 vK;
  void main(){vU=position.xy*2.;vec4 m=modelViewMatrix*vec4(aO.xyz,1.);float d=length(m.xyz);float s=aO.w*(1.+d*.09);m.xyz*=1.-min(.12,.25/d);m.xy+=position.xy*s;float cl=.72+.28*sin(uT*2.6+aK.w*1.57);vK=pow(aK.rgb,vec3(2.2))*cl*(1.-smoothstep(.45,1.55,d/uVue))*smoothstep(.3,2.,d);gl_Position=projectionMatrix*m;}`,
  fragmentShader: /* glsl */`varying vec2 vU; varying vec3 vK; void main(){float r=length(vU);float a=max(0.,1.-r);a=a*a*a*.42+smoothstep(.16,.0,r)*.35;gl_FragColor=vec4(vK*a,1.);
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
export function piece(nom, vent) { const m = new THREE.Mesh(MOD[nom].g, vent ? M_VENT : M_OBJ); const a = MOD[nom].amp; if (a.length) { HALO[nom] ||= halos(a.map(([x, y, z, r, c]) => [x, y, z, r * 9, c])).geometry; const h = new THREE.Mesh(HALO[nom], M_HALO); h.frustumCulled = false; h.renderOrder = 5; m.add(h); } return m; }

// Lumières posées sur chaque modèle : [x, y, z, portée, couleur, force, rayon du halo]
export const LUM = {
  lampe: [[0, 3.5, 0, 8.5, '#ffc46b', 1.5, 2.6]], manege: [[0, 3.6, 5.4, 10, '#ffb36e', 1.25, 0], [4.6, 3.6, -3, 9, '#ff9ccb', 0.9, 0], [-4.6, 3.6, -3, 9, '#ffc46b', 0.9, 0]], roue: [[0, 2.4, 2.6, 9, '#ff9a7a', 1.1, 0]],
  radio: [[-1.1, 2.2, 1.9, 6.5, '#ffc877', 1.2, 2], [1.65, 2.2, 1.5, 4, '#ffc877', 0.6, 1.4]], clocher: [[0, 7.4, 2.8, 9, '#ffd98a', 0.9, 3.2]], carillon: [[0, 2.4, 1.6, 8, '#ff9bd0', 1.2, 0]], groupe: [[0.62, 1.1, 1.1, 2.5, '#9be88a', 0.5, 0]],
  tente: [[0, 1.5, 2.9, 6, '#ffb86b', 1.0, 0]], stand: [[0, 2.2, 1.2, 5.5, '#ffc46b', 1.15, 0]], fontaine: [[0, 1.3, 0, 6, '#8fe0f0', 0.7, 0]], enseigne: [[-3, 1.2, 2.6, 8, '#ffc46b', 0.6, 0], [3, 1.2, 2.6, 8, '#ffa3cf', 0.5, 0]],
};
export const FAIRE = {
  manege(g, an) { const t = piece('manege_toit'), ch = []; g.add(piece('manege_socle'), t); for (let i = 0; i < 8; i++) { const a = i / 8 * 6.283, c = piece('cheval' + i % 3); c.position.set(Math.cos(a) * 3.8, 1.75, -Math.sin(a) * 3.8); c.rotation.y = a; t.add(c); ch.push(c); } an.push((s) => { t.rotation.y = s * 0.38; ch.forEach((c, i) => { c.position.y = 1.75 + Math.sin(s * 1.9 + i * 1.6) * 0.3; }); }); },
  roue(g, an) { const j = piece('roue_jante'), na = []; j.position.y = 7.2; g.add(piece('roue_socle'), j); for (let i = 0; i < 10; i++) { const n = piece('nacelle' + i % 3); g.add(n); na.push(n); } an.push((s) => { const r = s * 0.09; j.rotation.z = r; na.forEach((n, i) => { const a = i / 10 * 6.283 + r; n.position.set(Math.cos(a) * 6, 7.2 + Math.sin(a) * 6, 0); n.rotation.z = Math.sin(s * 1.3 + i) * 0.05; }); }); },
  clocher(g, an) { const c = piece('cloche_clocher'); c.position.y = 11.7; g.add(piece('clocher'), c); an.push((s) => { c.rotation.z = Math.sin(s * 1.6) * 0.1; }); },
  chien(g, an) { const c = piece('chien'); c.position.set(0.1, 0, 1.15); c.rotation.y = 0.35; g.add(piece('niche'), c); an.push((s) => { c.rotation.z = Math.sin(s * 2) * 0.02; c.scale.y = 1 + Math.sin(s * 3) * 0.015; }); },
  radio(g) { g.add(piece('caravane')); }, carillon(g) { g.add(piece('grand_arbre', true)); }, groupe(g, an) { const m = piece('groupe'); g.add(m); an.push((s) => { m.position.y = Math.sin(s * 60) * 0.008; }); },
  fontaine(g, an) { g.add(piece('fontaine')); const n = 90, m = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(0.05, 0), M_GOUTTE, n), t = new THREE.Matrix4(); m.frustumCulled = false; g.add(m); an.push((s) => { for (let i = 0; i < n; i++) { const k = (s * 0.75 + i / n * 7.13) % 1, a = i * 2.4, h = i % 3; const r = h ? 0.95 + k * 0.5 : k * 0.75, y = h ? 2.15 + k * 0.5 - k * k * 2.1 : 3.8 + k * 1.2 - k * k * 2.8; t.makeScale(1, 1.5, 1).setPosition(Math.cos(a) * r, y, Math.sin(a) * r); m.setMatrixAt(i, t); } m.instanceMatrix.needsUpdate = true; }); },
  etang(g) { const e = new THREE.Mesh(new THREE.CircleGeometry(5.5, 32).rotateX(-Math.PI / 2), M_EAU); e.position.y = 0.07; g.add(e, piece('etang')); },
  tente(g, an, o) { g.add(piece('tente' + Math.floor(o.teinte * 3))); }, stand(g, an, o) { g.add(piece('stand' + Math.floor(o.teinte * 3))); },
  arbre(g, an, o) { g.scale.setScalar(0.95 + (o.teinte * 7 % 1) * 0.5); g.add(piece('arbre' + Math.floor(o.teinte * 3), true)); },
};
const EAU_V = `varying vec3 vP; void main(){vec4 p=modelMatrix*vec4(position,1.);vP=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}`;
const REFLET = /* glsl */`vec3 reflets(vec3 p,vec3 v,vec3 n){vec3 r=reflect(v,n);vec3 c=brume(normalize(vec3(r.x,abs(r.y),r.z)));for(int i=0;i<${NL};i++){vec3 l=uL[i].xyz-p;float d=length(l);c+=uLC[i]*pow(max(0.,dot(r,l/d)),60.)*2.4*max(0.,1.-d/(uL[i].w*1.8));}return c;}`;
const M_EAU = new THREE.ShaderMaterial({ uniforms: U, vertexShader: EAU_V, fragmentShader: COMMUN + REFLET + /* glsl */`varying vec3 vP; void main(){vec3 v=vP-cameraPosition;float d=length(v);v/=d;vec2 q=vP.xz;vec3 n=normalize(vec3(sin(q.x*3.+uT*1.2+sin(q.y*2.1))*.035+sin(q.y*7.-uT*1.7)*.02,1.,cos(q.y*3.3-uT)*.035+sin(q.x*6.+uT*1.4)*.02));float f=.18+.75*pow(1.-max(0.,-v.y),3.);vec3 c=mix(vec3(.03,.12,.15),reflets(vP,v,n),f);c=mix(c,brume(v),voile(vP,d));gl_FragColor=vec4(c,1.);
#include <colorspace_fragment>
}` });
const M_GOUTTE = new THREE.ShaderMaterial({ uniforms: U, vertexShader: `varying vec3 vP; void main(){vec4 p=modelMatrix*instanceMatrix*vec4(position,1.);vP=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}`, fragmentShader: COMMUN + /* glsl */`varying vec3 vP; void main(){vec3 v=vP-cameraPosition;float d=length(v);gl_FragColor=vec4(mix(vec3(.75,.93,1.),brume(v/d),voile(vP,d)),1.);
#include <colorspace_fragment>
}` });
export const TAILLE = 2 * (RAYON + 6);
const M_SOL = new THREE.ShaderMaterial({ uniforms: U, vertexShader: EAU_V, fragmentShader: COMMUN + REFLET + /* glsl */`varying vec3 vP; uniform sampler2D uCarte;
void main(){vec3 v=vP-cameraPosition;float d=length(v);v/=d;vec2 q=vP.xz;vec3 m=texture2D(uCarte,q/${TAILLE.toFixed(1)}+.5).rgb;float n1=bruit(q*.35),n2=bruit(q*2.3),n3=bruit(q*9.);
vec3 he=mix(vec3(.115,.23,.10),vec3(.27,.40,.13),n1*.6+n2*.4);he=mix(he,vec3(.42,.36,.15),smoothstep(.62,.9,bruit(q*.8+9.))*.5);he*=.82+.3*n3;
float bord=m.r+(n2-.5)*.35+(n3-.5)*.2;float al=smoothstep(.42,.58,bord);vec2 pa=q*2.6+vec2(n2,n1)*.5;float ca=smoothstep(.5,.2,length(fract(pa)-.5+.25*vec2(alea(floor(pa))-.5,alea(floor(pa)+7.)-.5)));vec3 te=mix(vec3(.33,.25,.19),vec3(.50,.41,.31),n1*.5+n3*.5);te=mix(te,vec3(.62,.56,.50)*(.8+.35*alea(floor(pa)+3.)),ca*.75);
vec3 b=mix(he,te,al);vec3 c=eclaire(b,vec3(0.,1.,0.),vP,m.g*m.g);
float fl=smoothstep(.60,.70,bruit(q*.42+31.))*al*m.g;vec3 nn=normalize(vec3(sin(q.x*9.+uT*1.3)*.012,1.,cos(q.y*8.-uT)*.012));c=mix(c,reflets(vP,v,nn),fl*(.35+.6*pow(1.-max(0.,-v.y),2.)));
c=mix(c,brume(v),voile(vP,d));gl_FragColor=vec4(c,1.);
#include <colorspace_fragment>
}` });
const M_CIEL = new THREE.ShaderMaterial({ uniforms: U, side: THREE.BackSide, depthWrite: false, vertexShader: `varying vec3 vD; void main(){vD=position;gl_Position=projectionMatrix*viewMatrix*vec4(position+cameraPosition,1.);}`, fragmentShader: COMMUN + `varying vec3 vD; void main(){gl_FragColor=vec4(brume(normalize(vD)),1.);
#include <colorspace_fragment>
}` });

// ---------- Herbe, nappes de brume, feuilles : suivent la caméra et bouclent ----------
export const M_HERBE = new THREE.ShaderMaterial({ uniforms: { ...U, uS: { value: 24 } }, side: THREE.DoubleSide, vertexShader: COMMUN + /* glsl */`attribute vec4 aO; uniform sampler2D uCarte; uniform float uS; varying vec3 vC2,vP;
void main(){vec2 w=cameraPosition.xz+mod(aO.xy-cameraPosition.xz+uS*.5,uS)-uS*.5;vec3 m=texture2D(uCarte,w/${TAILLE.toFixed(1)}+.5).rgb;float n=bruit(w*.5);float h=(.16+.3*n*aO.w)*(1.-smoothstep(.12,.4,m.r))*smoothstep(.45,.75,m.g);h*=smoothstep(uS*.5,uS*.38,length(w-cameraPosition.xz));if(h<.03)w+=vec2(0.,900.);float a=aO.z*6.283,c=cos(a),s=sin(a);vec3 p=position;p.xz=mat2(c,s,-s,c)*p.xz*(.8+n*.5);float k=p.y*p.y;p.y*=h;p.x+=k*h*(.25+.3*sin(uT*1.5+w.x*.6+w.y*.3));p.z+=k*h*.2*cos(uT*1.2+w.y*.7);vec2 e=w+p.xz-cameraPosition.xz;p.xz+=normalize(e+.001)*k*.3*smoothstep(.9,.2,length(e));
vP=vec3(w.x+p.x,p.y,w.y+p.z);float n1=bruit(w*.35),n2=bruit(w*2.3);vec3 b=mix(vec3(.13,.26,.10),vec3(.34,.50,.15),n1*.5+n2*.3+.2*aO.w);b=mix(b,vec3(.60,.50,.20),step(.86,aO.w)*.6);vC2=eclaire(b*(.55+.75*position.y),vec3(0.,1.,0.),vP,m.g*m.g);gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.);}`,
  fragmentShader: COMMUN + `varying vec3 vC2,vP; void main(){vec3 v=vP-cameraPosition;float d=length(v);gl_FragColor=vec4(mix(vC2,brume(v/d),voile(vP,d)),1.);
#include <colorspace_fragment>
}` });
const M_NAPPE = new THREE.ShaderMaterial({ uniforms: U, transparent: true, depthWrite: false, vertexShader: /* glsl */`attribute vec4 aO; uniform float uT,uVue; varying vec2 vU; varying float vA; varying vec3 vP;
void main(){vU=uv;float S=uVue*2.2;vec2 b=aO.xy*S+uT*vec2(.35,.2)*(.6+aO.w);vec2 w=cameraPosition.xz+mod(b-cameraPosition.xz+S*.5,S)-S*.5;vec3 c=vec3(w.x,.35+aO.z*1.9,w.y);float d=distance(c,cameraPosition);vA=smoothstep(1.2,4.,d)*smoothstep(uVue*1.1,uVue*.6,d)*(.6+.4*aO.w);vec4 m=viewMatrix*vec4(c,1.);m.xy+=position.xy*vec2(5.5+aO.w*4.,1.7+aO.z*1.3);vP=c;gl_Position=projectionMatrix*m;}`,
  fragmentShader: COMMUN + /* glsl */`varying vec2 vU; varying float vA; varying vec3 vP; void main(){vec2 q=vU-.5;float n=bruit(vU*vec2(5.,3.)+vP.x*.3+uT*.12)*.6+bruit(vU*vec2(11.,6.)-uT*.1)*.4;float a=smoothstep(.5,.05,length(q))*smoothstep(.25,.85,n+.15)*vA*.42;vec3 v=normalize(vP-cameraPosition);gl_FragColor=vec4(brume(v)*1.06+lampes(vP,vec3(0.,1.,0.),1.)*.16,a);
#include <colorspace_fragment>
}` });
export const M_FEUILLE = new THREE.ShaderMaterial({ uniforms: U, side: THREE.DoubleSide, vertexShader: /* glsl */`attribute vec4 aO; uniform float uT; varying vec3 vP; varying float vK;
void main(){float S=18.;vec2 b=aO.xy*S+uT*vec2(.5,.3)+vec2(sin(uT*.9+aO.w*20.),cos(uT*.7+aO.w*30.))*.5;vec2 w=cameraPosition.xz+mod(b-cameraPosition.xz+S*.5,S)-S*.5;float y=mod(aO.z*7.-uT*(.28+.2*aO.w),7.);float a=uT*(1.+aO.w)+aO.w*9.,c=cos(a),s=sin(a);vec3 p=position;p.yz=mat2(c,s,-s,c)*p.yz;p.xy=mat2(c,-s,s,c)*p.xy;vP=vec3(w.x,y,w.y)+p;vK=aO.w;gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.);}`,
  fragmentShader: COMMUN + /* glsl */`varying vec3 vP; varying float vK; void main(){vec3 v=vP-cameraPosition;float d=length(v);vec3 b=vK<.35?vec3(.80,.25,.06):vK<.7?vec3(.95,.55,.10):vec3(.95,.35,.45);gl_FragColor=vec4(mix(eclaire(b,vec3(0.,1.,0.),vP,1.),brume(v/d),voile(vP,d)),1.);
#include <colorspace_fragment>
}` });
export function nuee(geo, mat, n, f) { const g = new THREE.InstancedBufferGeometry(); g.index = geo.index; for (const k in geo.attributes) g.setAttribute(k, geo.attributes[k]); const h = hasard(n), a = new Float32Array(n * 4); for (let i = 0; i < n * 4; i++) a[i] = h(); if (f) for (let i = 0; i < n; i++) { a[i * 4] *= f; a[i * 4 + 1] *= f; } g.setAttribute('aO', new THREE.InstancedBufferAttribute(a, 4)); g.instanceCount = n; const m = new THREE.Mesh(g, mat); m.frustumCulled = false; return m; }
export const TOUFFE = (() => { const v = []; for (let i = 0; i < 5; i++) { const a = i * 1.257, x = Math.cos(a) * 0.07, z = Math.sin(a) * 0.07, w = 0.022, t = a + 1.3; v.push(x - Math.cos(t) * w, 0, z - Math.sin(t) * w, x + Math.cos(t) * w, 0, z + Math.sin(t) * w, x * 2.4, 0.75 + (i % 3) * 0.16, z * 2.4); } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(v, 3)); return g; })();

// ---------- Construire un lieu ----------
export function carteSol(p) { // rouge : allées ; vert : ombre de contact sous les objets
  const c = document.createElement('canvas'), n = c.width = c.height = 1024, x = c.getContext('2d'), k = n / TAILLE, X = (v) => (v + TAILLE / 2) * k; x.fillStyle = '#00ff00'; x.fillRect(0, 0, n, n);
  x.globalCompositeOperation = 'lighter'; x.strokeStyle = '#ff0000'; x.lineCap = 'round'; x.filter = 'blur(5px)'; x.lineWidth = 3.3 * k; for (const o of p.reperes) { if (o === p.centre) continue; x.beginPath(); x.moveTo(X(p.centre.x), X(p.centre.z)); x.lineTo(X(o.x), X(o.z)); x.stroke(); }
  x.fillStyle = '#ff0000'; for (const o of p.reperes) { if (o.cle === 'etang') continue; x.beginPath(); x.arc(X(o.x), X(o.z), (o.r + (o === p.centre ? 3.4 : 1.8)) * k, 0, 7); x.fill(); }
  x.globalCompositeOperation = 'multiply'; for (const o of [...p.reperes, ...p.decors]) { const r = o.type === 'arbre' ? 1.7 : o.r * 1.12 + 0.25, g = x.createRadialGradient(X(o.x), X(o.z), 0, X(o.x), X(o.z), r * k * 1.35), f = o.type === 'arbre' ? 120 : o.cle === 'etang' ? 60 : o.type === 'fleurs' ? 255 : 90; g.addColorStop(0, `rgb(255,${f},255)`); g.addColorStop(0.62, `rgb(255,${f},255)`); g.addColorStop(1, '#fff'); x.fillStyle = g; x.beginPath(); x.arc(X(o.x), X(o.z), r * k * 1.35, 0, 7); x.fill(); }
  const t = new THREE.CanvasTexture(c); t.flipY = false; t.colorSpace = THREE.NoColorSpace; t.generateMipmaps = false; t.minFilter = THREE.LinearFilter; return t;
}
export function guirlandes(p, papier) { // fils d'ampoules entre réverbères, tentes et stands proches
  const pts = [...p.decors, ...p.reperes].map((o) => ({ o, y: { lampe: 3.75, tente: 4.3, stand: 3.1, manege: 5.6, radio: 3.0, clocher: 8.6 }[o.type || o.cle], n: 0 })).filter((a) => a.y), paires = [];
  for (let i = 0; i < pts.length; i++) for (let j = i + 1; j < pts.length; j++) { const a = pts[i], b = pts[j], d = Math.hypot(a.o.x - b.o.x, a.o.z - b.o.z); if (d > 4 && d < 13.5 && (a.o.type === 'lampe' || b.o.type === 'lampe')) paires.push([d, a, b]); }
  paires.sort((a, b) => a[0] - b[0]); const pos = [], c = [], x = [], ha = [], cou = ['#ffd98a', '#ff6a55', '#7fc4ff', '#9be88a', '#ff9bd0'], ico = new THREE.IcosahedronGeometry(0.085, 0).attributes.position.array; let q = 0;
  const tri = (a, col, e) => { for (let i = 0; i < a.length; i += 3) { pos.push(a[i], a[i + 1], a[i + 2]); c.push(...col); x.push(255, e, 0); } };
  for (const [d, a, b] of paires) {
    if (a.n > 2 || b.n > 2) continue; a.n++; b.n++; const n = Math.round(d / 0.62), P = (t) => [a.o.x + (b.o.x - a.o.x) * t, a.y + (b.y - a.y) * t - Math.sin(Math.PI * t) * d * 0.09, a.o.z + (b.o.z - a.o.z) * t];
    for (let i = 0; i < n; i++) { const u = P(i / n), v = P((i + 1) / n), e = 0.012; tri([u[0], u[1] - e, u[2], v[0], v[1] - e, v[2], v[0], v[1] + e, v[2], u[0], u[1] - e, u[2], v[0], v[1] + e, v[2], u[0], u[1] + e, u[2], v[0], v[1] - e, v[2], u[0], u[1] - e, u[2], v[0], v[1] + e, v[2], v[0], v[1] + e, v[2], u[0], u[1] - e, u[2], u[0], u[1] + e, u[2]], [30, 36, 64], 0); if (i && papier) { const k = cou[q++ % 5], col = new THREE.Color().setStyle(k, THREE.LinearSRGBColorSpace), dx = (v[0] - u[0]) * 0.36, dz = (v[2] - u[2]) * 0.36; tri([u[0] - dx, u[1], u[2] - dz, u[0] + dx, u[1], u[2] + dz, u[0], u[1] - 0.42, u[2], u[0] + dx, u[1], u[2] + dz, u[0] - dx, u[1], u[2] - dz, u[0], u[1] - 0.42, u[2]], [col.r * 255, col.g * 255, col.b * 255], 0); } else if (i) { const k = cou[q++ % 5], col = new THREE.Color().setStyle(k, THREE.LinearSRGBColorSpace); tri(Array.from(ico, (w, z) => w + [u[0], u[1] - 0.1, u[2]][z % 3]), [col.r * 255, col.g * 255, col.b * 255], 240); ha.push([u[0], u[1] - 0.1, u[2], 0.85, k]); } }
  }
  if (!pos.length) return new THREE.Group(); const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('aC', new THREE.BufferAttribute(new Uint8Array(c), 3, true)); g.setAttribute('aX', new THREE.BufferAttribute(new Uint8Array(x), 3, true)); g.computeVertexNormals(); const m = new THREE.Mesh(g, M_OBJ); m.frustumCulled = false; if (ha.length) m.add(halos(ha)); return m;
}
export function construire(p, { cloture = true } = {}) {
  const monde = new THREE.Group(), objets = [], lum = []; U.uCarte.value?.dispose(); U.uCarte.value = carteSol(p);
  const ciel = new THREE.Mesh(new THREE.SphereGeometry(30, 24, 14), M_CIEL); ciel.frustumCulled = false; ciel.renderOrder = -1; monde.add(ciel, new THREE.Mesh(new THREE.PlaneGeometry(TAILLE + 60, TAILLE + 60).rotateX(-Math.PI / 2), M_SOL), guirlandes(p));
  for (const o of [...p.reperes, ...p.decors]) {
    const g = new THREE.Group(), la = [], cle = o.cle || o.type; g.position.set(o.x, 0, o.z); g.rotation.y = o.rot; FAIRE[cle] ? FAIRE[cle](g, la, o) : g.add(piece(cle)); monde.add(g); objets.push({ g, la, x: o.x, z: o.z, r: o.r + (cle === 'roue' ? 6 : 1.5) });
    const c = Math.cos(o.rot), s = Math.sin(o.rot), hl = []; for (const [x, y, z, r, k, f, h] of LUM[cle] || []) { const col = lin(k); lum.push({ p: new THREE.Vector3(o.x + x * c + z * s, y, o.z - x * s + z * c), r, c: new THREE.Vector3(col.r, col.g, col.b).multiplyScalar(f * 1.5) }); if (h) hl.push([x, y, z, h, k]); } if (hl.length) g.add(halos(hl));
  }
  if (cloture) { const R = RAYON + 0.5, n = Math.floor(2 * Math.PI * R / 3.06); for (let i = 0; i < n; i++) { const a = i / n * 6.2832, m = piece('cloture'); m.position.set(Math.cos(a) * R, 0, Math.sin(a) * R); m.rotation.y = -a - Math.PI / 2; m.scale.x = 2 * Math.PI * R / n / 3.06; monde.add(m); objets.push({ g: m, la: [], x: m.position.x, z: m.position.z, r: 1.6 }); } }
  const herbe = nuee(TOUFFE, M_HERBE, qualite === 'beau' ? 15000 : 4500, 24), nappes = nuee(new THREE.PlaneGeometry(1, 1), M_NAPPE, qualite === 'beau' ? 34 : 14), feuilles = nuee(new THREE.PlaneGeometry(0.13, 0.08), M_FEUILLE, 70); nappes.renderOrder = 6; monde.add(herbe, nappes, feuilles); let der = 0;
  return { monde, animer(s, x, z) {
    U.uT.value = s; const vue = U.uVue.value; for (const o of objets) { o.g.visible = Math.hypot(o.x - x, o.z - z) - o.r < vue * 1.5; if (o.g.visible) for (const f of o.la) f(s); }
    if (s - der > 0.05 || s < der) { der = s; for (const l of lum) l.d = Math.hypot(l.p.x - x, l.p.z - z); lum.sort((a, b) => a.d - l0(b)); for (let i = 0; i < NL; i++) { const l = lum[i]; if (!l) { U.uLC.value[i].set(0, 0, 0); continue; } U.uL.value[i].set(l.p.x, l.p.y, l.p.z, l.r); const lim = lum[NL]?.d ?? 99; U.uLC.value[i].copy(l.c).multiplyScalar(Math.max(0, Math.min(1, (lim - l.d) / 3))); } }
  }, liberer() { monde.traverse((o) => { if (o.geometry && !Object.values(MOD).some((m) => m.g === o.geometry) && !Object.values(HALO).includes(o.geometry) && o.geometry !== TOUFFE) o.geometry.dispose(); }); } };
}
const l0 = (l) => l.d;

// ---------- Personnages ----------
const M_OMBRE = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, vertexShader: `varying vec2 vU; void main(){vU=uv-.5;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`, fragmentShader: `varying vec2 vU; void main(){gl_FragColor=vec4(.03,.05,.10,.5*smoothstep(.5,.1,length(vU)));}` });
function etiquette(nom, coul) { const c = document.createElement('canvas'); c.width = 512; c.height = 112; const x = c.getContext('2d'); x.font = '52px Bungee, sans-serif'; x.textAlign = 'center'; const l = Math.min(500, x.measureText(nom).width + 56); x.fillStyle = '#16243b'; x.beginPath(); x.roundRect(256 - l / 2, 8, l, 84, 14); x.fill(); x.fillStyle = coul; x.beginPath(); x.roundRect(256 - l / 2, 78, l, 18, [0, 0, 14, 14]); x.fill(); x.fillStyle = '#fff'; x.fillText(nom, 256, 64, 470); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; }
export function bonhomme(coul, nom, instr) {
  const g = new THREE.Group(), c = new THREE.Group(), T = teinte(coul), P = (n) => new THREE.Mesh(MOD[n].g, T); g.add(c); c.add(P('corps'));
  const bras = [-1, 1].map((s) => { const b = P('bras'); b.position.set(s * 0.36, 1.1, 0); b.rotation.z = s * 0.22; c.add(b); return b; }), jambes = [-1, 1].map((s) => { const j = P('jambe'); j.position.set(s * 0.18, 0.46, 0); g.add(j); return j; });
  const om = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 1.5).rotateX(-Math.PI / 2), M_OMBRE); om.position.y = 0.035; g.add(om);
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: etiquette(nom, coul), toneMapped: false })); s.scale.set(1.75, 0.383, 1); s.position.y = 2.85; s.renderOrder = 8; g.add(s);
  const u = g.userData = { pas: 0, cri: 0, salut: 0, inst: null, corps: c, etiq: s }; u.instrument = (i) => { if (u.inst) bras[1].remove(u.inst); u.inst = new THREE.Mesh(MOD['inst' + i].g, M_OBJ); u.inst.position.set(0, -0.72, -0.08); u.inst.rotation.x = 0.2; bras[1].add(u.inst); }; u.instrument(instr);
  u.animer = (dt, t, marche) => {
    if (marche) u.pas += dt * (marche === 2 ? 12.5 : 8.5); const a = marche ? Math.sin(u.pas) * (marche === 2 ? 0.85 : 0.6) : 0; jambes[0].rotation.x = a; jambes[1].rotation.x = -a; u.cri = Math.max(0, u.cri - dt); u.salut = Math.max(0, u.salut - dt);
    const k = Math.min(1, u.cri * 4), sa = Math.min(1, u.salut * 4); bras[0].rotation.x = -a * 0.8 * (1 - sa); bras[0].rotation.z = -0.22 - sa * (2.5 + Math.sin(t * 11) * 0.3); bras[1].rotation.x = a * 0.6 * (1 - k) + (k ? k * (1.95 + Math.sin(t * 24) * 0.07) : 0.25); if (u.inst) u.inst.rotation.x = 0.2 - k * 1.9;
    c.position.y = marche ? Math.abs(Math.sin(u.pas)) * 0.07 : 0; c.rotation.x = marche === 2 ? -0.14 : marche ? -0.05 : k * 0.06; c.rotation.z = marche ? Math.sin(u.pas) * 0.035 : Math.sin(t * 1.3) * 0.012; const sq = k ? Math.sin(t * 24) * 0.018 : Math.sin(t * 2.1) * 0.008; c.scale.set(1 - sq, 1 + sq, 1 - sq);
  };
  return g;
}
// Sa propre main, visible en bas à droite
export function main(coul, i) { const g = new THREE.Group(), b = new THREE.Mesh(MOD.bras.g, teinte(coul)), n = new THREE.Mesh(MOD['inst' + i].g, M_OBJ); b.rotation.x = 1.75; b.position.set(0, 0, 0.1); n.position.set(0, 0.16, -0.5); g.add(b, n); g.scale.setScalar(0.36); return g; }

// ---------- Moteur ----------
export let qualite = 'beau';
export const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(70, 1, 0.06, 90); cam.rotation.order = 'YXZ'; scene.add(cam);
let rendu, compo, bloom, dens = 1;
export function densite(d) { dens = d; taille(); }
export function demarrer(toile) { rendu = new THREE.WebGLRenderer({ canvas: toile, antialias: true, powerPreference: 'high-performance', preserveDrawingBuffer: matchMedia('(pointer: coarse)').matches }); rendu.info.autoReset = true; }
export function regler(q) { qualite = q; taille(); }
export function taille() {
  const L = innerWidth, H = innerHeight, d = Math.min(devicePixelRatio, qualite === 'beau' ? 1.5 : dens); rendu.setPixelRatio(d); rendu.setSize(L, H, false); cam.aspect = L / H; cam.updateProjectionMatrix(); compo?.dispose(); compo = null;
  if (qualite !== 'beau') return;
  compo = new EffectComposer(rendu, new THREE.WebGLRenderTarget(L * d, H * d, { type: THREE.HalfFloatType, samples: 4 })); compo.addPass(new RenderPass(scene, cam)); bloom = new UnrealBloomPass(new THREE.Vector2(L / 2, H / 2), 0.34, 0.7, 0.95); compo.addPass(bloom);
  compo.addPass(new ShaderPass({ uniforms: { tDiffuse: { value: null }, uT: U.uT }, vertexShader: `varying vec2 vU; void main(){vU=uv;gl_Position=vec4(position.xy,0.,1.);}`, fragmentShader: /* glsl */`uniform sampler2D tDiffuse; uniform float uT; varying vec2 vU; void main(){vec3 c=texture2D(tDiffuse,vU).rgb;c=c*1.04/(1.+max(vec3(0.),c-.72)*.55);float g=dot(c,vec3(.2,.7,.1));c=mix(vec3(g),c,1.14);vec2 q=vU-.5;c*=1.-dot(q,q)*.42;c+=(fract(sin(dot(vU*913.+fract(uT),vec2(12.9898,78.233)))*43758.5)-.5)*.014;gl_FragColor=vec4(max(c,0.),1.);
  #include <colorspace_fragment>
  }` }));
}
export function dessiner() { if (compo) compo.render(); else rendu.render(scene, cam); }
// Vignettes des instruments, rendues une fois à partir des vrais modèles
export function vignettes() {
  const n = 160, rt = new THREE.WebGLRenderTarget(n, n, { samples: 4 }), s = new THREE.Scene(), c = new THREE.PerspectiveCamera(26, 1, 0.1, 20), px = new Uint8Array(n * n * 4), sv = U.uVue.value, sl = U.uLC.value.map((v) => v.clone()); U.uVue.value = 500; U.uLC.value.forEach((v) => v.set(0.12, 0.11, 0.1)); U.uL.value.forEach((l) => l.set(1, 2, 2, 9)); const r = [];
  for (let i = 0; i < 6; i++) { const m = new THREE.Mesh(MOD['inst' + i].g, M_OBJ), b = MOD['inst' + i].g.boundingSphere; m.rotation.set(0.15, [2.5, 0.5, 2.1, 2.8, 2.1, 2.0][i], 0); s.add(m); const o = b.center.clone().applyEuler(m.rotation); c.position.set(o.x, o.y + b.radius * 1.2, o.z + b.radius * 4.6); c.lookAt(o); rendu.setRenderTarget(rt); rendu.setClearColor(0, 0); rendu.clear(); rendu.render(s, c); rendu.readRenderTargetPixels(rt, 0, 0, n, n, px); const k = document.createElement('canvas'); k.width = k.height = n; const x = k.getContext('2d'), im = x.createImageData(n, n); for (let y = 0; y < n; y++) for (let q = 0; q < n; q++) { const a = ((n - 1 - y) * n + q) * 4, d = (y * n + q) * 4; for (let z = 0; z < 3; z++) im.data[d + z] = 255 * Math.pow(px[a + z] / 255, 1 / 2.2); im.data[d + 3] = px[a + 3]; } x.putImageData(im, 0, 0); r.push(k.toDataURL()); s.remove(m); }
  rendu.setRenderTarget(null); rt.dispose(); U.uVue.value = sv; U.uLC.value.forEach((v, i) => v.copy(sl[i])); return r;
}

// Petite forme d'une seule couleur (sert à l'impression des cartes)
export function teinteSimple(geo, coul) { const g = geo.toNonIndexed(), n = g.attributes.position.count, c = new THREE.Color().setStyle(coul, THREE.LinearSRGBColorSpace), a = new Uint8Array(n * 3), x = new Uint8Array(n * 3); for (let i = 0; i < n; i++) { a.set([c.r * 255, c.g * 255, c.b * 255], i * 3); x[i * 3] = 255; } g.setAttribute('aC', new THREE.BufferAttribute(a, 3, true)); g.setAttribute('aX', new THREE.BufferAttribute(x, 3, true)); return new THREE.Mesh(g, M_OBJ); }
