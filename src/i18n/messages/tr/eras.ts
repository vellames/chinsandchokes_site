import type { Messages } from '..';

const points = (n: number) => `${n} puan`;

/** "Hafif Sıklette"; a list or a name the table doesn't have gets a word that can take the suffix. */
const inDivision = (division: string) => {
  if (division.endsWith('Sıklet')) return `${division}te`;
  return /pound for pound$/i.test(division) ? `${division} listesinde` : `${division} sıkletinde`;
};

/** `/eras` and the page of one division (`/eras/<division>`). */
export const eras: Messages['eras'] = {
  meta: {
    title: 'Elo ile UFC dönemleri: her sıklete yıl yıl kim hükmetti',
    description:
      "Her yılın sonunda Elo'muzun 1 numarası, son kemer maçını kazanmış olan isimle yan yana. Her UFC sıkletinde zirvede en uzun kimin kaldığını gör.",
  },
  kicker: "Dönemler · Elo'muzun 1 numarası, yıl yıl",
  title: 'Her sıklete kim hükmetti?',
  legend: {
    no1: {
      term: '1 numaramız',
      text: 'Yıl sonunda, önceki 18 ay içinde dövüşmüş olanlar arasında sıkletteki en yüksek Elo.',
    },
    era: {
      term: 'Bir dönem',
      text: (years: number) =>
        `Üst üste ${years} yıl ya da daha uzun süre aynı 1 numara. Zaman çizgisinde limon yeşili.`,
    },
    none: {
      term: 'Dönem yok',
      text: (years: number) =>
        `Kimse ${years} yıl elinde tutamadan 1 numaranın el değiştirdiği yıllar. Zaman çizgisinde gri.`,
    },
  },
  empty: 'Dönemler ilk Elo güncellemesinden sonra burada görünecek.',
  men: 'Erkekler',
  women: 'Kadınlar',
  /** Column headers of the list of divisions. */
  columns: { division: 'Sıklet', now: 'Şu anki 1 numaramız', longest: 'En uzun dönem' },
  /** Under the name of today's No. 1. */
  standing: {
    lastYear: (year: number) => `Dövüş olan son yıl: ${year}`,
    fresh: (year: number) => `${year} yılında yeni`,
    streak: (years: number, since: number) => `Üst üste ${years} yıl, ${since} yılından beri`,
  },
  longest: (years: number, from: number, to: number) => `${years} yıl, ${from}–${to}`,
  noEra: {
    title: 'Henüz dönem yok',
    text: (years: number) => `Kimse ${years} yıl elinde tutamadı`,
  },
  note: 'Bir zaman çizgisi, sıkletin verilerimizde dövüşü olan ilk yılda başlar. Her yılı, 1 numaranın Elo puanını ve son kemer maçını kimin kazanmış olduğunu görmek için bir sıklet seç.',
  division: {
    /** `division` is the weight class: "Lightweight". */
    metaTitle: (division: string) => `UFC ${division} dönemleri: Elo'muzun 1 numarası, yıl yıl`,
    /** `longest` is who stayed on top the longest, with the years already written out ("3 years in a row, 2018 to 2020"). */
    metaDescription: (division: string, longest: { name: string; reign: string } | null) =>
      `Her yılın sonunda ${inDivision(division)} kim liderdi, son kemer maçını kazanmış olan isimle yan yana.${longest ? ` Zirvede en uzun kalan: ${longest.name}, ${longest.reign}.` : ''}`,
    /** `<eras>` links back to the list of divisions. */
    kicker: (division: string) => `<eras>Dönemler</eras> · ${division}`,
    /** The label of the menu that goes to another division. */
    menu: 'Sıklet',
    title: (division: string) => `${inDivision(division)} kim hüküm sürdü?`,
    /** The label of the list of eras, for screen readers. */
    eras: 'Dönemler',
    /** The years of an era. Must stay short. */
    span: (from: number, to: number) => `${from}–${to}`,
    asNo1: (years: number) => `1 numaramız olarak ${years} yıl`,
    /** `lead` is the most points an era's No. 1 was ahead of the No. 2, when we know it. */
    best: (elo: number, lead: number | null) =>
      `Yıl sonu en iyi Elo ${elo}${lead === null ? '' : ` · en büyük fark ${points(lead)}`}`,
    line: {
      title: 'Bütün hikâye tek satırda',
      text: 'Her yıl için bir kare. Üst sıra 1 numaramız. Alt sıra, aynı dövüşçünün sıkletin son kemer maçını da kazanmış olup olmadığını söyler.',
    },
    reigns: {
      title: 'Bütün 1 numaralar, yeniden eskiye',
      text: 'Her yıl için değil, her dövüşçü için bir satır. Her yılı görmek için bir satırı aç.',
    },
    /** Three big numbers, each followed by the end of its sentence. */
    facts: {
      agreed: {
        figure: (agreed: number, compared: number) => `${agreed} / ${compared}`,
        text: 'kemer maçı kaydı olan yıllardan bu kadarında 1 numaramız, son kemer maçını da kazanmış olan isimdi.',
      },
      lead: {
        figure: points,
        text: (first: string, second: string, year: number) =>
          `2 numaramızla en büyük fark: 1 numara ${first}, 2 numara ${second}, ${year}.`,
      },
      names: {
        figure: (fighters: number) => `${fighters} dövüşçü`,
        text: (year: number | undefined) =>
          `${year ?? ''} yılından beri bir yılı 1 numaramız olarak kapattı.`,
      },
    },
    notes: {
      no1: '<strong>1 numaramız.</strong> Son dövüşü bu sıklette ve yıl bitmeden en fazla 18 ay önce olanlar arasında, her dövüşçünün son dövüşünün hemen ardından sahip olduğu en yüksek Elo. Sıkletin en son kemer maçını kazanan, başka bir sıklette dövüştükten sonra bile burada kalır.',
      /** `<link>` goes to the page that explains our Elo. */
      title:
        "<strong>Son kemer maçı.</strong> Geçici kemerler dahil, sıkletin en son kemer maçını kim kazandıysa o. Bırakılan ya da geri alınan kemerleri takip etmiyoruz; bu yüzden o isim çoktan başka yere geçmiş biri olabilir. <link>Elo'muz nasıl çalışıyor</link>",
    },
  },
};
