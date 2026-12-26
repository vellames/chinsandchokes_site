import type { Messages } from '..';

const number = (value: number) => value.toLocaleString('id-ID');

/** The list of fights (`/fights`), a year of events and one event. `since` is the year of our oldest event. */
export const fights: Messages['fights'] = {
  meta: {
    title: (since: string | undefined) =>
      since
        ? `Pertarungan UFC sejak ${since}, ronde demi ronde`
        : 'Pertarungan UFC, ronde demi ronde',
    description: (since: string | undefined) =>
      `Hasil, kartu skor resmi, dan juri AI kami untuk setiap pertarungan UFC${since ? ` sejak ${since}` : ''}. Temukan ronde yang menentukannya.`,
  },
  title: (since: string) => `Semua pertarungan UFC sejak ${since}, ronde demi ronde`,
  intro:
    'Lihat kartu skor resmi di samping juri AI kami, dan temukan ronde yang menentukan pertarungan.',
  empty: {
    title: 'Analisis pertarungan segera hadir',
    text: 'Kartu-kartu pertama akan segera muncul di sini.',
  },
  agreement: {
    /** In large type, with `text` right under it: the two read as one sentence. */
    figure: (sameWinner: number, decisions: number) =>
      `${number(sameWinner)} dari ${number(decisions)}`,
    text: 'keputusan juri tempat juri AI kami memilih pemenang yang sama dengan para juri resmi.',
    /** `day` is the day of the latest event. */
    note: (day: string) =>
      `Ajang UFC sampai ${day}. Ia sudah melihat sebagian besar kartu skor ini saat kami membuatnya.`,
  },
  disagreements: {
    title: 'Di mana ia melihat pemenang berbeda',
    /** `<b>` wraps the result from the domain: "Strickland, split decision". */
    official: (result: string) => `Resmi: <b>${result}</b>`,
    /** `<b>` wraps our card from the domain: "Chimaev 48–47". */
    ai: (card: string | null) => `Juri AI kami: <b>${card ?? ''}</b>`,
  },
  eventDay: (event: string, day: string) => `${event}, ${day}`,
  browse: {
    /** The name of the region with the search, for screen readers. */
    label: 'Telusuri pertarungan',
    /** `name` is what the reader typed, when searching by fighter. */
    results: (total: number, name: string | null) =>
      `${number(total)} pertarungan${name ? ` untuk “${name}”` : ''}`,
    search: 'Cari petarung',
    submit: 'Cari',
    filter: 'Saring pertarungan',
    /** The chips that narrow the list; keep them short. */
    filters: {
      all: 'Semua pertarungan',
      decisions: 'Sampai ke juri',
      finishes: 'Finish',
      disagreed: 'Juri AI berbeda',
    },
    /** `<link>` starts the search over. */
    none: (since: string) =>
      `Tidak ada pertarungan UFC sejak ${since} yang cocok. Periksa ejaannya, atau <link>mulai dari awal</link>.`,
  },
  events: {
    title: (year: string) => `Ajang ${year}`,
    earlier: 'Tahun-tahun sebelumnya',
  },
  year: {
    meta: {
      title: (year: string) => `Ajang UFC tahun ${year}: hasil dan kartu skor`,
      description: (events: number, year: string) =>
        `Semua ${events} ajang UFC, Contender Series, dan Road to UFC yang kami liput dari ${year}, dengan hasil, kartu skor resmi, dan juri AI kami.`,
    },
    /** The link back to `/fights`. */
    back: 'Semua pertarungan',
    title: (year: string) => `Ajang tahun ${year}`,
    other: 'Tahun lainnya',
  },
  event: {
    meta: {
      title: (event: string) => `Kartu skor ${event}, ronde demi ronde`,
      description: (fightCount: number, event: string, day: string) =>
        `Semua ${fightCount} pertarungan dari ${event} (${day}): hasil, kartu skor resmi, dan juri AI kami.`,
    },
    /** Over the title: `<link>` goes back to `/fights`, then the day and, when known, the venue and the city. */
    where: (day: string, place: string) =>
      `<link>Semua pertarungan</link> · ${day}${place ? ` · ${place}` : ''}`,
    /** `matchups` is a list from the domain: "Adesanya vs. Strickland and Yan vs. O'Malley". */
    disagreed: (matchups: string) => `Juri AI kami melihat pemenang berbeda di ${matchups}.`,
  },
};
