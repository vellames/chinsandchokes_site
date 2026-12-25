import type { Messages } from '..';

const capitalize = (text: string) => text.charAt(0).toUpperCase() + text.slice(1);
const lower = (text: string) => text.charAt(0).toLowerCase() + text.slice(1);
/** "des poids légers"; a list that isn't a weight class reads "en catchweight". */
const ofDivision = (division: string) =>
  /^poids /i.test(division) ? `des ${lower(division)}` : `en ${lower(division)}`;

/** The parts of a fighter's page, of a comparison, of a division's eras and of a story. */
export const profileParts: Messages['profileParts'] = {
  /** Words that more than one part shows. */
  shared: {
    /** Under the big number of a fighter; lowercase because it follows the number. */
    ourElo: 'notre Elo',
    highestElo: 'Elo le plus haut',
    ourRanking: 'Notre classement',
    /** A place in a ranking. */
    rank: (rank: number) => `N°\u00a0${rank}`,
    /** A place in our ranking of a division: "No. 3 at Lightweight". */
    rankAt: (rank: number, division: string) => `N°\u00a0${rank} ${ofDivision(division)}`,
    notRanked: 'Hors classement',
    /** The label of a record in one promotion: "In the UFC". */
    inPromotion: (promotion: string) => `Bilan ${promotion}`,
    born: 'Naissance',
    height: 'Taille',
    reach: 'Allonge',
    stance: 'Garde',
    /** A reach, in inches. */
    inches: (inches: number) => `${inches}″`,
    /** `whole` is already rounded: 45 for 45%. */
    percent: (whole: number) => `${whole}\u00a0%`,
    /** How a fight ended, as the name of a row or the start of a line. */
    methods: {
      decision: 'Décision',
      koTko: 'KO/TKO',
      submission: 'Soumission',
      disqualification: 'Disqualification',
    },
    averageFight: 'En moyenne par combat',
    /** The fighter with the highest Elo of a division. A column header and the name of a row. */
    ourNo1: 'Notre n°\u00a01',
    /** Who had won the most recent title fight. A column header and the name of a row. */
    lastTitleFight: 'Dernier combat pour le titre',
    /** Between the two names of a matchup. */
    versus: 'vs',
  },
  careerList: {
    /** Column headers. */
    opponent: 'Adversaire',
    howAndWhere: 'Comment et où',
    points: 'Points',
    eloAfter: 'Elo après',
    /** Under the opponent's name: the Elo the opponent had going in. */
    opponentElo: (elo: number) => `Elo ${elo} ce soir-là`,
    /** A badge on a title fight: keep it short. */
    title: 'Titre',
    /** A kind of decision as the domain names it ("split decision"), as the start of a line. */
    decision: (name: string) => capitalize(name),
    /**
     * "Submission, round 2, 3:41", "Round 3", "Split decision". `method` is already in the reader's language,
     * `round` is null when the fight went the distance and `time` is the clock of the last round.
     */
    ending: (method: string | null, round: number | null, time: string | null) => {
      const when =
        round === null
          ? null
          : `${method ? 'round' : 'Round'} ${round}${time === null ? '' : `, ${time}`}`;
      return [method, when].filter(Boolean).join(', ');
    },
    /** The event and the day of a fight; some old fights have no event. */
    where: (event: string | null, day: string) => (event ? `${event}, ${day}` : day),
    /** `<card>` wraps our AI judge's card: "Chimaev 48–47". */
    aiJudge: (card: string) => `Notre juge IA\u00a0: <card>${card}</card>`,
    /** A badge: our AI judge and the official judges picked different winners. */
    differentWinner: 'Autre vainqueur',
    /** `teams` are the gyms of the fighter in the year of the fight. */
    trainedAt: (name: string, teams: readonly string[]) =>
      `${name} s'entraînait chez ${teams.join(', ')}`,
    /**
     * Read right after the points won or lost. `<sr>` is only for screen readers, `<elo>` is the number shown.
     */
    eloChange: (before: number, after: number) => `<sr>, de ${before} à </sr><elo>${after}</elo>`,
    /** Points that moved with no fight, before the next row: "−12 before the next". */
    beforeNext: (change: string) => `${change} avant le suivant`,
    /** Opens the reason for the points: "Why +45". `<sr>` is only for screen readers. */
    why: (change: string, opponent: string) => `Pourquoi ${change}<sr> contre ${opponent}</sr>`,
    /** Links to the page of the fight: with the rounds, or without them. */
    roundByRound: 'Round par round',
    seeFight: 'Voir le combat',
    /** What a screen reader says for one of the two links above. */
    linkLabel: (link: string, opponent: string, day: string) =>
      `${link}\u00a0: ${opponent}, ${day}`,
  },
  compareForm: {
    first: 'Premier combattant',
    second: 'Deuxième combattant',
    submit: 'Comparer',
  },
  eraTimeline: {
    /** On a phone the two rows of squares have no names next to them. */
    rows: 'Ligne du haut\u00a0: notre n°\u00a01. Ligne du bas\u00a0: le dernier combat pour le titre.',
  },
  fighterCareer: {
    /** The result of a night, in the panel of the chart. */
    results: { win: 'Victoire', loss: 'Défaite', draw: 'Nul', noContest: 'No contest' },
    /**
     * A shaded stretch of the chart: "Lightweight title, Jun 1, 2024 to Jun 28, 2025", or "..., since May 9,
     * 2026" while nobody else has won a title fight there. Never "champion from X to Y".
     */
    titleStretch: (division: string, from: string, to: string | null) =>
      `Titre ${ofDivision(division)}, ${to ? `du ${from} au ${to}` : `depuis le ${from}`}`,
    chartIntro: 'Notre Elo juste après chaque combat. Choisissez un point pour voir la soirée.',
    mostWon: 'Plus gros gain de points',
    mostLost: 'Plus grosse perte de points',
    /** Under the most points won or lost: who it was against and when. */
    against: (opponent: string, day: string) => `vs ${opponent}, ${day}`,
    shaded:
      "Zone ombrée\u00a0: d'une victoire en combat pour le titre jusqu'à ce que quelqu'un d'autre en gagne un dans cette catégorie. Les ceintures abandonnées ou retirées ne sont pas dans nos données.",
    bestWins: 'Meilleures victoires',
    bestWinsIntro: (name: string) =>
      `Les adversaires les plus forts battus par ${name}, selon leur Elo ce soir-là.`,
    /** `how` is how the fight ended, already in the reader's language. */
    win: (how: string, day: string) => `${how}, ${day}`,
    /** Under the Elo of a beaten opponent; short. */
    eloThatNight: 'Elo ce soir-là',
  },
  fighterHeader: {
    /** `<sr>` is only for screen readers: it says how to read "27–1–1". */
    record: (draws: boolean) =>
      `Palmarès<sr>, victoires d'abord${draws ? ' et nuls à la fin' : ''}</sr>`,
    /** The label of the last results, as squares. */
    lastFights: (count: number) => `${count} derniers`,
    teams: (count: number) => (count > 1 ? 'Équipes' : 'Équipe'),
    /** The highest Elo and the day of it; no day while today's number is the highest. */
    peak: (elo: number, day: string | null) => (day ? `${elo}, ${day}` : String(elo)),
  },
  fighterNumbers: {
    /** Each of these goes under a big number. */
    landed: 'frappes significatives touchées par minute',
    ofThrown: (percent: number) => `${percent}\u00a0% de celles tentées`,
    absorbed: 'frappes significatives encaissées par minute',
    takedowns: 'takedowns par 15 minutes',
    ofTried: (percent: number) => `${percent}\u00a0% de ceux tentés`,
    /** Under a percentage: "45% of the time in control of the opponent". */
    control: "du temps à contrôler l'adversaire",
    intro: (minutes: number) =>
      `Sur ${minutes} minutes de combat sur ce site. Une frappe significative, c'est toute frappe à distance, plus les frappes appuyées au corps-à-corps et au sol.`,
    endings: 'Comment les combats se sont terminés',
    /** Column headers. */
    method: 'Méthode',
    won: 'Gagnés',
    lost: 'Perdus',
    legend: 'Vert lime\u00a0: gagnés. Contour\u00a0: perdus. Uniquement les combats sur ce site.',
    agreement: (same: number, decisions: number) =>
      `Notre juge IA a désigné le même vainqueur que les juges officiels dans <b>${same} ${decisions < 2 ? 'décision' : 'décisions'} sur ${decisions}</b>.`,
  },
  fighterMap: {
    title: 'Où se passe ce contrôle',
    more: (name) => `${name}\u00a0: des combats qui vont au sol plus que la plupart.`,
    less: (name) => `${name}\u00a0: des combats qui vont au sol moins que la plupart.`,
    same: (name) =>
      `${name}\u00a0: des combats qui vont au sol à peu près autant que ceux des autres.`,
    controls: (name, time, average) =>
      `Dans un combat de 15 minutes, ${name} contrôle pendant ${time}. La moyenne est de ${average}.`,
    places: 'Où se passent les combats',
    percent: (share) => `${share}\u00a0%`,
    place: { distance: 'Distance', clinch: 'Clinch', ground: 'Sol' },
    averagePlaces: (distance, clinch, ground) =>
      `Moyenne\u00a0: ${distance}\u00a0% à distance, ${clinch}\u00a0% au clinch, ${ground}\u00a0% au sol.`,
    byPosition: 'Temps de contrôle, par position',
    position: {
      halfGuard: 'Demi-garde',
      back: 'Dos',
      guard: 'Garde',
      side: 'Contrôle latéral',
      mount: 'Montée',
      ground: 'Ailleurs au sol',
      clinch: 'Clinch',
    },
    positionNote: 'Minutes par 15 de combat. Le trait marque la moyenne.',
    strikes: 'Où touchent les frappes significatives',
    target: { head: 'Tête', body: 'Corps', leg: 'Jambes' },
    average: (value) => `Moyenne\u00a0: ${value}`,
    alike: (name) => `Qui combat comme ${name}\u00a0?`,
    closestStar: (name) => `Parmi les stars, ${name} s'en approche le plus`,
    closest: (name) => `${name} s'en approche le plus`,
  },
  matchupHeader: {
    /** Two fighters of different divisions. */
    divisions: (a: string, b: string) => `${a} vs ${b}`,
    /** Two ranked fighters of one division. */
    ranked: (division: string, a: number, b: number) =>
      `${division} · n°\u00a0${a} vs n°\u00a0${b} de notre classement`,
    /** Under a name: "No. 3 at Lightweight", "Not ranked at Lightweight", "Not ranked". */
    place: (rank: number | null, division: string | null) =>
      [rank ? `N°\u00a0${rank}` : 'Hors classement', division && ofDivision(division)]
        .filter(Boolean)
        .join(' '),
    compareOthers: 'Comparer deux autres',
    favors: 'Vers qui penche notre Elo',
    /** Read after the chance ("62%"). `<sr>` is only for screen readers. */
    side: (name: string, elo: number) => `<sr>de chances pour </sr>${name}, Elo ${elo}`,
  },
  namedFighters: {
    title: (count: number) => (count === 1 ? 'Dans cet article' : 'Les combattants de cet article'),
    ranked: (rank: number, division: string, champion: boolean) =>
      `${champion ? 'Ceinture UFC. ' : ''}N°\u00a0${rank} ${ofDivision(division)} dans notre classement`,
    /** For a fighter we don't rank: what the link opens. */
    unranked: 'Palmarès et tous les combats',
  },
  reignList: {
    /** Column headers. */
    years: 'Années',
    bestElo: 'Meilleur Elo',
    widestLead: 'Plus grande avance',
    /** On a phone the headers go in the row; this one comes before the sentence about the title fight. */
    lastTitleFightLabel: 'Dernier combat pour le titre\u00a0:',
    /** What a screen reader calls the list. */
    label: (division: string) => `${division}\u00a0: tous les n°\u00a01`,
    yearCount: (years: number) => (years < 2 ? '1 an' : `${years} ans`),
    points: (points: number) => `${points} ${points < 2 ? 'point' : 'points'}`,
    /** A badge on three years or more as our No. 1; short. */
    era: 'Ère',
    /** The years of a spell as our No. 1, in words. */
    span: (from: number, to: number) => (from === to ? String(from) : `de ${from} à ${to}`),
    /** What a screen reader says for the row that opens. `span` comes from `span` above. */
    show: (name: string, span: string) => `Afficher chaque année\u00a0: ${name}, ${span}`,
    /** What a screen reader calls the table of the years. */
    yearByYear: (name: string, span: string) => `${name}, ${span}, année par année`,
    year: 'Année',
    elo: 'Elo',
    lead: 'Avance sur notre n°\u00a02',
    endOf: (year: number) => `Fin ${year}`,
    noTitleFight: 'Pas encore de combat pour le titre',
    /** Our No. 1 was also the last to win a title fight. */
    sameFighter: 'Même personne',
  },
  searchSkeleton: {
    /** What a screen reader says while a list loads. */
    fights: 'Chargement des combats',
    fighters: 'Chargement des combattants',
  },
  sideBySide: {
    title: 'Fiche comparative',
    intro: (a: string, b: string) =>
      `${a} à gauche, ${b} à droite. Le vert lime signale le meilleur chiffre, quand il y en a un.`,
    /** A fact we don't have. */
    unknown: 'Pas de donnée',
    /** The name of a group of rows, and of its first row. */
    ourElo: 'Notre Elo',
    ufcRanking: 'Classement UFC',
    ufcRankingHint: "Pour repère. Il n'entre jamais dans notre Elo.",
    /** The value of the "UFC ranking" row for a fighter outside the UFC's top 15. */
    notRankedByUfc: 'Hors classement',
    record: 'Palmarès',
    proRecord: 'Palmarès professionnel',
    body: 'Physique',
    bodyNote: 'Ni mieux ni moins bien ici',
    averageNote: 'Combats UFC, Contender Series et Road to UFC sur ce site',
    landed: 'Frappes significatives touchées par minute',
    moreIsBetter: "Plus, c'est mieux",
    absorbed: 'Frappes significatives encaissées par minute',
    fewerIsBetter: "Moins, c'est mieux",
    accuracy: 'Frappes significatives qui touchent',
    ofThrown: 'De celles tentées',
    takedowns: 'Takedowns par 15 minutes',
    control: 'Temps de contrôle',
    ofFight: 'Du combat',
  },
  sourcesBox: {
    title: 'Comment nous le savons',
  },
};
