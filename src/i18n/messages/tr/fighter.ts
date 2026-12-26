import type { Messages } from '..';

/** The page of one fighter. */
export const fighter: Messages['fighter'] = {
  meta: {
    title: (name: string) => `${name}: rekor, istatistikler ve bütün dövüşleri`,
    /** `record` is the professional record in figures, like "16–1", when we know it. */
    description: (name: string, record: string | null, fights: number) =>
      `${name}${record ? `: profesyonel rekor ${record}` : ''}. ${fights} dövüş raunt raunt; resmî puan kartları ve yapay zekâ hakemimizle.`,
  },
  /** The main button. */
  compare: 'Başka bir dövüşçüyle karşılaştır',
  /** The chips that jump to a part of the page; keep them short. */
  parts: {
    elo: 'Yıllar içinde Elo',
    numbers: 'İstatistikler',
    teams: 'Takımlar',
  },
  /** A chip and the title of its section. */
  everyFight: 'Bütün dövüşler',
  /** A chip and the title of its section. */
  keepExploring: 'Keşfetmeye devam et',
  fights: {
    /** For a fighter with an Elo. "Why" and "Before the next" are labels of the list under it. */
    elo: "Her gecenin Elo'muzda kaç puan ettiği. Puanların nereden geldiğini görmek için “Neden” satırını aç. “Bir sonrakinden önce”, sayının dövüşler arasında nasıl oynadığını gösterir: eski bir rakip kazandığında onunla yapılan dövüş daha çok, kaybettiğinde daha az sayılır.",
    /** For a fighter who also fought outside the UFC. */
    elsewhere:
      "Başka organizasyonlardaki dövüşler de burada. Elo'muzda bir UFC dövüşünün %41'i ağırlığında sayılırlar; “Bir sonrakinden önce” satırında ve yeni gelen birinin beraberinde getirdiği sayıda görünürler.",
    older: (fights: number) => `Daha eski ${fights} dövüşü göster`,
    note: 'Puanlar ve sonraki Elo yalnızca o geceye kadar olanları kullanır. Aynı gecenin sonuçları da sayılır; bu yüzden arada bir galibiyet birkaç puana mal olabilir. Sonuçsuz biten dövüşler ve diskalifiyeler sayılmaz. Eski turnuvalarda bir gecede birkaç dövüş olurdu: bütün gecenin değişimi son dövüşte yazılıdır.',
  },
  stories: (name: string) => `${name} hakkındaki haberler`,
  /** The links at the end: each has a title and a line under it. */
  explore: {
    rival: {
      title: (name: string, rival: string) => `${name} vs. ${rival}`,
      /** `rank` is the rival's place in our ranking of the division. */
      note: (rival: string, rank: number) =>
        `Elo'muza göre bugün favori kim. ${rival}, ${rank} numaramız.`,
    },
    ranking: {
      title: (division: string) => `${division} sıralaması`,
      note: (fighters: number) => `${fighters} dövüşçünün tamamı, Elo'muza göre.`,
    },
    /** The page of who was our No. 1 of the division, year by year. */
    eras: {
      title: (division: string) => `${division} dönemleri`,
      note: 'Her yılın sonundaki 1 numaramız, kemer maçlarıyla yan yana.',
    },
    peak: {
      /** `place` is where the fighter stands in our list of the highest Elo ever. */
      title: (place: number) => `Tüm zamanların en yüksek Elo listesinde ${place} numara`,
      note: 'En iyi sayıları ve en büyük sürprizleri gör.',
    },
    disagreed: {
      title: 'Yapay zekâ hakemimizin farklı gördüğü dövüşler',
      note: (decisions: number) => `Farklı bir kazanan çıkan ${decisions} karar.`,
    },
  },
  /** For search engines (schema.org), not shown on the page. */
  jsonLd: {
    jobTitle: 'Karma dövüş sanatları dövüşçüsü',
    height: (inches: number) => `${inches} inç`,
  },
};
