// Glossary (Simplified Chinese, mainland MMA media usage). Keep these terms everywhere.
// fighter = 选手
// fight / bout = 比赛 (战 in compounds: 冠军战, 一战)
// card (the event's line-up) = 对阵表
// scorecard = 计分卡
// round = 回合
// judge = 裁判; referee = 主裁判
// AI judge = AI 裁判 (always "我们的 AI 裁判" in a sentence)
// our Elo = 我们的 Elo
// ranking = 排名; No. 3 = 第 3 名; our No. 1 = 我们的第 1 名
// pound for pound = P4P
// division = 级别 (蝇量级, 雏量级, 羽量级, 轻量级, 次中量级, 中量级, 轻重量级, 重量级, 女子草量级...)
// title fight = 冠军战; champion = 冠军 (only for the UFC's own belt)
// era = 时代
// upset = 冷门
// peak = 巅峰; highest Elo = 最高 Elo
// favorite = 热门; underdog = 不被看好的一方; "our Elo favors" = 我们的 Elo 看好
// chance (of winning) = 胜率; "X% sure" = 把握 X%
// decision = 判定 (unanimous 一致判定, split 分歧判定, majority 多数判定)
// finish = 终结; knockout = KO; knockdown = 击倒; submission = 降服
// draw = 平局; no contest = 无结果; disqualification = 取消资格; even (a score) = 平分
// takedown = 抱摔; significant strikes = 有效打击; control time = 控制时间
// record (wins and losses) = 战绩; records (the page) = 纪录
// team = 团队; gym = 拳馆
// reach = 臂展; stance = 站架
// story (news) = 报道; breakdown = 解析
// Spacing: one space between Chinese and Latin letters or figures; none before full-width punctuation.
import type { Messages } from '..';
import { similar } from './similar';
import { daily } from './daily';
import { path } from './path';
import { timeMachine } from './time-machine';
import { closest } from './closest';
import { aiJudge } from './ai-judge';
import { chrome } from './chrome';
import { client } from './client';
import { compare } from './compare';
import { elo } from './elo';
import { eras } from './eras';
import { fight } from './fight';
import { fightParts } from './fight-parts';
import { fighter } from './fighter';
import { fighters } from './fighters';
import { fights } from './fights';
import { groups } from './groups';
import { home } from './home';
import { imageCredits } from './image-credits';
import { judges } from './judges';
import { leagues } from './leagues';
import { news } from './news';
import { numbers } from './numbers';
import { parts } from './parts';
import { profileParts } from './profile-parts';
import { rankings } from './rankings';
import { records } from './records';

export const zh: Messages = {
  similar,
  daily,
  path,
  timeMachine,
  closest,
  aiJudge,
  chrome,
  client,
  compare,
  elo,
  eras,
  fight,
  fightParts,
  fighter,
  fighters,
  fights,
  groups,
  home,
  imageCredits,
  judges,
  leagues,
  news,
  numbers,
  parts,
  profileParts,
  rankings,
  records,
};
