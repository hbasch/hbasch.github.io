// Textes partagés entre l'écran de jeu et les téléphones.
import { DEF, NAMES } from './defs.js?v=1798032279';
export const CO = ['#8a4a38', '#b8502f', '#446770', '#5f3f54', '#5f6d42', '#a14c30'], cap = s => s[0].toUpperCase() + s.slice(1), who = i => `<b style="color:${CO[i]}">${NAMES[i]}</b>`;
const CAUSE = { noeud: '<em>nœud défait</em>', choc: 'un choc de trop', portique: 'accroché au passage', gaz: 'soufflé par le gaz' };
// ce qui a lâché, et pourquoi
export const causes = B => B.map(b => `<p><b>${cap(DEF[b.k]?.nom || '?')}</b>, à ${+b.s} m : ${CAUSE[b.why] || CAUSE.choc}</p>`).join('');
export const cmdTxt = c => c.t == 'dist' ? `Atteindre ${+c.v} m` : c.t == 'livre' ? `Livrer : ${DEF[c.k]?.nom}` : `Perdre au plus ${+c.v} pièces`;
