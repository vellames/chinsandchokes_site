import type { Messages } from '..';

/** `/compare/path`: from one fighter to another through wins. */
export const path: Messages['path'] = {
  meta: {
    title: 'La strada della vittoria: da un fighter UFC a qualsiasi altro',
    description:
      'A ha battuto B, che ha battuto C: la catena di vittorie più corta tra due fighter UFC. Matt Serra arriva a Jon Jones in quattro.',
  },
  kicker: 'La strada della vittoria',
  title: 'Chi ha battuto chi ha battuto…',
  intro: "Scegli due nomi. Cerchiamo la catena di vittorie più corta dall'uno all'altro.",
  found: {
    title: (from, to, steps) =>
      steps === 1 ? `${from} ha battuto ${to}` : `${from} ha battuto ${to}, in ${steps} passi`,
    text: (steps, met) =>
      steps === 1
        ? 'Nessuna deviazione: questa è successa davvero.'
        : `Una catena di ${steps} vittorie, una dopo l'altra.${met ? '' : ' Su questo sito non si sono mai affrontati.'}`,
  },
  none: {
    title: (from, to) => `Nessuna strada da ${from} a ${to}`,
    text: 'Seguiamo ogni vittoria, e le vittorie di chi ha perso, e non ci si arriva mai.',
    reverse: 'Prova al contrario',
  },
  form: { from: 'Da', to: 'A', submit: 'Trova la strada' },
  beat: 'ha battuto',
  where: (event, day) => `${event}, ${day}`,
  more: {
    title: 'Altre strade strane',
    pair: (from, to) => `Da ${from} a ${to}`,
    through: (names) => `Passando per ${names}`,
    steps: (steps) => `${steps} ${steps === 1 ? 'passo' : 'passi'}`,
    surprise: 'Sorprendimi',
  },
  note: 'È sempre la strada più corta, con i risultati ufficiali degli incontri di questo sito. Non tutte le coppie ne hanno una. È un gioco: non dice nulla su chi vincerebbe.',
};
