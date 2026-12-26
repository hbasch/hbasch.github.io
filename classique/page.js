(()=>{const R=document.documentElement,$$=(s,d=document)=>[...d.querySelectorAll(s)];
// jour, nuit : le choix suit le visiteur sur toutes les pages du site
const th=document.querySelector('.theme'),nom=()=>th.setAttribute('aria-label',R.dataset.palette==='nuit'?th.dataset.n:th.dataset.j);nom();
th.onclick=()=>{const p=R.dataset.palette==='nuit'?'jour':'nuit';R.dataset.palette=p;try{localStorage.setItem('palette',p)}catch(e){}nom()};
const garde=(k,v)=>{try{history.replaceState({...history.state,[k]:v},'')}catch(e){}};
// tu as combien de temps ?
const T=$$('[data-t]').filter(b=>b.closest('.temps')),temps=k=>{T.forEach(b=>b.setAttribute('aria-pressed',b.dataset.t===k));$$('.mur[id]').forEach(m=>m.hidden=m.id!=='t-'+k)};
T.forEach(b=>b.onclick=()=>{const f=()=>temps(b.dataset.t);garde('t',b.dataset.t);document.startViewTransition&&!matchMedia('(prefers-reduced-motion:reduce)').matches?document.startViewTransition(f):f()});
// rubriques
const C=$$('.f button'),rub=c=>{C.forEach(b=>b.setAttribute('aria-pressed',b.dataset.c===c));$$('.gr li').forEach(x=>x.hidden=!!c&&!x.dataset.c.split(' ').includes(c))};
C.forEach(b=>b.onclick=()=>{rub(b.dataset.c);garde('c',b.dataset.c)});
const h=history.state||{};if(T.length&&h.t)temps(h.t);if(C.length&&h.c)rub(h.c);
// l'image cliquée devient la grande image de la page suivante
document.addEventListener('click',ev=>{const a=ev.target.closest('a.t,a.v');if(a){$$('.media img').forEach(i=>i.style.viewTransitionName='none');a.querySelector('img').style.viewTransitionName='media'}});
addEventListener('pageshow',ev=>{if(ev.persisted)$$('a.t img,a.v img,.media img').forEach(i=>i.style.viewTransitionName='')});
// vidéos : le lecteur ne se charge qu'au clic
const M=document.querySelector('.media'),lit=(s,t)=>{const f=document.createElement('iframe');f.src=s;f.title=t||'';f.allow='autoplay; fullscreen; picture-in-picture; encrypted-media';f.allowFullscreen=true;M.replaceChildren(f);f.focus()};
const B=document.querySelector('button.lire');if(B){const t=B.dataset.t;B.onclick=()=>{lit(B.dataset.src,t);E[0]&&choix(E[0])};const E=$$('.ep button'),choix=b=>E.forEach(x=>x.setAttribute('aria-pressed',x===b));E.forEach(b=>b.onclick=()=>{lit(b.dataset.src,t);choix(b)})}
})();
