import type { Messages } from '..';

const count = (n: number) => n.toLocaleString('id-ID');
const fights = (n: number) => `${count(n)} pertarungan`;

/** "a", "a dan b", "a, b, dan c". */
const list = (parts: readonly string[]) =>
  parts.length <= 2 ? parts.join(' dan ') : `${parts.slice(0, -1).join(', ')}, dan ${parts.at(-1)}`;

/** `/judges` and the page of one official judge (`/judges/<slug>`). */
export const judges: Messages['judges'] = {
  meta: {
    title: 'Juri UFC dalam angka: siapa sepakat dengan siapa',
    description:
      'Seberapa sering tiap juri resmi UFC memberikan ronde kepada petarung yang sama dengan juri lain, dan dengan juri AI kami.',
  },
  title: 'Juri UFC dalam angka',
  /** `<link>` goes to the page that explains our AI judge. */
  intro:
    'Seberapa sering tiap juri resmi memberikan ronde kepada petarung yang sama dengan juri yang duduk di sebelahnya, dan dengan juri AI kami. <link>Cara kerja juri AI kami</link>',
  empty: 'Para juri muncul di sini setelah impor pertama pertarungan yang punya kartu skor.',
  field: {
    title: 'Semua juri digabung',
    text: (rounds: number, scored: number, judges: number) =>
      `Dari ${count(rounds)} ronde di ${count(scored)} pertarungan yang berakhir di kartu skor, dinilai oleh ${count(judges)} juri. Juri AI kami belajar dari sebagian besar ronde ini, jadi angkanya di sini sedikit terlalu tinggi: uji yang adil ada di halamannya sendiri.`,
    /** Each one ends a sentence that starts with a percentage: "86,4% dari seluruh kesempatan, ...". */
    facts: {
      peers: 'dari seluruh kesempatan, dua juri resmi memberikan ronde kepada petarung yang sama',
      ai: 'dari seluruh kesempatan, juri AI kami memberikannya kepada petarung yang sama dengan seorang juri resmi',
      alone: 'dari seluruh kesempatan, seorang juri sendirian melawan dua juri lainnya',
    },
  },
  table: {
    title: 'Juri demi juri',
    /** `enough` is the fewest fights a judge needs to be in the table. */
    text: (enough: number) =>
      `Para juri dengan ${enough} pertarungan atau lebih, dari yang paling sering bertugas. Ini bukan peringkat siapa yang menilai paling baik: sepakat dengan juri lain tidak sama dengan benar, dan juri yang lebih sering mendapat pertarungan ketat akan lebih sering berbeda. Selisih satu atau dua poin hanyalah kebetulan.`,
    /** Column headers. */
    columns: {
      judge: 'Juri',
      peers: 'Sama dengan juri lain',
      ai: 'Sama dengan juri AI kami',
      alone: 'Sendirian',
    },
    /** Under a judge's name: how many fights, and the first and last year. */
    career: (scored: number, from: string, to: string) =>
      `${fights(scored)}, ${from === to ? from : `${from} sampai ${to}`}`,
    more: (judges: number, enough: number) =>
      `${count(judges)} juri lainnya menilai kurang dari ${enough} pertarungan. Dengan sesedikit itu, angkanya naik turun karena kebetulan, jadi mereka tidak masuk tabel.`,
  },
  judge: {
    metaTitle: (name: string) => `${name}: juri UFC dalam angka`,
    /** `peers` and `ai` are percentages already written out: "86.4%". */
    metaDescription: (name: string, scored: number, peers: string, ai: string) =>
      `${name} menilai ${scored} pertarungan UFC. Pemenang ronde yang sama dengan juri resmi lain ${peers} dari seluruh kesempatan, dan dengan juri AI kami ${ai}.`,
    all: 'Semua juri',
    /** `from` and `to` are the first and the last year on the cards we have. */
    intro: (scored: number, rounds: number, from: string, to: string) =>
      `Juri resmi di ${count(scored)} pertarungan UFC yang berakhir di kartu skor, ${count(rounds)} ronde seluruhnya, ${from === to ? `pada ${from}` : `dari ${from} sampai ${to}`}.`,
    /** The label of the three numbers, for screen readers. */
    numbers: (name: string) => `Angka-angka ${name}`,
    /** Each one ends a sentence that starts with a percentage. */
    facts: {
      peers: 'dari seluruh kesempatan, pemenang ronde yang sama dengan juri resmi lain',
      ai: 'dari seluruh kesempatan, pemenang ronde yang sama dengan juri AI kami',
      alone: 'dari seluruh kesempatan, sendirian melawan dua juri lainnya',
    },
    /** The same percentage for every judge together. */
    allJudges: (share: string) => `Semua juri: ${share}`,
    /** `<link>` goes to the page that explains our AI judge. */
    caveat: {
      few: 'Dengan pertarungan sesedikit ini, angka-angkanya naik turun karena kebetulan: satu ronde saja menggesernya beberapa poin. <link>Cara kerja juri AI kami</link>',
      enough:
        'Sepakat dengan juri lain tidak sama dengan benar, dan juri yang lebih sering mendapat pertarungan ketat akan lebih sering berbeda. <link>Cara kerja juri AI kami</link>',
    },
    split: {
      title: 'Saat kartu skor terbelah',
      none: 'Tidak ada keputusan terbelah atau mayoritas di kartu yang kami punya dari juri ini.',
      text: 'Keputusan terbelah dan mayoritas, saat ketiga kartu tidak menyebut pemenang yang sama.',
      /** How many split fights, and in how many this judge's card had the winner ahead, the loser ahead or a draw. */
      summary: (
        scored: number,
        had: { readonly winner: number; readonly loser: number; readonly draw: number },
      ) =>
        `${fights(scored)}. Kartunya mengunggulkan ${list(
          [
            had.winner > 0 && `sang pemenang di ${had.winner}`,
            had.loser > 0 && `yang kalah di ${had.loser}`,
            had.draw > 0 && `hasil imbang di ${had.draw}`,
          ].filter((part) => part !== false),
        )}.`,
      /** The label of the list, for screen readers. */
      label: 'Kartu yang terbelah',
      recent: (shown: number) => `${shown} yang terbaru.`,
      beat: (winner: string, loser: string) => `${winner} mengalahkan ${loser}`,
      /** `how` is how the fight ended, a sentence without its full stop; `day` is the date written out. */
      where: (how: string, event: string, day: string) => `${how}. ${event}, ${day}`,
      /** Who this judge's card had ahead. */
      side: { winner: 'Memilih pemenang', loser: 'Memilih yang kalah', draw: 'Memberi imbang' },
    },
  },
};
