import type { Messages } from '..';

/**
 * `/ai-judge`: how our AI judge scores a round. Every number in these texts is typed by hand and logged in
 * referee_model/docs/pagina_juiz.md: a translation keeps the numbers as they are.
 */
export const aiJudge: Messages['aiJudge'] = {
  title: 'Cara juri AI kami menilai satu ronde',
  dek: 'Ia membaca statistik satu ronde dan mengatakan kepada siapa para juri akan memberikannya. Ia belajar dari 29.361 skor asli.',
  metaDescription:
    'Apa yang dilihat juri AI kami, bagaimana kami melatihnya, seberapa sering ia sepakat dengan juri resmi UFC, dan apa yang tidak bisa dilihatnya.',
  /** `day` is a date, already written out. */
  updated: (day: string) => `Diperbarui ${day}`,
  intro:
    'Juri di tepi oktagon menonton satu ronde lalu memilih pemenangnya. Juri AI kami tidak pernah menonton pertarungannya. Ia menerima angka-angka ronde itu, membandingkan kedua petarung, dan menjawab satu pertanyaan: kepada siapa para juri akan memberikan ronde ini, dan seberapa yakin kita akan jawaban itu?',
  looks: {
    title: 'Apa yang dilihatnya',
    intro: 'Untuk setiap petarung, di setiap ronde, ia membaca:',
    items: [
      'Serangan yang masuk dan yang meleset, dipisah menurut kepala, badan, dan kaki, serta menurut jarak, clinch, dan pertarungan bawah',
      'Knockdown',
      'Takedown yang berhasil dan yang dicoba',
      'Percobaan submission dan reversal',
      'Waktu kontrol: berapa lama seorang petarung menahan lawannya di bawah atau di pagar',
    ],
    striking:
      'Serangan adalah yang paling penting. Saat kami menyembunyikan serangan dan knockdown darinya dalam sebuah uji, ia jauh lebih jarang sepakat dengan para juri, turun hampir 14 poin dari 100. Menyembunyikan waktu kontrol hanya menurunkan kurang dari 2.',
    blind:
      'Ia tidak tahu nama, odds, penonton, atau siapa yang memenangi ronde sebelumnya. Tukar posisi kedua petarung, dan jawabannya berbalik persis.',
  },
  trained: {
    title: 'Bagaimana kami melatihnya',
    rounds:
      'Kami memperlihatkan kepadanya 9.883 ronde dari 3.129 pertarungan UFC yang berakhir di kartu skor, dari Februari 2013 sampai Juni 2026. Di samping tiap ronde ada skor dari para juri resmi, 29.361 seluruhnya. Ia belajar angka mana yang cenderung memenangi ronde, dan seberapa besar bobot masing-masing.',
    recent:
      'Ronde yang baru dihitung lebih besar, karena cara menilai berubah: sebuah ronde kehilangan setengah bobotnya setiap delapan tahun. Di dalamnya ada tiga model yang menilai ronde secara terpisah, dan kami memakai rata-ratanya.',
    disagreed:
      'Saat para juri berbeda pendapat soal satu ronde, ia mempelajari itu juga. Karena itu ia bisa mengatakan sebuah ronde ketat, bukan cuma menyebut pemenangnya.',
  },
  agrees: {
    title: 'Seberapa sering ia sepakat dengan para juri',
    intro:
      'Kami mengujinya pada pertarungan yang belum pernah dilihatnya: 112 keputusan juri UFC dari Juli sampai Desember 2026. Inilah seberapa sering masing-masing memilih pemenang ronde yang sama dengan seorang juri resmi.',
    /** Who picked the round winner, each next to a percentage. */
    who: {
      judge: 'Juri resmi lainnya',
      ai: 'Juri AI kami',
      strikes: 'Memberikan ronde kepada yang mendaratkan lebih banyak serangan signifikan',
    },
    percent: (share: number) => `${share}%`,
    close:
      'Jadi ia sudah dekat dengan seberapa sering dua juri manusia saling sepakat, tapi masih di bawahnya. Dengan 112 pertarungan, angka sebenarnya bisa berada di mana saja dari sekitar 80% sampai 86%.',
    /** `<link>` goes to the list of fights. */
    everyFight:
      'Di <link>halaman berisi semua pertarungan</link>, tingkat kesepakatannya terlihat lebih tinggi. Sebagian besar pertarungan itu ada dalam data latihannya, jadi ia sudah melihat jawabannya. Uji di atas adalah yang adil.',
    /** `<link>` goes to the page of the official judges. */
    humans:
      'Para juri manusia juga punya angka. Lihat seberapa sering <link>tiap juri resmi</link> sepakat dengan dua juri lainnya, dan dengan juri AI kami.',
  },
  percentage: {
    title: 'Apa arti persentasenya',
    /** `<link>` goes to the page of that fight. */
    example:
      'Ambil <link>ronde 3 Petr Yan vs. Merab Dvalishvili</link> di UFC 333. Dvalishvili mendaratkan 31 serangan signifikan berbanding 24 milik Yan, tapi gagal di semua 13 percobaan takedown. Juri AI kami memberikan ronde itu kepada Dvalishvili dengan keyakinan hanya 57%. Ketiga juri memberikannya kepada Yan, dan ronde itulah yang menentukan pertarungan.',
    near: 'Angka di dekat 50% berarti statistik tidak bisa memutuskannya. Di situlah para juri terbelah, dan di situ pula ia paling sering meleset. Kami memeriksanya pada 441 keputusan juri dengan versi sebelumnya, yang menilai hampir semua ronde dengan cara yang sama. Saat ketiga juri sepakat soal satu ronde, ia cocok dengan mereka 91% dari seluruh ronde itu. Saat mereka terbelah dua lawan satu, ia berpihak pada yang dua hanya 65%.',
  },
  blind: {
    title: 'Apa yang tidak bisa dilihatnya',
    /** `<link>` goes to the text of the Unified Rules. */
    damage:
      '<strong>Kerusakan.</strong> <link>Unified Rules</link> meminta juri melihat lebih dulu dampak dari serangan dan grappling. Sebuah jab dan sebuah pukulan yang membuat lawan goyah sama-sama satu serangan di statistik.',
    when: '<strong>Kapan terjadinya.</strong> Ia menerima total satu ronde, bukan urutannya. Rentetan serangan di akhir ronde dihitung sama dengan yang di awal.',
    tenEight:
      '<strong>Ronde 10-8.</strong> Ronde seperti itu jarang, dan ia buruk dalam hal ini. Dalam uji yang sama dengan versi sebelumnya, hanya sekitar setengah dari 10-8 yang diberikannya cocok dengan 10-8 seorang juri.',
    deserved:
      '<strong>Siapa yang pantas.</strong> Ia belajar dari juri sungguhan, jadi ia ikut meniru kesalahan mereka. Kalau ia berbeda dari sebuah kartu skor, itu bukan bukti bahwa para juri keliru.',
  },
  scores: {
    title: 'Pertarungan mana yang dinilainya',
    text: 'Hanya ronde lima menit penuh dengan statistik lengkap, sejak UFC 28 pada November 2000. Itu ajang UFC pertama yang memakai Unified Rules. Kalau wasit mengurangi satu poin, kami menguranginya juga dari kartunya. Tidak satu pun dari ini adalah kartu skor resmi.',
  },
  tryIt: {
    title: 'Cobalah di ronde ketat berikutnya',
    text: 'Sebelum skor dibacakan, tanyakan apa yang terlewat oleh statistik. Siapa yang kesakitan? Siapa yang mendaratkan pukulan yang mengubah ronde? Kalau jawabanmu bukan petarung dengan serangan lebih banyak, itulah ronde tempat juri AI kami bisa keliru.',
  },
  /** `<data>` links to the data set and `<license>` to its license: keep both names as they are. */
  credits:
    'Data latihan: <data>nlbair/ufc-data</data> oleh N. Bair, <license>CC BY 4.0</license>, disusun dari UFCStats dan MMA Decisions.',
};
