import type { Messages } from '..';

/**
 * `/elo`: how our Elo works, with real fights. Every number in these texts is typed by hand and logged in
 * referee_model/docs/pagina_elo.md: a translation keeps the numbers as they are.
 *
 * An example has the fight as its `title`, how it ended as its `result` and what it shows as its `text`.
 */
export const elo: Messages['elo'] = {
  title: 'Cara kerja Elo kami',
  dek: 'Satu angka untuk tiap petarung, dibangun hanya dari hasil: siapa mengalahkan siapa, dan dengan cara apa. Inilah yang menggerakkannya, dengan pertarungan sungguhan.',
  metaDescription:
    'Cara kami menilai setiap petarung UFC: berapa nilai sebuah kemenangan, kenapa kejutan dihitung lebih besar, apa pengaruh lama absen, dan apa yang terlewat oleh angka ini, dengan contoh pertarungan UFC sungguhan.',
  /** `day` is a date, already written out. */
  updated: (day: string) => `Diperbarui ${day}`,
  short: {
    title: 'Versi singkatnya',
    what: 'Elo adalah sistem rating dari catur. Setiap petarung punya satu angka. Menang, angkanya naik; kalah, angkanya turun. Kalahkan lawan kuat, naiknya banyak. Kalahkan lawan yang memang seharusnya kamu kalahkan, angkanya nyaris tidak bergerak.',
    start:
      'Karier yang dimulai di UFC dimulai dari 1500. Karier yang dimulai di tempat lain dimulai dari sekitar 1200 dan harus merangkak naik. Tidak ada yang memberi suara, dan tidak ada petarung yang dapat bonus karena sabuk, nama besar, atau cuplikan aksi. Angka ini hanya tahu siapa melawan siapa, siapa yang menang, dan dengan cara apa.',
    points: [
      'Kejutan menggerakkan angka lebih besar daripada kemenangan yang sudah diduga semua orang.',
      'Finish dari petarung yang sedang unggul dihitung lebih besar daripada keputusan juri yang ketat.',
      'Menang dengan jelas, dan kamu tetap di atas petarung yang kamu kalahkan.',
      'Pertarungan lama dibaca ulang setiap kali ada pertarungan baru.',
      'Lama absen membuat angka lebih mudah bergerak, sampai batas tertentu.',
    ],
    rest: 'Sisa halaman ini membahasnya satu per satu.',
  },
  gap: {
    title: 'Apa arti selisih poin',
    intro:
      'Angkanya sendiri tidak banyak bicara. Yang penting adalah selisih antara dua petarung: makin besar selisihnya, makin sering yang lebih tinggi seharusnya menang.',
    /** The label of the table, for screen readers. */
    table: 'Peluang menang menurut selisih Elo',
    /** Column headers. */
    columns: { gap: 'Selisih', chance: 'Peluang petarung yang lebih tinggi' },
    points: (gap: number) => `${gap} poin`,
    percent: (value: number) => `${value}%`,
    coinFlip:
      'Jadi selisih 50 poin itu nyaris seperti lempar koin. Jangan terlalu dipikirkan siapa No. 3 dan siapa No. 4 kalau angka mereka hampir bersentuhan.',
    chess:
      'Di catur, 400 poin berarti sang unggulan menang sepuluh kali untuk setiap satu kekalahan. Di MMA, unggulan sebesar itu jauh lebih jarang menang: satu pukulan bisa mengakhiri pertarungan. Kami mengukurnya pada pertarungan UFC dari 2012 sampai 2020, dan di sini butuh 725 poin untuk mendapat sepuluh kemenangan per kekalahan. Itu tetap berlaku pada pertarungan-pertarungan sesudahnya.',
    /** `<link>` goes to the page that checks our Elo against the results. */
    favors:
      'Ini mengatakan siapa yang diunggulkan Elo kami, bukan siapa yang akan menang, dan ini bukan saran taruhan. <link>Seberapa sering Elo kami benar</link> diperiksa secara terbuka, tahun demi tahun.',
  },
  surprise: {
    title: 'Kejutan menggerakkan angka lebih besar',
    text: 'Sebelum tiap pertarungan, kedua angka sudah mengatakan siapa yang seharusnya menang. Hasilnya dibandingkan dengan itu. Unggulan yang menang melakukan apa yang diharapkan dan hanya naik sedikit. Underdog yang menang membuktikan angka-angka itu salah, dan angkanya bergerak banyak.',
    serra: {
      title: 'Matt Serra vs. Georges St-Pierre',
      result: 'Serra lewat KO, ronde 1',
      text: 'Elo kami memberi Serra peluang 16%. Ia menghentikan sang juara di ronde pertama, dan satu malam itu bernilai 315 poin.',
    },
    jones: {
      title: 'Jon Jones vs. Dominick Reyes',
      result: 'Jones lewat keputusan mutlak',
      text: 'Jones unggul hampir 500 poin dan menang keputusan juri yang ketat. Sebuah pertahanan gelar, dan nilainya 12 poin.',
    },
  },
  how: {
    title: 'Cara kamu menang itu penting',
    intro:
      'Tidak semua kemenangan mengatakan hal yang sama tentang seorang petarung. Karena itu tiap hasil punya bobot. Inilah seberapa besar tiap jenisnya dihitung, dari 100.',
    /** The kinds of result, each next to how much it counts. */
    weights: {
      clearFinish: 'Finish dari petarung yang jelas sedang unggul',
      typicalFinish: 'Finish pada umumnya',
      evenFinish: 'Finish dalam pertarungan yang berimbang',
      comebackFinish: 'Finish comeback, saat pemenangnya jelas tertinggal',
      wideDecision: 'Keputusan juri, semua ronde di semua kartu (30-27)',
      closeDecision: 'Keputusan juri, selisih satu ronde di semua kartu (29-28)',
      splitDecision: 'Keputusan terbelah',
      draw: 'Imbang',
    },
    decisions:
      '<strong>Keputusan juri.</strong> Kami membaca ketiga kartu skor. Makin lebar selisih di kartu para juri, makin besar kemenangan itu dihitung. Dalam keputusan terbelah para juri sendiri tidak sepakat, jadi angkanya nyaris tidak bergerak. No contest tidak dihitung sama sekali.',
    /** `<link>` goes to the page that explains our AI judge. */
    finishes:
      '<strong>Finish.</strong> KO atau submission dihitung menurut siapa yang sedang unggul sampai saat itu. Untuk mengetahuinya, sebuah model yang dilatih dengan kartu skor asli membaca statistik tiap ronde, idenya sama dengan <link>juri AI kami</link>. Pukulan penutupnya sendiri tidak ikut dihitung: yang kami tanyakan adalah siapa yang unggul sebelum pukulan itu masuk.',
    comeback:
      'Kenapa comeback dihitung lebih kecil? Petarung yang kalah di semua ronde lalu menemukan satu pukulan menunjukkan lebih sedikit daripada petarung yang mendominasi lalu menyelesaikannya. Cara ini juga memprediksi lebih baik: saat kami mengujinya pada pertarungan-pertarungan sesudahnya, menghitung finish seperti ini membuat peluang yang diberikan Elo kami lebih akurat.',
    same: 'Dua petarung yang sama, berjarak delapan bulan, menunjukkan bedanya.',
    first: {
      title: 'Islam Makhachev vs. Alexander Volkanovski',
      result: 'Makhachev lewat keputusan mutlak',
      text: 'Keputusan juri yang ketat: dua juri memberi skor 48-47. Nilainya 27 dari 100.',
    },
    second: {
      title: 'Islam Makhachev vs. Alexander Volkanovski 2',
      result: 'Makhachev lewat KO, ronde 1',
      text: 'KO di ronde pertama bernilai 89 dari 100. Kedua angka hampir sama sebelum dua pertarungan itu, dan kemenangan ini nilainya hampir dua kali yang pertama.',
    },
    silva: {
      title: 'Anderson Silva vs. Chael Sonnen',
      result: 'Silva lewat submission, ronde 5',
      text: 'Sonnen unggul di semua ronde, lalu terjebak submission di ronde kelima. Nilainya 2 dari 100. Silva mempertahankan sabuknya dan naik 1 poin.',
    },
  },
  clear: {
    title: 'Kemenangan yang jelas membuatmu tetap di atas',
    rule: 'Peringkat yang menaruh seorang petarung di bawah lawan yang baru saja dikalahkannya dengan jelas terlihat keliru. Karena itu kemenangan yang jelas datang dengan satu aturan: angka pemenang harus tetap di atas angka yang kalah.',
    means: 'Jelas berarti keputusan mutlak, atau finish saat kamu tidak sedang tertinggal.',
    ends: 'Aturan ini berakhir saat salah satu dari ini terjadi:',
    endings: [
      'pemenangnya kalah dalam sebuah pertarungan',
      'keduanya bertarung lagi',
      'salah satunya pindah divisi',
      'dua tahun berlalu',
    ],
    others:
      'Keputusan terbelah, keputusan mayoritas, dan finish comeback tidak memicunya. Semuanya tetap dihitung, dengan bobot normalnya.',
    yan: {
      title: 'Petr Yan vs. Merab Dvalishvili 3',
      result: 'Yan lewat keputusan mutlak',
      text: 'Kartu skornya ketat, jadi kemenangan itu hanya bernilai 16 dari 100. Tapi ketiga juri memilih Yan, dan itu membuatnya jelas. Yan masuk dengan tertinggal 53 poin dari Dvalishvili dan keluar dengan unggul 8.',
    },
  },
  old: {
    title: 'Pertarungan lama terus mengajari kami',
    again:
      'Elo klasik diperbarui setelah satu pertarungan dan tidak pernah menengok ke belakang. Elo kami menengok. Setiap kali hasil baru masuk, kami menilai ulang semua pertarungan, sekaligus.',
    between:
      'Karena itulah sebuah angka bisa bergerak di antara dua pertarungan. Kalau petarung yang kamu kalahkan terus menang, kemenanganmu ternyata lebih bagus daripada kelihatannya, dan angkamu naik selagi kamu duduk di rumah.',
    khabib: {
      title: 'Khabib Nurmagomedov, dua tahun tanpa bertarung',
      result: 'April 2014 sampai April 2016',
      text: 'Khabib mengalahkan Rafael dos Anjos pada April 2014 dan tidak bertarung selama dua tahun. Selama itu dos Anjos menang lima kali beruntun dan merebut gelar kelas ringan. Tiap kemenangan itu membuat kemenangan Khabib terlihat makin bagus.',
    },
    thatNight:
      'Di halaman sebuah pertarungan, Elo sebelum dan sesudahnya adalah angka pada malam itu, hanya memakai pertarungan sampai saat itu. Angka itu tidak pernah meminjam dari masa depan.',
  },
  away: {
    title: 'Lama absen',
    text: 'Orang berubah. Petarung yang kembali setelah lama absen bisa lebih baik, lebih buruk, atau sekadar lebih tua. Jadi makin panjang jarak antara dua pertarungan, makin lemah angka lama menahan angka baru, dan makin besar pertarungan comeback bisa menggerakkannya.',
    ceiling:
      'Itu berhenti di tiga tahun. Petarung yang absen sembilan tahun diperlakukan sama dengan yang absen tiga tahun.',
  },
  outside: {
    title: 'Pertarungan di luar UFC juga dihitung',
    text: 'Sedikit karier yang dimulai di UFC. Karena itu kami juga menghitung pertarungan profesional di promotor lain, dari liga besar sampai ajang lokal yang kecil. Kemenangan yang sama dihitung 41% dari nilainya di UFC. Kami mencoba bobot dari nol sampai sama dengan UFC, dan bobot itulah yang paling baik memprediksi pertarungan UFC.',
    arrive:
      'Pendatang baru membawa karier itu bersamanya. Kalahkan petarung-petarung bagus di tempat lain, dan kamu masuk UFC dengan angka tinggi. Bedanya paling terasa di pertarungan yang melibatkan pendatang baru: sejak 2021, petarung yang diunggulkan Elo kami memenangi 63% di antaranya, naik dari 56% tanpa karier-karier itu.',
    gaethje: {
      title: 'Justin Gaethje vs. Michael Johnson',
      result: 'Gaethje lewat KO, ronde 2',
      text: 'Ini debut UFC Justin Gaethje, setelah 17 kemenangan dalam 17 pertarungan di tempat lain. Itu bernilai angka mendekati 2000 sebelum pukulan pertama.',
    },
  },
  ranked: {
    title: 'Siapa yang masuk peringkat',
    intro: 'Setiap petarung punya angka. Untuk masuk sebuah peringkat, petarung perlu:',
    needs: [
      'tiga pertarungan di UFC',
      'satu pertarungan dalam 18 bulan terakhir',
      'belum pensiun atau meninggalkan UFC',
    ],
    division:
      'Seorang petarung masuk peringkat di divisi pertarungan terakhirnya. Pound for pound hanyalah angka-angka tertinggi dari semua divisi, pria dan wanita di daftar terpisah.',
    active:
      'Petarung aktif menampilkan angka hari ini. Yang lain menampilkan angka setelah pertarungan UFC terakhirnya.',
    only: 'Hanya petarung UFC yang ada di peringkat, tapi pertarungan mereka di promotor lain ikut dihitung dalam angkanya. Ini peringkat kami sendiri, bukan milik UFC. Kami menampilkan peringkat UFC di samping peringkat kami hanya supaya kamu bisa membandingkan. Peringkat itu tidak pernah masuk ke angka kami.',
  },
  blind: {
    title: 'Apa yang tidak bisa dilihatnya',
    items: [
      '<strong>Pertarungan di luar UFC, dari dekat.</strong> Kami tahu siapa yang menang dan dengan cara apa, tapi tidak tahu siapa yang sedang unggul atau apa isi kartu skornya. Dan untuk lawan yang tidak pernah sampai ke UFC, sebagian kariernya mungkin tidak kami punya.',
      '<strong>Apa pun yang bukan hasil.</strong> Cedera, usia, potong berat badan yang buruk, pertarungan yang diambil dengan persiapan seminggu: angka ini tidak tahu.',
      '<strong>Gaya bertarung.</strong> Ia punya satu angka per petarung. Ia tidak bisa mengatakan bahwa seorang pegulat adalah lawan yang sulit bagi striker tertentu.',
      '<strong>Divisi baru.</strong> Angkanya ikut pindah bersama petarungnya. Ia tidak tahu apa pengaruh tambahan 15 pon.',
      '<strong>Petarung dengan sedikit pertarungan.</strong> Setelah dua atau tiga pertarungan, sebuah angka masih perkiraan kasar. Angkanya makin stabil dengan setiap pertarungan.',
    ],
  },
  chess: {
    title: 'Kenapa ini tidak persis Elo catur',
    /** `<link>` goes to the paper of the method. */
    method:
      'Kami menyebutnya Elo karena ide dan skalanya sama. Matematika di baliknya adalah metode yang lebih baru bernama <link>Whole-History Rating</link>, dibuat oleh Rémi Coulom untuk permainan Go. Itulah bagian yang membaca ulang semua pertarungan. Bobot menurut jenis kemenangan, aturan kemenangan jelas, dan batas tiga tahun adalah buatan kami.',
    tested:
      'Kami memilih masing-masing dengan menguji pada pertarungan yang belum pernah dilihat metode ini: disetel pada 2012 sampai 2020, lalu diperiksa pada 2021 dan sesudahnya. Sebuah aturan hanya bertahan kalau tidak membuat prediksinya lebih buruk.',
  },
  /** What changed in the method. `day` is the date of the change, already written out. */
  changed: {
    title: 'Apa yang berubah',
    outside: (day: string) =>
      `<strong>${day}.</strong> Karier petarung di luar UFC mulai dihitung, dengan 41% dari bobotnya. Sebelumnya, setiap pendatang baru mulai dari 1500.`,
    ceiling: (day: string) =>
      `<strong>${day}.</strong> Lama absen kini melonggarkan sebuah angka paling lama tiga tahun. Sebelumnya tidak ada batasnya.`,
    finishes: (day: string) =>
      `<strong>${day}.</strong> Finish mulai dihitung menurut siapa yang sedang unggul, dan kemenangan yang jelas mulai membuat pemenangnya tetap di atas.`,
  },
  /** `<link>` goes to the page each line talks about. */
  see: {
    title: 'Lihat cara kerjanya',
    rankings: '<link>Peringkatnya</link>, pound for pound dan per divisi',
    records: '<link>Angka terbaik dan kejutan terbesar</link>',
    compare: '<link>Bandingkan dua petarung</link> dan lihat siapa yang diunggulkan Elo kami',
    fights:
      'Setiap halaman pertarungan juga mengatakan apa pengaruh hasilnya pada tiap angka, dan kenapa.',
  },
};
