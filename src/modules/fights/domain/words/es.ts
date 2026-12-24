import type { CardAtFinish, RoundActions, WinMethod, Words } from '.';

/**
 * The words of the fights domain, in neutral Latin American Spanish. Same shape as `en.ts`: read its
 * header first. The glossary is at the top of `src/i18n/messages/es/index.ts`.
 *
 * A name alone doesn't say if a fighter is a man or a woman, so no sentence here hangs an adjective on a
 * name ("favorito", "campeón", "nuevo"): it says "nuestro Elo favorecía a X", "con el cinturón".
 */

type Decision = Extract<WinMethod, `decision_${string}`>;

const count = (n: number, one: string, many = `${one}s`) => `${n} ${n === 1 ? one : many}`;
const points = (n: number) => count(n, 'punto');
const years = (n: number) => count(n, 'año');
const capital = (text: string) => text.charAt(0).toUpperCase() + text.slice(1);

/** "y" turns into "e" before a word that starts with the sound "i" ("Yan e Islam"). */
const and = (next: string) => (/^h?i(?![aeo])/i.test(next) ? 'e' : 'y');

/** "1", "1 y 2", "1, 2 y 3". */
const list = (items: readonly string[]) => {
  const last = items.at(-1);
  return items.length <= 1 || last === undefined
    ? items.join('')
    : `${items.slice(0, -1).join(', ')} ${and(last)} ${last}`;
};

/** One decimal, as Spanish writes it: "5,2". */
const decimal = (value: number) =>
  value.toLocaleString('es', { minimumFractionDigits: 1, maximumFractionDigits: 1 });

const DECISIONS: Readonly<Record<Decision, string>> = {
  decision_unanimous: 'decisión unánime',
  decision_split: 'decisión dividida',
  decision_majority: 'decisión mayoritaria',
};
const FINISHES: Readonly<Record<Exclude<WinMethod, Decision>, string>> = {
  ko_tko: 'KO/TKO',
  submission: 'sumisión',
  dq: 'descalificación',
};

const ending = (method: WinMethod, round: number) =>
  method === 'ko_tko' || method === 'submission' || method === 'dq'
    ? `${FINISHES[method]} en el round ${round}`
    : DECISIONS[method];

const judgesDisagreed = (rounds: readonly number[]) =>
  `Los jueces no coincidieron en ${rounds.length === 1 ? 'el round' : 'los rounds'} ${list(rounds.map(String))}.`;

/** A place in the UFC's own ranking, inside a line. Rank 0 holds the belt. */
const place = (rank: number) => (rank === 0 ? 'con el cinturón' : `N.º ${rank}`);

const COUNT: Readonly<Record<number, string>> = {
  1: 'Un',
  2: 'Dos',
  3: 'Tres',
  4: 'Cuatro',
  5: 'Cinco',
  6: 'Seis',
};

const cardAtFinish = (card: CardAtFinish): string | null => {
  if (card.kind === 'none') return null;
  if (card.kind === 'even') return 'Nuestro juez de IA la tenía pareja hasta ahí.';
  return `Nuestro juez de IA tenía adelante a ${card.name} ${card.untilThen ? 'hasta ahí, ' : ''}después de ${count(card.rounds, 'round')}.`;
};

const roundActions = (did: RoundActions) =>
  [
    did.knockdowns > 0 && `logró ${count(did.knockdowns, 'knockdown')}`,
    did.takedowns &&
      `completó ${did.takedowns.landed} de ${count(did.takedowns.attempted, 'intento', 'intentos')} de derribo`,
    did.control && `tuvo el control durante ${did.control}`,
    did.submissions > 0 && `intentó ${count(did.submissions, 'sumisión', 'sumisiones')}`,
  ].filter((part) => typeof part === 'string');

