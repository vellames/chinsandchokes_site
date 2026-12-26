import { formatNumber, plural } from '@/core/format';
import type { Messages } from '..';

const number = (value: number) => formatNumber(value, 'pl');
const list = (items: readonly string[]) => items.join(', ');

/** "1 punkt", "2 punkty", "5 punktów". */
const points = (n: number) =>
  `${n} ${plural('pl', n, { one: 'punkt', few: 'punkty', many: 'punktów', other: 'punktów' })}`;

/** A division inside a sentence: "waga lekka", but "P4P mężczyzn" stays as it is. */
const lower = (text: string) =>
  /^[A-ZĆŁŚŹŻ][a-ząćęłńóśźż]/.test(text) ? text.charAt(0).toLowerCase() + text.slice(1) : text;

/** The blocks of the fight, ranking, country and team pages: tables, lists of fights and the small lines under them. */
export const fightParts: Messages['fightParts'] = {
  /** Words more than one block uses. */
  common: {
    ourElo: 'Nasze Elo',
    ourAiJudge: 'Nasz sędzia AI',
    latestFights: 'Ostatnie walki',
    round: (round) => `Runda ${round}`,
    /** The round in a narrow column: keep it to two or three characters. */
    roundShort: (round) => `R${round}`,
    percent: (value) => `${value}%`,
    /** A fighter's place in our ranking of a division: "Nr 3 (waga lekka)". */
    rankAt: (rank, division) => `Nr ${rank} (${lower(division)})`,
    /** A part of a whole: "3 of 7" takedowns, "1:20 of 5:00" on the ground. */
    of: (part, whole) => `${part} z ${whole}`,
    /** The link that opens the rest of a list. */
    showOther: (count) => `Pokaż pozostałe (${count})`,
    /** How a fight ended, as a row or column header. */
    methods: {
      ko_tko: 'KO/TKO',
      submission: 'Poddanie',
      decision: 'Decyzja',
      dq: 'Dyskwalifikacja',
    },
    /** The stats of a fight or a round, as row headers. */
    stats: {
      head: 'Uderzenia na głowę',
      body: 'Uderzenia na korpus',
      leg: 'Uderzenia na nogi',
      takedowns: 'Obalenia',
    },
  },
  divisionTop: {
    /** For screen readers, on the "All" link. */
    fullRanking: (division) => `Pełny ranking: ${lower(division)}`,
    all: 'Wszyscy',
    /** `<b>` wraps the Elo points between the first and the second of the division. */
    leadsBy: (lead) => `Przewaga nr 1: <b>${lead}</b>`,
  },
  endingBars: {
    /** Column header: how many fights. */
    fights: 'Walki',
    /** Column header: the share of fights that went to the judges. Keep it short. */
    decisions: 'Sędziowie',
  },
  eventList: {
    byYear: 'Gale według lat',
  },
  fightElo: {
    title: 'Co ta walka zrobiła z naszym Elo',
    /** `<link>` wraps the words that link to the page about the method. */
    intro:
      'Zaskakujący wynik rusza liczbą bardziej, wyraźna wygrana też. <link>Jak to działa</link>',
    /** The Elo before and after the fight. */
    fromTo: (before, after) => `z ${before} na ${after}`,
    wholeNight: 'Tamtego wieczoru była więcej niż jedna walka, więc to zmiana za cały wieczór.',
  },
  fightList: {
    /** The top line of a fight: "Lightweight title. Submission in round 2". `how` already starts with a capital. */
    heading: (division, isTitle, how) => `${division}${isTitle ? ', walka o pas' : ''}. ${how}`,
    /** The night of the fight: the name of the event and its day. */
    eventOn: (event, day) => `${event}, ${day}`,
    /** `<b>` wraps our AI judge's card: "Chimaev 48–47". */
    aiCard: (card) => `Nasz sędzia AI: <b>${card}</b>`,
    /** A badge: our AI judge had the other fighter winning. Keep it short. */
    differentWinner: 'Inny zwycięzca',
  },
  fightResults: {
    official: 'Oficjalny wynik',
    wins: (name) => `Wygrywa ${name}`,
    /** How it ended, with the judges' totals when there are any: "Unanimous decision: 30–27, 29–28, 29–28". */
    ended: (how, totals) => (totals ? `${how}: ${totals}` : how),
    /** Our AI judge's card of a fight that ended before the last bell. */
    aiWhenItEnded: 'Nasz sędzia AI w chwili zakończenia',
    /** `close` when our AI judge was under 60% sure of the round. */
    closest: (percent, close) =>
      `Najbardziej wyrównana runda: pewność ${close ? 'tylko ' : ''}${percent}%`,
  },
  fightStrip: {
    /** Who our AI judge gave the round to and how sure it was; `judgesHad` is the other fighter when most judges picked them. */
    lean: (name, percent, judgesHad) =>
      `${name}, pewność ${percent}%${judgesHad ? `. Większość sędziów: ${judgesHad}` : ''}`,
  },
  fightTotals: {
    /** For screen readers: the header of the column with the names of the stats. */
    stat: 'Statystyka',
    significant: 'Znaczące uderzenia',
    knockdowns: 'Nokdauny',
    submissionAttempts: 'Próby poddań',
    control: 'Czas kontroli',
    groundTime: 'Czas w parterze',
  },
  groupIndex: {
    intro: 'Z liczbą zawodników, których mamy w serwisie.',
  },
  /** The page of one country or one team. The facts at the top are a big value over a small label. */
  groupView: {
    allCountries: 'Wszystkie kraje',
    allTeams: 'Wszystkie kluby',
    /** A big value: the place in our table of countries or teams. */
    place: (place) => `Nr ${place}`,
    /** The label under the place: "Nr 3" + "wśród krajów dziś (40 punktów)". */
    countryToday: (total) => `wśród krajów dziś (${points(total)})`,
    teamToday: (total) => `wśród klubów dziś (${points(total)})`,
    /** The label under a percentage. */
    fightsWon: 'wygranych walk',
    /** The label under a record such as "120–80–2". */
    winsAndLosses: (draws) => `wygrane i porażki${draws ? ', remisy na końcu' : ''}`,
    /** The label under the record in title fights. */
    titleFights: 'w walkach o pas',
    /** The label under a number of fighters. */
    inTop: (top) => `w naszym top ${top} którejś kategorii`,
    amongBest: (men, women) =>
      `wśród ${men} najlepszych mężczyzn i ${women} najlepszych kobiet w historii`,
    /** The label under the number of fighters the site has for the country or team. */
    fighters: (count) =>
      plural('pl', count, {
        one: 'zawodnik w serwisie',
        few: 'zawodników w serwisie',
        many: 'zawodników w serwisie',
        other: 'zawodników w serwisie',
      }),
    recordNote:
      'Bilans liczy tylko walki, przy których wiemy, że zawodnik trenował tutaj. Pozostałe liczby biorą ostatni klub podany przy każdym zawodniku.',
    noRecordNote:
      'Nie wiemy, w których latach zawodnicy trenowali tutaj, więc nie ma bilansu. Listy biorą ostatni klub podany przy każdym zawodniku.',
    rankedToday: 'W rankingu dziś',
    /** `name` is the country or the team. */
    nobodyRanked: (name) => `${name}: nikogo nie ma teraz w naszych rankingach.`,
    /** `through` is the day of the latest fight counted, when we know it. */
    activeByElo: (through) =>
      `Aktywni zawodnicy UFC według naszego Elo${through ? `, stan po walkach do: ${through}` : ''}.`,
    bestEver: 'Najlepsi w historii',
    everyone: 'Wszyscy wymienieni tutaj',
    /** `team` adds that the best night may not have been at this gym. */
    byPeak: (team) =>
      `Według najwyższego Elo, jakie każdy zawodnik osiągnął tuż po walce. Liczą się wszyscy, aktywni i nieaktywni${team ? ', nawet jeśli ten wieczór wypadł przed przyjściem do tego klubu albo po odejściu z niego' : ''}.`,
    /** The title of a list; `<count>` wraps how many fighters it has. */
    men: (count) => `Mężczyźni <count>(${number(count)})</count>`,
    women: (count) => `Kobiety <count>(${number(count)})</count>`,
    showTop: (count) => `Pokaż top ${count}`,
    showAll: (count) => `Pokaż wszystkich (${count})`,
    /** Where a fighter reached the highest Elo: the event and its day. */
    afterEvent: (event, day) => `Po gali ${event}, ${day}`,
  },
  latestFights: {
    /** The title of one fighter's column. */
    recentFirst: (name) => `${name}, od najnowszej walki`,
    none: 'Brak walk w naszych danych.',
    /** One fight of the column's fighter, by its result; `name` is the opponent. */
    against: {
      win: (name) => `Wygrana, rywal: ${name}`,
      loss: (name) => `Porażka, rywal: ${name}`,
      draw: (name) => `Remis, rywal: ${name}`,
      no_contest: (name) => `Walka uznana za nieodbytą, rywal: ${name}`,
    },
    /** A badge on a title fight. */
    title: 'O pas',
  },
  /** The column headers of a ranking. */
  rankingList: {
    ourRanking: 'Nasz ranking',
    ufcRanking: 'Ranking UFC',
    lastFight: 'Ostatnia walka',
    /** One header over two columns: the change of the last fight and the line of the last three years. */
    lastFightAndYears: 'Ostatnia walka, ostatnie 3 lata',
    notInTop: 'Poza top 15 UFC',
  },
  roundPanel: {
    control: 'Kontrola',
    /**
     * `<b>` wraps who got the round (`name` is null when it was even). `factors` are the stats that weighed
     * the most, as the data names them.
     */
    aiVerdict: (name, percent, factors) =>
      `Nasz sędzia AI: <b>${name ?? 'remis'}</b>, pewność ${percent}%.${factors.length > 0 ? ` Co zaważyło najbardziej: ${list(factors)}.` : ''}`,
    cutShort: 'Sędziowie punktują tylko rundy, które dobiegły końca, więc ta nie ma oceny.',
    notScored:
      'Nasz sędzia AI nie punktował tej rundy. Potrzebuje pełnych statystyk i pięciominutowych rund według dzisiejszych zasad.',
    /** For screen readers, before a fighter's number in a stat: "Silva: 12". Keep the space at the end. */
    of: (name) => `${name}: `,
  },
  /** When each fighter tried a takedown in a round. */
  takedownTimeline: {
    title: 'Próby obaleń, minuta po minucie',
    /** The key of the chart: a takedown that worked and one that didn't. */
    landed: 'Udane',
    stopped: 'Zatrzymane',
    /** Under a fighter's name: how many of their attempts worked. */
    tally: (landed, tried) => `Udane: ${landed} z ${tried}`,
    /** Under the name of a fighter who never tried one. */
    noAttempts: 'Bez prób',
    /** The key of the part of the round that was never fought. `time` is a clock: "2:30". */
    endedAt: (time) => `Walka skończyła się w ${time}`,
    /** The tooltip of one takedown attempt: the time in the round, who tried, and if it worked. */
    attemptTitle: (time, name, landed) => `${time} ${name}, ${landed ? 'udane' : 'zatrzymane'}`,
    /** The same for screen readers. */
    attempt: (time, name, landed) => `${time}: ${name}, ${landed ? 'udane' : 'zatrzymane'}`,
  },
  scorecards: {
    /** A round or a card that no fighter won. */
    even: 'Remis',
    /** Column header: the name of the judge. */
    judge: 'Sędzia',
    total: 'Suma',
    /** Row header: how sure our AI judge was of each round. */
    howSure: 'Jak bardzo jest pewny',
  },
  teamFights: {
    title: 'Jak poszły walki klubu',
    /** `first` and `last` are years; `team` is the name of the gym. */
    intro: (total, first, last, team) =>
      `${number(total)} ${plural('pl', total, { one: 'walka', few: 'walki', many: 'walk', other: 'walk' })} z lat ${first}–${last}, tylko te, przy których wiemy, że zawodnik trenował wtedy w ${team}.`,
    howTheyEnded: 'Jak się kończyły',
    /** For screen readers: the header of the column with the ways a fight ends. */
    method: 'Sposób',
    won: 'Wygrane',
    lost: 'Przegrane',
    runsHigh:
      'Nie przy każdej walce znamy klub, a znamy go częściej u sławnych zawodników, którzy wygrywają nieco częściej. Dlatego te liczby są trochę zawyżone. Zawodnik, który trenował w dwóch klubach, liczy się dla obu.',
    biggestWins: 'Największe wygrane',
    byOpponentElo: 'Według Elo rywala tamtego wieczoru.',
    whoWonMost: 'Kto wygrał tu najwięcej',
    whileHere: (team) => `Wygrane i porażki z czasu treningów w ${team}, nie z całej kariery.`,
    showMore: (count) => `Pokaż kolejne (${count})`,
    /** One fight, by the result of the team's fighter; `<b>` wraps the team's fighter. */
    row: {
      win: (fighter, opponent) => `<b>${fighter}</b> pokonuje ${opponent}`,
      loss: (fighter, opponent) => `<b>${fighter}</b> przegrywa z ${opponent}`,
      draw: (fighter, opponent) => `<b>${fighter}</b> remisuje z ${opponent}`,
      no_contest: (fighter, opponent) => `<b>${fighter}</b> vs. ${opponent}`,
    },
    /** Under it: how the fight ended, the event and its day. */
    where: (how, event, isTitle, day) =>
      `${how}. ${event}${isTitle ? ' (walka o pas)' : ''}, ${day}`,
  },
  teamHistory: {
    title: 'Kluby na przestrzeni lat',
    intro: 'Kluby, dla których znamy lata. Zawodnik może trenować w kilku naraz.',
    /** The tooltip of a bar: the gym and its years ("Since 2019", "2012 to 2015"). */
    stay: (gym, years) => `${gym}, ${years}`,
    alsoListed: (gyms) => `W danych są też, bez lat: ${list(gyms)}.`,
  },
};
