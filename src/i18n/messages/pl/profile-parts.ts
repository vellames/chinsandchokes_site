import { plural } from '@/core/format';
import type { Messages } from '..';

const capitalize = (text: string) => text.charAt(0).toUpperCase() + text.slice(1);

/** A division inside a sentence: "waga lekka", but "P4P mężczyzn" stays as it is. */
const lower = (text: string) =>
  /^[A-ZĆŁŚŹŻ][a-ząćęłńóśźż]/.test(text) ? text.charAt(0).toLowerCase() + text.slice(1) : text;

/** The parts of a fighter's page, of a comparison, of a division's eras and of a story. */
export const profileParts: Messages['profileParts'] = {
  /** Words that more than one part shows. */
  shared: {
    /** Under the big number of a fighter; lowercase because it follows the number. */
    ourElo: 'nasze Elo',
    highestElo: 'Najwyższe Elo',
    ourRanking: 'Nasz ranking',
    /** A place in a ranking. */
    rank: (rank) => `Nr ${rank}`,
    /** A place in our ranking of a division: "Nr 3 (waga lekka)". */
    rankAt: (rank, division) => `Nr ${rank} (${lower(division)})`,
    notRanked: 'Poza rankingiem',
    /** The label of a record in one promotion: "W UFC". */
    inPromotion: (promotion) => `W ${promotion}`,
    born: 'Data urodzenia',
    height: 'Wzrost',
    reach: 'Zasięg',
    stance: 'Pozycja',
    /** A reach, in inches. */
    inches: (inches) => `${inches}″`,
    /** `whole` is already rounded: 45 for 45%. */
    percent: (whole) => `${whole}%`,
    /** How a fight ended, as the name of a row or the start of a line. */
    methods: {
      decision: 'Decyzja',
      koTko: 'KO/TKO',
      submission: 'Poddanie',
      disqualification: 'Dyskwalifikacja',
    },
    averageFight: 'W przeciętnej walce',
    /** The fighter with the highest Elo of a division. A column header and the name of a row. */
    ourNo1: 'Nasz nr 1',
    /** Who had won the most recent title fight. A column header and the name of a row. */
    lastTitleFight: 'Ostatnia walka o pas',
    /** Between the two names of a matchup. */
    versus: 'vs.',
  },
  careerList: {
    /** Column headers. */
    opponent: 'Rywal',
    howAndWhere: 'Jak i gdzie',
    points: 'Punkty',
    eloAfter: 'Elo po walce',
    /** Under the opponent's name: the Elo the opponent had going in. */
    opponentElo: (elo) => `Elo ${elo} tamtego wieczoru`,
    /** A badge on a title fight: keep it short. */
    title: 'O pas',
    /** A kind of decision as the domain names it ("niejednogłośna decyzja"), as the start of a line. */
    decision: (name) => capitalize(name),
    /**
     * "Poddanie, runda 2, 3:41", "Runda 3", "Niejednogłośna decyzja". `method` is already in the reader's
     * language, `round` is null when the fight went the distance and `time` is the clock of the last round.
     */
    ending: (method, round, time) => {
      const when =
        round === null
          ? null
          : `${method ? 'runda' : 'Runda'} ${round}${time === null ? '' : `, ${time}`}`;
      return [method, when].filter(Boolean).join(', ');
    },
    /** The event and the day of a fight; some old fights have no event. */
    where: (event, day) => (event ? `${event}, ${day}` : day),
    /** `<card>` wraps our AI judge's card: "Chimaev 48–47". */
    aiJudge: (card) => `Nasz sędzia AI: <card>${card}</card>`,
    /** A badge: our AI judge and the official judges picked different winners. */
    differentWinner: 'Inny zwycięzca',
    /** `teams` are the gyms of the fighter in the year of the fight. */
    trainedAt: (name, teams) => `${name}, klub w tamtym czasie: ${teams.join(', ')}`,
    /**
     * Read right after the points won or lost. `<sr>` is only for screen readers, `<elo>` is the number shown.
     */
    eloChange: (before, after) => `<sr>, z ${before} na </sr><elo>${after}</elo>`,
    /** Points that moved with no fight, before the next row: "−12 przed następną". */
    beforeNext: (change) => `${change} przed następną`,
    /** Opens the reason for the points: "Dlaczego +45". `<sr>` is only for screen readers. */
    why: (change, opponent) => `Dlaczego ${change}<sr>, rywal: ${opponent}</sr>`,
    /** Links to the page of the fight: with the rounds, or without them. */
    roundByRound: 'Runda po rundzie',
    seeFight: 'Zobacz walkę',
    /** What a screen reader says for one of the two links above. */
    linkLabel: (link, opponent, day) => `${link}: ${opponent}, ${day}`,
  },
  compareForm: {
    first: 'Pierwszy zawodnik',
    second: 'Drugi zawodnik',
    submit: 'Porównaj',
  },
  eraTimeline: {
    /** On a phone the two rows of squares have no names next to them. */
    rows: 'Górny rząd: nasz nr 1. Dolny rząd: ostatnia walka o pas.',
  },
  fighterCareer: {
    /** The result of a night, in the panel of the chart. */
    results: {
      win: 'Wygrana',
      loss: 'Porażka',
      draw: 'Remis',
      noContest: 'Walka uznana za nieodbytą',
    },
    /**
     * A shaded stretch of the chart: "Pas, waga lekka: 1 cze 2024 – 28 cze 2025", or "..., od 9 maj 2026"
     * while nobody else has won a title fight there. Never "champion from X to Y".
     */
    titleStretch: (division, from, to) =>
      `Pas, ${lower(division)}: ${to ? `${from} – ${to}` : `od ${from}`}`,
    chartIntro: 'Nasze Elo tuż po każdej walce. Wybierz punkt, żeby zobaczyć tamten wieczór.',
    mostWon: 'Najwięcej zdobytych punktów',
    mostLost: 'Najwięcej straconych punktów',
    /** Under the most points won or lost: who it was against and when. */
    against: (opponent, day) => `vs. ${opponent}, ${day}`,
    shaded:
      'Zacieniowane: od wygranej walki o pas do chwili, gdy ktoś inny wygrał taką walkę w tej kategorii. Pasów zwakowanych ani odebranych nie ma w naszych danych.',
    bestWins: 'Najlepsze wygrane',
    bestWinsIntro: (name) =>
      `Najmocniejsi rywale, których ma na rozkładzie ${name}, według Elo, jakie mieli tamtego wieczoru.`,
    /** `how` is how the fight ended, already in the reader's language. */
    win: (how, day) => `${how}, ${day}`,
    /** Under the Elo of a beaten opponent; short. */
    eloThatNight: 'Elo tamtego wieczoru',
  },
  fighterHeader: {
    /** `<sr>` is only for screen readers: it says how to read "27–1–1". */
    record: (draws) => `Bilans<sr>, najpierw wygrane${draws ? ', a na końcu remisy' : ''}</sr>`,
    /** The label of the last results, as squares. */
    lastFights: (count) => `Ostatnie ${count}`,
    teams: (count) => (count > 1 ? 'Kluby' : 'Klub'),
    /** The highest Elo and the day of it; no day while today's number is the highest. */
    peak: (elo, day) => (day ? `${elo}, ${day}` : String(elo)),
  },
  fighterNumbers: {
    /** Each of these goes under a big number. */
    landed: 'celnych znaczących uderzeń na minutę',
    ofThrown: (percent) => `${percent}% wyprowadzonych`,
    absorbed: 'przyjętych znaczących uderzeń na minutę',
    takedowns: 'obaleń na 15 minut',
    ofTried: (percent) => `${percent}% prób`,
    /** Under a percentage: "45% czasu z kontrolą nad rywalem". */
    control: 'czasu z kontrolą nad rywalem',
    intro: (minutes) =>
      `Z ${minutes} minut walk w tym serwisie. Znaczące uderzenie to każde uderzenie z dystansu oraz mocne uderzenia w zwarciu i w parterze.`,
    endings: 'Jak kończyły się walki',
    /** Column headers. */
    method: 'Sposób',
    won: 'Wygrane',
    lost: 'Przegrane',
    legend: 'Limonkowy: wygrane. Kontur: przegrane. Tylko walki z tego serwisu.',
    agreement: (same, decisions) =>
      `Nasz sędzia AI wskazał tego samego zwycięzcę co oficjalni sędziowie w <b>${same} z ${decisions}</b> decyzji.`,
  },
  fighterMap: {
    /** Follows "51% of the time in control of the opponent". */
    title: 'Gdzie dochodzi do tej kontroli',
    more: (name) => `Walki, które toczy ${name}, trafiają do parteru częściej niż u większości.`,
    less: (name) => `Walki, które toczy ${name}, trafiają do parteru rzadziej niż u większości.`,
    same: (name) =>
      `Walki, które toczy ${name}, trafiają do parteru mniej więcej tak często jak u innych.`,
    /** Times are written out: "7:39". */
    controls: (name, time, average) =>
      `W 15-minutowej walce ${name} ma kontrolę przez ${time}. Przeciętny zawodnik: ${average}.`,
    /** What a screen reader calls the three blocks. */
    places: 'Gdzie toczą się walki',
    percent: (share) => `${share}%`,
    /** One word each, under a percentage. */
    place: { distance: 'Dystans', clinch: 'Klincz', ground: 'Parter' },
    averagePlaces: (distance, clinch, ground) =>
      `Przeciętny zawodnik: ${distance}% w dystansie, ${clinch}% w klinczu, ${ground}% w parterze.`,
    byPosition: 'Czas kontroli według pozycji',
    position: {
      halfGuard: 'Półgarda',
      back: 'Plecy',
      guard: 'Garda',
      side: 'Pozycja boczna',
      mount: 'Dosiad',
      ground: 'Inne pozycje w parterze',
      clinch: 'Klincz',
    },
    positionNote: 'Minuty na 15 minut walki. Kreska oznacza przeciętnego zawodnika.',
    strikes: 'Gdzie trafiają znaczące uderzenia',
    target: { head: 'Głowa', body: 'Korpus', leg: 'Nogi' },
    /** `value` is a time or a percentage. */
    average: (value) => `Przeciętny zawodnik: ${value}`,
    alike: (name) => `Kto walczy jak ${name}?`,
    closestStar: (name) => `Wśród gwiazd najbliżej jest ${name}`,
    closest: (name) => `Najbliżej jest ${name}`,
  },
  matchupHeader: {
    /** Two fighters of different divisions. */
    divisions: (a, b) => `${a} vs. ${b}`,
    /** Two ranked fighters of one division. */
    ranked: (division, a, b) => `${division} · nr ${a} vs. nr ${b} w naszym rankingu`,
    /** Under a name: "Nr 3 (waga lekka)", "Poza rankingiem (waga lekka)", "Poza rankingiem". */
    place: (rank, division) =>
      [rank ? `Nr ${rank}` : 'Poza rankingiem', division && `(${lower(division)})`]
        .filter(Boolean)
        .join(' '),
    compareOthers: 'Porównaj inną parę',
    favors: 'Kto jest faworytem według naszego Elo',
    /** Read after the chance ("62%"). `<sr>` is only for screen readers. */
    side: (name, elo) => `<sr>szansa: </sr>${name}, Elo ${elo}`,
  },
  namedFighters: {
    title: (count) => (count === 1 ? 'Zawodnik z tego artykułu' : 'Zawodnicy z tego artykułu'),
    ranked: (rank, division, champion) =>
      `${champion ? 'Pas UFC. ' : ''}Nr ${rank} (${lower(division)}) w naszym rankingu`,
    /** For a fighter we don't rank: what the link opens. */
    unranked: 'Bilans i wszystkie walki',
  },
  reignList: {
    /** Column headers. */
    years: 'Lata',
    bestElo: 'Najlepsze Elo',
    widestLead: 'Największa przewaga',
    /** On a phone the headers go in the row; this one comes before the sentence about the title fight. */
    lastTitleFightLabel: 'Ostatnia walka o pas:',
    /** What a screen reader calls the list. */
    label: (division) => `${division}: każdy nr 1`,
    yearCount: (years) =>
      `${years} ${plural('pl', years, { one: 'rok', few: 'lata', many: 'lat', other: 'lat' })}`,
    points: (points) =>
      `${points} ${plural('pl', points, { one: 'punkt', few: 'punkty', many: 'punktów', other: 'punktów' })}`,
    /** A badge on three years or more as our No. 1; short. */
    era: 'Era',
    /** The years of a spell as our No. 1, in words. */
    span: (from, to) => (from === to ? String(from) : `${from}–${to}`),
    /** What a screen reader says for the row that opens. `span` comes from `span` above. */
    show: (name, span) => `Pokaż każdy rok: ${name}, ${span}`,
    /** What a screen reader calls the table of the years. */
    yearByYear: (name, span) => `${name}, ${span}, rok po roku`,
    year: 'Rok',
    elo: 'Elo',
    lead: 'Przewaga nad naszym nr 2',
    endOf: (year) => `Koniec ${year} r.`,
    noTitleFight: 'Jeszcze bez walki o pas',
    /** Our No. 1 was also the last to win a title fight. */
    sameFighter: 'Ta sama osoba',
  },
  searchSkeleton: {
    /** What a screen reader says while a list loads. */
    fights: 'Wczytywanie walk',
    fighters: 'Wczytywanie zawodników',
  },
  sideBySide: {
    title: 'Zestawienie',
    intro: (a, b) =>
      `${a} po lewej, ${b} po prawej. Limonkowy kolor oznacza lepszą liczbę tam, gdzie któraś jest lepsza.`,
    /** A fact we don't have. */
    unknown: 'Brak danych',
    /** The name of a group of rows, and of its first row. */
    ourElo: 'Nasze Elo',
    ufcRanking: 'Ranking UFC',
    ufcRankingHint: 'Dla porównania. Nigdy nie wpływa na nasze Elo.',
    /** The value of the "UFC ranking" row for a fighter outside the UFC's top 15. */
    notRankedByUfc: 'Poza rankingiem',
    record: 'Bilans',
    proRecord: 'Bilans zawodowy',
    body: 'Warunki fizyczne',
    bodyNote: 'Tu nie ma lepiej ani gorzej',
    averageNote: 'Walki UFC, Contender Series i Road to UFC z tego serwisu',
    landed: 'Celne znaczące uderzenia na minutę',
    moreIsBetter: 'Więcej znaczy lepiej',
    absorbed: 'Przyjęte znaczące uderzenia na minutę',
    fewerIsBetter: 'Mniej znaczy lepiej',
    accuracy: 'Znaczące uderzenia, które trafiają',
    ofThrown: 'Z wyprowadzonych',
    takedowns: 'Obalenia na 15 minut',
    control: 'Czas kontroli',
    ofFight: 'Czasu walki',
  },
  sourcesBox: {
    title: 'Skąd to wiemy',
  },
};
