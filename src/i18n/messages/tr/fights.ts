import type { Messages } from '..';

const number = (value: number) => value.toLocaleString('tr');

/** The list of fights (`/fights`), a year of events and one event. `since` is the year of our oldest event. */
export const fights: Messages['fights'] = {
  meta: {
    title: (since: string | undefined) =>
      since ? `${since} yılından beri UFC dövüşleri, raunt raunt` : 'UFC dövüşleri, raunt raunt',
    description: (since: string | undefined) =>
      `${since ? `${since} yılından beri her` : 'Her'} UFC dövüşü için sonuçlar, resmî puan kartları ve yapay zekâ hakemimiz. Dövüşü belirleyen raundu bul.`,
  },
  title: (since: string) => `${since} yılından beri bütün UFC dövüşleri, raunt raunt`,
  intro:
    'Resmî puan kartlarını yapay zekâ hakemimizle yan yana gör ve dövüşü belirleyen raundu bul.',
  empty: {
    title: 'Dövüş analizleri yolda',
    text: 'İlk kartlar yakında burada.',
  },
  agreement: {
    /** In large type, with `text` right under it: the two read as one sentence. */
    figure: (sameWinner: number, decisions: number) =>
      `${number(sameWinner)} / ${number(decisions)}`,
    text: 'kararda yapay zekâ hakemimiz resmî hakemlerle aynı kazananı seçti.',
    /** `day` is the day of the latest event. */
    note: (day: string) =>
      `${day} tarihine kadarki UFC etkinlikleri. Onu kurduğumuzda bu puan kartlarının çoğunu zaten görmüştü.`,
  },
  disagreements: {
    title: 'Farklı bir kazanan gördüğü dövüşler',
    /** `<b>` wraps the result from the domain: "Strickland, split decision". */
    official: (result: string) => `Resmî: <b>${result}</b>`,
    /** `<b>` wraps our card from the domain: "Chimaev 48–47". */
    ai: (card: string | null) => `Yapay zekâ hakemimiz: <b>${card ?? ''}</b>`,
  },
  eventDay: (event: string, day: string) => `${event}, ${day}`,
  browse: {
    /** The name of the region with the search, for screen readers. */
    label: 'Dövüşlere göz at',
    /** `name` is what the reader typed, when searching by fighter. */
    results: (total: number, name: string | null) =>
      `${number(total)} dövüş${name ? ` · “${name}” araması` : ''}`,
    search: 'Dövüşçü bul',
    submit: 'Ara',
    filter: 'Dövüşleri filtrele',
    /** The chips that narrow the list; keep them short. */
    filters: {
      all: 'Bütün dövüşler',
      decisions: 'Hakem kararına gidenler',
      finishes: 'Bitirişler',
      disagreed: 'Yapay zekâ hakemi katılmadı',
    },
    /** `<link>` starts the search over. */
    none: (since: string) =>
      `${since} yılından beri hiçbir UFC dövüşü eşleşmiyor. Yazımı kontrol et ya da <link>baştan başla</link>.`,
  },
  events: {
    title: (year: string) => `${year} etkinlikleri`,
    earlier: 'Önceki yıllar',
  },
  year: {
    meta: {
      title: (year: string) => `${year} yılındaki UFC etkinlikleri: sonuçlar ve puan kartları`,
      description: (events: number, year: string) =>
        `${year} yılından yer verdiğimiz ${events} UFC, Contender Series ve Road to UFC etkinliğinin hepsi; sonuçlar, resmî puan kartları ve yapay zekâ hakemimizle.`,
    },
    /** The link back to `/fights`. */
    back: 'Bütün dövüşler',
    title: (year: string) => `${year} yılındaki etkinlikler`,
    other: 'Diğer yıllar',
  },
  event: {
    meta: {
      title: (event: string) => `${event}: puan kartları, raunt raunt`,
      description: (fightCount: number, event: string, day: string) =>
        `${event} (${day}) gecesindeki ${fightCount} dövüşün hepsi: sonuçlar, resmî puan kartları ve yapay zekâ hakemimiz.`,
    },
    /** Over the title: `<link>` goes back to `/fights`, then the day and, when known, the venue and the city. */
    where: (day: string, place: string) =>
      `<link>Bütün dövüşler</link> · ${day}${place ? ` · ${place}` : ''}`,
    /** `matchups` is a list from the domain: "Adesanya vs. Strickland and Yan vs. O'Malley". */
    disagreed: (matchups: string) =>
      `Yapay zekâ hakemimiz şu dövüşlerde farklı bir kazanan gördü: ${matchups}.`,
  },
};
