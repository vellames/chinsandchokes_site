import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { PeakQuestion } from './peak-question';

const show = () =>
  render(
    <PeakQuestion
      href="/compare/ana-alves-vs-bia-braga"
      options={[
        { name: 'Ana Alves', peak: 2669, when: 'after UFC 2, Nov 6, 2021', thumb: null },
        { name: 'Bia Braga', peak: 2726, when: 'after UFC 1, Oct 24, 2020', thumb: null },
      ]}
    />,
  );

describe('PeakQuestion', () => {
  it('asks without giving the numbers away', () => {
    show();

    expect(screen.getByRole('button', { name: 'Ana Alves' })).toHaveAttribute(
      'aria-pressed',
      'false',
    );
    expect(screen.getByRole('button', { name: 'Bia Braga' })).toBeInTheDocument();
    expect(screen.queryByText(/2726/)).not.toBeInTheDocument();
    expect(screen.queryByRole('link')).not.toBeInTheDocument();
  });

  it('says the reader was right and shows both peaks', async () => {
    show();

    await userEvent.click(screen.getByRole('button', { name: 'Bia Braga' }));

    expect(screen.getByRole('status')).toHaveTextContent(
      'Right. Bia Braga peaked 57 points higher.',
    );
    expect(screen.getByRole('button', { name: /Bia Braga/ })).toHaveAttribute(
      'aria-pressed',
      'true',
    );
    expect(screen.getByText('Peak 2726, after UFC 1, Oct 24, 2020')).toBeInTheDocument();
    expect(screen.getByText('Peak 2669, after UFC 2, Nov 6, 2021')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'See them side by side' })).toHaveAttribute(
      'href',
      '/compare/ana-alves-vs-bia-braga',
    );
  });

  it('says so when the other one peaked higher', async () => {
    show();

    await userEvent.click(screen.getByRole('button', { name: 'Ana Alves' }));

    expect(screen.getByRole('status')).toHaveTextContent(
      'Not this time. Bia Braga peaked 57 points higher.',
    );
  });
});
