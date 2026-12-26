import { plural } from '@/core/format';
import type { Messages } from '..';

/** `/compare/path`: from one fighter to another through wins. */
export const path: Messages['path'] = {
  meta: {
    title: 'Ścieżka do wygranej: od dowolnego zawodnika UFC do innego',
    description:
      'A pokonał B, który pokonał C: najkrótszy łańcuch wygranych między dwoma zawodnikami UFC. Matt Serra dociera do Jona Jonesa w czterech krokach.',
  },
  kicker: 'Ścieżka do wygranej',
  /** Before the reader picks anyone. */
  title: 'Kto pokonał kogoś, kto pokonał…',
  intro:
    'Wybierz dwóch zawodników. Szukamy najkrótszego łańcucha wygranych od jednego do drugiego.',
  found: {
    title: (from, to, steps) =>
      steps === 1 ? `${from} pokonuje ${to}` : `${from} pokonuje ${to}, w ${steps} krokach`,
    text: (steps, met) =>
      steps === 1
        ? 'Bez objazdu: ta walka naprawdę się odbyła.'
        : `Łańcuch wygranych jedna po drugiej, razem ${steps}.${met ? '' : ' Ci dwoje nigdy nie walczyli ze sobą w walkach z tego serwisu.'}`,
  },
  none: {
    title: (from, to) => `Brak ścieżki: ${from} → ${to}`,
    text: 'Idź po każdej wygranej i po wygranych każdego pokonanego, a i tak tam nie dojdziesz.',
    reverse: 'Spróbuj w drugą stronę',
  },
  form: { from: 'Od', to: 'Do', submit: 'Znajdź ścieżkę' },
  /** Between two fighters of the chain. */
  beat: 'pokonuje',
  where: (event, day) => `${event}, ${day}`,
  more: {
    title: 'Więcej dziwnych ścieżek',
    pair: (from, to) => `${from} → ${to}`,
    /** `names` is a ready list: "Santos and Martins". */
    through: (names) => `Przez: ${names}`,
    steps: (steps) =>
      `${steps} ${plural('pl', steps, { one: 'krok', few: 'kroki', many: 'kroków', other: 'kroków' })}`,
    surprise: 'Zaskocz mnie',
  },
  note: 'Zawsze najkrótsza ścieżka, z oficjalnych wyników walk z tego serwisu. Nie każda para ją ma. To zabawa: nie mówi nic o tym, kto by wygrał.',
};
