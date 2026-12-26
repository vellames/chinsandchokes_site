// Glossary (Turkish). Keep these terms the same everywhere.
// fighter = dövüşçü
// fight / bout = dövüş (a title fight is "kemer maçı", the word fans use)
// card (the fights of an event) = kart
// scorecard = puan kartı
// ranking = sıralama
// division / weight class = sıklet ("Hafif Sıklet", "Orta Sıklet"...), capitals kept inside a sentence
// era = dönem
// upset = sürpriz
// peak = zirve
// judge = hakem; referee = orta hakem; AI judge = yapay zekâ hakemi ("yapay zekâ hakemimiz")
// our Elo favors X = "Elo'muza göre favori X" (never "X kazanır")
// favorite / underdog = favori / favori olmayan taraf
// unanimous / split / majority decision = oybirliğiyle karar / bölünmüş karar / çoğunluk kararı
// submission = submission (verb: pes ettirmek)
// knockout = nakavt ("KO/TKO" stays as it is)
// finish = bitiriş
// takedown = takedown; knockdown = knockdown
// significant strikes = önemli vuruşlar
// control time = kontrol süresi
// "won the most recent title fight" = son kemer maçını kazanan (never "şampiyon")
// UFC champion (the real belt) = şampiyon
// pound for pound = pound for pound
// round = raunt ("3. raunt", "3. rauntta"); round by round = raunt raunt
// draw = beraberlik; no contest = sonuçsuz
// record (wins and losses) = rekor; records (the page) = rekorlar
// reach = erişim; stance = duruş
// gym / team = salon / takım
// story (news) = haber; breakdown = analiz
// No. 1 = 1 numara ("1 numaramız" for "our No. 1")
// Grammar: a noun after a number stays singular ("3 dövüş"), so `plural` is rarely needed. A percentage has
// its sign in front ("%57") and a decimal comma. A name, a date or an event from the data never takes a case
// suffix (vowel harmony can't be guessed): use "X karşısında", "X için", "X ile", "<day> tarihinde".
// The reader is "sen".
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

export const tr: Messages = {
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
