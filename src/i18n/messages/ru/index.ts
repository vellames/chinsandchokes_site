// Glossary (Russian), for whoever edits later:
// fighter = боец
// fight, bout = бой
// event, night = турнир ("that night" = в тот вечер)
// card (the fights of an event) = кард
// scorecard, a judge's card = (судейская) записка
// ranking = рейтинг
// division, weight class = дивизион; the names are "лёгкий вес", "полусредний вес"...
// era = эра
// upset = апсет
// peak = пик
// AI judge = ИИ-судья ("наш ИИ-судья", he: "он")
// our Elo = наш Elo (masculine: "наш Elo ждал")
// the number = число; points = очки
// who our Elo favors = кто фаворит по нашему Elo (never "кто победит")
// favorite / underdog = фаворит / андердог
// unanimous / split / majority decision = единогласное решение / раздельное решение / решение большинства
// submission = сабмишен
// knockout = нокаут ("KO/TKO" stays as it is)
// finish = досрочная победа ("досрочные", "финиш" in short labels)
// knockdown = нокдаун
// takedown = тейкдаун
// significant strikes = акцентированные удары
// control time = время контроля
// title fight = титульный бой
// pound for pound = P4P
// round = раунд; round by round = раунд за раундом
// draw = ничья; no contest = несостоявшийся бой
// record = рекорд (12–3); records (the page) = рекорды
// team, gym = команда, зал
// story (news) = материал
// No. 1 = № 1; "A vs. B" = "A vs B"
// champion (the UFC's belt) = "пояс UFC": a name's gender is unknown, so no "чемпион/чемпионка"
//
// Names arrive in Latin letters and can't be declined, and their gender is unknown: sentences keep a name
// in the nominative (or after a preposition) and avoid past-tense verbs that agree with it. A division's
// name also arrives in the nominative, so it goes after a comma or in brackets ("№ 3, лёгкий вес").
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

export const ru: Messages = {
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
