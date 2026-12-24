import type { Messages } from '..';

/**
 * `/ai-judge`: how our AI judge scores a round. Every number in these texts is typed by hand and logged in
 * referee_model/docs/pagina_juiz.md: a translation keeps the numbers as they are.
 */
export const aiJudge: Messages['aiJudge'] = {
  title: 'Come il nostro giudice IA assegna un round',
  dek: 'Legge le statistiche di un round e dice a chi lo darebbero i giudici. Lo ha imparato da 29.361 punteggi reali.',
  metaDescription:
    "Cosa guarda il nostro giudice IA, come l'abbiamo addestrato, quanto spesso è d'accordo con i giudici ufficiali UFC e cosa non può vedere.",
  updated: (day: string) => `Aggiornato: ${day}`,
  intro:
    "Un giudice a bordo gabbia guarda un round e sceglie chi l'ha vinto. Il nostro giudice IA l'incontro non lo vede mai. Riceve i numeri del round, mette a confronto i due fighter e risponde a una sola domanda: a chi lo darebbero i giudici, e quanto possiamo esserne sicuri?",
  looks: {
    title: 'Cosa guarda',
    intro: 'Per ogni fighter, in ogni round, legge:',
    items: [
      'Colpi a segno e a vuoto, divisi tra testa, corpo e gambe, e tra distanza, clinch e terra',
      'Knockdown',
      'Takedown riusciti e tentati',
      'Tentativi di sottomissione e ribaltamenti',
      "Tempo di controllo: per quanto un fighter ha tenuto l'altro a terra o contro la gabbia",
    ],
    striking:
      "Lo striking è quello che pesa di più. Quando in un test gli abbiamo nascosto colpi e knockdown, è stato d'accordo con i giudici molto meno spesso: quasi 14 punti su 100 in meno. Nascondere il tempo di controllo è costato meno di 2.",
    blind:
      'Non conosce i nomi, le quote, il pubblico, né chi ha vinto il round prima. Scambia i due fighter e la risposta si ribalta esattamente.',
  },
  trained: {
    title: "Come l'abbiamo addestrato",
    rounds:
      'Gli abbiamo mostrato 9.883 round di 3.129 incontri UFC arrivati ai cartellini, da febbraio 2013 a giugno 2026. Accanto a ogni round c’erano i punteggi dati dai giudici ufficiali, 29.361 in tutto. Ha imparato quali numeri di solito fanno vincere un round, e quanto conta ciascuno.',
    recent:
      'I round recenti contano di più, perché il modo di giudicare cambia: un round perde metà del suo peso ogni otto anni. Dentro ci sono tre modelli che valutano il round ognuno per conto suo, e noi usiamo la media.',
    disagreed:
      "Quando i giudici non erano d'accordo su un round, ha imparato anche quello. Per questo sa dire che un round era equilibrato, invece di limitarsi a indicare chi l'ha vinto.",
  },
  agrees: {
    title: "Quanto spesso è d'accordo con i giudici",
    intro:
      "L'abbiamo messo alla prova su incontri che non aveva mai visto: 112 decisioni UFC da luglio a dicembre 2026. Ecco quanto spesso ciascuno ha dato il round allo stesso fighter di un giudice ufficiale.",
    who: {
      judge: 'Un altro giudice ufficiale',
      ai: 'Il nostro giudice IA',
      strikes: 'Dare il round a chi ha messo a segno più colpi significativi',
    },
    percent: (share: number) => `${share}%`,
    close:
      "Quindi è vicino a quanto spesso due giudici umani sono d'accordo tra loro, ma resta ancora sotto. Con 112 incontri, il numero vero potrebbe stare più o meno tra l'80% e l'86%.",
    everyFight:
      "Nella <link>pagina con tutti gli incontri</link> l'accordo sembra più alto. La maggior parte di quegli incontri era nel suo addestramento, quindi le risposte le aveva già viste. Il test qui sopra è quello corretto.",
    humans:
      "Anche gli umani hanno i loro numeri. Guarda quanto spesso <link>ogni giudice ufficiale</link> è d'accordo con gli altri due, e con il nostro giudice IA.",
  },
  percentage: {
    title: 'Cosa significa la percentuale',
    example:
      "Prendi <link>il round 3 di Petr Yan vs. Merab Dvalishvili</link> a UFC 333. Dvalishvili ha messo a segno 31 colpi significativi contro i 24 di Yan, ma ha chiuso con 0 takedown su 13. Il nostro giudice IA ha dato il round a Dvalishvili, ed era sicuro solo al 57%. Tutti e tre i giudici l'hanno dato a Yan, e quel round ha deciso l'incontro.",
    near: "Un numero vicino al 50% vuol dire che le statistiche non bastano a decidere. È lì che i giudici si dividono, ed è lì che sbaglia di più. L'abbiamo verificato su 441 decisioni con una versione precedente, che valuta quasi tutti i round allo stesso modo. Quando tutti e tre i giudici erano d'accordo su un round, coincideva con loro il 91% delle volte. Quando si dividevano due a uno, stava con i due solo il 65% delle volte.",
  },
  blind: {
    title: 'Cosa non può vedere',
    damage:
      "<strong>Il danno.</strong> Le <link>Unified Rules</link> dicono ai giudici di guardare per prima cosa l'impatto dello striking e del grappling. Un jab e un pugno che fa traballare l'avversario, nelle statistiche, sono entrambi un colpo.",
    when: "<strong>Quando è successo.</strong> Riceve i totali del round, non l'ordine. Una raffica nel finale conta quanto una all'inizio.",
    tenEight:
      '<strong>I round 10-8.</strong> Sono rari, e li riconosce male. Nello stesso test con la versione precedente, solo circa la metà dei 10-8 che ha assegnato coincideva con quello di un giudice.',
    deserved:
      "<strong>Chi lo meritava.</strong> Ha imparato da giudici veri, quindi copia anche i loro errori. Quando non è d'accordo con un cartellino, non è la prova che i giudici abbiano sbagliato.",
  },
  scores: {
    title: 'Quali incontri valuta',
    text: "Solo round completi da cinque minuti con statistiche complete, da UFC 28 del novembre 2000 in poi: è stato il primo evento UFC con le Unified Rules. Se l'arbitro ha tolto un punto, lo togliamo anche dal suo cartellino. Niente di tutto questo è un cartellino ufficiale.",
  },
  tryIt: {
    title: 'Provalo al prossimo round equilibrato',
    text: 'Prima che vengano letti i punteggi, chiediti cosa sfuggirebbe alle statistiche. Chi ha accusato i colpi? Chi ha messo a segno quelli che hanno cambiato il round? Se la tua risposta non è il fighter con più colpi, quello è un round in cui il nostro giudice IA può sbagliare.',
  },
  credits:
    'Dati di addestramento: <data>nlbair/ufc-data</data> di N. Bair, <license>CC BY 4.0</license>, costruiti a partire da UFCStats e MMA Decisions.',
};
