/* Bac à sable : quatre modes à tester sur le site.
   G : gravité · P : personnage. */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  const LANG = (document.documentElement.lang || 'fr').slice(0, 2);
  const TXT = {
    fr: { bac: 'Bac à sable', grav: 'Gravité', perso: 'Personnage', charge: 'Chargement de la gravité…', err: 'Impossible de charger le moteur physique.',
      aideG: 'Attrape les morceaux à la souris. <kbd>Espace</kbd> secoue, <kbd>G</kbd> remet en place.',
      aideP: '<kbd>←</kbd><kbd>→</kbd> pour marcher, <kbd>↑</kbd> ou <kbd>Espace</kbd> pour sauter (double saut). Touche les projets pour les filmer.',
      filmes: 'Projets filmés', fin: 'Tous les projets sont dans la boîte. Coupez !' },
    en: { bac: 'Sandbox', grav: 'Gravity', perso: 'Character', charge: 'Loading gravity…', err: 'Could not load the physics engine.',
      aideG: 'Grab the pieces with the mouse. <kbd>Space</kbd> shakes, <kbd>G</kbd> puts everything back.',
      aideP: '<kbd>←</kbd><kbd>→</kbd> to walk, <kbd>↑</kbd> or <kbd>Space</kbd> to jump (double jump). Touch the projects to film them.',
      filmes: 'Projects filmed', fin: "That's a wrap: every project is in the can!" },
    de: { bac: 'Sandkasten', grav: 'Schwerkraft', perso: 'Figur', charge: 'Schwerkraft wird geladen…', err: 'Die Physik-Engine konnte nicht geladen werden.',
      aideG: 'Teile mit der Maus greifen. <kbd>Leertaste</kbd> schüttelt, <kbd>G</kbd> stellt alles zurück.',
      aideP: '<kbd>←</kbd><kbd>→</kbd> gehen, <kbd>↑</kbd> oder <kbd>Leertaste</kbd> springen (Doppelsprung). Berühre die Projekte, um sie zu filmen.',
      filmes: 'Gefilmte Projekte', fin: 'Alle Projekte sind im Kasten!' },
    tr: { bac: 'Kum havuzu', grav: 'Yerçekimi', perso: 'Karakter', charge: 'Yerçekimi yükleniyor…', err: 'Fizik motoru yüklenemedi.',
      aideG: 'Parçaları fareyle tut. <kbd>Boşluk</kbd> sallar, <kbd>G</kbd> her şeyi yerine koyar.',
      aideP: 'Yürümek için <kbd>←</kbd><kbd>→</kbd>, zıplamak için <kbd>↑</kbd> ya da <kbd>Boşluk</kbd> (çift zıplama). Projelere dokunarak onları çek.',
      filmes: 'Çekilen projeler', fin: 'Tüm projeler çekildi. Kestik!' },
    pl: { bac: 'Piaskownica', grav: 'Grawitacja', perso: 'Postać', charge: 'Ładowanie grawitacji…', err: 'Nie udało się załadować silnika fizyki.',
      aideG: 'Łap kawałki myszą. <kbd>Spacja</kbd> potrząsa, <kbd>G</kbd> wszystko przywraca.',
      aideP: '<kbd>←</kbd><kbd>→</kbd> chodzenie, <kbd>↑</kbd> lub <kbd>Spacja</kbd> skok (podwójny skok). Dotknij projektów, żeby je sfilmować.',
      filmes: 'Sfilmowane projekty', fin: 'Wszystkie projekty nakręcone. Cięcie!' },
    yi: { bac: 'זאַמדקאַסטן', grav: 'גראַוויטאַציע', perso: 'פּערסאָנאַזש', charge: 'מע לאָדט די גראַוויטאַציע…', err: 'מע האָט נישט געקענט לאָדן די פֿיזיק.',
      aideG: 'כאַפּט די שטיקער מיט דער מויז. <kbd>Space</kbd> טרייסלט, <kbd>G</kbd> שטעלט אַלץ צוריק.',
      aideP: '<kbd>←</kbd><kbd>→</kbd> צו גיין, <kbd>↑</kbd> אָדער <kbd>Space</kbd> צו שפּרינגען. רירט אָן די פּראָיעקטן כּדי זיי צו פֿילמען.',
      filmes: 'געפֿילמטע פּראָיעקטן', fin: 'אַלע פּראָיעקטן זײַנען געפֿילמט!' }
  };
  const TT = TXT[LANG] || TXT.en;
  const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };
  const visible = r => r.width > 4 && r.height > 4 && r.bottom > 0 && r.top < innerHeight && r.right > 0 && r.left < innerWidth;
  const enSaisie = () => /input|textarea|select/i.test(document.activeElement?.tagName || '');
  const leaves = (sel, filtre) => {
    const tous = $$(sel).filter(e => !e.closest('.jx-ui') && filtre(e));
    return tous.filter(e => !tous.some(o => o !== e && o.contains(e)));
  };

  /* ---------- Barre ---------- */
  const MODES = [
    ['gravite', TT.grav, 'G'],
    ['perso', TT.perso, 'P']
  ];
  const barre = el('div', 'jx-ui jx-barre');
  barre.innerHTML = `<button type="button" class="jx-ouvrir" aria-expanded="false" title="${TT.bac}"><span aria-hidden="true">✦</span><span class="jx-lib">${TT.bac}</span></button>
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
      for (const a of [...actifs]) { impl[a].off(); actifs.delete(a); }
      impl[id].on(); actifs.add(id);
    }
    $$('[data-mode]', barre).forEach(b => b.setAttribute('aria-pressed', String(actifs.has(b.dataset.mode))));
  }
  document.addEventListener('keydown', e => {
    if (e.ctrlKey || e.metaKey || e.altKey || enSaisie()) return;
    const m = { g: 'gravite', p: 'perso' }[e.key.toLowerCase()];
    if (m) { e.preventDefault(); basculer(m); }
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
      dire(TT.charge, 0);
      let M; try { M = await chargerMatter(); } catch { dire(TT.err); return; }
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
      dire(TT.aideG);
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
      dire(TT.aideP);
      raf = requestAnimationFrame(boucle);
    }
    const compter = () => { hud.innerHTML = `<span>${TT.filmes}</span><strong>${trouves.size} / ${$$('a.carte').length}</strong>`; };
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
          if (trouves.size === cartes.length) dire(TT.fin, 5000);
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

})();
