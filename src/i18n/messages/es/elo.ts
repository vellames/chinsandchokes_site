import type { Messages } from '..';

/**
 * `/elo`: how our Elo works, with real fights. Every number in these texts is typed by hand and logged in
 * referee_model/docs/pagina_elo.md: a translation keeps the numbers as they are.
 *
 * An example has the fight as its `title`, how it ended as its `result` and what it shows as its `text`.
 */
export const elo: Messages['elo'] = {
  title: 'Cómo funciona nuestro Elo',
  dek: 'Un número por peleador, hecho solo con resultados: quién le ganó a quién, y cómo. Esto es lo que lo mueve, con peleas reales.',
  metaDescription:
    'Cómo calificamos a cada peleador de la UFC: cuánto vale una victoria, por qué una sorpresa cuenta más, qué hace el tiempo sin pelear y qué se le escapa al número, con peleas reales de la UFC como ejemplo.',
  /** `day` is a date, already written out. */
  updated: (day) => `Actualizado el ${day}`,
  short: {
    title: 'La versión corta',
    what: 'El Elo es un sistema de puntuación que viene del ajedrez. Cada peleador tiene un número. Si gana, sube; si pierde, baja. Si le gana a alguien fuerte, sube mucho. Si le gana a alguien a quien debía ganarle, casi no se mueve.',
    start:
      'Una carrera que empieza en la UFC empieza en 1500. Una que empieza en cualquier otro lado empieza en unos 1200 y tiene que ganarse la subida. Nadie vota, y ningún peleador recibe puntos extra por un cinturón, un nombre o un nocaut espectacular. El número solo sabe quién peleó con quién, quién ganó y cómo.',
    points: [
      'Una sorpresa mueve el número más que una victoria que todos esperaban.',
      'Una finalización de quien iba ganando cuenta más que una decisión cerrada.',
      'Si ganas con claridad, quedas por delante del peleador al que venciste.',
      'Las peleas viejas se vuelven a leer cada vez que entra una nueva.',
      'El tiempo sin pelear hace que el número se mueva más fácil, hasta cierto punto.',
    ],
    rest: 'El resto de esta página los explica uno por uno.',
  },
  gap: {
    title: 'Qué significa una diferencia de puntos',
    intro:
      'El número solo dice poco. Lo que importa es la diferencia entre dos peleadores: mientras más grande, más seguido debería ganar el de arriba.',
    /** The label of the table, for screen readers. */
    table: 'Probabilidad de ganar según la diferencia de Elo',
    /** Column headers. */
    columns: { gap: 'Diferencia', chance: 'Probabilidad del de arriba' },
    points: (gap) => `${gap} puntos`,
    percent: (value) => `${value}%`,
    coinFlip:
      'O sea que 50 puntos de diferencia es casi como lanzar una moneda. No saques grandes conclusiones de quién es N.º 3 y quién N.º 4 cuando sus números casi se tocan.',
    chess:
      'En el ajedrez, 400 puntos significan que el favorito gana diez partidas por cada derrota. En las MMA, favoritos así de grandes ganan mucho menos seguido: un golpe termina una pelea. Lo medimos con peleas de la UFC de 2012 a 2020, y aquí hacen falta 725 puntos para llegar a diez victorias por derrota. Eso se mantuvo en las peleas posteriores.',
    /** `<link>` goes to the page that checks our Elo against the results. */
    favors:
      'Dice a quién favorece nuestro Elo, no quién va a ganar, y no es un consejo de apuestas. <link>Qué tan seguido acierta nuestro Elo</link> se revisa a la vista de todos, año por año.',
  },
  surprise: {
    title: 'Una sorpresa mueve más el número',
    text: 'Antes de cada pelea, los dos números ya dicen quién debería ganar. El resultado se compara con eso. Un favorito que gana hizo lo esperado y suma poco. Cuando gana quien no era favorito, les lleva la contraria a los números, y se mueven mucho.',
    serra: {
      title: 'Matt Serra vs. Georges St-Pierre',
      result: 'Serra por nocaut, round 1',
      text: 'Nuestro Elo le daba a Serra un 16% de probabilidad. Noqueó al campeón en el primer round, y una sola noche valió 315 puntos.',
    },
    jones: {
      title: 'Jon Jones vs. Dominick Reyes',
      result: 'Jones por decisión unánime',
      text: 'Jones tenía casi 500 puntos de ventaja y ganó una decisión cerrada. Fue una defensa del título, y valió 12 puntos.',
    },
  },
  how: {
    title: 'Importa cómo ganas',
    intro:
      'No todas las victorias dicen lo mismo de un peleador. Por eso cada resultado tiene un peso. Esto es cuánto cuenta cada tipo, de 0 a 100.',
    /** The kinds of result, each next to how much it counts. */
    weights: {
      clearFinish: 'Finalización de quien iba ganando con claridad',
      typicalFinish: 'Una finalización típica',
      evenFinish: 'Finalización en una pelea pareja',
      comebackFinish: 'Finalización con remontada, cuando quien ganó iba claramente abajo',
      wideDecision: 'Decisión, todos los rounds en todas las tarjetas (30-27)',
      closeDecision: 'Decisión, un round de diferencia en todas las tarjetas (29-28)',
      splitDecision: 'Decisión dividida',
      draw: 'Empate',
    },
    decisions:
      '<strong>Decisiones.</strong> Leemos las tres tarjetas. Mientras más amplia la vieron los jueces, más cuenta la victoria. En una decisión dividida los mismos jueces no se pusieron de acuerdo, así que casi no mueve el número. Una pelea sin resultado no cuenta nada.',
    /** `<link>` goes to the page that explains our AI judge. */
    finishes:
      '<strong>Finalizaciones.</strong> Un nocaut o una sumisión cuenta según quién iba ganando hasta ese momento. Para saberlo, un modelo entrenado con tarjetas reales lee las estadísticas de cada round, la misma idea de <link>nuestro juez de IA</link>. El golpe final queda fuera: lo que preguntamos es quién iba adelante antes de que llegara.',
    comeback:
      '¿Por qué una remontada cuenta menos? Un peleador que iba perdiendo todos los rounds y encontró un golpe mostró menos que uno que dominó y luego finalizó. Además predice mejor: cuando lo probamos en peleas posteriores, contar así las finalizaciones hizo más precisas las probabilidades que da nuestro Elo.',
    same: 'Los mismos dos peleadores, con ocho meses de diferencia, muestran el contraste.',
    first: {
      title: 'Islam Makhachev vs. Alexander Volkanovski',
      result: 'Makhachev por decisión unánime',
      text: 'Una decisión cerrada: dos jueces la vieron 48-47. Contó 27 de 100.',
    },
    second: {
      title: 'Islam Makhachev vs. Alexander Volkanovski 2',
      result: 'Makhachev por nocaut, round 1',
      text: 'Un nocaut en el primer round contó 89 de 100. Los dos números estaban casi iguales antes de las dos peleas, y esta victoria valió casi el doble que la primera.',
    },
    silva: {
      title: 'Anderson Silva vs. Chael Sonnen',
      result: 'Silva por sumisión, round 5',
      text: 'Sonnen iba ganando todos los rounds y cayó en una sumisión en el quinto. Contó 2 de 100. Silva retuvo el cinturón y sumó 1 punto.',
    },
  },
  clear: {
    title: 'Una victoria clara te mantiene adelante',
    rule: 'Un ranking que pone a un peleador debajo de alguien a quien acaba de vencer con claridad se ve mal. Por eso una victoria clara trae una regla: el número de quien ganó tiene que quedar por encima del de quien perdió.',
    means: 'Clara quiere decir una decisión unánime, o una finalización cuando no ibas abajo.',
    ends: 'La regla termina cuando pasa una de estas cosas:',
    endings: [
      'quien ganó pierde una pelea',
      'los dos vuelven a pelear',
      'uno de los dos cambia de división',
      'pasan dos años',
    ],
    others:
      'Una decisión dividida, una decisión mayoritaria y una finalización con remontada no la activan. Igual cuentan, con su peso normal.',
    yan: {
      title: 'Petr Yan vs. Merab Dvalishvili 3',
      result: 'Yan por decisión unánime',
      text: 'Las tarjetas fueron cerradas, así que la victoria contó solo 16 de 100. Pero los tres jueces vieron ganar a Yan, y eso la hace clara. Yan entró 53 puntos detrás de Dvalishvili y salió 8 adelante.',
    },
  },
  old: {
    title: 'Las peleas viejas siguen enseñando',
    again:
      'El Elo clásico se actualiza después de una pelea y nunca mira atrás. El nuestro sí. Cada vez que entran resultados nuevos, volvemos a calificar todas las peleas, todas juntas.',
    between:
      'Por eso un número puede moverse entre peleas. Si el peleador al que venciste arma una racha, tu victoria era mejor de lo que parecía, y tu número sube mientras estás en tu casa.',
    khabib: {
      title: 'Khabib Nurmagomedov, dos años sin pelear',
      result: 'Abril de 2014 a abril de 2016',
      text: 'Khabib venció a Rafael dos Anjos en abril de 2014 y no peleó en dos años. En ese tiempo dos Anjos ganó cinco seguidas y se quedó con el título de peso ligero. Cada una de esas victorias hizo ver mejor la de Khabib.',
    },
    thatNight:
      'En la página de una pelea, el Elo de antes y de después es el número como estaba esa noche, usando solo las peleas hasta entonces. Nunca toma nada prestado del futuro.',
  },
  away: {
    title: 'Tiempo sin pelear',
    text: 'La gente cambia. Un peleador que vuelve después de mucha inactividad puede estar mejor, peor o solo más viejo. Por eso, mientras más tiempo pasa entre dos peleas, menos sujeta el número viejo al nuevo, y más lo puede mover la pelea de regreso.',
    ceiling:
      'Eso se detiene a los tres años. A un peleador que estuvo fuera nueve lo tratamos igual que a uno que estuvo fuera tres.',
  },
  outside: {
    title: 'Las peleas fuera de la UFC también cuentan',
    text: 'Pocas carreras empiezan en la UFC. Por eso también contamos las peleas profesionales en otras promotoras, desde las grandes ligas hasta los eventos locales pequeños. La misma victoria cuenta allí el 41% de lo que cuenta en la UFC. Probamos pesos desde cero hasta el mismo de la UFC, y ese fue el que mejor predijo las peleas de la UFC.',
    arrive:
      'Quien debuta trae esa carrera consigo. Si venciste a buenos rivales en otro lado, llegas a la UFC con un número alto. Donde más se notó fue en las peleas con un debutante: desde 2021, el favorito de nuestro Elo ganó el 63% de ellas, contra el 56% sin esas carreras.',
    gaethje: {
      title: 'Justin Gaethje vs. Michael Johnson',
      result: 'Gaethje por nocaut, round 2',
      text: 'Fue el debut de Justin Gaethje en la UFC, después de 17 victorias en 17 peleas en otros lados. Eso ya valía un número cercano a 2000 antes del primer golpe.',
    },
  },
  ranked: {
    title: 'Quién entra al ranking',
    intro: 'Todos los peleadores tienen un número. Para estar en un ranking hace falta:',
    needs: [
      'tres peleas en la UFC',
      'una pelea en los últimos 18 meses',
      'no haberse retirado ni haber salido de la UFC',
    ],
    division:
      'Cada peleador se ubica en la división de su última pelea. El libra por libra es simplemente los números más altos entre todas las divisiones, con hombres y mujeres en listas separadas.',
    active:
      'Un peleador en actividad muestra el número de hoy. Cualquier otro muestra el número después de su última pelea en la UFC.',
    only: 'En los rankings solo aparecen peleadores de la UFC, pero sus peleas en otras promotoras cuentan en el número. Este es nuestro propio ranking, no el de la UFC. Mostramos el ranking de la UFC junto al nuestro solo para que puedas comparar. Nunca alimenta nuestros números.',
  },
  blind: {
    title: 'Qué no puede ver',
    items: [
      '<strong>Los detalles de las peleas fuera de la UFC.</strong> Sabemos quién ganó y cómo, pero no quién iba adelante ni qué decían las tarjetas. Y si un rival nunca llegó a la UFC, puede faltarnos parte de su carrera.',
      '<strong>Todo lo que no sea un resultado.</strong> Lesiones, edad, un mal corte de peso, una pelea aceptada con una semana de aviso: el número no se entera.',
      '<strong>Estilos.</strong> Tiene un solo número por peleador. No puede decir que un luchador es un mal cruce para cierto striker.',
      '<strong>Una división nueva.</strong> El número se va con el peleador. No sabe qué van a hacer 15 libras más.',
      '<strong>Peleadores con pocas peleas.</strong> Después de dos o tres peleas, un número es un cálculo aproximado. Se vuelve más firme con cada pelea.',
    ],
  },
  chess: {
    title: 'Por qué no es exactamente el Elo del ajedrez',
    /** `<link>` goes to the paper of the method. */
    method:
      'Lo llamamos Elo porque la idea y la escala son las mismas. La matemática de fondo es un método más nuevo llamado <link>Whole-History Rating</link>, creado por Rémi Coulom para el juego de Go. Es la parte que vuelve a leer todas las peleas. Los pesos por tipo de victoria, la regla de la victoria clara y el tope de tres años son nuestros.',
    tested:
      'Elegimos cada uno probando con peleas que el método no había visto: se ajusta con 2012 a 2020, y luego se revisa de 2021 en adelante. Una regla solo se queda si no empeora las predicciones.',
  },
  /** What changed in the method. `day` is the date of the change, already written out. */
  changed: {
    title: 'Qué cambió',
    outside: (day) =>
      `<strong>${day}.</strong> La carrera fuera de la UFC empezó a contar, con el 41% del peso. Antes, todos los debutantes empezaban en 1500.`,
    ceiling: (day) =>
      `<strong>${day}.</strong> El tiempo sin pelear ahora afloja un número durante tres años como máximo. Antes no había tope.`,
    finishes: (day) =>
      `<strong>${day}.</strong> Una finalización empezó a contar según quién iba ganando, y una victoria clara empezó a mantener adelante a quien ganó.`,
  },
  /** `<link>` goes to the page each line talks about. */
  see: {
    title: 'Míralo en acción',
    rankings: '<link>Los rankings</link>, libra por libra y por división',
    records: '<link>Los mejores números y las mayores sorpresas</link>',
    compare: '<link>Compara dos peleadores</link> y mira a quién favorece nuestro Elo',
    fights:
      'La página de cada pelea también dice qué le hizo el resultado a cada número, y por qué.',
  },
};
