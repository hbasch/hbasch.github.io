// Le rendu : carton découpé, gouache et trait d'encre. La lumière est cuite dans Blender, puis mélangée ici.
import * as THREE from './lib/three.module.min.js';
import * as P from './plan-1798186562.js';
export { THREE };
const V3 = THREE.Vector3, V4 = THREE.Vector4, C = h => new THREE.Color(h), D = './v-1798186562/';
export const teinteDe = h => { const c = parseInt(h.slice(1), 16); return new V3((c >> 16) / 255, (c >> 8 & 255) / 255, (c & 255) / 255); };
// lumières : 0 lampes, 1 ciel, 2 foyer, 3 soleil bas (l'ombre de la vague l'éteint par l'arrière)
export const U = { uL: { value: [new V3(1, .8, .5), new V3(.3, .4, .7), new V3(), new V3()] }, uT: { value: 0 }, uBrume: { value: new V4(.95, .70, .52, .004) }, uBrume2: { value: new V3(1, .78, .5) }, uOmbre: { value: -999 }, uTun: { value: new V3(9999, 9999, 0) }, uFeuC: { value: Array.from({ length: 4 }, () => new V3(1, .46, .13)) }, uFeu: { value: Array.from({ length: 4 }, () => new V4(0, -50, 0, 0)) }, tP: { value: null }, tI: { value: null }, uAllume: { value: 1 }, uFroid: { value: new V3(.56, .56, 1.05) }, uSoleil: { value: new V3(-.97, .17, .17) } };

