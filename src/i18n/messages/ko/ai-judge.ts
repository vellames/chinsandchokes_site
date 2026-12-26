import type { Messages } from '..';

/**
 * `/ai-judge`: how our AI judge scores a round. Every number in these texts is typed by hand and logged in
 * referee_model/docs/pagina_juiz.md: a translation keeps the numbers as they are.
 */
export const aiJudge: Messages['aiJudge'] = {
  title: '우리 AI 저지는 라운드를 어떻게 채점하나',
  dek: '한 라운드의 스탯을 읽고, 저지들이 누구에게 그 라운드를 줄지 말해요. 실제 채점 29,361건에서 배웠어요.',
  metaDescription:
    '우리 AI 저지가 무엇을 보는지, 어떻게 학습시켰는지, UFC 공식 저지와 얼마나 자주 일치하는지, 그리고 무엇을 보지 못하는지.',
  /** `day` is a date, already written out. */
  updated: (day) => `${day} 업데이트`,
  intro:
    '케이지 옆의 저지는 라운드를 지켜보고 승자를 골라요. 우리 AI 저지는 경기를 전혀 보지 않아요. 그 라운드의 숫자를 받아서 두 선수를 비교하고, 한 가지 질문에 답해요. 저지들은 이 라운드를 누구에게 줄까, 그리고 얼마나 확신할 수 있을까?',
  looks: {
    title: '무엇을 보나',
    intro: '선수마다, 라운드마다 이런 숫자를 읽어요.',
    items: [
      '적중한 타격과 빗나간 타격. 머리, 바디, 다리로 나누고, 거리전, 클린치, 그라운드로도 나눠요',
      '넉다운',
      '성공한 테이크다운과 시도한 테이크다운',
      '서브미션 시도와 리버설',
      '컨트롤 타임: 한 선수가 상대를 바닥에 눌러 두거나 펜스에 붙여 둔 시간',
    ],
    striking:
      '가장 중요한 건 타격이에요. 테스트에서 타격과 넉다운을 가렸더니, 저지들과 일치하는 비율이 100 중 거의 14포인트나 떨어졌어요. 컨트롤 타임을 가렸을 때는 2포인트도 안 떨어졌어요.',
    blind:
      '선수 이름도, 배당률도, 관중도, 앞 라운드를 누가 이겼는지도 몰라요. 두 선수의 자리를 바꾸면 답도 정확히 뒤집혀요.',
  },
  trained: {
    title: '어떻게 학습시켰나',
    rounds:
      '2013년 2월부터 2026년 6월까지 판정까지 간 UFC 3,129경기의 9,883라운드를 보여줬어요. 라운드마다 공식 저지들이 매긴 채점이 붙어 있었고, 모두 29,361건이에요. 어떤 숫자가 라운드를 이기게 하는지, 각각 얼마나 중요한지를 여기서 배웠어요.',
    recent:
      '채점 경향은 바뀌기 때문에 최근 라운드일수록 더 크게 반영해요. 한 라운드의 비중은 8년마다 절반으로 줄어요. 안에서는 모델 세 개가 따로 라운드를 채점하고, 우리는 그 평균을 써요.',
    disagreed:
      '저지들의 의견이 갈린 라운드도 그대로 배웠어요. 그래서 승자만 말하는 게 아니라, 팽팽한 라운드였다고도 말할 수 있어요.',
  },
  agrees: {
    title: '저지들과 얼마나 자주 일치하나',
    intro:
      '한 번도 본 적 없는 경기로 테스트했어요. 2026년 7월부터 12월까지의 UFC 판정 112경기예요. 아래는 각각이 공식 저지 한 명과 같은 라운드 승자를 고른 비율이에요.',
    /** Who picked the round winner, each next to a percentage. */
    who: {
      judge: '다른 공식 저지',
      ai: '우리 AI 저지',
      strikes: '유효타를 더 많이 맞힌 선수에게 라운드를 주는 방식',
    },
    percent: (share) => `${share}%`,
    close:
      '그러니까 사람 저지 두 명이 서로 일치하는 비율에 가깝지만, 아직은 그보다 낮아요. 112경기로 잰 숫자라서, 실제 값은 대략 80%에서 86% 사이 어디든 될 수 있어요.',
    /** `<link>` goes to the list of fights. */
    everyFight:
      '<link>모든 경기가 있는 페이지</link>에서는 일치율이 더 높게 보여요. 그 경기들은 대부분 학습에 쓰였기 때문에, 이미 답을 본 셈이에요. 공정한 건 위의 테스트예요.',
    /** `<link>` goes to the page of the official judges. */
    humans:
      '사람 저지에게도 숫자가 있어요. <link>공식 저지 한 명 한 명</link>이 나머지 두 저지와, 그리고 우리 AI 저지와 얼마나 자주 일치하는지 보세요.',
  },
  percentage: {
    title: '퍼센트는 무슨 뜻인가',
    /** `<link>` goes to the page of that fight. */
    example:
      'UFC 333의 <link>Petr Yan vs. Merab Dvalishvili 3라운드</link>를 볼까요. Dvalishvili는 유효타를 31회 맞혔고 Yan은 24회였지만, 테이크다운은 13번 시도해서 한 번도 성공하지 못했어요. 우리 AI 저지는 이 라운드를 Dvalishvili에게 줬고, 확신도는 겨우 57%였어요. 저지 3명은 모두 Yan에게 줬고, 그 라운드가 승부를 갈랐어요.',
    near: '50%에 가까운 숫자는 스탯만으로는 결론이 안 난다는 뜻이에요. 저지들의 채점이 갈리는 곳도, AI 저지가 가장 많이 틀리는 곳도 거기예요. 거의 모든 라운드를 똑같이 채점하는 이전 버전으로 판정 441경기에서 확인해 봤어요. 저지 3명이 모두 일치한 라운드에서는 91%가 저지들과 같았어요. 2대 1로 갈린 라운드에서는 두 명 쪽과 같은 경우가 65%뿐이었어요.',
  },
  blind: {
    title: '무엇을 보지 못하나',
    /** `<link>` goes to the text of the Unified Rules. */
    damage:
      '<strong>데미지.</strong> <link>통합 룰</link>은 저지에게 타격과 그래플링의 임팩트를 가장 먼저 보라고 해요. 그런데 스탯에서는 잽 하나도, 상대를 휘청거리게 한 펀치도 똑같이 타격 한 번이에요.',
    when: '<strong>언제 일어났는지.</strong> 라운드의 합계만 받고, 순서는 받지 않아요. 막판 몰아치기도 초반 몰아치기와 똑같이 계산돼요.',
    tenEight:
      '<strong>10-8 라운드.</strong> 드물게 나오고, AI 저지가 잘 못 맞혀요. 이전 버전으로 한 같은 테스트에서, AI 저지가 10-8로 본 라운드 중 저지의 10-8과 일치한 건 절반 정도뿐이었어요.',
    deserved:
      '<strong>누가 이길 만했는지.</strong> 실제 저지들에게서 배웠기 때문에 그들의 실수도 따라 해요. AI 저지가 채점표와 다르다고 해서 저지들이 틀렸다는 증거가 되지는 않아요.',
  },
  scores: {
    title: '어떤 경기를 채점하나',
    text: '스탯이 빠짐없이 있는 5분짜리 온전한 라운드만 채점해요. 2000년 11월의 UFC 28부터예요. 통합 룰로 치른 UFC의 첫 대회였어요. 레퍼리가 감점을 줬다면 AI 저지의 채점표에서도 그만큼 빼요. 이 가운데 공식 채점표는 하나도 없어요.',
  },
  tryIt: {
    title: '다음 접전 라운드에서 직접 해 보세요',
    text: '채점이 발표되기 전에, 스탯이 놓칠 만한 게 무엇인지 생각해 보세요. 누가 데미지를 입었나요? 라운드의 흐름을 바꾼 타격은 누가 맞혔나요? 답이 타격 수가 더 많은 선수가 아니라면, 우리 AI 저지가 틀릴 수 있는 라운드예요.',
  },
  /** `<data>` links to the data set and `<license>` to its license: keep both names as they are. */
  credits:
    '학습 데이터: N. Bair의 <data>nlbair/ufc-data</data>, <license>CC BY 4.0</license>. UFCStats와 MMA Decisions를 바탕으로 만든 데이터예요.',
};
