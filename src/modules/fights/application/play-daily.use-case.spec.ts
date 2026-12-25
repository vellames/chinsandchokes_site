import { describe, expect, it } from 'vitest';
import { FixedClock } from '@/testing/fixed-clock';
import { aFighter } from '../testing/in-memory-fight-repository';
import type { FighterCard } from '../domain/daily';
import { PlayDailyUseCase } from './play-daily.use-case';

const PHOTO = {
  url: '/x.webp',
  author: 'A',
  license: 'CC',
  licenseUrl: null,
  sourceUrl: 'https://x',
};
const card = (name: string, fights = 30): FighterCard => ({
  fighter: { ...aFighter(name), country: 'USA', photo: PHOTO },
  division: 'Lightweight',
  stance: 'Orthodox',
  born: 1989,
  debut: 2011,
  best: 2400,
  wins: 20,
  fights,
});
const TODAY = '2026-12-25';
const setup = (cards: readonly FighterCard[] = [card('Ana Alves'), card('Bia Braga', 5)]) =>
  new PlayDailyUseCase(
    { listFighterCards: async () => ({ promotion: 'UFC', cards }) },
    new FixedClock(new Date('2026-12-25T15:00:00Z')),
  );

describe('PlayDailyUseCase', () => {
  it('opens the game of today in New York, without the answer', async () => {
    const game = await setup().execute({ day: null, guesses: [] });

    expect(game).toMatchObject({
      day: TODAY,
      promotion: 'UFC',
      rows: [],
      left: 6,
      state: 'playing',
      answer: null,
    });
    expect(game?.names).toEqual(['Ana Alves', 'Bia Braga']);
  });

  it('keeps the answer until the end', async () => {
    const wrong = await setup().execute({ day: TODAY, guesses: ['Bia Braga'] });
    const right = await setup().execute({ day: TODAY, guesses: ['Bia Braga', 'ana alves'] });

    expect(wrong?.answer).toBeNull();
    expect(right).toMatchObject({
      state: 'solved',
      answer: { fighter: { slug: 'ana-alves' }, wins: 20, fights: 30, best: 2400 },
    });
  });

  it('still takes a game of yesterday, but no older one and none of tomorrow', async () => {
    const run = async (day: string) => (await setup().execute({ day, guesses: [] }))?.day;

    expect(await run('2026-12-24')).toBe('2026-12-24');
    expect(await run('2026-12-23')).toBeUndefined();
    expect(await run('2026-12-26')).toBeUndefined();
  });

  it('has no game before there is anyone to guess', async () => {
    expect(await setup([]).execute({ day: null, guesses: [] })).toBeNull();
  });
});
