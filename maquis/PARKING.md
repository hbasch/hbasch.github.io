# PARKING

Une ligne par idée écartée du lot en cours, avec sa date et qui l'a proposée.

- (fait le 2026-12-12 : grume à deux, relever un camarade à terre en maintenant E 3 s)
- 2026-12-12 · porter un blessé (le traîner), charrette, poteau de ligne à deux · PRD
- 2026-12-12 · lampe unique qu'on se passe (change les règles du multi : une seule lumière pour tout le groupe) · PRD
- (fait le 2026-12-12 : sifflet, touche V, 150 m, camarades qui rappliquent, bruit pour les soldats à 22 m)
- 2026-12-12 · retour au camp en dix secondes (les autres sortent des abris, on décharge, le feu monte) · PRD
- 2026-12-12 · baroud d'honneur : rester à la mitrailleuse, mort définitive, passage en spectateur · PRD
- 2026-12-12 · sauvegarde de l'état du camp entre deux nuits (lot 2) · PRD
- 2026-12-12 · temps de combustion de la torche, torches pour les camarades simulés · Claude
- 2026-12-12 · LOD du terrain et des modèles du camp si le banc de mesure montre qu'il en faut · Claude
- (fait le 2026-12-12 : cailloux, touche T, attirent les soldats à une dizaine de mètres)
- (fait le 2026-12-12 : porter un conteneur à deux, camarade ou autre joueur, touche E)
- (fait le 2026-12-12 : plusieurs rondins portés (4 max), arbre abattu qui reste (souche, entaille, tronc couché sur la neige), difficulté adoucie, voix + sous-titres (F7), graphismes + (F6))
- 2026-12-12 · REMETTRE LES PATROUILLES : `R.patrouilles=true` dans jeu.js (elles sont coupées à la demande de Hadrien, « elles viendront plus tard ») · Hadrien
- 2026-12-12 · DLSS 5 / rendu neuronal dans le navigateur : écarté pour l'instant (three-dlss-nr : WebGPURenderer + three r180+, ~660 ms par image en 720p sur une 3060 Ti, poids NVIDIA non fournis) · Hadrien
- 2026-12-12 · voix de meilleure qualité : générer les lignes fixes avec ElevenLabs (fichiers audio) à la place de la synthèse du navigateur · Claude

## Début de l'expérience (12 déc.)
- Accueil : scène du camp visible derrière (caméra qui tourne), plus de noir, plus de coupure sur petit écran.
- Plan d'ouverture 17 s (voix + texte, Espace pour passer) qui finit exactement sur la vue du joueur, HUD masqué pendant ce temps.
- Consignes de départ une par une (marcher, rejoindre la radio, E), mémorisées (`maquis_coach`), disparaissent seules.
- Nom de camp aléatoire mémorisé, ou `?camp=`. Touches de marche selon le clavier (AZERTY/QWERTY). Bruits de pas dans la neige. Debug caché (`?debug`).
- Briefing sans patrouilles tant que `R.patrouilles=false`.
- NON mesuré : rendu sur vrai GPU, intro sur vrai navigateur (voix réelle).

## Embuscade du convoi (12 déc.)
- Étape coopérative à 3 : poser le piège (levier tenu, fil tendu, charge posée, 5 s à trois), puis à 15 h le convoi (3 camions) arrive : un tient le contact, un autre appuie sur le plongeur. Les soldats n'apparaissent qu'après l'explosion, puis butin (+2 vivres) et fin.
- `R.patrouilles=false` : AUCUNE patrouille pendant la journée, seulement une présence lointaine (moteur, voix, chien). REMETTRE `R.patrouilles=true` plus tard, idéalement comme représailles après une embuscade réussie.
- Camions, levier, bobine, boîte et borne sont des PLACEHOLDERS en boîtes : à remplacer par des modèles Blender (demander à Hadrien d'ouvrir Blender et de cliquer « Connect to MCP server »).
- Non mesuré : fps sur vrai GPU, équilibrage (vitesse du convoi 5,2 m/s, zone 9 m, nombre de soldats), réseau multi-machines réel.
- Lumière d'appoint (`uFill`) sur les feuillages/troncs : modeste, à juger sur écran réel.

## Cabane dans les bois (12 déc.)
- +520 arbres abattables ajoutés autour du camp (15 à 83 m), déterministes (graine 4411), ajoutés en fin de `ARBRES_DATA` pour ne pas décaler les numéros existants (sync `ABATTUS`). Ils évitent le sentier vers le pré, les chemins, les pentes raides.
- Densité de la zone camp : ~0,4 → ~3 arbres / 100 m². Caméra d'intro et d'écran titre rapprochées pour rester dans la clairière.

## Coop PRD (12 déc.)
- Grume : tout arbre de 20 m ou plus laisse une grume en plus des rondins. Trop lourde seule (vitesse x0,12), il faut un second porteur (E) : vitesse x0,8. Au tas : +4 rondins. Un camarade simulé vient aider un humain qui la porte seul. Synchro : `r:[id,x,z,p,dir,g,p2]`.
- Relever : un camarade à terre (pv 0) est relevé à 40 pv si un autre humain reste à moins de 2,4 m en maintenant E 3 s (progression partagée, `rl` dans l'état). Les camarades simulés ne relèvent pas (en solo, tout le monde à terre = fin de nuit).
- Pas encore fait (PRD) : lampe unique qu'on se passe, retour au camp en dix secondes, baroud d'honneur (mitrailleuse, mort définitive, spectateur), sauvegarde du camp entre deux nuits.
