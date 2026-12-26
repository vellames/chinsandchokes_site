import { plural } from '@/core/format';
import type { Messages } from '..';

/**
 * `/elo`: how our Elo works, with real fights. Every number in these texts is typed by hand and logged in
 * referee_model/docs/pagina_elo.md: a translation keeps the numbers as they are.
 *
 * An example has the fight as its `title`, how it ended as its `result` and what it shows as its `text`.
 */
export const elo: Messages['elo'] = {
  title: 'So funktioniert unser Elo',
  dek: 'Eine Zahl pro Kämpfer, gebaut allein aus Ergebnissen: wer wen besiegt hat, und wie. Hier steht, was sie bewegt, mit echten Kämpfen.',
  metaDescription:
    'Wie wir jeden UFC-Kämpfer bewerten: was ein Sieg wert ist, warum eine Überraschung mehr zählt, was eine Pause bewirkt und was der Zahl entgeht, mit echten UFC-Kämpfen als Beispielen.',
  /** `day` is a date, already written out. */
  updated: (day) => `Aktualisiert am ${day}`,
  short: {
    title: 'Die Kurzfassung',
    what: 'Elo ist ein Wertungssystem aus dem Schach. Jeder Kämpfer hat eine Zahl. Bei einem Sieg steigt sie, bei einer Niederlage fällt sie. Wer jemand Starken schlägt, steigt deutlich. Wer jemanden schlägt, den er schlagen sollte, bewegt sich kaum.',
    start:
      'Eine Karriere, die in der UFC beginnt, startet bei 1500. Eine, die woanders beginnt, startet bei etwa 1200 und muss sich nach oben arbeiten. Niemand stimmt ab, und kein Kämpfer bekommt einen Bonus für einen Gürtel, einen Namen oder ein Highlight. Die Zahl weiß nur, wer gegen wen gekämpft hat, wer gewonnen hat, und wie.',
    points: [
      'Eine Überraschung bewegt die Zahl stärker als ein Sieg, mit dem alle gerechnet haben.',
      'Ein Finish des Kämpfers, der vorn lag, zählt mehr als eine enge Punktentscheidung.',
      'Wer klar gewinnt, bleibt vor dem Kämpfer, den er besiegt hat.',
      'Alte Kämpfe werden jedes Mal neu gelesen, wenn ein neuer dazukommt.',
      'Eine Pause macht eine Zahl leichter beweglich, bis zu einer Grenze.',
    ],
    rest: 'Der Rest dieser Seite geht diese Punkte einzeln durch.',
  },
  gap: {
    title: 'Was ein Punkteabstand bedeutet',
    intro:
      'Die Zahl allein sagt wenig. Entscheidend ist der Abstand zwischen zwei Kämpfern: Je größer er ist, desto öfter sollte der mit der höheren Zahl gewinnen.',
    /** The label of the table, for screen readers. */
    table: 'Siegchance nach Elo-Abstand',
    /** Column headers. */
    columns: { gap: 'Abstand', chance: 'Chance für den Kämpfer mit dem höheren Elo' },
    points: (gap) => `${gap} ${plural('de', gap, { one: 'Punkt', other: 'Punkte' })}`,
    percent: (value) => `${value}\u00a0%`,
    coinFlip:
      '50 Punkte Abstand sind also fast ein Münzwurf. Gib nicht zu viel darauf, wer Nr.\u00a03 und wer Nr.\u00a04 ist, wenn sich ihre Zahlen fast berühren.',
    chess:
      'Im Schach bedeuten 400 Punkte, dass der Favorit zehn Partien pro Niederlage gewinnt. Im MMA gewinnen so große Favoriten viel seltener: Ein einziger Schlag beendet einen Kampf. Wir haben das an UFC-Kämpfen von 2012 bis 2020 gemessen, und hier braucht es 725 Punkte für zehn Siege pro Niederlage. Das hat sich bei den Kämpfen danach bestätigt.',
    /** `<link>` goes to the page that checks our Elo against the results. */
    favors:
      'Die Zahl sagt, wen unser Elo vorn sieht, nicht, wer gewinnen wird, und sie ist keine Wettempfehlung. <link>Wie oft unser Elo richtigliegt</link>, prüfen wir offen, Jahr für Jahr.',
  },
  surprise: {
    title: 'Eine Überraschung bewegt die Zahl stärker',
    text: 'Vor jedem Kampf sagen die beiden Zahlen schon, wer gewinnen sollte. Damit wird das Ergebnis verglichen. Ein Favorit, der gewinnt, hat das Erwartete getan und legt wenig zu. Ein Außenseiter, der gewinnt, hat die Zahlen widerlegt, und sie bewegen sich stark.',
    serra: {
      title: 'Matt Serra vs. Georges St-Pierre',
      result: 'Serra durch K.\u00a0o., Runde 1',
      text: 'Unser Elo gab Serra eine Chance von 16\u00a0%. Er stoppte den Champion in der ersten Runde, und ein einziger Abend war 315 Punkte wert.',
    },
    jones: {
      title: 'Jon Jones vs. Dominick Reyes',
      result: 'Jones durch einstimmige Entscheidung',
      text: 'Jones lag fast 500 Punkte vorn und gewann eine enge Punktentscheidung. Eine Titelverteidigung, und sie war 12 Punkte wert.',
    },
  },
  how: {
    title: 'Es kommt darauf an, wie man gewinnt',
    intro:
      'Nicht jeder Sieg sagt dasselbe über einen Kämpfer. Deshalb hat jedes Ergebnis ein Gewicht. So viel zählt jede Art von Sieg, von 100.',
    /** The kinds of result, each next to how much it counts. */
    weights: {
      clearFinish: 'Finish des Kämpfers, der klar vorn lag',
      typicalFinish: 'Ein typisches Finish',
      evenFinish: 'Finish in einem ausgeglichenen Kampf',
      comebackFinish: 'Comeback-Finish, wenn der Sieger klar zurücklag',
      wideDecision: 'Punktentscheidung, jede Runde auf jedem Punktzettel (30-27)',
      closeDecision: 'Punktentscheidung, eine Runde Unterschied auf jedem Punktzettel (29-28)',
      splitDecision: 'Geteilte Entscheidung',
      draw: 'Unentschieden',
    },
    decisions:
      '<strong>Punktentscheidungen.</strong> Wir lesen die drei Punktzettel. Je deutlicher die Punktrichter es sahen, desto mehr zählt der Sieg. Bei einer geteilten Entscheidung waren sich die Punktrichter selbst uneinig, deshalb bewegt sie die Zahl kaum. Ein No Contest zählt gar nicht.',
    /** `<link>` goes to the page that explains our AI judge. */
    finishes:
      '<strong>Finishes.</strong> Ein K.\u00a0o. oder eine Submission zählt danach, wer bis dahin vorn lag. Um das zu wissen, liest ein Modell, das mit echten Punktzetteln trainiert wurde, die Statistiken jeder Runde, dieselbe Idee wie bei <link>unserem KI-Punktrichter</link>. Die entscheidende Aktion selbst bleibt außen vor: Wir fragen, wer vorn lag, bevor sie kam.',
    comeback:
      'Warum zählt ein Comeback weniger? Ein Kämpfer, der jede Runde verlor und dann einen Treffer fand, hat weniger gezeigt als einer, der dominierte und dann das Finish holte. Außerdem verbessert es die Vorhersage: Als wir es an späteren Kämpfen testeten, wurden die Chancen, die unser Elo angibt, genauer, wenn Finishes so gezählt werden.',
    same: 'Dieselben zwei Kämpfer, acht Monate auseinander, zeigen den Unterschied.',
    first: {
      title: 'Islam Makhachev vs. Alexander Volkanovski',
      result: 'Makhachev durch einstimmige Entscheidung',
      text: 'Eine enge Punktentscheidung: Zwei Punktrichter werteten 48-47. Sie zählte 27 von 100.',
    },
    second: {
      title: 'Islam Makhachev vs. Alexander Volkanovski 2',
      result: 'Makhachev durch K.\u00a0o., Runde 1',
      text: 'Ein K.\u00a0o. in der ersten Runde zählte 89 von 100. Vor beiden Kämpfen lagen die zwei Zahlen fast gleichauf, und dieser Sieg war fast doppelt so viel wert wie der erste.',
    },
    silva: {
      title: 'Anderson Silva vs. Chael Sonnen',
      result: 'Silva durch Submission, Runde 5',
      text: 'Sonnen gewann jede Runde und geriet dann in der fünften in eine Submission. Das zählte 2 von 100. Silva behielt den Gürtel und gewann 1 Punkt.',
    },
  },
  clear: {
    title: 'Ein klarer Sieg hält dich vorn',
    rule: 'Eine Rangliste, die einen Kämpfer hinter jemandem führt, den er gerade klar besiegt hat, sieht falsch aus. Deshalb gehört zu einem klaren Sieg eine Regel: Die Zahl des Siegers muss über der des Verlierers bleiben.',
    means:
      'Klar heißt: eine einstimmige Entscheidung oder ein Finish, bei dem man nicht zurücklag.',
    ends: 'Die Regel endet, wenn eines davon passiert:',
    endings: [
      'der Sieger verliert einen Kampf',
      'die beiden kämpfen erneut gegeneinander',
      'einer von beiden wechselt die Gewichtsklasse',
      'zwei Jahre vergehen',
    ],
    others:
      'Eine geteilte Entscheidung, eine Mehrheitsentscheidung und ein Comeback-Finish lösen sie nicht aus. Sie zählen trotzdem, mit ihrem normalen Gewicht.',
    yan: {
      title: 'Petr Yan vs. Merab Dvalishvili 3',
      result: 'Yan durch einstimmige Entscheidung',
      text: 'Die Punktzettel waren eng, deshalb zählte der Sieg nur 16 von 100. Aber alle drei Punktrichter hatten Yan vorn, und das macht ihn klar. Yan ging mit 53 Punkten Rückstand auf Dvalishvili in den Kampf und kam mit 8 Punkten Vorsprung heraus.',
    },
  },
  old: {
    title: 'Alte Kämpfe lehren uns immer noch etwas',
    again:
      'Das klassische Elo wird nach einem Kampf aktualisiert und schaut nie zurück. Unseres schaut zurück. Jedes Mal, wenn neue Ergebnisse kommen, bewerten wir alle Kämpfe neu, alle zusammen.',
    between:
      'Deshalb kann sich eine Zahl zwischen zwei Kämpfen bewegen. Legt der Kämpfer, den du besiegt hast, eine Serie hin, war dein Sieg besser, als er aussah, und deine Zahl steigt, während du zu Hause sitzt.',
    khabib: {
      title: 'Khabib Nurmagomedov, zwei Jahre ohne Kampf',
      result: 'April 2014 bis April 2016',
      text: 'Khabib besiegte Rafael dos Anjos im April 2014 und kämpfte dann zwei Jahre lang nicht. In dieser Zeit gewann dos Anjos fünf Kämpfe in Folge und holte den Titel im Leichtgewicht. Jeder dieser Siege ließ den von Khabib besser aussehen.',
    },
    thatNight:
      'Auf der Seite eines Kampfes ist das Elo davor und danach die Zahl, wie sie an dem Abend stand, nur mit den Kämpfen bis dahin. Aus der Zukunft borgt sie sich nie etwas.',
  },
  away: {
    title: 'Pausen',
    text: 'Menschen verändern sich. Ein Kämpfer, der nach langer Pause zurückkommt, kann besser, schlechter oder einfach älter sein. Je länger also die Lücke zwischen zwei Kämpfen ist, desto weniger hält die alte Zahl die neue fest, und desto stärker kann der Comeback-Kampf sie bewegen.',
    ceiling:
      'Bei drei Jahren ist Schluss. Ein Kämpfer, der neun Jahre weg war, wird behandelt wie einer, der drei Jahre weg war.',
  },
  outside: {
    title: 'Kämpfe außerhalb der UFC zählen auch',
    text: 'Nur wenige Karrieren beginnen in der UFC. Deshalb zählen wir auch Profikämpfe bei anderen Veranstaltern, von den großen Ligen bis zu kleinen lokalen Shows. Derselbe Sieg zählt dort 41\u00a0% von dem, was er in der UFC zählt. Wir haben Gewichte von null bis zum vollen UFC-Wert ausprobiert, und dieses hat UFC-Kämpfe am besten vorhergesagt.',
    arrive:
      'Ein Neuling bringt diese Karriere mit. Wer woanders gute Kämpfer besiegt, kommt mit einer hohen Zahl in die UFC. Am meisten gebracht hat das bei Kämpfen mit einem Neuling: Seit 2021 gewann der Kämpfer, den unser Elo vorn sah, 63\u00a0% davon, ohne diese Karrieren waren es 56\u00a0%.',
    gaethje: {
      title: 'Justin Gaethje vs. Michael Johnson',
      result: 'Gaethje durch K.\u00a0o., Runde 2',
      text: 'Das war das UFC-Debüt von Justin Gaethje, nach 17 Siegen in 17 Kämpfen anderswo. Das war schon vor dem ersten Schlag eine Zahl nahe 2000 wert.',
    },
  },
  ranked: {
    title: 'Wer in die Rangliste kommt',
    intro: 'Jeder Kämpfer hat eine Zahl. Um in einer Rangliste zu stehen, braucht ein Kämpfer:',
    needs: [
      'drei UFC-Kämpfe',
      'einen Kampf in den letzten 18 Monaten',
      'kein Karriereende und keinen Abschied aus der UFC',
    ],
    division:
      'Ein Kämpfer steht in der Gewichtsklasse seines letzten Kampfes. Pound for Pound sind einfach die höchsten Zahlen über alle Gewichtsklassen, Männer und Frauen in getrennten Listen.',
    active:
      'Bei einem aktiven Kämpfer zeigen wir die Zahl von heute. Bei allen anderen die Zahl nach dem letzten UFC-Kampf.',
    only: 'In den Ranglisten stehen nur UFC-Kämpfer, aber ihre Kämpfe bei anderen Veranstaltern fließen in die Zahl ein. Das ist unsere eigene Rangliste, nicht die der UFC. Die Rangliste der UFC zeigen wir nur daneben, damit du vergleichen kannst. In unsere Zahlen fließt sie nie ein.',
  },
  blind: {
    title: 'Was es nicht sehen kann',
    items: [
      '<strong>Kämpfe außerhalb der UFC, aus der Nähe.</strong> Wir wissen, wer gewonnen hat und wie, aber nicht, wer vorn lag oder was auf den Punktzetteln stand. Und bei einem Gegner, der es nie in die UFC geschafft hat, fehlt uns vielleicht ein Teil der Karriere.',
      '<strong>Alles, was kein Ergebnis ist.</strong> Verletzungen, Alter, ein harter Weight Cut, ein Kampf mit einer Woche Vorlauf: Die Zahl weiß davon nichts.',
      '<strong>Stile.</strong> Es gibt eine Zahl pro Kämpfer. Sie kann nicht sagen, dass ein Wrestler für einen bestimmten Striker ein schlechtes Matchup ist.',
      '<strong>Eine neue Gewichtsklasse.</strong> Die Zahl wandert mit dem Kämpfer mit. Sie weiß nicht, was 15 Pfund (knapp 7 Kilo) mehr ausmachen.',
      '<strong>Kämpfer mit wenigen Kämpfen.</strong> Nach zwei oder drei Kämpfen ist eine Zahl eine grobe Schätzung. Mit jedem Kampf wird sie stabiler.',
    ],
  },
  chess: {
    title: 'Warum es nicht ganz das Elo aus dem Schach ist',
    /** `<link>` goes to the paper of the method. */
    method:
      'Wir nennen es Elo, weil die Idee und die Skala dieselben sind. Die Mathematik darunter ist eine neuere Methode namens <link>Whole-History Rating</link>, die Rémi Coulom für das Spiel Go entwickelt hat. Sie ist der Teil, der alle Kämpfe neu liest. Die Gewichte nach Art des Sieges, die Regel für klare Siege und die Grenze von drei Jahren stammen von uns.',
    tested:
      'Jedes davon haben wir mit Tests an Kämpfen ausgewählt, die die Methode nicht kannte: an 2012 bis 2020 einstellen, dann ab 2021 prüfen. Eine Regel bleibt nur, wenn sie die Vorhersagen nicht schlechter macht.',
  },
  /** What changed in the method. `day` is the date of the change, already written out. */
  changed: {
    title: 'Was sich geändert hat',
    outside: (day) =>
      `<strong>${day}.</strong> Die Karriere eines Kämpfers außerhalb der UFC zählt seitdem mit, mit 41\u00a0% des Gewichts. Davor startete jeder Neuling bei 1500.`,
    ceiling: (day) =>
      `<strong>${day}.</strong> Eine Pause lockert eine Zahl jetzt höchstens drei Jahre lang. Davor gab es keine Grenze.`,
    finishes: (day) =>
      `<strong>${day}.</strong> Ein Finish zählt seitdem danach, wer vorn lag, und ein klarer Sieg hält den Sieger seitdem vorn.`,
  },
  /** `<link>` goes to the page each line talks about. */
  see: {
    title: 'Sieh es dir in Aktion an',
    rankings: '<link>Die Ranglisten</link>, Pound for Pound und nach Gewichtsklasse',
    records: '<link>Die besten Werte und die größten Überraschungen</link>',
    compare: '<link>Vergleich zwei Kämpfer</link> und sieh, wen unser Elo vorn sieht',
    fights:
      'Auf jeder Kampfseite steht auch, was das Ergebnis mit jeder Zahl gemacht hat, und warum.',
  },
};
