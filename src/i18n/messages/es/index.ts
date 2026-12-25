// Glossary (neutral Latin American Spanish, as in UFC Español / ESPN Deportes). Keep it when editing.
// fighter = peleador ("luchador" is kept for a wrestler)
// fight, bout = pelea
// card (of an event) = cartelera
// scorecard, a judge's card = tarjeta
// ranking = ranking
// era = era
// upset = sorpresa
// peak = pico (also "el Elo más alto")
// round = round
// AI judge = juez de IA (always "nuestro juez de IA")
// our Elo = nuestro Elo
// No. 1 = N.º 1
// unanimous / split / majority decision = decisión unánime / dividida / mayoritaria
// close decision = decisión cerrada
// finish = finalización
// knockout = nocaut (KO/TKO stays)
// submission = sumisión
// knockdown = knockdown
// takedown = derribo
// significant strikes = golpes significativos
// control time = tiempo de control
// title fight = pelea por el título
// pound for pound = libra por libra
// champion (the UFC's own ranking) = "con el cinturón" (no gender; a name alone can't tell)
// draw = empate
// no contest = sin resultado (badge: NC)
// favorite = favorito; underdog = "nuestro Elo no favorecía a X"
// comeback = remontada
// division = división; weight classes = peso mosca, gallo, pluma, ligero, wélter, mediano, semipesado, pesado, paja
// team = equipo; gym = gimnasio
// reach = alcance; stance = guardia; record = récord
// referee = réferi
// story (news) = nota
// chance = probabilidad
// side by side = lado a lado; tale of the tape = cara a cara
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

export const es: Messages = {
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
