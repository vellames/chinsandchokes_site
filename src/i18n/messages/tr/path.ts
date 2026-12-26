import type { Messages } from '..';

/** `/compare/path`: from one fighter to another through wins. */
export const path: Messages['path'] = {
  meta: {
    title: 'Galibiyet yolu: herhangi bir UFC dövüşçüsünden bir başkasına',
    description:
      "A, B karşısında kazandı; B de C karşısında: iki UFC dövüşçüsü arasındaki en kısa galibiyet zinciri. Matt Serra'dan Jon Jones'a dört adımda varılıyor.",
  },
  kicker: 'Galibiyet yolu',
  /** Before the reader picks anyone. */
  title: 'Kim, kimi yeneni yendi…',
  intro: 'İki dövüşçü seç. Birinden diğerine en kısa galibiyet zincirini arıyoruz.',
  found: {
    title: (from: string, to: string, steps: number) =>
      steps === 1
        ? `${from}, ${to} karşısında kazandı`
        : `${from}, ${to} karşısında kazandı: ${steps} adımda`,
    text: (steps: number, met: boolean) =>
      steps === 1
        ? 'Dolambaçsız: bu gerçekten oldu.'
        : `Art arda ${steps} galibiyetlik bir zincir.${met ? '' : ' İkisi bu sitede hiç birbiriyle dövüşmedi.'}`,
  },
  none: {
    title: (from: string, to: string) => `${from} → ${to}: yol yok`,
    text: 'Her galibiyeti ve yenilen herkesin galibiyetlerini takip etsen de oraya hiç varılmıyor.',
    reverse: 'Ters yönden dene',
  },
  form: { from: 'Kimden', to: 'Kime', submit: 'Yolu bul' },
  /** Between two fighters of the chain. */
  beat: 'şunu yendi:',
  where: (event: string, day: string) => `${event}, ${day}`,
  more: {
    title: 'Başka tuhaf yollar',
    pair: (from: string, to: string) => `${from} → ${to}`,
    /** `names` is a ready list: "Santos and Martins". */
    through: (names: string) => `${names} üzerinden`,
    steps: (steps: number) => `${steps} adım`,
    surprise: 'Beni şaşırt',
  },
  note: 'Her zaman en kısa yol; bu sitedeki dövüşlerin resmî sonuçlarıyla. Her ikilinin bir yolu yok. Bu bir oyun: kimin kazanacağı hakkında hiçbir şey söylemez.',
};
