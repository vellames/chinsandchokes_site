// Glossary (Polish), for whoever edits later:
// fighter = zawodnik (the generic word; a sentence about one name avoids it where it can)
// fight, bout = walka
// event, night = gala ("that night" = tamtego wieczoru)
// card (the fights of an event) = karta walk
// scorecard, a judge's card = karta punktowa
// ranking = ranking
// division, weight class = kategoria (wagowa); the names are "Waga lekka", "Waga półśrednia"...
// era = era
// upset = niespodzianka
// peak = szczyt
// AI judge = sędzia AI ("nasz sędzia AI", he: "on")
// our Elo = nasze Elo (neuter: "nasze Elo spodziewało się")
// the number = liczba; points = punkty
// who our Elo favors = kto jest faworytem według naszego Elo (never "kto wygra")
// favorite / underdog = faworyt / underdog ("w roli faworyta" next to a name of unknown gender)
// unanimous / split / majority decision = jednogłośna decyzja / niejednogłośna decyzja / decyzja większościowa
// submission = poddanie
// knockout = nokaut ("KO/TKO" stays as it is)
// finish = wygrana przed czasem ("przed czasem" in short labels)
// knockdown = nokdaun
// takedown = obalenie
// significant strikes = znaczące uderzenia
// control time = czas kontroli
// title fight = walka o pas
// pound for pound = P4P
// round = runda; round by round = runda po rundzie
// draw = remis; no contest = walka uznana za nieodbytą ("NC" in a record); never "walka nieodbyta", which reads as a cancelled fight
// record = bilans (12–3); records (the page) = rekordy
// team, gym = klub
// story (news) = artykuł
// No. 1 = nr 1; "A vs. B" stays "A vs. B"
// champion (the UFC's belt) = "pas mistrzowski": a name's gender is unknown, so no "mistrz/mistrzyni"
//
// Names arrive as the data has them and can't be declined, and their gender is unknown: sentences keep a name
// in the nominative (often after a colon) with a verb in the present tense, and avoid past-tense verbs that
// agree with it. A division's name also arrives in the nominative, so it goes after a comma, a colon or in
// brackets ("nr 3 (waga lekka)").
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

export const pl: Messages = {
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
