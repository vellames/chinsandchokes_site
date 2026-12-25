import type { Messages } from '..';

/** `/fighters/<slug>/similar`: who fights like a fighter. */
export const similar: Messages['similar'] = {
  meta: {
    title: (name) => `Quem luta como ${name}?`,
    description: (name, other) =>
      `${other} tem o estilo mais próximo de ${name}, entre todos os que comparamos: tempo no chão, controle, golpes e quedas lado a lado.`,
  },
  kicker: (name) => `Quem luta como ${name}?`,
  title: {
    star: (name) => `Entre as estrelas, ${name} chega mais perto`,
    anyone: (name) => `${name} chega mais perto`,
  },
  closerThan: 'Mais perto que',
  men: (other, name, share) =>
    `O estilo de ${other} está mais perto do de ${name} que ${share} dos homens que comparamos.`,
  women: (other, name, share) =>
    `O estilo de ${other} está mais perto do de ${name} que ${share} das mulheres que comparamos.`,
  notQuality: 'É sobre o jeito de lutar, não sobre a qualidade.',
  percent: (share) => `${share}%`,
  habits: {
    title: 'Sete hábitos, lado a lado',
    intro: 'Cada linha vai do menor ao maior número entre todos os que comparamos.',
    biggest: 'A maior diferença',
    both: (a, one, b, other) => `${a}: ${one}. ${b}: ${other}.`,
  },
  habit: {
    ground: 'Tempo no chão',
    control: 'Tempo de controle',
    taken: 'Golpes recebidos',
    takedowns: 'Tentativas de queda',
    submissions: 'Tentativas de finalização',
    head: 'Parte dos golpes na cabeça',
    landed: 'Golpes acertados',
  },
  list: {
    stars: 'Os próximos da fila',
    everyone: 'Os mais próximos de todos',
    label: 'Com quem comparar',
    elo: (elo) => `Elo de ${elo} ou mais`,
    all: 'Todo mundo',
    none: 'Não há mais ninguém com um Elo tão alto para comparar. Veja a lista com todo mundo.',
  },
  more: {
    distance: 'Mais tempo à distância',
    clinch: 'Mais tempo no clinch',
    ground: 'Mais tempo no chão',
    head: 'Mais dos golpes vão na cabeça',
    body: 'Mais dos golpes vão no corpo',
    leg: 'Mais dos golpes vão nas pernas',
    control: 'Mais tempo de controle',
    controlled: 'Mais tempo sob controle',
    landed: 'Acerta mais golpes',
    taken: 'Recebe mais golpes',
    takedowns: 'Tenta mais quedas',
    submissions: 'Tenta mais finalizações',
    knockdowns: 'Mais knockdowns',
  },
  less: {
    distance: 'Menos tempo à distância',
    clinch: 'Menos tempo no clinch',
    ground: 'Menos tempo no chão',
    head: 'Menos dos golpes vão na cabeça',
    body: 'Menos dos golpes vão no corpo',
    leg: 'Menos dos golpes vão nas pernas',
    control: 'Menos tempo de controle',
    controlled: 'Menos tempo sob controle',
    landed: 'Acerta menos golpes',
    taken: 'Recebe menos golpes',
    takedowns: 'Tenta menos quedas',
    submissions: 'Tenta menos finalizações',
    knockdowns: 'Menos knockdowns',
  },
  about: {
    title: (name) => `E ${name}?`,
    text: (name, share) => `Mais perto que ${share}. É aqui que ${name} mais se diferencia:`,
  },
  note: 'Dos rounds de lutas deste site com as posições cronometradas, para quem tem pelo menos seis lutas e 40 minutos. Golpes, quedas e finalizações são a cada 15 minutos.',
};
