// Glossary (French, France). Keep these terms the same everywhere.
// fighter = combattant
// fight / bout = combat
// card (the fights of an event) = carte
// scorecard = carte (des juges)
// ranking = classement
// division / weight class = catégorie ("poids légers", "poids welters", "poids mi-lourds"...)
// era = ère
// upset = surprise
// peak = pic (or "Elo le plus haut")
// AI judge = juge IA ("notre juge IA")
// our Elo favors X = notre Elo penche pour X (never "X va gagner")
// unanimous / split / majority decision = décision unanime / partagée / majoritaire
// submission = soumission
// knockout = KO
// finish = finish (plural "finishs")
// takedown = takedown
// knockdown = knockdown
// significant strikes = frappes significatives
// control time = temps de contrôle
// title fight = combat pour le titre
// UFC champion (the real belt) = "Ceinture" (no gender; never used for "won the last title fight")
// pound for pound = pound for pound
// round = round
// draw = nul; no contest = no contest
// record (wins and losses) = palmarès (a team's: bilan)
// reach = allonge; stance = garde
// underdog = outsider
// gym / team = salle / équipe
// story (news) = article; breakdown = analyse
// No. 1 = n° 1
// Typography: a non-breaking space (\u00a0) before : ; ! ? % and inside « ».
// A sentence never agrees in gender with a fighter's name, and never writes "de <name>" (elision).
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

export const fr: Messages = {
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
