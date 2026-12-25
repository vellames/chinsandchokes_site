import type { Messages } from '..';

/** `/fighters/<slug>/similar`: who fights like a fighter. */
export const similar: Messages['similar'] = {
  meta: {
    title: (name) => `谁的打法像 ${name}？`,
    description: (name, other) =>
      `在我们比较的所有人里，${other} 最接近 ${name}：地面时间、控制、打击和抱摔并排对比。`,
  },
  kicker: (name) => `谁的打法像 ${name}？`,
  title: {
    star: (name) => `明星选手中，${name} 最接近`,
    anyone: (name) => `${name} 最接近`,
  },
  closerThan: '接近程度超过',
  men: (other, name, share) =>
    `在我们比较的男选手里，${other} 的打法比其中 ${share} 的人更接近 ${name}。`,
  women: (other, name, share) =>
    `在我们比较的女选手里，${other} 的打法比其中 ${share} 的人更接近 ${name}。`,
  notQuality: '比的是怎么打，不是谁更强。',
  percent: (share) => `${share}%`,
  habits: {
    title: '七个习惯，并排对比',
    intro: '每条线从我们比较的所有人中的最低值到最高值。',
    biggest: '差别最大的一项',
    both: (a, one, b, other) => `${a}：${one}。${b}：${other}。`,
  },
  habit: {
    ground: '地面时间',
    control: '控制时间',
    taken: '承受打击',
    takedowns: '抱摔尝试',
    submissions: '降服尝试',
    head: '头部打击占比',
    landed: '命中打击',
  },
  list: {
    stars: '接下来最接近的',
    everyone: '所有人中最接近的',
    label: '和谁比较',
    elo: (elo) => `Elo ${elo} 及以上`,
    all: '所有人',
    none: '没有其他 Elo 这么高的人可以比较。看看所有人的名单吧。',
  },
  more: {
    distance: '远距离时间更多',
    clinch: '缠抱时间更多',
    ground: '地面时间更多',
    head: '打击更多落在头部',
    body: '打击更多落在躯干',
    leg: '打击更多落在腿部',
    control: '控制时间更多',
    controlled: '被控制时间更多',
    landed: '命中打击更多',
    taken: '承受打击更多',
    takedowns: '抱摔尝试更多',
    submissions: '降服尝试更多',
    knockdowns: '击倒更多',
  },
  less: {
    distance: '远距离时间更少',
    clinch: '缠抱时间更少',
    ground: '地面时间更少',
    head: '打击更少落在头部',
    body: '打击更少落在躯干',
    leg: '打击更少落在腿部',
    control: '控制时间更少',
    controlled: '被控制时间更少',
    landed: '命中打击更少',
    taken: '承受打击更少',
    takedowns: '抱摔尝试更少',
    submissions: '降服尝试更少',
    knockdowns: '击倒更少',
  },
  about: {
    title: (name) => `那 ${name} 呢？`,
    text: (name, share) => `接近程度超过 ${share} 的人。${name} 差别最大的地方：`,
  },
  note: '取自本站比赛中位置有计时的回合，只算至少打过六场、满 40 分钟的选手。打击、抱摔和降服按每 15 分钟计算。',
};
