/* L'eau : rivière, canal, mer, bassins. Rien à recuire : au chargement, les triangles d'eau du décor sont mis à part, on mesure
   la distance de chaque point d'eau à ce qui en sort (quais, pierres, pieux), et on photographie une fois ce qui se trouve derrière, pour les reflets.
   Une seule image de reflet, prise au chargement, au lieu de redessiner la ville à l'envers à chaque image : c'est ce qui la rend légère au téléphone.
   Idées (rides à crêtes, couleur selon la profondeur, écume qui s'effrite au contact des objets) reprises de cozywater, licence MIT : lib/cozywater-LICENCE.txt */
import * as T from './lib/three.module.min.js'; import { commun, COURBE, OMBRE, NUAGE } from './habitants.js';
export const RONDS = 8;
/* RG : pente des rides ; B : leur hauteur ; A : bulles d'écume. Se répète sans couture. */
function rides() {
  const n = 256, d = new Uint8Array(n * n * 4), gx = new Float32Array(n * n), gy = new Float32Array(n * n), h = new Float32Array(n * n); let s = 11; const al = () => (s = (s * 16807) % 2147483647) / 2147483647, P = Math.PI * 2, S = new Float32Array(n), C = new Float32Array(n); for (let i = 0; i < n; i++) { S[i] = Math.sin(i / n * P); C[i] = Math.cos(i / n * P); }
  /* des vagues de toutes tailles, plus longues que larges ; chacune se pince en crête */
  for (let k = 0; k < 20; k++) { const f = 2 + k * .5, a = (al() - .5) * 1.9, u = Math.round(Math.sin(a) * f), v = Math.round(Math.cos(a) * f) || 1, m = Math.hypot(u, v), A = 1 / m ** 1.6, p = Math.floor(al() * n); for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const i = y * n + x, q = (((u * x + v * y + p) % n) + n) % n, e = Math.exp(.9 * (S[q] - 1)), g = e * C[q] * A * m * .9; h[i] += e * A; gx[i] += g * u / m; gy[i] += g * v / m; } }
  let hm = 0, hs = 0, gs = 0; for (let i = 0; i < n * n; i++) { hm += h[i]; gs += gx[i] ** 2 + gy[i] ** 2; } hm /= n * n; for (let i = 0; i < n * n; i++) hs += (h[i] - hm) ** 2; hs = Math.sqrt(hs / n / n); gs = Math.sqrt(gs / n / n / 2);
  const bulles = p => { const g = Array.from({ length: p * p * 2 }, al); return (x, y) => { const a = x / n * p, b = y / n * p, i = Math.floor(a), j = Math.floor(b); let m = 9; for (let v = -1; v < 2; v++) for (let u = -1; u < 2; u++) { const c = (((j + v) % p + p) % p * p + ((i + u) % p + p) % p) * 2; m = Math.min(m, (a - i - u - g[c]) ** 2 + (b - j - v - g[c + 1]) ** 2); } return Math.sqrt(m); }; }, b1 = bulles(11), b2 = bulles(26), o = x => Math.max(0, Math.min(255, Math.round(x)));
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const i = y * n + x; d[i * 4] = o(128 + gx[i] / gs * 42); d[i * 4 + 1] = o(128 + gy[i] / gs * 42); d[i * 4 + 2] = o(128 + (h[i] - hm) / hs * 42); d[i * 4 + 3] = o(255 * (1 - Math.min(1, b1(x, y) * .75 + b2(x, y) * .45))); }
  const t = new T.DataTexture(d, n, n); t.wrapS = t.wrapT = T.RepeatWrapping; t.magFilter = T.LinearFilter; t.minFilter = T.LinearMipmapLinearFilter; t.generateMipmaps = true; t.needsUpdate = true; return t;
}
/* retire du décor les triangles d'eau et les range par nappe : { genre, F, y, boite } */
export function separer(l) {
  if (l.nappes) return l.nappes; const { I, P, N, C, F } = l, E = I.echelle / 32767, par = new Map(), T_ = [];
  const eau = i => { const a = F[i] * 4, r = C[a], v = C[a + 1], b = C[a + 2], m = C[a + 3]; if (m === 13) return N[a + 1] > 89 && P[a + 1] * E < 3 && v > 78 && b > r * .92 && (v > r * 1.08 || r > 150) ? 1 : 0; if (m !== 0 || N[a + 1] < 115) return 0; const y = P[a + 1] * E; if (y < .2 && P[a + 2] * E < -9 && b > r * 1.37) return 2; return y > .3 && y < 2.2 && v > r * 1.5 && b > v && b < v * 1.25 ? 3 : 0; };
  for (let i = 0; i < F.length; i += 3) { const m = C[F[i] * 4 + 3]; if (m !== 13 && m !== 0) continue; const g = eau(i); if (g && eau(i + 1) === g && eau(i + 2) === g) T_.push([i, g]); }
  /* les triangles peints en blanc (l'écume de l'ancienne eau) : ceux qui touchent l'eau, à plat, en sont aussi */
  const clef = i => { const a = F[i] * 4; return P[a] + ',' + P[a + 2]; }, pris = new Set(T_.map(t => t[0])); for (let tour = 0; tour < 4; tour++) { const bord = new Map(); for (const [i, g] of T_) for (let j = 0; j < 3; j++) bord.set(clef(i + j), g); let n = 0;
    for (let i = 0; i < F.length; i += 3) { const a = F[i] * 4, m = C[a + 3]; if ((m !== 13 && m !== 0) || pris.has(i) || N[a + 1] < 114 || P[a + 1] * E > .2) continue; const g = bord.get(clef(i)) || bord.get(clef(i + 1)) || bord.get(clef(i + 2)); if (g && g < 3 && (g === 1) === (m === 13)) { T_.push([i, g]); pris.add(i); n++; } } if (!n) break; }
  /* nappes : même sorte d'eau, qui se touchent */
  const pere = new Map(), racine = k => { while (pere.get(k) !== k) { pere.set(k, pere.get(pere.get(k))); k = pere.get(k); } return k; }, joindre = (a, b) => { a = racine(a); b = racine(b); if (a !== b) pere.set(a, b); };
  for (const [i] of T_) { const k = [clef(i), clef(i + 1), clef(i + 2)]; for (const c of k) if (!pere.has(c)) pere.set(c, c); joindre(k[0], k[1]); joindre(k[0], k[2]); }
  for (const [i, g] of T_) { const k = g === 2 ? 'mer' : racine(clef(i)); if (!par.has(k)) par.set(k, { g, t: [], b: new T.Box3(), aire: 0, y: 0 }); const q = par.get(k), v = [0, 1, 2].map(j => { const a = F[i + j] * 4; return new T.Vector3(P[a] * E, P[a + 1] * E, P[a + 2] * E); }), a = v[1].clone().sub(v[0]).cross(v[2].clone().sub(v[0])).length() / 2; q.t.push(i); q.aire += a; q.y += a * (v[0].y + v[1].y + v[2].y) / 3; v.forEach(p => q.b.expandByPoint(p)); }
  /* deux morceaux à la même hauteur : une seule nappe */
  const tas = [...par.values()].filter(q => q.aire >= .25); for (const q of tas) q.y /= q.aire; for (const q of tas) for (const o of tas) if (o !== q && o.g === q.g && o.aire && q.aire && q.g === 1 && Math.abs(o.y - q.y) < .03) { q.t.push(...o.t); q.y = (q.y * q.aire + o.y * o.aire) / (q.aire + o.aire); q.aire += o.aire; q.b.union(o.b); o.aire = 0; }
  const L = []; for (const q of tas) { if (!q.aire || (q.g === 3 && q.aire < 1)) continue; if (q.g === 2 && q.aire < 60) continue; const s = q.b.getSize(new T.Vector3()); if (q.g === 1 && q.b.max.y - q.b.min.y > .4) continue; q.genre = q.g === 2 ? 'mer' : q.aire < 14 ? 'bassin' : 'riviere'; q.long = s.z > s.x; q.F = new Uint32Array(q.t.length * 3); q.t.forEach((i, k) => { for (let j = 0; j < 3; j++) { q.F[k * 3 + j] = F[i + j]; F[i + j] = 0; } }); delete q.t; L.push(q); }
  return l.nappes = L;
}
/* la distance au bord, vue de dessus : tout triangle qui traverse la surface de l'eau y laisse un trait, puis on mesure l'écart au trait le plus proche */
function rive(l, q) {
  const { I, P, C, F } = l, E = I.echelle / 32767, b = q.b, m = .3, x0 = b.min.x - m, z0 = b.min.z - m, lx = b.max.x - b.min.x + 2 * m, lz = b.max.z - b.min.z + 2 * m, pas = Math.max(.03, Math.min(.2, Math.sqrt(lx * lz / 150000))), W = Math.ceil(lx / pas), H = Math.ceil(lz / pas), g = new Float32Array(W * H).fill(1e9), y0 = q.y, trait = (ax, az, bx, bz) => { const n = Math.max(1, Math.ceil(Math.hypot(bx - ax, bz - az) / pas * 1.5)); for (let i = 0; i <= n; i++) { const x = Math.floor((ax + (bx - ax) * i / n - x0) / pas), z = Math.floor((az + (bz - az) * i / n - z0) / pas); if (x >= 0 && z >= 0 && x < W && z < H) g[z * W + x] = 0; } };
  const seuil = .02 / E, Y = y0 / E, X0 = x0 / E, X1 = (x0 + lx) / E, Z0 = z0 / E, Z1 = (z0 + lz) / E; let n = 0;
  for (let i = 0; i < F.length; i += 3) { const a = F[i] * 4, c = F[i + 1] * 4, e = F[i + 2] * 4, ya = P[a + 1], yc = P[c + 1], ye = P[e + 1]; if (Math.min(ya, yc, ye) > Y + seuil || Math.max(ya, yc, ye) < Y - seuil) continue; const M = C[a + 3]; if (M === 10 || M === 13) continue; if (Math.max(P[a], P[c], P[e]) < X0 || Math.min(P[a], P[c], P[e]) > X1 || Math.max(P[a + 2], P[c + 2], P[e + 2]) < Z0 || Math.min(P[a + 2], P[c + 2], P[e + 2]) > Z1) continue;
    const S = [a, c, e], K = []; for (let j = 0; j < 3; j++) { const u = S[j], v = S[(j + 1) % 3], du = P[u + 1] - Y, dv = P[v + 1] - Y; if (Math.abs(du) <= seuil) K.push([P[u] * E, P[u + 2] * E]); if (du * dv < 0) { const t = du / (du - dv); K.push([(P[u] + (P[v] - P[u]) * t) * E, (P[u + 2] + (P[v + 2] - P[u + 2]) * t) * E]); } } for (let j = 0; j + 1 < K.length; j++) { trait(...K[j], ...K[j + 1]); n++; } }
  /* un petit bassin : son propre contour */
  if (q.genre === 'bassin') { const v = new Map(); for (let i = 0; i < q.F.length; i += 3) for (let j = 0; j < 3; j++) { const p = [q.F[i + j] * 4, q.F[i + (j + 1) % 3] * 4].map(a => P[a] + ',' + P[a + 2]).sort().join('|'); v.set(p, (v.get(p) || 0) + 1); } for (const [k, c] of v) if (c === 1) { const [p, r] = k.split('|').map(s => s.split(',').map(x => x * E)); trait(...p, ...r); } }
  /* distances exactes, ligne puis colonne */
  const f = new Float32Array(Math.max(W, H)), v = new Int32Array(Math.max(W, H)), z = new Float32Array(Math.max(W, H) + 1), passe = (o, k, N) => { for (let i = 0; i < N; i++) f[i] = g[o + i * k]; let j = 0; v[0] = 0; z[0] = -1e20; z[1] = 1e20; for (let i = 1; i < N; i++) { let s; for (;;) { s = (f[i] + i * i - f[v[j]] - v[j] * v[j]) / (2 * i - 2 * v[j]); if (s <= z[j] && j > 0) j--; else break; } if (s <= z[j]) s = z[j]; v[++j] = i; z[j] = s; z[j + 1] = 1e20; } j = 0; for (let i = 0; i < N; i++) { while (z[j + 1] < i) j++; g[o + i * k] = (i - v[j]) ** 2 + f[v[j]]; } };
  for (let x = 0; x < W; x++) passe(x, W, H); for (let y = 0; y < H; y++) passe(y * W, 1, W);
  const d = new Uint8Array(W * H * 4); for (let i = 0; i < W * H; i++) { const r = Math.sqrt(g[i]) * pas; d[i * 4] = Math.min(255, r * 100); d[i * 4 + 1] = Math.min(255, r * 12); d[i * 4 + 3] = 255; }
  const t = new T.DataTexture(d, W, H); t.magFilter = T.LinearFilter; t.minFilter = T.LinearMipmapLinearFilter; t.generateMipmaps = true; t.needsUpdate = true; return { t, cadre: new T.Vector4(x0, z0, 1 / (W * pas), 1 / (H * pas)) };
}
const SOMMET = `${NUAGE} attribute vec3 c, j, s; uniform float kj, ks, soir, style; uniform mat4 versSoleil; varying vec3 vP, vA, vG; varying vec4 vS; varying float vO; ${COURBE}
void main(){ vec4 w = vec4(position, 1.); vP = w.xyz; vA = pow(c, vec3(2.2)); vG = mix(j*j*kj, s*s*s*ks, soir); vS = versSoleil*vec4(w.xyz + vec3(0., .03, 0.), 1.); vO = soir > .5 ? 1. : nuage(vP, style); w.y -= courber(w.z); gl_Position = projectionMatrix*viewMatrix*w; }`;
const PEINT = `uniform sampler2D ridesT, riveT, vueT, bruit; uniform highp sampler2D vueP; uniform vec4 cadre, vue; uniform vec3 vueZ; uniform vec3 murs; uniform vec3 moyenne; uniform vec2 courant; uniform vec4 look; uniform float temps, expo, style, soir, noir, ref, voile, pret; uniform vec2 ecran; uniform vec3 soleil, solC, brume, cielH, oeil; uniform vec3 ronds[${RONDS}];
varying vec3 vP, vA, vG; varying float vO;
/* la place d'un point dans l'image des reflets ; vueZ : z du devant, profondeur, recul de l'appareil (0 : vue de face, sans fuite) */
vec2 lieu(vec3 p){ return vueZ.z > 0. ? (p.xy - vue.xy)/max(.1, vueZ.x + vueZ.z - p.z)*vue.zw + vec2(.5, 0.) : (p.xy - vue.xy)*vue.zw; }
float lu(vec3 c){ return dot(c, vec3(.2126, .7152, .0722)); }
vec3 neutre(vec3 c){ float m = min(c.r, min(c.g, c.b)); c -= m < .08 ? m - 6.25*m*m : .04; float p = max(c.r, max(c.g, c.b)); if (p < .76) return c; float q = 1. - .0576 / (p + .24 - .76); c *= q / p; return mix(c, vec3(q), 1. - 1. / (.15*(p - q) + 1.)); }
${OMBRE}
/* look : taille des rides, force des rides, largeur du haut-fond (m), écume */
void main(){
  bool aff = style > .5 && style < 1.5; vec2 p = vP.xz, k = vec2(courant.y, -courant.x), q = vec2(dot(p, k), dot(p, courant)); float L = look.x, t = temps, va = length(courant); vec2 dir = courant/max(va, 1e-4); q = vec2(dot(p, vec2(dir.y, -dir.x)), dot(p, dir));
  /* deux nappes de rides qui descendent le courant à des vitesses différentes */
  vec4 a = texture2D(ridesT, (q*vec2(1., .8) - vec2(t*.05, t*va))/L), b = texture2D(ridesT, (q*vec2(1.27, .9) + vec2(t*.07, -t*va*.62))/L*1.71 + .37);
  vec2 g = ((a.rg - .5)*1.3 + (b.rg - .5)*.9)*look.y, e = vec2(dir.y, -dir.x)*g.x + dir*g.y;
  vec4 R = texture2D(riveT, (p - cadre.xy)*cadre.zw); float d = min(R.r*2.55, 2.55), loin_ = R.g*21.2; if (d > 2.4) d = max(d, loin_); float bu = (a.a*.55 + b.a*.6), on = (a.b + b.b)*.5;
#ifdef RONDS_
  for (int i = 0; i < ${RONDS}; i++) { vec3 o = ronds[i]; if (o.z <= 0.) continue; vec2 m = p - o.xy; float r = length(m), w = r*15. - t*3.2, f = exp(-r*2.1)*smoothstep(.12, .28, r)*o.z; e += m/max(r, .01)*sin(w)*f*.32; d = min(d, max(0., r - .20 + .05*sin(t*2. + float(i))) + (1. - o.z)*2.); }
#endif
  vec3 v = normalize(oeil - vP), n = normalize(vec3(-e.x, 1., -e.y)); float nv = max(dot(n, v), 0.), dist = length(oeil - vP);
  /* la profondeur : clair au bord, profond au milieu ; un liseré d'ombre au pied des quais */
  float blanc = smoothstep(.50, .80, min(vA.r, vA.b)), pr = 1. - exp(-(d + (on - .5)*.25)/look.z); vec3 base = mix(vA, moyenne, blanc); float lb = lu(base); base = mix(vec3(lb), base, 1.25);
  vec3 clair = base*1.75 + vec3(.05, .09, .05), fond = base*mix(vec3(.46, .92, 1.02), vec3(.30, .52, .60), soir);
  float sh = soir > .5 ? 0. : ombre()*vO; vec3 so = solC*(1. - soir)*sh, li = vG + so*max(soleil.y, 0.)*.8; if (noir > 0.) { float l = lu(li); li = mix(li, vec3(.34, .46, .86)*l/(1. + 2.5*l), noir); }
  /* le reflet : le rayon part de l'eau et cherche, dans l'image prise au chargement, ce qu'il rencontre ; lu plus doux quand l'écran a peu de points, sinon les encadrements de fenêtre pointillent */
  vec3 r = reflect(-v, normalize(vec3(-e.x*1.5, 1., -e.y*1.5))); r.y = max(r.y, .04); vec3 ciel = mix(brume*mix(.95, .5, soir), cielH, smoothstep(.0, .55, r.y)); vec3 re = ciel, r0 = reflect(-v, vec3(0., 1., 0.));
  if (r.z < -.02 && r0.z < -.02 && pret > .5) { float zz = vueZ.x; vec2 u = vec2(0.);
    if (vueZ.z > 0.) { /* un canal qui s'éloigne : le rayon va jusqu'au mur de gauche ou de droite, ou jusqu'au pont */
      float sx = ((r0.x > 0. ? murs.y : murs.x) - vP.x)/(abs(r0.x) < .001 ? .001 : r0.x), sz = (vP.z - murs.z)/-r0.z; if (sz < 0.) sz = 60.; zz = vP.z + r0.z*min(max(sx, 0.), sz); }
    else for (int i = 0; i < 2; i++) { u = lieu(vP + r0*max(0., vP.z - zz)/-r0.z); float dz = texture2D(vueP, clamp(u, vec2(0., .025), vec2(1.))).r; if (dz > .9999) continue; dz = vueZ.x - dz*vueZ.y; if (dz < vP.z + .02) zz = dz; }
    u = lieu(vP + r*min(max(0., vP.z - zz)/-r.z, 40.)); float al; vec4 im = textureLod(vueT, max(u, vec2(0., .012)), (vueZ.z > 0. ? 2.6 : 1.7) + clamp(log2(1500./ecran.y), 0., 1.4)*1.3); al = smoothstep(0., .03, u.x)*smoothstep(1., .97, u.x)*smoothstep(1., .9, u.y)*im.a; vec3 ic = im.rgb/max(im.a, .05); re = mix(re, aff ? ic : ic*ic/expo*mix(.92, 1.15, soir), al); }
  float fr = mix(mix(.10, .16, soir), .85, pow(1. - nv, mix(2.8, 2.4, soir)));
  /* l'écume : une ligne nette au contact, puis des anneaux qui s'éloignent et s'effritent en bulles */
  float dn = d + (on - .5)*.16, larg = look.w, trait = 1. - smoothstep(.035, .075, dn - .025*sin(t*1.3 + q.y*1.7 + q.x)*larg), ph = fract(dn*1.9 - t*.16 + a.b*.5), an = smoothstep(.0, .12, ph)*smoothstep(.42, .16, ph)*exp(-d*2.3)*larg*smoothstep(.36, .54, a.b*.45 + b.b*.55), besoin = an*.95 + blanc*(.55 + .35*on), ec = max(trait*.9*min(1., larg*1.4), smoothstep(1.02 - besoin*.85, 1.16 - besoin*.85, bu + .22)*smoothstep(.03, .2, besoin));
  if (aff) { /* affiche : trois aplats, des reflets découpés, un trait d'écume et des éclats francs */
    float q3 = lu(li)/ref, om = soir > .5 ? smoothstep(.05, .11, q3) : smoothstep(.26, .30, q3), w = pr + (on - .5)*.22; vec3 cw = pow(clair, vec3(.4545)), mw = pow(base*.85, vec3(.4545)), fw = pow(fond*mix(.72, 1.15, soir), vec3(.4545)), c = mix(cw, mw, smoothstep(.40, .42, w)); c = mix(c, fw, smoothstep(.80, .82, w)); float l = lu(c); c = clamp(l + (c - l)*1.35, 0., 1.);
    vec3 rr = floor(re*7. + .5)/7.; c = mix(c, mix(rr, c*.6 + rr*.5, .35), .34*smoothstep(.45, .5, on + .12)); c *= mix(mix(vec3(.62, .60, .84), vec3(.42, .40, .70), soir), mix(vec3(1.04, 1., .94), vec3(.72, .62, .72), soir), om);
    float ecl = smoothstep(.70, .72, a.b*.6 + b.b*.5)*(1. - trait); c = mix(c, mix(vec3(.93, .98, .96), vec3(.98, .72, .48), soir), max(ecl*.55*om, smoothstep(.35, .4, ec)*mix(.92, .5, soir)));
    float lo = clamp((-vP.z - 9.)/34., 0., 1.)*voile; c = mix(c, pow(brume, vec3(.4545)), floor(lo*4. + .5)/4.*.32); gl_FragColor = vec4(c, .63); return; }
  vec3 c = mix(clair, fond, pr); /* le lit : galets et lumière qui danse, seulement là où l'eau est peu profonde */
  float gal = texture2D(bruit, p*.33 + e*.05).r, cau = pow(1. - abs(a.b - b.b)*2.2, 6.)*(1. - pr); c *= mix(1., .72 + .56*gal, (1. - pr)*.9); c *= li; c += so*cau*vec3(.16, .19, .13)*.55; c *= mix(1., .62, smoothstep(.28, .0, d)*.55*larg);
  c = mix(c, re*mix(vec3(.92, 1.06, 1.08), vec3(1.), soir), fr*mix(1., .8, 1. - sh)*(1. - noir*.6));
  /* le soleil casse en éclats sur les crêtes */
  vec3 hv = normalize(v + soleil); float ecl = pow(max(dot(normalize(vec3(-e.x*1.9, 1., -e.y*1.9)), hv), 0.), 160.); c += so*ecl*1.6*smoothstep(60., 20., dist) + so*smoothstep(.62, .80, on)*.035;
  vec3 ecume = li*vec3(.86, .92, .93) + so*.10; c = mix(c, ecume, clamp(ec, 0., 1.)*mix(.86, .55, soir));
  float lo = clamp((-vP.z - 9.)/34., 0., 1.)*voile; c = mix(c, brume*mix(.95, .5, soir), lo*mix(.42, .5, soir)); c = pow(max(neutre(c*mix(style < .5 ? expo*1.13 : expo, 1.25, soir)), 0.), vec3(.4545)); float l = lu(c);
  if (style < .5) { c = l + (c - l)*1.10; vec2 k2 = gl_FragCoord.xy/ecran - .5; c *= 1. - dot(k2, k2)*.34; } else { c = l + (c - l)*1.2; float to = texture2D(bruit, q*vec2(1.1, 2.7)*.16 + e*.1).r - .5; c *= 1. + to*.24; c += (vec3(.05, .015, -.05)*smoothstep(.45, .9, l) + vec3(-.03, -.005, .055)*(1. - smoothstep(.1, .5, l)))*mix(.85, .5, soir); }
  gl_FragColor = vec4(c, style < .5 ? 1. : .63);
}`;
/* largeur des rides en mètres, leur force, haut-fond, écume ; courant en m/s (x, z) */
const LOOK = { riviere: [[5.2, .26, .95, 1], [.34, 0]], mer: [[8., .26, 2.6, 1], [.05, .22]], bassin: [[2.2, .26, .45, .8], [.05, .07]] };
export class Eau {
  constructor(D) { this.D = D; this.sales = true; this.ronds = { value: Array.from({ length: RONDS }, () => new T.Vector3()) }; this.nappes = []; }
  vider() { for (const m of this.nappes) { m.geometry.dispose(); m.material.dispose(); m.riveT.dispose(); m.rt?.depthTexture.dispose(); m.rt?.dispose(); } this.nappes = []; }
  /* une maille par nappe ; « eau » dans ville.json remplace les réglages par défaut, par genre : { riviere: { courant: [x, z], look: [...], fond: z du pont au bout d'un canal, etendue: [x0, x1, z0, z1] }, ronds: true (canards) } */
  poser(l, reglages = {}) {
    this.vider(); const L = separer(l), { I, P, C, J, S } = l, E = I.echelle / 32767, U = this.D.u; this.rides ||= rides(); this.sales = true;
    for (const q of L) {
      const [lk, co] = LOOK[q.genre], r = reglages[q.genre] || {}, vus = new Map(), p = [], c = [], j = [], s = [], ix = [], mo = [0, 0, 0, 0]; for (const i of q.F) { let k = vus.get(i); if (k === undefined) { k = vus.size; vus.set(i, k); const a = i * 4; p.push(P[a] * E, P[a + 1] * E, P[a + 2] * E); c.push(C[a], C[a + 1], C[a + 2]); if (C[a] < 175) { for (let k = 0; k < 3; k++) mo[k] += (C[a + k] / 255) ** 2.2; mo[3]++; } j.push(J[a], J[a + 1], J[a + 2]); s.push(S[a], S[a + 1], S[a + 2]); } ix.push(k); }
      /* « etendue » : une nappe plate et sans trou à la place de celle du décor, chaque point prenant la lumière du plus proche */
      if (r.etendue) { const [x0, x1, z0, z1] = r.etendue, nx = Math.round((x1 - x0) / .6), nz = Math.round((z1 - z0) / .5), o = [p, c, j, s].map(a => a.splice(0)), n = o[0].length / 3; ix.length = 0; q.b.min.set(x0, q.y, z0); q.b.max.set(x1, q.y, z1);
        for (let b = 0; b <= nz; b++) for (let a = 0; a <= nx; a++) { const x = x0 + (x1 - x0) * a / nx, z = z0 + (z1 - z0) * b / nz; let m = 1e9, i = 0; for (let k = 0; k < n; k++) { const d = (o[0][k * 3] - x) ** 2 + (o[0][k * 3 + 2] - z) ** 2; if (d < m) { m = d; i = k; } } p.push(x, q.y, z); [c, j, s].forEach((t, k) => t.push(...o[k + 1].slice(i * 3, i * 3 + 3))); if (a < nx && b < nz) { const k = b * (nx + 1) + a; ix.push(k, k + nx + 1, k + 1, k + 1, k + nx + 1, k + nx + 2); } } }
      const g = new T.BufferGeometry(), o = a => new T.BufferAttribute(new Uint8Array(a), 3, true); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('c', o(c)); g.setAttribute('j', o(j)); g.setAttribute('s', o(s)); g.setIndex(ix);
      const { t, cadre } = rive(l, q), cr = r.courant || (q.genre === 'riviere' && q.long ? [co[1], co[0]] : co), u = { ...U, bruit: commun.bruit, ronds: this.ronds, ridesT: { value: this.rides }, riveT: { value: t }, cadre: { value: cadre }, look: { value: new T.Vector4(...(r.look || lk)) }, courant: { value: new T.Vector2(...cr) }, vueT: { value: null }, vueP: { value: null }, vue: { value: new T.Vector4() }, vueZ: { value: new T.Vector3() }, moyenne: { value: new T.Vector3(...mo).divideScalar(Math.max(1, mo[3])) }, murs: { value: new T.Vector3(q.b.min.x, q.b.max.x, r.fond ?? q.b.min.z) }, pret: { value: 0 } };
      delete u.mp; delete u.fv; /* les essais de atelier/essais reconnaissent le décor à « mp » : l'eau n'en est pas */
      const m = new T.Mesh(g, new T.ShaderMaterial({ defines: reglages.ronds && q.genre === 'riviere' ? { RONDS_: 1 } : {}, vertexShader: SOMMET, fragmentShader: PEINT, uniforms: u })); m.material.uniforms.versSoleil = commun.versSoleil; m.frustumCulled = false; m.renderOrder = -3; m.boite = q.b.clone(); m.boite.min.y -= .1; m.boite.max.y += .1; m.riveT = t; m.nappe = q; this.nappes.push(m);
    }
    return this.nappes;
  }
  /* le reflet est repris quand l'heure, le style ou les lumières de la ville changent */
  suivre() { if (!this.nappes.length && !this.mouille()) return; const k = [commun.style.value, commun.soir.value, Math.round(commun.noir.value * 3)].join(); if (this.sales || k !== this.k) { this.k = k; this.refleter(); } }
  /* le soir, les pavés humides reflètent les vraies façades ; l'affiche, tout en aplats, n'a pas de reflets au sol */
  mouille() { const s = commun.style.value; return commun.dehors.value > .5 && commun.soir.value > .5 && this.D.u.humide.value > 0 && (s < .5 || s > 1.5); }
  image(W, H) { const d = new T.DepthTexture(W, H, T.UnsignedIntType); d.minFilter = d.magFilter = T.NearestFilter; return new T.WebGLRenderTarget(W, H, { depthTexture: d, generateMipmaps: true, minFilter: T.LinearMipmapLinearFilter, magFilter: T.LinearFilter }); }
  /* photographie, de face et sans fuite, ce qui se trouve derrière chaque nappe */
  refleter() {
    this.sales = false; const D = this.D, R = D.R; const V = D.u; V.paveT.value = null; V.pave.value = 0; const mouille = this.mouille(); if (!this.nappes.length && !mouille) return; const sc = new T.Scene(), K = commun.courbe.value.y, av = D.mailles.map(m => [m, m.parent, m.visible, m.material]); commun.courbe.value.y = 0; V.cliche.value = 1; const cc = new T.Color(), ca = R.getClearAlpha(); R.getClearColor(cc); const ec = commun.ecran.value.clone(), oe = D.oeil.clone();
    for (const [m, , , t] of av) { if (this.nappes.includes(m)) continue; sc.add(m); m.visible = true; if (t === D.mat) m.material = D.plein; }
    /* les bassins d'une même fontaine partagent leur image ; une vasque de moins d'un mètre carré ne reflète que le ciel */
    let pareil = null; const petits = this.nappes.filter(m => m.nappe.genre === 'bassin'), tout = new T.Box3(); petits.forEach(m => tout.union(m.nappe.b));
    for (const m of this.nappes) {
      const q = m.nappe, petit = q.genre === 'bassin'; if (petit && q.aire < 1) continue; if (petit && pareil) { for (const k of ['vueT', 'vueP', 'pret']) m.material.uniforms[k].value = pareil[k].value; m.material.uniforms.vue.value.copy(pareil.vue.value); m.material.uniforms.vueZ.value.copy(pareil.vueZ.value); continue; }
      const b = petit ? tout : q.b, bas = petit ? tout.min.y : q.y, c = (b.min.x + b.max.x) / 2, dx = petit ? 9 : Math.min(34, (b.max.x - b.min.x) / 2 + 5), h = petit ? 11 : 15, z1 = petit ? b.min.z - .3 : q.genre === 'mer' || q.long ? b.max.z - .3 : b.min.z + 1, prof = 60, W = petit ? 256 : 1024, H = petit ? 192 : 256;
      m.rt ||= this.image(W, H);
      const loin = q.genre === 'riviere' && q.long ? 6 : 0, cam = loin ? new T.PerspectiveCamera(1, 1, loin, loin + prof) : new T.OrthographicCamera(c - dx, c + dx, bas + h, bas, 0, prof); cam.position.set(loin ? c : 0, loin ? bas : 0, z1 + loin); cam.updateMatrixWorld(); if (loin) { cam.projectionMatrix.makePerspective(-1.2 * loin, 1.2 * loin, 1.5 * loin, 0, loin, loin + prof); cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert(); } else cam.updateProjectionMatrix(); commun.ecran.value.set(W, H); D.oeil.set(c, 6, z1 + 30);
      R.setClearColor(0, 0); R.setRenderTarget(m.rt); R.clear(); R.render(sc, cam); const u = m.material.uniforms; u.vueT.value = m.rt.texture; u.vueP.value = m.rt.depthTexture; if (loin) u.vue.value.set(c, bas, 1 / 2.4, 1 / 1.5); else u.vue.value.set(c - dx, bas, 1 / (2 * dx), 1 / h); u.vueZ.value.set(z1, loin ? loin + prof : prof, loin); u.pret.value = 1; if (petit) pareil = u;
    }
    if (mouille) { const z1 = -3.5, cam = new T.OrthographicCamera(-28, 28, 10, 0, 0, 40); cam.position.set(0, 0, z1); cam.updateMatrixWorld(); commun.ecran.value.set(1024, 256); D.oeil.set(0, 6, z1 + 30); this.pave ||= this.image(1024, 256); R.setClearColor(0, 0); R.setRenderTarget(this.pave); R.clear(); R.render(sc, cam); V.paveT.value = this.pave.texture; V.pave.value = 1; }
    V.cliche.value = 0; R.setRenderTarget(null); R.setClearColor(cc, ca); commun.courbe.value.y = K; commun.ecran.value.copy(ec); D.oeil.copy(oe); for (const [m, p, v, t] of av) { if (p) p.add(m); m.visible = v; m.material = t; }
  }
}
