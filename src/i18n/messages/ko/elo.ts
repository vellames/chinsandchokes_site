import type { Messages } from '..';

/**
 * `/elo`: how our Elo works, with real fights. Every number in these texts is typed by hand and logged in
 * referee_model/docs/pagina_elo.md: a translation keeps the numbers as they are.
 *
 * An example has the fight as its `title`, how it ended as its `result` and what it shows as its `text`.
 */
export const elo: Messages['elo'] = {
  title: '우리 Elo는 어떻게 계산하나',
  dek: '선수마다 숫자 하나. 누가 누구를 어떻게 이겼는지, 결과만으로 만들어요. 무엇이 이 숫자를 움직이는지 실제 경기로 보여드려요.',
  metaDescription:
    '모든 UFC 선수를 어떻게 평가하는지: 1승의 값어치, 이변이 더 크게 반영되는 이유, 공백기의 영향, 숫자가 놓치는 것까지 실제 UFC 경기를 예로 들어 설명해요.',
  /** `day` is a date, already written out. */
  updated: (day) => `${day} 업데이트`,
  short: {
    title: '짧게 말하면',
    what: 'Elo는 체스에서 온 평가 방식이에요. 선수마다 숫자가 하나씩 있어요. 이기면 올라가고, 지면 내려가요. 강한 상대를 이기면 많이 올라가요. 이길 거라 예상된 상대를 이기면 거의 움직이지 않아요.',
    start:
      'UFC에서 시작한 커리어는 1500에서 출발해요. 다른 곳에서 시작한 커리어는 1200 정도에서 출발해서 스스로 올라와야 해요. 투표하는 사람은 없고, 벨트나 이름값이나 하이라이트 장면으로 점수를 더 받는 선수도 없어요. 이 숫자는 누가 누구와 싸웠고, 누가 어떻게 이겼는지만 알아요.',
    points: [
      '이변은 모두가 예상한 승리보다 숫자를 더 크게 움직여요.',
      '이기고 있던 선수의 피니시는 접전 판정보다 크게 반영돼요.',
      '확실하게 이기면, 이긴 상대보다 계속 위에 있어요.',
      '새 경기가 들어올 때마다 옛 경기도 다시 읽어요.',
      '공백기가 길수록 숫자가 쉽게 움직여요. 다만 한계가 있어요.',
    ],
    rest: '이 페이지의 나머지는 이것들을 하나씩 설명해요.',
  },
  gap: {
    title: '점수 차이가 뜻하는 것',
    intro:
      '숫자 하나만으로는 알 수 있는 게 별로 없어요. 중요한 건 두 선수의 차이예요. 차이가 클수록 높은 쪽이 더 자주 이겨야 해요.',
    /** The label of the table, for screen readers. */
    table: 'Elo 차이별 승리 확률',
    /** Column headers. */
    columns: { gap: '차이', chance: '높은 쪽의 확률' },
    points: (gap) => `${gap}점`,
    percent: (value) => `${value}%`,
    coinFlip:
      '그러니까 50점 차이는 거의 동전 던지기예요. 숫자가 거의 붙어 있다면 누가 3위이고 누가 4위인지에 큰 의미를 두지 마세요.',
    chess:
      '체스에서 400점 차이는 우세한 쪽이 한 번 질 동안 열 번 이긴다는 뜻이에요. MMA에서는 그만큼 우세한 쪽도 훨씬 덜 이겨요. 펀치 한 방으로 경기가 끝나니까요. 2012년부터 2020년까지의 UFC 경기로 재 보니, 여기서는 725점이 차이 나야 1패당 10승이 나와요. 그 뒤의 경기에서도 그대로 맞았어요.',
    /** `<link>` goes to the page that checks our Elo against the results. */
    favors:
      '이건 우리 Elo가 누구의 우세로 보는지를 말할 뿐, 누가 이길지를 말하는 게 아니고 베팅 조언도 아니에요. <link>우리 Elo가 얼마나 자주 맞는지</link>는 연도별로 공개해서 검증해요.',
  },
  surprise: {
    title: '이변은 숫자를 더 크게 움직여요',
    text: '경기 전에 두 숫자는 이미 누가 이겨야 하는지 말하고 있어요. 결과는 그 예상과 비교돼요. 우세했던 선수가 이기면 예상대로 한 것이라 조금만 얻어요. 언더독이 이기면 숫자가 틀렸다는 걸 보여준 것이라, 숫자가 많이 움직여요.',
    serra: {
      title: 'Matt Serra vs. Georges St-Pierre',
      result: 'Serra, 1라운드 KO',
      text: '우리 Elo가 Serra에게 준 확률은 16%였어요. 그는 1라운드에 챔피언을 끝냈고, 그 하룻밤이 315점의 값어치를 했어요.',
    },
    jones: {
      title: 'Jon Jones vs. Dominick Reyes',
      result: 'Jones, 만장일치 판정',
      text: 'Jones는 거의 500점 앞서 있었고 접전 판정으로 이겼어요. 타이틀 방어였는데, 값어치는 12점이었어요.',
    },
  },
  how: {
    title: '어떻게 이겼는지가 중요해요',
    intro:
      '모든 승리가 선수에 대해 똑같은 걸 말해 주지는 않아요. 그래서 결과마다 비중이 있어요. 종류별로 100 중 얼마나 반영되는지 보세요.',
    /** The kinds of result, each next to how much it counts. */
    weights: {
      clearFinish: '확실히 이기고 있던 선수의 피니시',
      typicalFinish: '일반적인 피니시',
      evenFinish: '팽팽한 경기에서 나온 피니시',
      comebackFinish: '역전 피니시 (승자가 확실히 밀리고 있던 경우)',
      wideDecision: '판정, 모든 채점표에서 전 라운드 승리 (30-27)',
      closeDecision: '판정, 모든 채점표에서 한 라운드 차 (29-28)',
      splitDecision: '스플릿 판정',
      draw: '무승부',
    },
    decisions:
      '<strong>판정.</strong> 채점표 세 장을 읽어요. 저지들이 차이를 크게 볼수록 승리가 더 크게 반영돼요. 스플릿 판정은 저지들끼리도 의견이 갈린 것이라 숫자가 거의 움직이지 않아요. 노 콘테스트는 아예 반영되지 않아요.',
    /** `<link>` goes to the page that explains our AI judge. */
    finishes:
      '<strong>피니시.</strong> KO나 서브미션은 그때까지 누가 이기고 있었는지에 따라 반영돼요. 그걸 알기 위해, 실제 채점표로 학습한 모델이 라운드별 스탯을 읽어요. <link>우리 AI 저지</link>와 같은 발상이에요. 경기를 끝낸 타격 자체는 빼요. 우리가 묻는 건 그 타격이 들어가기 전에 누가 앞서 있었느냐예요.',
    comeback:
      '역전승을 왜 더 작게 반영할까요? 모든 라운드를 지다가 한 방을 맞힌 선수는, 압도하다가 끝낸 선수보다 보여준 게 적어요. 예측도 더 잘 맞아요. 이후 경기들로 테스트해 보니, 피니시를 이렇게 반영했을 때 우리 Elo가 주는 확률이 더 정확해졌어요.',
    same: '같은 두 선수가 8개월 간격으로 치른 두 경기가 그 차이를 보여줘요.',
    first: {
      title: 'Islam Makhachev vs. Alexander Volkanovski',
      result: 'Makhachev, 만장일치 판정',
      text: '접전 판정이었어요. 저지 두 명이 48-47로 채점했어요. 100 중 27만큼 반영됐어요.',
    },
    second: {
      title: 'Islam Makhachev vs. Alexander Volkanovski 2',
      result: 'Makhachev, 1라운드 KO',
      text: '1라운드 KO는 100 중 89만큼 반영됐어요. 두 경기 모두 경기 전 숫자는 거의 같았는데, 이 승리는 첫 번째 승리의 거의 두 배 값어치였어요.',
    },
    silva: {
      title: 'Anderson Silva vs. Chael Sonnen',
      result: 'Silva, 5라운드 서브미션',
      text: 'Sonnen은 모든 라운드를 이기고 있다가 5라운드에 서브미션에 걸렸어요. 100 중 2만큼 반영됐어요. Silva는 벨트를 지켰고 1점을 얻었어요.',
    },
  },
  clear: {
    title: '확실하게 이기면 계속 위에 있어요',
    rule: '방금 확실하게 이긴 상대보다 아래에 있는 랭킹은 이상해 보여요. 그래서 확실한 승리에는 규칙이 하나 따라붙어요. 승자의 숫자는 패자의 숫자보다 위에 있어야 해요.',
    means: '확실하다는 건 만장일치 판정이거나, 밀리고 있지 않던 상황에서 나온 피니시를 말해요.',
    ends: '이 규칙은 다음 중 하나가 일어나면 끝나요.',
    endings: [
      '승자가 경기에서 진다',
      '두 선수가 다시 맞붙는다',
      '둘 중 한 명이 체급을 옮긴다',
      '2년이 지난다',
    ],
    others:
      '스플릿 판정, 머저리티 판정, 역전 피니시에는 이 규칙이 적용되지 않아요. 그래도 원래 비중대로 반영돼요.',
    yan: {
      title: 'Petr Yan vs. Merab Dvalishvili 3',
      result: 'Yan, 만장일치 판정',
      text: '채점표가 접전이어서 이 승리는 100 중 16만큼만 반영됐어요. 하지만 저지 3명 모두 Yan의 승리로 채점했고, 그래서 확실한 승리예요. Yan은 Dvalishvili보다 53점 뒤진 채로 들어가서 8점 앞선 채로 나왔어요.',
    },
  },
  old: {
    title: '옛 경기에서 계속 배워요',
    again:
      '원래의 Elo는 경기가 끝나면 숫자를 고치고 다시는 돌아보지 않아요. 우리 Elo는 돌아봐요. 새 결과가 들어올 때마다 모든 경기를 한꺼번에 다시 평가해요.',
    between:
      '그래서 경기와 경기 사이에도 숫자가 움직일 수 있어요. 내가 이긴 선수가 연승을 달리면, 그 승리는 보기보다 좋은 승리였던 거예요. 그러면 집에 앉아 있어도 내 숫자가 올라가요.',
    khabib: {
      title: 'Khabib Nurmagomedov, 경기 없이 보낸 2년',
      result: '2014년 4월부터 2016년 4월까지',
      text: 'Khabib은 2014년 4월에 Rafael dos Anjos를 이긴 뒤 2년 동안 경기를 하지 않았어요. 그동안 dos Anjos는 5연승을 하고 라이트급 타이틀을 차지했어요. 그 승리 하나하나가 Khabib의 승리를 더 좋아 보이게 만들었어요.',
    },
    thatNight:
      '경기 페이지에 나오는 경기 전후의 Elo는 그날 밤 기준의 숫자예요. 그때까지의 경기만 써요. 미래에서 빌려 오는 일은 없어요.',
  },
  away: {
    title: '공백기',
    text: '사람은 변해요. 오래 쉬고 돌아온 선수는 더 좋아졌을 수도, 나빠졌을 수도, 그냥 나이만 먹었을 수도 있어요. 그래서 두 경기 사이의 간격이 길수록 옛 숫자가 새 숫자를 덜 붙잡고, 복귀전이 숫자를 더 크게 움직일 수 있어요.',
    ceiling: '이건 3년에서 멈춰요. 9년을 쉰 선수도 3년을 쉰 선수와 똑같이 다뤄요.',
  },
  outside: {
    title: 'UFC 밖의 경기도 반영해요',
    text: 'UFC에서 시작하는 커리어는 드물어요. 그래서 큰 단체부터 작은 지역 대회까지, 다른 단체에서 치른 프로 경기도 반영해요. 같은 승리라도 거기서는 UFC의 41%만큼 반영돼요. 0부터 UFC와 똑같은 비중까지 다 시험해 봤는데, 이 값이 UFC 경기를 가장 잘 예측했어요.',
    arrive:
      '신인은 그 커리어를 가지고 들어와요. 다른 곳에서 좋은 선수들을 이겼다면 높은 숫자로 UFC에 들어와요. 신인이 낀 경기에서 차이가 가장 컸어요. 2021년 이후 그런 경기에서 우리 Elo가 우세로 본 선수는 63%를 이겼어요. 그 커리어를 빼면 56%였어요.',
    gaethje: {
      title: 'Justin Gaethje vs. Michael Johnson',
      result: 'Gaethje, 2라운드 KO',
      text: 'Justin Gaethje의 UFC 데뷔전이었어요. 다른 단체에서 17전 17승을 하고 온 뒤였어요. 그 전적은 첫 펀치가 나가기도 전에 2000에 가까운 숫자의 값어치를 했어요.',
    },
  },
  ranked: {
    title: '누가 랭킹에 드나',
    intro: '숫자는 모든 선수에게 있어요. 랭킹에 들려면 이런 조건이 필요해요.',
    needs: ['UFC 3경기', '최근 18개월 안에 치른 경기', '은퇴하지 않았고 UFC를 떠나지 않았을 것'],
    division:
      '선수는 마지막 경기의 체급에서 랭킹에 올라요. 파운드 포 파운드는 모든 체급을 통틀어 가장 높은 숫자들일 뿐이에요. 남성과 여성은 목록이 따로예요.',
    active:
      '활동 중인 선수는 오늘의 숫자를 보여줘요. 그 밖의 선수는 마지막 UFC 경기 직후의 숫자를 보여줘요.',
    only: '랭킹에는 UFC 선수만 있지만, 그 선수들이 다른 단체에서 치른 경기도 숫자에 반영돼요. 이건 우리의 랭킹이지 UFC의 랭킹이 아니에요. UFC 랭킹은 비교해 보시라고 옆에 보여드릴 뿐이에요. 우리 숫자에는 전혀 들어가지 않아요.',
  },
  blind: {
    title: '무엇을 보지 못하나',
    items: [
      '<strong>UFC 밖 경기의 자세한 내용.</strong> 누가 어떻게 이겼는지는 알지만, 누가 앞서고 있었는지나 채점표가 어땠는지는 몰라요. UFC에 오지 못한 상대라면 커리어의 일부가 빠져 있을 수도 있어요.',
      '<strong>결과가 아닌 모든 것.</strong> 부상, 나이, 힘든 감량, 일주일 전에 잡힌 경기. 숫자는 그런 걸 몰라요.',
      '<strong>스타일.</strong> 선수마다 숫자가 하나뿐이에요. 어떤 레슬러가 특정 타격가에게 상성이 나쁘다는 건 말해 주지 못해요.',
      '<strong>새 체급.</strong> 숫자는 선수를 따라 옮겨 가요. 15파운드가 늘면 어떻게 될지는 몰라요.',
      '<strong>경기 수가 적은 선수.</strong> 두세 경기를 치른 뒤의 숫자는 대략적인 추정이에요. 경기를 치를 때마다 더 안정돼요.',
    ],
  },
  chess: {
    title: '왜 체스의 Elo와 똑같지는 않나',
    /** `<link>` goes to the paper of the method. */
    method:
      '발상과 척도가 같아서 Elo라고 불러요. 그 밑의 계산은 <link>Whole-History Rating</link>이라는 더 새로운 방식이에요. Rémi Coulom이 바둑을 위해 만들었어요. 모든 경기를 다시 읽는 부분이 바로 이거예요. 승리 종류별 비중, 확실한 승리 규칙, 3년 한계는 우리가 만든 거예요.',
    tested:
      '하나하나를 이 방식이 본 적 없는 경기로 테스트해서 골랐어요. 2012년부터 2020년까지로 맞추고, 2021년 이후로 확인했어요. 예측을 나쁘게 만들지 않는 규칙만 남겨요.',
  },
  /** What changed in the method. `day` is the date of the change, already written out. */
  changed: {
    title: '바뀐 점',
    outside: (day) =>
      `<strong>${day}.</strong> UFC 밖의 커리어를 41%의 비중으로 반영하기 시작했어요. 그 전에는 모든 신인이 1500에서 출발했어요.`,
    ceiling: (day) =>
      `<strong>${day}.</strong> 이제 공백기는 최대 3년까지만 숫자를 느슨하게 해요. 그 전에는 한계가 없었어요.`,
    finishes: (day) =>
      `<strong>${day}.</strong> 피니시를 누가 이기고 있었는지에 따라 반영하기 시작했고, 확실한 승리는 승자를 계속 위에 두기 시작했어요.`,
  },
  /** `<link>` goes to the page each line talks about. */
  see: {
    title: '실제로 보기',
    rankings: '<link>랭킹</link>: 파운드 포 파운드와 체급별',
    records: '<link>최고 기록과 가장 큰 이변</link>',
    compare: '<link>두 선수를 비교</link>하고 우리 Elo가 누구의 우세로 보는지 확인하기',
    fights: '모든 경기 페이지에는 그 결과가 각 선수의 숫자를 어떻게, 왜 바꿨는지도 나와요.',
  },
};
