# Fabrication de la maquette 3D

La maquette de l'accueil est modélisée en code, éclairée et calculée dans Blender (Cycles), puis affichée telle quelle dans le navigateur. Les ombres et la lumière du jour et de la nuit sont dans les images de `quartier/tex/`.

1. `modele.js` : les formes des bâtiments (`pieces.js`, un dossier plus haut : personnages et voitures, partagés avec le site).
2. `node export.mjs` : écrit `modele.json` et `modele.bin` (il faut un lien `three` vers le paquet npm three 0.170 et une copie de `pieces.js` dans ce dossier).
3. `python blender.py vue 32 place:jour` : image d'essai (module Python `bpy` 5.x). `python blender.py cuire -` : calcul complet dans `cuit/`, long. `python blender.py cuire sol_fin,films_gros` : seulement ces morceaux.
4. `python plan.py` (avec `bpy`) : carte des obstacles et des ombres pour le personnage, les passants et les voitures. À relancer si un objet bouge.
5. `gcc -O3 -shared -fPIC -o fusion.so fusion.c` (une fois), puis `python emballe.py ..` (paquets numpy, scipy, pillow, zopfli) : écrit `maquette.json`, `maquette.bin.gz` (bâtiments), `details.bin.gz` (tout le reste), `tex/` et `tex/p/` (miniatures). Ajouter `vite` pour un essai rapide, moins bien compressé.
6. augmenter `V` dans `quartier/build.py`, puis `python3 quartier/build.py` depuis la racine.

Mesurer la fluidité : dans la console du navigateur, `quartier.mesure()` donne le temps réel d'une image en millisecondes (moins de 16 = 60 images par seconde).

## Ordre de chargement (ne pas le casser)

La première image ne demande que 0,55 Mo : page, police, code, `maquette.bin.gz`, `tex/p/` (préchargés en parallèle dans `gabarit.html`). Ensuite, dans l'ordre : textures nettes et détails (ils poussent du sol), affiches (`img/v/`), vidéo, puis l'autre moitié de la journée (sur téléphone, seulement si on la demande).

Pour garder ce poids :
- une feuille d'arbre = un centre, un axe, un angle, une couleur (`feuilles()` dans `emballe.py` et dans `scene.js`) ;
- les coins d'une même surface lisse sont fondus (`fusion.c`) ;
- `python3 quartier/vignettes.py` après chaque changement d'image dans `projets.json` ; YouTube, ArtStation et Vimeo donnent leurs petites versions (`images()` dans `build.py`).

## Gestes (règle : on peut toujours revenir en arrière)

Dézoomer jusqu'au bout, Échap ou le bouton noir font un pas en arrière : salle, rue, quartier ; promenade, vue d'ensemble ; zoom, vue entière. Rubrique ouverte, la molette fait défiler le texte. Tout passe par `zoome`, `bouge`, `insiste`, `recule` et `clic` dans `scene.js`, et marche aussi quand le geste part d'une étiquette. Si le navigateur a grossi la page lui-même (classe `loupe`), on lui laisse les gestes pour pouvoir la remettre à sa taille.

## Intérieurs (cinéma, café de Sabotage)

`interieurs.js` décrit les salles. `node export_int.mjs`, puis `INTERIEUR=1 python blender.py vue 24 cinema:jour cafe:jour` (essai) ou `INTERIEUR=1 python blender.py cuire -`, puis `python emballe.py .. int`.

## Voitures

`voiture()` dans `../pieces.js` : trois carrosseries (berline, break à boiseries, fourgonnette), entre 5 200 et 5 800 triangles chacune. Celles qui roulent utilisent un seul objet animé par os : les roues tournent, la caisse plonge au freinage, un petit reflet passe sur la tôle. Les phares éclairent la route la nuit (`feuxA` dans `scene.js`). Les voitures garées sont cuites avec le sol (`sol_fin`).

## Page « Directeur artistique IA »

`python3 i18n/direction.py` écrit `/direction-artistique-ia/` et `/en/ai-art-direction/` (après `i18n/build.py`). Les textes sont en haut du fichier, les images dans `/img/da/`. `troupe.py` rend les personnages de Chatterville alignés (`python troupe.py troupe 2000`) ou un seul (`python troupe.py un jones 1120`) : corriger le chemin `M` vers les modèles.

## Le reste

- `../son.js` : ambiance sonore fabriquée par le navigateur, aucun fichier audio.
- `../video/extraits.mp4` : boucle muette de l'écran du cinéma (La halle Turbine, Place au chantier) ; `extraits-tel.mp4` : la même, plus légère, pour les téléphones.
- Polices : dans `/polices/`, rien n'est demandé à Google.
- `sitemap.xml` est écrit par `build.py` (liste `PAGES`, pages publiques seulement). `404.html` et `robots.txt` sont à la racine.
- Neige : décembre et janvier, `?neige=0` ou `?neige=1` pour forcer.
- Projets phares : champ `phare` (1, 2, 3) dans `../projets.json` ; les autres sont repliés.
