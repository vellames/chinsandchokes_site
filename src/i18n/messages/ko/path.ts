import type { Messages } from '..';

/** `/compare/path`: from one fighter to another through wins. */
export const path: Messages['path'] = {
  meta: {
    title: '승리로 잇는 길: 어느 UFC 선수에서 다른 선수까지',
    description:
      'A가 B를 이겼고, B는 C를 이겼다. 두 UFC 선수를 잇는 가장 짧은 승리의 사슬이에요. Matt Serra에서 Jon Jones까지는 네 단계예요.',
  },
  kicker: '승리로 잇는 길',
  /** Before the reader picks anyone. */
  title: '누구를 이긴 누구를 누가 이겼나…',
  intro:
    '선수 두 명을 골라 주세요. 한 선수에서 다른 선수까지 이어지는 가장 짧은 승리의 사슬을 찾아드려요.',
  found: {
    title: (from, to, steps) =>
      steps === 1 ? `${from}, ${to}에게 승리` : `${from}, ${steps}단계 만에 ${to}에게 승리`,
    text: (steps, met) =>
      steps === 1
        ? '돌아갈 것 없이, 실제로 있었던 경기예요.'
        : `${steps}번의 승리가 차례로 이어진 사슬이에요.${met ? '' : ' 이 사이트 기록으로는 두 선수가 직접 맞붙은 적은 없어요.'}`,
  },
  none: {
    title: (from, to) => `${from}에서 ${to}까지 가는 길이 없어요`,
    text: '모든 승리를 따라가고, 진 선수들의 승리까지 다 따라가도 닿지 않아요.',
    reverse: '반대 방향으로 해 보기',
  },
  form: { from: '출발', to: '도착', submit: '길 찾기' },
  /** Between two fighters of the chain. */
  beat: '이긴 상대:',
  where: (event, day) => `${event}, ${day}`,
  more: {
    title: '신기한 길 더 보기',
    pair: (from, to) => `${from} → ${to}`,
    /** `names` is a ready list: "Santos, Martins". */
    through: (names) => `${names} 경유`,
    steps: (steps) => `${steps}단계`,
    surprise: '아무거나 보여주세요',
  },
  note: '언제나 가장 짧은 길이고, 이 사이트에 있는 경기의 공식 결과를 써요. 모든 쌍에 길이 있는 건 아니에요. 이건 놀이예요. 누가 이길지에 대해서는 아무것도 말해 주지 않아요.',
};
