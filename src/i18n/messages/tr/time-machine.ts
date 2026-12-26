import type { Messages } from '..';

/** `/rankings/time-machine`: our ranking of a division on any day of the past. */
export const timeMachine: Messages['timeMachine'] = {
  meta: {
    title: "UFC sıralaması zaman makinesi: 1993'ten beri herhangi bir gün",
    description:
      "Bir gün ve bir sıklet seç: yalnızca o güne kadarki sonuçlar bilinirken Elo'muzda zirvede kim vardı ve şimdi neredeler.",
  },
  empty: 'Zaman makinesi ilk veri aktarımından sonra çalışmaya başlar.',
  kicker: (division: string) => `Zaman makinesi · ${division}`,
  /** `day` is written out: "July 9, 2020". */
  title: (day: string) => `${day} tarihindeki sıralama`,
  lead: (first: string, points: number, second: string) =>
    points === 0
      ? `Zirvede ${first} ve ${second} aynı Elo puanına sahipti.`
      : `1 numara ${first} idi; 2 numara ${second} ile arasında ${points} puan vardı.`,
  alone: (first: string) => `Listede yalnızca ${first} vardı.`,
  /** `names` is a ready list: "Gaethje, Oliveira and Makhachev". */
  future: (names: string, count: number) =>
    count === 1
      ? `Arkasında geleceğin bir 1 numarası vardı: ${names}.`
      : `Arkasında geleceğin 1 numaraları vardı: ${names}.`,
  /** The day asked is outside the ones we have. */
  moved: (first: string, last: string) =>
    `Dövüşlerimiz ${first} ile ${last} arasında. Bu, elimizdeki en yakın gün.`,
  bar: {
    title: 'Bu tarihte 1 numaramız, yıl yıl',
    run: (name: string, from: number, to: number) =>
      from === to ? `${name}, ${from}` : `${name}, ${from}–${to}`,
  },
  days: {
    /** The label of the links and the form, for screen readers. */
    label: 'Bir gün seç',
    before: 'Bir ay önce',
    after: 'Bir ay sonra',
    any: 'Doğum günün ya da herhangi bir gün',
    go: 'Git',
  },
  divisions: 'Sıkletler',
  list: {
    title: (division: string) => `${division}, o gün`,
    columns: 'O günkü Elo, sonra bugünkü sıra',
    none: 'O günden önceki 18 ayda bu sıklette kimse dövüşmemişti.',
    rank: (rank: number) => `${rank} numara`,
    /** How many places since that day; 0 is the same place. */
    moved: (places: number) =>
      places === 0 ? 'Aynı sıra' : places > 0 ? `${places} sıra yukarı` : `${-places} sıra aşağı`,
    retired: 'Emekli',
    unranked: 'Sıralamada yok',
    lastFought: (month: string) => `Son dövüş: ${month}`,
  },
  note: (ranked: number) =>
    `Son sütun, her birinin bugün sıralamamızdaki yeridir. Liste, o günden önceki 18 ayda dövüşmüş olanları, yalnızca o ana kadar bilinen sonuçlarla sayar: bu sıklette ${ranked} dövüşçü.`,
};
