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

// Glossary (Japanese). Sentences are polite (です・ます); labels are short nouns. No spaces between
// Japanese words; full-width punctuation (、。「」：（）); names stay in Latin letters; no plural forms.
// our Elo = 当サイトのElo
// our AI judge = 当サイトのAIジャッジ (short label: AIジャッジ)
// judge (official) = ジャッジ / 公式ジャッジ
// fighter = 選手
// fight, bout = 試合 (an opponent's fight: 〜戦)
// card (the fights of an event) = カード
// event = 大会
// scorecard = スコアカード; to score = 採点する; to give a round to = (ラウンドを)付ける
// how sure (our AI judge) = 確信度
// ranking = ランキング; No. 1 = 1位; not ranked = ランク外
// division, weight class = 階級 (ライト級, 女子ストロー級...)
// champion (UFC's own ranking only) = 王者
// title fight = タイトルマッチ; title = タイトル
// pound for pound = パウンド・フォー・パウンド
// round = ラウンド (第2ラウンド; short: R2)
// decision = 判定; unanimous = ユナニマス判定; split = スプリット判定; majority = マジョリティ判定
// went to the judges = 判定決着
// finish = フィニッシュ; knockout = KO; submission = サブミッション; disqualification = 反則
// draw = 引き分け; no contest = ノーコンテスト
// win / loss = 勝ち・勝利 / 負け・敗戦
// knockdown = ノックダウン; takedown = テイクダウン
// significant strikes = 有効打; strikes = 打撃
// control time = コントロール時間
// era = 時代
// upset = 番狂わせ
// peak = ピーク; highest Elo = 最高Elo; career best = キャリア最高値
// chance (of winning) = 勝利確率
// our Elo favors X = 当サイトのEloはXを有利と見る; favorite = 有利 / underdog = 不利
// coin flip = 五分五分; even (round, fight) = 互角
// record = 戦績; reach = リーチ; stance = 構え
// team / gym = チーム / ジム
// time away, layoff = ブランク
// story (news) = 記事
// tale of the tape = データ比較
export const ja: Messages = {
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
