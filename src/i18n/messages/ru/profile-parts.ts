import { plural } from '@/core/format';
import type { Messages } from '..';

const capitalize = (text: string) => text.charAt(0).toUpperCase() + text.slice(1);

/** A division inside a sentence: "лёгкий вес", but "P4P, мужчины" stays as it is. */
const lower = (text: string) =>
  /^[А-ЯЁ][а-яё]/.test(text) ? text.charAt(0).toLowerCase() + text.slice(1) : text;

const points = (n: number) =>
  `${n} ${plural('ru', n, { one: 'очко', few: 'очка', many: 'очков', other: 'очка' })}`;

/** The parts of a fighter's page, of a comparison, of a division's eras and of a story. */
export const profileParts: Messages['profileParts'] = {
  /** Words that more than one part shows. */
  shared: {
    /** Under the big number of a fighter; lowercase because it follows the number. */
    ourElo: 'наш Elo',
    highestElo: 'Пик Elo',
    ourRanking: 'Наш рейтинг',
    /** A place in a ranking. */
    rank: (rank: number) => `№ ${rank}`,
    /** A place in our ranking of a division: "No. 3 at Lightweight". */
    rankAt: (rank: number, division: string) => `№ ${rank}, ${lower(division)}`,
    notRanked: 'Вне рейтинга',
    /** The label of a record in one promotion: "In the UFC". */
    inPromotion: (promotion: string) => `В ${promotion}`,
    born: 'Дата рождения',
    height: 'Рост',
    reach: 'Размах рук',
    stance: 'Стойка',
    /** A reach, in inches. */
    inches: (inches: number) => `${inches}″`,
    /** `whole` is already rounded: 45 for 45%. */
    percent: (whole: number) => `${whole}%`,
    /** How a fight ended, as the name of a row or the start of a line. */
    methods: {
      decision: 'Решение',
      koTko: 'KO/TKO',
      submission: 'Сабмишен',
      disqualification: 'Дисквалификация',
    },
    averageFight: 'В среднем за бой',
    /** The fighter with the highest Elo of a division. A column header and the name of a row. */
    ourNo1: 'Наш № 1',
    /** Who had won the most recent title fight. A column header and the name of a row. */
    lastTitleFight: 'Последний титульный бой',
    /** Between the two names of a matchup. */
    versus: 'vs',
  },
  careerList: {
    /** Column headers. */
    opponent: 'Соперник',
    howAndWhere: 'Как и где',
    points: 'Очки',
    eloAfter: 'Elo после',
    /** Under the opponent's name: the Elo the opponent had going in. */
    opponentElo: (elo: number) => `Elo ${elo} в тот вечер`,
    /** A badge on a title fight: keep it short. */
    title: 'Титул',
    /** A kind of decision as the domain names it ("split decision"), as the start of a line. */
    decision: (name: string) => capitalize(name),
    /**
     * "Submission, round 2, 3:41", "Round 3", "Split decision". `method` is already in the reader's language,
     * `round` is null when the fight went the distance and `time` is the clock of the last round.
     */
    ending: (method: string | null, round: number | null, time: string | null) => {
      const when =
        round === null
          ? null
          : `${method ? 'раунд' : 'Раунд'} ${round}${time === null ? '' : `, ${time}`}`;
      return [method, when].filter(Boolean).join(', ');
    },
    /** The event and the day of a fight; some old fights have no event. */
    where: (event: string | null, day: string) => (event ? `${event}, ${day}` : day),
    /** `<card>` wraps our AI judge's card: "Chimaev 48–47". */
    aiJudge: (card: string) => `Наш ИИ-судья: <card>${card}</card>`,
    /** A badge: our AI judge and the official judges picked different winners. */
    differentWinner: 'Другой победитель',
    /** `teams` are the gyms of the fighter in the year of the fight. */
    trainedAt: (name: string, teams: readonly string[]) =>
      `${name}, зал на тот момент: ${teams.join(', ')}`,
    /**
     * Read right after the points won or lost. `<sr>` is only for screen readers, `<elo>` is the number shown.
     */
    eloChange: (before: number, after: number) => `<sr>, с ${before} до </sr><elo>${after}</elo>`,
    /** Points that moved with no fight, before the next row: "−12 before the next". */
    beforeNext: (change: string) => `${change} до следующего боя`,
    /** Opens the reason for the points: "Why +45". `<sr>` is only for screen readers. */
    why: (change: string, opponent: string) => `Почему ${change}<sr> в бою с ${opponent}</sr>`,
    /** Links to the page of the fight: with the rounds, or without them. */
    roundByRound: 'Раунд за раундом',
    seeFight: 'Смотреть бой',
    /** What a screen reader says for one of the two links above. */
    linkLabel: (link: string, opponent: string, day: string) => `${link}: ${opponent}, ${day}`,
  },
  compareForm: {
    first: 'Первый боец',
    second: 'Второй боец',
    submit: 'Сравнить',
  },
  eraTimeline: {
    /** On a phone the two rows of squares have no names next to them. */
    rows: 'Верхний ряд: наш № 1. Нижний ряд: последний титульный бой.',
  },
  fighterCareer: {
    /** The result of a night, in the panel of the chart. */
    results: { win: 'Победа', loss: 'Поражение', draw: 'Ничья', noContest: 'Несостоявшийся бой' },
    /**
     * A shaded stretch of the chart: "Lightweight title, Jun 1, 2024 to Jun 28, 2025", or "..., since May 9,
     * 2026" while nobody else has won a title fight there. Never "champion from X to Y".
     */
    titleStretch: (division: string, from: string, to: string | null) =>
      `Титул, ${lower(division)}: ${to ? `${from} — ${to}` : `с ${from}`}`,
    chartIntro: 'Наш Elo сразу после каждого боя. Выберите точку, чтобы увидеть тот вечер.',
    mostWon: 'Больше всего набрано',
    mostLost: 'Больше всего потеряно',
    /** Under the most points won or lost: who it was against and when. */
    against: (opponent: string, day: string) => `бой с ${opponent}, ${day}`,
    shaded:
      'Заливка: от победы в титульном бою до тех пор, пока титульный бой в этом дивизионе не выиграл кто-то другой. Оставленных и отобранных поясов в наших данных нет.',
    bestWins: 'Лучшие победы',
    bestWinsIntro: (name: string) =>
      `${name}: самые сильные из побеждённых соперников, по их Elo в тот вечер.`,
    /** `how` is how the fight ended, already in the reader's language. */
    win: (how: string, day: string) => `${how}, ${day}`,
    /** Under the Elo of a beaten opponent; short. */
    eloThatNight: 'Elo в тот вечер',
  },
  fighterHeader: {
    /** `<sr>` is only for screen readers: it says how to read "27–1–1". */
    record: (draws: boolean) => `Рекорд<sr>, сначала победы${draws ? ', в конце ничьи' : ''}</sr>`,
    /** The label of the last results, as squares. */
    lastFights: (count: number) => `Последние ${count}`,
    teams: (count: number) => (count > 1 ? 'Команды' : 'Команда'),
    /** The highest Elo and the day of it; no day while today's number is the highest. */
    peak: (elo: number, day: string | null) => (day ? `${elo}, ${day}` : String(elo)),
  },
  fighterNumbers: {
    /** Each of these goes under a big number. */
    landed: 'акцентированных ударов в цель за минуту',
    ofThrown: (percent: number) => `${percent}% от выброшенных`,
    absorbed: 'пропущенных акцентированных ударов за минуту',
    takedowns: 'тейкдаунов за 15 минут',
    ofTried: (percent: number) => `${percent}% от попыток`,
    /** Under a percentage: "45% of the time in control of the opponent". */
    control: 'времени боя — контроль над соперником',
    intro: (minutes: number) =>
      `По боям на этом сайте: всего ${minutes} ${plural('ru', minutes, { one: 'минута', few: 'минуты', many: 'минут', other: 'минуты' })}. Акцентированный удар — это любой удар с дистанции, а также сильные удары в клинче и в партере.`,
    endings: 'Чем заканчивались бои',
    /** Column headers. */
    method: 'Способ',
    won: 'Победы',
    lost: 'Поражения',
    legend: 'Лайм: победы. Контур: поражения. Только бои с этого сайта.',
    agreement: (same: number, decisions: number) =>
      `Наш ИИ-судья выбрал того же победителя, что и официальные судьи, в <b>${same} из ${decisions}</b> ${plural('ru', decisions, { one: 'решения', few: 'решений', many: 'решений', other: 'решения' })}.`,
  },
  fighterMap: {
    title: 'Где проходит этот контроль',
    more: (name) => `${name}: бои переходят в партер чаще, чем у большинства.`,
    less: (name) => `${name}: бои переходят в партер реже, чем у большинства.`,
    same: (name) => `${name}: бои переходят в партер примерно так же, как у остальных.`,
    controls: (name, time, average) =>
      `За 15 минут боя ${name} контролирует соперника ${time}. В среднем у бойцов — ${average}.`,
    places: 'Где проходят бои',
    percent: (share) => `${share}%`,
    place: { distance: 'Дистанция', clinch: 'Клинч', ground: 'Партер' },
    averagePlaces: (distance, clinch, ground) =>
      `В среднем: ${distance}% на дистанции, ${clinch}% в клинче, ${ground}% в партере.`,
    byPosition: 'Время контроля по позициям',
    position: {
      halfGuard: 'Полугард',
      back: 'Спина',
      guard: 'Гард',
      side: 'Боковой контроль',
      mount: 'Маунт',
      ground: 'Другое в партере',
      clinch: 'Клинч',
    },
    positionNote: 'Минуты на 15 минут боя. Чертой отмечено среднее.',
    strikes: 'Куда приходятся акцентированные удары',
    target: { head: 'Голова', body: 'Корпус', leg: 'Ноги' },
    average: (value) => `В среднем: ${value}`,
    alike: (name) => `Кто дерётся как ${name}?`,
    closestStar: (name) => `Ближе всех из звёзд — ${name}`,
    closest: (name) => `Ближе всех — ${name}`,
  },
  matchupHeader: {
    /** Two fighters of different divisions. */
    divisions: (a: string, b: string) => `${a} vs ${lower(b)}`,
    /** Two ranked fighters of one division. */
    ranked: (division: string, a: number, b: number) =>
      `${division} · № ${a} против № ${b} в нашем рейтинге`,
    /** Under a name: "No. 3 at Lightweight", "Not ranked at Lightweight", "Not ranked". */
    place: (rank: number | null, division: string | null) =>
      [rank ? `№ ${rank}` : 'Вне рейтинга', division && lower(division)].filter(Boolean).join(', '),
    compareOthers: 'Сравнить других',
    favors: 'Кто фаворит по нашему Elo',
    /** Read after the chance ("62%"). `<sr>` is only for screen readers. */
    side: (name: string, elo: number) => `<sr>шанс: </sr>${name}, Elo ${elo}`,
  },
  namedFighters: {
    title: (count: number) =>
      count === 1 ? 'Боец из этого материала' : 'Бойцы из этого материала',
    ranked: (rank: number, division: string, champion: boolean) =>
      `${champion ? 'Пояс UFC. ' : ''}№ ${rank} в нашем рейтинге (${lower(division)})`,
    /** For a fighter we don't rank: what the link opens. */
    unranked: 'Рекорд и все бои',
  },
  reignList: {
    /** Column headers. */
    years: 'Годы',
    bestElo: 'Лучший Elo',
    widestLead: 'Макс. отрыв',
    /** On a phone the headers go in the row; this one comes before the sentence about the title fight. */
    lastTitleFightLabel: 'Последний титульный бой:',
    /** What a screen reader calls the list. */
    label: (division: string) => `${division}: все № 1`,
    yearCount: (years: number) =>
      `${years} ${plural('ru', years, { one: 'год', few: 'года', many: 'лет', other: 'года' })}`,
    points,
    /** A badge on three years or more as our No. 1; short. */
    era: 'Эра',
    /** The years of a spell as our No. 1, in words. */
    span: (from: number, to: number) => (from === to ? String(from) : `${from}–${to}`),
    /** What a screen reader says for the row that opens. `span` comes from `span` above. */
    show: (name: string, span: string) => `Показать по годам: ${name}, ${span}`,
    /** What a screen reader calls the table of the years. */
    yearByYear: (name: string, span: string) => `${name}, ${span}, по годам`,
    year: 'Год',
    elo: 'Elo',
    lead: 'Отрыв от нашего № 2',
    endOf: (year: number) => `Конец ${year} года`,
    noTitleFight: 'Титульных боёв ещё не было',
    /** Our No. 1 was also the last to win a title fight. */
    sameFighter: 'Тот же боец',
  },
  searchSkeleton: {
    /** What a screen reader says while a list loads. */
    fights: 'Загрузка боёв',
    fighters: 'Загрузка бойцов',
  },
  sideBySide: {
    title: 'Сравнение по цифрам',
    intro: (a: string, b: string) =>
      `${a} слева, ${b} справа. Лаймом отмечено лучшее число, если одно из них лучше.`,
    /** A fact we don't have. */
    unknown: 'Неизвестно',
    /** The name of a group of rows, and of its first row. */
    ourElo: 'Наш Elo',
    ufcRanking: 'Рейтинг UFC',
    ufcRankingHint: 'Для справки. На наш Elo он не влияет.',
    /** The value of the "UFC ranking" row for a fighter outside the UFC's top 15. */
    notRankedByUfc: 'Вне рейтинга',
    record: 'Рекорд',
    proRecord: 'Рекорд в профессионалах',
    body: 'Антропометрия',
    bodyNote: 'Здесь нет «лучше» и «хуже»',
    averageNote: 'Бои UFC, Contender Series и Road to UFC с этого сайта',
    landed: 'Акцентированных ударов в цель за минуту',
    moreIsBetter: 'Чем больше, тем лучше',
    absorbed: 'Пропущенных акцентированных ударов за минуту',
    fewerIsBetter: 'Чем меньше, тем лучше',
    accuracy: 'Точность акцентированных ударов',
    ofThrown: 'От выброшенных',
    takedowns: 'Тейкдаунов за 15 минут',
    control: 'Время контроля',
    ofFight: 'От времени боя',
  },
  sourcesBox: {
    title: 'Откуда мы это знаем',
  },
};
