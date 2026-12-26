// Glossary (Czech), for whoever edits later:
// fighter = bojovník (generic masculine; a name's gender is unknown)
// fight, bout = zápas
// event = turnaj ("that night" = ten večer)
// card (the fights of an event) = karta
// scorecard, a judge's card = karta (rozhodčího), bodování
// judge = rozhodčí; referee = ringový rozhodčí
// ranking = žebříček
// division, weight class = divize; the names are "lehká váha", "velterová váha"...
// era = éra
// upset = překvapení
// peak = vrchol
// AI judge = AI rozhodčí ("náš AI rozhodčí", he: "on")
// our Elo = naše Elo (neuter: "naše Elo čekalo")
// the number = číslo; points = body
// who our Elo favors = koho favorizuje naše Elo (never "kdo vyhraje")
// favorite / underdog = favorit / outsider
// unanimous / split / majority decision = jednomyslné / dělené / většinové rozhodnutí
// submission = submise
// knockout = knokaut ("KO/TKO" stays as it is)
// finish = ukončení (před limitem)
// knockdown = knockdown
// takedown = takedown
// significant strikes = významné údery
// control time = čas kontroly
// title fight = titulový zápas
// pound for pound = bez rozdílu vah (P4P)
// round = kolo; round by round = kolo po kole
// draw = remíza; no contest = bez výsledku
// record = bilance (12–3); records (the page) = rekordy
// team, gym = tým, gym
// story (news) = článek
// No. 1 = č. 1, "our No. 1" = naše jednička; "A vs. B" stays
// champion (the UFC's belt) = "pás UFC": a name's gender is unknown, so no "šampion/šampionka"
//
// Names arrive as they are and can't be declined, and their gender is unknown: sentences keep a name in the
// nominative (or after a preposition) and avoid past-tense verbs that agree with it ("X poráží Y", never
// "porazil/porazila"). A division's name also arrives in the nominative, so it goes after a comma or a colon
// ("č. 3, lehká váha").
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

export const cs: Messages = {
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
