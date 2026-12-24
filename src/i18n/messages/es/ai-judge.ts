import type { Messages } from '..';

/**
 * `/ai-judge`: how our AI judge scores a round. Every number in these texts is typed by hand and logged in
 * referee_model/docs/pagina_juiz.md: a translation keeps the numbers as they are.
 */
export const aiJudge: Messages['aiJudge'] = {
  title: 'Cómo puntúa un round nuestro juez de IA',
  dek: 'Lee las estadísticas de un round y dice a quién se lo darían los jueces. Lo aprendió de 29.361 puntuaciones reales.',
  metaDescription:
    'Qué mira nuestro juez de IA, cómo lo entrenamos, qué tan seguido coincide con los jueces oficiales de la UFC y qué no puede ver.',
  /** `day` is a date, already written out. */
  updated: (day) => `Actualizado el ${day}`,
  intro:
    'Un juez sentado junto a la jaula ve un round y elige a quién se lo da. Nuestro juez de IA nunca ve la pelea. Recibe los números del round, compara a los dos peleadores y responde una pregunta: ¿a quién se lo darían los jueces, y qué tan seguros podemos estar?',
  looks: {
    title: 'Qué mira',
    intro: 'De cada peleador, en cada round, lee:',
    items: [
      'Golpes conectados y fallados, separados por cabeza, cuerpo y piernas, y por distancia, clinch y piso',
      'Knockdowns',
      'Derribos logrados e intentados',
      'Intentos de sumisión y reversiones',
      'Tiempo de control: cuánto tiempo un peleador tuvo al otro en el piso o contra la reja',
    ],
    striking:
      'Lo que más pesa son los golpes. Cuando en una prueba le escondimos los golpes y los knockdowns, coincidió con los jueces mucho menos, casi 14 puntos de 100. Esconderle el tiempo de control costó menos de 2.',
    blind:
      'No conoce los nombres, las cuotas de apuestas, al público ni quién ganó el round anterior. Si cambias de lugar a los dos peleadores, la respuesta se invierte exactamente.',
  },
  trained: {
    title: 'Cómo lo entrenamos',
    rounds:
      'Le mostramos 9883 rounds de 3129 peleas de la UFC que llegaron a las tarjetas, de febrero de 2013 a junio de 2026. Junto a cada round estaban las puntuaciones de los jueces oficiales, 29.361 en total. Aprendió qué números suelen ganar un round, y cuánto cuenta cada uno.',
    recent:
      'Los rounds recientes cuentan más, porque la forma de juzgar cambia: un round pierde la mitad de su peso cada ocho años. Por dentro son tres modelos que puntúan el round por separado, y usamos su promedio.',
    disagreed:
      'Cuando los jueces no se pusieron de acuerdo en un round, también lo aprendió. Por eso puede decir que un round fue cerrado en vez de solo nombrar a un ganador.',
  },
  agrees: {
    title: 'Qué tan seguido coincide con los jueces',
    intro:
      'Lo probamos con peleas que nunca había visto: 112 decisiones de la UFC de julio a diciembre de 2026. Esto es qué tan seguido cada uno eligió al mismo ganador del round que un juez oficial.',
    /** Who picked the round winner, each next to a percentage. */
    who: {
      judge: 'Otro juez oficial',
      ai: 'Nuestro juez de IA',
      strikes: 'Darle el round a quien conectó más golpes significativos',
    },
    percent: (share) => `${share}%`,
    close:
      'O sea que está cerca de lo que coinciden dos jueces humanos entre sí, pero todavía por debajo. Con 112 peleas, el número real podría estar entre más o menos 80% y 86%.',
    /** `<link>` goes to the list of fights. */
    everyFight:
      'En <link>la página con todas las peleas</link> la coincidencia se ve más alta. La mayoría de esas peleas estaba en su entrenamiento, así que ya había visto las respuestas. La prueba justa es la de arriba.',
    /** `<link>` goes to the page of the official judges. */
    humans:
      'Los humanos también tienen sus números. Mira qué tan seguido <link>cada juez oficial</link> coincide con los otros dos, y con nuestro juez de IA.',
  },
  percentage: {
    title: 'Qué significa el porcentaje',
    /** `<link>` goes to the page of that fight. */
    example:
      'Toma <link>el round 3 de Petr Yan vs. Merab Dvalishvili</link> en UFC 333. Dvalishvili conectó 31 golpes significativos contra 24 de Yan, pero falló sus 13 intentos de derribo. Nuestro juez de IA le dio el round a Dvalishvili con solo 57% de seguridad. Los tres jueces se lo dieron a Yan, y ese round decidió la pelea.',
    near: 'Un número cerca de 50% quiere decir que las estadísticas no lo resuelven. Ahí es donde los jueces se dividen, y donde más falla. Lo revisamos en 441 decisiones con una versión anterior que puntúa casi todos los rounds igual. Cuando los tres jueces coincidieron en un round, acertó con ellos el 91% de las veces. Cuando se dividieron dos a uno, se fue con los dos solo el 65% de las veces.',
  },
  blind: {
    title: 'Qué no puede ver',
    /** `<link>` goes to the text of the Unified Rules. */
    damage:
      '<strong>El daño.</strong> Las <link>Reglas Unificadas</link> les piden a los jueces mirar primero el impacto de los golpes y del grappling. En las estadísticas, un jab y un golpe que deja a alguien tambaleando son los dos un golpe.',
    when: '<strong>Cuándo pasó.</strong> Recibe los totales del round, no el orden. Una ráfaga al final cuenta lo mismo que una al principio.',
    tenEight:
      '<strong>Los rounds 10-8.</strong> Son raros, y los hace mal. En la misma prueba con la versión anterior, solo más o menos la mitad de los 10-8 que marcó coincidió con el de algún juez.',
    deserved:
      '<strong>Quién lo merecía.</strong> Aprendió de jueces reales, así que también copia sus errores. Cuando no coincide con una tarjeta, eso no prueba que los jueces se equivocaron.',
  },
  scores: {
    title: 'Qué peleas puntúa',
    text: 'Solo rounds completos de cinco minutos con estadísticas completas, desde UFC 28, en noviembre de 2000. Ese fue el primer evento de la UFC con las Reglas Unificadas. Si el réferi quitó un punto, también lo quitamos de su tarjeta. Nada de esto es una tarjeta oficial.',
  },
  tryIt: {
    title: 'Pruébalo en el próximo round cerrado',
    text: 'Antes de que lean las tarjetas, pregúntate qué se les escaparía a las estadísticas. ¿Quién salió lastimado? ¿Quién conectó los golpes que cambiaron el round? Si tu respuesta no es quien conectó más golpes, ese es un round en el que nuestro juez de IA se puede equivocar.',
  },
  /** `<data>` links to the data set and `<license>` to its license: keep both names as they are. */
  credits:
    'Datos de entrenamiento: <data>nlbair/ufc-data</data> de N. Bair, <license>CC BY 4.0</license>, armados a partir de UFCStats y MMA Decisions.',
};
