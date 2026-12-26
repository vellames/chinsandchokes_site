import type { Messages } from '..';
import { formatNumber } from '@/core/format';

const number = (value: number) => formatNumber(value, 'it');

/** Before "1", "8", "11" and "80" to "89" the article loses its vowel: "l'80%", "all'8 mag 2026". */
const elided = (text: string) => /^(1|11|8\d*)(\D|$)/.test(text);
const il = (text: string) => (elided(text) ? `l'${text}` : `il ${text}`);
const al = (text: string) => (elided(text) ? `all'${text}` : `al ${text}`);

/** `/leagues` and the page of one promotion (`/leagues/<promotion>`). */
export const leagues: Messages['leagues'] = {
  meta: {
    title: 'Chi è il più forte fuori dalla UFC? I ranking di PFL, KSW, Oktagon e Rizin',
    description:
      'I nostri ranking di PFL, KSW, Oktagon e Rizin, categoria per categoria, solo dai risultati.',
  },
  empty: { title: 'I ranking stanno arrivando', text: 'I primi elenchi arrivano qui a breve.' },
  /** The way back to the UFC rankings. */
  ufc: 'Ranking UFC',
  title: 'Oltre la UFC',
  /** `day` is the date of the last fight counted, already written out. */
  intro: (day: string) =>
    `Chi è il più forte in PFL, KSW, Oktagon e Rizin? Lo stesso Elo dei nostri ranking UFC, solo dai risultati. Incontri fino ${al(day)}.`,
  /** The label of the links to each promotion. */
  promotions: 'Promotion',
  /** The test of the ranking on the promotion's own fights. */
  tested: (percent: number, fights: number, since: number) =>
    `Dal ${since} il favorito del nostro Elo ha vinto ${il(`${percent}%`)} di ${number(fights)} incontri.`,
  /** The title of the list of leaders. */
  leaders: (name: string) => `N. 1 di ogni categoria ${name}`,
  seeAll: (name: string) => `Vedi i ranking ${name}`,
  how: {
    title: 'Chi entra',
    who: "Servono due incontri nella promotion, l'ultimo negli ultimi 18 mesi, e nessun incontro successivo altrove che ci risulti. Una categoria ha bisogno di cinque nomi così.",
    missing:
      'Abbiamo provato i numeri su incontri passati, usando solo ciò che era successo prima di ciascuno. Chi si è appena ritirato o ha cambiato promotion può essere ancora in lista.',
    link: 'Come funziona il nostro Elo',
  },
  /** The page of one promotion. */
  league: {
    metaTitle: (name: string) => `Ranking ${name} secondo l'Elo`,
    metaDescription: (name: string, divisions: number) =>
      `I migliori di ${name} in ${divisions} categorie, secondo il nostro Elo: solo dai risultati e con il margine di ogni numero.`,
    all: 'Tutte le promotion',
    title: (name: string) => `Ranking ${name}`,
    intro: (name: string, day: string) =>
      `La top 10 di ogni categoria secondo il nostro Elo. Conta tutti gli incontri professionistici che conosciamo, non solo quelli in ${name}. Incontri fino ${al(day)}.`,
    /** `points` is the usual margin of the promotion, in Elo points. */
    margin: (points: number) =>
      `Il numero sotto ogni Elo è il suo margine. Due volte su tre il livello reale dovrebbe starci dentro. Qui di solito è di circa ±${points}, quindi i vicini in lista sono spesso troppo vicini per separarli.`,
    note: "Il record conta solo gli incontri in questa promotion. La pagina di chi ha combattuto in UFC mostra l'Elo dopo l'ultimo incontro lì, quindi quel numero può essere diverso.",
  },
  table: {
    fighter: 'Fighter',
    elo: 'Il nostro Elo',
    /** `record` is wins and losses in this promotion: "8-0". */
    record: (record: string, day: string) => `${record} qui, ultimo incontro: ${day}`,
  },
};
