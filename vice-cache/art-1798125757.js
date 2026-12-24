// Matières, ciel, personnages : tout ce qui fait l'image, sans règle de jeu.
import * as T from 'three';
import { GLTFLoader } from './lib/jsm/loaders/GLTFLoader.js';
import { MeshoptDecoder } from './lib/jsm/libs/meshopt_decoder.module.js';
import { clone as skClone } from './lib/jsm/utils/SkeletonUtils.js';
import { EffectComposer } from './lib/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from './lib/jsm/postprocessing/RenderPass.js';
import { ShaderPass } from './lib/jsm/postprocessing/ShaderPass.js';
import { UnrealBloomPass } from './lib/jsm/postprocessing/UnrealBloomPass.js';
export const V = (x = 0, y = 0, z = 0) => new T.Vector3(x, y, z);
const TL = new T.TextureLoader(), tx = {};
export const tex = (n, s = 1, col = true) => { const k = n + s; if (tx[k]) return tx[k]; const t = tx[k] = TL.load(`./tex/${n}.webp?v=1798125757`); t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(s, s); t.anisotropy = 8; if (col) t.colorSpace = T.SRGBColorSpace; return t; };
// nom de matière dans Blender -> réglages
const DEF = {
  bois: { t: 'bois', s: .9 }, matelas: { t: 'matelas', s: 1.05 }, email: { r: .3, e: .7 }, chrome: { r: .3, m: .7, e: 1.2 }, laiton: { r: .32, m: .6, e: 1 }, metal: { r: .55, m: .2 }, verre: { r: .25, e: .5 }, eau: { r: .2, e: .8 }, feuille: { two: 1 }, toile: { two: 1 }, lampe: { em: '#ffcf80' }, braise: { em: '#ff5a1c' }, oeil: { r: .35 }, peint: { r: .5 }, cuir: { r: .6 }
};
// Ombrage « peint » : deux paliers à transition douce, ombres teintées par le ciel. Appliqué à toutes les matières.
T.ShaderChunk.color_fragment = T.ShaderChunk.color_fragment.replaceAll('*= vColor;', '*= max( vColor, 0. );'); // bords fins : jamais de couleur négative
// le vent et les ombres de nuages partagent une seule horloge
export const UT = { value: 0 };
const CLOUD = `uniform float uT; float cH(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);} float cN(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(cH(i),cH(i+vec2(1,0)),f.x),mix(cH(i+vec2(0,1)),cH(i+vec2(1,1)),f.x),f.y);}
float cloudK(){ vec3 w=transpose(mat3(viewMatrix))*(-vViewPosition)+cameraPosition; vec2 p=w.xz*.021+vec2(uT*.035,uT*.02); float n=cN(p)*.68+cN(p*2.7+3.)*.32; return mix(.42,1.,smoothstep(.36,.52,n+smoothstep(-26.,-6.,w.z)*.4)); }
`;
T.ShaderChunk.lights_physical_pars_fragment = CLOUD + T.ShaderChunk.lights_physical_pars_fragment.replace('vec3 irradiance = dotNL * directLight.color;', 'vec3 irradiance = smoothstep( .47, .60, dot( geometryNormal, directLight.direction ) * .5 + .5 ) * cloudK() * directLight.color;').replace('reflectedLight.directSpecular += irradiance *', 'reflectedLight.directSpecular += min( dotNL, .8 ) * directLight.color * .55 *');
const mats = {}, RIM = new Set(['habit', 'peau', 'poil', 'cuir', 'email', 'peint', 'chrome', 'laiton', 'caoutchouc']);
export function material(name, color) {
  const k = name + (color || ''); if (mats[k]) return mats[k]; const d = DEF[name] || { r: .8 };
  const m = mats[k] = new T.MeshStandardMaterial({ vertexColors: true, roughness: d.r || .9, metalness: d.m || 0, envMapIntensity: d.e || .0, side: d.two ? 2 : 0, color: color || '#fff' }); m.name = name;
  if (d.t) m.map = tex(d.t, d.s);
  if (d.em) { m.emissive.set(d.em); m.emissiveIntensity = .9; }
  const add = d.two ? ' totalEmissiveRadiance += diffuseColor.rgb * .07;' : RIM.has(name) ? ' totalEmissiveRadiance += diffuseColor.rgb * vec3(1.,.82,.6) * pow(1. - saturate(dot(normalize(normal), normalize(vViewPosition))), 3.) * .32;' : '';
  const wind = name == 'feuille'; m.customProgramCacheKey = () => add + wind; m.onBeforeCompile = s => { s.uniforms.uT = UT; if (wind) s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nuniform float uT;').replace('#include <begin_vertex>', `vec3 transformed = position; vec3 wo = vec3(0.);
#ifdef USE_INSTANCING
 wo = instanceMatrix[3].xyz;
#endif
 float wy = max(position.y, 0.), wg = .6 + .6 * sin(uT * .5 + wo.x * .05 + wo.z * .06); transformed.xz += vec2(1., .5) * min(wy * .11, .11) * wg * (sin(uT * 1.9 + wo.x * .4 + wo.z * .3 + position.x * 1.5) + .45 * sin(uT * 4.3 + wo.z * 1.1 + position.z * 2.));`); if (add) s.fragmentShader = s.fragmentShader.replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n' + add); };
  return m;
}
export const LIB = {}; let HUM;
export async function load(onp) {
  const L = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder), files = ['props', 'world', 'extra', 'human'], g = await Promise.all(files.map(async (f, i) => { const r = await L.loadAsync(`./${f}-1798125757.glb`); onp?.(i); return r; }));
  for (const q of g) q.scene.traverse(o => { if (o.isMesh) { o.material = material(o.material.name); o.castShadow = o.receiveShadow = true; } });
  for (const q of g.slice(0, 3)) [...q.scene.children].forEach(o => { LIB[o.name] = o; }); HUM = g[3].scene; HUM.updateMatrixWorld(true);
}
export const make = n => LIB[n].clone();
// un seul appel de dessin par matière pour des centaines de copies
export const CH = [], cull = z => { for (const c of CH) { const d = Math.abs(c.z - z + 14) - c.r; c.im.visible = d < c.far; c.im.castShadow = c.sh && d < 48; } };
export function scatter(scene, name, list, shadow = true) {
  const src = []; LIB[name].traverse(o => o.isMesh && src.push(o)); const D = new T.Object3D();
  for (const o of src) { const im = new T.InstancedMesh(o.geometry, o.material, list.length); list.forEach((p, i) => { D.position.set(p.x, p.y, p.z); D.rotation.set(p.rx || 0, p.ry || 0, p.rz || 0); D.scale.setScalar(p.s || 1); D.updateMatrix(); im.setMatrixAt(i, D.matrix); }); im.castShadow = shadow; im.receiveShadow = true; im.computeBoundingSphere(); scene.add(im); const far = { herbe: 85, coquelicot: 95, lavande: 260, tournesol: 260, ble: 240, muret: 210, buisson: 150, paille: 330, platane: 460, olivier: 420, cypres: 460 }[name] || (/etal|lampadaire/.test(name) ? 190 : /maison|clocher/.test(name) ? 330 : 0); if (far) CH.push({ im, sh: shadow, z: im.boundingSphere.center.z, r: Math.min(60, im.boundingSphere.radius), far }); }
}
// ---------- ciel
const SKYF = `varying vec3 d; uniform vec3 sun, hor, mid, top, glow; uniform float t;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);} float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);} float fb(vec2 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*n(p);p=p*2.03+7.;a*=.5;}return s;}
void main(){ vec3 v=normalize(d); float y=max(v.y,0.); vec3 c=mix(hor,mid,smoothstep(0.,.16,y)); c=mix(c,top,smoothstep(.1,.62,y)); float s=max(dot(v,normalize(sun*vec3(.5,.5,1.15))),0.); c+=glow*(pow(s,8.)*.5+pow(s,90.)*.55+smoothstep(.9988,.9992,s)*3.);
 vec2 p=v.xz/(v.y+.25)*1.1; float q=fb(p*vec2(1.,1.7)+t*.006),k=smoothstep(.52,.60,q)*smoothstep(.05,.2,v.y); vec3 cl=mix(mix(vec3(.62,.55,.56),mid,.55),vec3(.98,.9,.78)*(.35+.65*hor/max(hor.r,.01)),smoothstep(.55,.66,fb(p*vec2(1.,1.7)+sun.xz*.16+t*.006))); c=mix(c,cl,k*.8); gl_FragColor=vec4(c,1.);
 #include <colorspace_fragment>
}`;
export const SUN = V(-.70, .66, -.27).normalize();
export function sky(scene, ren) {
  const m = new T.ShaderMaterial({ uniforms: { sun: { value: SUN }, t: { value: 0 }, hor: { value: new T.Color().setRGB(.79, .655, .48) }, mid: { value: new T.Color().setRGB(.45, .56, .55) }, top: { value: new T.Color().setRGB(.159, .366, .479) }, glow: { value: new T.Color().setRGB(.5, .3, .12) } }, vertexShader: 'varying vec3 d;void main(){d=position;vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.);gl_Position=p.xyww;}', fragmentShader: SKYF, side: 1, depthWrite: false, fog: false }), o = new T.Mesh(new T.SphereGeometry(50, 40, 24), m); o.frustumCulled = false; o.renderOrder = -10;
  const P = new T.PMREMGenerator(ren), s2 = new T.Scene(), o2 = o.clone(); s2.add(o2, new T.Mesh(new T.CircleGeometry(49, 24).rotateX(-Math.PI / 2).translate(0, -4, 0), new T.MeshBasicMaterial({ color: '#8f7a55' }))); scene.environment = P.fromScene(s2, .02).texture; scene.environmentIntensity = .8; scene.add(o); return m;
}
// ---------- finition : halo léger, étalonnage, vignette
export function post(ren, scene, cam, w, h, lite) {
  const rt = new T.WebGLRenderTarget(w, h, { type: T.HalfFloatType, samples: lite ? 2 : 4 }), c = new EffectComposer(ren, rt); c.setSize(w, h); c.addPass(new RenderPass(scene, cam)); if (!lite) { const b = new UnrealBloomPass(new T.Vector2(w / 2, h / 2), .12, .6, 1.0); c.addPass(b); }
  c.addPass(c.fin = new ShaderPass({ uniforms: { tDiffuse: { value: null }, a: { value: 0 } }, vertexShader: 'varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}', fragmentShader: `varying vec2 u;uniform sampler2D tDiffuse;uniform float a;
   vec3 lu(vec2 p){vec3 c=texture2D(tDiffuse,p).rgb;return (c.r<50.&&c.g<50.&&c.b<50.&&c.r>=0.&&c.g>=0.&&c.b>=0.)?c:vec3(.6);}
   void main(){vec2 q=u-.5;float e=dot(q,q)*a;vec3 c=lu(u); if(e>.004){for(int i=1;i<6;i++)c+=lu(u-q*e*float(i)*.045);c/=6.;} c*=1.-.28*dot(u-.5,u-.5); vec3 h=.72+.28*(1.-exp(-(c-.72)/.28)); c=mix(c,h,step(.72,c)); float l=dot(c,vec3(.3,.59,.11)); c=mix(vec3(l),c,1.1); c=pow(max(c,0.),vec3(1./2.2)); gl_FragColor=vec4(c,1.);}` })); return c;
}
// ---------- personnage : squelette piloté par les mains et les pieds
const HAIRC = ['#3a2c28', '#7a5238', '#c79a5c', '#b9b0a4', '#2c2424', '#9c4f34'], SKINC = ['#e6b591', '#cf9872', '#96634a', '#efc7a6', '#6e4838', '#dca382'];
export const LOOKS = [
  { n: 'Lucien', top: '#e9dcc0', leg: '#5b6b80', hair: 'casquette', hc: '#6a5a50', acc: '#8a5a48', skin: 0, h: 1.03, w: 1.0, wear: [['gilet', '#a8644c']], st: 1 }, { n: 'Aïcha', top: '#c9684a', leg: '#4a5468', hair: 'cheveux2', hc: HAIRC[4], skin: 1, h: .96, w: .97, wear: [['bretelles', '#e9dcc0']] }, { n: 'Marcel', top: '#dfe3dc', leg: '#8a7a64', hair: 'chapeau', hc: HAIRC[3], skin: 3, h: .94, w: 1.24, wear: [['tablier', '#5f7f86']], st: 1 },
  { n: 'Fatou', top: '#d9a94e', leg: '#6b4a5e', hair: 'cheveux3', hc: HAIRC[4], skin: 4, h: 1.02, w: 1.02, wear: [['gilet', '#6b4a5e']] }, { n: 'Rémi', top: '#8f9a78', leg: '#4a4650', hair: 'cheveux1', hc: HAIRC[2], skin: 0, h: 1.09, w: .92, wear: [['bretelles', '#6b4a3a']] }, { n: 'Colette', top: '#a9bcc0', leg: '#cdb893', hair: 'cheveux2', hc: HAIRC[5], skin: 3, h: .92, w: 1.12, wear: [['tablier', '#b8603f']] }];
const q1 = new T.Quaternion(), q2 = new T.Quaternion(), qI = new T.Quaternion(), va = V(), vb = V(), vc = V();
const elbow = (a, b, l1, l2, hint, out) => { vb.copy(b).sub(a); let d = Math.min(vb.length(), (l1 + l2) * .999); vb.normalize(); const x = (l1 * l1 - l2 * l2 + d * d) / (2 * d), y = Math.sqrt(Math.max(0, l1 * l1 - x * x)); vc.copy(hint).addScaledVector(vb, -hint.dot(vb)).normalize(); return out.copy(a).addScaledVector(vb, x).addScaledVector(vc, y); };
export class Human {
  constructor(o) {
    this.o = o; const g = this.g = skClone(HUM), B = this.B = {}; this.rest = {}; const col = { habit: null };
    g.traverse(x => { if (x.isBone) B[x.name] = x; if (x.isSkinnedMesh) { x.frustumCulled = false; const n = x.name; x.material = n == 'haut' ? material('habit', o.top) : n == 'bas' ? material('habit', o.leg) : n == 'pieds' ? material('cuir', o.shoe || '#4a3226') : material('peau', SKINC[o.skin]); } });
    const heads = []; HUM.children.forEach(c => { if (/^(yeux|cheveux|casquette|chapeau|moustache|gilet|tablier|bretelles)/.test(c.name)) heads.push(c.name); }); const rm = []; g.traverse(x => { if (/^(yeux|cheveux|casquette|chapeau|moustache|gilet|tablier|bretelles)/.test(x.name) && (heads.includes(x.name))) rm.push(x); }); rm.forEach(x => x.parent.remove(x));
    g.updateMatrixWorld(true); for (const k in B) { const b = B[k]; this.rest[k] = { p: b.getWorldPosition(V()), q: b.getWorldQuaternion(new T.Quaternion()) }; }
    const R = this.rest; this.head = new T.Group(); for (const n of ['yeux', o.hair, ...(o.st ? ['moustache'] : [])]) { const m = HUM.getObjectByName(n).clone(); m.traverse(x => { if (x.isMesh) { x.castShadow = true; const k = x.material.name; if (k == 'poil') x.material = material('poil', o.hc); if (k == 'tissu') x.material = material('tissu', o.acc || '#7a3a30'); } }); this.head.add(m); } g.add(this.head); this.bust = new T.Group(); for (const [n, c] of o.wear || []) { const m = HUM.getObjectByName(n).clone(); m.traverse(x => { if (x.isMesh) { x.castShadow = true; if (x.material.name == 'habit') x.material = material('habit', c); } }); this.bust.add(m); } g.add(this.bust); g.scale.set((o.h || 1) * (o.w || 1), o.h || 1, (o.h || 1) * (o.w || 1));
    this.len = { ar: R.avantG.p.distanceTo(R.brasG.p), fo: R.mainG.p.distanceTo(R.avantG.p), th: R.tibiaG.p.distanceTo(R.cuisseG.p), sh: R.piedG.p.distanceTo(R.tibiaG.p) }; this.dir = {}; const D = (a, b) => R[b].p.clone().sub(R[a].p).normalize(); for (const s of 'GD') { this.dir['bras' + s] = D('bras' + s, 'avant' + s); this.dir['avant' + s] = D('avant' + s, 'main' + s); this.dir['cuisse' + s] = D('cuisse' + s, 'tibia' + s); this.dir['tibia' + s] = D('tibia' + s, 'pied' + s); }
    this.w = {}; for (const k in B) this.w[k] = { p: V(), q: new T.Quaternion() }; this.order = ['bassin', 'torse', 'cou', 'tete', ...[...'GD'].flatMap(s => ['bras' + s, 'avant' + s, 'main' + s, 'cuisse' + s, 'tibia' + s, 'pied' + s])]; this.par = {}; for (const k in B) this.par[k] = B[k].parent.isBone ? B[k].parent.name : null; this.root0 = B.bassin.parent.getWorldQuaternion(new T.Quaternion()).invert(); this.ph = Math.random() * 6; this.cur = {};
  }
  // repère du corps : y haut, z devant, G = +x. hip : bassin ; lean/side : buste ; hG,hD,fG,fD : mains et pieds
  pose(p, k = 1) {
    const R = this.rest, W = this.w, L = this.len, c = this.cur; for (const n of ['hip', 'hG', 'hD', 'fG', 'fD']) { vs.copy(p[n]); if (!p.raw) vs.y *= .9; c[n] ??= vs.clone(); c[n].lerp(vs, k); } for (const n of ['lean', 'side', 'twist', 'nod', 'turn']) { c[n] = (c[n] ?? p[n] ?? 0) + ((p[n] || 0) - (c[n] ?? 0)) * k; }
    const set = (n, q, pos) => { W[n].q.copy(q).multiply(R[n].q); W[n].p.copy(pos); };
    q1.setFromEuler(new T.Euler(c.lean * .25, c.twist * .3, c.side * .3)); set('bassin', q1, c.hip); q2.setFromEuler(new T.Euler(c.lean, c.twist, c.side)); const at = (q, a, b) => va.copy(R[b].p).sub(R[a].p).applyQuaternion(q);
    W.torse.p.copy(c.hip).add(at(q1, 'bassin', 'torse')); set('torse', q2, W.torse.p); W.cou.p.copy(W.torse.p).add(at(q2, 'torse', 'cou')); const qh = this.qh ??= new T.Quaternion(); qh.setFromEuler(new T.Euler(c.lean * .4 + c.nod, c.turn, c.side * .3)); set('cou', qI.copy(q2).slerp(qh, .5), W.cou.p); W.tete.p.copy(W.cou.p).add(at(qI, 'cou', 'tete')); set('tete', qh, W.tete.p);
    for (const s of 'GD') { const x = s == 'G' ? 1 : -1, sh = W['bras' + s].p.copy(W.torse.p).add(at(q2, 'torse', 'bras' + s)), h = c['h' + s], e = W['avant' + s].p; elbow(sh, h, L.ar, L.fo, vaH.set(x * .28, -.75, -.6).applyQuaternion(q2), e); this.al('bras' + s, sh, e, q2); vd.copy(h).sub(e).setLength(L.fo).add(e); this.al('avant' + s, e, vd, q2); W['main' + s].p.copy(vd); W['main' + s].q.copy(qa).multiply(R['main' + s].q);
      const hp = W['cuisse' + s].p.copy(c.hip).add(at(q1, 'bassin', 'cuisse' + s)), f = c['f' + s], kn = W['tibia' + s].p; elbow(hp, f, L.th, L.sh, vaH.set(x * .22, .25, 1), kn); this.al('cuisse' + s, hp, kn, q1); vd.copy(f).sub(kn).setLength(L.sh).add(kn); this.al('tibia' + s, kn, vd, q1); W['pied' + s].p.copy(vd); W['pied' + s].q.setFromEuler(new T.Euler(p.toe || 0, 0, 0)).multiply(R['pied' + s].q); }
    for (const n of this.order) { const b = this.B[n], pr = this.par[n]; if (pr) { q1.copy(W[pr].q).invert(); b.position.copy(W[n].p).sub(W[pr].p).applyQuaternion(q1); b.quaternion.copy(q1).multiply(W[n].q); } else { b.position.copy(W[n].p).applyQuaternion(this.root0); b.quaternion.copy(this.root0).multiply(W[n].q); } }
    this.head.position.copy(W.tete.p); this.head.quaternion.copy(qh); this.bust.position.copy(W.torse.p); this.bust.quaternion.copy(q2);
  }
  al(n, a, b, base) { qI.copy(base).invert(); ve.copy(b).sub(a).normalize().applyQuaternion(qI); qa.copy(base).multiply(q3.setFromUnitVectors(this.dir[n], ve)); this.w[n].q.copy(qa).multiply(this.rest[n].q); }
}
const vs = V(), vaH = V(), vd = V(), ve = V(), qa = new T.Quaternion(), q3 = new T.Quaternion();
export const POSE = {
  marche(t, v, carry) { const s = Math.min(1, v / 3.5), a = Math.sin(t), b = Math.cos(t), st = .16 + .2 * s, up = f => .09 + Math.max(0, f) * (.1 + .14 * s), arm = .1 + .2 * s; const p = { hip: V(0, .93 - .035 * s + Math.abs(b) * .03, 0), lean: .06 + .2 * s, twist: a * .12, fG: V(.1, up(b), a * st), fD: V(-.1, up(-b), -a * st), hG: V(.25, .98 + .16 * s * Math.max(0, -a), -a * arm + .1), hD: V(-.25, .98 + .16 * s * Math.max(0, a), a * arm + .1) }; if (carry) { p.hG = V(.24, 1.12, .44); p.hD = V(-.24, 1.12, .44); p.lean *= .5; } return p; },
  repos(t) { const b = Math.sin(t * 1.6) * .008; return { hip: V(.01, .945 + b, 0), lean: .03, side: .02, fG: V(.13, .09, .03), fD: V(-.11, .09, -.03), hG: V(.285, .86 + b, .05), hD: V(-.285, .86 + b, .05), turn: Math.sin(t * .4) * .35 }; },
  joie(t) { const b = Math.abs(Math.sin(t * 5)); return { hip: V(0, .93 + b * .12, 0), lean: -.05, fG: V(.13, .09 + b * .12, .02), fD: V(-.13, .09 + b * .12, -.02), hG: V(.32, 1.75 + b * .15, .12), hD: V(-.32, 1.7 + b * .18, .1), nod: -.12 }; },
  porte() { return { hip: V(0, .92, -.05), lean: .1, fG: V(.13, .09, .08), fD: V(-.13, .09, -.1), hG: V(.24, 1.14, .45), hD: V(-.24, 1.14, .45) }; }
};
