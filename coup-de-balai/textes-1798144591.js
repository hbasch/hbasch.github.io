// Tout ce que disent la directrice, les bots et le journal
export const PRENOMS = ['Lucien', 'Odette', 'Marcel', 'Fatou', 'Gaston', 'Zita', 'Ahmed', 'Colette', 'Rémi', 'Simone', 'Yvette', 'Omar', 'Josette', 'Kader', 'Ginette'];
export const JOURS = [
  { n: 'Lundi', c: 'Une soirée normale', d: 'Bonsoir. Le musée ouvre demain à neuf heures. Je veux briller, pas glisser.' },
  { n: 'Mardi', c: 'Le ministre visite {salle} : là-bas, tout compte double', d: 'Le ministre vient demain. Il ne verra que {salle}. Vous savez ce qu\'il vous reste à faire.' },
  { n: 'Mercredi', c: 'Lendemain de sortie scolaire : beaucoup de taches', d: 'Trois classes de maternelle aujourd\'hui. Je ne vous fais pas de dessin, ils s\'en sont chargés.' },
  { n: 'Jeudi', c: 'Orage : le courant peut sauter tout seul', d: 'On annonce de l\'orage. Si le courant saute, ce n\'est pas forcément l\'un de vous. Pas forcément.' },
  { n: 'Vendredi', c: 'Dernier soir : il faut 80 %', d: 'Dernier soir. Demain, soit le musée est propre, soit je vends tout et j\'ouvre un parking.' }
];
export const BILAN = {
  haut: ['{pc} %. C\'est presque suspect.', '{pc} %. On pourrait manger par terre. Ne le faites pas.', '{pc} %. J\'ai failli sourire.'],
  bas: ['{pc} %. Tout juste. Comme mon enthousiasme.', '{pc} %. Suffisant. C\'est le mot exact.'],
  rate: ['{pc} %. Vous appelez ça propre ?', '{pc} %. J\'ai vu des squats mieux tenus.', '{pc} %. Avertissement. Je n\'en donne que deux.'],
  incident: ['{inc}. Quelqu\'un se moque de moi. Trouvez-le.', '{inc}. Ce ne sont pas les tableaux qui font ça.', '{inc}. L\'un de vous ne vient pas ici pour nettoyer.'], calme: ['Aucun incident. Je n\'aime pas ça du tout.', 'Rien à signaler. C\'est ce qu\'on dit toujours avant.']
};
export const VERDICT = { oui: ['Je le savais. Je le savais depuis le début.', 'Rendez votre badge. Et la couronne.'], non: ['Ah. Eh bien. Il y aura une plante en moins à arroser.', 'Innocent. Tant pis, le badge est déjà déchiré.'], rien: ['Personne ? Très bien. On se revoit demain. Tous.', 'Pas de coupable. Quel courage.'] };
export const PHRASES = ['Par ici !', 'J\'ai vu quelque chose.', 'C\'est pas moi !', 'Au feu !', 'Bien joué.', 'Je te surveille.'];
export const CHOSES = { feu: 'le feu', noir: 'la coupure de courant', peau: 'la peau de banane', salit: 'une tache toute neuve', gratte: 'un mur gratté', penche: 'un tableau penché', vol: 'une œuvre enlevée', benne: 'un outil à la benne' };
export const DIT = {
  acte: { feu: ['J\'ai vu {x} mettre le feu {ou}. De mes yeux.', '{x} avait une allumette {ou}. Je l\'ai vu.'], noir: ['{x} a coupé le courant. J\'étais là.'], peau: ['{x} a posé une peau de banane {ou}. Je l\'ai vu faire.', 'La banane {ou}, c\'est {x}.'], salit: ['{x} salissait le sol {ou} au lieu de le laver.', 'Le balai de {x} met plus de crasse qu\'il n\'en enlève.'], gratte: ['{x} grattait un mur propre {ou}.'], penche: ['{x} mettait un tableau de travers {ou}.'], vol: ['{x} a pris une œuvre sur son socle {ou}.'], benne: ['{x} a jeté un outil à la benne.'] },
  gants: ['{x} avait les gants noirs de suie {ou}.', 'Les gants de {x} étaient tout noirs. Pour avoir éteint le feu, ou pour l\'avoir mis.'],
  pres: { feu: ['{x} était {ou} juste avant le feu.', 'Quand ça a brûlé {ou}, {x} en sortait.', '{x} était {ou}. Dix secondes après, ça brûlait.', 'Demandez à {x} ce qu\'il y avait {ou} de si chaud.'], noir: ['{x} traînait {ou} quand le courant a sauté.', 'Avant la coupure, j\'ai vu {x} {ou}. Pas loin du disjoncteur.', 'Juste après la coupure, {x} était {ou}. Je dis ça, je dis rien.'], glisse: ['J\'ai croisé {x} {ou}, là où ça a glissé.', 'Quelqu\'un est tombé {ou}. {x} venait d\'y passer.', '{x} rôdait {ou} avant la chute.', 'La peau {ou} n\'est pas arrivée toute seule. {x} y était.'] },
  bosse: ['{x} a travaillé avec moi {ou}. Je me porte garant.', 'Laissez {x} tranquille, ça bosse dur.', 'J\'ai vu {x} frotter {ou}. Pour de vrai.', 'Pas {x}. On était ensemble {ou}.'],
  paresse: ['{x} n\'a presque rien fait ce soir.', 'Regardez la feuille de service. {x}, {n} tâche{s}.', '{n} tâche{s} pour {x} en une soirée entière.', 'J\'ai croisé {x} trois fois, jamais avec un balai.'],
  rien: ['Moi, je n\'ai rien vu. Je nettoyais.', 'J\'ai rien vu, j\'avais la tête dans le seau.', 'Aucune idée. Mais je dors mal.', 'Je préfère ne pas accuser sans preuve.', 'J\'ai passé la soirée à parler à un sarcophage.', 'Rien vu. Mais ça sent le brûlé dans cette équipe.', 'Je ne sais pas. Le dino, peut-être.'],
  glisse: ['Ouille !', 'Mon dos !', 'Oh non non non...'], noir: ['Qui a éteint ?', 'On n\'y voit rien !'], feu: ['Au feu !', 'Ça brûle !'], merci: ['Merci !', 'Beau lancer.'], bonk: ['Aïe !', 'Hé !']
};
export const TITRES = { employes: ['Le saboteur du musée enfin démasqué', 'Beaux-Restes : le ménage est fait'], saboteurs: ['Le musée tombe aux mains du saboteur', 'Beaux-Restes : ils ont viré tout le monde sauf lui'], ferme: ['Le Musée des Beaux-Restes ferme ses portes', 'Trop sale, le musée baisse le rideau'], semaine: ['Une semaine de chaos, aucun coupable', 'Le saboteur court toujours'] };
export const SOUSTITRES = { employes: 'La directrice « n\'a jamais douté ». Elle a douté.', saboteurs: 'Les innocents pointent désormais au chômage, et au zinc du toit.', ferme: 'Un parking de trois étages est à l\'étude.', semaine: 'Il aurait déjà postulé au Louvre.' };
export const un = (l, r = Math.random) => l[r() * l.length | 0];
export const remplit = (s, o) => s.replace(/\{(\w+)\}/g, (_, k) => o[k] ?? '');
