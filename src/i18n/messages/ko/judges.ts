import type { Messages } from '..';

const count = (n: number) => n.toLocaleString('ko');

/** `/judges` and the page of one official judge (`/judges/<slug>`). */
export const judges: Messages['judges'] = {
  meta: {
    title: '숫자로 보는 UFC 저지: 누가 누구와 일치하나',
    description:
      'UFC 공식 저지 한 명 한 명이 다른 저지들과, 그리고 우리 AI 저지와 얼마나 자주 같은 선수에게 라운드를 주는지 보여드려요.',
  },
  title: '숫자로 보는 UFC 저지',
  /** `<link>` goes to the page that explains our AI judge. */
  intro:
    '공식 저지 한 명 한 명이 옆자리의 저지들과, 그리고 우리 AI 저지와 얼마나 자주 같은 선수에게 라운드를 주는지 보여드려요. <link>우리 AI 저지는 어떻게 채점하나</link>',
  empty: '채점표가 있는 경기를 처음 불러온 뒤에 저지들이 여기에 나와요.',
  field: {
    title: '모든 저지를 합치면',
    text: (rounds, scored, judges) =>
      `판정까지 간 ${count(scored)}경기의 ${count(rounds)}라운드, 저지 ${count(judges)}명의 채점에서 나온 숫자예요. 우리 AI 저지는 이 라운드의 대부분으로 학습했기 때문에 여기서는 숫자가 조금 높게 나와요. 공정한 테스트는 AI 저지 페이지에 있어요.`,
    /** Each one follows a percentage: "86.4%" and then the line. */
    facts: {
      peers: '공식 저지 두 명이 한 라운드를 같은 선수에게 준 비율',
      ai: '우리 AI 저지가 공식 저지와 같은 선수에게 라운드를 준 비율',
      alone: '한 저지가 나머지 두 명과 혼자 달랐던 비율',
    },
  },
  table: {
    title: '저지별로 보기',
    /** `enough` is the fewest fights a judge needs to be in the table. */
    text: (enough) =>
      `${enough}경기 이상을 채점한 저지들이에요. 경기 수가 많은 순서예요. 누가 채점을 가장 잘하는지를 매긴 순위가 아니에요. 다른 저지와 일치한다고 해서 옳다는 뜻은 아니고, 접전 경기를 더 많이 맡은 저지는 다른 저지와 더 자주 엇갈려요. 1~2포인트 차이는 의미가 없어요.`,
    /** Column headers. */
    columns: {
      judge: '저지',
      peers: '다른 저지와 일치',
      ai: '우리 AI 저지와 일치',
      alone: '혼자 다름',
    },
    /** Under a judge's name: how many fights, and the first and last year. */
    career: (scored, from, to) =>
      `${count(scored)}경기, ${from === to ? `${from}년` : `${from}~${to}년`}`,
    more: (judges, enough) =>
      `그 밖의 저지 ${count(judges)}명은 ${enough}경기 미만을 채점했어요. 경기 수가 그렇게 적으면 숫자가 운에 따라 크게 흔들리기 때문에 표에서 뺐어요.`,
  },
  judge: {
    metaTitle: (name) => `${name}: 숫자로 보는 UFC 저지`,
    /** `peers` and `ai` are percentages already written out: "86.4%". */
    metaDescription: (name, scored, peers, ai) =>
      `${name}: UFC ${scored}경기 채점. 다른 공식 저지와 같은 라운드 승자를 고른 비율은 ${peers}, 우리 AI 저지와는 ${ai}.`,
    all: '모든 저지',
    /** `from` and `to` are the first and the last year on the cards we have. */
    intro: (scored, rounds, from, to) =>
      `판정까지 간 UFC ${count(scored)}경기, 모두 ${count(rounds)}라운드의 공식 저지였어요. ${from === to ? `${from}년` : `${from}년부터 ${to}년까지`}의 기록이에요.`,
    /** The label of the three numbers, for screen readers. */
    numbers: (name) => `${name}의 숫자`,
    /** Each one follows a percentage. */
    facts: {
      peers: '다른 공식 저지와 같은 라운드 승자를 고른 비율',
      ai: '우리 AI 저지와 같은 라운드 승자를 고른 비율',
      alone: '나머지 두 저지와 혼자 달랐던 비율',
    },
    /** The same percentage for every judge together. */
    allJudges: (share) => `모든 저지: ${share}`,
    /** `<link>` goes to the page that explains our AI judge. */
    caveat: {
      few: '경기 수가 이렇게 적으면 숫자가 운에 따라 크게 흔들려요. 라운드 하나로 몇 포인트씩 움직여요. <link>우리 AI 저지는 어떻게 채점하나</link>',
      enough:
        '다른 저지와 일치한다고 해서 옳다는 뜻은 아니고, 접전 경기를 더 많이 맡은 저지는 다른 저지와 더 자주 엇갈려요. <link>우리 AI 저지는 어떻게 채점하나</link>',
    },
    split: {
      title: '채점표가 갈렸을 때',
      none: '우리가 가진 이 저지의 채점표 중에는 스플릿 판정이나 머저리티 판정이 없어요.',
      text: '채점표 세 장이 같은 승자를 가리키지 않은 스플릿 판정과 머저리티 판정이에요.',
      /** How many split fights, and in how many this judge's card had the winner ahead, the loser ahead or a draw. */
      summary: (scored, had) =>
        `${count(scored)}경기. 이 저지의 채점표: ${[
          had.winner > 0 && `승자 우세 ${had.winner}경기`,
          had.loser > 0 && `패자 우세 ${had.loser}경기`,
          had.draw > 0 && `무승부 ${had.draw}경기`,
        ]
          .filter((part) => part !== false)
          .join(', ')}.`,
      /** The label of the list, for screen readers. */
      label: '갈린 채점표',
      recent: (shown) => `가장 최근 ${shown}경기예요.`,
      beat: (winner, loser) => `${winner}, ${loser}에게 승리`,
      /** `how` is how the fight ended, a sentence without its full stop; `day` is the date written out. */
      where: (how, event, day) => `${how}. ${event}, ${day}`,
      /** Who this judge's card had ahead. */
      side: { winner: '승자 쪽으로 채점', loser: '패자 쪽으로 채점', draw: '무승부로 채점' },
    },
  },
};
