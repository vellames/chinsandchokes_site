import { plural } from '@/core/format';
import type { Messages } from '..';

const points = (n: number) => `${n} ${plural('cs', n, { one: 'bod', few: 'body', other: 'bodů' })}`;
const guesses = (n: number) =>
  `${n} ${plural('cs', n, { one: 'pokus', few: 'pokusy', other: 'pokusů' })}`;

/**
 * The words of the client components ('use client'). They travel to the browser, so this stays small:
 * a client component reads it with `useT` from `@/i18n/client`, and nothing else belongs here.
 */
export const client: Messages['client'] = {
  theme: {
    group: 'Vzhled',
    system: 'Podle systému',
    light: 'Světlý',
    dark: 'Tmavý',
    lightTheme: 'Světlý vzhled',
    darkTheme: 'Tmavý vzhled',
  },
  language: 'Jazyk',
  error: {
    kicker: 'Něco se pokazilo',
    title: 'Rozhodčí přerušil boj',
    text: 'Stránku se nepodařilo načíst. Zkuste to za chvíli znovu.',
    retry: 'Zkusit znovu',
  },
  peakQuestion: {
    /** Under a name, after the pick. `when` is a ready phrase: "after UFC 254, Oct 24, 2020". */
    peak: (peak: number, when: string) => `Vrchol ${peak}, ${when}`,
    /** `right`: the reader picked the one with the higher peak. `points` is how far apart the peaks are. */
    verdict: (right: boolean, name: string, apart: number) =>
      `${right ? 'Správně' : 'Tentokrát ne'}. ${name} má vrchol o ${points(apart)} výš.`,
    sideBySide: 'Porovnat je vedle sebe',
  },
  eloChart: {
    /** What a screen reader says of the chart. */
    label: (name: string) =>
      `${name}: Elo po každém zápase. Šipkami vlevo a vpravo projdete graf zápas po zápase.`,
    /** Read aloud for the picked fight. `result` ("Win"), `change` ("+12") and `day` come ready. */
    announce: (point: {
      day: string;
      result: string;
      opponent: string;
      elo: number;
      change: string;
    }) =>
      `${point.day}: ${point.result}, soupeř ${point.opponent}, Elo ${point.elo}, ${point.change}`,
    /** Title of the panel: "Win vs. Islam Makhachev". */
    versus: (result: string, opponent: string) => `${result} vs. ${opponent}`,
    /** What the opponent was worth on the way in. */
    opponentElo: (elo: number) => `Elo ${elo} ten večer`,
    /** Next to the change of the night: "+12 to Elo 1650". */
    toElo: (elo: number) => `na Elo ${elo}`,
    roundByRound: 'Kolo po kole',
    /** The three below are the legend of the dots: keep them short. */
    won: 'Výhra',
    lostOrDrew: 'Prohra nebo remíza',
    titleWon: 'Vyhraný titulový zápas',
  },
  careerFilter: {
    /** Names the group of buttons that pick which fights are listed. */
    show: 'Zobrazit',
    /** What a screen reader says of a button: "UFC, 12 fights". */
    option: (label: string, count: number) =>
      `${label}, ${count.toLocaleString('cs')} ${plural('cs', count, { one: 'zápas', few: 'zápasy', other: 'zápasů' })}`,
  },
  roundExplorer: {
    choose: 'Vyberte kolo',
    round: (number: number) => `${number}. kolo`,
    /** The tab itself: as short as it gets. */
    tab: (number: number) => `K${number}`,
  },
  daily: {
    title: 'Kdo je tenhle bojovník?',
    intro:
      'Šest pokusů. Limetková znamená trefu. Šipka říká, jestli je správná odpověď výš, nebo níž.',
    /** The title once it is over. */
    solved: (count: number) =>
      `Uhodnuto na ${['první', 'druhý', 'třetí', 'čtvrtý', 'pátý', 'šestý'][count - 1] ?? `${count}.`} pokus`,
    lost: (name: string) => `Správná odpověď: ${name}`,
    /** What a screen reader says of the blurred drawing. */
    picture: 'Rozmazaná kresba bojovníka dne',
    sharper: 'Po každém pokusu se kresba zaostří.',
    field: 'Zadejte jméno bojovníka',
    submit: 'Hádat',
    left: (count: number) =>
      plural('cs', count, {
        one: `Zbývá ${count} pokus`,
        few: `Zbývají ${count} pokusy`,
        other: `Zbývá ${count} pokusů`,
      }),
    unknown: (name: string) => `Bojovníka „${name}“ neznáme. Vyberte někoho ze seznamu.`,
    repeated: (name: string) => `${name}: tenhle tip už padl.`,
    failed: 'Tohle neprošlo. Zkuste to znovu.',
    /** The name of the list, for screen readers. */
    yourGuesses: 'Vaše pokusy',
    guess: (number: number) => `${number}. pokus`,
    /** Read aloud in a square: which way the answer is. */
    higher: 'správná odpověď je výš',
    lower: 'správná odpověď je níž',
    right: 'správně',
    wrong: 'špatně',
    seeFights: 'Zobrazit všechny zápasy',
    card: 'Vaše kartička ke sdílení. Jméno neprozradí.',
    share: 'Sdílet kartičku',
    copied: 'Kartička zkopírována',
    /** The first line of the shared card: "Fighter of the day, Dec 25, 2026: 4/6". `score` is "4" or "X". */
    shared: (day: string, score: string) => `Bojovník dne, ${day}: ${score}/6`,
    next: (hours: number, minutes: number) => `Další bojovník za ${hours} h ${minutes} min`,
    run: 'Vaše série',
    inARow: 'Dní v řadě',
    solvedOf: 'Uhodnuto',
    ofPlayed: (solved: number, played: number) =>
      `${solved} ${[2, 3, 4, 6, 7, 13, 14, 16, 17].includes(played) || /^([3467]\d|[1-467]\d\d)$/.test(String(played)) ? 'ze' : 'z'} ${played}`,
    best: 'Nejlepší',
    guesses,
    note: 'Ukládá se jen v tomto prohlížeči. Bez účtu. Nový bojovník každý den o půlnoci východního času USA (ET).',
  },
  shareBar: {
    send: 'Poslat kamarádovi',
    /** Stands in the button for two seconds after the link is copied. */
    copied: 'Odkaz zkopírován',
  },
};
