// Tout ce qui se lit et se dit dans le train
export const PRENOMS = ['Marcel', 'Josette', 'Omar', 'Lucien', 'Fatou', 'Ginette', 'Karim', 'Yvette', 'Bruno', 'Simone', 'Rachid', 'Colette', 'Gaston', 'Zita', 'Rémi', 'Paulette', 'Ahmed', 'Odile', 'Sandro', 'Mireille'];
export const RADIO = {
  depart: ['Ici la gare de Haute-Rive. Le barrage a cédé. Vous avez un peu d\'avance. Gardez-la.', 'Ici Haute-Rive. L\'eau descend la vallée. Vous êtes en carton. Je ne vous fais pas un dessin.'],
  vache: ['Vache sur la voie. Sifflez.', 'Il y a une vache. Elle ne bougera pas toute seule.', 'Encore une vache. Le sifflet, vite.'],
  tunnel: ['Tunnel. On ne va rien y voir.', 'Vous entrez sous la montagne. Tenez vos outils.'],
  lent: ['Vous ralentissez. L\'eau, non.', 'Il manque du charbon là-dedans.'],
  rouge: ['La chaudière est dans le rouge. Ouvrez la soupape avant qu\'elle ne s\'ouvre toute seule.'],
  eau: ['L\'eau touche le dernier wagon. Sortez de là.'],
  perdu: ['Vous avez perdu le fourgon. Et tout ce qu\'il y avait dedans.', 'L\'atelier est parti. J\'espère que quelqu\'un a gardé du scotch.', 'Plus de wagon-restaurant. Vous ne pourrez plus voter.'],
  moitie: ['La moitié est faite. L\'eau aussi a fait la moitié.'], proche: ['Je vous vois arriver. Je vois aussi ce qu\'il y a derrière.'],
  seul: ['Plus de traître à bord. Foncez, il reste un kilomètre.']
};
export const VERDICT = { oui: ['Sous la salopette, une bouée canard. Bien vu.', 'Il y avait bien une bouée. Vous pouvez respirer, mais courez.'], non: ['Pas de bouée. Vous venez de jeter quelqu\'un qui savait tenir une pelle.', 'Rien sous la salopette. Du carton, c\'est tout.'], rien: ['Personne ne saute. Vous avez perdu de l\'avance pour rien.'] };
export const PHRASES = ['Faut du charbon !', 'Une fuite ici !', 'Au feu !', 'Le sifflet, vite !', 'C\'était pas moi.', 'Je te surveille, toi.'];
export const DIT = {
  acte: { arrache: ['J\'ai vu {x} arracher le scotch {ou}.', '{x} a fait fuir le tuyau {ou}. Devant moi.'], etouffe: ['{x} a étouffé le foyer. Je l\'ai vu faire.', 'Le feu allait bien avant que {x} y touche.'], vide: ['{x} a vidé la vapeur alors qu\'on en manquait.', '{x} a ouvert la soupape pour rien.'], allume: ['{x} a mis le feu {ou}. J\'étais là.', 'Le feu {ou}, c\'est {x}.'], jette: ['{x} a balancé un outil par la fenêtre.', '{x} a jeté du matériel dehors. Pas du lest, du matériel.'], decroche: ['{x} a décroché le wagon.', 'La main sur le levier, c\'était {x}.'], peau: ['{x} a posé une peau de banane {ou}.'] },
  pres: { fuite: ['{x} sortait {ou} quand ça s\'est mis à fuir.', 'La fuite {ou} ? {x} venait d\'y passer.'], feu: ['{x} était {ou} juste avant le feu.', 'Quand ça a brûlé {ou}, {x} en sortait.'], foyer: ['Quand la pression est tombée, {x} était à la locomotive.', '{x} traînait devant le foyer.'], glisse: ['{x} est passé {ou} juste avant la chute.'], decroche: ['{x} était à côté du levier.'] },
  bosse: ['{x} met du charbon depuis le départ. Laissez-le tranquille.', 'J\'ai vu {x} travailler {ou}. Pour de vrai.', 'Pas {x}. On était ensemble {ou}.'], paresse: ['{x} n\'a presque rien fait.', 'Qui a vu {x} avec une pelle ? Personne.'], rien: ['J\'ai rien vu, j\'avais le nez dans le charbon.', 'On peut voter vite ? Ça monte, derrière.', 'Je ne sais pas. Mais il n\'y a plus personne au foyer, là.', 'Décidez-vous, l\'eau se rapproche.'],
  merci: ['Merci !', 'Je l\'ai !', 'Bien lancé !'], bonk: ['Aïe !', 'Ma tête !'], glisse: ['Aïe aïe aïe !', 'Qui a laissé ça là ?'], feu: ['Au feu !', 'Ça brûle !'], fuite: ['Ça fuit ici !', 'Il faut du scotch !'], vache: ['Une vache !', 'Sifflez !'], eau: ['L\'eau arrive !', 'On sort, vite !'], charbon: ['Ça chauffe !', 'Et une pelletée.']
};
export const TITRES = { arrivee: ['Le train de Haute-Rive arrive, l\'eau non', 'Tous secs à Haute-Rive'], noye: ['Le train de carton prend l\'eau', 'Il ne reste qu\'une bouée'], boum: ['La chaudière explose avant l\'eau'], seuls: ['Plus personne au charbon'] };
export const SOUS = { arrivee: 'Le barrage est vide, les voyageurs sont entiers. Presque tous.', noye: 'Un témoin flottait encore ce matin. Il souriait.', boum: 'Le manomètre était dans le rouge. Tout le monde le savait.', seuls: 'Le traître tenait enfin la pelle. Il n\'a pas pelleté.' };
export const un = (l, r = Math.random) => l[r() * l.length | 0], remplit = (s, o) => s.replace(/\{(\w+)\}/g, (_, k) => o[k] ?? '');
