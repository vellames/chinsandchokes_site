import { render, screen, within } from '@testing-library/react';
import { expect, it } from 'vitest';
import { aFight, aFighter } from '@/modules/fights/testing/in-memory-fight-repository';
import { WinChain } from './win-chain';

it('walks from winner to loser, whatever the corner, and links each win to its fight', () => {
  const fights = [
    aFight({
      fighters: { a: aFighter('Bia Braga'), b: aFighter('Ana Alves') },
      winner: 'b',
      slug: 'one',
    }),
    aFight({
      fighters: { a: aFighter('Bia Braga'), b: aFighter('Cia Costa') },
      winner: 'a',
      slug: 'two',
    }),
  ];

  render(<WinChain fights={fights} label="Path" />);

  const steps = within(screen.getByRole('list', { name: 'Path' })).getAllByRole('listitem');
  expect(steps.map((li) => within(li).getAllByRole('link')[0]?.textContent)).toEqual([
    'Ana Alves',
    'Bia Braga',
    'Cia Costa',
  ]);
  expect(
    within(steps[0] as HTMLElement).getByRole('link', { name: /Split decision/ }),
  ).toHaveAttribute('href', '/fights/ufc-1/one');
  expect(steps[2]).not.toHaveTextContent('beat');
});
