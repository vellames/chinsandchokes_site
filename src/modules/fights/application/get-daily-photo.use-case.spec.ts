import { expect, it } from 'vitest';
import { FixedClock } from '@/testing/fixed-clock';
import { aFighter } from '../testing/in-memory-fight-repository';
import { GetDailyPhotoUseCase } from './get-daily-photo.use-case';

const photo = {
  url: '/x.webp',
  author: 'A',
  license: 'CC',
  licenseUrl: null,
  sourceUrl: 'https://x',
};
const card = {
  fighter: { ...aFighter('Ana Alves'), country: 'USA', photo },
  division: 'Lightweight',
  stance: 'Orthodox',
  born: 1989,
  debut: 2011,
  best: 2400,
  wins: 20,
  fights: 30,
};

it('gives the drawing of today and yesterday, and of no other day', async () => {
  const sut = new GetDailyPhotoUseCase(
    { listFighterCards: async () => ({ promotion: 'UFC', cards: [card] }) },
    new FixedClock(new Date('2026-12-25T15:00:00Z')),
  );

  expect(await sut.execute({ day: '2026-12-25' })).toEqual(photo);
  expect(await sut.execute({ day: '2026-12-24' })).toEqual(photo);
  expect(await sut.execute({ day: '2026-12-26' })).toBeNull();
});
