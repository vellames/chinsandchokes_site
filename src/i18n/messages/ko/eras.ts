import type { Messages } from '..';

const points = (n: number) => `${n}점`;

/** `/eras` and the page of one division (`/eras/<division>`). */
export const eras: Messages['eras'] = {
  meta: {
    title: 'Elo로 본 UFC의 시대: 체급별로 누가 지배했나, 연도별로',
    description:
      '매년 말 우리 Elo 1위와, 그때 가장 최근 타이틀전을 이긴 선수를 나란히 보여드려요. UFC 체급마다 누가 가장 오래 정상에 있었는지 확인해 보세요.',
  },
  kicker: '시대 · 연도별 우리 Elo 1위',
  title: '체급별로 누가 지배했나?',
  legend: {
    no1: {
      term: '우리 1위',
      text: '연말 기준으로, 그 전 18개월 안에 경기를 치른 선수 중 체급에서 Elo가 가장 높은 선수.',
    },
    era: {
      term: '시대',
      text: (years) => `같은 선수가 ${years}년 이상 연속으로 1위. 타임라인에서는 라임색이에요.`,
    },
    none: {
      term: '시대 아님',
      text: (years) => `누구도 ${years}년을 채우기 전에 1위가 바뀐 해. 타임라인에서는 회색이에요.`,
    },
  },
  empty: '첫 레이팅 업데이트가 끝나면 시대가 여기에 나와요.',
  men: '남성',
  women: '여성',
  /** Column headers of the list of divisions. */
  columns: { division: '체급', now: '지금의 우리 1위', longest: '가장 긴 시대' },
  /** Under the name of today's No. 1. */
  standing: {
    lastYear: (year) => `경기가 있었던 마지막 해: ${year}년`,
    fresh: (year) => `${year}년에 새로 1위`,
    streak: (years, since) => `${since}년부터 ${years}년 연속`,
  },
  longest: (years, from, to) => `${years}년 (${from}~${to}년)`,
  noEra: {
    title: '아직 시대 없음',
    text: (years) => `${years}년 동안 1위를 지킨 선수가 없어요`,
  },
  note: '타임라인은 우리 데이터에서 그 체급 경기가 처음 있었던 해부터 시작해요. 체급을 고르면 해마다 1위의 Elo와, 가장 최근 타이틀전을 이긴 선수를 볼 수 있어요.',
  division: {
    /** `division` is the weight class: "라이트급". */
    metaTitle: (division) => `UFC ${division}의 시대: 연도별 우리 Elo 1위`,
    /** `longest` is who stayed on top the longest, with the years already written out ("3년 연속 (2018~2020년)"). */
    metaDescription: (division, longest) =>
      `매년 말 ${division} 1위가 누구였는지, 그때 가장 최근 타이틀전을 이긴 선수와 나란히 보여드려요.${longest ? ` 가장 오래 정상에 있었던 선수는 ${longest.name}: ${longest.reign}.` : ''}`,
    /** `<eras>` links back to the list of divisions. */
    kicker: (division) => `<eras>시대</eras> · ${division}`,
    /** The label of the menu that goes to another division. */
    menu: '체급',
    title: (division) => `${division}의 지배자는 누구였나?`,
    /** The label of the list of eras, for screen readers. */
    eras: '시대 목록',
    /** The years of an era. Must stay short. */
    span: (from, to) => `${from}~${to}년`,
    asNo1: (years) => `${years}년 동안 우리 1위`,
    /** `lead` is the most points an era's No. 1 was ahead of the No. 2, when we know it. */
    best: (elo, lead) =>
      `연말 최고 Elo ${elo}${lead === null ? '' : ` · 가장 큰 격차 ${points(lead)}`}`,
    line: {
      title: '한 줄로 보는 전체 이야기',
      text: '한 해에 네모 하나예요. 윗줄은 우리 1위예요. 아랫줄은 그 선수가 체급의 가장 최근 타이틀전도 이긴 상태였는지를 보여줘요.',
    },
    reigns: {
      title: '역대 1위, 최근 순',
      text: '한 해에 한 줄이 아니라 선수 한 명에 한 줄이에요. 줄을 열면 해마다 볼 수 있어요.',
    },
    /** Three big numbers, each followed by the end of its sentence. */
    facts: {
      agreed: {
        figure: (agreed, compared) => `${compared}년 중 ${agreed}년`,
        text: '타이틀전 기록이 있는 해 가운데, 우리 1위가 가장 최근 타이틀전도 이긴 상태였던 해.',
      },
      lead: {
        figure: points,
        text: (first, second, year) =>
          `우리 2위와의 가장 큰 격차: ${year}년, ${first}(1위)와 ${second}(2위).`,
      },
      names: {
        figure: (fighters) => `${fighters}명`,
        text: (year) => `${year ?? ''}년 이후 한 해를 우리 1위로 마친 선수.`,
      },
    },
    notes: {
      no1: '<strong>우리 1위.</strong> 마지막 경기가 이 체급이었고 그 경기가 연말 기준 18개월 안에 있었던 선수들 가운데, 마지막 경기 직후의 Elo가 가장 높은 선수예요. 체급의 가장 최근 타이틀전을 이긴 선수는 다른 체급에서 경기를 치른 뒤에도 이 체급에 남아요.',
      /** `<link>` goes to the page that explains our Elo. */
      title:
        '<strong>가장 최근 타이틀전.</strong> 체급의 가장 최근 타이틀전을 이긴 선수예요. 잠정 타이틀도 포함해요. 반납되거나 박탈된 벨트는 추적하지 않기 때문에, 그 이름은 이미 체급을 떠난 선수일 수도 있어요. <link>우리 Elo는 어떻게 계산하나</link>',
    },
  },
};
