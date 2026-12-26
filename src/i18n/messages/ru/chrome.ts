import type { Messages } from '..';

/** The frame of every page: the header, the footer, the "not found" page and the site's own description. */
export const chrome: Messages['chrome'] = {
  tagline: 'От ударки до борьбы',
  description:
    'Elo для каждого бойца UFC, ИИ-судья для каждого раунда и новости о боях, которые действительно важны.',
  skipToContent: 'Перейти к содержимому',
  header: {
    sections: 'Разделы',
    rankings: 'Рейтинги',
    fighters: 'Бойцы',
    compare: 'Сравнить',
    aiJudge: 'ИИ-судья',
    news: 'Новости',
    records: 'Рекорды',
    eras: 'Эры',
    findFighter: 'Найти бойца',
  },
  footer: {
    theme: 'Тема',
    explore: 'Что посмотреть',
    follow: 'Мы в сети',
    rss: 'RSS-лента',
    links: {
      rankings: 'Рейтинги по Elo',
      leagues: 'Рейтинги PFL, KSW, Oktagon и Rizin',
      elo: 'Как устроен наш Elo',
      countries: 'Рейтинг стран',
      teams: 'Рейтинг команд',
      records: 'Лучшие числа и самые громкие апсеты',
      numbers: 'Чем заканчиваются бои и проверка нашего Elo',
      eras: 'Кто правил в каждом дивизионе',
      fighters: 'Все бойцы',
      compare: 'Сравнить двух бойцов',
      fights: 'Бои, раунд за раундом',
      judge: 'Как работает наш ИИ-судья',
      judges: 'Судьи UFC в цифрах',
      closest: 'Самые равные бои',
      timeMachine: 'Рейтинг на любой день',
      path: 'Путь побед между двумя бойцами',
      daily: 'Боец дня',
      news: 'Новости и разборы',
    },
  },
  notFound: {
    title: 'Сдаёмся',
    text: 'Такой страницы нет, или материал сняли с публикации.',
    home: 'На главную',
  },
};