export const es: Words = {
  text: {
    /** Items of one sentence in a row: "1 y 3", "Ana, Bia y Cris". */
    list,
    /** Finished sentences, one after the other. */
    sentences: (parts) => parts.join(' '),
  },

  /** How a fighter stands. Feminine: they follow the label "Guardia". */
  stance: {
    Orthodox: 'Ortodoxa',
    Southpaw: 'Zurda',
    Switch: 'Switch',
    'Open Stance': 'Abierta',
    Sideways: 'Lateral',
  },

  /** Weight classes and ranking lists, by the name the data gives them. */
  division: {
    Flyweight: 'Peso mosca',
    Bantamweight: 'Peso gallo',
    Featherweight: 'Peso pluma',
    Lightweight: 'Peso ligero',
    Welterweight: 'Peso wélter',
    Middleweight: 'Peso mediano',
    'Light Heavyweight': 'Peso semipesado',
    Heavyweight: 'Peso pesado',
    "Women's Strawweight": 'Peso paja femenino',
    "Women's Flyweight": 'Peso mosca femenino',
    "Women's Bantamweight": 'Peso gallo femenino',
    "Women's Featherweight": 'Peso pluma femenino',
    /** The two lists that compare fighters of every division. */
    "Men's pound for pound": 'Libra por libra masculino',
    "Women's pound for pound": 'Libra por libra femenino',
    /** A fight at a weight agreed for that night only. The data spells it both ways. */
    Catchweight: 'Peso pactado',
    'Catch Weight': 'Peso pactado',
    /** The early UFC: no weight limit. */
    'Open Weight': 'Peso libre',
    'Super Heavyweight': 'Peso superpesado',
  },

  story: {
    /** Inside a sentence or after a name: "decisión dividida". */
    decision: (method) => DECISIONS[method],
    /** How a fight was won, after the winner's name or inside a sentence. */
    ending,
    /** The same as the first words of a line. */
    endingAlone: (method, round) => capital(ending(method, round)),
    /** One line for a list of fights: "Strickland, decisión dividida". */
    result: (winner, method, round) => `${winner}, ${ending(method, round)}`,
    /** The whole result of a fight nobody won. */
    draw: 'Empate',
    noContest: 'Sin resultado',
    /** Our AI judge's total, the fighter it had ahead first: "Chimaev 48–47". */
    aiAhead: (name, score, otherScore) => `${name} ${score}–${otherScore}`,
    /** Our AI judge had nobody ahead. */
    aiEven: (a, b) => `Empate, ${a}–${b}`,
    /** The two of a fight, in the order it was announced. */
    versus: (a, b) => `${a} vs. ${b}`,

    /** The title of a fight's page. */
    headline: {
      noContest: (a, b) => `${a} vs. ${b} terminó sin ganador`,
      draw: (a, b) => `${a} vs. ${b} terminó en empate`,
      dq: (winner, loser) => `${winner} venció a ${loser} por descalificación`,
      koTko: (winner, loser, round) => `${winner} noqueó a ${loser} en el round ${round}`,
      submission: (winner, loser, round) => `${winner} sometió a ${loser} en el round ${round}`,
      /** A split decision where the judges disagreed on a single round. */
      oneRound: (a, b) => `${a} vs. ${b} se definió por un round`,
      split: (a, b) => `${a} vs. ${b} dividió a los jueces`,
      majority: (winner, loser) => `${winner} superó a ${loser} en dos de las tres tarjetas`,
      unanimous: (winner, loser) => `${winner} venció a ${loser} en las tres tarjetas`,
    },

    /** The line under the title of a fight's page. */
    dek: {
      noContest: (round) =>
        `La pelea se detuvo en el round ${round} y oficialmente no cuenta para ninguno de los dos.`,
      /** A fight that was stopped. `detail` comes from the data, not translated. */
      finish: (o) => {
        const when = `${o.detail ? `${o.detail}, ` : ''}${o.time} del round ${o.round}.`;
        const card = cardAtFinish(o.card);
        return card ? `${when} ${card}` : when;
      },
      noScores:
        'No hay puntuaciones por round registradas para esta pelea, así que mostramos el resultado y las estadísticas.',
      unconfirmed:
        'No pudimos confirmar las puntuaciones por round de los jueces, así que solo mostramos el resultado.',
      /** A split decision the judges disagreed on in one round only. `title`: it was a title fight. */
      oneRound: (round, title) =>
        `Los jueces coincidieron en todos los rounds menos uno. El round ${round} los dividió, ${title ? 'y decidió el título' : 'y decidió la pelea'}.`,
      agreed: 'Los tres jueces coincidieron en quién ganó cada round.',
      /** `rounds` are round numbers, at least one. */
      disagreed: judgesDisagreed,
    },

    /** Why a fight has no card from our AI judge. A short label, no full stop. */
    noAi: {
      endedEarly: 'Terminó antes de un round completo',
      notScored: 'Sin puntuación de nuestro juez de IA',
    },

    /** The heading of one round. */
    roundTitle: {
      /** The round the fight was stopped in. */
      finish: (round) => `Round ${round}: la finalización`,
      /** Every judge gave it to `name`. */
      won: (round, name) => `Round ${round}: ${name}`,
      split: (round) => `Round ${round}: jueces divididos`,
      /** Nobody scored it. */
      plain: (round) => `Round ${round}`,
      /** No official cards: only our AI judge scored it. */
      onOurCard: (round, name) => `Round ${round}: ${name} en nuestra tarjeta`,
      even: (round) => `Round ${round}: parejo`,
    },

    /** The sentences about one round, joined with `text.sentences`. */
    round: {
      noStrikes: 'Nadie conectó un golpe significativo.',
      sameStrikes: (landed) =>
        landed === 1
          ? 'Hubo 1 golpe significativo conectado por lado.'
          : `Hubo ${landed} golpes significativos conectados por lado.`,
      /** `name` landed more. */
      moreStrikes: (name, landed, otherLanded) =>
        `${name} conectó ${count(landed, 'golpe significativo', 'golpes significativos')} contra ${otherLanded}.`,
      /** At least one of the four is there. */
      actions: (name, did) => `${name} ${list(roundActions(did))}.`,
      deduction: (taken, name) => `El réferi le quitó ${points(taken)} a ${name}.`,
      /** Every official judge (`judges` of them, usually three) gave the round to `name`. */
      allJudges: (judges, name) =>
        `Los ${judges === 3 ? 'tres' : judges} jueces se lo dieron a ${name}.`,
      /** The judges didn't agree. `sides` has only who got a vote; `even` is how many scored it even. */
      votes: (sides, even) =>
        `Jueces: ${[...sides.map((s) => `${s.votes} para ${s.name}`), ...(even > 0 ? [`${even} con empate`] : [])].join(', ')}.`,
    },

    /** What moved our AI judge in a round, as the model names it. Lower case: it goes in a list. */
    factors: {
      'head strikes': 'golpes a la cabeza',
      'body strikes': 'golpes al cuerpo',
      'leg strikes': 'golpes a las piernas',
      knockdowns: 'knockdowns',
      takedowns: 'derribos',
      'control time': 'tiempo de control',
      'submissions and reversals': 'sumisiones y reversiones',
      'non-significant strikes': 'golpes no significativos',
    },

    /** What to look for in the next fight, by what moved our AI judge most in this one. */
    lessons: {
      'head strikes':
        'Los golpes limpios a la cabeza son lo más fácil de ver para un juez. Cuéntalos antes de contar el total de golpes.',
      'body strikes':
        'Los golpes al cuerpo hacen menos ruido en el público, pero también puntúan como golpeo efectivo.',
      'leg strikes':
        'Las patadas a las piernas puntúan más cuando cambian la forma en que se mueve el rival. Mira la guardia, no solo la patada.',
      knockdowns:
        'Un knockdown es la señal más clara de daño en un round. Los jueces pesan el daño antes que la actividad.',
      takedowns:
        'Un derribo puntúa por lo que viene después. Cuando entra, pregúntate qué hizo con la posición quien quedó arriba.',
      'control time':
        'Mantener a alguien en el piso importa más cuando lleva a golpes o a amenazas de sumisión. Los jueces miran eso primero.',
      'submissions and reversals':
        'Un intento de sumisión cuenta cuando pone al rival en peligro real, aunque se escape.',
      'non-significant strikes':
        'Los golpes pequeños en el clinch y en el piso suman cuando no pasa nada más grande en el round.',
    },

    /** The line above the scorecards, joined with `text.sentences`. */
    cards: {
      noAi: 'Nuestro juez de IA no puntuó esta pelea. Necesita estadísticas completas y rounds de cinco minutos con las reglas de hoy.',
      /** A decision with no official round scores. */
      unconfirmed:
        'No pudimos confirmar las puntuaciones oficiales por round, así que aquí solo está nuestra tarjeta.',
      /** A stopped fight: the official cards were never published. */
      notPublic:
        'No hay una tarjeta oficial pública de esta pelea, así que aquí solo está la nuestra.',
      disagreed: judgesDisagreed,
      agreed: 'Los jueces coincidieron en quién ganó cada round.',
      /** `included`: the cards on the page already have the point taken off. */
      deduction: (o) =>
        `El réferi le quitó ${o.points === 1 ? 'un punto' : `${o.points} puntos`} a ${o.name} en el round ${o.round}${o.included ? ', y todas las tarjetas de aquí ya lo incluyen' : ''}.`,
    },
  },

  /** Why a fight moved a fighter's Elo. `me` is the fighter of the page, `them` the opponent. */
  eloReason: {
    /** How surprising a draw was. */
    draw: {
      favorite: (me) => `Nuestro Elo esperaba que ${me} ganara, así que un empate cuesta un poco.`,
      underdog: (me) => `Nuestro Elo esperaba que ${me} perdiera, así que un empate ayuda un poco.`,
      even: 'Para nuestro Elo era una pelea pareja, así que un empate cambia poco.',
    },
    /** How surprising the win or the loss of `me` was, from a clear favorite down to a clear underdog. */
    clearFavorite: {
      won: (me) => `Nuestro Elo esperaba que ${me} ganara, así que la victoria valió menos.`,
      lost: (me) => `Nuestro Elo esperaba que ${me} ganara, así que la derrota costó más.`,
    },
    favorite: {
      won: (me) => `Nuestro Elo favorecía a ${me}, así que la victoria valió un poco menos.`,
      lost: (me) => `Nuestro Elo favorecía a ${me}, así que la derrota costó un poco más.`,
    },
    even: 'Para nuestro Elo era una pelea pareja.',
    underdog: {
      won: (me) => `Nuestro Elo no favorecía a ${me}, así que la victoria valió más.`,
      lost: (me) => `Nuestro Elo no favorecía a ${me}, así que la derrota costó un poco menos.`,
    },
    clearUnderdog: {
      won: (me) => `Nuestro Elo esperaba que ${me} perdiera, así que la victoria valió mucho más.`,
      lost: (me) => `Nuestro Elo esperaba que ${me} perdiera, así que la derrota costó menos.`,
    },

    /** How much that kind of result counts. `winner` is whoever won the fight, not always `me`. */
    counted: {
      draw: 'Un empate casi no cuenta.',
      /** A finish, and we can't tell who was ahead on the stats. */
      finish: 'Una finalización cuenta más que una decisión cerrada.',
      comeback: (winner) =>
        `Sin la secuencia final, ${winner} iba abajo en las estadísticas, así que contó como remontada, que vale menos.`,
      clearFinish: (winner) =>
        `${winner} iba arriba en las estadísticas y consiguió la finalización, el tipo de victoria que más cuenta.`,
      closeFinish: (winner) =>
        `${winner} consiguió la finalización en una pelea pareja en las estadísticas, así que contó menos que una dominante.`,
      oneSidedDecision: 'Fue una decisión amplia, que cuenta casi tanto como una finalización.',
      decision: 'Una decisión cuenta menos que una finalización dominante.',
      splitDecision: 'Los jueces se dividieron, y una decisión dividida cuenta poco.',
      closeDecision: 'Las tarjetas fueron cerradas, y una decisión cerrada cuenta menos.',
    },

    /** A clear win also put the winner ahead of the loser in our ranking. */
    passed: (o) =>
      `${o.decision ? 'Los jueces fueron unánimes, así que' : 'La victoria fue clara, así que'} ${o.me} además quedó ${o.won ? 'por delante' : 'por detrás'} de ${o.them}.`,
    newToRanking: (me) =>
      `${me} acababa de entrar a nuestro ranking, y las primeras peleas mueven más el número.`,
    /** The number moved against the result of the fight. */
    otherResults:
      'El número también reacciona a otros resultados de esa noche, y esta vez pesaron más que la pelea misma.',
  },

  /** Headlines the home page and a fighter's page write from the data. */
  headlines: {
    /** The winner went in with the lower Elo and came out with the higher one. Full names. */
    passed: (winner, loser) => `${winner} acaba de pasar a ${loser}`,
    /** The biggest climb of a night, in Elo points. */
    gained: (name, gain) => `${name} sumó ${points(gain)}`,
    /** Next to a leader's Elo of today. */
    atBest: 'En el mejor Elo de su carrera',
    belowBest: (below) => `A ${points(below)} del mejor Elo de su carrera`,
    /** Our AI judge saw another winner. */
    disagreement: (o) => {
      const judges =
        o.votes === 0
          ? 'Los jueces vieron'
          : o.votes === o.cards && o.cards === 3
            ? 'Los tres jueces vieron'
            : o.votes === 1
              ? 'Un juez vio'
              : `${(o.votes <= 3 && COUNT[o.votes]) || o.votes} jueces vieron`;
      return `${judges} ganar a ${o.winner}. Nuestro juez de IA vio ganar a ${o.ours}.`;
    },
    /** "It" is our AI judge, named in the headline right above. `rounds` are two or more round numbers. */
    differentRounds: (rounds) =>
      `Vio los rounds ${list(rounds.map(String))} distinto a la mayoría de los jueces.`,
    /** One round where our AI judge and most judges differed. */
    differentRound: (o) =>
      `El round ${o.round} marcó la diferencia. ${o.story} Nuestro juez de IA se lo dio a ${o.name}, con ${o.barely ? 'apenas ' : ''}${o.sure}% de seguridad.`,
    /** Over the chart of a fighter's Elo. `active`: still fighting in the UFC. */
    career: {
      atPeak: (active) =>
        active ? 'En el punto más alto de su carrera' : 'Se fue en el punto más alto de su carrera',
      belowPeak: (below, day) => `A ${points(below)} del pico del ${day}`,
      /** For someone who left: the best Elo and its day. */
      peak: (peak, day) => `El pico: ${peak}, el ${day}`,
    },
  },

  /** Who was our No. 1 of a division, year by year. "La" in the title notes is the division's last title fight. */
  era: {
    /** How long a spell as No. 1 lasted: "3 años seguidos, de 2018 a 2020", "1 año, 2021". */
    reign: (o) =>
      o.years === 1 ? `1 año, ${o.from}` : `${o.years} años seguidos, de ${o.from} a ${o.to}`,
    /** Next to a spell as our No. 1: had that fighter also won the last title fight? Never "the champion". */
    title: {
      none: 'Aún no hay pelea por el título en la división.',
      /** A spell of one year, and `name` was the last to win a title fight. */
      otherOnce: (name) => `${name} la había ganado.`,
      /** `differed` of the `years` of the spell, someone else had: who, each with the years. */
      others: (o) => {
        const who = o.who.map((w) => `${w.name} (${w.years.join(', ')})`).join(', ');
        const when =
          o.differed === o.years ? 'todos los años' : `en ${o.differed} de ${years(o.years)}`;
        return `Alguien más la había ganado ${when}: ${who}.`;
      },
      /** The division had no title fight in the first years of the spell. */
      sameFrom: (year) =>
        `Desde ${year}, nuestro N.º 1 también la había ganado. Antes no hubo pelea por el título.`,
      /** `years` of the spell, one or more. */
      same: (spell) =>
        spell === 1
          ? 'Nuestro N.º 1 también la había ganado.'
          : 'Nuestro N.º 1 también la había ganado, todos los años.',
    },
    /** The opening line of a division's page. */
    summary: (o) => {
      const held =
        o.eras === 0
          ? 'Nadie ha sido nuestro N.º 1 durante tres años seguidos todavía.'
          : o.eras === 1
            ? 'Un solo nombre fue nuestro N.º 1 durante tres años seguidos o más.'
            : `${COUNT[o.eras] ?? o.eras} nombres fueron nuestro N.º 1 durante tres años seguidos o más.`;
      if (!o.latest) return held;
      const ahead =
        o.latest.lead === null ? '' : `, con ${points(o.latest.lead)} sobre nuestro N.º 2`;
      return `${held} El N.º 1 más reciente es ${o.latest.name}${ahead}.`;
    },
  },

  career: {
    /** A record with fights that ended with no result: "12–3 (1 sin resultado)". */
    recordWithNoContests: (record, noContests) => `${record} (${noContests} sin resultado)`,
    /** The cuts of a fighter's list of fights. Short: they are chips. */
    views: {
      all: 'Todas',
      title: 'Por el título',
      finishes: 'Finalizaciones',
      losses: 'Derrotas',
    },
    /** Under the big Elo on a fighter's page. `day` is a day in words. */
    eloNote: {
      /** No full stop: it is a caption. */
      retired: (day) => `Elo final antes del retiro, después de la pelea del ${day}`,
      /** Not active in the UFC, and we don't know of a retirement. */
      inactive: (day) => `Nuestro Elo después de la última pelea que contó, el ${day}`,
      /** An active fighter. */
      active: (o) =>
        [
          `Nuestro Elo, con peleas hasta el ${o.through}.`,
          o.afterLast !== null && `Era de ${o.afterLast} justo después de la última pelea.`,
          o.unranked && 'Aún fuera del ranking: hacen falta tres peleas en la UFC.',
        ]
          .filter(Boolean)
          .join(' '),
    },
  },

  /** Two fighters side by side. Say who our Elo favors, never who will win. */
  matchup: {
    /** What the reader should know before trusting the chance. */
    caveats: {
      menAndWomen:
        'Hombres y mujeres nunca se enfrentan en la UFC, así que nuestro Elo no puede compararlos.',
      unrated:
        'Nuestro Elo necesita una pelea calificada de cada lado, así que no hay probabilidad que mostrar.',
      weights: 'Pelean en pesos distintos, y nuestro Elo no sabe nada de tamaño.',
      inactive: (name) =>
        `${name} no tiene actividad en la UFC, así que esto usa el Elo después de la última pelea que contó.`,
      newcomer: (name) =>
        `${name} acaba de entrar a nuestro ranking, así que el número todavía se puede mover mucho.`,
    },
    /** The title of the page. */
    headline: {
      /** No chance to show. */
      sideBySide: (a, b) => `${a} ${and(b)} ${b}, lado a lado`,
      tooClose: 'Nuestro Elo no logra inclinarse por nadie',
      clearFavorite: (name) => `Nuestro Elo favorece claramente a ${name}`,
      edge: (name) => `Leve ventaja para ${name}`,
    },
    sameElo: 'Tienen el mismo Elo, así que la probabilidad queda pareja.',
    /** What the chance means. */
    chance: (o) =>
      [
        `${o.ahead} tiene ${o.apart} ${o.apart === 1 ? 'punto' : 'puntos'} de Elo de ventaja.`,
        `De 100 peleas entre peleadores con esta diferencia, nuestro Elo espera que quien va adelante gane unas ${o.share}.`,
        ...(o.coinFlip ? ['Eso es casi como lanzar una moneda.'] : []),
      ].join(' '),
  },

  /** The UFC's own ranking, next to ours. `division` is already in the reader's language. */
  rating: {
    /** A fact in two parts: a big value and a small label under it. */
    official: {
      notRanked: 'Sin puesto',
      notRankedLabel: 'en el top 15 de la propia UFC',
      champion: 'Con el cinturón',
      /** A place from 1 to 15. */
      place: (rank) => `N.º ${rank}`,
      /** Where the value holds, and the other divisions the UFC ranks the fighter in. */
      label: (o) =>
        [
          `${o.division ? `en ${o.division.toLowerCase()}, ` : ''}en el ranking de la propia UFC`,
          ...o.others.map((other) => `${place(other.rank)} en ${other.division.toLowerCase()}`),
        ].join(', '),
    },
    /** The same place where the row already says "UFC". */
    officialPlace: (o) =>
      `${capital(place(o.rank))}${o.division ? ` en ${o.division.toLowerCase()}` : ''}`,
    /** In one line: "Con el cinturón de la UFC", "N.º 2 de la UFC", "N.º 1 de la UFC en peso semipesado". */
    officialLine: (o) =>
      `${capital(place(o.rank))} de la UFC${o.division ? ` en ${o.division.toLowerCase()}` : ''}`,
  },

  /** Where a fighter trained. The source has years, not days. */
  gym: {
    /** A gym on the night of a fight, when the fighter joined or left it in that same year. */
    moved: (name, move) => `${name} (${move === 'joined' ? 'llegó' : 'se fue'} ese año)`,
    /** How long a stay lasted. */
    years: {
      span: (from, to) => `${from} a ${to}`,
      /** Still there. */
      since: (year) => `Desde ${year}`,
      /** We know when it started, not if it goes on. */
      joined: (year) => `Llegó en ${year}`,
      until: (year) => `Hasta ${year}`,
      /** One report has the fighter there that year, nothing more. */
      seen: (year) => `Ahí en ${year}`,
    },
  },

  /** Where two fighters differ most: the two numbers, never what it means for a fight. */
  gap: {
    /** The kicker over each gap. One word. */
    topics: {
      volume: 'Volumen',
      defense: 'Defensa',
      accuracy: 'Precisión',
      takedowns: 'Derribos',
      control: 'Control',
      age: 'Edad',
      reach: 'Alcance',
    },
    /** An average with one decimal: "5,2". */
    rate: decimal,
    /** 0 to 1 as a whole percentage: "45%". */
    share: (value) => `${Math.round(100 * value)}%`,
    /** The two numbers at a glance, already written with `rate` or `share`. */
    versus: (a, b) => `${a} vs. ${b}`,
    /** The distance in age, always four or more. */
    years: (n) => `${n} años`,
    /** The distance in reach, always more than two. Reach stays in inches. */
    inches: (inches) => `${inches} pulgadas`,
    /**
     * `one` is the fighter the sentence is about, with the number `n`; `two` and `m` are the other. "Contra"
     * keeps the two numbers apart: with a decimal comma, "Y, 3,1" would be hard to read.
     */
    volume: (one, n, two, m) =>
      `${one} conecta ${n} golpes significativos por minuto, contra ${m} de ${two}.`,
    defense: (one, n, two, m) =>
      `${one} recibe ${n} golpes significativos por minuto, contra ${m} de ${two}.`,
    accuracy: (one, n, two, m) =>
      `${one} conecta el ${n} de los golpes significativos que lanza, contra el ${m} de ${two}.`,
    takedowns: (one, n, two, m) =>
      `${one} logra ${n} derribos cada 15 minutos, contra ${m} de ${two}.`,
    control: (one, n, two, m) =>
      `${one} pasa el ${n} de la pelea en control, contra el ${m} de ${two}.`,
    /** Years of birth, as "1990". */
    born: (a, yearA, b, yearB) => `${a} nació en ${yearA}; ${b}, en ${yearB}.`,
    /** `longer` has the longer reach. In inches. */
    reach: (longer, inches, shorter, otherInches) =>
      `${longer} tiene un alcance de ${inches}″, contra ${otherInches}″ de ${shorter}.`,
  },
};
