import type { Messages } from '..';

/**
 * `/ai-judge`: how our AI judge scores a round. Every number in these texts is typed by hand and logged in
 * referee_model/docs/pagina_juiz.md: a translation keeps the numbers as they are.
 */
export const aiJudge: Messages['aiJudge'] = {
  title: 'Hoe ons AI-jurylid een ronde scoort',
  dek: 'Het leest de statistieken van een ronde en zegt aan wie de juryleden die zouden geven. Dat leerde het van 29.361 echte scores.',
  metaDescription:
    'Waar ons AI-jurylid naar kijkt, hoe we het trainden, hoe vaak het het eens is met de officiële UFC-juryleden en wat het niet kan zien.',
  /** `day` is a date, already written out. */
  updated: (day: string) => `Bijgewerkt op ${day}`,
  intro:
    'Een jurylid naast de kooi kijkt naar een ronde en kiest een winnaar. Ons AI-jurylid ziet het gevecht nooit. Het krijgt de cijfers van de ronde, vergelijkt de twee vechters en beantwoordt één vraag: aan wie zouden de juryleden deze ronde geven, en hoe zeker kunnen we daarvan zijn?',
  looks: {
    title: 'Waar het naar kijkt',
    intro: 'Voor elke vechter leest het in elke ronde:',
    items: [
      'Rake en gemiste slagen, verdeeld over hoofd, lichaam en been, en over afstand, clinch en grond',
      'Knockdowns',
      'Gelukte en geprobeerde takedowns',
      'Submissionpogingen en reversals',
      'Controletijd: hoe lang de ene vechter de andere op de grond of tegen het hek hield',
    ],
    striking:
      'Het slagwerk telt het zwaarst. Toen we in een test de slagen en knockdowns verborgen, was het het veel minder vaak eens met de juryleden: bijna 14 punten op de 100 minder. De controletijd verbergen kostte minder dan 2.',
    blind:
      'Het kent de namen niet, de quoteringen niet, het publiek niet en ook niet wie de vorige ronde won. Wissel de twee vechters om en het antwoord draait precies om.',
  },
  trained: {
    title: 'Hoe we het trainden',
    rounds:
      'We lieten het 9.883 rondes zien uit 3.129 UFC-gevechten die naar de scorekaarten gingen, van februari 2013 tot juni 2026. Bij elke ronde stonden de scores van de officiële juryleden, 29.361 in totaal. Zo leerde het welke cijfers meestal een ronde winnen, en hoe zwaar elk cijfer telt.',
    recent:
      'Recente rondes tellen zwaarder, want jureren verandert: een ronde verliest elke acht jaar de helft van haar gewicht. Vanbinnen zijn het drie modellen die de ronde elk apart scoren, en wij gebruiken hun gemiddelde.',
    disagreed:
      'Als de juryleden het over een ronde oneens waren, leerde het dat ook. Daarom kan het zeggen dat een ronde krap was, in plaats van alleen een winnaar te noemen.',
  },
  agrees: {
    title: 'Hoe vaak het het eens is met de juryleden',
    intro:
      'We testten het op gevechten die het nooit had gezien: 112 UFC-beslissingen van juli tot december 2026. Zo vaak koos elk dezelfde rondewinnaar als een officieel jurylid.',
    /** Who picked the round winner, each next to a percentage. */
    who: {
      judge: 'Een ander officieel jurylid',
      ai: 'Ons AI-jurylid',
      strikes: 'De ronde geven aan wie de meeste significante treffers plaatste',
    },
    percent: (share: number) => `${share}%`,
    close:
      'Het zit dus dicht bij hoe vaak twee menselijke juryleden het met elkaar eens zijn, maar nog net eronder. Met 112 gevechten kan het echte cijfer ergens tussen ongeveer 80% en 86% liggen.',
    /** `<link>` goes to the list of fights. */
    everyFight:
      'Op <link>de pagina met alle gevechten</link> lijkt de overeenstemming hoger. De meeste van die gevechten zaten in de training, dus het had de antwoorden al gezien. De test hierboven is de eerlijke.',
    /** `<link>` goes to the page of the official judges. */
    humans:
      'De mensen hebben ook cijfers. Bekijk hoe vaak <link>elk officieel jurylid</link> het eens is met de andere twee, en met ons AI-jurylid.',
  },
  percentage: {
    title: 'Wat het percentage betekent',
    /** `<link>` goes to the page of that fight. */
    example:
      'Neem <link>ronde 3 van Petr Yan vs. Merab Dvalishvili</link> op UFC 333. Dvalishvili plaatste 31 significante treffers tegen 24 van Yan, maar geen van zijn 13 takedownpogingen lukte. Ons AI-jurylid gaf de ronde aan Dvalishvili en was maar 57% zeker. Alle drie de juryleden gaven hem aan Yan, en die ronde besliste het gevecht.',
    near: 'Een getal rond de 50% betekent dat de statistieken het niet beslissen. Daar zijn de juryleden verdeeld, en daar zit het er ook het vaakst naast. We controleerden dat op 441 beslissingen met een eerdere versie die bijna elke ronde hetzelfde scoort. Als alle drie de juryleden het over een ronde eens waren, kwam het 91% van de keren met hen overeen. Stonden ze twee tegen één, dan koos het maar 65% van de keren de kant van de twee.',
  },
  blind: {
    title: 'Wat het niet kan zien',
    /** `<link>` goes to the text of the Unified Rules. */
    damage:
      '<strong>Schade.</strong> De <link>Unified Rules</link> zeggen dat juryleden eerst naar de impact van het slaan en het grappling moeten kijken. Een jab en een stoot die iemand doet wankelen zijn in de statistieken allebei één treffer.',
    when: '<strong>Wanneer het gebeurde.</strong> Het krijgt de totalen van de ronde, niet de volgorde. Een late uitbarsting telt even zwaar als een vroege.',
    tenEight:
      '<strong>10-8-rondes.</strong> Die zijn zeldzaam, en het is er slecht in. In dezelfde test met de eerdere versie kwam maar ongeveer de helft van de 10-8’s die het gaf overeen met die van een jurylid.',
    deserved:
      '<strong>Wie het verdiende.</strong> Het leerde van echte juryleden, dus het neemt ook hun fouten over. Als het het oneens is met een scorekaart, bewijst dat niet dat de juryleden ernaast zaten.',
  },
  scores: {
    title: 'Welke gevechten het scoort',
    text: 'Alleen volledige rondes van vijf minuten met complete statistieken, vanaf UFC 28 in november 2000. Dat was het eerste UFC-evenement onder de Unified Rules. Trok de scheidsrechter een punt af, dan halen wij dat ook van de kaart van ons AI-jurylid af. Niets hiervan is een officiële scorekaart.',
  },
  tryIt: {
    title: 'Probeer het bij de volgende krappe ronde',
    text: 'Vraag je, voordat de scores worden voorgelezen, af wat de statistieken zouden missen. Wie raakte aangeslagen? Wie plaatste de treffers die de ronde deden kantelen? Als je antwoord niet de vechter met de meeste treffers is, dan is dat een ronde waarin ons AI-jurylid ernaast kan zitten.',
  },
  /** `<data>` links to the data set and `<license>` to its license: keep both names as they are. */
  credits:
    'Trainingsdata: <data>nlbair/ufc-data</data> van N. Bair, <license>CC BY 4.0</license>, opgebouwd uit UFCStats en MMA Decisions.',
};
