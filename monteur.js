/* Le monteur : glisser les vignettes du site dans une timeline, puis projeter le film. */
(() => {
  const MAX = 12;
  const PLAN = 2600; // durée d'un plan en ms
  let ouvert = false;
  let plans = [];
  let dragSrc = null;

  const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };

  // Bouton d'ouverture
  const bouton = el('button', 'mt-bouton', '<span class="mt-clap" aria-hidden="true"></span><span>Monter un film</span>');
  bouton.type = 'button';
  bouton.setAttribute('aria-expanded', 'false');
  document.body.appendChild(bouton);

  // Banc de montage
  const banc = el('section', 'mt-banc');
  banc.setAttribute('aria-label', 'Banc de montage');
  banc.innerHTML = `
    <div class="mt-tete">
      <p class="mt-aide">Glisse les images du site ici, ou clique dessus. Réordonne en glissant.</p>
      <div class="mt-actions">
        <button type="button" class="mt-hasard">Au hasard</button>
        <button type="button" class="mt-vider">Vider</button>
        <button type="button" class="mt-lire" disabled>▶ Projeter</button>
        <button type="button" class="mt-fermer" aria-label="Fermer le banc de montage">×</button>
      </div>
    </div>
    <ol class="mt-piste" aria-live="polite"></ol>`;
  document.body.appendChild(banc);
  const piste = banc.querySelector('.mt-piste');
  const lire = banc.querySelector('.mt-lire');

  const cartes = () => [...document.querySelectorAll('a.carte')].filter(c => c.querySelector('.carte-img img'));
  const infos = c => ({
    src: c.querySelector('.carte-img img').currentSrc || c.querySelector('.carte-img img').src,
    titre: (c.querySelector('.carte-titre') || {}).textContent || '',
    meta: ((c.querySelector('.carte-meta span') || {}).textContent || '').trim()
  });

  function rendre() {
    piste.innerHTML = '';
    if (!plans.length) piste.appendChild(el('li', 'mt-vide', 'Timeline vide'));
    plans.forEach((p, i) => {
      const li = el('li', 'mt-plan');
      li.draggable = true;
      li.dataset.i = i;
      li.innerHTML = `<img src="${p.src}" alt=""><span class="mt-num">${String(i + 1).padStart(2, '0')}</span><button type="button" class="mt-suppr" aria-label="Retirer ${p.titre}">×</button>`;
      li.title = p.titre;
      piste.appendChild(li);
    });
    lire.disabled = plans.length === 0;
    bouton.querySelector('span:last-child').textContent = plans.length ? `Monter un film (${plans.length})` : 'Monter un film';
  }

  function ajouter(c) {
    if (plans.length >= MAX) { banc.classList.add('mt-plein'); setTimeout(() => banc.classList.remove('mt-plein'), 600); return; }
    plans.push(infos(c));
    rendre();
    c.classList.add('mt-ajoute');
    setTimeout(() => c.classList.remove('mt-ajoute'), 500);
    piste.scrollLeft = piste.scrollWidth;
  }

  function basculer(etat) {
    ouvert = etat ?? !ouvert;
    document.body.classList.toggle('mt-ouvert', ouvert);
    bouton.setAttribute('aria-expanded', String(ouvert));
    if (ouvert) rendre();
  }

  bouton.addEventListener('click', () => basculer());
  banc.querySelector('.mt-fermer').addEventListener('click', () => basculer(false));
  banc.querySelector('.mt-vider').addEventListener('click', () => { plans = []; rendre(); });
  banc.querySelector('.mt-hasard').addEventListener('click', () => {
    const toutes = cartes().sort(() => Math.random() - .5).slice(0, 7);
    plans = toutes.map(infos); rendre();
  });
  lire.addEventListener('click', projeter);

  // Clic sur une carte quand le banc est ouvert : ajout au lieu de navigation
  document.addEventListener('click', e => {
    if (!ouvert) return;
    const c = e.target.closest('a.carte');
    if (!c || !c.querySelector('.carte-img img')) return;
    e.preventDefault();
    ajouter(c);
  }, true);

  // Glisser depuis le site
  document.addEventListener('dragstart', e => {
    const c = e.target.closest && e.target.closest('a.carte');
    if (c && !e.target.closest('.mt-banc')) {
      dragSrc = { carte: c };
      if (!ouvert) basculer(true);
      e.dataTransfer.effectAllowed = 'copy';
      e.dataTransfer.setData('text/plain', 'carte');
    }
    const li = e.target.closest && e.target.closest('.mt-plan');
    if (li) { dragSrc = { plan: +li.dataset.i }; e.dataTransfer.effectAllowed = 'move'; e.dataTransfer.setData('text/plain', 'plan'); li.classList.add('mt-saisi'); }
  });
  document.addEventListener('dragend', () => { dragSrc = null; banc.classList.remove('mt-survol'); piste.querySelectorAll('.mt-saisi').forEach(x => x.classList.remove('mt-saisi')); });
  banc.addEventListener('dragover', e => { if (dragSrc) { e.preventDefault(); banc.classList.add('mt-survol'); } });
  banc.addEventListener('dragleave', e => { if (!banc.contains(e.relatedTarget)) banc.classList.remove('mt-survol'); });
  banc.addEventListener('drop', e => {
    e.preventDefault();
    banc.classList.remove('mt-survol');
    if (!dragSrc) return;
    const cible = e.target.closest('.mt-plan');
    const pos = cible ? +cible.dataset.i : plans.length;
    if (dragSrc.carte) {
      if (plans.length >= MAX) return;
      plans.splice(pos, 0, infos(dragSrc.carte));
    } else if (dragSrc.plan != null) {
      const [p] = plans.splice(dragSrc.plan, 1);
      plans.splice(Math.min(pos, plans.length), 0, p);
    }
    dragSrc = null; rendre();
  });
  piste.addEventListener('click', e => {
    const b = e.target.closest('.mt-suppr');
    if (b) { plans.splice(+b.closest('.mt-plan').dataset.i, 1); rendre(); }
  });

  // Projection
  function projeter() {
    if (!plans.length) return;
    const salle = el('div', 'mt-salle');
    salle.setAttribute('role', 'dialog');
    salle.setAttribute('aria-label', 'Projection du film monté');
    salle.innerHTML = `
      <div class="mt-ecran">
        <div class="mt-calque"></div><div class="mt-calque"></div>
        <div class="mt-sous"><span class="mt-st-meta"></span><span class="mt-st-titre"></span></div>
        <div class="mt-grain"></div>
        <div class="mt-carton"></div>
      </div>
      <div class="mt-tc">00:00:00:00</div>
      <button type="button" class="mt-quitter" aria-label="Arrêter la projection">×</button>`;
    document.body.appendChild(salle);
    document.body.classList.add('mt-projection');
    const calques = salle.querySelectorAll('.mt-calque');
    const carton = salle.querySelector('.mt-carton');
    const stT = salle.querySelector('.mt-st-titre'), stM = salle.querySelector('.mt-st-meta');
    const tc = salle.querySelector('.mt-tc');
    let fini = false, t0 = performance.now(), timers = [];
    const later = (f, ms) => timers.push(setTimeout(f, ms));
    const stop = () => {
      if (fini) return; fini = true;
      timers.forEach(clearTimeout); cancelAnimationFrame(raf);
      salle.classList.add('mt-sortie');
      setTimeout(() => { salle.remove(); document.body.classList.remove('mt-projection'); }, 400);
      document.removeEventListener('keydown', touche);
    };
    const touche = e => { if (e.key === 'Escape') stop(); };
    document.addEventListener('keydown', touche);
    salle.querySelector('.mt-quitter').addEventListener('click', stop);

    let raf;
    const horloge = () => {
      const ms = performance.now() - t0, f = Math.floor(ms / 40) % 25, s = Math.floor(ms / 1000);
      tc.textContent = `00:${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}:${String(f).padStart(2, '0')}`;
      raf = requestAnimationFrame(horloge);
    };
    horloge();

    const cartonTexte = (html, ms) => { carton.innerHTML = html; carton.classList.add('mt-visible'); later(() => carton.classList.remove('mt-visible'), ms - 500); };

    cartonTexte('<span class="mt-petit">Un montage de</span><span>vous</span>', 2000);
    plans.forEach((p, i) => later(() => {
      const c = calques[i % 2], autre = calques[(i + 1) % 2];
      const dx = (Math.random() * 6 - 3).toFixed(1), dy = (Math.random() * 4 - 2).toFixed(1);
      c.style.backgroundImage = `url("${p.src}")`;
      c.style.setProperty('--dx', dx + '%'); c.style.setProperty('--dy', dy + '%');
      c.classList.remove('mt-actif'); void c.offsetWidth; c.classList.add('mt-actif');
      autre.classList.remove('mt-actif');
      stT.textContent = p.titre; stM.textContent = p.meta;
      salle.classList.remove('mt-sous-on'); void salle.offsetWidth; salle.classList.add('mt-sous-on');
    }, 2000 + i * PLAN));
    const fin = 2000 + plans.length * PLAN;
    later(() => { calques.forEach(c => c.classList.remove('mt-actif')); salle.classList.remove('mt-sous-on'); }, fin);
    later(() => cartonTexte('<span class="mt-petit">D\'après les images de</span><span>Hadrien Basch</span>', 3200), fin + 300);
    later(() => cartonTexte('<span>Fin</span>', 1800), fin + 3600);
    later(stop, fin + 5500);
  }

  // Raccourci clavier : M ouvre le banc
  document.addEventListener('keydown', e => {
    if (e.key.toLowerCase() === 'm' && !e.ctrlKey && !e.metaKey && !e.altKey && !/input|textarea|select/i.test(document.activeElement.tagName) && !document.body.classList.contains('mt-projection')) basculer();
    if (e.key === 'Escape' && ouvert && !document.body.classList.contains('mt-projection')) basculer(false);
  });
})();
