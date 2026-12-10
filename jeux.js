/* Bac à sable : quatre modes à tester sur le site.
   G : gravité · P : personnage · L : lumière · U : mode moteur (comme Unreal). */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };
  const visible = r => r.width > 4 && r.height > 4 && r.bottom > 0 && r.top < innerHeight && r.right > 0 && r.left < innerWidth;
  const enSaisie = () => /input|textarea|select/i.test(document.activeElement?.tagName || '');
  const leaves = (sel, filtre) => {
    const tous = $$(sel).filter(e => !e.closest('.jx-ui') && filtre(e));
    return tous.filter(e => !tous.some(o => o !== e && o.contains(e)));
  };

  /* ---------- Barre ---------- */
  const MODES = [
    ['gravite', 'Gravité', 'G'],
    ['perso', 'Personnage', 'P'],
    ['lumiere', 'Lumière', 'L'],
    ['moteur', 'Moteur', 'U']
  ];
  const barre = el('div', 'jx-ui jx-barre');
  barre.innerHTML = `<button type="button" class="jx-ouvrir" aria-expanded="false" title="Bac à sable"><span aria-hidden="true">✦</span><span class="jx-lib">Bac à sable</span></button>
    <div class="jx-modes">${MODES.map(([id, nom, k]) => `<button type="button" data-mode="${id}" aria-pressed="false">${nom}<kbd>${k}</kbd></button>`).join('')}</div>`;
  document.body.appendChild(barre);
  const info = el('div', 'jx-ui jx-info');
  document.body.appendChild(info);
  let infoT;
  const dire = (txt, ms = 3500) => { info.innerHTML = txt; info.classList.add('jx-on'); clearTimeout(infoT); if (ms) infoT = setTimeout(() => info.classList.remove('jx-on'), ms); };

  barre.querySelector('.jx-ouvrir').addEventListener('click', () => {
    const o = barre.classList.toggle('jx-deplie');
    barre.querySelector('.jx-ouvrir').setAttribute('aria-expanded', String(o));
  });
  barre.addEventListener('click', e => { const b = e.target.closest('[data-mode]'); if (b) basculer(b.dataset.mode); });

  const actifs = new Set();
  const impl = {};
  function basculer(id) {
    if (actifs.has(id)) { impl[id].off(); actifs.delete(id); }
    else {
      // Gravité, personnage et moteur s'excluent ; la lumière se combine.
      if (id !== 'lumiere') for (const a of [...actifs]) if (a !== 'lumiere') { impl[a].off(); actifs.delete(a); }
      impl[id].on(); actifs.add(id);
    }
    $$('[data-mode]', barre).forEach(b => b.setAttribute('aria-pressed', String(actifs.has(b.dataset.mode))));
  }
  document.addEventListener('keydown', e => {
    if (e.ctrlKey || e.metaKey || e.altKey || enSaisie()) return;
    const m = { g: 'gravite', p: 'perso', l: 'lumiere', u: 'moteur' }[e.key.toLowerCase()];
    if (m) { e.preventDefault(); basculer(m); }
    if (e.key === 'F2') { e.preventDefault(); basculer('moteur'); }
  });

  /* ---------- 1. Gravité ---------- */
  let matterPromise;
  const chargerMatter = () => matterPromise ||= new Promise((ok, ko) => {
    if (window.Matter) return ok(window.Matter);
    const s = el('script'); s.src = 'https://cdn.jsdelivr.net/npm/matter-js@0.20.0/build/matter.min.js';
    s.onload = () => ok(window.Matter); s.onerror = ko; document.head.appendChild(s);
  });
  impl.gravite = (() => {
    let couche, moteur, raf, items = [], actif = false;
    const SEL = '.carte, .entete .nom, .entete nav a, .entete .bouton, h1, h2, h3, .sur, .lede, p, .bouton, .faits li, .refs-ligne li, .filtres button, .etude-img, img, .badge, kbd';
    const STYLES = ['fontFamily', 'fontSize', 'fontWeight', 'lineHeight', 'color', 'letterSpacing', 'textTransform', 'textAlign'];
    async function on() {
      actif = true;
      dire('Chargement de la gravité…', 0);
      let M; try { M = await chargerMatter(); } catch { dire('Impossible de charger le moteur physique.'); return; }
      if (!actif) return;
      const cibles = leaves(SEL, e => visible(e.getBoundingClientRect())).slice(0, 120);
      couche = el('div', 'jx-ui jx-couche');
      document.body.appendChild(couche);
      moteur = M.Engine.create({ gravity: { y: 1 } });
      const W = innerWidth, H = innerHeight, ep = 200;
      M.Composite.add(moteur.world, [
        M.Bodies.rectangle(W / 2, H + ep / 2, W * 3, ep, { isStatic: true }),
        M.Bodies.rectangle(-ep / 2, H / 2, ep, H * 4, { isStatic: true }),
        M.Bodies.rectangle(W + ep / 2, H / 2, ep, H * 4, { isStatic: true })
      ]);
      items = cibles.map(c => {
        const r = c.getBoundingClientRect(), cs = getComputedStyle(c);
        const k = c.cloneNode(true);
        k.removeAttribute('id');
        STYLES.forEach(p => k.style[p] = cs[p]);
        if (cs.backgroundColor === 'rgba(0, 0, 0, 0)' && c.closest('.appel, .pied.sombre')) k.style.color = cs.color;
        Object.assign(k.style, { position: 'absolute', left: 0, top: 0, margin: 0, width: r.width + 'px', height: r.height + 'px', boxSizing: 'border-box', maxWidth: 'none', pointerEvents: 'none' });
        k.classList.add('jx-objet');
        couche.appendChild(k);
        const b = M.Bodies.rectangle(r.left + r.width / 2, r.top + r.height / 2, r.width, r.height, { restitution: .25, friction: .5, frictionAir: .012, chamfer: { radius: Math.min(6, r.height / 3) } });
        M.Body.setAngularVelocity(b, (Math.random() - .5) * .02);
        M.Composite.add(moteur.world, b);
        return { k, b, w: r.width, h: r.height };
      });
      const souris = M.Mouse.create(couche);
      souris.pixelRatio = 1;
      M.Composite.add(moteur.world, M.MouseConstraint.create(moteur, { mouse: souris, constraint: { stiffness: .2, render: { visible: false } } }));
      document.body.classList.add('jx-gravite');
      dire('Attrape les morceaux à la souris. <kbd>Espace</kbd> secoue, <kbd>G</kbd> remet en place.');
      let t = performance.now();
      const boucle = now => {
        M.Engine.update(moteur, Math.min(32, now - t)); t = now;
        for (const { k, b, w, h } of items) k.style.transform = `translate(${b.position.x - w / 2}px, ${b.position.y - h / 2}px) rotate(${b.angle}rad)`;
        raf = requestAnimationFrame(boucle);
      };
      raf = requestAnimationFrame(boucle);
      secoue = e => { if (e.code === 'Space' && !enSaisie()) { e.preventDefault(); items.forEach(({ b }) => { M.Body.setVelocity(b, { x: (Math.random() - .5) * 14, y: -10 - Math.random() * 14 }); M.Body.setAngularVelocity(b, (Math.random() - .5) * .3); }); } };
      document.addEventListener('keydown', secoue);
    }
    let secoue = () => {};
    function off() {
      actif = false;
      cancelAnimationFrame(raf);
      document.removeEventListener('keydown', secoue);
      if (moteur && window.Matter) { Matter.World.clear(moteur.world, false); Matter.Engine.clear(moteur); }
      couche?.remove(); couche = null; items = [];
      document.body.classList.remove('jx-gravite');
      info.classList.remove('jx-on');
    }
    return { on, off };
  })();

  /* ---------- 2. Personnage ---------- */
  impl.perso = (() => {
    let p, hud, pad, raf, plates = [], cartes = [], trouves = new Set(), keys = {}, majT = 0;
    const S = { x: 0, y: 0, vx: 0, vy: 0, sol: false, sauts: 0, dir: 1 };
    const W = 22, H = 36;
    const SEL = '.carte, h1, h2, h3, p, .bouton, .faits li, .refs-ligne li, .etude-img, .filtres, .entete, .appel, footer, img';
    const majPlates = () => {
      const sx = scrollX, sy = scrollY;
      plates = leaves(SEL, e => { const r = e.getBoundingClientRect(); return r.width > 30 && r.height > 8; })
        .map(e => { const r = e.getBoundingClientRect(); return { x: r.left + sx, y: r.top + sy, w: r.width, e }; });
      cartes = $$('a.carte').map(c => { const r = c.getBoundingClientRect(); return { x: r.left + sx, y: r.top + sy, w: r.width, h: r.height, c }; });
    };
    const kd = e => {
      if (enSaisie()) return;
      const k = e.key.toLowerCase();
      if (['arrowleft', 'arrowright', 'arrowup', ' ', 'arrowdown', 'a', 'd', 'w', 'q', 'z'].includes(k)) e.preventDefault();
      if (!keys[k] && ['arrowup', ' ', 'w', 'z'].includes(k)) sauter();
      keys[k] = true;
    };
    const ku = e => { keys[e.key.toLowerCase()] = false; };
    const sauter = () => { if (S.sol || S.sauts < 2) { S.vy = S.sol ? -13 : -11; S.sol = false; S.sauts++; } };
    function on() {
      majPlates();
      const h = [...document.querySelectorAll('h1, h2, .carte')].find(e => { const r = e.getBoundingClientRect(); return r.top > 40 && r.top < innerHeight - 60; }); const hr = h ? h.getBoundingClientRect() : { left: 140, top: 160 }; S.x = scrollX + hr.left + 30; S.y = scrollY + hr.top - 90; S.vx = 0; S.vy = 0; S.sauts = 0;
      p = el('div', 'jx-ui jx-perso', `<svg viewBox="0 0 22 36" width="22" height="36" aria-hidden="true">
        <rect class="jx-cam" x="13" y="11" width="9" height="6" rx="1"/><circle class="jx-obj" cx="21" cy="14" r="2"/>
        <circle class="jx-tete" cx="10" cy="6" r="5"/><rect class="jx-casq" x="4.5" y="0.5" width="11" height="3.5" rx="1.5"/>
        <rect class="jx-corps" x="5" y="11" width="10" height="13" rx="3"/>
        <rect class="jx-jambe jx-g" x="6" y="23" width="3.5" height="12" rx="1.5"/><rect class="jx-jambe jx-d" x="10.5" y="23" width="3.5" height="12" rx="1.5"/></svg>`);
      document.body.appendChild(p);
      hud = el('div', 'jx-ui jx-hud'); document.body.appendChild(hud);
      if (matchMedia('(pointer: coarse)').matches) {
        pad = el('div', 'jx-ui jx-pad', '<button data-k="arrowleft">◀</button><button data-k="arrowright">▶</button><button data-k="arrowup">▲</button>');
        document.body.appendChild(pad);
        pad.addEventListener('pointerdown', e => { const k = e.target.dataset.k; if (!k) return; if (k === 'arrowup') sauter(); keys[k] = true; });
        pad.addEventListener('pointerup', e => { const k = e.target.dataset.k; if (k) keys[k] = false; });
        pad.addEventListener('pointerleave', () => { keys = {}; });
      }
      trouves.clear(); compter();
      document.addEventListener('keydown', kd); document.addEventListener('keyup', ku);
      addEventListener('resize', majPlates);
      dire('<kbd>←</kbd><kbd>→</kbd> pour marcher, <kbd>↑</kbd> ou <kbd>Espace</kbd> pour sauter (double saut). Touche les projets pour les filmer.');
      raf = requestAnimationFrame(boucle);
    }
    const compter = () => { hud.innerHTML = `<span>Projets filmés</span><strong>${trouves.size} / ${$$('a.carte').length}</strong>`; };
    function boucle(now) {
      if (now - majT > 800) { majPlates(); majT = now; }
      const g = keys['arrowleft'] || keys['a'] || keys['q'], d = keys['arrowright'] || keys['d'];
      const acc = S.sol ? 1.1 : .6;
      if (g) { S.vx -= acc; S.dir = -1; } if (d) { S.vx += acc; S.dir = 1; }
      S.vx *= S.sol ? .78 : .92; S.vx = Math.max(-7, Math.min(7, S.vx));
      S.vy = Math.min(S.vy + .7, 18);
      const piedAvant = S.y + H;
      S.x += S.vx; S.y += S.vy;
      const maxX = document.documentElement.scrollWidth - W;
      S.x = Math.max(0, Math.min(maxX, S.x));
      S.sol = false;
      if (S.vy >= 0 && !(keys['arrowdown'] || keys['s'])) {
        for (const pl of plates) {
          if (S.x + W > pl.x + 2 && S.x < pl.x + pl.w - 2 && piedAvant <= pl.y + 1 && S.y + H >= pl.y) { S.y = pl.y - H; S.vy = 0; S.sol = true; S.sauts = 0; break; }
        }
      }
      const fond = document.documentElement.scrollHeight - H;
      if (S.y >= fond) { S.y = fond; S.vy = 0; S.sol = true; S.sauts = 0; }
      for (const c of cartes) {
        if (!trouves.has(c.c) && S.x + W > c.x && S.x < c.x + c.w && S.y + H > c.y && S.y < c.y + c.h) {
          trouves.add(c.c); c.c.classList.add('jx-filme'); compter();
          const f = el('div', 'jx-ui jx-flash'); f.style.left = (S.x + W / 2) + 'px'; f.style.top = S.y + 'px'; document.body.appendChild(f); setTimeout(() => f.remove(), 700);
          if (trouves.size === cartes.length) dire('Tous les projets sont dans la boîte. Coupez !', 5000);
        }
      }
      p.style.transform = `translate(${S.x}px, ${S.y}px) scaleX(${S.dir})`;
      p.classList.toggle('jx-marche', S.sol && Math.abs(S.vx) > .6);
      p.classList.toggle('jx-air', !S.sol);
      // La caméra suit
      const vy = S.y - scrollY;
      if (vy > innerHeight * .65) scrollTo({ top: scrollY + (vy - innerHeight * .65) * .2, behavior: 'instant' });
      else if (vy < innerHeight * .3) scrollTo({ top: scrollY - (innerHeight * .3 - vy) * .2, behavior: 'instant' });
      raf = requestAnimationFrame(boucle);
    }
    function off() {
      cancelAnimationFrame(raf);
      document.removeEventListener('keydown', kd); document.removeEventListener('keyup', ku);
      removeEventListener('resize', majPlates);
      p?.remove(); hud?.remove(); pad?.remove(); keys = {};
      $$('.jx-filme').forEach(c => c.classList.remove('jx-filme'));
      info.classList.remove('jx-on');
    }
    return { on, off };
  })();

  /* ---------- 3. Lumière ---------- */
  impl.lumiere = (() => {
    let voile, raf, mx = innerWidth / 2, my = innerHeight / 3, ombres = [];
    const SEL = '.carte-img, .etude-img, .bouton, .faits li, .hero h1, .titre-section, .appel h2, .projet-titre';
    const mv = e => { mx = e.clientX; my = e.clientY; };
    const tv = e => { if (e.touches[0]) { mx = e.touches[0].clientX; my = e.touches[0].clientY; } };
    function on() {
      voile = el('div', 'jx-ui jx-voile'); document.body.appendChild(voile);
      document.body.classList.add('jx-lumiere');
      addEventListener('pointermove', mv, { passive: true }); addEventListener('touchmove', tv, { passive: true });
      dire('Ta souris est le projecteur. Descends la page : la nuit tombe.');
      const boucle = () => {
        const max = document.documentElement.scrollHeight - innerHeight;
        const nuit = max > 0 ? scrollY / max : 0;
        const a = .18 + nuit * .62;
        const rayon = 260 + (1 - nuit) * 260;
        voile.style.background = `radial-gradient(circle ${rayon}px at ${mx}px ${my}px, rgba(255,214,150,${.10 * (1 - nuit) + .04}) 0, rgba(255,214,150,0) 45%, rgba(8,12,32,${a * .55}) 70%, rgba(8,12,32,${a}) 100%)`;
        ombres.forEach(e => e.style.removeProperty('--jx-ombre'));
        ombres = $$(SEL).filter(e => visible(e.getBoundingClientRect()));
        for (const e of ombres) {
          const r = e.getBoundingClientRect();
          const dx = (r.left + r.width / 2 - mx), dy = (r.top + r.height / 2 - my);
          const d = Math.hypot(dx, dy) || 1, f = Math.min(28, 8 + d / 40);
          const ox = (dx / d * f).toFixed(1), oy = (dy / d * f).toFixed(1), flou = (f * 1.2).toFixed(0);
          const op = (.18 + nuit * .25).toFixed(2);
          e.style.setProperty('--jx-ombre', `${ox}px ${oy}px ${flou}px rgba(10,10,30,${op})`);
        }
        raf = requestAnimationFrame(boucle);
      };
      raf = requestAnimationFrame(boucle);
    }
    function off() {
      cancelAnimationFrame(raf);
      removeEventListener('pointermove', mv); removeEventListener('touchmove', tv);
      ombres.forEach(e => e.style.removeProperty('--jx-ombre')); ombres = [];
      voile?.remove(); document.body.classList.remove('jx-lumiere');
    }
    return { on, off };
  })();

  /* ---------- 4. Mode moteur ---------- */
  impl.moteur = (() => {
    let ui, giz, sel = null, survol = null, mode = 'w', raf, drag = null, fpsT = performance.now(), frames = 0, fps = 60;
    const SEL = 'section, .carte, h1, h2, h3, p, img, .bouton, .faits li, .refs-ligne li, .etude-img, .entete, footer, .badge';
    const etat = new WeakMap();
    const modifies = new Set();
    const st = e => etat.get(e) || { x: 0, y: 0, r: 0, s: 1 };
    const appliquer = (e, s) => { etat.set(e, s); modifies.add(e); e.style.transform = `translate(${s.x}px, ${s.y}px) rotate(${s.r}deg) scale(${s.s})`; e.style.transformOrigin = 'center'; };
    const cible = t => { const c = t.closest && t.closest(SEL); return c && !c.closest('.jx-ui') ? c : null; };
    const nom = e => {
      const t = e.tagName.toLowerCase();
      const cls = [...e.classList].filter(c => !c.startsWith('jx')).join('.');
      const txt = (e.getAttribute('aria-label') || e.querySelector?.('.carte-titre, h2, h3')?.textContent || e.alt || e.textContent || '').trim().slice(0, 28);
      return { type: t === 'img' ? 'StaticMesh' : t === 'section' ? 'Level' : t.startsWith('h') ? 'TextRender' : e.classList.contains('carte') ? 'Blueprint' : 'Actor', label: `${t}${cls ? '.' + cls : ''}`, txt };
    };
    function on() {
      document.body.classList.add('jx-moteur');
      ui = el('div', 'jx-ui jx-editeur');
      const sections = $$('main section, body > section').filter(s => s.offsetParent);
      ui.innerHTML = `
        <div class="jx-bandeau"><span class="jx-logo">◆</span><span>HadrienBasch.umap</span>
          <span class="jx-outils"><button data-m="w" title="Déplacer (W)">✥</button><button data-m="e" title="Tourner (E)">⟳</button><button data-m="r" title="Échelle (R)">⤡</button></span>
          <button class="jx-jouer" title="Quitter le mode moteur">▶ Jouer</button><button class="jx-reset">Réinitialiser</button></div>
        <aside class="jx-panneau"><h4>Outliner</h4><ul class="jx-outliner">${sections.map((s, i) => `<li data-i="${i}">▸ ${(s.getAttribute('aria-label') || s.querySelector('h1, h2')?.textContent || s.className || 'Section').trim().slice(0, 30)}</li>`).join('')}</ul>
          <h4>Détails</h4><div class="jx-details"><p class="jx-vide">Clique un objet du niveau.</p></div></aside>
        <div class="jx-stats"></div>`;
      document.body.appendChild(ui);
      giz = el('div', 'jx-ui jx-gizmo', `<div class="jx-ax jx-x" data-a="x"></div><div class="jx-ax jx-y" data-a="y"></div><div class="jx-centre" data-a="xy"></div><div class="jx-anneau" data-a="r"></div><div class="jx-cube" data-a="s"></div>`);
      document.body.appendChild(giz);
      ui.querySelector('.jx-outliner').addEventListener('click', e => { const li = e.target.closest('li'); if (li) { const s = sections[+li.dataset.i]; s.scrollIntoView({ behavior: 'smooth', block: 'start' }); choisir(s); } });
      ui.querySelector('.jx-outils').addEventListener('click', e => { const b = e.target.closest('[data-m]'); if (b) setMode(b.dataset.m); });
      ui.querySelector('.jx-jouer').addEventListener('click', () => basculer('moteur'));
      ui.querySelector('.jx-reset').addEventListener('click', reset);
      document.addEventListener('click', clic, true);
      document.addEventListener('pointerover', over);
      document.addEventListener('keydown', kd);
      giz.addEventListener('pointerdown', down);
      setMode('w');
      dire('Clique un objet. <kbd>W</kbd> déplacer, <kbd>E</kbd> tourner, <kbd>R</kbd> échelle, <kbd>Suppr</kbd> cacher, <kbd>Échap</kbd> désélectionner.', 6000);
      raf = requestAnimationFrame(boucle);
    }
    const setMode = m => { mode = m; giz.dataset.mode = m; $$('[data-m]', ui).forEach(b => b.classList.toggle('jx-on', b.dataset.m === m)); };
    const over = e => { const c = cible(e.target); if (survol && survol !== c) survol.classList.remove('jx-survol'); survol = c; if (c && c !== sel) c.classList.add('jx-survol'); };
    const clic = e => {
      if (e.target.closest('.jx-ui')) return;
      e.preventDefault(); e.stopPropagation();
      choisir(cible(e.target));
    };
    function choisir(c) {
      sel?.classList.remove('jx-choisi');
      sel = c;
      if (c) { c.classList.remove('jx-survol'); c.classList.add('jx-choisi'); }
      details();
    }
    function details() {
      const d = ui.querySelector('.jx-details');
      if (!sel) { d.innerHTML = '<p class="jx-vide">Clique un objet du niveau.</p>'; return; }
      const n = nom(sel), s = st(sel), r = sel.getBoundingClientRect();
      d.innerHTML = `<p class="jx-type">${n.type}</p><p class="jx-label">${n.label}</p>${n.txt ? `<p class="jx-txt">« ${n.txt} »</p>` : ''}
        <table><tr><th>Location</th><td class="jx-tx">${s.x.toFixed(0)}</td><td class="jx-ty">${s.y.toFixed(0)}</td><td>0</td></tr>
        <tr><th>Rotation</th><td>0</td><td>0</td><td class="jx-tz">${s.r.toFixed(0)}°</td></tr>
        <tr><th>Scale</th><td colspan="3">${s.s.toFixed(2)}</td></tr>
        <tr><th>Bounds</th><td colspan="3">${r.width.toFixed(0)} × ${r.height.toFixed(0)}</td></tr></table>
        <p class="jx-mob">Mobility : <b>Movable</b></p>`;
    }
    const kd = e => {
      if (enSaisie()) return;
      const k = e.key.toLowerCase();
      if (['w', 'e', 'r'].includes(k)) { e.preventDefault(); setMode(k); }
      if (k === 'escape') choisir(null);
      if ((k === 'delete' || k === 'backspace') && sel) { e.preventDefault(); sel.classList.add('jx-cache'); modifies.add(sel); choisir(null); }
    };
    function down(e) {
      if (!sel) return;
      e.preventDefault();
      const a = e.target.dataset.a; if (!a) return;
      const r = sel.getBoundingClientRect();
      drag = { a, x0: e.clientX, y0: e.clientY, s0: { ...st(sel) }, cx: r.left + r.width / 2, cy: r.top + r.height / 2 };
      giz.setPointerCapture(e.pointerId);
      giz.onpointermove = mv; giz.onpointerup = () => { drag = null; giz.onpointermove = null; };
    }
    function mv(e) {
      if (!drag || !sel) return;
      const s = { ...drag.s0 }, dx = e.clientX - drag.x0, dy = e.clientY - drag.y0;
      if (drag.a === 'x') s.x += dx;
      if (drag.a === 'y') s.y += dy;
      if (drag.a === 'xy') { s.x += dx; s.y += dy; }
      if (drag.a === 'r') { const a0 = Math.atan2(drag.y0 - drag.cy, drag.x0 - drag.cx), a1 = Math.atan2(e.clientY - drag.cy, e.clientX - drag.cx); s.r = drag.s0.r + (a1 - a0) * 180 / Math.PI; }
      if (drag.a === 's') s.s = Math.max(.1, drag.s0.s * (1 + (dx - dy) / 200));
      appliquer(sel, s); details();
    }
    function reset() { modifies.forEach(e => { e.style.transform = ''; e.style.transformOrigin = ''; e.classList.remove('jx-cache'); etat.delete(e); }); modifies.clear(); details(); }
    function boucle(now) {
      frames++;
      if (now - fpsT > 500) { fps = Math.round(frames * 1000 / (now - fpsT)); frames = 0; fpsT = now; }
      const nb = document.getElementsByTagName('*').length;
      ui.querySelector('.jx-stats').innerHTML = `<b>${fps} FPS</b> · ${(1000 / Math.max(fps, 1)).toFixed(1)} ms<br>Draw calls ${nb}<br>Triangles ${(nb * 2318).toLocaleString('fr-FR')}<br>Lumen ✓ Nanite ✓`;
      if (sel && !sel.classList.contains('jx-cache')) {
        const r = sel.getBoundingClientRect();
        giz.style.display = 'block';
        giz.style.transform = `translate(${r.left + r.width / 2}px, ${r.top + r.height / 2}px)`;
      } else giz.style.display = 'none';
      raf = requestAnimationFrame(boucle);
    }
    function off() {
      cancelAnimationFrame(raf);
      document.removeEventListener('click', clic, true);
      document.removeEventListener('pointerover', over);
      document.removeEventListener('keydown', kd);
      reset(); choisir(null);
      $$('.jx-survol').forEach(e => e.classList.remove('jx-survol'));
      ui?.remove(); giz?.remove();
      document.body.classList.remove('jx-moteur');
      info.classList.remove('jx-on');
    }
    return { on, off };
  })();
})();
