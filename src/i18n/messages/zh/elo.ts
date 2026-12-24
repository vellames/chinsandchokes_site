import type { Messages } from '..';

/** `/elo`: how our Elo works, with real fights. The numbers are typed by hand: keep them as in English. */
export const elo: Messages['elo'] = {
  title: '我们的 Elo 如何运作',
  dek: '每位选手一个数字，只由比赛结果算出：谁赢了谁，怎么赢的。下面用真实的比赛说明是什么在推动它。',
  metaDescription:
    '我们怎样给每位 UFC 选手评分：一场胜利值多少，为什么冷门更有分量，久疏战阵有什么影响，这个数字又漏掉了什么，全部用真实的 UFC 比赛举例。',
  updated: (day: string) => `更新于 ${day}`,
  short: {
    title: '简短版',
    what: 'Elo 是一套来自国际象棋的评分系统。每位选手有一个数字。赢了就涨，输了就跌。击败强手，涨得多。击败本来就该赢的对手，几乎不动。',
    start:
      '每个人在这里的第一场比赛都从 1500 分起步。没有人投票，也没有选手因为腰带、名气或集锦镜头而加分。这个数字只知道谁和谁打了、谁赢了、怎么赢的。',
    points: [
      '爆冷比人人都料到的胜利更能推动数字。',
      '本来就领先的选手完成终结，比势均力敌的判定分量更重。',
      '赢得明确，你就会一直排在手下败将前面。',
      '每来一场新比赛，旧比赛都会被重新读一遍。',
      '离开赛场越久，数字越容易变动，但有上限。',
    ],
    rest: '这一页接下来会逐条展开。',
  },
  gap: {
    title: '分差意味着什么',
    intro:
      '单看一个数字说明不了多少。重要的是两位选手之间的差距：差距越大，分高的一方就应该赢得越多。',
    table: '不同 Elo 分差对应的胜率',
    columns: { gap: '分差', chance: '高分一方的胜率' },
    points: (gap: number) => `${gap} 分`,
    percent: (value: number) => `${value}%`,
    coinFlip:
      '所以相差 50 分和抛硬币差不多。两个数字几乎贴在一起的时候，谁是第 3 名、谁是第 4 名，不必太当真。',
    chess:
      '在国际象棋里，400 分的差距意味着热门每输一盘能赢十盘。在 MMA 里，这么大的热门赢得远没有那么多：一拳就能结束比赛。我们用 2012 到 2020 年的 UFC 比赛量过，在这里要 900 分的差距才对应十胜一负。这一点在之后的比赛里也成立。',
    favors:
      '它说的是我们的 Elo 看好谁，不是谁会赢，也不是投注建议。<link>我们的 Elo 有多常说对</link>，是公开逐年检验的。',
  },
  surprise: {
    title: '意外的结果让数字变动更大',
    text: '每场比赛之前，两个数字就已经说明了谁应该赢。比赛结果会和这个预期对比。热门赢了，只是做到了预期的事，涨得很少。不被看好的一方赢了，说明数字错了，于是数字大幅变动。',
    serra: {
      title: 'Matt Serra vs Georges St-Pierre',
      result: 'Serra 第 1 回合 KO 获胜',
      text: '我们的 Elo 给 Serra 的胜率是 16%。他在第一回合终结了冠军，这一晚值 420 分。',
    },
    jones: {
      title: 'Jon Jones vs Dominick Reyes',
      result: 'Jones 一致判定获胜',
      text: 'Jones 领先将近 600 分，以接近的比分赢下判定。一次卫冕，只值 11 分。',
    },
  },
  how: {
    title: '怎么赢的也算数',
    intro:
      '并不是每场胜利都能说明同样多的东西。所以每种结果有一个权重。下面是每一种的分量，满分 100。',
    weights: {
      clearFinish: '明显领先的选手完成终结',
      typicalFinish: '一次普通的终结',
      evenFinish: '势均力敌的比赛里完成终结',
      comebackFinish: '逆转终结，胜者此前明显落后',
      wideDecision: '判定，每张计分卡上每个回合都赢（30-27）',
      closeDecision: '判定，每张计分卡上只差一个回合（29-28）',
      splitDecision: '分歧判定',
      draw: '平局',
    },
    decisions:
      '<strong>判定。</strong>我们读三张计分卡。裁判给出的比分差距越大，这场胜利的分量越重。分歧判定里连裁判自己都意见不一，所以数字几乎不动。无结果的比赛完全不算。',
    finishes:
      '<strong>终结。</strong>一次 KO 或降服的分量，取决于在那之前是谁在赢。为了知道这一点，一个用真实计分卡训练的模型会读每个回合的数据，思路和<link>我们的 AI 裁判</link>一样。终结的那一击本身不算在内：我们问的是，在它落下之前谁领先。',
    comeback:
      '为什么逆转的分量更轻？一位每个回合都在输、最后找到一击的选手，证明的东西不如一位先压制、再终结的选手多。这样算预测也更准：我们用之后的比赛检验过，这样计算终结，让我们的 Elo 给出的胜率更准确。',
    same: '同样的两位选手，相隔八个月，就能看出区别。',
    first: {
      title: 'Islam Makhachev vs Alexander Volkanovski',
      result: 'Makhachev 一致判定获胜',
      text: '一场比分接近的判定：两位裁判打出 48-47。它的分量是 100 分里的 26 分。',
    },
    second: {
      title: 'Islam Makhachev vs Alexander Volkanovski 2',
      result: 'Makhachev 第 1 回合 KO 获胜',
      text: '第一回合 KO，分量是 100 分里的 89 分。这一次 Makhachev 是热门，但这场胜利还是比第一场更值钱。',
    },
    silva: {
      title: 'Anderson Silva vs Chael Sonnen',
      result: 'Silva 第 5 回合降服获胜',
      text: 'Sonnen 每个回合都在赢，却在第五回合被降服。它的分量是 100 分里的 2 分。Silva 保住了腰带，涨了 3 分。',
    },
  },
  clear: {
    title: '赢得明确，就一直排在前面',
    rule: '一份排名如果把一位选手排在刚被他明确击败的人后面，看上去就不对。所以明确的胜利带着一条规则：胜者的数字必须保持在败者之上。',
    means: '明确，指的是一致判定，或者在没有落后的情况下完成终结。',
    ends: '出现下面任何一种情况，这条规则就结束：',
    endings: ['胜者输掉一场比赛', '两人再次交手', '其中一人换了级别', '过了两年'],
    others: '分歧判定、多数判定和逆转终结不会触发这条规则。它们照样算数，按各自正常的权重。',
    yan: {
      title: 'Petr Yan vs Merab Dvalishvili 3',
      result: 'Yan 一致判定获胜',
      text: '计分卡上比分接近，所以这场胜利的分量只有 100 分里的 16 分。但三位裁判都判 Yan 胜，这就算明确。他赛前落后 Dvalishvili 26 分，赛后领先 56 分。',
    },
  },
  old: {
    title: '旧比赛还在不断教我们东西',
    again:
      '经典的 Elo 打完一场就更新，从不回头看。我们的会回头看。每次有新结果进来，我们都会把 UFC 历史上的每一场比赛放在一起重新评一遍。',
    between:
      '所以一个数字会在两场比赛之间变动。如果你击败过的选手打出一波连胜，说明你那场胜利比当时看上去更有分量，你坐在家里，数字也会涨。',
    khabib: {
      title: 'Khabib Nurmagomedov，两年没有比赛',
      result: '2014 年 4 月至 2016 年 4 月',
      text: 'Khabib 在 2014 年 4 月击败 Rafael dos Anjos，之后两年没有出战。这段时间里 dos Anjos 五连胜，并拿下了轻量级冠军。他的每一场胜利，都让 Khabib 那场胜利显得更有分量。',
    },
    thatNight:
      '在一场比赛的页面上，赛前和赛后的 Elo 是那一晚当时的数字，只用到那时为止的比赛。它从不向未来借数据。',
  },
  away: {
    title: '离开赛场的时间',
    text: '人是会变的。一位长期休战后复出的选手，可能变强了，可能变弱了，也可能只是老了。所以两场比赛之间隔得越久，旧数字对新数字的约束就越小，复出战能带来的变动也越大。',
    ceiling:
      '这个效果到三年为止。离开九年的选手，和离开三年的选手同样对待。UFC 里大多数的长空档，其实是在别处继续打比赛，只是我们看不到，而不是来了个陌生人。',
    horiguchi: {
      title: 'Kyoji Horiguchi vs Tagir Ulanbekov',
      result: 'Horiguchi 第 3 回合降服获胜',
      text: 'Horiguchi 在 2016 年离开 UFC，九年后回归。一场胜利让他涨了 210 分，是普通一胜的两倍多。如果离开的时间不设上限，会是 307 分。',
    },
  },
  ranked: {
    title: '谁能进入排名',
    intro: '每位选手都有一个数字。要进入排名，一位选手需要：',
    needs: ['打过三场 UFC 比赛', '最近 18 个月内有一场比赛', '没有退役，也没有离开 UFC'],
    division:
      '选手排在最近一场比赛所在的级别。P4P 就是所有级别里最高的那些数字，男子和女子各有一份榜单。',
    active: '活跃的选手显示今天的数字。其他人显示最后一场 UFC 比赛之后的数字。',
    only: '只有 UFC、Contender Series 和 Road to UFC 的比赛才算数。这是我们自己的排名，不是 UFC 的。我们把 UFC 的排名放在旁边，只是为了方便你对照。它从不影响我们的数字。',
  },
  blind: {
    title: '它看不到什么',
    items: [
      '<strong>UFC 以外的比赛。</strong>在别处打过很多年的新人，也和所有人一样从 1500 分起步，所以起点可能偏低。',
      '<strong>结果以外的一切。</strong>伤病、年龄、一次糟糕的减重、只提前一周接下的比赛：这个数字都不知道。',
      '<strong>风格。</strong>每位选手只有一个数字。它说不出一位摔跤手对某位站立打击型选手是不是难缠的对手。',
      '<strong>新的级别。</strong>数字跟着选手走。它不知道多出来的 15 磅会带来什么。',
      '<strong>比赛场次很少的选手。</strong>打了两三场之后，数字只是一个粗略的估计。每多打一场，它就更稳一些。',
    ],
  },
  chess: {
    title: '为什么它和国际象棋的 Elo 不完全一样',
    method:
      '我们叫它 Elo，是因为思路和分数的刻度是一样的。底下的数学是一种更新的方法，叫 <link>Whole-History Rating</link>，由 Rémi Coulom 为围棋设计。把所有比赛重新读一遍的，就是这一部分。按胜利类型设的权重、明确胜利的规则和三年的上限，是我们自己加的。',
    tested:
      '每一条我们都是用这套方法没见过的比赛检验后才选定的：在 2012 到 2020 年的比赛上调整，再用 2021 年以后的比赛验证。一条规则只有在不让预测变差的情况下才会留下。',
  },
  changed: {
    title: '改动记录',
    ceiling: (day: string) =>
      `<strong>${day}。</strong>离开赛场的时间现在最多只让数字松动三年。之前没有上限。`,
    finishes: (day: string) =>
      `<strong>${day}。</strong>终结开始按当时谁在赢来计算，明确的胜利开始让胜者保持在前面。`,
  },
  see: {
    title: '看看它的实际效果',
    rankings: '<link>排名</link>，P4P 和各个级别',
    records: '<link>最高的数字和最大的冷门</link>',
    compare: '<link>对比两位选手</link>，看看我们的 Elo 看好谁',
    fights: '每场比赛的页面也会说明结果让双方的数字各变了多少，以及为什么。',
  },
};