const SOMMET = /* glsl */`
attribute vec4 coq; attribute vec4 col; attribute vec4 lum;
varying vec4 vC; varying vec2 vUv; varying vec3 vN; varying vec3 vW; varying vec4 vL;
uniform float uEncre;
#ifdef INST
attribute vec4 iT; varying vec4 vI;
#endif
void main() {
  mat4 M = modelMatrix;
  #ifdef USE_INSTANCING
  M = M * instanceMatrix;
  #endif
  vec4 w = M * vec4(position, 1.);
  #ifdef INST
  vI = iT;
  #endif
  vN = normalize(mat3(M) * normal);
  #ifdef TRAIT
  vec3 h = normalize(mat3(M) * coq.xyz); float d = distance(w.xyz, cameraPosition);
  w.xyz += h * clamp(d * .0021, .0035, .06) * uEncre * (1. + .4 * sin(w.x * 6.1 + w.y * 8.3 + w.z * 5.2));
  #endif
  vW = w.xyz; vC = col; vUv = uv; vL = lum;
  gl_Position = projectionMatrix * viewMatrix * w;
}`;
export const PEINTURE = /* glsl */`
uniform vec3 uL[4]; uniform vec4 uBrume, uFeu[4]; uniform vec3 uFeuC[4]; uniform float uT, uOmbre; uniform vec3 uFroid, uBrume2, uTun; uniform sampler2D tP;
// ce qu'il reste de ciel (x) et de soleil (y) ici : dans l'ombre de la vague, sous un tunnel
vec2 jour(vec3 w) { float t = smoothstep(uTun.x - 2.5, uTun.x + 1.5, w.x) * (1. - smoothstep(uTun.y - 1.5, uTun.y + 2.5, w.x)), s = smoothstep(uOmbre - 7., uOmbre + 5., w.x + w.y * 1.4 + (texture2D(tP, w.xz * .06).g - .5) * 6.); return vec2(1. - .93 * t, s * (1. - t)); }
// la gouache : la lumière avance par paliers, et le bord des paliers suit les poils du pinceau
vec3 gouache(vec3 base, vec3 L, float n) {
  float l = dot(L, vec3(.36, .44, .2)); float t = pow(1. - exp(-l * 1.7), .62);
  float q = t * 5. + (n - .5) * .62, f = floor(q); t = mix(t, (f + smoothstep(.22, .78, q - f)) / 5., .72); t = clamp(t, 0., 1.06);
  vec3 h = L / max(max(L.r, max(L.g, L.b)), .002);
  vec3 ombre = base * uFroid * .22 + vec3(.020, .024, .060);
  vec3 demi = base * mix(vec3(.58, .56, .70), h * .72, .62);
  vec3 clair = base * mix(vec3(1.05), h * 1.20, .62) + .05 * h;
  return t < .5 ? mix(ombre, demi, t * 2.) : mix(demi, clair, t * 2. - 1.);
}
vec3 brume(vec3 c, vec3 w) { vec3 v = w - cameraPosition; float d = length(v), k = 1. - exp(-max(0., d - 14.) * uBrume.a); return mix(c, mix(uBrume.rgb, uBrume2, smoothstep(.2, -.95, v.x / max(d, .01))), k); }
vec3 feux(vec3 w, vec3 N) { vec3 L = vec3(0.); for (int i = 0; i < 4; i++) { if (uFeu[i].w <= 0.) continue; vec3 d = uFeu[i].xyz - w; float r = dot(d, d); L += uFeuC[i] * uFeu[i].w / (1. + r * 1.1) * (max(dot(N, d / sqrt(r + .01)), 0.) * .75 + .25); } return L; }
`;
const FRAGMENT = /* glsl */`
varying vec4 vC; varying vec2 vUv; varying vec3 vN; varying vec3 vW; varying vec4 vL;
uniform sampler2D tI; uniform vec4 uSonde; uniform vec3 uDir, uTeinte, uGants, uSoleil; uniform float uAllume, uFlash, uBraise; uniform vec4 uKK;
${PEINTURE}
#ifdef INST
varying vec4 vI;
#endif
void main() {
  float m = floor(vC.a * 15.9375 + .5); vec3 base = vC.rgb; vec3 N = normalize(vN); if (!gl_FrontFacing) N = -N;
  vec3 p1 = texture2D(tP, vUv * .42).rgb, p2 = texture2D(tP, vUv.yx * .11 + .37).rgb; float n = p1.r * .9 + p2.g * .2 - .05;
  #ifdef TRAIT
  gl_FragColor = vec4(brume(mix(vec3(.10, .095, .15), base * .22, .45), vW), 1.); return;
  #endif
  if (m > 5.5 && m < 6.5 || m > 7.5 && m < 8.5) base = texture2D(tI, vUv).rgb;
  if (m < .5 || m > 2.5 && m < 3.5) base *= .91 + .20 * (p1.r - .5) + .24 * (p2.g - .32);
  else if (m < 1.5) { vec2 f = fwidth(vUv); float r = sin(vUv.y * 6.2832 * 34.) * (1. - smoothstep(.004, .016, max(f.x, f.y))); base *= .84 + .30 * p1.b + .045 * r + .12 * (p2.g - .5); }
  else if (m < 2.5) { float a = vUv.x * 30., w = fwidth(a), k = 1. - smoothstep(.18, .6, w), y = .5 + .30 * sin(a * 6.2832), e = abs(vUv.y - y); float o = min(1., smoothstep(.20, .10, e) + step(vUv.y, .13) + step(.87, vUv.y)); base *= mix(.80, mix(.40, 1.06, o), k); }
  #ifdef INST
  if (m > 4.5 && m < 5.5) base = vI.rgb * vC.rgb * 1.28 * (.9 + .2 * p1.r);
  #else
  if (m > 4.5 && m < 5.5) base = uTeinte * vC.rgb * 1.28 * (.9 + .2 * p1.r);
  #endif
  if (m > 6.5 && m < 7.5) base = uGants * vC.rgb * 1.2;
  if (m > 3.5 && m < 4.5) { float k = uAllume; gl_FragColor = vec4(mix(vC.rgb * .3, vec3(1., .93, .70) * (.94 + .1 * p1.r), k), 1.); return; }
  if (m > 8.5 && m < 9.5) { gl_FragColor = vec4(brume(vC.rgb * (1. + .14 * p1.r) * uBraise, vW), 1.); return; }
  vec3 L;
  vec2 j = jour(vW);
  #if defined(STAT)
  vec4 q = vL * vL * uKK; L = uL[0] * q.x + uL[1] * q.y * j.x + uL[2] * q.z + uL[3] * q.w * j.y;
  #else
  float w = clamp(dot(N, uDir) * .55 + .45, 0., 1.); w = .22 + 1.05 * w * w; L = (uL[0] * uSonde.x + uL[1] * uSonde.y * j.x + uL[2] * uSonde.z) * w + uL[3] * uSonde.w * j.y * (.10 + 1.1 * max(0., dot(N, uSoleil)));
  #endif
  L += feux(vW, N) + uFlash;
  if (m > 7.5 && m < 8.5) { gl_FragColor = vec4(brume(base * .9, vW), 1.); return; }
  vec3 c = gouache(base, L, n);
  if (m > 2.5 && m < 3.5) { vec3 v = normalize(cameraPosition - vW); float s = dot(N, normalize(v + vec3(.25, 1., .15))); c += smoothstep(.90, .95, s + (n - .5) * .08) * .34 * min(1., dot(L, vec3(.5))); }
  gl_FragColor = vec4(brume(c, vW), 1.);
}`;
const commun = () => ({ ...U, uKK: { value: K } }); export const K = new V4(1, 1, 1, 1);
export function matiere(defs = {}, o = {}) {
  const un = { ...commun(), uEncre: { value: o.encre ?? 1 }, uSonde: { value: new V4(.3, .3, 0, 0) }, uDir: { value: new V3(.2, 1, .2).normalize() }, uTeinte: { value: new V3(.8, .3, .2) }, uGants: { value: new V3(.93, .72, .22) }, uFlash: { value: 0 }, uBraise: { value: 1 }, ...(o.un || {}) };
  return new THREE.ShaderMaterial({ vertexShader: SOMMET, fragmentShader: FRAGMENT, uniforms: un, defines: defs, side: defs.TRAIT ? THREE.BackSide : o.double ? THREE.DoubleSide : THREE.FrontSide });
}
// ---------- le format des modèles sortis de Blender
export const M = new Map(); export let INFO = {};
export async function modeles(url, suivi) {
  const r = await fetch(url); if (!r.ok) throw new Error(url + ' ' + r.status); const b = await new Response(r.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer(), n = new DataView(b).getUint32(0, true), h = JSON.parse(new TextDecoder().decode(new Uint8Array(b, 4, n))), o = 4 + n;
  const T = (t, k, s) => k in h ? new t(b, o + h[k], (k == 'idx' ? h.ni : h.nv * s)) : null, pos = T(Int16Array, 'pos', 4), nor = T(Int8Array, 'nor', 4), coq = T(Int8Array, 'coq', 4), col = T(Uint8Array, 'col', 4), uv = T(Int16Array, 'uv', 2), lum = T(Uint8Array, 'lum', 4), u1 = T(Uint16Array, 'uv1', 2), idx = T(Uint32Array, 'idx', 1);
  for (const m of h.m) {
    const g = new THREE.BufferGeometry(), a = m.v, z = m.v + m.nv, p = new Float32Array(m.nv * 3), t = new Float32Array(m.nv * 2);
    for (let i = 0; i < m.nv; i++) { for (let k = 0; k < 3; k++) p[i * 3 + k] = pos[(a + i) * 4 + k] / 32767 * m.s + m.c[k]; const e = col[(a + i) * 4 + 3] >> 4, q = e == 6 || e == 8 || e == 10 ? 32767 : 2047; t[i * 2] = uv[(a + i) * 2] / q; t[i * 2 + 1] = uv[(a + i) * 2 + 1] / q; }
    const A = (n, d, s, norme = true) => g.setAttribute(n, new THREE.BufferAttribute(d, s, norme)); A('position', p, 3, false); A('normal', nor.slice(a * 4, z * 4), 4); A('coq', coq.slice(a * 4, z * 4), 4); A('col', col.slice(a * 4, z * 4), 4); A('uv', t, 2, false); if (lum && m.st) A('lum', lum.slice(a * 4, z * 4), 4); 
    const ix = idx.subarray(m.i, m.i + m.ni); g.setIndex(new THREE.BufferAttribute(m.nv < 65536 ? new Uint16Array(ix) : ix.slice(), 1)); g.boundingBox = new THREE.Box3(new V3(m.b[0], m.b[1], m.b[2]), new V3(m.b[3], m.b[4], m.b[5])); g.boundingSphere = g.boundingBox.getBoundingSphere(new THREE.Sphere()); M.set(m.n, g);
  }
  Object.assign(INFO, h); suivi?.(); return h;
}
export const image = (u, o = {}) => new Promise((ok, ko) => new THREE.TextureLoader().load(D + u, t => { t.flipY = false; t.colorSpace = THREE.NoColorSpace; Object.assign(t, o); t.needsUpdate = true; ok(t); }, undefined, ko));
export const ENCRE = matiere({ TRAIT: 1 }); export const ENCRE_FIN = matiere({ TRAIT: 1 }, { encre: .7 });
// un objet mobile : le modèle et son trait partagent la même géométrie
export function objet(n, mat, encre = ENCRE) { const g = M.get(n); if (!g) throw new Error('modèle absent : ' + n); const o = new THREE.Mesh(g, mat); if (encre) { const t = new THREE.Mesh(g, encre); t.raycast = () => { }; o.add(t); } return o; }
// ---------- lumière reçue en un point, pour éclairer ce qui bouge
let S = null; export const prepareSondes = h => { S = { ...h.sondes, b: Uint8Array.from(atob(h.sondes.d), c => c.charCodeAt(0)) }; K.fromArray(h.K); };
export function sonde(x, z, v) { if (!S) return v; const u = Math.max(0, Math.min(S.w - 1.001, (x - S.x0) / (S.x1 - S.x0) * S.w - .5)), w = Math.max(0, Math.min(S.h - 1.001, (z - S.z0) / (S.z1 - S.z0) * S.h - .5)), i = u | 0, j = w | 0, a = u - i, b = w - j, f = k => { const q = (I, J) => S.b[(J * S.w + I) * 4 + k] / 255; const t = (q(i, j) * (1 - a) + q(i + 1, j) * a) * (1 - b) + (q(i, j + 1) * (1 - a) + q(i + 1, j + 1) * a) * b; return t * t * K.getComponent(k); }; return v.set(f(0), f(1), f(2), f(3)); }
// direction d'où vient la lumière la plus forte
export function versLampe(x, y, z, v) { let sx = 0, sy = .9, sz = 0; for (const l of P.LAMPES) { const dx = l[0] - x, dz = l[1] - z, d = dx * dx + dz * dz + 1.4, k = l[2] * 6 / (d * d); sx += dx * k; sz += dz * k; sy += (2.3 - y) * k; } return v.set(sx, sy, sz).normalize(); }
