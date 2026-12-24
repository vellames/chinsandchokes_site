import type { Messages } from '..';

const number = (value: number) => value.toLocaleString('pt-BR');

/** The list of fights (`/fights`), a year of events and one event. `since` is the year of our oldest event. */
export const fights: Messages['fights'] = {
  meta: {
    title: (since: string | undefined) =>
      since ? `Lutas do UFC desde ${since}, round a round` : 'Lutas do UFC, round a round',
    description: (since: string | undefined) =>
      `Resultados, papeletas oficiais e o nosso juiz de IA em todas as lutas do UFC${since ? ` desde ${since}` : ''}. Ache o round que decidiu a luta.`,
  },
  title: (since: string) => `Todas as lutas do UFC desde ${since}, round a round`,
  intro:
    'Veja as papeletas oficiais ao lado do nosso juiz de IA e ache o round que decidiu a luta.',
  empty: {
    title: 'As análises das lutas estão a caminho',
    text: 'Os primeiros cards chegam aqui em breve.',
  },
  agreement: {
    /** In large type, with `text` right under it: the two read as one sentence. */
    figure: (sameWinner: number, decisions: number) =>
      `${number(sameWinner)} de ${number(decisions)}`,
    text: 'decisões em que o nosso juiz de IA apontou o mesmo vencedor que os juízes oficiais.',
    /** `day` is the day of the latest event. */
    note: (day: string) =>
      `Eventos do UFC até ${day}. Ele já tinha visto a maioria destas papeletas quando o construímos.`,
  },
  disagreements: {
    title: 'Onde ele viu outro vencedor',
    /** `<b>` wraps the result from the domain: "Strickland, decisão dividida". */
    official: (result: string) => `Oficial: <b>${result}</b>`,
    /** `<b>` wraps our card from the domain: "Chimaev 48–47". */
    ai: (card: string | null) => `Nosso juiz de IA: <b>${card ?? ''}</b>`,
  },
  eventDay: (event: string, day: string) => `${event}, ${day}`,
  browse: {
    /** The name of the region with the search, for screen readers. */
    label: 'Navegar pelas lutas',
    /** `name` is what the reader typed, when searching by fighter. */
    results: (total: number, name: string | null) =>
      `${number(total)} ${total === 1 ? 'luta' : 'lutas'}${name ? ` para “${name}”` : ''}`,
    search: 'Buscar lutador',
    submit: 'Buscar',
    filter: 'Filtrar lutas',
    /** The chips that narrow the list; keep them short. */
    filters: {
      all: 'Todas as lutas',
      decisions: 'Decisão dos juízes',
      finishes: 'Via rápida',
      disagreed: 'Juiz de IA discordou',
    },
    /** `<link>` starts the search over. */
    none: (since: string) =>
      `Nenhuma luta do UFC desde ${since} bate com a busca. Confira a grafia ou <link>comece de novo</link>.`,
  },
  events: {
    title: (year: string) => `Eventos de ${year}`,
    earlier: 'Anos anteriores',
  },
  year: {
    meta: {
      title: (year: string) => `Eventos do UFC em ${year}: resultados e papeletas`,
      description: (events: number, year: string) =>
        `Todos os ${events} eventos do UFC, do Contender Series e do Road to UFC de ${year} que cobrimos, com resultados, papeletas oficiais e o nosso juiz de IA.`,
    },
    /** The link back to `/fights`. */
    back: 'Todas as lutas',
    title: (year: string) => `Eventos de ${year}`,
    other: 'Outros anos',
  },
  event: {
    meta: {
      title: (event: string) => `${event}: as papeletas, round a round`,
      description: (fightCount: number, event: string, day: string) =>
        `Todas as ${fightCount} lutas do ${event} (${day}): resultados, papeletas oficiais e o nosso juiz de IA.`,
    },
    /** Over the title: `<link>` goes back to `/fights`, then the day and, when known, the venue and the city. */
    where: (day: string, place: string) =>
      `<link>Todas as lutas</link> · ${day}${place ? ` · ${place}` : ''}`,
    /** `matchups` is a list from the domain: "Adesanya x Strickland e Yan x O'Malley". */
    disagreed: (matchups: string) => `Nosso juiz de IA viu outro vencedor em ${matchups}.`,
  },
};
