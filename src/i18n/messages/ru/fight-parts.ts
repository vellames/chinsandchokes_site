import { plural } from '@/core/format';
import type { Messages } from '..';

const number = (value: number) => value.toLocaleString('ru');
const list = (items: readonly string[]) => items.join(', ');

const points = (n: number) =>
  `${n} ${plural('ru', n, { one: 'очко', few: 'очка', many: 'очков', other: 'очка' })}`;

/** A division inside a sentence: "лёгкий вес", but "P4P, мужчины" stays as it is. */
const lower = (text: string) =>
  /^[А-ЯЁ][а-яё]/.test(text) ? text.charAt(0).toLowerCase() + text.slice(1) : text;

/** The blocks of the fight, ranking, country and team pages: tables, lists of fights and the small lines under them. */
export const fightParts: Messages['fightParts'] = {
  /** Words more than one block uses. */
  common: {
    ourElo: 'Наш Elo',
    ourAiJudge: 'Наш ИИ-судья',
    latestFights: 'Последние бои',
    round: (round: number) => `Раунд ${round}`,
    /** The round in a narrow column: keep it to two or three characters. */
    roundShort: (round: number) => `Р${round}`,
    percent: (value: number) => `${value}%`,
    /** A fighter's place in our ranking of a division: "No. 3 at Lightweight". */
    rankAt: (rank: number, division: string) => `№ ${rank}, ${lower(division)}`,
    /** A part of a whole: "3 of 7" takedowns, "1:20 of 5:00" on the ground. */
    of: (part: number | string, whole: number | string) => `${part} из ${whole}`,
    /** The link that opens the rest of a list. */
    showOther: (count: number) => `Показать ещё ${count}`,
    /** How a fight ended, as a row or column header. */
    methods: {
      ko_tko: 'KO/TKO',
      submission: 'Сабмишен',
      decision: 'Решение',
      dq: 'Дисквалификация',
    },
    /** The stats of a fight or a round, as row headers. */
    stats: {
      head: 'Удары в голову',
      body: 'Удары по корпусу',
      leg: 'Удары по ногам',
      takedowns: 'Тейкдауны',
    },
  },
  divisionTop: {
    /** For screen readers, on the "All" link. */
    fullRanking: (division: string) => `Весь рейтинг: ${lower(division)}`,
    all: 'Все',
    /** `<b>` wraps the Elo points between the first and the second of the division. */
    leadsBy: (lead: number) => `Отрыв № 1: <b>${lead}</b>`,
  },
  endingBars: {
    /** Column header: how many fights. */
    fights: 'Бои',
    /** Column header: the share of fights that went to the judges. Keep it short. */
    decisions: 'Судьи',
  },
  eventList: {
    byYear: 'Турниры по годам',
  },
  fightElo: {
    title: 'Что бой сделал с нашим Elo',
    /** `<link>` wraps the words that link to the page about the method. */
    intro:
      'Неожиданный результат двигает число сильнее, и уверенная победа тоже. <link>Как это устроено</link>',
    /** The Elo before and after the fight. */
    fromTo: (before: number, after: number) => `${before} → ${after}`,
    wholeNight: 'В тот вечер было больше одного боя, так что это изменение за весь вечер.',
  },
  fightList: {
    /** The top line of a fight: "Lightweight title. Submission in round 2". `how` already starts with a capital. */
    heading: (division: string, isTitle: boolean, how: string) =>
      `${division}${isTitle ? ', титульный бой' : ''}. ${how}`,
    /** The night of the fight: the name of the event and its day. */
    eventOn: (event: string, day: string) => `${event}, ${day}`,
    /** `<b>` wraps our AI judge's card: "Chimaev 48–47". */
    aiCard: (card: string) => `Наш ИИ-судья: <b>${card}</b>`,
    /** A badge: our AI judge had the other fighter winning. Keep it short. */
    differentWinner: 'Другой победитель',
  },
  fightResults: {
    official: 'Официальный результат',
    wins: (name: string) => `Победа: ${name}`,
    /** How it ended, with the judges' totals when there are any: "Unanimous decision: 30–27, 29–28, 29–28". */
    ended: (how: string, totals: string | null) => (totals ? `${how}: ${totals}` : how),
    /** Our AI judge's card of a fight that ended before the last bell. */
    aiWhenItEnded: 'Наш ИИ-судья на момент остановки',
    /** `close` when our AI judge was under 60% sure of the round. */
    closest: (percent: number, close: boolean) =>
      `Самый близкий раунд: уверенность ${close ? 'всего ' : ''}${percent}%`,
  },
  fightStrip: {
    /** Who our AI judge gave the round to and how sure it was; `judgesHad` is the other fighter when most judges picked them. */
    lean: (name: string, percent: number, judgesHad: string | null) =>
      `${name}, уверенность ${percent}%${judgesHad ? `. Большинство судей — за ${judgesHad}` : ''}`,
  },
  fightTotals: {
    /** For screen readers: the header of the column with the names of the stats. */
    stat: 'Показатель',
    significant: 'Акцентированные удары',
    knockdowns: 'Нокдауны',
    submissionAttempts: 'Попытки сабмишенов',
    control: 'Время контроля',
    groundTime: 'Время в партере',
  },
  groupIndex: {
    intro: 'С числом бойцов на этом сайте.',
  },
  /** The page of one country or one team. The facts at the top are a big value over a small label. */
  groupView: {
    allCountries: 'Все страны',
    allTeams: 'Все команды',
    /** A big value: the place in our table of countries or teams. */
    place: (place: number) => `№ ${place}`,
    /** The label under the place: "No. 3" + "country today, with 40 points". */
    countryToday: (total: number) => `среди стран сегодня, ${points(total)}`,
    teamToday: (total: number) => `среди команд сегодня, ${points(total)}`,
    /** The label under a percentage. */
    fightsWon: 'боёв выиграно',
    /** The label under a record such as "120–80–2". */
    winsAndLosses: (draws: boolean) => `победы и поражения${draws ? ', в конце ничьи' : ''}`,
    /** The label under the record in title fights. */
    titleFights: 'в титульных боях',
    /** The label under a number of fighters. */
    inTop: (top: number) => `в нашем топ-${top} одного из дивизионов`,
    amongBest: (men: number, women: number) =>
      `среди ${men} лучших мужчин и ${women} лучших женщин за всю историю`,
    /** The label under the number of fighters the site has for the country or team. */
    fighters: (count: number) =>
      plural('ru', count, {
        one: 'боец на этом сайте',
        few: 'бойца на этом сайте',
        many: 'бойцов на этом сайте',
        other: 'бойца на этом сайте',
      }),
    recordNote:
      'В рекорд идут только те бои, про которые мы знаем, что боец тогда тренировался здесь. Остальные числа считаются по последней команде, указанной у каждого бойца.',
    noRecordNote:
      'Мы не знаем, в какие годы бойцы тренировались здесь, поэтому рекорда нет. Списки составлены по последней команде, указанной у каждого бойца.',
    rankedToday: 'В рейтинге сегодня',
    /** `name` is the country or the team. */
    nobodyRanked: (name: string) => `${name}: сейчас в наших рейтингах никого нет.`,
    /** `through` is the day of the latest fight counted, when we know it. */
    activeByElo: (through: string | null) =>
      `Действующие бойцы UFC по нашему Elo${through ? `, бои по ${through}` : ''}.`,
    bestEver: 'Лучшие за всю историю',
    everyone: 'Все, кто здесь указан',
    /** `team` adds that the best night may not have been at this gym. */
    byPeak: (team: boolean) =>
      `По самому высокому Elo, которого каждый боец достигал сразу после боя. Считаются все, действующие и нет${team ? ', даже если тот вечер был до этого зала или после него' : ''}.`,
    /** The title of a list; `<count>` wraps how many fighters it has. */
    men: (count: number) => `Мужчины <count>(${number(count)})</count>`,
    women: (count: number) => `Женщины <count>(${number(count)})</count>`,
    showTop: (count: number) => `Показать топ-${count}`,
    showAll: (count: number) => `Показать всех: ${count}`,
    /** Where a fighter reached the highest Elo: the event and its day. */
    afterEvent: (event: string, day: string) => `После ${event}, ${day}`,
  },
  latestFights: {
    /** The title of one fighter's column. */
    recentFirst: (name: string) => `${name}, сначала последние`,
    none: 'Боёв в данных нет.',
    /** One fight of the column's fighter, by its result; `name` is the opponent. */
    against: {
      win: (name: string) => `Победа над ${name}`,
      loss: (name: string) => `Поражение от ${name}`,
      draw: (name: string) => `Ничья с ${name}`,
      no_contest: (name: string) => `Несостоявшийся бой с ${name}`,
    },
    /** A badge on a title fight. */
    title: 'Титул',
  },
  /** The column headers of a ranking. */
  rankingList: {
    ourRanking: 'Наш рейтинг',
    ufcRanking: 'Рейтинг UFC',
    lastFight: 'Последний бой',
    /** One header over two columns: the change of the last fight and the line of the last three years. */
    lastFightAndYears: 'Последний бой, последние 3 года',
    notInTop: 'Вне топ-15 UFC',
  },
  roundPanel: {
    control: 'Контроль',
    /**
     * `<b>` wraps who got the round (`name` is null when it was even). `factors` are the stats that weighed
     * the most, as the data names them.
     */
    aiVerdict: (name: string | null, percent: number, factors: readonly string[]) =>
      `Наш ИИ-судья ${name === null ? 'не отдал раунд <b>никому</b>' : `отдал раунд бойцу <b>${name}</b>`} и был уверен на ${percent}%.${factors.length > 0 ? ` Что повлияло сильнее всего: ${list(factors)}.` : ''}`,
    cutShort: 'Судьи оценивают только завершённые раунды, поэтому у этого оценки нет.',
    notScored:
      'Наш ИИ-судья не оценивал этот раунд. Ему нужны полная статистика и пятиминутные раунды по нынешним правилам.',
    /** For screen readers, before a fighter's number in a stat: "Silva: 12". Keep the space at the end. */
    of: (name: string) => `${name}: `,
  },
  /** When each fighter tried a takedown in a round. */
  takedownTimeline: {
    title: 'Попытки тейкдаунов по минутам',
    /** The key of the chart: a takedown that worked and one that didn't. */
    landed: 'Удался',
    stopped: 'Остановлен',
    /** Under a fighter's name: how many of their attempts worked. */
    tally: (landed: number, tried: number) => `Удалось ${landed} из ${tried}`,
    /** Under the name of a fighter who never tried one. */
    noAttempts: 'Нет попыток',
    /** The key of the part of the round that was never fought. `time` is a clock: "2:30". */
    endedAt: (time: string) => `Бой закончился на ${time}`,
    /** The tooltip of one takedown attempt: the time in the round, who tried, and if it worked. */
    attemptTitle: (time: string, name: string, landed: boolean) =>
      `${time} ${name}, ${landed ? 'тейкдаун удался' : 'тейкдаун остановлен'}`,
    /** The same for screen readers. */
    attempt: (time: string, name: string, landed: boolean) =>
      `${time}: ${name}, ${landed ? 'тейкдаун удался' : 'тейкдаун остановлен'}`,
  },
  scorecards: {
    /** A round or a card that no fighter won. */
    even: 'Поровну',
    /** Column header: the name of the judge. */
    judge: 'Судья',
    total: 'Итого',
    /** Row header: how sure our AI judge was of each round. */
    howSure: 'Его уверенность',
  },
  teamFights: {
    title: 'Как прошли бои команды',
    /** `first` and `last` are years; `team` is the name of the gym. */
    intro: (total: number, first: string, last: string, team: string) =>
      `${number(total)} ${plural('ru', total, { one: 'бой', few: 'боя', many: 'боёв', other: 'боя' })}, ${first === last ? `${first} год` : `${first}–${last} годы`}. Только те, про которые мы знаем, что боец тогда тренировался в ${team}.`,
    howTheyEnded: 'Чем они закончились',
    /** For screen readers: the header of the column with the ways a fight ends. */
    method: 'Способ',
    won: 'Победы',
    lost: 'Поражения',
    runsHigh:
      'Мы знаем команду не в каждом бою, и чаще знаем её у известных бойцов, а они выигрывают чуть больше. Поэтому эти числа немного завышены. Боец, который тренировался в двух залах, считается за оба.',
    biggestWins: 'Главные победы',
    byOpponentElo: 'По Elo соперника в тот вечер.',
    whoWonMost: 'У кого здесь больше всего побед',
    whileHere: (team: string) =>
      `Победы и поражения за время тренировок в ${team}, а не за всю карьеру.`,
    showMore: (count: number) => `Показать ещё ${count}`,
    /** One fight, by the result of the team's fighter; `<b>` wraps the team's fighter. */
    row: {
      win: (fighter: string, opponent: string) => `<b>${fighter}</b> — победа над ${opponent}`,
      loss: (fighter: string, opponent: string) => `<b>${fighter}</b> — поражение от ${opponent}`,
      draw: (fighter: string, opponent: string) => `<b>${fighter}</b> — ничья с ${opponent}`,
      no_contest: (fighter: string, opponent: string) => `<b>${fighter}</b> vs ${opponent}`,
    },
    /** Under it: how the fight ended, the event and its day. */
    where: (how: string, event: string, isTitle: boolean, day: string) =>
      `${how}. ${event}${isTitle ? ' (титульный бой)' : ''}, ${day}`,
  },
  teamHistory: {
    title: 'Команды по годам',
    intro: 'Залы, для которых у нас есть годы. Боец может тренироваться в нескольких одновременно.',
    /** The tooltip of a bar: the gym and its years ("Since 2019", "2012 to 2015"). */
    stay: (gym: string, years: string) => `${gym}, ${years}`,
    alsoListed: (gyms: readonly string[]) => `Также указаны, без указания лет: ${list(gyms)}.`,
  },
};
