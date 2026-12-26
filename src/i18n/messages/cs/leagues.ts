import type { Messages } from '..';

const number = (value: number) => value.toLocaleString('cs');

/** `/leagues` and the page of one promotion (`/leagues/<promotion>`). */
export const leagues: Messages['leagues'] = {
  meta: {
    title: 'Kdo je nejlepší mimo UFC? Žebříčky PFL, KSW, Oktagon a Rizin',
    description:
      'Naše vlastní žebříčky pro PFL, KSW, Oktagon a Rizin, divizi po divizi, jen z výsledků.',
  },
  empty: { title: 'Žebříčky jsou na cestě', text: 'První seznamy tu budou brzy.' },
  /** The way back to the UFC rankings. */
  ufc: 'Žebříčky UFC',
  title: 'Mimo UFC',
  /** `day` is the date of the last fight counted, already written out. */
  intro: (day) =>
    `Kdo je nejlepší v PFL, KSW, Oktagonu a Rizinu? Stejné Elo jako v našich žebříčcích UFC, jen z výsledků. Zápasy do ${day}.`,
  /** The label of the links to each promotion. */
  promotions: 'Organizace',
  /** The test of the ranking on the promotion's own fights. */
  tested: (percent, fights, since) =>
    `Od roku ${since} vyhrál bojovník, kterého naše Elo favorizovalo, ${percent}\u00a0% zápasů (z celkem ${number(fights)}).`,
  /** The title of the list of leaders. */
  leaders: (name) => `${name}: jednička každé divize`,
  seeAll: (name) => `Zobrazit žebříčky ${name}`,
  how: {
    title: 'Kdo se do nich dostane',
    who: 'Bojovník potřebuje dva zápasy v organizaci, poslední z nich v uplynulých 18 měsících, a žádný pozdější zápas jinde, o kterém víme. Divize takových bojovníků potřebuje pět.',
    missing:
      'Čísla jsme testovali na minulých zápasech, jen s tím, co se stalo před každým z nich. Někdo, kdo právě ukončil kariéru nebo změnil organizaci, může v seznamu ještě být.',
    link: 'Jak funguje naše Elo',
  },
  /** The page of one promotion. */
  league: {
    metaTitle: (name) => `Žebříčky ${name} podle Elo`,
    metaDescription: (name, divisions) =>
      `Nejlepší bojovníci ${name} ${[2, 3, 4, 12, 13, 14].includes(divisions) ? 've' : 'v'} ${divisions} divizích podle našeho Elo: jen z výsledků, s odchylkou u každého čísla.`,
    all: 'Všechny organizace',
    title: (name) => `Žebříčky ${name}`,
    intro: (name, day) =>
      `Top 10 každé divize podle našeho Elo. Počítá každý profesionální zápas, o kterém víme, nejen ty v ${name}. Zápasy do ${day}.`,
    /** `points` is the usual margin of the promotion, in Elo points. */
    margin: (points) =>
      `Číslo pod každým Elo je jeho odchylka. Ve dvou případech ze tří by skutečná úroveň měla ležet uvnitř ní. Tady bývá kolem ±${points}, takže sousedé v seznamu jsou si často příliš blízko, než aby se dalo říct, kdo je výš.`,
    note: 'Bilance počítá jen zápasy v této organizaci. Stránka bojovníka, který zápasil v UFC, ukazuje Elo po posledním zápase v UFC, takže to číslo se může lišit.',
  },
  table: {
    fighter: 'Bojovník',
    elo: 'Naše Elo',
    /** `record` is wins and losses in this promotion: "8-0". */
    record: (record, day) => `${record} tady, poslední zápas ${day}`,
  },
};
