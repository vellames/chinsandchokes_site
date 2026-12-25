import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import type { HabitLine } from '@/modules/fights';
import { aFighter } from '@/modules/fights/testing/in-memory-fight-repository';
import { HabitLines } from './habit-lines';

const at = (value: number, place: number) => ({ value, place });
const LINES: HabitLine[] = [
  { habit: 'ground', a: at(0.46, 0.86), b: at(0.45, 0.84) },
  { habit: 'landed', a: at(52.4, 0.61), b: at(80, 0.93) },
];

describe('HabitLines', () => {
  it('gives both numbers of each habit and points at the widest difference', () => {
    render(<HabitLines lines={LINES} a={aFighter('Ana Alves')} b={aFighter('Bia Braga')} />);

    const [ground, landed] = screen.getAllByRole('listitem');
    expect(ground).toHaveTextContent('Time on the ground');
    expect(ground).toHaveTextContent('Alves: 46%. Braga: 45%.');
    expect(ground).not.toHaveTextContent('The biggest difference');
    expect(landed).toHaveTextContent('Strikes landed');
    expect(landed).toHaveTextContent('Alves: 52.4. Braga: 80.0.');
    expect(landed).toHaveTextContent('The biggest difference');
  });
});
