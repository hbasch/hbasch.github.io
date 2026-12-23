// Textes de l'expertise, partagés entre l'écran de jeu et les téléphones.
import { DEF, NAMES } from './defs.js?v=1798026270';
export const CO = ['#8a4a38', '#b8502f', '#446770', '#5f3f54', '#5f6d42', '#a14c30'], cap = s => s[0].toUpperCase() + s.slice(1), who = i => `<b style="color:${CO[i]}">${NAMES[i]}</b>`;
const FEM = /roue|baignoire|armoire|porte|planche|échelle|télé|fusée|aile|corne|machine|tondeuse|bonbonne|ruche|enclume/;
export const caseTxt = b => `<b>${cap(DEF[b.k].nom)}</b><span>arraché${FEM.test(DEF[b.k].nom) ? 'e' : ''} à ${+b.s} m</span>`;
export const caseDet = b => `<b>${cap(DEF[b.k].nom)}</b><span>${b.loose ? '<em>Corde desserrée</em>' : ({ haut: 'Accroché par le portique', etroit: 'Accroché au passage étroit', gaz: 'Soufflé par le gaz', feu: 'Corde brûlée', essorage: 'Corde usée par l\'essorage' })[b.why] || 'Corde saine, choc trop fort'}<br>collé par ${who(b.by)}<br>touché en dernier par ${who(b.last)}</span>`;
export const saidTxt = (said, me) => said.map(({ id, b, saw }) => `<p>${who(id)} : ${saw ? `« J'ai vu ${saw.who === me ? 'tes mains' : NAMES[saw.who]} sur les cordes : ${DEF[saw.k].nom}. »` : b ? `« ${cap(DEF[b.k].nom)} : ${b.loose ? 'corde desserrée' : 'corde saine'}, touché en dernier par ${b.last === id ? 'moi' : b.last === me ? 'toi' : NAMES[b.last]}. »` : '« Rien à dire. »'}</p>`).join('');
