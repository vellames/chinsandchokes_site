import type { Messages } from '..';

const count = (n: number) => n.toLocaleString('fr');
const fights = (n: number) => `${count(n)} ${n < 2 ? 'combat' : 'combats'}`;
const times = (n: number) => `${n} fois`;

/** "a", "a et b", "a, b et c". */
const list = (parts: readonly string[]) =>
  parts.length < 2 ? parts.join('') : `${parts.slice(0, -1).join(', ')} et ${parts.at(-1)}`;

/** `/judges` and the page of one official judge (`/judges/<slug>`). */
export const judges: Messages['judges'] = {
  meta: {
    title: "Les juges de l'UFC en chiffres\u00a0: qui est d'accord avec qui",
    description:
      "À quelle fréquence chaque juge officiel de l'UFC donne un round au même combattant que les autres juges, et que notre juge IA.",
  },
  title: "Les juges de l'UFC en chiffres",
  /** `<link>` goes to the page that explains our AI judge. */
  intro:
    'À quelle fréquence chaque juge officiel donne un round au même combattant que les juges assis à côté, et que notre juge IA. <link>Comment marche notre juge IA</link>',
  empty: 'Les juges apparaîtront ici après le premier import de combats avec leurs cartes.',
  field: {
    title: 'Tous les juges réunis',
    text: (rounds: number, scored: number, judges: number) =>
      `Sur ${count(rounds)} rounds de ${count(scored)} combats allés jusqu'aux cartes, notés par ${count(judges)} juges. Notre juge IA a appris sur la plupart de ces rounds\u00a0: son chiffre ici est donc un peu flatteur. Le test équitable est sur sa propre page.`,
    /** Each one ends a sentence that starts with a percentage: "86.4% of the time, ...". */
    facts: {
      peers: 'du temps, deux juges officiels donnent un round au même combattant',
      ai: "du temps, notre juge IA le donne au même combattant qu'un juge officiel",
      alone: 'du temps, un juge est en minorité face aux deux autres',
    },
  },
  table: {
    title: 'Juge par juge',
    /** `enough` is the fewest fights a judge needs to be in the table. */
    text: (enough: number) =>
      `Les juges avec ${enough} combats ou plus, les plus sollicités d'abord. Ce n'est pas un classement de qui juge le mieux\u00a0: être d'accord avec les autres, ce n'est pas avoir raison, et les juges qui héritent de plus de combats serrés seront plus souvent en désaccord. Un point ou deux d'écart, c'est du bruit.`,
    /** Column headers. */
    columns: {
      judge: 'Juge',
      peers: 'Comme les autres juges',
      ai: 'Comme notre juge IA',
      alone: 'En minorité',
    },
    /** Under a judge's name: how many fights, and the first and last year. */
    career: (scored: number, from: string, to: string) =>
      `${fights(scored)}, ${from === to ? from : `de ${from} à ${to}`}`,
    more: (judges: number, enough: number) =>
      `${count(judges)} ${judges < 2 ? 'autre juge a noté' : 'autres juges ont noté'} moins de ${enough} combats. Avec si peu, les chiffres bougent au hasard\u00a0: ils restent donc hors du tableau.`,
  },
  judge: {
    metaTitle: (name: string) => `${name}\u00a0: juge de l'UFC, en chiffres`,
    /** `peers` and `ai` are percentages already written out: "86.4%". */
    metaDescription: (name: string, scored: number, peers: string, ai: string) =>
      `${name} a noté ${scored} ${scored < 2 ? 'combat' : 'combats'} UFC. Même vainqueur du round qu'un autre juge officiel ${peers} du temps, et que notre juge IA ${ai} du temps.`,
    all: 'Tous les juges',
    /** `from` and `to` are the first and the last year on the cards we have. */
    intro: (scored: number, rounds: number, from: string, to: string) =>
      `A officié comme juge sur ${count(scored)} ${scored < 2 ? "combat UFC allé jusqu'aux cartes" : "combats UFC allés jusqu'aux cartes"}, soit ${count(rounds)} rounds au total, ${from === to ? `en ${from}` : `de ${from} à ${to}`}.`,
    /** The label of the three numbers, for screen readers. */
    numbers: (name: string) => `Les chiffres\u00a0: ${name}`,
    /** Each one ends a sentence that starts with a percentage. */
    facts: {
      peers: "du temps, le même vainqueur du round qu'un autre juge officiel",
      ai: 'du temps, le même vainqueur du round que notre juge IA',
      alone: 'du temps, en minorité face aux deux autres juges',
    },
    /** The same percentage for every judge together. */
    allJudges: (share: string) => `Tous les juges\u00a0: ${share}`,
    /** `<link>` goes to the page that explains our AI judge. */
    caveat: {
      few: 'Avec si peu de combats, ces chiffres bougent au hasard\u00a0: un seul round les déplace de plusieurs points. <link>Comment marche notre juge IA</link>',
      enough:
        "Être d'accord avec les autres, ce n'est pas avoir raison, et un juge qui hérite de plus de combats serrés sera plus souvent en désaccord. <link>Comment marche notre juge IA</link>",
    },
    split: {
      title: 'Quand les cartes se divisent',
      none: 'Aucune décision partagée ou majoritaire sur les cartes que nous avons de ce juge.',
      text: "Les décisions partagées et majoritaires, où les trois cartes n'ont pas désigné le même vainqueur.",
      /** How many split fights, and in how many this judge's card had the winner ahead, the loser ahead or a draw. */
      summary: (
        scored: number,
        had: { readonly winner: number; readonly loser: number; readonly draw: number },
      ) =>
        `${fights(scored)}. Sa carte donnait ${list(
          [
            had.winner > 0 && `le vainqueur devant ${times(had.winner)}`,
            had.loser > 0 && `le perdant devant ${times(had.loser)}`,
            had.draw > 0 && `un nul ${times(had.draw)}`,
          ].filter((part) => part !== false),
        )}.`,
      /** The label of the list, for screen readers. */
      label: 'Cartes divisées',
      recent: (shown: number) => (shown < 2 ? 'La plus récente.' : `Les ${shown} plus récentes.`),
      beat: (winner: string, loser: string) => `${winner} a battu ${loser}`,
      /** `how` is how the fight ended, a sentence without its full stop; `day` is the date written out. */
      where: (how: string, event: string, day: string) => `${how}. ${event}, ${day}`,
      /** Who this judge's card had ahead. */
      side: { winner: 'Pour le vainqueur', loser: 'Pour le perdant', draw: 'Nul' },
    },
  },
};
