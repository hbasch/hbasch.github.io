import { buildSync } from 'esbuild'; import fs from 'fs';
const pol = (f, p, w = 400) => `@font-face{font-family:"${f}";font-weight:${w};font-display:swap;src:url(data:font/woff2;base64,${fs.readFileSync(`node_modules/@fontsource/${p}/files/${p}-latin-${w}-normal.woff2`).toString('base64')}) format("woff2")}`;
const P = {
  son: [['Bungee', 'bungee'], ['Atkinson Hyperlegible', 'atkinson-hyperlegible'], ['Atkinson Hyperlegible', 'atkinson-hyperlegible', 700]],
  guitare: [['Righteous', 'righteous'], ['Yellowtail', 'yellowtail'], ['Black Ops One', 'black-ops-one'], ['Permanent Marker', 'permanent-marker'], ['Archivo Narrow', 'archivo-narrow'], ['Archivo Narrow', 'archivo-narrow', 700]],
};
for (const n of process.argv.slice(2)) {
  const js = buildSync({ entryPoints: [`${n}/main.js`], bundle: true, minify: true, format: 'esm', write: false, target: 'es2022' }).outputFiles[0].text.replace(/<\/script/g, '<\\/script');
  const D = { son: 'tes-ou', guitare: 'mediator' }[n]; fs.mkdirSync(`dist/${D}`, { recursive: true });
  if (n === 'son') { fs.writeFileSync('dist/tes-ou/jeu.js', js); fs.copyFileSync('son/modeles/modeles.bin.gz', 'dist/tes-ou/modeles.bin.gz'); for (const f of ['commun', 'foire', 'abysse'].flatMap((l) => [`papier_${l}.webp`, `papier_${l}.json`])) fs.copyFileSync('son/modeles/' + f, 'dist/tes-ou/' + f); if (fs.existsSync('son/sons')) fs.cpSync('son/sons', 'dist/tes-ou/sons', { recursive: true }); }
  const h = fs.readFileSync(`${n}/page.html`, 'utf8').replace('/*POLICES*/', () => P[n].map((a) => pol(...a)).join('\n')).replace('/*CODE*/', () => js).replace('src="jeu.js"', () => `src="jeu.js?v=${Date.now().toString(36)}"`);
  const d = { son: 'tes-ou', guitare: 'mediator' }[n]; fs.mkdirSync(`dist/${d}`, { recursive: true }); fs.writeFileSync(`dist/${d}/index.html`, h); console.log(d, (h.length / 1024).toFixed(0) + ' Ko');
}
