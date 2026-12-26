import type { Messages } from '..';

/** `/daily`: the fighter of the day. What the browser says while playing is in `client.daily`. */
export const daily: Messages['daily'] = {
  meta: {
    title: 'Günün dövüşçüsü: UFC dövüşçüsünü tahmin et',
    description:
      'Her gün tahmin edilecek yeni bir dövüşçü, altı denemede. Her tahmin neyin doğru olduğunu ve hangi yöne gitmen gerektiğini söyler.',
  },
  empty: 'İlk günün dövüşçüsü, ilk veri aktarımından sonra gelecek.',
  /** Over the title. `day` is written out: "Dec 25, 2026". */
  kicker: (day: string) => `Günün dövüşçüsü · ${day}`,
  /** What a guess is compared by: labels of a small square, keep them short. */
  traits: {
    division: 'Sıklet',
    country: 'Ülke',
    stance: 'Duruş',
    born: 'Doğum',
    /** `promotion` is "UFC". */
    debut: (promotion: string) => `${promotion} ilk maçı`,
    best: 'En iyi Elo',
  },
  /** Under the answer. */
  facts: (wins: number, fights: number, promotion: string, best: number | null) =>
    `${fights} ${promotion} dövüşünde ${wins} galibiyet.${best === null ? '' : ` En iyi Elo: ${best}.`}`,
  /** On the home page. */
  teaser: {
    title: 'Bu dövüşçü kim?',
    text: 'Günde bir dövüşçü, altı tahmin. Çizim her tahminden sonra netleşir.',
    action: 'Bugünküyü oyna',
  },
};
