import type { Messages } from '..';

/** How a fighter's night went, for the lines of the movers. */
type Outcome = 'win' | 'loss' | 'none';

/** Before "1", "8", "11" and "80" to "89" the article loses its vowel: "l'8 mag 2026", "l'80%". */
const elided = (text: string) => /^(1|11|8\d*)(\D|$)/.test(text);
const il = (text: string) => (elided(text) ? `l'${text}` : `il ${text}`);
const del = (text: string) => (elided(text) ? `dell'${text}` : `del ${text}`);

/** "nei pesi leggeri"; any other list goes in brackets. */
const inDivision = (division: string) =>
  /^pesi /i.test(division) ? `nei ${division.toLowerCase()}` : `(${division})`;

const against = (outcome: Outcome, opponent: string) => {
  if (outcome === 'win') return `Ha battuto ${opponent}.`;
  return outcome === 'loss' ? `Ha perso con ${opponent}.` : `Ha affrontato ${opponent}.`;
};

/** The home page: the leaders of our Elo, who moved, the AI judge, each division and the news. */
export const home: Messages['home'] = {
  emptyTitle: 'I primi articoli stanno arrivando',
  percent: (value: number) => `${value}%`,
  /** For search engines and shared links. */
  meta: {
    title: "Classifiche UFC con l'Elo e ogni incontro, round per round",
    description:
      "Chi è il fighter più forte della UFC? Le nostre classifiche con l'Elo, categoria per categoria, e ogni incontro round per round, con i cartellini ufficiali accanto al nostro giudice IA.",
  },
  hero: {
    title: 'Chi è il fighter <best>più forte</best> della UFC?',
    text: 'Ogni fighter ha un numero, il nostro Elo. Se vinci, sale. Batti qualcuno di forte e sale di più.',
    howItWorks: 'Come funziona il numero',
    compare: 'Confronta due fighter',
    leaders: 'I più forti di oggi, a qualsiasi peso',
    /** The belt is "titolo UFC": "campione" would need the fighter's gender. */
    line: (division: string, champion: boolean, form: string | null) => {
      const title = champion ? `${division} · titolo UFC` : division;
      return form ? `${title} · ${form}` : title;
    },
    seeTop: (listed: number) => `Vedi la top ${listed}, pound for pound`,
  },
  moves: {
    title: (event: string) => `Chi si è mosso a ${event}`,
    text: (headline: string | null, day: string) =>
      `${headline ? `${headline}. ` : ''}Punti guadagnati o persi ${il(day)}.`,
    climbs: 'Le salite più grandi',
    drops: 'I cali più grandi',
    climbed: (outcome: Outcome, opponent: string, ending: string) =>
      `${against(outcome, opponent)} ${ending}`,
    dropped: (
      outcome: Outcome,
      opponent: string,
      elo: number,
      place: { rank: number; division: string } | null,
    ) =>
      `${against(outcome, opponent)} Ora ${elo}${place ? `, n. ${place.rank} ${inDivision(place.division)}` : ''}`,
    seeAll: (fights: number) => `Vedi tutti gli incontri (${fights})`,
  },
  eras: {
    kicker: 'Ere',
    title: 'Chi ha dominato ogni categoria?',
    text: (fighter: string, division: string, reign: string) =>
      `Il n. 1 del nostro Elo alla fine di ogni anno, accanto a chi ha vinto l'ultimo incontro per il titolo. ${fighter} ha tenuto il nostro n. 1 ${inDivision(division)} per ${reign}.`,
    reign: (fighter: string, reign: string) => `${fighter}, ${reign}`,
    more: 'Vedi le ere',
  },
  question: {
    kicker: 'Prova a indovinare',
    title: "Chi ha raggiunto l'Elo più alto?",
    when: (event: string, day: string) => `dopo ${event}, ${day}`,
  },
  upset: {
    kicker: 'La sorpresa più grande in archivio',
    title: (winner: string, loser: string, chance: number) =>
      `${winner} ha battuto ${loser}. Il nostro Elo dava a chi ha vinto ${il(`${chance}%`)} di probabilità.`,
    text: (ending: string, event: string, day: string) => `${ending}. ${event}, ${day}`,
  },
  judge: {
    title: "Dove il nostro giudice IA non era d'accordo",
    text: 'Decisioni recenti in cui ha visto un vincitore diverso da quello dei giudici ufficiali.',
    eventDay: (event: string, day: string) => `${event}, ${day}`,
    roundByRound: 'Guarda questo incontro round per round',
    also: "Non era d'accordo nemmeno qui",
    cards: (official: string, ai: string | null) =>
      `Ufficiale: ${official}. Il nostro giudice IA: ${ai ?? ''}.`,
    every: 'Tutti gli incontri, round per round',
  },
  divisions: {
    title: 'I più forti, categoria per categoria',
    text: (officialDay: string | null) =>
      `Il nostro ordine, con il posto di ogni fighter nel ranking ufficiale della UFC${officialDay ? ` ${del(officialDay)}` : ''} come riferimento.`,
    label: 'Categoria',
    full: (division: string) => `Ranking completo ${division.toLowerCase()}`,
  },
  peaks: {
    title: "L'Elo più alto mai raggiunto",
    text: 'Il numero migliore di ogni fighter.',
    when: (event: string, day: string) => `Dopo ${event}, ${day}`,
    more: 'Tutti i record e le sorprese più grandi',
  },
  news: {
    title: 'Notizie e analisi',
    all: 'Tutti gli articoli',
  },
};
