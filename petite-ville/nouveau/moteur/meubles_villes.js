/* Les meubles propres à une ville : leurs mesures (voir la table F de maison.js). Modèles : atelier/meubles_villes.py, vers maisons/meubles_<ville>/. Un nom déjà connu y prend une autre forme.
   c : la couleur du départ. Une ville qui n'est pas ici se sert seulement dans maisons/meubles/. */
const mur = (l, h, o) => ({ l, p: .1, h, pose: 'mur', ...o }), dessus = (l, p, h, o) => ({ l, p, h, pose: 'dessus', ...o });
export const PROPRES = {
  istanbul: {
    lit: { l: 1.15, p: 2, h: .95, teint: 1, c: 'red' }, table: { l: .92, p: .92, h: .6, plateau: .53 }, tabouret: { l: .46, p: .46, h: .5, plateau: .474, teint: 1, c: 'green' }, tapis: { l: 2.1, p: 1.42, h: .03, pose: 'tapis', teint: 1, c: 'red' }, lampe: { dos: 1, l: .46, p: .46, h: 1.75, eclaire: 1.3 },
    sedir: { dos: 1, l: 2, p: .86, h: .92, teint: 1, c: 'red' }, bateau: dessus(.62, .24, .42), theiere: dessus(.5, .36, .36), tableau: mur(.9, .64), cle: mur(.34, .46), miroir: mur(.56, .86, { teint: 1, c: 'blue' }), vase: dessus(.26, .26, .56, { teint: 1, c: 'blue' }), marmite: dessus(.46, .38, .3)
  },
  stockholm: {
    lit: { l: 1.18, p: 2.02, h: 1.05, teint: 1, c: 'blue' }, table: { l: 1.34, p: .8, h: .76, plateau: .74 }, tapis: { l: 2.12, p: 1.24, h: .03, pose: 'tapis', teint: 1, c: 'blue' }, soffa: { dos: 1, l: 1.94, p: .74, h: 1, teint: 1, c: 'green' }, gungstol: { l: .62, p: .98, h: 1.2, teint: 1, c: 'yellow' }, lampe: { dos: 1, l: .5, p: .4, h: 1.65, eclaire: 1.3 },
    cheval: dessus(.5, .2, .44), chandelier: dessus(.64, .18, .46, { eclaire: .3 }), kaffe: dessus(.5, .48, .26), tableau: mur(.9, .64), cle: mur(.38, .56), miroir: mur(.54, .86, { teint: 1, c: 'green' }), vase: dessus(.3, .3, .66, { teint: 1, c: 'blue' }), marmite: dessus(.46, .38, .36, { teint: 1, c: 'blue' })
  },
  perouse: {
    lit: { l: 1.16, p: 2, h: 1.1, teint: 1, c: 'blue' }, table: { l: 1.3, p: .8, h: .76, plateau: .727 }, chaise: { l: .48, p: .52, h: 1.02, teint: 1, c: 'green' }, credenza: { dos: 1, l: 1.4, p: .52, h: 2.06, teint: 1, c: 'green' }, lampe: { dos: 1, l: .44, p: .44, h: 1.56, teint: 1, c: 'green', eclaire: 1.3 }, tapis: { l: 2.16, p: 1.32, h: .03, pose: 'tapis', teint: 1, c: 'blue' }, valigia: { l: .76, p: .32, h: .62, teint: 1, c: 'yellow' },
    moka: dessus(.46, .46, .32), bilancia: dessus(.52, .24, .34), tableau: mur(.88, .66), cle: mur(.24, .5), miroir: mur(.7, .72, { teint: 1, c: 'blue' }), vase: dessus(.34, .34, .62, { teint: 1, c: 'blue' }), mortaio: dessus(.42, .42, .4), marmite: dessus(.48, .38, .38, { teint: 1, c: 'green' })
  },
  paraty: {
    lit: { l: 1.2, p: 2.1, h: 1.18, teint: 1, c: 'blue' }, table: { l: 1.24, p: .82, h: .73, plateau: .7295, teint: 1, c: 'blue' }, chaise: { l: .68, p: .7, h: 1.02, teint: 1, c: 'yellow' }, coffre: { l: .94, p: .52, h: .57, plateau: .56, teint: 1, c: 'green' }, lampe: { l: .5, p: .5, h: 1.45, teint: 1, c: 'red', eclaire: 1.24 }, tapis: { l: 1.8, p: 1.8, h: .03, pose: 'tapis', teint: 1, c: 'red' },
    coador: dessus(.44, .28, .46, { teint: 1, c: 'blue' }), fruteira: dessus(.43, .43, .26), filtro: dessus(.34, .39, .58, { teint: 1, c: 'blue' }), lanterna: dessus(.22, .22, .43, { teint: 1, c: 'red', eclaire: .17 }), bateau: dessus(.56, .2, .43), tableau: mur(.92, .66), boia: mur(.66, .62, { teint: 1, c: 'red' }), miroir: mur(.72, .72, { teint: 1, c: 'blue' }), vase: dessus(.4, .4, .68, { teint: 1, c: 'blue' }), mortaio: { l: .34, p: .34, h: .82 }, marmite: dessus(.48, .38, .34)
  },
  suzhou: {
    lit: { l: 1.3, p: 2.14, h: 2.08, teint: 1, c: 'red' }, table: { l: 1.28, p: .84, h: .776, plateau: .776, teint: 1, c: 'yellow' }, chaise: { l: .62, p: .54, h: .98, teint: 1, c: 'blue' }, tabouret: { l: .4, p: .4, h: .5, teint: 1, c: 'red' }, lampe: { l: .52, p: .42, h: 1.7, teint: 1, c: 'red', eclaire: 1.24 }, tapis: { l: 2.12, p: 1.34, h: .03, pose: 'tapis', teint: 1, c: 'blue' },
    theiere: dessus(.46, .3, .2, { teint: 1, c: 'green' }), bol: dessus(.38, .3, .16, { teint: 1, c: 'blue' }), thermos: dessus(.26, .2, .46, { teint: 1, c: 'red' }), pinceau: dessus(.44, .3, .36, { teint: 1, c: 'blue' }), chapeau: mur(.66, .66, { teint: 1, c: 'red' }), tableau: mur(.54, .98), horloge: mur(.5, .78, { teint: 1, c: 'green' }), miroir: mur(.6, .75, { teint: 1, c: 'red' }), vase: dessus(.4, .36, .84, { teint: 1, c: 'blue' }), marmite: dessus(.5, .4, .28, { teint: 1, c: 'brown' }), panier: { l: .42, p: .42, h: .54, teint: 1, c: 'red' }
  },
  onomichi: {
    lit: { l: 1.18, p: 2.04, h: .42, teint: 1, c: 'blue' }, commode: { dos: 1, l: 1.22, p: .54, h: .84, plateau: .84, teint: 1, c: 'red' }, lampe: { l: .34, p: .34, h: .98, teint: 1, c: 'blue', eclaire: .6 }, table: { l: 1.2, p: 1.2, h: .39, plateau: .394, teint: 1, c: 'green' }, coussin: { l: .62, p: .62, h: .17, teint: 1, c: 'red' }, paravent: { dos: 1, l: 1.7, p: .24, h: 1.46, teint: 1, c: 'red' },
    theiere: dessus(.44, .44, .16, { teint: 1, c: 'green' }), daruma: dessus(.32, .32, .31), maneki: dessus(.3, .26, .44, { teint: 1, c: 'red' }), livres: dessus(.36, .28, .2, { teint: 1, c: 'green' }), train: dessus(.52, .16, .23), origami: dessus(.36, .32, .16, { teint: 1, c: 'pink' }), tableau: mur(.92, .6), eventail: mur(.56, .69, { teint: 1, c: 'yellow' }), miroir: mur(.54, .73, { teint: 1, c: 'red' }), vase: dessus(.38, .36, .66, { teint: 1, c: 'blue' }), marmite: dessus(.52, .42, .19, { teint: 1, c: 'brown' }), panier: { l: .44, p: .44, h: .48, teint: 1, c: 'blue' }
  },
  wroclaw: {
    lit: { l: 1.3, p: 2.14, h: 1.16, teint: 1, c: 'red' }, skrzynia: { dos: 1, l: 1.28, p: .62, h: .78, plateau: .78, teint: 1, c: 'blue' }, lampe: { l: .52, p: .52, h: 1.48, teint: 1, c: 'red', eclaire: 1.1 }, table: { l: 1.56, p: .84, h: .75, plateau: .75, teint: 1, c: 'red' }, chaise: { l: .46, p: .46, h: 1.0, teint: 1, c: 'red' }, fotel: { dos: 1, l: .84, p: .8, h: 1.1, teint: 1, c: 'green' }, walizka: { l: .76, p: .3, h: .6, teint: 1, c: 'red' },
    czajnik: dessus(.56, .34, .24), krasnal: dessus(.44, .44, .56), radio: dessus(.5, .26, .33), tramwaj: dessus(.56, .16, .33), zegar: mur(.58, .66, { teint: 1, c: 'green' }), wianek: mur(.56, .82, { teint: 1, c: 'blue' }), zdjecie: mur(.56, .78, { teint: 1, c: 'red' }), miroir: mur(.6, .75, { teint: 1, c: 'blue' }), vase: dessus(.44, .32, .8, { teint: 1, c: 'blue' }), sloiki: dessus(.56, .26, .3, { teint: 1, c: 'red' }), panier: { l: .42, p: .42, h: .46, teint: 1, c: 'red' }
  }
};
