import type { Messages } from '..';

/** `/closest-fights`: the fights that split the judges the most. */
export const closest: Messages['closest'] = {
  meta: {
    title: 'UFC tarihinde puanlanmış en yakın dövüşler',
    description:
      'Hakemleri en çok rauntta bölen kararlar; her hakemin raunt raunt kimi önde gördüğüyle birlikte.',
  },
  title: 'Puanlanmış en yakın dövüşler',
  /** `alike` fights had `split` of their `rounds` rounds split. `split` equals `rounds` when it was all of them. */
  intro: (alike: number, split: number, rounds: number) => {
    const which =
      split === rounds ? `${rounds} raundun hepsinde` : `${rounds} raundun ${split} tanesinde`;
    return alike === 1
      ? `Verilerimizde hakemleri ${which} bölen tek bir dövüş var.`
      : `Verilerimizde ${alike} dövüş hakemleri ${which} böldü. Bu, yapay zekâ hakemimizin en az emin olduğu dövüş.`;
  },
  empty: 'En yakın dövüşler ilk veri aktarımından sonra burada görünecek.',
  /** `result` is a phrase from the domain with no period: "Cannonier, split decision". */
  where: (result: string, event: string, day: string) => `${result}. ${event}, ${day}.`,
  /** The name of the table of the rounds, for screen readers. */
  rounds: 'Her raundu kim kazandı',
  roundByRound: 'Raunt raunt gör',
  list: {
    rest: 'Listenin geri kalanı',
    titles: 'En yakın kemer maçları',
    /** `name` is a division or a year. */
    of: (name: string) => `En yakınlar: ${name}`,
    /** The label of the row of chips, for screen readers. */
    filter: 'Hangi dövüşler',
    all: 'Bütün dövüşler',
    titleFights: 'Kemer maçları',
    byDivision: 'Sıklete göre',
    byYear: 'Yıla göre',
    split: (split: number, rounds: number) => `${split} / ${rounds}`,
    /** Under the number above. */
    splitNote: 'raunt hakemleri böldü',
    sure: (percent: number) => `%${percent}`,
    /** Under the number above. */
    sureNote: 'yapay zekâ hakemimiz ne kadar emin',
    none: 'Verilerimizde bütün kartları olan böyle bir dövüş yok.',
  },
  note: (total: number) =>
    `Her hakemin raunt puanları ile yapay zekâ hakemimizin puanları bulunan ${total.toLocaleString('tr')} karar arasından. Önce hakemlerin farklı kazanan seçtiği raunt sayısına, sonra yapay zekâ hakemimizin ne kadar kararsız olduğuna göre sıralandı. Yakın olması yanlış olduğu anlamına gelmez.`,
};
