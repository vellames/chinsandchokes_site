import type { Messages } from '..';

/**
 * `/ai-judge`: how our AI judge scores a round. Every number in these texts is typed by hand and logged in
 * referee_model/docs/pagina_juiz.md: a translation keeps the numbers as they are.
 */
export const aiJudge: Messages['aiJudge'] = {
  title: 'Så dömer vår AI-domare en rond',
  dek: 'Den läser statistiken från en rond och säger vem domarna skulle ge den till. Det har den lärt sig av 29\u00a0361 riktiga poäng.',
  metaDescription:
    'Vad vår AI-domare tittar på, hur vi tränade den, hur ofta den håller med UFC:s officiella domare och vad den inte kan se.',
  /** `day` is a date, already written out. */
  updated: (day) => `Uppdaterad ${day}`,
  intro:
    'En domare vid buren ser en rond och utser en vinnare. Vår AI-domare ser aldrig matchen. Den får rondens siffror, jämför de två fightrarna och svarar på en fråga: vem skulle domarna ge ronden till, och hur säkra kan vi vara?',
  looks: {
    title: 'Vad den tittar på',
    intro: 'För varje fighter, i varje rond, läser den:',
    items: [
      'Slag som träffat och missat, uppdelat på huvud, kropp och ben, och på distans, clinch och mark',
      'Knockdowns',
      'Lyckade nedtagningar och nedtagningsförsök',
      'Submissionsförsök och reversals',
      'Kontrolltid: hur länge en fighter höll kvar den andra på marken eller mot buren',
    ],
    striking:
      'Slagen väger tyngst. När vi gömde slag och knockdowns för den i ett test höll den med domarna betydligt mer sällan, nästan 14 procentenheter mindre. Att gömma kontrolltiden kostade mindre än 2.',
    blind:
      'Den känner inte till namnen, oddsen, publiken eller vem som vann ronden innan. Byt plats på de två fightrarna och svaret vänds exakt.',
  },
  trained: {
    title: 'Så tränade vi den',
    rounds:
      'Vi visade den 9\u00a0883 ronder från 3\u00a0129 UFC-matcher som gick till domarkorten, från februari 2013 till juni 2026. Bredvid varje rond fanns poängen som de officiella domarna gav, 29\u00a0361 sammanlagt. Den lärde sig vilka siffror som brukar vinna en rond och hur mycket var och en väger.',
    recent:
      'Nya ronder väger tyngre, eftersom dömandet förändras: en rond tappar halva sin vikt vart åttonde år. Inuti är det tre modeller som dömer ronden var för sig, och vi använder deras medelvärde.',
    disagreed:
      'När domarna var oense om en rond lärde den sig det också. Därför kan den säga att en rond var jämn i stället för att bara utse en vinnare.',
  },
  agrees: {
    title: 'Hur ofta den håller med domarna',
    intro:
      'Vi testade den på matcher den aldrig hade sett: 112 domslut i UFC från juli till december 2026. Så här ofta valde var och en samma rondvinnare som en officiell domare.',
    /** Who picked the round winner, each next to a percentage. */
    who: {
      judge: 'En annan officiell domare',
      ai: 'Vår AI-domare',
      strikes: 'Att ge ronden till den som träffade med flest signifikanta slag',
    },
    percent: (share) => `${share}\u00a0%`,
    close:
      'Den ligger alltså nära hur ofta två mänskliga domare håller med varandra, men fortfarande under. Med 112 matcher kan den verkliga siffran ligga var som helst mellan ungefär 80\u00a0% och 86\u00a0%.',
    /** `<link>` goes to the list of fights. */
    everyFight:
      'På <link>sidan med alla matcher</link> ser samstämmigheten högre ut. De flesta av de matcherna ingick i träningen, så den hade redan sett svaren. Testet ovan är det rättvisa.',
    /** `<link>` goes to the page of the official judges. */
    humans:
      'Människorna har också siffror. Se hur ofta <link>varje officiell domare</link> håller med de två andra, och med vår AI-domare.',
  },
  percentage: {
    title: 'Vad procenten betyder',
    /** `<link>` goes to the page of that fight. */
    example:
      'Ta <link>rond 3 i Petr Yan vs. Merab Dvalishvili</link> på UFC 333. Dvalishvili träffade med 31 signifikanta slag mot 24 för Yan, men lyckades med 0 av 13 nedtagningar. Vår AI-domare gav ronden till Dvalishvili och var bara 57\u00a0% säker. Alla tre domarna gav den till Yan, och den ronden avgjorde matchen.',
    near: 'En siffra nära 50\u00a0% betyder att statistiken inte avgör saken. Det är där domarna delar sig, och där den missar mest. Vi kollade det på 441 domslut med en tidigare version som dömer nästan varje rond likadant. När alla tre domarna var överens om en rond höll den med dem i 91\u00a0% av fallen. När de delade sig två mot en höll den med de två i bara 65\u00a0% av fallen.',
  },
  blind: {
    title: 'Vad den inte kan se',
    /** `<link>` goes to the text of the Unified Rules. */
    damage:
      '<strong>Skada.</strong> Enligt <link>Unified Rules</link> ska domarna först se till effekten av slagen och grapplingen. En jabb och ett slag som får någon att vingla är båda ett slag i statistiken.',
    when: '<strong>När det hände.</strong> Den får rondens totalsiffror, inte ordningen. En sen slagserie räknas likadant som en tidig.',
    tenEight:
      '<strong>10–8-ronder.</strong> De är sällsynta, och den är dålig på dem. I samma test med den tidigare versionen stämde bara ungefär hälften av dess 10–8-ronder med en domares.',
    deserved:
      '<strong>Vem som förtjänade det.</strong> Den har lärt sig av riktiga domare, så den kopierar deras misstag också. När den inte håller med ett domarkort är det inget bevis för att domarna hade fel.',
  },
  scores: {
    title: 'Vilka matcher den dömer',
    text: 'Bara hela femminutersronder med fullständig statistik, från UFC 28 i november 2000 och framåt. Det var UFC:s första gala under Unified Rules. Om ringdomaren drog av en poäng drar vi av den på dess kort också. Inget av detta är ett officiellt domarkort.',
  },
  tryIt: {
    title: 'Testa den på nästa jämna rond',
    text: 'Innan poängen läses upp, fråga dig vad statistiken skulle missa. Vem blev skakad? Vem satte slagen som vände ronden? Om ditt svar inte är fightern med flest slag är det en rond där vår AI-domare kan ha fel.',
  },
  /** `<data>` links to the data set and `<license>` to its license: keep both names as they are. */
  credits:
    'Träningsdata: <data>nlbair/ufc-data</data> av N. Bair, <license>CC BY 4.0</license>, byggt på UFCStats och MMA Decisions.',
};
