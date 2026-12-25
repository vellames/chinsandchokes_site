import type { Messages } from '..';

/** `/fighters/<slug>/similar`: who fights like a fighter. */
export const similar: Messages['similar'] = {
  meta: {
    title: (name) => `¿Quién pelea como ${name}?`,
    description: (name, other) =>
      `${other} tiene el estilo más cercano a ${name} entre todos los que comparamos: tiempo en el suelo, control, golpes y derribos lado a lado.`,
  },
  kicker: (name) => `¿Quién pelea como ${name}?`,
  title: {
    star: (name) => `Entre las estrellas, ${name} es quien más se parece`,
    anyone: (name) => `${name} es quien más se parece`,
  },
  closerThan: 'Más cerca que el',
  men: (other, name, share) =>
    `El estilo de ${other} está más cerca del de ${name} que el ${share} de los hombres que comparamos.`,
  women: (other, name, share) =>
    `El estilo de ${other} está más cerca del de ${name} que el ${share} de las mujeres que comparamos.`,
  notQuality: 'Se trata de cómo pelean, no de lo buenos que son.',
  percent: (share) => `${share}%`,
  habits: {
    title: 'Siete hábitos, lado a lado',
    intro: 'Cada línea va del número más bajo al más alto de todos los que comparamos.',
    biggest: 'La mayor diferencia',
    both: (a, one, b, other) => `${a}: ${one}. ${b}: ${other}.`,
  },
  habit: {
    ground: 'Tiempo en el suelo',
    control: 'Tiempo de control',
    taken: 'Golpes recibidos',
    takedowns: 'Intentos de derribo',
    submissions: 'Intentos de sumisión',
    head: 'Parte de los golpes a la cabeza',
    landed: 'Golpes conectados',
  },
  list: {
    stars: 'Los siguientes más cercanos',
    everyone: 'Los más cercanos de todos',
    label: 'Con quién comparar',
    elo: (elo) => `Elo de ${elo} o más`,
    all: 'Todos',
    none: 'No hay nadie más con un Elo tan alto para comparar. Prueba la lista con todos.',
  },
  more: {
    distance: 'Más tiempo a distancia',
    clinch: 'Más tiempo en el clinch',
    ground: 'Más tiempo en el suelo',
    head: 'Más de sus golpes van a la cabeza',
    body: 'Más de sus golpes van al cuerpo',
    leg: 'Más de sus golpes van a las piernas',
    control: 'Más tiempo de control',
    controlled: 'Más tiempo bajo control',
    landed: 'Conecta más golpes',
    taken: 'Recibe más golpes',
    takedowns: 'Intenta más derribos',
    submissions: 'Intenta más sumisiones',
    knockdowns: 'Más knockdowns',
  },
  less: {
    distance: 'Menos tiempo a distancia',
    clinch: 'Menos tiempo en el clinch',
    ground: 'Menos tiempo en el suelo',
    head: 'Menos de sus golpes van a la cabeza',
    body: 'Menos de sus golpes van al cuerpo',
    leg: 'Menos de sus golpes van a las piernas',
    control: 'Menos tiempo de control',
    controlled: 'Menos tiempo bajo control',
    landed: 'Conecta menos golpes',
    taken: 'Recibe menos golpes',
    takedowns: 'Intenta menos derribos',
    submissions: 'Intenta menos sumisiones',
    knockdowns: 'Menos knockdowns',
  },
  about: {
    title: (name) => `¿Y ${name}?`,
    text: (name, share) =>
      `Más cerca que el ${share}. En esto es en lo que ${name} más se diferencia:`,
  },
  note: 'De los rounds de este sitio con las posiciones cronometradas, para quienes tienen al menos seis peleas y 40 minutos. Los golpes, derribos y sumisiones son cada 15 minutos.',
};
