import type { Messages } from '..';

/** A division inside a sentence: "лёгкий вес", but "P4P, мужчины" stays as it is. */
const lower = (text: string) =>
  /^[А-ЯЁ][а-яё]/.test(text) ? text.charAt(0).toLowerCase() + text.slice(1) : text;

/** How a fighter's night went, for the lines of the movers. */
type Outcome = 'win' | 'loss' | 'none';

const against = (outcome: Outcome, opponent: string) => {
  if (outcome === 'win') return `Победа над ${opponent}.`;
  return outcome === 'loss' ? `Поражение от ${opponent}.` : `Бой с ${opponent}.`;
};

/** The home page: the leaders of our Elo, who moved, the AI judge, each division and the news. */
export const home: Messages['home'] = {
  /** Before the first import: nothing to show yet. */
  emptyTitle: 'Первые материалы уже на подходе',
  /** A number as a share, in large type. */
  percent: (value: number) => `${value}%`,
  /** For search engines and shared links. */
  meta: {
    title: 'Рейтинги UFC по Elo и все бои, раунд за раундом',
    description:
      'Кто лучший боец UFC? Наши собственные рейтинги по Elo в каждом весе и все бои раунд за раундом: официальные судейские записки рядом с нашим ИИ-судьёй.',
  },
  hero: {
    /** `<best>` marks the word painted in lime. */
    title: 'Кто <best>лучший</best> боец UFC?',
    text: 'У каждого бойца одно число, наш Elo. Победил — оно растёт. Победил сильного — растёт ещё больше.',
    howItWorks: 'Как устроено это число',
    compare: 'Сравнить двух бойцов',
    leaders: 'Лучшие прямо сейчас, в любом весе',
    /**
     * Under a leader's name: the division, with "champion" when the UFC's belt is theirs, then how far the
     * fighter is from the career best (`form`, a line from the domain), when we know it.
     */
    line: (division: string, champion: boolean, form: string | null) => {
      const title = champion ? `${division}, пояс UFC` : division;
      return form ? `${title} · ${form}` : title;
    },
    /** `listed` is how many fighters the pound-for-pound list has. */
    seeTop: (listed: number) => `Смотреть топ-${listed} P4P`,
  },
  moves: {
    title: (event: string) => `Кто сдвинулся после ${event}`,
    /** `headline` is a sentence about the card from the domain, with no period; `day` is the day of the event. */
    text: (headline: string | null, day: string) =>
      `${headline ? `${headline}. ` : ''}Очки, набранные и потерянные ${day}.`,
    climbs: 'Главные взлёты',
    drops: 'Главные падения',
    /** Who gained points: the result, then how the fight ended (`ending`, like "Split decision"). */
    climbed: (outcome: Outcome, opponent: string, ending: string) =>
      `${against(outcome, opponent)} ${ending}`,
    /** Who lost points: the result, then today's Elo and, in our top 15, the place in the division. */
    dropped: (
      outcome: Outcome,
      opponent: string,
      elo: number,
      place: { rank: number; division: string } | null,
    ) =>
      `${against(outcome, opponent)} Теперь ${elo}${place ? ` и № ${place.rank} (${lower(place.division)})` : ''}`,
    seeAll: (fights: number) => `Смотреть все бои (${fights})`,
  },
  eras: {
    kicker: 'Эры',
    title: 'Кто правил в каждом дивизионе?',
    /** `reign` is how long, from the domain: "3 years in a row, 2018 to 2020". */
    text: (fighter: string, division: string, reign: string) =>
      `№ 1 нашего Elo на конец каждого года и рядом тот, кто выиграл последний титульный бой. ${fighter} — наш № 1 (${lower(division)}): ${reign}.`,
    /** The tooltip of one block of the strip. */
    reign: (fighter: string, reign: string) => `${fighter}, ${reign}`,
    more: 'Смотреть эры',
  },
  question: {
    kicker: 'Угадайте',
    title: 'У кого пик Elo был выше?',
    /** When a fighter reached the best number. It follows the number, so it starts in lower case. */
    when: (event: string, day: string) => `после ${event}, ${day}`,
  },
  upset: {
    kicker: 'Самый громкий апсет в наших данных',
    title: (winner: string, loser: string, chance: number) =>
      `${winner} побеждает ${loser}. Наш Elo оценивал шансы победителя в ${chance}%.`,
    /** `ending` is how the fight ended, from the domain, with no period: "KO/TKO in round 1". */
    text: (ending: string, event: string, day: string) => `${ending}. ${event}, ${day}`,
  },
  judge: {
    title: 'Где наш ИИ-судья не согласился',
    text: 'Недавние решения, где он увидел не того победителя, что официальные судьи.',
    eventDay: (event: string, day: string) => `${event}, ${day}`,
    roundByRound: 'Смотреть этот бой раунд за раундом',
    also: 'Здесь он тоже не согласился',
    /** Both come from the domain: "Strickland, split decision" and "Chimaev 48–47". */
    cards: (official: string, ai: string | null) =>
      `Официально: ${official}. Наш ИИ-судья: ${ai ?? ''}.`,
    every: 'Все бои, раунд за раундом',
  },
  divisions: {
    title: 'Кто лучший в каждом весе',
    /** `officialDay` is the day of the UFC's ranking we show, when we know it. */
    text: (officialDay: string | null) =>
      `Наш порядок, а рядом для справки место каждого бойца в рейтинге самого UFC${officialDay ? ` от ${officialDay}` : ''}.`,
    /** The name of the control that picks a division. */
    label: 'Дивизион',
    full: (division: string) => `Весь рейтинг: ${lower(division)}`,
  },
  peaks: {
    title: 'Самый высокий Elo за всю историю',
    text: 'Лучшее число каждого бойца.',
    when: (event: string, day: string) => `После ${event}, ${day}`,
    more: 'Все рекорды и самые громкие апсеты',
  },
  news: {
    title: 'Новости и разборы',
    all: 'Все материалы',
  },
};
