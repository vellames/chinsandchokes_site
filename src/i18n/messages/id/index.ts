// Glossary (Indonesian). Keep these terms the same everywhere.
// fighter = petarung
// fight / bout = pertarungan
// event = ajang; card (the fights of an event) = kartu pertarungan
// scorecard = kartu skor
// ranking = peringkat
// division = divisi; a weight class by name = "Kelas Ringan", "Kelas Welter", "Kelas Berat Ringan"...
// era = era
// upset = kejutan
// peak = puncak (or "Elo tertinggi")
// AI judge = juri AI ("juri AI kami"); judge = juri; referee = wasit
// our Elo favors X = Elo kami mengunggulkan X / X diunggulkan Elo kami (never "X akan menang")
// decision = keputusan juri; unanimous / split / majority = keputusan mutlak / terbelah / mayoritas
// submission = submission
// knockout = KO
// finish = finish
// takedown = takedown; knockdown = knockdown; clinch = clinch
// on the ground = di bawah; as a label on its own (ground time) = pertarungan bawah
// significant strikes = serangan signifikan
// control time = waktu kontrol
// title fight = perebutan gelar
// UFC champion (the real belt) = juara (never used for "won the last title fight")
// pound for pound = pound for pound
// round = ronde
// draw = imbang; no contest = no contest
// record (wins and losses) = rekor
// reach = jangkauan; stance = kuda-kuda
// favorite = unggulan; underdog = underdog
// gym = sasana; team = tim; promotion = promotor
// story (news) = artikel; breakdown = analisis
// No. 1 = No. 1
// Indonesian has no plural forms: a count never changes a word, so no table here needs `plural`.
// Numbers take a dot for thousands and a comma for decimals ("29.361", "64,2%"). The reader is "kamu".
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

export const id: Messages = {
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
