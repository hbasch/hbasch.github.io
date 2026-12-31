// Globe orthographique sur canvas : glisser, pincer, toucher pour planter la punaise.
const Globe = (() => {
  const cv = document.createElement('canvas'), ctx = cv.getContext('2d'), cv2 = document.createElement('canvas'), ct2 = cv2.getContext('2d'); cv2.style.pointerEvents = 'none'; cv2.setAttribute('aria-hidden', 'true');
  cv.tabIndex = 0; cv.setAttribute('role', 'application');
  cv.setAttribute('aria-label', 'Globe. Flèches pour tourner, plus et moins pour zoomer, Entrée pour planter la punaise au centre.');
  // le fond : les fuseaux d'un vrai globe Rand McNally de 1887, plaqués sur la sphère en WebGL
  const cv0 = document.createElement('canvas'); cv0.style.pointerEvents = 'none'; cv0.setAttribute('aria-hidden', 'true'); let gl = null, U = null, pret = false, ancien = true, demande = false;
  function preparer() {
    if (demande) return; demande = true; gl = cv0.getContext('webgl2', {premultipliedAlpha: true, antialias: false}); if (!gl) return;
    const S = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); return o; }, p = gl.createProgram();
    gl.attachShader(p, S(gl.VERTEX_SHADER, '#version 300 es\nvoid main(){vec2 v=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(v*2.-1.,0,1);}'));
    gl.attachShader(p, S(gl.FRAGMENT_SHADER, `#version 300 es
precision highp float;uniform vec2 m;uniform vec2 c;uniform float R;uniform float nuit;uniform sampler2D t;out vec4 o;
void main(){vec2 p=(gl_FragCoord.xy-m)/R;float q=dot(p,p);if(q>1.){o=vec4(0);return;}float z=sqrt(1.-q);
float la=asin(clamp(z*sin(c.y)+p.y*cos(c.y),-1.,1.)),lo=c.x+atan(p.x,z*cos(c.y)-p.y*sin(c.y));
float l=max(0.,log2(4096./(6.2832*R))-.6*z+.35);vec3 a=textureLod(t,vec2(lo/6.283185+.5,.5-la/3.141593),l).rgb;
a*=.93+.12*dot(normalize(vec3(p,z)),normalize(vec3(-.5,.6,.8)));a=mix(a,a*vec3(.72,.70,.64),nuit);float e=clamp((1.-sqrt(q))*R,0.,1.);o=vec4(a*e,e);}`));
    gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) { gl = null; return; } gl.useProgram(p); U = Object.fromEntries(['m', 'c', 'R', 'nuit'].map(n => [n, gl.getUniformLocation(p, n)]));
    const im = new Image(); im.onload = () => { gl.bindTexture(gl.TEXTURE_2D, gl.createTexture()); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, im); gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE); pret = true; demander(); }; im.src = 'img/globe-1887.webp';
    cv0.addEventListener('webglcontextlost', e => { e.preventDefault(); pret = false; gl = null; demander(); });
  }
  const vieux = () => ancien && pret && gl;
  function fond(D) {
    cv0.style.visibility = vieux() ? '' : 'hidden'; if (!vieux()) return; const w = cv.width, h = cv.height; if (cv0.width !== w || cv0.height !== h) { cv0.width = w; cv0.height = h; }
    gl.viewport(0, 0, w, h); gl.uniform2f(U.m, W * D / 2, h - H * D / 2); gl.uniform2f(U.c, c[0] * RAD, c[1] * RAD); gl.uniform1f(U.R, px() * D); gl.uniform1f(U.nuit, T === nuit ? 1 : 0); gl.drawArrays(gl.TRIANGLES, 0, 3);
  }
  const RAD = Math.PI / 180, calme = matchMedia('(prefers-reduced-motion:reduce)');
  const pr = d3.geoOrthographic().clipAngle(90), tr = d3.geoPath(pr);
  let W = 0, H = 0, R0 = 100, dpr = 1, c = [12, 22], k = 1;       // centre [lng, lat] et zoom
  let gros = null, fin = null, noms = [], villes = [], lacs = null, lignes = null;
  let paires = [], punaise = null, actif = true, surPose = null, croix = false, drap = null;
  let vite = false, raf = 0, repos = 0, anim = 0, T = {}, tombe = 0;

  // ── couleurs, relues quand le thème change
  const clair = {eau1: '#e2f5fd', eau2: '#7fcdee', grat: '#ffffff', bord: '#ffffff', encre: '#06202e', lac: '#bfe8f8', halo: '#ffffffb0', ombre: '#0a3a55', anneau: '#ffffff',
    p: ['', '#ffdd55', '#ff9c8f', '#c9a4f2', '#a2dca0', '#ffb765', '#f9b9d3', '#ece3c4']};
  const nuit = {eau1: '#1b6488', eau2: '#0a3850', grat: '#2f7da1', bord: '#07293a', encre: '#f4fbff', lac: '#12506f', halo: '#052331a8', ombre: '#00121c', anneau: '#0f2b3a',
    p: ['', '#a88716', '#a9483d', '#7350a3', '#3c7f52', '#a8661c', '#a04f78', '#7b7352']};
  function theme() {
    const d = document.documentElement.dataset.theme;
    T = (d ? d === 'dark' : matchMedia('(prefers-color-scheme:dark)').matches) ? nuit : clair; demander();
  }
  new MutationObserver(theme).observe(document.documentElement, {attributes: true, attributeFilter: ['data-theme']});
  matchMedia('(prefers-color-scheme:dark)').addEventListener('change', theme);

  // ── chaque polygone garde un disque englobant : on ne dessine que ce qui est visible
  const vec = ([x, y]) => [Math.cos(y * RAD) * Math.cos(x * RAD), Math.cos(y * RAD) * Math.sin(x * RAD), Math.sin(y * RAD)];
  function pieces(geom, p, out) {
    const L = geom.type === 'MultiPolygon' ? geom.coordinates : geom.type === 'Polygon' ? [geom.coordinates] : [];
    for (const co of L) {
      let s = [0, 0, 0]; const V = co[0].map(vec); for (const v of V) for (let i = 0; i < 3; i++) s[i] += v[i];
      const n = Math.hypot(...s) || 1; s = s.map(v => v / n);
      let m = 1; for (const v of V) m = Math.min(m, v[0] * s[0] + v[1] * s[1] + v[2] * s[2]);
      out.push({c: p.c || 0, p, s, a: Math.acos(Math.max(-1, m)), g: {type: 'Polygon', coordinates: co}});
    }
  }
  function charger(t50, t110, lv) {
    const F = (t, o) => { const out = []; for (const f of topojson.feature(t, t.objects[o]).features) if (f.geometry) pieces(f.geometry, f.properties || {}, out); return out; };
    gros = F(t110, 'c'); fin = F(t50, 'c'); lacs = F(t50, 'l'); lignes = topojson.mesh(t50, t50.objects.a);
    const vus = new Set();
    noms = t50.objects.c.geometries.map(g => g.properties).filter(p => p.n && !vus.has(p.n) && vus.add(p.n))
      .map(p => ({n: p.n, x: +p.x, y: +p.y, z: +p.z, a: Math.max(0, ...fin.filter(f => f.p === p || f.p.n === p.n).map(f => f.a))})).sort((a, b) => a.z - b.z);
    villes = lv.map(v => ({n: v[0], y: v[1], x: v[2], z: v[3], cap: v[4]}));
    demander();
  }
  const mers = [['Océan Atlantique', -35, 28], ['Océan Atlantique', -18, -22], ['Océan Pacifique', -150, 5], ['Océan Pacifique', 165, 30], ['Océan Pacifique', -115, -35], ['Océan Indien', 78, -22], ['Océan Arctique', 0, 84], ['Océan Austral', 60, -60]];

  // ── dessin
  const px = () => R0 * k;
  function caler() { pr.translate([W / 2, H / 2]).scale(px()).rotate([-c[0], -c[1]]).clipExtent(k > 1.15 ? [[-20, -20], [W + 20, H + 20]] : null); }
  const devant = g => d3.geoDistance(g, c) < 1.553;
  function tri(L, mini) {
    const s = vec(c), rho = Math.asin(Math.min(1, Math.hypot(W / 2, H / 2) / px())), out = [];
    for (const f of L) if (f.a * px() > mini && Math.acos(Math.max(-1, Math.min(1, f.s[0] * s[0] + f.s[1] * s[1] + f.s[2] * s[2]))) < rho + f.a + .01) out.push(f);
    return out;
  }
  // deux canvas superposés : la carte dessous, la punaise et les traits dessus, pour les animer sans redessiner la carte
  let plein = true;
  function dessine() {
    raf = 0; if (!W) return; caler();
    const D = vite ? Math.min(dpr, 1.5) : dpr, w = Math.round(W * D), h = Math.round(H * D);
    for (const x of [cv, cv2]) if (x.width !== w || x.height !== h) { x.width = w; x.height = h; plein = true; }
    if (plein) { fond(D); carte(D); } plein = false;
    ct2.setTransform(D, 0, 0, D, 0, 0); ct2.clearRect(0, 0, W, H); ct2.lineJoin = 'round'; marques(ct2);
  }
  function carte(D) {
    const R = px(), x0 = W / 2, y0 = H / 2, detail = !vite || k > 5;
    ctx.setTransform(D, 0, 0, D, 0, 0); ctx.clearRect(0, 0, W, H); ctx.lineJoin = 'round';
    if (k < 1.6) {                                                 // l'anneau gradué du globe d'école
      ctx.fillStyle = T.ombre + '40'; ctx.beginPath(); ctx.arc(x0 + 5, y0 + 9, R + 12, 0, 7); ctx.fill();
      ctx.fillStyle = T.anneau; ctx.beginPath(); ctx.arc(x0, y0, R + 13, 0, 7); ctx.fill();
      ctx.strokeStyle = T.encre; ctx.beginPath();
      for (let a = 0; a < 360; a += 5) { const l = a % 30 ? 4 : 8, u = Math.cos(a * RAD), v = Math.sin(a * RAD); ctx.moveTo(x0 + u * (R + 12), y0 + v * (R + 12)); ctx.lineTo(x0 + u * (R + 12 - l), y0 + v * (R + 12 - l)); }
      ctx.lineWidth = 1.2; ctx.stroke();
    }
    const V = vieux(), net = V ? Math.max(0, Math.min(.85, (k - 4.5) / 6)) : 1;      // de près, la gravure devient floue : la carte moderne prend le relais
    if (V && k < 1.6) { ctx.globalCompositeOperation = 'destination-out'; ctx.beginPath(); ctx.arc(x0, y0, R, 0, 7); ctx.fill(); ctx.globalCompositeOperation = 'source-over'; }
    const eau = ctx.createRadialGradient(x0 - R * .35, y0 - R * .4, R * .1, x0, y0, R); eau.addColorStop(0, T.eau1); eau.addColorStop(1, T.eau2);
    ctx.save(); ctx.beginPath(); ctx.arc(x0, y0, R, 0, 7); ctx.fillStyle = eau; ctx.globalAlpha = net; ctx.fill(); ctx.globalAlpha = 1; ctx.clip();
    pr.precision(vite ? 0 : .4); tr.context(ctx);
    if (!V || net) { ctx.beginPath(); tr(d3.geoGraticule().step(k > 6 ? [5, 5] : [15, 15])()); ctx.strokeStyle = T.grat; ctx.globalAlpha = .45 * net; ctx.lineWidth = .7; ctx.stroke(); ctx.globalAlpha = 1; }
    if (fin) {
      const L = tri(detail ? fin : gros, detail && !vite ? .35 : .9), P = Array.from({length: 8}, () => new Path2D());
      for (const f of L) { tr.context(P[f.c || 7]); tr(f.g); }
      if (net) { ctx.globalAlpha = net; for (let i = 1; i < 8; i++) { ctx.fillStyle = T.p[i]; ctx.fill(P[i]); } ctx.globalAlpha = 1; }
      ctx.strokeStyle = V ? T === nuit ? '#fbeecb' : '#4a2410' : T.bord; ctx.lineWidth = V ? Math.min(1.7, .8 + k * .06) : Math.min(1.8, .7 + k * .06); if (V) ctx.globalAlpha = .8; for (let i = 1; i < 8; i++) ctx.stroke(P[i]); ctx.globalAlpha = 1;
      tr.context(ctx);
      if (!vite) {
        if (net) { ctx.globalAlpha = net; ctx.fillStyle = T.lac; ctx.beginPath(); for (const f of tri(lacs, 1.2)) tr(f.g); ctx.fill(); ctx.globalAlpha = 1; }
        if (k > 2.6) { ctx.beginPath(); tr(lignes); ctx.setLineDash([4, 4]); ctx.globalAlpha = .75; ctx.lineWidth = .9; ctx.stroke(); ctx.setLineDash([]); ctx.globalAlpha = 1; }
      }
    }
    const lum = ctx.createRadialGradient(x0 - R * .3, y0 - R * .35, R * .3, x0, y0, R); lum.addColorStop(0, '#ffffff00'); lum.addColorStop(.72, T.ombre + '00'); lum.addColorStop(1, T.ombre + '66');
    if (k < 4) { ctx.fillStyle = lum; ctx.fillRect(x0 - R, y0 - R, 2 * R, 2 * R); }
    ctx.restore();
    if (fin && !vite) etiquettes();
  }
  function etiquettes() {
    const z = Math.log2(px() * 2 * Math.PI / 256), pris = [];
    const libre = b => !pris.some(q => b[0] < q[2] && b[2] > q[0] && b[1] < q[3] && b[3] > q[1]);
    const bord = Math.cos(1.30);
    const vue = (x, y) => { const v = vec([x, y]), s = vec(c); if (v[0] * s[0] + v[1] * s[1] + v[2] * s[2] < bord) return null; const p = pr([x, y]); return p[0] > 4 && p[0] < W - 4 && p[1] > 8 && p[1] < H - 8 ? p : null; };
    for (const m of paires) for (const g of [m.g, m.a]) if (g) { const p = pr(g); pris.push([p[0] - 16, p[1] - 40, p[0] + 16, p[1] + 6]); }
    if (punaise) { const p = pr(punaise); pris.push([p[0] - 16, p[1] - 42, p[0] + 16, p[1] + 5]); }
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round';
    const ecrire = (t, p, police, dx = 0, dy = 0, halo = 3) => {
      ctx.font = police; const w = ctx.measureText(t).width / 2 + 3, h = parseFloat(police.match(/(\d+)px/)[1]) * .62, b = [p[0] + dx - w, p[1] + dy - h, p[0] + dx + w, p[1] + dy + h];
      if (!libre(b)) return false; pris.push(b); if (halo) { ctx.strokeStyle = vieux() ? T === nuit ? '#04161fd9' : '#fbf3dce6' : T.halo; ctx.lineWidth = vieux() ? halo + 1.5 : halo; ctx.strokeText(t, p[0] + dx, p[1] + dy); } ctx.fillStyle = T.encre; ctx.fillText(t, p[0] + dx, p[1] + dy); return true;
    };
    for (const n of noms) {
      if (n.z > z + 1.1) continue; const p = vue(n.x, n.y); if (!p) continue;
      const g = Math.min(19, Math.max(12.5, 9 + n.a * px() * .055)) | 0; if (n.a * px() < 9 && z < 5) continue; ecrire(n.n, p, `700 ${g}px "Sofia Cond",sans-serif`);
    }
    if (k > 2.4) for (const v of villes) {
      if (v.z > z + .35) break; const p = vue(v.x, v.y); if (!p) continue;
      ctx.font = '500 13px "Sofia Cond",sans-serif'; const w = ctx.measureText(v.n).width / 2 + 7;
      const q = [p[0] - 4, p[1] - 4, p[0] + 4, p[1] + 4]; if (!libre(q)) continue;
      if (ecrire(v.n, p, '500 13px "Sofia Cond",sans-serif', w) || ecrire(v.n, p, '500 13px "Sofia Cond",sans-serif', -w)) {
        ctx.beginPath(); ctx.arc(p[0], p[1], v.cap ? 3.4 : 2.4, 0, 7); ctx.fillStyle = v.cap ? T.anneau : T.encre; ctx.fill(); ctx.lineWidth = 1.5; ctx.strokeStyle = T.encre; ctx.stroke(); pris.push(q);
      }
    }
    if (k < 5 && !vieux()) for (const [t, x, y] of mers) { const p = vue(x, y); if (p) { ctx.globalAlpha = .62; ecrire(t, p, 'italic 500 14px Phrases,serif', 0, 0, 0); ctx.globalAlpha = 1; } }
  }
  const P2 = s => new Path2D(s), sprite = {aig: P2('M-1 -23h2.4l-1.4 23z'), cor: P2('M-8 -31l-4 -14h24l-4 14c-4 3-12 3-16 0z'), lum: P2('M-8 -31l-4 -14h8l1 16c-2 0-4-1-5-2z'), pav: P2('M1 -40c7 -5 11 4 21 -1c-3 5-3 9 0 14c-10 5-14 -4-21 1z')};
  function marques(ctx) {
    for (const m of paires) if (m.g && m.a) {
      if (m.r > 60) { ctx.beginPath(); tr.context(ctx); pr.precision(.4); tr(d3.geoCircle().center(m.a).radius(m.r / 6371 / RAD)()); ctx.fillStyle = '#ffdd5540'; ctx.fill(); ctx.strokeStyle = T.encre; ctx.lineWidth = 1; ctx.setLineDash([2, 3]); ctx.stroke(); ctx.setLineDash([]); }
      ctx.beginPath(); tr.context(ctx); pr.precision(.2); tr({type: 'LineString', coordinates: [m.g, m.t < 1 ? d3.geoInterpolate(m.g, m.a)(Math.max(.001, m.t)) : m.a]});
      ctx.strokeStyle = m.c || T.encre; ctx.lineWidth = m.moi ? 3.4 : 2.4; ctx.setLineDash([7, 5]); ctx.stroke(); ctx.setLineDash([]);
    }
    for (const m of paires) if (m.a && m.t >= 1 && devant(m.a)) fanion(ctx, pr(m.a), m.n);
    for (const m of paires) if (m.g && devant(m.g)) { clou(ctx, pr(m.g), 0, m.c ? m.moi ? 1 : .8 : paires.length > 1 ? .72 : 1, m.c); if (m.nom) etiquette(ctx, pr(m.g), m); }
    if (punaise && devant(punaise)) clou(ctx, pr(punaise), tombe, 1);
    if (croix) { ctx.strokeStyle = T.encre; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(W / 2 - 12, H / 2); ctx.lineTo(W / 2 + 12, H / 2); ctx.moveTo(W / 2, H / 2 - 12); ctx.lineTo(W / 2, H / 2 + 12); ctx.stroke(); }
  }
  const mele = (c, v, t) => '#' + [1, 3, 5].map(i => Math.round(parseInt(c.slice(i, i + 2), 16) * (1 - t) + v * t).toString(16).padStart(2, '0')).join('');
  function etiquette(ctx, [x, y], m) {
    ctx.save(); ctx.font = (m.moi ? '800' : '700') + ' 14px "Sofia Cond",sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    const l = ctx.measureText(m.nom).width + 12; ctx.fillStyle = m.c; ctx.fillRect(x - l / 2, y + 4, l, 19); ctx.fillStyle = '#fff'; ctx.fillText(m.nom, x, y + 14); ctx.restore();
  }
  function clou(ctx, [x, y], h, e, c = '') {
    const N = c ? [mele(c, 0, .28), c, mele(c, 0, .12), mele(c, 255, .2), mele(c, 255, .5)] : ['#a5180c', '#e2301f', '#c9271a', '#f0523f', '#ff9080'];
    ctx.save(); ctx.translate(x, y); ctx.scale(e, e);
    ctx.save(); ctx.globalAlpha = .3; ctx.fillStyle = '#06202e'; ctx.translate(h * 26, 0); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(20, -10); ctx.lineTo(33, -22); ctx.lineTo(40, -12); ctx.lineTo(25, -5); ctx.closePath(); ctx.fill(); ctx.restore();
    ctx.translate(0, -h * 46);
    ctx.fillStyle = '#7f949f'; ctx.fill(sprite.aig);
    const o = (cx, cy, a, b, f) => { ctx.fillStyle = f; ctx.beginPath(); ctx.ellipse(cx, cy, a, b, 0, 0, 7); ctx.fill(); };
    o(0, -25, 12, 5, N[0]); o(0, -27, 12, 4.8, N[1]); ctx.fillStyle = N[2]; ctx.fill(sprite.cor); ctx.fillStyle = N[3]; ctx.fill(sprite.lum); o(0, -45, 12, 5.6, N[1]); o(-2.5, -46, 6.5, 2.4, N[4]);
    ctx.restore();
  }
  function fanion(ctx, [x, y], n) {
    ctx.save(); ctx.translate(x, y);
    ctx.globalAlpha = .28; ctx.fillStyle = '#06202e'; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(24, -13); ctx.lineTo(40, -10); ctx.lineTo(28, -5); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
    ctx.strokeStyle = '#06202e'; ctx.lineWidth = 2.6; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -42); ctx.stroke(); ctx.lineCap = 'butt';
    ctx.fillStyle = '#ffdd55'; ctx.fill(sprite.pav); ctx.lineWidth = 1.6; ctx.stroke(sprite.pav);
    if (n) { ctx.fillStyle = '#06202e'; ctx.font = '800 13px "Sofia Cond",sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(n, 11, -33); }
    ctx.restore();
  }
  function demander(leger) { if (leger !== true) plein = true; if (!raf) raf = requestAnimationFrame(dessine); }
  function bouger() { vite = true; demander(); clearTimeout(repos); repos = setTimeout(() => { vite = false; demander(); }, 110); }

  // ── caméra
  const borne = (v, a, b) => Math.max(a, Math.min(b, v)), ZMAX = 26, doux = t => t < .5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2;
  function poser(nc, nk) { c = [(((nc[0] + 180) % 360 + 360) % 360) - 180, borne(nc[1], -88, 88)]; k = borne(nk, .92, ZMAX); }
  function arret() { cancelAnimationFrame(anim); anim = 0; }
  function voler(nc, nk, ms = 900) {
    arret(); if (calme.matches || !ms || document.hidden) { poser(nc, nk); demander(); return Promise.resolve(); }
    const a = c.slice(), b = nc, ka = Math.log(k), kb = Math.log(borne(nk, .92, ZMAX)), d = d3.geoDistance(a, b), it = d3.geoInterpolate(a, b), creux = Math.min(1.1, d * .55) * (Math.min(k, nk) > 1.4 ? 1 : 0), t0 = performance.now();
    return new Promise(ok => { const pas = t => { const u = Math.min(1, (t - t0) / ms), e = doux(u); poser(it(e), Math.exp(ka + (kb - ka) * e - creux * Math.sin(Math.PI * u))); bouger(); if (u < 1) anim = requestAnimationFrame(pas); else { anim = 0; ok(); } }; anim = requestAnimationFrame(pas); });
  }
  // au début d'une manche, on fait tourner le globe d'un coup de main ; il ralentit et s'arrête
  function toupie(nc, ms = 1900) {
    arret(); if (calme.matches || document.hidden) { poser(nc, 1); demander(); return; } const a = nc[0] - 330, l0 = c[1], k0 = k, t0 = performance.now();
    const pas = t => { const u = Math.min(1, (t - t0) / ms), e = 1 - (1 - u) ** 3; poser([a + 330 * e, l0 + (nc[1] - l0) * e], k0 + (1 - k0) * e); bouger(); anim = u < 1 ? requestAnimationFrame(pas) : 0; }; anim = requestAnimationFrame(pas);
  }
  function zoomer(f, x = W / 2, y = H / 2) {
    caler(); const a = pr.invert([x, y]); k = borne(k * f, .92, ZMAX); caler(); const b = pr.invert([x, y]);
    if (a && b && isFinite(a[0] + b[0]) && Math.hypot(x - W / 2, y - H / 2) < px() * .9) { let dx = a[0] - b[0]; if (dx > 180) dx -= 360; if (dx < -180) dx += 360; if (Math.abs(dx) < 40) poser([c[0] + dx, c[1] + a[1] - b[1]], k); }
    bouger();
  }

  // ── doigts, souris, clavier
  const D = new Map(); let deb = null, pin = null, v = [0, 0], tv = 0;
  const lieu = e => { const r = cv.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
  cv.addEventListener('pointerdown', e => {
    if (e.button > 0) return; try { cv.setPointerCapture(e.pointerId); } catch {} arret(); croix = false; D.set(e.pointerId, lieu(e));
    if (D.size === 1) { deb = {p: lieu(e), t: performance.now(), b: false}; v = [0, 0]; }
    if (D.size === 2) { const [a, b] = [...D.values()]; pin = {d: Math.hypot(a[0] - b[0], a[1] - b[1]), k}; deb = null; }
  });
  cv.addEventListener('pointermove', e => {
    if (!D.has(e.pointerId)) return; const o = D.get(e.pointerId), n = lieu(e); D.set(e.pointerId, n);
    const q = 1 / RAD / px(), dx = (n[0] - o[0]) / D.size, dy = (n[1] - o[1]) / D.size;
    if (D.size === 2 && pin) { const [a, b] = [...D.values()]; k = borne(pin.k * Math.hypot(a[0] - b[0], a[1] - b[1]) / Math.max(20, pin.d), .92, ZMAX); }
    if (deb && !deb.b && Math.hypot(n[0] - deb.p[0], n[1] - deb.p[1]) > 7) deb.b = true;
    if (D.size === 2 || deb?.b) { const w = [-dx * q / Math.max(.35, Math.cos(c[1] * RAD)), dy * q]; poser([c[0] + w[0], c[1] + w[1]], k); const t = performance.now(), dt = Math.max(1, t - tv); v = [w[0] / dt, w[1] / dt]; tv = t; bouger(); }
  });
  const leve = e => {
    if (!D.has(e.pointerId)) return; const n = lieu(e), etait = D.size; D.delete(e.pointerId);
    if (etait === 2) { pin = null; deb = {p: n, t: 0, b: true}; return; }
    if (e.type === 'pointerup' && deb && !deb.b && performance.now() - deb.t < 600) toucher(n);
    else if (deb?.b && performance.now() - tv < 50 && !calme.matches) { let t0 = performance.now(); const glisse = t => { const dt = Math.min(40, t - t0); t0 = t; v = [v[0] * .93, v[1] * .93]; if (Math.hypot(...v) * px() * RAD < .02) { anim = 0; return; } poser([c[0] + v[0] * dt, c[1] + v[1] * dt], k); bouger(); anim = requestAnimationFrame(glisse); }; arret(); anim = requestAnimationFrame(glisse); }
    deb = null;
  };
  cv.addEventListener('pointerup', leve); cv.addEventListener('pointercancel', leve);
  cv.addEventListener('wheel', e => { e.preventDefault(); arret(); zoomer(Math.exp(-e.deltaY * (e.ctrlKey ? .01 : .0016)), ...lieu(e)); }, {passive: false});
  cv.addEventListener('keydown', e => { if (anim && /^Arrow|^[+=-]$/.test(e.key)) arret();
    const q = 14 / k, f = {ArrowLeft: [-q, 0], ArrowRight: [q, 0], ArrowUp: [0, q], ArrowDown: [0, -q]}[e.key];
    if (f) { croix = true; poser([c[0] + f[0], c[1] + f[1]], k); bouger(); } else if (e.key === '+' || e.key === '=') zoomer(1.5); else if (e.key === '-') zoomer(1 / 1.5); else if (e.key === 'Enter' || e.key === ' ') { croix = true; planter(c.slice()); } else return; e.preventDefault();
  });
  cv.addEventListener('blur', () => { croix = false; demander(); });
  function toucher([x, y]) { if (!actif) return; caler(); if (Math.hypot(x - W / 2, y - H / 2) > px()) return; const g = pr.invert([x, y]); if (g && isFinite(g[0] + g[1])) planter(g); }
  function planter(g) {
    if (!actif) return; punaise = g; surPose?.(g); if (calme.matches) { demander(); return; }
    const t0 = performance.now(), pas = t => { const u = Math.min(1, (t - t0) / 230); tombe = (1 - u) ** 2; demander(u < 1); if (u < 1) requestAnimationFrame(pas); }; tombe = 1; requestAnimationFrame(pas);
  }

  const ro = new ResizeObserver(() => { const r = cv.parentElement?.getBoundingClientRect(); if (!r || !r.width || !r.height) return; W = r.width; H = r.height; dpr = Math.min(2.5, devicePixelRatio || 1); R0 = Math.max(40, Math.min(W, H) / 2 - 18); vite = false; plein = true; dessine(); });
  theme(); document.fonts?.ready.then(() => demander());
  Promise.all(['700 14px "Sofia Cond"', '500 13px "Sofia Cond"', 'italic 14px Phrases'].map(f => document.fonts?.load(f))).then(() => demander(), () => {});

  return {
    cv, charger, voler, zoomer, demander, planter, toupie,
    habiller(v) { ancien = v; if (v) preparer(); demander(); },
    get pret() { return !!fin; }, get noms() { return noms; }, get villes() { return villes; }, get vue() { return {c, k}; },
    monter(boite) { ro.disconnect(); boite.prepend(cv0, cv, cv2); ro.observe(boite); },
    chercher(f) { surPose = f; actif = true; punaise = null; paires = []; demander(); },
    figer() { actif = false; },
    remettre(g) { punaise = g; demander(); },
    // le pays sous un point, ou rien en mer
    pays(g) { if (!fin) return ''; const s = vec(g); for (const f of fin) if (Math.acos(Math.max(-1, Math.min(1, f.s[0] * s[0] + f.s[1] * s[1] + f.s[2] * s[2]))) <= f.a + .001 && d3.geoContains(f.g, g)) return f.p.n || ''; return ''; },
    // montre la réponse : la caméra cadre les deux points, puis le trait part de la punaise
    async reveler(L, ms = 900, commun = false) {      // commun : plusieurs punaises pour une seule réponse
      actif = false; punaise = null; paires = L.map((m, i) => ({...m, t: ms ? 0 : 1, n: L.length > 1 && !commun ? i + 1 : ''})); demander();
      let nc, nk;
      if (commun) { const a = L[0].a, demi = Math.max(.05, L[0].r / 6371 * 1.25, ...L.filter(m => m.g).map(m => d3.geoDistance(m.g, a))); nc = a; nk = demi > 1.1 ? .95 : borne(Math.min(W, H) * .38 / Math.sin(demi) / R0, .95, 11); }
      else if (L.length === 1) {
        const m = L[0], d = m.g ? d3.geoDistance(m.g, m.a) : 0; nc = m.g ? d3.geoInterpolate(m.g, m.a)(.5) : m.a;
        const demi = Math.max(d / 2, m.r / 6371 * 1.25, .035); nk = demi > 1.15 ? .95 : borne(Math.min(W, H) * .34 / Math.sin(demi) / R0, .95, 11); if (m.g && d > 2.3) nc = m.a;
      } else { let s = [0, 0, 0]; for (const m of L) vec(m.a).forEach((x, i) => s[i] += x); const n = Math.hypot(...s); nc = n > .4 ? [Math.atan2(s[1], s[0]) / RAD, borne(Math.asin(s[2] / n) / RAD, -35, 45)] : L[0].a; nk = .97; }
      await voler(nc, nk, ms); if (!ms || calme.matches) { paires.forEach(m => m.t = 1); demander(); return; }
      const t0 = performance.now(), P = paires; await new Promise(ok => { const pas = t => { const u = Math.min(1, (t - t0) / 420); P.forEach(m => m.t = u < 1 ? doux(u) : 1); demander(true); u < 1 && P === paires ? requestAnimationFrame(pas) : ok(); }; requestAnimationFrame(pas); });
    }
  };
})();
