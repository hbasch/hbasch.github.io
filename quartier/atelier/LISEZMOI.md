# Fabrication de la maquette 3D

La maquette de l'accueil est modélisée en code, éclairée et calculée dans Blender (Cycles), puis affichée telle quelle dans le navigateur. Les ombres et la lumière du jour et de la nuit sont dans les images de `quartier/tex/`.

1. `modele.js` : les formes des bâtiments (`pieces.js`, un dossier plus haut : personnages et voitures, partagés avec le site).
2. `node export.mjs` : écrit `modele.json` et `modele.bin` (il faut un lien `three` vers le paquet npm three 0.170 et une copie de `pieces.js` dans ce dossier).
3. `python blender.py vue 32 place:jour` : image d'essai (module Python `bpy` 5.x). `python blender.py cuire -` : calcul complet dans `cuit/`, long. `python blender.py cuire sol_fin,films_gros` : seulement ces morceaux.
4. `python plan.py` (avec `bpy`) : carte des obstacles et des ombres pour le personnage, les passants et les voitures. À relancer si un objet bouge.
5. `python emballe.py ..` : écrit `maquette.json`, `maquette.bin.gz` et `tex/` pour le site.
6. augmenter `V` dans `quartier/build.py`, puis `python3 quartier/build.py` depuis la racine.

Mesurer la fluidité : dans la console du navigateur, `quartier.mesure()` donne le temps réel d'une image en millisecondes (moins de 16 = 60 images par seconde).

## Intérieurs (cinéma, café de Sabotage)

`interieurs.js` décrit les salles. `node export_int.mjs`, puis `INTERIEUR=1 python blender.py vue 24 cinema:jour cafe:jour` (essai) ou `INTERIEUR=1 python blender.py cuire -`, puis `python emballe.py .. int`.

## Le reste

- `../son.js` : ambiance sonore fabriquée par le navigateur, aucun fichier audio.
- `../video/extraits.mp4` : boucle muette de l'écran du cinéma (La halle Turbine, Place au chantier).
- Neige : décembre et janvier, `?neige=0` ou `?neige=1` pour forcer.
- Projets phares : champ `phare` (1, 2, 3) dans `../projets.json` ; les autres sont repliés.
