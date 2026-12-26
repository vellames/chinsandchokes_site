import { plural } from '@/core/format';
import type { Messages } from '..';

const count = (n: number) => n.toLocaleString('nl');
const fightWord = (n: number) => plural('nl', n, { one: 'gevecht', other: 'gevechten' });
const fights = (n: number) => `${count(n)} ${fightWord(n)}`;

/** "a", "a en b", "a, b en c". */
const list = (parts: readonly string[]) =>
  parts.length < 2 ? parts.join('') : `${parts.slice(0, -1).join(', ')} en ${parts.at(-1)}`;

/** `/judges` and the page of one official judge (`/judges/<slug>`). */
export const judges: Messages['judges'] = {
  meta: {
    title: 'UFC-juryleden in cijfers: wie het met wie eens is',
    description:
      'Hoe vaak elk officieel UFC-jurylid een ronde aan dezelfde vechter geeft als de andere juryleden, en als ons AI-jurylid.',
  },
  title: 'UFC-juryleden in cijfers',
  /** `<link>` goes to the page that explains our AI judge. */
  intro:
    'Hoe vaak elk officieel jurylid een ronde aan dezelfde vechter geeft als de juryleden die ernaast zitten, en als ons AI-jurylid. <link>Hoe ons AI-jurylid werkt</link>',
  empty: 'De juryleden verschijnen hier na de eerste import van gevechten met scorekaarten.',
  field: {
    title: 'Alle juryleden samen',
    text: (rounds: number, scored: number, judgeCount: number) =>
      `Uit ${count(rounds)} rondes van ${count(scored)} gevechten die naar de kaarten gingen, gescoord door ${count(judgeCount)} juryleden. Ons AI-jurylid leerde van de meeste van deze rondes, dus zijn cijfer valt hier een beetje hoog uit: de eerlijke test staat op zijn eigen pagina.`,
    /** Each one ends a sentence that starts with a percentage: "86.4% of the time, ...". */
    facts: {
      peers: 'van de keren geven twee officiële juryleden een ronde aan dezelfde vechter',
      ai: 'van de keren geeft ons AI-jurylid de ronde aan dezelfde vechter als een officieel jurylid',
      alone: 'van de keren staat een jurylid alleen tegenover de andere twee',
    },
  },
  table: {
    title: 'Jurylid voor jurylid',
    /** `enough` is the fewest fights a judge needs to be in the table. */
    text: (enough: number) =>
      `De juryleden met ${enough} gevechten of meer, die met de meeste gevechten eerst. Dit is geen ranglijst van wie het best jureert: het eens zijn met de anderen is niet hetzelfde als gelijk hebben, en juryleden die meer krappe gevechten krijgen, zijn het vaker oneens. Een punt of twee verschil is ruis.`,
    /** Column headers. */
    columns: {
      judge: 'Jurylid',
      peers: 'Gelijk aan andere juryleden',
      ai: 'Gelijk aan ons AI-jurylid',
      alone: 'Alleen',
    },
    /** Under a judge's name: how many fights, and the first and last year. */
    career: (scored: number, from: string, to: string) =>
      `${fights(scored)}, ${from === to ? from : `${from} tot ${to}`}`,
    more: (judgeCount: number, enough: number) =>
      `Nog ${count(judgeCount)} ${plural('nl', judgeCount, { one: 'jurylid scoorde', other: 'juryleden scoorden' })} minder dan ${enough} gevechten. Met zo weinig schommelen de cijfers door toeval, dus die blijven buiten de tabel.`,
  },
  judge: {
    metaTitle: (name: string) => `${name}: UFC-jurylid in cijfers`,
    /** `peers` and `ai` are percentages already written out: "86.4%". */
    metaDescription: (name: string, scored: number, peers: string, ai: string) =>
      `${name} scoorde ${scored} UFC-${fightWord(scored)}. Dezelfde rondewinnaar als een ander officieel jurylid in ${peers} van de keren, en als ons AI-jurylid in ${ai}.`,
    all: 'Alle juryleden',
    /** `from` and `to` are the first and the last year on the cards we have. */
    intro: (scored: number, rounds: number, from: string, to: string) =>
      `Officieel jurylid bij ${count(scored)} UFC-${fightWord(scored)} die naar de kaarten gingen, ${count(rounds)} rondes in totaal, ${from === to ? `in ${from}` : `van ${from} tot ${to}`}.`,
    /** The label of the three numbers, for screen readers. */
    numbers: (name: string) => `De cijfers van ${name}`,
    /** Each one ends a sentence that starts with a percentage. */
    facts: {
      peers: 'van de keren dezelfde rondewinnaar als een ander officieel jurylid',
      ai: 'van de keren dezelfde rondewinnaar als ons AI-jurylid',
      alone: 'van de keren alleen tegenover de andere twee juryleden',
    },
    /** The same percentage for every judge together. */
    allJudges: (share: string) => `Alle juryleden: ${share}`,
    /** `<link>` goes to the page that explains our AI judge. */
    caveat: {
      few: 'Met zo weinig gevechten schommelen deze cijfers door toeval: één ronde verschuift ze al een paar punten. <link>Hoe ons AI-jurylid werkt</link>',
      enough:
        'Het eens zijn met de anderen is niet hetzelfde als gelijk hebben, en een jurylid dat meer krappe gevechten krijgt, is het vaker oneens. <link>Hoe ons AI-jurylid werkt</link>',
    },
    split: {
      title: 'Als de kaarten verdeeld zijn',
      none: 'Geen verdeelde beslissing of meerderheidsbeslissing op de kaarten die we van dit jurylid hebben.',
      text: 'Verdeelde beslissingen en meerderheidsbeslissingen, waarbij de drie kaarten niet dezelfde winnaar aanwezen.',
      /** How many split fights, and in how many this judge's card had the winner ahead, the loser ahead or a draw. */
      summary: (
        scored: number,
        had: { readonly winner: number; readonly loser: number; readonly draw: number },
      ) =>
        `${fights(scored)}. Scoorde ${list(
          [
            had.winner > 0 && `voor de winnaar in ${had.winner}`,
            had.loser > 0 && `voor de verliezer in ${had.loser}`,
            had.draw > 0 && `gelijk in ${had.draw}`,
          ].filter((part) => part !== false),
        )}.`,
      /** The label of the list, for screen readers. */
      label: 'Verdeelde kaarten',
      recent: (shown: number) => `De ${shown} meest recente.`,
      beat: (winner: string, loser: string) => `${winner} won van ${loser}`,
      /** `how` is how the fight ended, a sentence without its full stop; `day` is the date written out. */
      where: (how: string, event: string, day: string) => `${how}. ${event}, ${day}`,
      /** Who this judge's card had ahead. */
      side: {
        winner: 'Scoorde voor de winnaar',
        loser: 'Scoorde voor de verliezer',
        draw: 'Scoorde gelijk',
      },
    },
  },
};
