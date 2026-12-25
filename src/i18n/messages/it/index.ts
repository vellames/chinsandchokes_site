// Glossary (Italian, as MMA media and commentary use it). Keep it when you edit.
// fight / bout = incontro
// fighter = fighter (invariable: "i fighter"; a sentence with a name never agrees in gender with it)
// card (the event's line-up) = card
// scorecard = cartellino
// round = round
// ranking = ranking (a table of countries or teams may be "classifica")
// division / weight class = categoria ("Pesi leggeri", "Pesi massimi leggeri", "Pesi paglia femminili")
// pound for pound = pound for pound
// era = era
// upset = sorpresa
// peak = picco (as a list: "l'Elo più alto")
// our Elo = il nostro Elo
// our AI judge = il nostro giudice IA
// our Elo favors X = il nostro Elo vede avanti X (never "vincerà")
// favorite / underdog (of a named fighter) = ha il pronostico a favore / contro
// No. 1 = n. 1 ("N. 1" at the start of a label)
// unanimous decision = decisione unanime
// split decision = decisione non unanime
// majority decision = decisione a maggioranza
// close decision = decisione tirata
// submission = sottomissione
// knockout = KO (the method is "KO/TKO")
// finish = finalizzazione ("chiudere prima del limite" as a verb)
// comeback = rimonta
// draw = pareggio
// no contest = no contest
// disqualification = squalifica
// takedown = takedown
// knockdown = knockdown
// significant strikes = colpi significativi (landed = a segno, thrown = tentati, taken = subiti)
// control time = tempo di controllo
// title fight = incontro per il titolo ("incontro titolato" in a column header, "Titolo" as a badge)
// belt = cintura; the holder is "titolo UFC" / "detiene il titolo", never "campione/campionessa"
// champion (a named man, in the hand-written examples) = campione
// reach = allungo; stance = guardia
// team / gym = team / palestra
// record = record
// story (an article) = articolo; breakdown = analisi
// rated night = serata valida per l'Elo
// betting advice = consiglio per le scommesse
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

export const it: Messages = {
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
