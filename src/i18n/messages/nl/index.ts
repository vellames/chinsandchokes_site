// Glossary (Dutch, the Netherlands and Flanders). Keep these terms the same everywhere.
// fighter = vechter
// fight / bout = gevecht
// card (the fights of an event) = card
// scorecard = scorekaart
// ranking = ranglijst
// division / weight class = divisie ("lichtgewicht", "weltergewicht", "halfzwaargewicht"...)
// era = tijdperk
// upset = verrassing
// peak = piek (or "hoogste Elo")
// AI judge = AI-jurylid ("ons AI-jurylid"); the official judges = de juryleden
// our Elo favors X = X is volgens onze Elo de favoriet (never "X gaat winnen")
// unanimous / split / majority decision = unanieme beslissing / verdeelde beslissing / meerderheidsbeslissing
// submission = submission
// knockout = knock-out (KO)
// finish = finish
// takedown = takedown
// knockdown = knockdown
// significant strikes = significante treffers (landed); a strike thrown = slag
// control time = controletijd
// title fight = titelgevecht
// UFC champion (the real belt) = kampioen (never used for "won the last title fight")
// pound for pound = pound for pound
// round = ronde
// draw = gelijkspel; no contest = no contest
// record (wins and losses) = record
// reach = reikwijdte; stance = stand
// underdog = underdog; favorite = favoriet
// gym / team = gym / team
// story (news) = artikel; breakdown = analyse
// No. 1 = nr. 1
// The reader is "je". A division after a preposition reads "in het lichtgewicht" (helper `inDivision`).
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

export const nl: Messages = {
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
