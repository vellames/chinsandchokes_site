import type { Messages } from '..';

/** Before "1", "8" and "11" the article loses its vowel: "l'8 mag 2026", "dell'11 mag 2026". */
const elided = (text: string) => /^(1|11|8\d*)(\D|$)/.test(text);
const il = (text: string) => (elided(text) ? `l'${text}` : `il ${text}`);
const al = (text: string) => (elided(text) ? `all'${text}` : `al ${text}`);
const del = (text: string) => (elided(text) ? `dell'${text}` : `del ${text}`);

/** `/rankings` and the page of one list (`/rankings/<list>`). */
export const rankings: Messages['rankings'] = {
  meta: {
    title: "Ranking UFC secondo l'Elo: pound for pound e tutte le categorie",
    description:
      'Chi è davvero il più forte? I nostri ranking UFC, calcolati su tutti i risultati dal 1993: pound for pound e tutte le categorie.',
  },
  empty: { title: 'I ranking stanno arrivando', text: 'I primi elenchi arrivano qui a breve.' },
  title: 'Ranking',
  intro:
    'Qui nessuno vota. I nostri numeri vengono solo dai risultati: chi ha battuto chi, e come.',
  through: (day: string) => `Incontri fino ${al(day)}`,
  howEloWorks: 'Come funziona il nostro Elo',
  onThisPage: 'In questa pagina',
  poundForPound: {
    title: 'Pound for pound',
    text: 'I fighter più forti, qualunque sia il loro peso. Uomini e donne non si affrontano mai, quindi hanno un elenco a testa.',
    list: 'Elenco',
    men: 'Uomini',
    women: 'Donne',
    seeAll: (fighters: number, name: string) => `Vedi tutti (${fighters}): ${name}`,
  },
  divisions: {
    men: 'Categorie maschili',
    women: 'Categorie femminili',
    official: (top: number, day: string) =>
      `Top ${top} di ciascuna. Sotto ogni nome c'è il posto nel ranking ufficiale della UFC ${del(day)}, solo come riferimento.`,
  },
  more: {
    chip: 'Altri ranking',
    leagues: { title: 'Oltre la UFC', note: 'I migliori di PFL, KSW, Oktagon e Rizin.' },
    countries: { title: 'Per paese', note: 'Chi ha i fighter più forti, oggi e nella storia.' },
    teams: { title: 'Per team', note: 'Le migliori palestre del momento, e chi si allena lì.' },
    eras: {
      title: 'Chi ha dominato ogni categoria',
      note: 'Il nostro n. 1 alla fine di ogni anno, accanto agli incontri per il titolo.',
    },
    timeMachine: {
      title: 'Il ranking in qualsiasi giorno',
      note: 'Scegli un giorno dal 1993 e guarda chi era in vetta.',
    },
  },
  elo: {
    text: 'Se vinci, il numero sale. Batti qualcuno di forte e sale di più. Conta anche come vinci, e da quanto tempo sei lontano dalla gabbia.',
    link: 'Leggi la spiegazione completa',
  },
  list: {
    metaTitle: (name: string) => `Ranking UFC ${name.toLowerCase()} secondo l'Elo`,
    metaDescription: (names: readonly string[], more: number) =>
      `Il nostro ranking, solo dai risultati: ${names.join(', ')} e altri ${more}.`,
    all: 'Tutti i ranking',
    intro: (fighters: number, day: string) =>
      `${fighters} fighter, in ordine secondo il nostro Elo. Incontri fino ${al(day)}. <link>Come funziona</link>`,
    lists: 'Ranking',
    official: (day: string) =>
      `Il ranking UFC è quello pubblicato dalla UFC ${il(day)}. Lo mostriamo come riferimento; non cambia i nostri numeri.`,
  },
};
