import type { Messages } from '..';

const number = (value: number) => value.toLocaleString('fr');
const list = (items: readonly string[]) => items.join(', ');
const lower = (text: string) => text.charAt(0).toLowerCase() + text.slice(1);
/** "des poids légers"; a list that isn't a weight class reads "en catchweight". */
const ofDivision = (division: string) =>
  /^poids /i.test(division) ? `des ${lower(division)}` : `en ${lower(division)}`;
const points = (n: number) => `${n} ${n < 2 ? 'point' : 'points'}`;

/** The blocks of the fight, ranking, country and team pages: tables, lists of fights and the small lines under them. */
export const fightParts: Messages['fightParts'] = {
  /** Words more than one block uses. */
  common: {
    ourElo: 'Notre Elo',
    ourAiJudge: 'Notre juge IA',
    latestFights: 'Derniers combats',
    round: (round: number) => `Round ${round}`,
    /** The round in a narrow column: keep it to two or three characters. */
    roundShort: (round: number) => `R${round}`,
    percent: (value: number) => `${value}\u00a0%`,
    /** A fighter's place in our ranking of a division: "No. 3 at Lightweight". */
    rankAt: (rank: number, division: string) => `N°\u00a0${rank} ${ofDivision(division)}`,
    /** A part of a whole: "3 of 7" takedowns, "1:20 of 5:00" on the ground. */
    of: (part: number | string, whole: number | string) => `${part} sur ${whole}`,
    /** The link that opens the rest of a list. */
    showOther: (count: number) => `Afficher ${count} de plus`,
    /** How a fight ended, as a row or column header. */
    methods: {
      ko_tko: 'KO/TKO',
      submission: 'Soumission',
      decision: 'Décision',
      dq: 'Disqualification',
    },
    /** The stats of a fight or a round, as row headers. */
    stats: {
      head: 'Frappes à la tête',
      body: 'Frappes au corps',
      leg: 'Frappes aux jambes',
      takedowns: 'Takedowns',
    },
  },
  divisionTop: {
    /** For screen readers, on the "All" link. */
    fullRanking: (division: string) => `Classement complet ${ofDivision(division)}`,
    all: 'Tout',
    /** `<b>` wraps the Elo points between the first and the second of the division. */
    leadsBy: (gap: number) => `N°\u00a01 avec <b>${gap}</b> d'avance`,
  },
  endingBars: {
    /** Column header: how many fights. */
    fights: 'Combats',
    /** Column header: the share of fights that went to the judges. Keep it short. */
    decisions: 'Juges',
  },
  eventList: {
    byYear: 'Événements par année',
  },
  fightElo: {
    title: "L'effet sur notre Elo",
    /** `<link>` wraps the words that link to the page about the method. */
    intro:
      'Un résultat surprenant fait plus bouger le chiffre, et une victoire nette aussi. <link>Comment ça marche</link>',
    /** The Elo before and after the fight. */
    fromTo: (before: number, after: number) => `${before} à ${after}`,
    wholeNight:
      "Il y a eu plus d'un combat ce soir-là\u00a0: c'est donc la variation de toute la soirée.",
  },
  fightList: {
    /** The top line of a fight: "Lightweight title. Submission in round 2". `how` already starts with a capital. */
    heading: (division: string, isTitle: boolean, how: string) =>
      `${isTitle ? `Titre ${ofDivision(division)}` : division}. ${how}`,
    /** The night of the fight: the name of the event and its day. */
    eventOn: (event: string, day: string) => `${event}, ${day}`,
    /** `<b>` wraps our AI judge's card: "Chimaev 48–47". */
    aiCard: (card: string) => `Notre juge IA\u00a0: <b>${card}</b>`,
    /** A badge: our AI judge had the other fighter winning. Keep it short. */
    differentWinner: 'Autre vainqueur',
  },
  fightResults: {
    official: 'Résultat officiel',
    wins: (name: string) => `${name} l'emporte`,
    /** How it ended, with the judges' totals when there are any: "Unanimous decision: 30–27, 29–28, 29–28". */
    ended: (how: string, totals: string | null) => (totals ? `${how}\u00a0: ${totals}` : how),
    /** Our AI judge's card of a fight that ended before the last bell. */
    aiWhenItEnded: "Notre juge IA au moment de l'arrêt",
    /** `close` when our AI judge was under 60% sure of the round. */
    closest: (percent: number, close: boolean) =>
      `Round le plus serré\u00a0: ${close ? 'seulement ' : ''}${percent}\u00a0% de certitude`,
  },
  fightStrip: {
    /** Who our AI judge gave the round to and how sure it was; `judgesHad` is the other fighter when most judges picked them. */
    lean: (name: string, percent: number, judgesHad: string | null) =>
      `${name}, ${percent}\u00a0% de certitude${judgesHad ? `. La majorité des juges a choisi ${judgesHad}` : ''}`,
  },
  fightTotals: {
    /** For screen readers: the header of the column with the names of the stats. */
    stat: 'Stat',
    significant: 'Frappes significatives',
    knockdowns: 'Knockdowns',
    submissionAttempts: 'Tentatives de soumission',
    control: 'Temps de contrôle',
    groundTime: 'Temps au sol',
  },
  groupIndex: {
    intro: 'Avec le nombre de combattants sur ce site.',
  },
  /** The page of one country or one team. The facts at the top are a big value over a small label. */
  groupView: {
    allCountries: 'Tous les pays',
    allTeams: 'Toutes les équipes',
    /** A big value: the place in our table of countries or teams. */
    place: (place: number) => `N°\u00a0${place}`,
    /** The label under the place: "No. 3" + "country today, with 40 points". */
    countryToday: (pts: number) => `des pays aujourd'hui, avec ${points(pts)}`,
    teamToday: (pts: number) => `des équipes aujourd'hui, avec ${points(pts)}`,
    /** The label under a percentage. */
    fightsWon: 'des combats gagnés',
    /** The label under a record such as "120–80–2". */
    winsAndLosses: (draws: boolean) => `victoires et défaites${draws ? ', nuls à la fin' : ''}`,
    /** The label under the record in title fights. */
    titleFights: 'en combats pour le titre',
    /** The label under a number of fighters. */
    inTop: (top: number) => `dans notre top ${top} d'une catégorie`,
    amongBest: (men: number, women: number) =>
      `parmi les ${men} meilleurs hommes et les ${women} meilleures femmes de l'histoire`,
    /** The label under the number of fighters the site has for the country or team. */
    fighters: (count: number) => (count < 2 ? 'combattant sur ce site' : 'combattants sur ce site'),
    recordNote:
      "Le bilan ne compte que les combats où l'on sait que le combattant s'entraînait ici. Les autres chiffres prennent la dernière équipe connue de chaque combattant.",
    noRecordNote:
      "Nous ne savons pas en quelles années les combattants se sont entraînés ici\u00a0: il n'y a donc pas de bilan. Les listes prennent la dernière équipe connue de chaque combattant.",
    rankedToday: "Au classement aujourd'hui",
    /** `name` is the country or the team. */
    nobodyRanked: (name: string) => `${name}\u00a0: personne dans nos classements pour le moment.`,
    /** `through` is the day of the latest fight counted, when we know it. */
    activeByElo: (through: string | null) =>
      `Combattants UFC en activité, selon notre Elo${through ? `, combats jusqu'au ${through}` : ''}.`,
    bestEver: "Les meilleurs de l'histoire",
    everyone: 'Toute la liste',
    /** `team` adds that the best night may not have been at this gym. */
    byPeak: (team: boolean) =>
      `Selon l'Elo le plus haut atteint juste après un combat. Tout le monde compte, en activité ou non${team ? ', même si ce soir-là tombe avant ou après le passage dans cette salle' : ''}.`,
    /** The title of a list; `<count>` wraps how many fighters it has. */
    men: (count: number) => `Hommes <count>(${number(count)})</count>`,
    women: (count: number) => `Femmes <count>(${number(count)})</count>`,
    showTop: (count: number) => `Afficher le top ${count}`,
    showAll: (count: number) => `Tout afficher (${count})`,
    /** Where a fighter reached the highest Elo: the event and its day. */
    afterEvent: (event: string, day: string) => `Après ${event}, ${day}`,
  },
  latestFights: {
    /** The title of one fighter's column. */
    recentFirst: (name: string) => `${name}, du plus récent au plus ancien`,
    none: 'Aucun combat enregistré.',
    /** One fight of the column's fighter, by its result; `name` is the opponent. */
    against: {
      win: (name: string) => `Victoire contre ${name}`,
      loss: (name: string) => `Défaite contre ${name}`,
      draw: (name: string) => `Nul contre ${name}`,
      no_contest: (name: string) => `No contest contre ${name}`,
    },
    /** A badge on a title fight. */
    title: 'Titre',
  },
  /** The column headers of a ranking. */
  rankingList: {
    ourRanking: 'Notre classement',
    ufcRanking: 'Classement UFC',
    lastFight: 'Dernier combat',
    /** One header over two columns: the change of the last fight and the line of the last three years. */
    lastFightAndYears: 'Dernier combat, 3 dernières années',
    notInTop: 'Hors du top 15 UFC',
  },
  roundPanel: {
    control: 'Contrôle',
    /**
     * `<b>` wraps who got the round (`name` is null when it was even). `factors` are the stats that weighed
     * the most, as the data names them.
     */
    aiVerdict: (name: string | null, percent: number, factors: readonly string[]) =>
      `Notre juge IA ${name ? `l'a donné à <b>${name}</b>` : "ne l'a donné à <b>aucun des deux</b>"}, avec ${percent}\u00a0% de certitude.${factors.length > 0 ? ` Ce qui a le plus pesé\u00a0: ${list(factors)}.` : ''}`,
    cutShort:
      "Les juges ne notent que les rounds qui vont au bout\u00a0: celui-ci n'a donc pas de score.",
    notScored:
      "Notre juge IA n'a pas noté ce round. Il lui faut des stats complètes et des rounds de cinq minutes selon les règles actuelles.",
    /** For screen readers, before a fighter's number in a stat: "Silva: 12". Keep the space at the end. */
    of: (name: string) => `${name}\u00a0: `,
  },
  /** When each fighter tried a takedown in a round. */
  takedownTimeline: {
    title: 'Tentatives de takedown, minute par minute',
    /** The key of the chart: a takedown that worked and one that didn't. */
    landed: 'Réussi',
    stopped: 'Défendu',
    /** Under a fighter's name: how many of their attempts worked. */
    tally: (landed: number, tried: number) => `Réussis\u00a0: ${landed} sur ${tried}`,
    /** Under the name of a fighter who never tried one. */
    noAttempts: 'Aucune tentative',
    /** The key of the part of the round that was never fought. `time` is a clock: "2:30". */
    endedAt: (time: string) => `Le combat s'est terminé à ${time}`,
    /** The tooltip of one takedown attempt: the time in the round, who tried, and if it worked. */
    attemptTitle: (time: string, name: string, landed: boolean) =>
      `${time} ${name}, ${landed ? 'réussi' : 'défendu'}`,
    /** The same for screen readers. */
    attempt: (time: string, name: string, landed: boolean) =>
      `${time}\u00a0: ${name}, ${landed ? 'réussi' : 'défendu'}`,
  },
  scorecards: {
    /** A round or a card that no fighter won. */
    even: 'Égalité',
    /** Column header: the name of the judge. */
    judge: 'Juge',
    total: 'Total',
    /** Row header: how sure our AI judge was of each round. */
    howSure: 'Sa certitude',
  },
  teamFights: {
    title: 'Le bilan de ses combats',
    /** `first` and `last` are years; `team` is the name of the gym. */
    intro: (total: number, first: string, last: string, team: string) =>
      `${number(total)} ${total < 2 ? 'combat' : 'combats'} de ${first} à ${last}, uniquement ceux où l'on sait que le combattant s'entraînait chez ${team}.`,
    howTheyEnded: 'Comment ils se sont terminés',
    /** For screen readers: the header of the column with the ways a fight ends. */
    method: 'Méthode',
    won: 'Gagnés',
    lost: 'Perdus',
    runsHigh:
      "Nous ne connaissons pas l'équipe pour chaque combat, et nous la connaissons plus souvent pour les combattants célèbres, qui gagnent un peu plus. Ces chiffres sont donc un peu flatteurs. Un combattant passé par deux salles compte pour les deux.",
    biggestWins: 'Plus grosses victoires',
    byOpponentElo: "Selon l'Elo de l'adversaire ce soir-là.",
    whoWonMost: 'Qui a le plus gagné ici',
    whileHere: (team: string) =>
      `Victoires et défaites pendant le passage chez ${team}, pas sur toute la carrière.`,
    showMore: (count: number) => `Afficher ${count} de plus`,
    /** One fight, by the result of the team's fighter; `<b>` wraps the team's fighter. */
    row: {
      win: (fighter: string, opponent: string) => `<b>${fighter}</b> a battu ${opponent}`,
      loss: (fighter: string, opponent: string) => `<b>${fighter}</b> a perdu contre ${opponent}`,
      draw: (fighter: string, opponent: string) =>
        `<b>${fighter}</b> a fait match nul contre ${opponent}`,
      no_contest: (fighter: string, opponent: string) => `<b>${fighter}</b> vs ${opponent}`,
    },
    /** Under it: how the fight ended, the event and its day. */
    where: (how: string, event: string, isTitle: boolean, day: string) =>
      `${how}. ${event}${isTitle ? ' (combat pour le titre)' : ''}, ${day}`,
  },
  teamHistory: {
    title: 'Les équipes au fil des ans',
    intro:
      "Les salles dont nous connaissons les années. On peut s'entraîner dans plusieurs salles à la fois.",
    /** The tooltip of a bar: the gym and its years ("Since 2019", "2012 to 2015"). */
    stay: (gym: string, years: string) => `${gym}, ${years}`,
    alsoListed: (gyms: readonly string[]) => `Également citées, sans années\u00a0: ${list(gyms)}.`,
  },
};
