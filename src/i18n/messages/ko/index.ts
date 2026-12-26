// Glossary (Korean). Keep these terms the same everywhere.
// fighter = 선수
// fight / bout = 경기
// event = 대회; card (the fights of an event) = 대진
// scorecard = 채점표; a judge's score = 채점
// ranking = 랭킹; No. 1 = 1위
// division / weight class = 체급 ("라이트급", "웰터급", "라이트헤비급"...)
// era = 시대
// upset = 이변
// peak = 최고점
// judge = 저지 (never 심판: that reads as the referee); referee = 레퍼리
// AI judge = AI 저지 ("우리 AI 저지")
// our Elo favors X = 우리 Elo는 X의 우세로 봐요 (never "X가 이긴다")
// unanimous / split / majority decision = 만장일치 판정 / 스플릿 판정 / 머저리티 판정
// submission = 서브미션
// knockout = KO
// finish = 피니시
// takedown = 테이크다운
// knockdown = 넉다운
// significant strikes = 유효타
// control time = 컨트롤 타임
// title fight = 타이틀전
// UFC champion (the real belt) = 챔피언 (never used for "won the last title fight")
// pound for pound = 파운드 포 파운드 (P4P)
// round = 라운드
// draw = 무승부; no contest = 노 콘테스트
// record (wins and losses) = 전적
// reach = 리치; stance = 스탠스
// underdog = 언더독
// gym / team = 체육관 / 팀
// story (news) = 기사; breakdown = 분석
// Tone: 해요체 in sentences, plain nouns in labels and headlines. "Our" is 우리.
// Korean has no plural forms, so no entry needs `plural`. Names stay in Latin letters: the particle after
// one is written both ways, "Jones은(는)" (a small helper at the top of the file), or the sentence avoids it.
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

export const ko: Messages = {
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
