# Versions traduites du portfolio

**L'accueil** (les 6 langues) est fabriqué par `quartier/build.py`, plus par ce dossier. Pour ajouter ou modifier un projet :

1. modifier `quartier/projets.json` (`lieu` : sabotage, films, jeux, archives, rien, unreal ou outils ; `textes` par langue, l'anglais sert si une langue manque) ;
2. lancer `python3 quartier/build.py` depuis la racine. Ne pas modifier `index.html` à la main, il serait écrasé.

Les noms des bâtiments et des boutons sont dans `quartier/langues.py`, l'affichage 3D et le personnage dans `quartier/scene.js` (augmenter `V` dans `build.py` après un changement). La maquette elle-même est calculée dans Blender : voir `quartier/atelier/LISEZMOI.md`.

**Les pages anglaises** `en/sabotage`, `en/chatterville` et `en/contact.html` viennent des pages françaises : traduire dans `tr_sub.py`, puis lancer `python3 i18n/build.py` (nécessite `beautifulsoup4`). « MISSING » signale une phrase introuvable.

`ancien/` garde l'accueil d'avant le 23 décembre 2026. Les `tr_*.py` d'accueil ne servent plus qu'à titre d'archive.
