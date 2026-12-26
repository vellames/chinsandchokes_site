// Glossary (Swedish). Keep these terms the same everywhere.
// fighter = fighter (fightern; plural "fighters", definite plural "fightrarna")
// fight / bout = match (matchen, matcher)
// event = gala; card (the fights of an event) = matchkort
// scorecard = domarkort
// ranking = ranking (rankingen, rankingar)
// division / weight class = viktklass ("lättvikt", "weltervikt", "lätt tungvikt"...)
// era = era (eran, eror)
// upset = skräll
// peak = topp (or "högsta Elo")
// AI judge = AI-domare ("vår AI-domare"); judge = domare; referee = ringdomare
// our Elo favors X = vår Elo håller X som favorit (never "X vinner")
// unanimous / split / majority decision = enhälligt / delat / majoritetsdomslut
// submission = submission
// knockout = knockout (KO)
// finish = avslut
// takedown = nedtagning
// knockdown = knockdown
// significant strikes = signifikanta slag
// control time = kontrolltid
// title fight = titelmatch
// UFC champion (the real belt) = mästare (never used for "won the last title fight")
// pound for pound = pound for pound
// round = rond
// draw = oavgjort; no contest = no contest
// record (wins and losses) = facit; a record (best ever) = rekord
// reach = räckvidd; stance = ställning
// underdog = underdog
// gym / team = gym / team
// story (news) = artikel; breakdown = analys
// No. 1 = nr 1 (as a noun: "vår etta", "vår tvåa")
// Typography: a non-breaking space (\u00a0) before % and after "nr", ” ” for quotes, a decimal comma.
// A genitive adds "s" with no apostrophe, and nothing after s, x or z ("Jones matcher").
import type { Messages } from '..';
import { aiJudge } from './ai-judge';
import { chrome } from './chrome';
import { client } from './client';
import { closest } from './closest';
import { compare } from './compare';
import { daily } from './daily';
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
import { path } from './path';
import { profileParts } from './profile-parts';
import { rankings } from './rankings';
import { records } from './records';
import { similar } from './similar';
import { timeMachine } from './time-machine';

export const sv: Messages = {
  aiJudge,
  chrome,
  client,
  closest,
  compare,
  daily,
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
  path,
  profileParts,
  rankings,
  records,
  similar,
  timeMachine,
};
