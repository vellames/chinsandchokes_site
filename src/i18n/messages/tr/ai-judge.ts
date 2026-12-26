import type { Messages } from '..';

/**
 * `/ai-judge`: how our AI judge scores a round. Every number in these texts is typed by hand and logged in
 * referee_model/docs/pagina_juiz.md: a translation keeps the numbers as they are.
 */
export const aiJudge: Messages['aiJudge'] = {
  title: 'Yapay zekâ hakemimiz bir raunda nasıl puan veriyor',
  dek: 'Bir raundun istatistiklerini okuyor ve hakemlerin o raundu kime vereceğini söylüyor. Bunu 29.361 gerçek puandan öğrendi.',
  metaDescription:
    'Yapay zekâ hakemimiz nelere bakıyor, onu nasıl eğittik, resmî UFC hakemleriyle ne sıklıkla aynı fikirde ve neleri göremiyor.',
  /** `day` is a date, already written out. */
  updated: (day: string) => `Güncelleme: ${day}`,
  intro:
    'Kafesin yanındaki hakem raundu izler ve bir kazanan seçer. Yapay zekâ hakemimiz dövüşü hiç görmez. Raundun sayılarını alır, iki dövüşçüyü karşılaştırır ve tek bir soruya cevap verir: hakemler bu raundu kime verirdi ve bundan ne kadar emin olabiliriz?',
  looks: {
    title: 'Nelere bakıyor',
    intro: 'Her dövüşçü için, her rauntta şunları okuyor:',
    items: [
      'İsabet eden ve boşa giden vuruşlar: kafa, gövde ve bacak olarak; mesafede, klinçte ve yerde ayrı ayrı',
      'Knockdownlar',
      'Başarılı ve denenen takedownlar',
      'Submission denemeleri ve pozisyon çevirmeler',
      'Kontrol süresi: bir dövüşçünün rakibini yerde ya da kafes dibinde ne kadar tuttuğu',
    ],
    striking:
      'En çok vuruşlar önemli. Bir testte vuruşları ve knockdownları ondan sakladığımızda hakemlerle çok daha az aynı fikirde oldu: 100 üzerinden neredeyse 14 puan daha az. Kontrol süresini saklamak ise 2 puandan az kaybettirdi.',
    blind:
      'İsimleri, bahis oranlarını, seyirciyi ya da önceki raundu kimin aldığını bilmiyor. İki dövüşçünün yerini değiştirirsen cevap da birebir tersine döner.',
  },
  trained: {
    title: 'Onu nasıl eğittik',
    rounds:
      'Ona Şubat 2013 ile Haziran 2026 arasında hakem kararına giden 3.129 UFC dövüşünden 9.883 raunt gösterdik. Her raundun yanında resmî hakemlerin verdiği puanlar vardı: toplam 29.361. Hangi sayıların raunt kazandırdığını ve her birinin ne kadar ağır bastığını öğrendi.',
    recent:
      'Yakın tarihli rauntlar daha çok sayılıyor, çünkü hakemlik değişiyor: bir raunt her sekiz yılda ağırlığının yarısını kaybediyor. İçeride, raundu ayrı ayrı puanlayan üç model var ve biz ortalamalarını kullanıyoruz.',
    disagreed:
      'Hakemler bir rauntta ayrı düştüğünde bunu da öğrendi. Bu yüzden yalnızca bir kazanan söylemekle kalmıyor, raundun yakın geçtiğini de söyleyebiliyor.',
  },
  agrees: {
    title: 'Hakemlerle ne sıklıkla aynı fikirde',
    intro:
      'Onu hiç görmediği dövüşlerde test ettik: Temmuz–Aralık 2026 arasındaki 112 UFC kararı. Aşağıda her birinin, bir resmî hakemle aynı raunt kazananını ne sıklıkla seçtiği var.',
    /** Who picked the round winner, each next to a percentage. */
    who: {
      judge: 'Başka bir resmî hakem',
      ai: 'Yapay zekâ hakemimiz',
      strikes: 'Raundu daha çok önemli vuruş isabet ettirene vermek',
    },
    percent: (share: number) => `%${share}`,
    close:
      'Yani iki insan hakemin birbiriyle aynı fikirde olma sıklığına yakın, ama hâlâ onun altında. 112 dövüşle gerçek sayı yaklaşık %80 ile %86 arasında herhangi bir yerde olabilir.',
    /** `<link>` goes to the list of fights. */
    everyFight:
      '<link>Bütün dövüşlerin olduğu sayfada</link> uyum daha yüksek görünüyor. O dövüşlerin çoğu eğitiminde vardı, yani cevapları zaten görmüştü. Adil olan yukarıdaki test.',
    /** `<link>` goes to the page of the official judges. */
    humans:
      'İnsanların da sayıları var. <link>Her resmî hakemin</link> diğer iki hakemle ve yapay zekâ hakemimizle ne sıklıkla aynı fikirde olduğuna bak.',
  },
  percentage: {
    title: 'Yüzde ne anlama geliyor',
    /** `<link>` goes to the page of that fight. */
    example:
      "UFC 333'teki <link>Petr Yan vs. Merab Dvalishvili maçının 3. raundunu</link> ele alalım. Dvalishvili 31 önemli vuruş isabet ettirdi, Yan 24; ama 13 takedown denemesinin hiçbiri başarılı olmadı. Yapay zekâ hakemimiz raundu Dvalishvili'ye verdi ve yalnızca %57 emindi. Üç hakem de raundu Yan'a verdi ve dövüşü o raunt belirledi.",
    near: "%50'ye yakın bir sayı, istatistiklerin işi çözmediği anlamına gelir. Hakemlerin bölündüğü ve onun en çok yanıldığı yer orası. Bunu, neredeyse her raundu aynı şekilde puanlayan önceki bir sürümle 441 kararda kontrol ettik. Üç hakem bir rauntta aynı fikirdeyken %91 oranında onlarla aynı sonuca vardı. Hakemler ikiye bir bölündüğünde ise yalnızca %65 oranında çoğunluğun yanında yer aldı.",
  },
  blind: {
    title: 'Neleri göremiyor',
    /** `<link>` goes to the text of the Unified Rules. */
    damage:
      '<strong>Hasar.</strong> <link>Birleşik Kurallar</link> hakemlere önce vuruşların ve güreşin etkisine bakmalarını söyler. Bir direkt ile rakibi sersemleten bir yumruk, istatistiklerde ikisi de tek vuruştur.',
    when: '<strong>Ne zaman olduğu.</strong> Sırayı değil, raundun toplamlarını alıyor. Sondaki bir vuruş serisi, baştaki ile aynı sayılır.',
    tenEight:
      "<strong>10-8'lik rauntlar.</strong> Nadir görülürler ve yapay zekâ hakemimiz onlarda kötü. Önceki sürümle yapılan aynı testte, 10-8 dediği rauntların yalnızca yarısı kadarı bir hakeminkiyle örtüştü.",
    deserved:
      '<strong>Kimin hak ettiği.</strong> Gerçek hakemlerden öğrendi, yani onların hatalarını da kopyalıyor. Bir puan kartıyla aynı fikirde olmaması, hakemlerin yanıldığının kanıtı değildir.',
  },
  scores: {
    title: 'Hangi dövüşleri puanlıyor',
    text: "Yalnızca istatistikleri eksiksiz, beş dakikalık tam rauntları; Kasım 2000'deki UFC 28'den itibaren. O gece, UFC'nin Birleşik Kurallar altındaki ilk etkinliğiydi. Orta hakem bir puan sildiyse biz de yapay zekâ hakemimizin kartından düşüyoruz. Bunların hiçbiri resmî puan kartı değildir.",
  },
  tryIt: {
    title: 'Bir sonraki yakın rauntta dene',
    text: 'Puanlar okunmadan önce, istatistiklerin neyi kaçıracağını sor. Kim sarsıldı? Raundu değiştiren vuruşları kim isabet ettirdi? Cevabın daha çok vuruş yapan dövüşçü değilse, bu yapay zekâ hakemimizin yanılabileceği bir raunttur.',
  },
  /** `<data>` links to the data set and `<license>` to its license: keep both names as they are. */
  credits:
    'Eğitim verisi: <data>nlbair/ufc-data</data>, N. Bair, <license>CC BY 4.0</license>; UFCStats ve MMA Decisions kaynaklarından derlendi.',
};
