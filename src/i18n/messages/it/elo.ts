import type { Messages } from '..';

/**
 * `/elo`: how our Elo works, with real fights. Every number in these texts is typed by hand and logged in
 * referee_model/docs/pagina_elo.md: a translation keeps the numbers as they are.
 *
 * An example has the fight as its `title`, how it ended as its `result` and what it shows as its `text`.
 */
export const elo: Messages['elo'] = {
  title: 'Come funziona il nostro Elo',
  dek: 'Un numero per ogni fighter, costruito solo sui risultati: chi ha battuto chi, e come. Ecco cosa lo muove, con incontri veri.',
  metaDescription:
    "Come valutiamo ogni fighter UFC: quanto vale una vittoria, perché una sorpresa conta di più, cosa fa il tempo lontano dall'ottagono e cosa sfugge al numero, con incontri UFC veri come esempi.",
  updated: (day: string) => `Aggiornato: ${day}`,
  short: {
    title: 'La versione breve',
    what: "L'Elo è un sistema di rating che viene dagli scacchi. Ogni fighter ha un numero. Se vinci sale, se perdi scende. Batti qualcuno di forte e sale di molto. Batti qualcuno che dovevi battere e si muove appena.",
    start:
      'Una carriera che comincia in UFC parte da 1500. Una che comincia altrove parte da circa 1200 e deve guadagnarsi la salita. Nessuno vota, e nessun fighter riceve un bonus per una cintura, un nome o un highlight. Il numero sa solo chi ha combattuto contro chi, chi ha vinto e come.',
    points: [
      'Una sorpresa muove il numero più di una vittoria che tutti si aspettavano.',
      'Una finalizzazione di chi stava vincendo conta più di una decisione tirata.',
      'Se vinci in modo netto, resti davanti a chi hai battuto.',
      'I vecchi incontri vengono riletti ogni volta che ne arriva uno nuovo.',
      'Il tempo lontano dalla gabbia rende un numero più facile da muovere, fino a un certo punto.',
    ],
    rest: 'Il resto di questa pagina li prende uno alla volta.',
  },
  gap: {
    title: 'Cosa significa un distacco in punti',
    intro:
      'Il numero da solo dice poco. Quello che conta è il distacco tra due fighter: più è grande, più spesso dovrebbe vincere chi sta più in alto.',
    table: 'Probabilità di vittoria per distacco Elo',
    columns: { gap: 'Distacco', chance: 'Probabilità per chi è più in alto' },
    points: (gap: number) => `${gap} punti`,
    percent: (value: number) => `${value}%`,
    coinFlip:
      'Quindi 50 punti di distacco sono quasi un testa o croce. Non dare troppo peso a chi è n. 3 e chi è n. 4 quando i loro numeri quasi si toccano.',
    chess:
      "Negli scacchi, 400 punti vogliono dire che il favorito vince dieci partite per ogni sconfitta. Nelle MMA favoriti così netti vincono molto meno spesso: basta un pugno per chiudere un incontro. L'abbiamo misurato sugli incontri UFC dal 2012 al 2020, e qui servono 725 punti per arrivare a dieci vittorie per ogni sconfitta. Ha retto anche sugli incontri venuti dopo.",
    favors:
      'Dice chi vede avanti il nostro Elo, non chi vincerà, e non è un consiglio per le scommesse. <link>Quanto spesso il nostro Elo ci prende</link> lo verifichiamo alla luce del sole, anno per anno.',
  },
  surprise: {
    title: 'Una sorpresa muove di più il numero',
    text: 'Prima di ogni incontro, i due numeri dicono già chi dovrebbe vincere. Il risultato viene confrontato con quello. Un favorito che vince ha fatto ciò che ci si aspettava e guadagna poco. Uno sfavorito che vince ha dimostrato che i numeri sbagliavano, e i numeri si muovono molto.',
    serra: {
      title: 'Matt Serra vs. Georges St-Pierre',
      result: 'Serra per KO, round 1',
      text: 'Il nostro Elo dava a Serra il 16% di probabilità. Ha fermato il campione al primo round, e una sola sera è valsa 315 punti.',
    },
    jones: {
      title: 'Jon Jones vs. Dominick Reyes',
      result: 'Jones per decisione unanime',
      text: 'Jones aveva quasi 500 punti di vantaggio e ha vinto una decisione tirata. Una difesa del titolo, ed è valsa 12 punti.',
    },
  },
  how: {
    title: 'Conta come vinci',
    intro:
      'Non tutte le vittorie dicono la stessa cosa di un fighter. Per questo ogni risultato ha un peso. Ecco quanto conta ogni tipo, su 100.',
    weights: {
      clearFinish: 'Finalizzazione di chi stava vincendo nettamente',
      typicalFinish: 'Una finalizzazione tipica',
      evenFinish: 'Finalizzazione in un incontro alla pari',
      comebackFinish: 'Finalizzazione in rimonta, quando chi vince era nettamente sotto',
      wideDecision: 'Decisione, tutti i round su tutti i cartellini (30-27)',
      closeDecision: 'Decisione, un round di scarto su tutti i cartellini (29-28)',
      splitDecision: 'Decisione non unanime',
      draw: 'Pareggio',
    },
    decisions:
      "<strong>Decisioni.</strong> Leggiamo i tre cartellini. Più largo è il punteggio dei giudici, più conta la vittoria. In una decisione non unanime sono stati i giudici stessi a non essere d'accordo, quindi il numero si muove appena. Un no contest non conta affatto.",
    finishes:
      "<strong>Finalizzazioni.</strong> Un KO o una sottomissione contano in base a chi stava vincendo fino a quel momento. Per saperlo, un modello addestrato su cartellini veri legge le statistiche di ogni round: la stessa idea del <link>nostro giudice IA</link>. Il colpo che chiude l'incontro resta fuori: quello che ci chiediamo è chi era avanti prima che arrivasse.",
    comeback:
      "Perché una rimonta conta meno? Chi stava perdendo tutti i round e ha trovato un solo colpo ha dimostrato meno di chi ha dominato e poi ha chiuso. E poi prevede meglio: quando l'abbiamo provato su incontri successivi, contare così le finalizzazioni ha reso più precise le probabilità che dà il nostro Elo.",
    same: 'Gli stessi due fighter, a otto mesi di distanza, mostrano la differenza.',
    first: {
      title: 'Islam Makhachev vs. Alexander Volkanovski',
      result: 'Makhachev per decisione unanime',
      text: 'Una decisione tirata: per due giudici è finita 48-47. Ha contato 27 su 100.',
    },
    second: {
      title: 'Islam Makhachev vs. Alexander Volkanovski 2',
      result: 'Makhachev per KO, round 1',
      text: 'Un KO al primo round ha contato 89 su 100. I due numeri erano quasi pari prima di entrambi gli incontri, e questa vittoria è valsa quasi il doppio della prima.',
    },
    silva: {
      title: 'Anderson Silva vs. Chael Sonnen',
      result: 'Silva per sottomissione, round 5',
      text: 'Sonnen stava vincendo tutti i round, poi al quinto è finito in una sottomissione. Ha contato 2 su 100. Silva ha tenuto la cintura e ha guadagnato 1 punto.',
    },
  },
  clear: {
    title: 'Una vittoria netta ti tiene davanti',
    rule: 'Un ranking che mette un fighter sotto qualcuno che ha appena battuto nettamente sembra sbagliato. Per questo una vittoria netta porta con sé una regola: il numero di chi vince deve restare sopra quello di chi perde.',
    means: 'Netta vuol dire una decisione unanime, oppure una finalizzazione quando non eri sotto.',
    ends: 'La regola finisce quando succede una di queste cose:',
    endings: [
      'chi ha vinto perde un incontro',
      'i due si affrontano di nuovo',
      'uno dei due cambia categoria',
      'passano due anni',
    ],
    others:
      'Una decisione non unanime, una decisione a maggioranza e una finalizzazione in rimonta non la fanno scattare. Contano comunque, con il loro peso normale.',
    yan: {
      title: 'Petr Yan vs. Merab Dvalishvili 3',
      result: 'Yan per decisione unanime',
      text: 'I cartellini erano tirati, quindi la vittoria ha contato solo 16 su 100. Ma tutti e tre i giudici hanno scelto Yan, e questo la rende netta. Yan era entrato con 53 punti meno di Dvalishvili ed è uscito con 8 in più.',
    },
  },
  old: {
    title: 'I vecchi incontri continuano a insegnarci qualcosa',
    again:
      "L'Elo classico si aggiorna dopo un incontro e non si guarda più indietro. Il nostro sì. Ogni volta che arrivano nuovi risultati, rivalutiamo tutti gli incontri, tutti insieme.",
    between:
      'Per questo un numero può muoversi tra un incontro e l’altro. Se il fighter che hai battuto infila una serie di vittorie, la tua vittoria valeva più di quanto sembrasse, e il tuo numero sale mentre sei a casa.',
    khabib: {
      title: 'Khabib Nurmagomedov, due anni senza combattere',
      result: 'Da aprile 2014 ad aprile 2016',
      text: 'Khabib ha battuto Rafael dos Anjos ad aprile 2014 e non ha combattuto per due anni. In quel periodo dos Anjos ne ha vinti cinque di fila e ha preso il titolo dei pesi leggeri. Ognuna di quelle vittorie ha fatto sembrare migliore quella di Khabib.',
    },
    thatNight:
      "Nella pagina di un incontro, l'Elo prima e dopo è il numero com'era quella sera, usando solo gli incontri fino a quel momento. Non prende mai in prestito nulla dal futuro.",
  },
  away: {
    title: 'Il tempo lontano dalla gabbia',
    text: "Le persone cambiano. Un fighter che torna dopo un lungo stop può essere migliore, peggiore o solo più vecchio. Quindi più è lungo l'intervallo tra due incontri, meno il vecchio numero trattiene quello nuovo, e più l'incontro del rientro può muoverlo.",
    ceiling:
      'Tutto questo si ferma a tre anni. Un fighter che è mancato per nove viene trattato come uno che è mancato per tre.',
  },
  outside: {
    title: 'Contano anche gli incontri fuori dalla UFC',
    text: 'Poche carriere cominciano in UFC. Per questo contiamo anche gli incontri professionistici in altre promotion, dalle grandi leghe ai piccoli eventi locali. La stessa vittoria lì conta il 41% di quanto conta in UFC. Abbiamo provato pesi da zero fino a quello della UFC, e questo è quello che prevedeva meglio gli incontri della UFC.',
    arrive:
      'Chi esordisce porta con sé quella carriera. Se hai battuto buoni avversari altrove, entri in UFC con un numero alto. La differenza più grande è negli incontri con un esordiente: dal 2021, il favorito del nostro Elo ne ha vinti il 63%, contro il 56% senza quelle carriere.',
    gaethje: {
      title: 'Justin Gaethje vs. Michael Johnson',
      result: 'Gaethje per KO, round 2',
      text: "Era l'esordio in UFC di Justin Gaethje, dopo 17 vittorie in 17 incontri altrove. Valeva già un numero vicino a 2000 prima del primo pugno.",
    },
  },
  ranked: {
    title: 'Chi entra nel ranking',
    intro: 'Ogni fighter ha un numero. Per stare in un ranking, a un fighter servono:',
    needs: [
      'tre incontri in UFC',
      'un incontro negli ultimi 18 mesi',
      'non essersi ritirato né aver lasciato la UFC',
    ],
    division:
      "Un fighter entra nel ranking della categoria del suo ultimo incontro. Il pound for pound è semplicemente l'elenco dei numeri più alti di tutte le categorie, con uomini e donne in liste separate.",
    active:
      "Un fighter in attività mostra il numero di oggi. Chiunque altro mostra il numero dopo l'ultimo incontro in UFC.",
    only: 'Nei ranking ci sono solo i fighter della UFC, ma i loro incontri in altre promotion contano nel numero. Questo è il nostro ranking, non quello della UFC. Mostriamo il ranking della UFC accanto al nostro solo perché tu possa confrontarli. Non entra mai nei nostri numeri.',
  },
  blind: {
    title: 'Cosa non può vedere',
    items: [
      '<strong>I dettagli degli incontri fuori dalla UFC.</strong> Sappiamo chi ha vinto e come, ma non chi era avanti né cosa dicevano i cartellini. E se un avversario non è mai arrivato in UFC, può mancarci una parte della sua carriera.',
      '<strong>Tutto ciò che non è un risultato.</strong> Infortuni, età, un taglio del peso andato male, un incontro accettato con una settimana di preavviso: il numero non lo sa.',
      '<strong>Gli stili.</strong> Ha un solo numero per fighter. Non può dire che un wrestler è un brutto accoppiamento per un certo striker.',
      '<strong>Una nuova categoria.</strong> Il numero si sposta insieme al fighter. Non sa cosa faranno 15 libbre in più.',
      '<strong>I fighter con pochi incontri.</strong> Dopo due o tre incontri un numero è una stima approssimativa. Diventa più stabile a ogni incontro.',
    ],
  },
  chess: {
    title: "Perché non è proprio l'Elo degli scacchi",
    method:
      "Lo chiamiamo Elo perché l'idea e la scala sono le stesse. La matematica che c'è sotto è un metodo più recente, il <link>Whole-History Rating</link>, creato da Rémi Coulom per il gioco del Go. È la parte che rilegge tutti gli incontri. I pesi per tipo di vittoria, la regola della vittoria netta e il tetto dei tre anni sono nostri.",
    tested:
      'Li abbiamo scelti uno per uno mettendoli alla prova su incontri che il metodo non aveva visto: taratura sul periodo 2012-2020, poi verifica dal 2021 in poi. Una regola resta solo se non peggiora le previsioni.',
  },
  changed: {
    title: "Cos'è cambiato",
    outside: (day: string) =>
      `<strong>${day}.</strong> La carriera fuori dalla UFC ha iniziato a contare, al 41% del peso. Prima ogni esordiente partiva da 1500.`,
    ceiling: (day: string) =>
      `<strong>${day}.</strong> Il tempo di assenza ora rende un numero più mobile per tre anni al massimo. Prima non c'era un tetto.`,
    finishes: (day: string) =>
      `<strong>${day}.</strong> Una finalizzazione ha iniziato a contare in base a chi stava vincendo, e una vittoria netta ha iniziato a tenere davanti chi vince.`,
  },
  see: {
    title: "Guardalo all'opera",
    rankings: '<link>I ranking</link>, pound for pound e per categoria',
    records: '<link>I numeri migliori e le sorprese più grandi</link>',
    compare: '<link>Confronta due fighter</link> e scopri chi vede avanti il nostro Elo',
    fights:
      'Ogni pagina di un incontro dice anche cosa ha fatto il risultato a ciascun numero, e perché.',
  },
};
