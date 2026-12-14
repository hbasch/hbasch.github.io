# Versions traduites du portfolio

Les pages `en/`, `de/`, `tr/`, `pl/` et `yi/` sont générées à partir des pages françaises.

Après toute modification de `index.html`, `sabotage/index.html`, `chatterville/index.html` ou `contact.html` :

1. ajouter les nouvelles phrases dans `tr_index.py` / `tr_sub.py` (français → anglais), puis dans `tr_de.py`, `tr_tr.py`, `tr_pl.py`, `tr_yi.py` (anglais → langue) ;
2. lancer `python3 i18n/build.py` depuis la racine du dépôt (nécessite `beautifulsoup4`) ;
3. le script signale les phrases françaises introuvables (« MISSING ») et les phrases non traduites.

Le yiddish s'affiche de droite à gauche (`dir="rtl"`) avec les polices Noto Hebrew.
