import { plural } from '@/core/format';
import type { Messages } from '..';

/** A division inside a sentence: "lehká váha", but "P4P, muži" stays as it is. */
const lower = (text: string) =>
  /^\p{Lu}\p{Ll}/u.test(text) ? text.charAt(0).toLowerCase() + text.slice(1) : text;

/** `/rankings` and the page of one list (`/rankings/<list>`). */
export const rankings: Messages['rankings'] = {
  meta: {
    title: 'Žebříčky UFC podle Elo: bez rozdílu vah i každá divize',
    description:
      'Kdo je opravdu nejlepší? Naše vlastní žebříčky UFC, spočítané z každého výsledku od roku 1993: bez rozdílu vah (P4P) a všechny divize.',
  },
  empty: { title: 'Žebříčky jsou na cestě', text: 'První seznamy tu budou brzy.' },
  title: 'Žebříčky',
  intro: 'Tady nikdo nehlasuje. Naše čísla vycházejí jen z výsledků: kdo koho porazil a jak.',
  /** `day` is the date of the last fight counted, already written out. */
  through: (day) => `Zápasy do ${day}`,
  howEloWorks: 'Jak funguje naše Elo',
  /** The label of the links that jump to a part of the page. */
  onThisPage: 'Na této stránce',
  poundForPound: {
    title: 'Bez rozdílu vah (P4P)',
    text: 'Nejlepší bojovníci bez ohledu na to, kolik váží. Muži a ženy se spolu neutkávají, takže každý má svůj seznam.',
    /** The label of the two buttons that pick the list. */
    list: 'Seznam',
    men: 'Muži',
    women: 'Ženy',
    /** `name` is the list: "Men's pound for pound". */
    seeAll: (fighters, name) => `Zobrazit všech ${fighters}: ${name}`,
  },
  divisions: {
    men: 'Mužské divize',
    women: 'Ženské divize',
    /** `top` is how many fighters each division shows; `day` is the date of the UFC's ranking. */
    official: (top, day) =>
      `Top ${top} z každé. Pod každým jménem je místo ve vlastním žebříčku UFC (${day}), jen pro srovnání.`,
  },
  more: {
    /** Must stay short: it is a chip. */
    chip: 'Další žebříčky',
    leagues: { title: 'Mimo UFC', note: 'Nejlepší z PFL, KSW, Oktagonu a Rizinu.' },
    countries: { title: 'Podle zemí', note: 'Kdo má nejlepší bojovníky, dnes a v historii.' },
    teams: { title: 'Podle týmů', note: 'Nejlepší gymy právě teď a kdo v nich trénuje.' },
    eras: {
      title: 'Kdo vládl které divizi',
      note: 'Naše jednička na konci každého roku a vedle ní titulové zápasy.',
    },
    timeMachine: {
      title: 'Žebříček v kterýkoli den',
      note: 'Vyberte den od roku 1993 a uvidíte, kdo byl nahoře.',
    },
  },
  elo: {
    text: 'Vyhrajete a číslo jde nahoru. Porazíte někoho silného a jde nahoru víc. Počítá se i to, jak vyhrajete a jak dlouho jste byli pryč.',
    link: 'Přečíst celé vysvětlení',
  },
  list: {
    /** `name` is the list: "Lightweight", "Men's pound for pound". */
    metaTitle: (name) => `Žebříček UFC podle Elo: ${lower(name)}`,
    /** `names` are the first three of the list; `more` is how many come after them. */
    metaDescription: (names, more) =>
      `Náš vlastní žebříček, jen z výsledků: ${names.join(', ')} ${plural('cs', more, { one: 'a 1 další', few: `a další ${more}`, other: `a dalších ${more}` })}.`,
    all: 'Všechny žebříčky',
    /** `<link>` goes to the page that explains our Elo. */
    intro: (fighters, day) =>
      `${fighters} ${plural('cs', fighters, { one: 'bojovník', few: 'bojovníci', other: 'bojovníků' })}, seřazeno podle našeho Elo. Zápasy do ${day}. <link>Jak to funguje</link>`,
    /** The label of the links to every other list. */
    lists: 'Žebříčky',
    official: (day) =>
      `Žebříček UFC je ten, který UFC zveřejnila ${day}. Ukazujeme ho pro srovnání; naše čísla nemění.`,
  },
};
