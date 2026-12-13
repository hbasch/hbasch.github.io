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

## Coop 2 (13 déc.)
- Retour au camp : après la livraison du dernier conteneur, phase `retour` : tout le monde rentre dans le camp (10 s dans le rayon pour déclencher l'aube ; sinon l'aube vient quand même au bout d'un délai et les absents sont notés « en retard »).
- Veille (`VEILLE_POSTE`, E) : une seule personne écoute. Seule elle voit la jauge `#veille` et entend le grondement du moteur ; quand le niveau passe `VEILLE_SEUIL` (0,55), elle doit prévenir les autres (la parole, V ou le fil) : ceux qui bougent ou gardent la lampe allumée sont « entendus » (`fautes`, alerte +). En solo, les camarades simulés s'arrêtent seuls (`chut`).
- Corde à deux (O tenu) : le porteur de corde, entre 4 et 26 m de l'arbre, choisit le côté de chute ; rondin en plus, bruit divisé par deux.
- Traîner un blessé (U) : demi-vitesse, pas de sprint, relâcher avec U.
- Colis en chaîne : à `ramassage`, 3 colis ; E pour prendre, E près d'un camarade pour passer, E au camp pour déposer (vivres en plus si passé de main en main).
- Lampe unique : une seule lampe, F seulement pour le porteur, E pour la passer (ou la poser/ramasser).
- Baroud d'honneur (E au poste de couverture de l'embuscade, 2 joueurs humains minimum, soldats encore debout) : le joueur couvre la retraite sans munitions comptées, ne peut plus s'éloigner de plus de 7 m, mort définitive à zéro pv (spectateur : caméra libre sur les autres).
- Sauvegarde du camp entre deux nuits (localStorage de l'hôte, clef `maquis_sauvegarde_v1`) ; bouton « Reprendre » à l'accueil.
- Tests : coop.py (solo, toutes les mécaniques), coop3.py (2 pages : lampe, colis, traîner synchronisés), régression err/coupe/rondins/reseau/deux/embus/coop2 OK. NON testé : baroud à 2 pages, reprise via l'écran d'accueil, vrai réseau, vrai GPU.

## Nuit plus sombre et optimisation (13 déc.)
- Nuit : lumière baissée (hémisphère, brume plus dense 0,0062), distance d'affichage des arbres calculée depuis la densité de brume (`CULL.loin` 300 à 760, `proche` 95 à 130) ; LOD des arbres à 44-60 m selon la brume (avant 70).
- Mesures (swiftshader, bruitées de ±20 % car l'ombre ne se redessine qu'une image sur deux) : nuit, triangles 765k/976k/943k avant, 648k/588k/777k après ; jour 846k/1068k/852k/1052k avant, ~1035k/950k/800k/972k après. Appels de dessin 130 à 310, inchangés. Simulation : 0,02 ms par pas, `simCoop` 0,001 ms. Mémoire JS 50-67 Mo.
- À faire si fps insuffisants sur vrai GPU : arbres proches à moins de triangles (332 par arbre en LOD proche), ombres plus courtes la nuit.

## Vérification historique (13 déc.)
- VRAI et sourcé : premier parachutage sur le plateau le 13 novembre 1943 à Darbounouze (terrain « Plume »), message « Nous irons visiter Marrakech » (musée de la Résistance en ligne, doc. 69 ; carte du patrimoine de la Drôme) ; balisage par trois feux rouges et un blanc en L (doc. 69) ; contenu des premiers largages : Sten, Colt, grenades, plastic (doc. 262) ; tous les messages de la BBC utilisés (Rudolph est bien arrivé, Cette barcarolle me berce, La sève monte, Cendrillon aime les citrouilles, Adolf boira un Pernod, Gilbert boit une coupe de Clairette, Il était sur le quai des brumes, Ça ne fait rien c'est la guerre) existent, mais seul Marrakech correspond à notre terrain (les autres sont des fonds de la Drôme ou d'autres terrains du Vercors, déclaré comme fiction dans le code).
- INVENTÉ (à dire aux joueurs, fait sur l'écran d'accueil) : ce camp et son équipage ; l'embuscade contre un convoi de ravitaillement en novembre 1943. Historiquement le Vercors reste passif avant 1944 (plan Montagnards), première expédition allemande le 25 novembre 1943 (un opérateur radio capturé), expédition punitive du 22 janvier 1944 (Grands Goulets, une vingtaine de morts, Échevis brûlé) après l'embuscade d'une voiture d'état-major.
- Pistes pour rester proche du vrai : remplacer le convoi par une voiture d'état-major (plus plausible), faire de l'expédition du 22 janvier la conséquence de l'embuscade (réintroduire les patrouilles à ce moment, `R.patrouilles=true`).
- Non vérifié : armes et véhicules des soldats dans le jeu (modèles génériques), tickets d'alimentation, localisation exacte du camp (inventé).

## Passe 13 dec (deplacement, mains, voix, patrouilles)
- Voix : coupee partout (`VOIX.ok=false`). Le code reste, pour plus tard.
- Ecran noir : cap de pixels (`PIX_MAX=3.4e6`, ratio adapte a la fenetre), chaque etape de la boucle en try/catch (`sur`), texte rouge en bas a gauche si une etape plante (`#erreurs`), rendu de secours sans post-traitement. Cause reelle non reproduite sans GPU : demander une capture si ca recommence.
- Deplacement : pente (montee lente, descente un peu plus vite), endurance (course ~6 s en plat, barre fine `#endu`), marche a bob lie aux pas, roulis en strafe, accroupi progressif, marche limitee a 0,75 m, reception de saut, FOV +5 en course.
- Mains : modele Blender (`modeles/mains.glb`, 784 triangles, doigts articules, manche en laine), poses (repos, poing, porte, indice, pince, carte, pousse), prises sur hache / torche / fusil, carte tenue a deux mains, geste d'atteinte sur E, inertie du regard, balancier en course. Lampe electrique (`modeles/lampe.glb`, 140 triangles) dans la main gauche du porteur de la lampe unique, lentille allumee selon `J.lampe`.
- Patrouilles : `R.patrouilles` passe a true quand un convoi est detruit (represailles des la nuit suivante), synchronise (`rp`) et sauvegarde.
- A faire : mesurer le fps sur vrai GPU, tester le reseau reel a plusieurs machines, ajuster les prises de mains a l'usage.
