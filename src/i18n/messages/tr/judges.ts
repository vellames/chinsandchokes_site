import type { Messages } from '..';

const count = (n: number) => n.toLocaleString('tr');
const fights = (n: number) => `${count(n)} dövüş`;

/** "a", "a ve b", "a, b ve c". */
const list = (parts: readonly string[]) =>
  parts.length < 2 ? parts.join('') : `${parts.slice(0, -1).join(', ')} ve ${parts.at(-1)}`;

/** `/judges` and the page of one official judge (`/judges/<slug>`). */
export const judges: Messages['judges'] = {
  meta: {
    title: 'Sayılarla UFC hakemleri: kim kiminle aynı fikirde',
    description:
      'Her resmî UFC hakemi bir raundu ne sıklıkla diğer hakemlerle ve yapay zekâ hakemimizle aynı dövüşçüye veriyor.',
  },
  title: 'Sayılarla UFC hakemleri',
  /** `<link>` goes to the page that explains our AI judge. */
  intro:
    'Her resmî hakem bir raundu ne sıklıkla yanında oturan hakemlerle ve yapay zekâ hakemimizle aynı dövüşçüye veriyor. <link>Yapay zekâ hakemimiz nasıl çalışıyor</link>',
  empty: 'Hakemler, puan kartlı dövüşlerin ilk aktarımından sonra burada görünecek.',
  field: {
    title: 'Bütün hakemler birlikte',
    text: (rounds: number, scored: number, judges: number) =>
      `Hakem kararına giden ${count(scored)} dövüşün ${count(rounds)} raundundan; ${count(judges)} hakem puanladı. Yapay zekâ hakemimiz bu rauntların çoğundan öğrendi, bu yüzden buradaki sayısı biraz yüksek çıkıyor: adil test kendi sayfasında.`,
    /** Each one ends a sentence that starts with a percentage: "86.4% of the time, ...". */
    facts: {
      peers: 'oranında iki resmî hakem raundu aynı dövüşçüye veriyor',
      ai: 'oranında yapay zekâ hakemimiz raundu bir resmî hakemle aynı dövüşçüye veriyor',
      alone: 'oranında bir hakem diğer ikisine karşı tek kalıyor',
    },
  },
  table: {
    title: 'Hakem hakem',
    /** `enough` is the fewest fights a judge needs to be in the table. */
    text: (enough: number) =>
      `${enough} ya da daha fazla dövüşü olan hakemler, en çok görev alandan başlayarak. Bu, kimin en iyi hakemlik yaptığının sıralaması değil: diğerleriyle aynı fikirde olmak haklı olmakla aynı şey değildir ve daha çok yakın dövüş alan hakemler daha çok ayrı düşer. Bir iki puanlık fark gürültüden ibarettir.`,
    /** Column headers. */
    columns: {
      judge: 'Hakem',
      peers: 'Diğer hakemlerle aynı',
      ai: 'Yapay zekâ hakemimizle aynı',
      alone: 'Tek kaldı',
    },
    /** Under a judge's name: how many fights, and the first and last year. */
    career: (scored: number, from: string, to: string) =>
      `${count(scored)} dövüş, ${from === to ? from : `${from}–${to}`}`,
    more: (judges: number, enough: number) =>
      `${count(judges)} hakem daha ${enough} dövüşten azını puanladı. Bu kadar az dövüşle sayılar şansa göre oynar, bu yüzden tabloda yer almıyorlar.`,
  },
  judge: {
    metaTitle: (name: string) => `${name}: sayılarla UFC hakemi`,
    /** `peers` and `ai` are percentages already written out: "86.4%". */
    metaDescription: (name: string, scored: number, peers: string, ai: string) =>
      `${name}, ${scored} UFC dövüşü puanladı. Başka bir resmî hakemle aynı raunt kazananı: ${peers}; yapay zekâ hakemimizle: ${ai}.`,
    all: 'Bütün hakemler',
    /** `from` and `to` are the first and the last year on the cards we have. */
    intro: (scored: number, rounds: number, from: string, to: string) =>
      `Hakem kararına giden ${count(scored)} UFC dövüşünde resmî hakem; toplam ${count(rounds)} raunt, ${from === to ? `${from} yılında` : `${from}–${to} arasında`}.`,
    /** The label of the three numbers, for screen readers. */
    numbers: (name: string) => `${name}: sayılar`,
    /** Each one ends a sentence that starts with a percentage. */
    facts: {
      peers: 'oranında başka bir resmî hakemle aynı raunt kazananı',
      ai: 'oranında yapay zekâ hakemimizle aynı raunt kazananı',
      alone: 'oranında diğer iki hakeme karşı tek',
    },
    /** The same percentage for every judge together. */
    allJudges: (share: string) => `Bütün hakemler: ${share}`,
    /** `<link>` goes to the page that explains our AI judge. */
    caveat: {
      few: 'Bu kadar az dövüşle bu sayılar şansa göre oynar: tek bir raunt onları birkaç puan değiştirir. <link>Yapay zekâ hakemimiz nasıl çalışıyor</link>',
      enough:
        'Diğerleriyle aynı fikirde olmak haklı olmakla aynı şey değildir ve daha çok yakın dövüş alan bir hakem daha çok ayrı düşer. <link>Yapay zekâ hakemimiz nasıl çalışıyor</link>',
    },
    split: {
      title: 'Kartlar bölündüğünde',
      none: 'Bu hakemden elimizdeki kartlarda bölünmüş karar ya da çoğunluk kararı yok.',
      text: 'Üç kartın aynı kazananı göstermediği bölünmüş kararlar ve çoğunluk kararları.',
      /** How many split fights, and in how many this judge's card had the winner ahead, the loser ahead or a draw. */
      summary: (
        scored: number,
        had: { readonly winner: number; readonly loser: number; readonly draw: number },
      ) =>
        `${fights(scored)}. Kartı: ${list(
          [
            had.winner > 0 && `${had.winner} dövüşte kazanan önde`,
            had.loser > 0 && `${had.loser} dövüşte kaybeden önde`,
            had.draw > 0 && `${had.draw} dövüşte berabere`,
          ].filter((part) => part !== false),
        )}.`,
      /** The label of the list, for screen readers. */
      label: 'Bölünen kartlar',
      recent: (shown: number) => `En yeni ${shown} tanesi.`,
      beat: (winner: string, loser: string) => `${winner}, ${loser} karşısında kazandı`,
      /** `how` is how the fight ended, a sentence without its full stop; `day` is the date written out. */
      where: (how: string, event: string, day: string) => `${how}. ${event}, ${day}`,
      /** Who this judge's card had ahead. */
      side: {
        winner: 'Kazananı önde gördü',
        loser: 'Kaybedeni önde gördü',
        draw: 'Berabere gördü',
      },
    },
  },
};
