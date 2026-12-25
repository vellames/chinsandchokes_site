// Glossary (Brazilian Portuguese, as in Combate and MMA Fighting Brasil). Keep it everywhere.
// fight, bout = luta
// fighter = lutador (never a sentence that needs the gender of a name: "quem venceu", "os dois lados")
// card (of an event) = card
// scorecard, a judge's card = papeleta
// AI judge = juiz de IA ("nosso juiz de IA")
// our Elo = nosso Elo
// ranking = ranking
// No. 1 = nº 1 ("Nº 1" at the start of a label)
// division, weight class = categoria (names: Peso-leve, Peso-meio-médio..., lower case inside a sentence)
// pound for pound = peso por peso
// title fight = luta pelo cinturão (a badge or a chip: "Cinturão")
// UFC champion (official rank 0) = "Cinturão do UFC" (works for a man and for a woman)
// record (wins and losses) = cartel; records (the page) = recordes
// era = era
// upset, underdog = zebra ("entrou como zebra")
// favorite = favorito, favoritismo
// peak = auge (as a number: "maior Elo", "melhor número")
// round = round ("2º round", "round a round")
// knockout = nocaute; KO/TKO stays
// submission = finalização; submission attempt = tentativa de finalização
// finish (a fight that didn't go to the judges) = "via rápida", "nocaute ou finalização"
// comeback finish = virada
// unanimous / split / majority decision = decisão unânime / dividida / majoritária
// draw = empate; no contest = sem resultado; disqualification = desclassificação
// knockdown = knockdown; takedown = queda; reversal = reversão
// significant strikes = golpes significativos; striking = trocação
// control time = tempo de controle
// reach = envergadura; stance = base (Destra, Canhota)
// team = equipe; gym = academia
// story (news) = matéria; breakdown = análise
// vs. = x
// betting advice = dica de aposta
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

export const pt: Messages = {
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
