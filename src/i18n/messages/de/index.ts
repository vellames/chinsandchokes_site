// Glossary (German, Germany). Keep these terms the same everywhere. The reader is addressed with "du".
// fighter = Kämpfer (generic; a sentence about a name never needs its gender)
// fight / bout = Kampf
// card (the fights of an event) = Fight Card
// scorecard = Punktzettel
// judge = Punktrichter; AI judge = KI-Punktrichter ("unser KI-Punktrichter")
// ranking = Rangliste
// division / weight class = Gewichtsklasse ("Leichtgewicht", "Weltergewicht"...; "im Leichtgewicht")
// era = Ära
// upset = Überraschung
// peak = Höchstwert
// our Elo favors X = unser Elo sieht X vorn (never "X gewinnt")
// decision = Punktentscheidung; unanimous / split / majority = einstimmige / geteilte / Mehrheitsentscheidung
// submission = Submission; knockout = K. o. in a sentence, "KO/TKO" as the method
// finish = Finish; takedown = Takedown; knockdown = Knockdown
// significant strikes = signifikante Treffer
// control time = Kontrollzeit
// title fight = Titelkampf
// UFC champion (the real belt) = Champion (never used for "won the last title fight")
// pound for pound = Pound for Pound
// round = Runde
// draw = Unentschieden; no contest = No Contest
// record (wins and losses) = Bilanz
// reach = Reichweite; stance = Auslage
// underdog = Außenseiter; favorite = Favorit
// gym / team = Gym / Team
// story (news) = Artikel; breakdown = Analyse
// No. 1 = Nr. 1 (with a non-breaking space)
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

export const de: Messages = {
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
