import { plural } from '@/core/format';
import type { Messages } from '..';

const lower = (text: string) => text.charAt(0).toLowerCase() + text.slice(1);

/** The page of one fighter. */
export const fighter: Messages['fighter'] = {
  meta: {
    title: (name) => `${name}: facit, statistik och alla matcher`,
    /** `record` is the professional record in figures, like "16–1", when we know it. */
    description: (name, record, fights) =>
      `${name}${record ? ` har ${record} som proffs` : ''}. ${fights} ${plural('sv', fights, { one: 'match', other: 'matcher' })} rond för rond, med de officiella domarkorten och vår AI-domare.`,
  },
  /** The main button. */
  compare: 'Jämför med en annan fighter',
  /** The chips that jump to a part of the page; keep them short. */
  parts: {
    elo: 'Elo genom åren',
    numbers: 'Statistik',
    teams: 'Team',
  },
  /** A chip and the title of its section. */
  everyFight: 'Alla matcher',
  /** A chip and the title of its section. */
  keepExploring: 'Utforska vidare',
  fights: {
    /** For a fighter with an Elo. "Why" and "Before the next" are labels of the list under it. */
    elo: 'Vad varje kväll var värd i vår Elo. Öppna ”Varför” för att se var poängen kom ifrån. ”Före nästa” är hur siffran rörde sig mellan matcherna: när en tidigare motståndare vinner räknas matchen mot den mer, och när den förlorar räknas den mindre.',
    /** For a fighter who also fought outside the UFC. */
    elsewhere:
      'Matcher i andra organisationer finns också här. De räknas i vår Elo med 41\u00a0% av vikten för en UFC-match, och de syns i ”Före nästa” och i siffran som en nykomling kommer in med.',
    older: (fights) => `Visa ${fights} äldre matcher`,
    note: 'Poängen och Elo efter använder bara det som hade hänt fram till den kvällen. Resultat från samma kväll räknas också, så någon enstaka gång kostar en vinst några poäng. No contest och diskvalificeringar räknas inte. Gamla turneringar hade flera matcher per kväll: förändringen för hela kvällen står på den sista.',
  },
  stories: (name) => `Artiklar om ${name}`,
  /** The links at the end: each has a title and a line under it. */
  explore: {
    rival: {
      title: (name, rival) => `${name} vs. ${rival}`,
      /** `rank` is the rival's place in our ranking of the division. */
      note: (rival, rank) =>
        `Vem vår Elo håller som favorit i dag. ${rival} är vår nr\u00a0${rank}.`,
    },
    ranking: {
      title: (division) => `Rankingen i ${lower(division)}`,
      note: (fighters) => `Alla ${fighters} fighters, enligt vår Elo.`,
    },
    /** The page of who was our No. 1 of the division, year by year. */
    eras: {
      title: (division) => `Erorna i ${lower(division)}`,
      note: 'Vår etta i slutet av varje år, bredvid titelmatcherna.',
    },
    peak: {
      /** `place` is where the fighter stands in our list of the highest Elo ever. */
      title: (place) => `Nr\u00a0${place} bland de högsta Elo någonsin`,
      note: 'Se de bästa siffrorna och de största skrällarna.',
    },
    disagreed: {
      title: 'Där vår AI-domare inte höll med',
      note: (decisions) => `${decisions} domslut med en annan vinnare.`,
    },
  },
  /** For search engines (schema.org), not shown on the page. */
  jsonLd: {
    jobTitle: 'MMA-utövare',
    height: (inches) => `${inches} in`,
  },
};
