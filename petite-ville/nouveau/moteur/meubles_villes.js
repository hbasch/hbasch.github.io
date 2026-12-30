/* Les meubles propres à une ville : leurs mesures (voir la table F de maison.js). Modèles : atelier/meubles_villes.py, vers maisons/meubles_<ville>/. Un nom déjà connu y prend une autre forme.
   c : la couleur du départ. Une ville qui n'est pas ici se sert seulement dans maisons/meubles/. */
const mur = (l, h, o) => ({ l, p: .1, h, pose: 'mur', ...o }), dessus = (l, p, h, o) => ({ l, p, h, pose: 'dessus', ...o });
export const PROPRES = {
  istanbul: {
    lit: { l: 1.15, p: 2, h: .95, teint: 1, c: 'red' }, table: { l: .92, p: .92, h: .6, plateau: .53 }, tabouret: { l: .46, p: .46, h: .5, plateau: .474, teint: 1, c: 'green' }, tapis: { l: 2.1, p: 1.42, h: .03, pose: 'tapis', teint: 1, c: 'red' }, lampe: { dos: 1, l: .46, p: .46, h: 1.75, eclaire: 1.3 },
    sedir: { dos: 1, l: 2, p: .86, h: .92, teint: 1, c: 'red' }, bateau: dessus(.62, .24, .42), theiere: dessus(.5, .36, .36), tableau: mur(.9, .64), cle: mur(.34, .46), miroir: mur(.56, .86, { teint: 1, c: 'blue' }), vase: dessus(.26, .26, .56, { teint: 1, c: 'blue' }), marmite: dessus(.46, .38, .3)
  }
};
