import type { Messages } from '..';

/** `/image-credits`: where the drawing of each fighter comes from. */
export const imageCredits: Messages['imageCredits'] = {
  meta: {
    description:
      "Chins & Chokes'taki dövüşçü çizimlerinin arkasındaki fotoğraflar; her biri için elimizdeki fotoğrafçı ve lisans bilgisiyle.",
  },
  title: 'Görsel kaynakları',
  intro:
    'Bu sitedeki dövüşçü portreleri fotoğraf değil, çizim. Onları fotoğraflardan yapay zekâ ile üretiyor, kıyafetleri ve arka planı değiştiriyor, şapka ve gözlükleri çıkarıyoruz. Fotoğrafçıların ve dövüşçülerin bize bir desteği ya da onayı yok. Bu sayfa, kaynak bilgisine sahip olduğumuz bütün fotoğrafları listeler.',
  shareAlike:
    'Fotoğraf Share Alike lisansı (CC BY-SA) taşıyorsa, çizimimiz de aynı lisansla paylaşılır.',
  /** `<source></source>` is where the author, the license and the link of the photo go. */
  photo: 'Fotoğraf: <source></source>',
};
