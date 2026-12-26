import type { Messages } from '..';

/** "Hafif Sıklette"; a list or a name the table doesn't have gets a word that can take the suffix. */
const inDivision = (division: string) => {
  if (division.endsWith('Sıklet')) return `${division}te`;
  return /pound for pound$/i.test(division) ? `${division} listesinde` : `${division} sıkletinde`;
};

/** How the top of a division earns points: the same sentence on both tables. */
const earns = (top: number, first: number, second: number) =>
  `Sıralamamızda bir sıkletin ilk ${top} ismi arasındaki her dövüşçü puan kazandırır: 1 numara ${first}, 2 numara ${second} ve böyle azalarak ${top} numara 1 puan.`;

const through = (day: string | null) => (day ? ` ${day} tarihine kadarki dövüşler.` : '');

/** The end of a description: up to three names of the group, and whether it has more fighters. */
const withNames = (names: readonly string[], more: boolean) =>
  names.length > 0 ? ` (${names.join(', ')}${more ? ' ve diğerleri' : ''})` : '';

/** `/countries` and `/teams`, and the words their pages of one country or one team have of their own. */
export const groups: Messages['groups'] = {
  allRankings: 'Bütün sıralamalar',
  empty: {
    title: 'Tablo yolda',
    text: 'İlk Elo güncellemesinden sonra burada görünecek.',
  },
  today: 'Bugün',
  /** After the number of a row. Must stay short. */
  points: 'puan',
  /** A few names in a row. */
  names: (names: readonly string[]) => names.join(', '),
  countries: {
    meta: {
      title: 'Ülkelere göre UFC sıralaması: bugün ve tüm zamanlar',
      description:
        "En iyi UFC dövüşçüleri hangi ülkede? Elo'muza göre sıralanmış bütün ülkeler, bugün ve UFC tarihinde.",
    },
    title: 'Ülkelere göre sıralama',
    /** `day` is the date of the last fight counted, when there is one. */
    intro: (day: string | null) =>
      `En iyi UFC dövüşçüleri hangi ülkede, bugün ve tarihte. Dövüşçülerini görmek için bir ülkeyi aç.${through(day)}`,
    earns,
    /** Under a country: how many of its fighters are in a top `top`, and the best placed of them. */
    best: (count: number, top: number, name: string, rank: number, division: string) =>
      `İlk ${top} içinde ${count} dövüşçü. En iyisi: ${name}, ${inDivision(division)} ${rank} numara`,
    ever: {
      title: 'Tüm zamanlar',
      text: (men: number, women: number) =>
        `UFC tarihinin en iyi ${men} erkeği ve ${women} kadınından kaçı hangi ülkede; ulaştıkları en yüksek Elo puanına göre.`,
      /** After the number of a row. Must stay short. */
      unit: 'en iyilerden',
    },
    note: 'İngiltere, İskoçya, Galler ve Kuzey İrlanda, Birleşik Krallık olarak sayılır; çünkü verilerimiz onları her zaman ayırmıyor. Ülke, her dövüşçünün bugün kayıtlı olduğu ülkedir.',
    all: 'Bütün ülkeler',
  },
  country: {
    metaTitle: (country: string) => `${country}: en iyi UFC dövüşçüleri, bugün ve tüm zamanlar`,
    /** `names` are up to three of its best fighters; `more` says the country has others. */
    metaDescription: (country: string, names: readonly string[], more: boolean) =>
      `Ülke: ${country}. Elo'muza göre UFC dövüşçüleri, bugün ve tarihte${withNames(names, more)}.`,
  },
  teams: {
    meta: {
      title: 'UFC dövüşçülerine göre sıralanmış MMA takımları',
      description:
        "Şu anda en iyi UFC dövüşçüleri hangi salonda? Elo'muza göre sıralanmış bütün takımlar, her biri için bir sayfayla.",
    },
    title: 'Takımlara göre sıralama',
    /** `day` is the date of the last fight counted, when there is one. */
    intro: (day: string | null) =>
      `Şu anda en iyi UFC dövüşçüleri hangi salonda. Kimin orada çalıştığını görmek için bir takımı aç.${through(day)}`,
    /** `least` is how many fighters in a top `top` a team needs to be in the table. */
    earns: (top: number, first: number, second: number, least: number) =>
      `${earns(top, first, second)} Bir takımın burada olması için bunlardan en az ${least} tanesi gerekir.`,
    /** Under a team: how many of its fighters are in a top `top`, the first of them and how many are left. */
    best: (count: number, top: number, names: readonly string[], more: number) =>
      `İlk ${top} içinde ${count} dövüşçü: ${names.join(', ')}${more > 0 ? ` ve ${more} kişi daha` : ''}`,
    noAllTime:
      'Tüm zamanlar tablosu yok: birçok eski dövüşte dövüşçünün nerede çalıştığını bilmiyoruz, bu yüzden adil olmazdı. Bildiğimiz dövüşlerdeki rekorunu görmek için bir takımı aç.',
    all: 'Üç ya da daha fazla dövüşçüsü olan bütün takımlar',
  },
  team: {
    metaTitle: (team: string) => `${team}: UFC rekoru, dövüşçüler ve dövüşler`,
    /** `names` are up to three of its best fighters; `more` says the team has others. */
    metaDescription: (team: string, names: readonly string[], more: boolean) =>
      `${team}, UFC'de nasıl gidiyor: galibiyetler, mağlubiyetler, dövüşler ve Elo'muza göre dövüşçüler${withNames(names, more)}.`,
  },
};
