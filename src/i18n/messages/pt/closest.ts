import { formatNumber } from '@/core/format';
import type { Messages } from '..';

/** `/closest-fights`: the fights that split the judges the most. */
export const closest: Messages['closest'] = {
  meta: {
    title: 'As lutas mais apertadas da história do UFC',
    description:
      'As decisões que mais dividiram os juízes, com quem cada um viu vencer, round a round.',
  },
  title: 'As lutas mais apertadas da história',
  intro: (alike, split, rounds) => {
    const which = split === rounds ? `todos os ${rounds} rounds` : `${split} de ${rounds} rounds`;
    return alike === 1
      ? `Só uma luta dos nossos dados dividiu os juízes em ${which}.`
      : `${alike} lutas dos nossos dados dividiram os juízes em ${which}. Esta é a que deixou o nosso juiz de IA com menos certeza.`;
  },
  empty: 'As lutas mais apertadas aparecem aqui depois da primeira importação.',
  where: (result, event, day) => `${result}. ${event}, ${day}.`,
  rounds: 'Quem venceu cada round',
  roundByRound: 'Ver round a round',
  list: {
    rest: 'O resto da lista',
    titles: 'As lutas pelo cinturão mais apertadas',
    of: (name) => `As mais apertadas: ${name}`,
    filter: 'Quais lutas',
    all: 'Todas as lutas',
    titleFights: 'Lutas pelo cinturão',
    byDivision: 'Por categoria',
    byYear: 'Por ano',
    split: (split, rounds) => `${split} de ${rounds}`,
    splitNote: 'rounds dividiram os juízes',
    sure: (percent) => `${percent}%`,
    sureNote: 'certeza do nosso juiz de IA',
    none: 'Nenhuma luta assim com todas as papeletas nos nossos dados.',
  },
  note: (total) =>
    `De ${formatNumber(total, 'pt')} decisões com as notas de cada juiz por round e as do nosso juiz de IA. A ordem é pelo número de rounds em que os juízes viram vencedores diferentes e, depois, pela dúvida do nosso juiz de IA. Apertada não quer dizer errada.`,
};
