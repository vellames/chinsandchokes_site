import type { Messages } from '..';

/**
 * `/ai-judge`: how our AI judge scores a round. Every number in these texts is typed by hand and logged in
 * referee_model/docs/pagina_juiz.md: a translation keeps the numbers as they are.
 */
export const aiJudge: Messages['aiJudge'] = {
  title: 'So wertet unser KI-Punktrichter eine Runde',
  dek: 'Er liest die Statistiken einer Runde und sagt, wem die Punktrichter sie geben würden. Gelernt hat er das aus 29.361 echten Wertungen.',
  metaDescription:
    'Worauf unser KI-Punktrichter schaut, wie wir ihn trainiert haben, wie oft er mit den offiziellen UFC-Punktrichtern übereinstimmt und was er nicht sehen kann.',
  /** `day` is a date, already written out. */
  updated: (day) => `Aktualisiert am ${day}`,
  intro:
    'Ein Punktrichter am Käfig schaut sich eine Runde an und legt sich auf einen Sieger fest. Unser KI-Punktrichter sieht den Kampf nie. Er bekommt die Zahlen der Runde, vergleicht die beiden Kämpfer und beantwortet eine Frage: Wem würden die Punktrichter diese Runde geben, und wie sicher können wir uns sein?',
  looks: {
    title: 'Worauf er schaut',
    intro: 'Für jeden Kämpfer liest er in jeder Runde:',
    items: [
      'Treffer und Fehlschläge, getrennt nach Kopf, Körper und Bein sowie nach Distanz, Clinch und Boden',
      'Knockdowns',
      'Gelungene und versuchte Takedowns',
      'Submission-Versuche und Reversals',
      'Kontrollzeit: wie lange ein Kämpfer den anderen am Boden oder am Käfig festgehalten hat',
    ],
    striking:
      'Am meisten zählt das Striking. Als wir ihm in einem Test Treffer und Knockdowns vorenthalten haben, stimmte er viel seltener mit den Punktrichtern überein: fast 14 Punkte von 100 weniger. Ohne die Kontrollzeit waren es weniger als 2.',
    blind:
      'Er kennt weder die Namen noch die Quoten, weder das Publikum noch den Sieger der Runde davor. Tauscht man die beiden Kämpfer, dreht sich die Antwort exakt um.',
  },
  trained: {
    title: 'Wie wir ihn trainiert haben',
    rounds:
      'Wir haben ihm 9.883 Runden aus 3.129 UFC-Kämpfen gezeigt, die über die Punktzettel entschieden wurden, von Februar 2013 bis Juni 2026. Zu jeder Runde gab es die Wertungen der offiziellen Punktrichter, insgesamt 29.361. So hat er gelernt, welche Zahlen meistens eine Runde gewinnen und wie viel jede davon zählt.',
    recent:
      'Neuere Runden zählen mehr, weil sich die Wertungspraxis verändert: Alle acht Jahre verliert eine Runde die Hälfte ihres Gewichts. Im Inneren sind es drei Modelle, die die Runde getrennt werten, und wir nehmen ihren Durchschnitt.',
    disagreed:
      'Waren sich die Punktrichter bei einer Runde uneinig, hat er auch das gelernt. Deshalb kann er sagen, dass eine Runde eng war, statt nur einen Sieger zu nennen.',
  },
  agrees: {
    title: 'Wie oft er mit den Punktrichtern übereinstimmt',
    intro:
      'Getestet haben wir ihn an Kämpfen, die er nie gesehen hatte: 112 UFC-Punktentscheidungen von Juli bis Dezember 2026. So oft hat jeder denselben Rundensieger gewählt wie ein offizieller Punktrichter.',
    /** Who picked the round winner, each next to a percentage. */
    who: {
      judge: 'Ein anderer offizieller Punktrichter',
      ai: 'Unser KI-Punktrichter',
      strikes: 'Die Runde geht an den, der mehr signifikante Treffer gelandet hat',
    },
    percent: (share) => `${share}\u00a0%`,
    close:
      'Er kommt also nah daran heran, wie oft zwei menschliche Punktrichter miteinander übereinstimmen, liegt aber noch darunter. Bei 112 Kämpfen kann der wahre Wert irgendwo zwischen etwa 80\u00a0% und 86\u00a0% liegen.',
    /** `<link>` goes to the list of fights. */
    everyFight:
      'Auf <link>der Seite mit allen Kämpfen</link> sieht die Übereinstimmung höher aus. Die meisten dieser Kämpfe waren in seinem Training, er kannte die Antworten also schon. Der Test oben ist der faire.',
    /** `<link>` goes to the page of the official judges. */
    humans:
      'Auch für die Menschen gibt es Zahlen. Sieh nach, wie oft <link>jeder offizielle Punktrichter</link> mit den beiden anderen übereinstimmt und mit unserem KI-Punktrichter.',
  },
  percentage: {
    title: 'Was die Prozentzahl bedeutet',
    /** `<link>` goes to the page of that fight. */
    example:
      'Nimm <link>Runde 3 von Petr Yan vs. Merab Dvalishvili</link> bei UFC 333. Dvalishvili landete 31 signifikante Treffer, Yan 24, doch von Dvalishvilis 13 Takedown-Versuchen gelang keiner. Unser KI-Punktrichter gab die Runde Dvalishvili und war sich nur zu 57\u00a0% sicher. Alle drei Punktrichter gaben sie Yan, und diese Runde entschied den Kampf.',
    near: 'Ein Wert nahe 50\u00a0% heißt: Die Statistiken entscheiden es nicht. Dort sind sich die Punktrichter uneinig, und dort liegt er am häufigsten daneben. Geprüft haben wir das an 441 Punktentscheidungen mit einer früheren Version, die fast jede Runde gleich wertet. Waren sich alle drei Punktrichter bei einer Runde einig, lag er in 91\u00a0% der Fälle bei ihnen. Stand es zwei zu eins, war er nur in 65\u00a0% der Fälle auf der Seite der zwei.',
  },
  blind: {
    title: 'Was er nicht sehen kann',
    /** `<link>` goes to the text of the Unified Rules. */
    damage:
      '<strong>Schaden.</strong> Nach den <link>Unified Rules</link> sollen die Punktrichter zuerst auf die Wirkung von Striking und Grappling achten. Ein Jab und ein Schlag, der jemanden ins Wanken bringt, sind in der Statistik beide ein Treffer.',
    when: '<strong>Wann es passiert ist.</strong> Er bekommt die Summen der Runde, nicht die Reihenfolge. Eine späte Schlagserie zählt genauso viel wie eine frühe.',
    tenEight:
      '<strong>10-8-Runden.</strong> Sie sind selten, und er ist schlecht darin. Im selben Test mit der früheren Version passte nur etwa die Hälfte seiner 10-8-Runden zu der eines Punktrichters.',
    deserved:
      '<strong>Wer es verdient hatte.</strong> Er hat von echten Punktrichtern gelernt und übernimmt deshalb auch ihre Fehler. Wenn er einem Punktzettel widerspricht, ist das kein Beweis dafür, dass die Punktrichter falschlagen.',
  },
  scores: {
    title: 'Welche Kämpfe er wertet',
    text: 'Nur volle Fünf-Minuten-Runden mit vollständigen Statistiken, ab UFC 28 im November 2000. Das war das erste UFC-Event nach den Unified Rules. Hat der Ringrichter einen Punkt abgezogen, ziehen wir ihn auch auf seinem Zettel ab. Nichts davon ist ein offizieller Punktzettel.',
  },
  tryIt: {
    title: 'Probier es bei der nächsten engen Runde aus',
    text: 'Frag dich, bevor die Wertungen verlesen werden, was den Statistiken entgehen würde. Wer wurde angeschlagen? Wer hat die Treffer gelandet, die die Runde gedreht haben? Wenn deine Antwort nicht der Kämpfer mit den meisten Treffern ist, dann ist das eine Runde, bei der unser KI-Punktrichter danebenliegen kann.',
  },
  /** `<data>` links to the data set and `<license>` to its license: keep both names as they are. */
  credits:
    'Trainingsdaten: <data>nlbair/ufc-data</data> von N. Bair, <license>CC BY 4.0</license>, erstellt aus UFCStats und MMA Decisions.',
};
