// Les règles, jouées par l'hôte seul : objets, établi, machine, Contrôleur, bulles, bocaux, variantes.
import { departs, degage, hasard, RAYON } from './plan.js';
export const RECETTES = { m_rouage: ['o_engrenage', 'o_manivelle'], m_phare: ['o_ampoule', 'o_bobine'], m_sifflet: ['o_tuyau', 'o_soufflet'], m_chaudiere: ['o_charbon', 'o_briquet'] };
export const NOMS = { o_engrenage: "l'engrenage", o_manivelle: 'la manivelle', o_ampoule: "l'ampoule", o_bobine: 'la bobine', o_tuyau: 'le tuyau', o_soufflet: 'le soufflet', o_charbon: 'la graine', o_briquet: "l'arrosoir", m_rouage: 'le rouage', m_phare: 'le phare', m_sifflet: 'le sifflet', m_chaudiere: 'le jardin', billet: 'le billet' };
const dist = (a, b) => Math.hypot(a.x - b.x, a.z - b.z), entre = (a, b) => a + Math.random() * (b - a);
export const paire = (etabli) => Object.keys(RECETTES).find((m) => RECETTES[m].every((o) => etabli.includes(o)));
export const article = (l) => l.le.replace(/^de la /, 'la ').replace(/^du /, 'le ').replace(/^des /, 'les ').replace(/^de l'/, "l'");
export const ZONE_M = 6.2, ZONE_E = 3.6;

// Ce que la touche E ferait maintenant : même calcul pour l'affichage (joueur) et pour la décision (hôte).
export function action(p, S, j, mode) {
  if (!S || j.mort) return null; const porte = S.objets.find((o) => o.q === j.id), pE = dist(j, p.etabli) < ZONE_E, pM = dist(j, p.centre) < ZONE_M;
  if (porte) {
    if (pE && porte.t === 'billet') return { a: 'ranimer', o: porte, x: `Partager ton souffle avec ${porte.nom}`, tenir: true };
    if (pE && porte.t[0] === 'o') return { a: 'etabli', o: porte, x: `Poser ${NOMS[porte.t]} sur l'établi` };
    if (pM && porte.t[0] === 'm') return { a: 'inserer', o: porte, x: `Installer ${NOMS[porte.t]} dans la machine` };
    return { a: 'lacher', o: porte, x: `Lâcher ${porte.t === 'billet' ? `le billet de ${porte.nom}` : NOMS[porte.t]}`, faible: true };
  }
  if (pE && paire(S.etabli)) return { a: 'assembler', x: `Assembler ${NOMS[paire(S.etabli)]}`, tenir: true };
  if (pM && mode === 'machine' && S.faits.length === S.besoin.length) return { a: 'demarrer', x: 'Tourner la manivelle ensemble', tenir: true };
  const o = S.objets.filter((x) => !x.q && dist(x, j) < 2.4).sort((a, b) => dist(a, j) - dist(b, j))[0];
  const L = !o && p.reperes.find((l) => !['machine', 'etabli'].includes(l.cle) && !S.reveils.includes(l.cle) && Math.hypot(l.x - j.x, l.z - j.z) < l.r + 3.2); if (L) return { a: 'reveiller', l: L, x: `Réveiller ${article(L)}`, tenir: true };
  return o ? { a: 'prendre', o, x: `Prendre ${o.t === 'billet' ? `le billet de ${o.nom}` : NOMS[o.t]}` } : null;
}

export class Regles {
  constructor({ p, joueurs, opts, diffuser, prive, finir }) {
    Object.assign(this, { p, joueurs, opts, diffuser, prive, finir }); const h = hasard(p.graine ^ 0x51ed), hum = this.humains(); this.s = 0; this.n = 1;
    const nb = opts.mode === 'machine' ? [0, 2, 3, 3, 3, 4, 4][hum.length] : 0, mods = Object.keys(RECETTES).sort(() => h() - 0.5).slice(0, nb), lieux = p.reperes.filter((o) => !['machine', 'etabli'].includes(o.cle)).sort(() => h() - 0.5);
    this.S = { objets: mods.flatMap((m) => RECETTES[m]).map((t, k) => { const L = lieux[k % lieux.length]; let x = L.x, z = L.z; for (let e = 0; e < 60; e++) { const a = h() * 6.28, r = L.r + 1.4 + h() * 2.6 + e * 0.05; x = L.x + Math.cos(a) * r; z = L.z + Math.sin(a) * r; if (degage(p, x, z, 0.6)) break; } return { i: this.n++, t, x: +x.toFixed(2), z: +z.toFixed(2), q: null }; }), etabli: [], faits: [], reveils: [], besoin: mods, bocaux: [], bulles: departs(p, 16, 0x77, 12, RAYON - 6).map(([x, z]) => ({ x, z, la: true, t: 0 })) };
    this.trav = { e: 0, m: 0 }; this.envoi = {}; this.voix = []; this.proch = { voleur: entre(30, 50), oreilles: entre(35, 55), bernard: entre(14, 22), coup: 0 };
    if (opts.controleur) { const l = p.reperes.slice(1).sort((a, b) => Math.min(...joueurs.map((j) => dist(j, b))) - Math.min(...joueurs.map((j) => dist(j, a))))[0], [x, z] = this.libre(l.x, l.z, l.r + 2); this.c = { x, z, cap: 0, e: 0, t: 0, dort: 60, but: null }; }
    if (opts.traitre && hum.length >= 3) { this.traitre = hum[Math.floor(Math.random() * hum.length)]; prive(this.traitre.id, { t: 'role' }); }
    this.publier();
  }
  humains() { return this.joueurs.filter((j) => !j.bot && !j.bernard && !j.parti); }
  vivants() { return this.humains().filter((j) => !j.mort); }
  libre(x, z, r) { for (let e = 0; e < 80; e++) { const a = Math.random() * 6.28, d = r + e * 0.08, X = x + Math.cos(a) * d, Z = z + Math.sin(a) * d; if (degage(this.p, X, Z, 0.8)) return [X, Z]; } return [x, z + r]; }
  publier() { const { objets, etabli, faits, reveils, besoin, bocaux, bulles } = this.S; this.diffuser({ t: 'objets', S: { objets, etabli, faits, reveils, besoin, bocaux: bocaux.map(({ son, ...b }) => b), bulles: bulles.map((b) => b.la ? [+b.x.toFixed(1), +b.z.toFixed(1)] : null) } }); }
  bruit(x, z, r, j) { // le Contrôleur va voir, avec une erreur d'autant plus grande que c'était loin
    const c = this.c; if (!c || c.dort > 0 || (j && (j.silence || 0) > this.s)) return; if (j) { j.bruyant = this.s; if (r >= 8) Object.assign(j, { bx: x, bz: z, bt: this.s }); } const d = Math.hypot(x - c.x, z - c.z); if (d > r) return;
    if (c.e === 1 && d > Math.hypot(c.but.x - c.x, c.but.z - c.z) * 1.4 + 2) return; const er = d * 0.1, a = Math.random() * 6.28; c.but = { x: x + Math.cos(a) * er, z: z + Math.sin(a) * er }; c.e = 1; c.t = this.s + 18;
  }
  bond(j) { if (!j.mort) this.bruit(j.x, j.z, 8, j); }
  cri(j, n) { if (!j.mort) this.bruit(j.x, j.z, 24, j); }
  agir(j, debut) {
    if (!debut) { j.tient = null; return; } const S = this.S, A = action(this.p, S, j, this.opts.mode); if (!A) return; const o = A.o;
    if (A.a === 'prendre') { o.q = j.id; j.porte = o.t; this.diffuser({ t: 'geste', id: j.id, g: 'prendre', o: o.t }); }
    if (A.a === 'lacher') this.poser(j);
    if (A.a === 'etabli') { S.objets = S.objets.filter((x) => x !== o); S.etabli.push(o.t); j.porte = null; j.rapport = (j.rapport || 0) + 1; this.diffuser({ t: 'geste', id: j.id, g: 'etabli', o: o.t }); if (paire(S.etabli)) j.tient = 'e'; }
    if (A.a === 'inserer') { S.objets = S.objets.filter((x) => x !== o); S.faits.push(o.t); j.porte = null; j.rapport = (j.rapport || 0) + 1; this.diffuser({ t: 'geste', id: j.id, g: 'inserer', o: o.t }); }
    if (A.a === 'assembler' || A.a === 'ranimer') j.tient = 'e'; if (A.a === 'demarrer') j.tient = 'm'; if (A.a === 'reveiller') { j.tient = 'r'; j.lieu = A.l.cle; }
    this.publier();
  }
  poser(j) { const o = this.S.objets.find((x) => x.q === j.id); j.porte = null; if (o) { o.q = null; o.x = +(j.x - Math.sin(j.cap) * 0.9).toFixed(2); o.z = +(j.z - Math.cos(j.cap) * 0.9).toFixed(2); if (!degage(this.p, o.x, o.z, 0.2)) [o.x, o.z] = [+j.x.toFixed(2), +j.z.toFixed(2)]; } }
  parti(j) { this.poser(j); this.S.objets = this.S.objets.filter((o) => !(o.t === 'billet' && o.de === j.id)); this.publier(); }
  tuer(j) { this.poser(j); j.mort = true; j.tient = null; j.morts = (j.morts || 0) + 1; this.S.objets.push({ i: this.n++, t: 'billet', x: +j.x.toFixed(2), z: +j.z.toFixed(2), q: null, de: j.id, nom: j.nom }); this.diffuser({ t: 'mort', id: j.id }); this.publier(); }
  bocal(j, son) { if (j.mort || !(j.bocaux ??= 1)) return; j.bocaux--; this.S.bocaux.push({ i: this.n++, x: +j.x.toFixed(2), z: +j.z.toFixed(2), q: j.id, a: j.i, son, depuis: this.s }); this.publier(); }
  ouvrir(b) { this.S.bocaux = this.S.bocaux.filter((x) => x !== b); this.diffuser({ t: 'ouvre', x: b.x, z: b.z, son: b.son, a: b.a, q: b.q }); this.bruit(b.x, b.z, 40); this.publier(); }
  ouvrirLeMien(j) { const b = this.S.bocaux.find((x) => x.q === j.id); if (b) this.ouvrir(b); }
  faux(j) { if (j !== this.traitre || j.mort || this.s < (j.faux || 0)) return; j.faux = this.s + 6; const l = this.vivants().filter((x) => x !== j), v = l[Math.floor(Math.random() * l.length)]; if (v) { this.diffuser({ t: 'cri', id: v.id, de: [+j.x.toFixed(1), +j.z.toFixed(1)] }); this.bruit(j.x, j.z, 34); } }
  tic(dt) {
    this.s += dt; const s = this.s, S = this.S, hum = this.humains(), viv = this.vivants(), cibles = viv.filter((j) => j !== this.traitre);
    for (const j of viv) { if (j.bouge === 2) this.bruit(j.x, j.z, 10, j); else if (j.bouge === 1) this.bruit(j.x, j.z, 3, j); if (j.parle) this.bruit(j.x, j.z, 8, j); }
    // établi
    const ouv = viv.filter((j) => j.tient === 'e' && dist(j, this.p.etabli) < ZONE_E), bil = ouv.map((j) => S.objets.find((o) => o.q === j.id && o.t === 'billet')).find(Boolean), mod = paire(S.etabli);
    if (ouv.length && (bil || mod)) {
      this.trav.e += dt / (bil ? 4 : 5) * (1 + 0.6 * (ouv.length - 1) + 0.3 * this.joueurs.filter((j) => j.bot && j.suit && dist(j, this.p.etabli) < 7).length); if (s > this.proch.coup) { this.proch.coup = s + 0.62; this.diffuser({ t: 'coup' }); for (const j of ouv) this.bruit(this.p.etabli.x, this.p.etabli.z, 18, j); }
      if (this.trav.e >= 1) { this.trav.e = 0; if (bil) { const m = this.joueurs.find((x) => x.id === bil.de), q = this.joueurs.find((x) => x.id === bil.q); S.objets = S.objets.filter((o) => o !== bil); q.porte = null; if (m) { m.mort = false; m.troue = false; m.grace = s + 8; this.diffuser({ t: 'ranime', id: m.id, par: q.id }); } } else { S.etabli = S.etabli.filter((t) => !RECETTES[mod].includes(t)); S.objets.push({ i: this.n++, t: mod, x: ouv[0].x, z: ouv[0].z, q: ouv[0].id }); ouv[0].porte = mod; this.diffuser({ t: 'geste', id: ouv[0].id, g: 'assemble', o: mod }); } ouv.forEach((j) => { j.tient = null; }); this.publier(); }
    } else this.trav.e = Math.max(0, this.trav.e - dt * 0.25);
    // réveiller un lieu : il raconte un souvenir et montre la pièce la plus proche
    for (const j of viv) { if (j.tient !== 'r') { j.souffle = 0; continue; } const l = this.p.reperes.find((x) => x.cle === j.lieu); if (!l || S.reveils.includes(l.cle) || dist(j, l) > l.r + 4) { j.tient = null; continue; } j.souffle = (j.souffle || 0) + dt / 2; if (j.souffle >= 1) { j.tient = null; j.souffle = 0; S.reveils.push(l.cle); const o = S.objets.filter((x) => !x.q && x.t !== 'billet' && !x.vu).sort((a, b) => dist(a, l) - dist(b, l))[0]; if (o) o.vu = true; this.diffuser({ t: 'reveil', id: j.id, cle: l.cle, i: o?.i ?? null }); this.publier(); } }
    // machine : tout le monde doit tenir en même temps (moins un s'il y a un traître)
    const prets = viv.filter((j) => j.tient === 'm' && dist(j, this.p.centre) < ZONE_M), bots = this.joueurs.filter((j) => j.bot && j.suit && dist(j, this.p.centre) < ZONE_M + 3), faut = Math.max(1, viv.length - (this.traitre ? 1 : 0)), tous = prets.length >= faut && prets.length + bots.length >= Math.min(2, viv.length + this.joueurs.filter((j) => j.bot).length);
    if (prets.length && tous) { this.trav.m += dt / 6; if (s > this.proch.coup) { this.proch.coup = s + 0.8; this.diffuser({ t: 'coup', m: 1 }); this.bruit(0, 0, 30); } if (this.trav.m >= 1) return this.finir({}); } else this.trav.m = Math.max(0, this.trav.m - dt * 0.3);
    const t = [Math.round(this.trav.e * 40) / 40, Math.round(this.trav.m * 40) / 40, prets.length + bots.length, Math.max(faut, Math.min(2, viv.length + this.joueurs.filter((j) => j.bot).length))], cle = t.join(); if (cle !== this.envoi.t) { this.envoi.t = cle; this.diffuser({ t: 'travail', v: t }); }
    // bulles et bocaux
    S.bulles.forEach((b, i) => { if (!b.la) { if (s > b.t) { const [x, z] = departs(this.p, 1, Math.floor(Math.random() * 1e9), 8, RAYON - 6)[0]; Object.assign(b, { x, z, la: true }); this.publier(); } return; } const j = viv.find((x) => dist(x, b) < 1.3); if (!j) return; b.la = false; b.t = s + 40; let e = ['oreilles', 'bocal', 'silence', 'eclaircie'][Math.floor(Math.random() * 4)]; if (e === 'bocal') j.bocaux = (j.bocaux ?? 1) + 1; if (j.troue && Math.random() < 0.6) e = 'souffle'; if (e === 'souffle') j.troue = false; if (e === 'silence') j.silence = s + 15; const l = this.joueurs.filter((x) => x !== j && !x.mort && !x.parti && !x.bernard), a = l[Math.floor(Math.random() * l.length)]; this.diffuser({ t: 'bulle', id: j.id, e, a: a?.id, b: j.bocaux ?? 1 }); this.publier(); });
    for (const b of [...S.bocaux]) if (s > b.depuis + 1.5 && viv.some((j) => j.id !== b.q && dist(j, b) < 3)) this.ouvrir(b);
    // variantes
    if (this.opts.variante === 'oreilles' && s > this.proch.oreilles) { this.proch.oreilles = s + entre(50, 75); const l = this.joueurs.filter((x) => !x.mort && !x.parti && !x.bernard), d = 1 + Math.floor(Math.random() * (l.length - 1)); if (l.length > 1) this.diffuser({ t: 'oreilles', a: Object.fromEntries(l.map((x, i) => [x.id, l[(i + d) % l.length].id])) }); }
    if (this.voix.length && s > this.proch.voleur && viv.length) { this.proch.voleur = s + entre(35, 60); const v = this.voix[Math.floor(Math.random() * this.voix.length)], c = viv[Math.floor(Math.random() * viv.length)], a = Math.random() * 6.28, d = entre(12, 20); this.diffuser({ t: 'echo', x: +(c.x + Math.cos(a) * d).toFixed(1), z: +(c.z + Math.sin(a) * d).toFixed(1), s: v.s }); }
    const B = this.joueurs.find((j) => j.bernard); if (B) { if (viv.some((j) => dist(j, B) < 15)) { const [x, z] = departs(this.p, 1, Math.floor(Math.random() * 1e9), 10)[0]; if (viv.every((j) => Math.hypot(j.x - x, j.z - z) > 18)) Object.assign(B, { x, z, tx: x, tz: z }); } if (s > this.proch.bernard) { this.proch.bernard = s + entre(26, 46); this.diffuser({ t: 'cri', id: B.id, de: [+B.x.toFixed(1), +B.z.toFixed(1)] }); } }
    if (this.c) this.rode(dt, cibles); if (hum.length && !this.humains().some((j) => !j.mort && j !== this.traitre)) return this.finir({ perdu: true });
  }
  rode(dt, cibles) {
    const c = this.c, s = this.s; if (c.dort > 0) { c.dort -= dt; return; }
    if (c.e === 0 && (!c.but || Math.hypot(c.but.x - c.x, c.but.z - c.z) < 1.5 || s > c.t)) { const v = cibles[Math.floor(Math.random() * cibles.length)], l = this.p.reperes[Math.floor(Math.random() * this.p.reperes.length)], o = v && Math.random() < 0.25 ? { x: v.x + entre(-26, 26), z: v.z + entre(-26, 26) } : l; c.but = { x: o.x, z: o.z }; const d = Math.hypot(c.but.x, c.but.z); if (d > RAYON - 4) { c.but.x *= (RAYON - 4) / d; c.but.z *= (RAYON - 4) / d; } c.t = s + 40; }
    if (c.e === 1 && (Math.hypot(c.but.x - c.x, c.but.z - c.z) < 0.7 || s > c.t)) { c.e = 2; c.t = s + 4; }
    if (c.e === 2) { if (s > c.t) { c.e = 0; c.but = null; } else c.cap += Math.sin(s * 1.7) * dt * 1.6; }
    if (c.e < 2 && c.but) {
      const v = c.e === 1 ? 2.7 : 1.2, dx = c.but.x - c.x, dz = c.but.z - c.z, d = Math.hypot(dx, dz) || 1; let vx = dx / d, vz = dz / d;
      for (const o of this.p.obstacles) { const a = c.x - o.x, b = c.z - o.z, q = Math.hypot(a, b) || 1, r = o.r + 0.6; if (q < r + 0.5 && vx * a + vz * b < 0) { const cote = c.contourne === o ? c.sens : (c.sens = -b * vx + a * vz >= 0 ? 1 : -1); c.contourne = o; vx = -b / q * cote + a / q * 0.15; vz = a / q * cote + b / q * 0.15; if (Math.hypot(c.but.x - o.x, c.but.z - o.z) < r + 0.3) { c.but.x = c.x; c.but.z = c.z; } } }
      c.x += vx * v * dt; c.z += vz * v * dt; for (const o of this.p.obstacles) { const a = c.x - o.x, b = c.z - o.z, q = Math.hypot(a, b) || 1, r = o.r + 0.5; if (q < r) { c.x = o.x + a / q * r; c.z = o.z + b / q * r; } }
      const w = Math.atan2(-vx, -vz); let e = (w - c.cap) % 6.2832; if (e > Math.PI) e -= 6.2832; if (e < -Math.PI) e += 6.2832; c.cap += e * Math.min(1, dt * 5);
    }
    // il ne voit rien : à côté de lui, est en danger celui qui fait du bruit, ou qui est resté là où il a appelé
    const v = cibles.find((j) => dist(j, c) < 1.25 && (j.grace || 0) < s && (j.silence || 0) < s && (s - (j.bruyant ?? -9) < 0.6 || c.e === 1 && s - (j.bt ?? -99) < 14 && Math.hypot(j.x - j.bx, j.z - j.bz) < 1.5 || j.bouge === 3 && dist(j, c) < 0.9)); if (v && (v.y || 0) > 0.45) { if (c.e !== 2) { c.e = 2; c.but = null; c.t = s + 4; } } else if (v) { c.e = 2; c.but = null; c.t = s + 4; if (v.troue) this.tuer(v); else { v.troue = true; v.grace = s + 12; c.dort = 9; this.diffuser({ t: 'troue', id: v.id }); } } // premier coup de pince : un avertissement
  }
}
