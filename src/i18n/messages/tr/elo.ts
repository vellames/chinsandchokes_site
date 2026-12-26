import type { Messages } from '..';

/**
 * `/elo`: how our Elo works, with real fights. Every number in these texts is typed by hand and logged in
 * referee_model/docs/pagina_elo.md: a translation keeps the numbers as they are.
 *
 * An example has the fight as its `title`, how it ended as its `result` and what it shows as its `text`.
 */
export const elo: Messages['elo'] = {
  title: "Elo'muz nasıl çalışıyor",
  dek: 'Her dövüşçü için tek bir sayı, yalnızca sonuçlardan: kim kimi, nasıl yendi. Onu neyin oynattığını gerçek dövüşlerle anlatıyoruz.',
  metaDescription:
    'Her UFC dövüşçüsüne nasıl puan veriyoruz: bir galibiyet ne eder, bir sürpriz neden daha çok sayılır, ara vermek ne yapar ve sayı neyi kaçırır; gerçek UFC dövüşlerinden örneklerle.',
  /** `day` is a date, already written out. */
  updated: (day: string) => `Güncelleme: ${day}`,
  short: {
    title: 'Kısa hâli',
    what: 'Elo, satrançtan gelen bir puanlama sistemi. Her dövüşçünün bir sayısı var. Kazanırsan yükselir, kaybedersen düşer. Güçlü birini yenersen çok yükselir. Zaten yenmen beklenen birini yenersen neredeyse hiç kıpırdamaz.',
    start:
      "UFC'de başlayan bir kariyer 1500 ile başlar. Başka yerde başlayan bir kariyer ise 1200 civarında başlar ve yukarı çıkmayı hak etmek zorundadır. Kimse oy vermez; hiçbir dövüşçü kemer, isim ya da özet görüntüleri için bonus almaz. Sayı yalnızca kimin kiminle dövüştüğünü, kimin kazandığını ve nasıl kazandığını bilir.",
    points: [
      'Bir sürpriz, sayıyı herkesin beklediği bir galibiyetten daha çok oynatır.',
      'Öndeki dövüşçünün bitirişi, yakın bir karardan daha çok sayılır.',
      'Net kazanırsan, yendiğin dövüşçünün önünde kalırsın.',
      'Her yeni dövüş geldiğinde eski dövüşler yeniden okunur.',
      'Ara vermek sayıyı oynatmayı kolaylaştırır, ama bir yere kadar.',
    ],
    rest: 'Bu sayfanın geri kalanı bunları tek tek ele alıyor.',
  },
  gap: {
    title: 'Puan farkı ne anlama geliyor',
    intro:
      'Sayı tek başına pek bir şey söylemez. Önemli olan iki dövüşçü arasındaki fark: fark büyüdükçe, sayısı yüksek olanın daha sık kazanması beklenir.',
    /** The label of the table, for screen readers. */
    table: 'Elo farkına göre kazanma şansı',
    /** Column headers. */
    columns: { gap: 'Fark', chance: 'Sayısı yüksek olanın şansı' },
    points: (gap: number) => `${gap} puan`,
    percent: (value: number) => `%${value}`,
    coinFlip:
      '50 puanlık fark yazı turaya yakın demek. Sayıları neredeyse birbirine değiyorsa, kimin 3 numara kimin 4 numara olduğuna fazla anlam yükleme.',
    chess:
      "Satrançta 400 puan, favorinin her mağlubiyete karşılık on oyun kazanması demektir. MMA'da bu kadar büyük favoriler çok daha seyrek kazanır: tek bir yumruk dövüşü bitirir. Bunu 2012 ile 2020 arasındaki UFC dövüşlerinde ölçtük: burada bir mağlubiyete karşılık on galibiyet için 725 puan gerekiyor. Sonraki dövüşlerde de bu tuttu.",
    /** `<link>` goes to the page that checks our Elo against the results. */
    favors:
      "Kimin kazanacağını değil, Elo'muza göre kimin favori olduğunu söyler; bahis tavsiyesi de değildir. <link>Elo'muzun ne sıklıkla tutturduğu</link> herkesin gözü önünde, yıl yıl kontrol ediliyor.",
  },
  surprise: {
    title: 'Sürpriz, sayıyı daha çok oynatır',
    text: 'Her dövüşten önce iki sayı kimin kazanması gerektiğini zaten söyler. Sonuç bununla karşılaştırılır. Kazanan bir favori bekleneni yapmıştır ve az kazanır. Kazanan bir favori olmayan taraf ise sayıların yanıldığını göstermiştir ve sayılar çok oynar.',
    serra: {
      title: 'Matt Serra vs. Georges St-Pierre',
      result: 'Serra, 1. rauntta nakavtla',
      text: "Elo'muz Serra'ya %16 şans veriyordu. Şampiyonu ilk rauntta durdurdu ve tek bir gece 315 puan etti.",
    },
    jones: {
      title: 'Jon Jones vs. Dominick Reyes',
      result: 'Jones, oybirliğiyle karar',
      text: 'Jones neredeyse 500 puan öndeydi ve yakın bir kararla kazandı. Bir kemer savunması, ve 12 puan etti.',
    },
  },
  how: {
    title: 'Nasıl kazandığın önemli',
    intro:
      'Her galibiyet bir dövüşçü hakkında aynı şeyi söylemez. Bu yüzden her sonucun bir ağırlığı var. Her türün 100 üzerinden ne kadar sayıldığı aşağıda.',
    /** The kinds of result, each next to how much it counts. */
    weights: {
      clearFinish: 'Açık ara önde olan dövüşçünün bitirişi',
      typicalFinish: 'Sıradan bir bitiriş',
      evenFinish: 'Başa baş giden bir dövüşte bitiriş',
      comebackFinish: 'Geri dönüşle gelen bitiriş: kazanan açık ara gerideyken',
      wideDecision: 'Karar, her kartta her raunt (30-27)',
      closeDecision: 'Karar, her kartta bir raunt farkla (29-28)',
      splitDecision: 'Bölünmüş karar',
      draw: 'Beraberlik',
    },
    decisions:
      '<strong>Kararlar.</strong> Üç puan kartını da okuyoruz. Hakemler farkı ne kadar açık gördüyse galibiyet o kadar çok sayılır. Bölünmüş kararda hakemler kendi aralarında anlaşamamıştır; bu yüzden sayıyı neredeyse hiç oynatmaz. Sonuçsuz biten bir dövüş hiç sayılmaz.',
    /** `<link>` goes to the page that explains our AI judge. */
    finishes:
      '<strong>Bitirişler.</strong> Bir nakavt ya da submission, o ana kadar kimin önde olduğuna göre sayılır. Bunu bilmek için gerçek puan kartlarıyla eğitilmiş bir model her raundun istatistiklerini okur; <link>yapay zekâ hakemimizle</link> aynı fikir. Dövüşü bitiren darbenin kendisi hesaba katılmaz: sorduğumuz şey, o darbe gelmeden önce kimin önde olduğu.',
    comeback:
      "Geri dönüş neden daha az sayılıyor? Her raundu kaybederken tek bir vuruş bulan dövüşçü, baskın dövüşüp sonra bitiren dövüşçüden daha azını göstermiştir. Ayrıca daha iyi tahmin ediyor: sonraki dövüşlerde test ettiğimizde, bitirişleri bu şekilde saymak Elo'muzun verdiği şansları daha isabetli yaptı.",
    same: 'Sekiz ay arayla aynı iki dövüşçü, farkı gösteriyor.',
    first: {
      title: 'Islam Makhachev vs. Alexander Volkanovski',
      result: 'Makhachev, oybirliğiyle karar',
      text: 'Yakın bir karar: iki hakem 48-47 verdi. 100 üzerinden 27 sayıldı.',
    },
    second: {
      title: 'Islam Makhachev vs. Alexander Volkanovski 2',
      result: 'Makhachev, 1. rauntta nakavtla',
      text: 'İlk raunt nakavtı 100 üzerinden 89 sayıldı. İki dövüşten önce de iki sayı neredeyse eşitti ve bu galibiyet ilkinin neredeyse iki katı etti.',
    },
    silva: {
      title: 'Anderson Silva vs. Chael Sonnen',
      result: 'Silva, 5. rauntta submission ile',
      text: 'Sonnen her raundu kazanıyordu, sonra beşinci rauntta bir submissiona yakalandı. 100 üzerinden 2 sayıldı. Silva kemeri korudu ve 1 puan kazandı.',
    },
  },
  clear: {
    title: 'Net bir galibiyet seni önde tutar',
    rule: 'Bir dövüşçüyü, az önce net şekilde yendiği birinin altına koyan sıralama yanlış görünür. Bu yüzden net galibiyetin bir kuralı var: kazananın sayısı kaybedeninkinin üstünde kalmak zorunda.',
    means: 'Net demek, oybirliğiyle karar ya da geride değilken gelen bir bitiriş demek.',
    ends: 'Kural şunlardan biri olduğunda sona erer:',
    endings: [
      'kazanan bir dövüş kaybeder',
      'ikisi yeniden dövüşür',
      'biri sıklet değiştirir',
      'iki yıl geçer',
    ],
    others:
      'Bölünmüş karar, çoğunluk kararı ve geri dönüşle gelen bitiriş bu kuralı tetiklemez. Yine de normal ağırlıklarıyla sayılırlar.',
    yan: {
      title: 'Petr Yan vs. Merab Dvalishvili 3',
      result: 'Yan, oybirliğiyle karar',
      text: "Kartlar yakındı, bu yüzden galibiyet 100 üzerinden yalnızca 16 sayıldı. Ama üç hakem de Yan dedi ve bu onu net yapar. Yan dövüşe Dvalishvili'nin 53 puan gerisinde girdi, 8 puan önünde çıktı.",
    },
  },
  old: {
    title: 'Eski dövüşler öğretmeye devam ediyor',
    again:
      'Klasik Elo bir dövüşten sonra güncellenir ve bir daha geriye bakmaz. Bizimki geriye bakar. Her yeni sonuç geldiğinde bütün dövüşleri, hepsini birlikte yeniden puanlarız.',
    between:
      'Bu yüzden bir sayı dövüşler arasında da oynayabilir. Yendiğin dövüşçü bir seri yakalarsa, galibiyetin göründüğünden daha iyiymiş demektir ve sen evde otururken sayın yükselir.',
    khabib: {
      title: 'Khabib Nurmagomedov, dövüşsüz iki yıl',
      result: "Nisan 2014'ten Nisan 2016'ya",
      text: "Khabib, Nisan 2014'te Rafael dos Anjos'u yendi ve iki yıl dövüşmedi. Bu sürede dos Anjos üst üste beş dövüş kazandı ve Hafif Sıklet kemerini aldı. O galibiyetlerin her biri Khabib'in galibiyetini daha iyi gösterdi.",
    },
    thatNight:
      'Bir dövüşün sayfasındaki önceki ve sonraki Elo, yalnızca o ana kadarki dövüşler kullanılarak o gecenin sayısıdır. Asla gelecekten ödünç almaz.',
  },
  away: {
    title: 'Ara vermek',
    text: 'İnsanlar değişir. Uzun bir aradan dönen dövüşçü daha iyi, daha kötü ya da yalnızca daha yaşlı olabilir. Bu yüzden iki dövüş arasındaki süre uzadıkça eski sayı yenisini daha az tutar ve dönüş dövüşü onu daha çok oynatabilir.',
    ceiling:
      'Bu, üç yılda durur. Dokuz yıl ortada olmayan bir dövüşçüye, üç yıl ortada olmayan biri gibi davranılır.',
  },
  outside: {
    title: 'UFC dışındaki dövüşler de sayılıyor',
    text: "UFC'de başlayan kariyer azdır. Bu yüzden büyük liglerden küçük yerel gecelere kadar başka organizasyonlardaki profesyonel dövüşleri de sayıyoruz. Aynı galibiyet orada, UFC'dekinin %41'i kadar sayılır. Sıfırdan UFC ile aynıya kadar ağırlıklar denedik; UFC dövüşlerini en iyi bu tahmin etti.",
    arrive:
      "Yeni gelen biri o kariyeri yanında getirir. Başka yerde iyi dövüşçüleri yenersen UFC'ye yüksek bir sayıyla girersin. En büyük farkı yeni gelenlerin olduğu dövüşlerde yarattı: 2021'den beri Elo'muzun favori gördüğü dövüşçü bunların %63'ünü kazandı; o kariyerler olmadan bu oran %56 idi.",
    gaethje: {
      title: 'Justin Gaethje vs. Michael Johnson',
      result: 'Gaethje, 2. rauntta nakavtla',
      text: "Bu, başka yerlerdeki 17 dövüşte 17 galibiyetin ardından Justin Gaethje'nin UFC'deki ilk maçıydı. Bu da ilk yumruktan önce 2000'e yakın bir sayı ediyordu.",
    },
  },
  ranked: {
    title: 'Sıralamaya kim giriyor',
    intro:
      'Her dövüşçünün bir sayısı var. Bir sıralamada yer almak için bir dövüşçünün şunlara ihtiyacı var:',
    needs: [
      'üç UFC dövüşü',
      'son 18 ay içinde bir dövüş',
      "emekli olmamış ya da UFC'den ayrılmamış olmak",
    ],
    division:
      'Bir dövüşçü, son dövüşünün sıkletinde sıralanır. Pound for pound ise bütün sıkletlerdeki en yüksek sayılardan ibaret; erkekler ve kadınlar ayrı listelerde.',
    active:
      'Aktif bir dövüşçü bugünkü sayısını gösterir. Diğer herkes son UFC dövüşünden sonraki sayıyı gösterir.',
    only: "Sıralamalarda yalnızca UFC dövüşçüleri var, ama başka organizasyonlardaki dövüşleri de sayıya dahil. Bu UFC'nin değil, bizim kendi sıralamamız. UFC'nin sıralamasını bizimkinin yanında yalnızca karşılaştırabilmen için gösteriyoruz. Sayılarımızı asla beslemez.",
  },
  blind: {
    title: 'Neleri göremiyor',
    items: [
      "<strong>UFC dışındaki dövüşlerin ayrıntısı.</strong> Kimin, nasıl kazandığını biliyoruz; ama kimin önde olduğunu ya da kartların ne dediğini bilmiyoruz. UFC'ye hiç ulaşmamış bir rakibin kariyerinin bir kısmı da bizde eksik olabilir.",
      '<strong>Sonuç olmayan her şey.</strong> Sakatlıklar, yaş, kötü bir kilo düşüşü, bir hafta kala kabul edilen dövüş: sayı bunları bilmez.',
      '<strong>Stiller.</strong> Her dövüşçü için tek bir sayısı var. Bir güreşçinin belli bir vurucu için kötü bir eşleşme olduğunu söyleyemez.',
      '<strong>Yeni bir sıklet.</strong> Sayı dövüşçüyle birlikte taşınır. Fazladan 15 poundun ne yapacağını bilmez.',
      '<strong>Az dövüşü olanlar.</strong> İki üç dövüşten sonra bir sayı kaba bir tahmindir. Her dövüşle daha sağlam hâle gelir.',
    ],
  },
  chess: {
    title: 'Neden tam olarak satrancın Elo puanı değil',
    /** `<link>` goes to the paper of the method. */
    method:
      'Ona Elo diyoruz, çünkü fikir de ölçek de aynı. Altındaki matematik ise Rémi Coulom tarafından Go oyunu için geliştirilen, <link>Whole-History Rating</link> adlı daha yeni bir yöntem. Bütün dövüşleri yeniden okuyan kısım o. Galibiyet türüne göre ağırlıklar, net galibiyet kuralı ve üç yıllık tavan ise bizim.',
    tested:
      'Her birini, yöntemin görmediği dövüşlerde test ederek seçtik: 2012–2020 arasında ayarla, sonra 2021 ve sonrasında kontrol et. Bir kural ancak tahminleri kötüleştirmiyorsa kalır.',
  },
  /** What changed in the method. `day` is the date of the change, already written out. */
  changed: {
    title: 'Neler değişti',
    outside: (day: string) =>
      `<strong>${day}.</strong> Bir dövüşçünün UFC dışındaki kariyeri, ağırlığın %41'i ile sayılmaya başladı. Önceden her yeni gelen 1500 ile başlıyordu.`,
    ceiling: (day: string) =>
      `<strong>${day}.</strong> Ara vermek artık bir sayıyı en fazla üç yıl boyunca gevşetiyor. Önceden tavan yoktu.`,
    finishes: (day: string) =>
      `<strong>${day}.</strong> Bitirişler kimin önde olduğuna göre sayılmaya, net bir galibiyet de kazananı önde tutmaya başladı.`,
  },
  /** `<link>` goes to the page each line talks about. */
  see: {
    title: 'İş başında gör',
    rankings: '<link>Sıralamalar</link>, pound for pound ve sıkletlere göre',
    records: '<link>En iyi sayılar ve en büyük sürprizler</link>',
    compare: "<link>İki dövüşçüyü karşılaştır</link> ve Elo'muzun kimi favori gördüğüne bak",
    fights: 'Her dövüş sayfası ayrıca sonucun her sayıya ne yaptığını ve nedenini de söyler.',
  },
};
