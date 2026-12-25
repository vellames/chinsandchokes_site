import { within } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { type DayRanking, getDayRanking } from '@/modules/fights';
import { aFighter } from '@/modules/fights/testing/in-memory-fight-repository';
import { MESSAGES } from '@/i18n/messages';
import { testLocale } from '@/testing/locale';
import { renderServer } from '@/testing/render-server';
import TimeMachinePage, { generateMetadata } from './page';

vi.mock(import('@/modules/fights'), async (importOriginal) => ({
  ...(await importOriginal()),
  getDayRanking: vi.fn(),
}));

const VIEW: DayRanking = {
  day: '2020-07-09',
  moved: false,
  first: '1993-11-12',
  last: '2026-12-12',
  division: 'Lightweight',
  before: '2020-06-09',
  after: null,
  ranked: 100,
  lead: 325,
  future: [aFighter('Cia Costa')],
  runs: [
    { fighter: aFighter('Bia Braga'), from: 2018, to: 2018, years: 1 },
    { fighter: aFighter('Ana Alves'), from: 2019, to: 2021, years: 3 },
  ],
  list: [
    ['Ana Alves', { kind: 'unranked', last: '2020-10-24' }] as const,
    ['Bia Braga', { kind: 'retired' }] as const,
    ['Cia Costa', { kind: 'ranked', rank: 1, moved: 2 }] as const,
    ['Dea Dias', { kind: 'ranked', rank: 28, moved: -24 }] as const,
    ['Eva Elis', { kind: 'elsewhere', rank: 2, division: 'Featherweight' }] as const,
    ['Fia Faro', { kind: 'unranked', last: null }] as const,
    ['Gia Gama', { kind: 'ranked', rank: 7, moved: 0 }] as const,
  ].map(([name, now], i) => ({
    place: i + 1,
    fighter: aFighter(name),
    elo: 2677 - i,
    now,
  })),
};
const show = async (searchParams: Record<string, string> = {}) =>
  within(
    await renderServer(
      <TimeMachinePage
        params={Promise.resolve({ locale: 'en' })}
        searchParams={Promise.resolve(searchParams)}
      />,
    ),
  );

describe('/rankings/time-machine', () => {
  beforeEach(() => {
    vi.mocked(getDayRanking).mockResolvedValue(VIEW);
  });

  it('names the day and the division, and says who was ahead and who came later', async () => {
    const page = await show({ day: '2020-07-09', division: 'lightweight' });

    expect(getDayRanking).toHaveBeenCalledWith('2020-07-09', 'lightweight', expect.any(Number));
    expect(page.getByRole('heading', { level: 1 })).toHaveTextContent(
      'The ranking on July 9, 2020',
    );
    expect(page.getByText('Time machine · Lightweight')).toBeInTheDocument();
    expect(
      page.getByText(
        /Alves was No\. 1, 325 points ahead of Braga\. Behind was Costa, a future No\. 1\./,
      ),
    ).toBeInTheDocument();
  });

  it('opens by itself, and ignores a day that does not exist', async () => {
    await show({ day: '2020-02-31' });

    expect(getDayRanking).toHaveBeenCalledWith(null, null, expect.any(Number));
  });

  it('lists everyone with the Elo of that day and the place today', async () => {
    const page = await show();

    const rows = within(page.getByRole('list', { name: 'Lightweight, that day' })).getAllByRole(
      'listitem',
    );
    expect(rows.map((row) => row.textContent)).toEqual([
      expect.stringMatching(/^1.*Ana Alves2677Not rankedLast fought Oct 2020$/),
      expect.stringMatching(/^2.*Bia Braga2676Retired$/),
      expect.stringMatching(/^3.*Cia Costa2675No\. 1Up 2$/),
      expect.stringMatching(/^4.*Dea Dias2674No\. 28Down 24$/),
      expect.stringMatching(/^5.*Eva Elis2673No\. 2Featherweight$/),
      expect.stringMatching(/^6.*Fia Faro2672Not ranked$/),
      expect.stringMatching(/^7.*Gia Gama2671No\. 7Same place$/),
    ]);
    expect(page.getByText(/100 fighters at this weight/)).toBeInTheDocument();
  });

  it('shows our No. 1 of every year, with the day marked', async () => {
    const page = await show();

    const runs = within(page.getByRole('list', { name: /Our No\. 1 on this date/ }));
    expect(runs.getAllByRole('listitem').map((li) => li.textContent)).toEqual([
      expect.stringContaining('Bia Braga, 2018'),
      expect.stringContaining('Ana Alves, 2019 to 2021'),
    ]);
  });

  it('moves a month at a time and keeps the division', async () => {
    const page = await show();

    expect(page.getByRole('link', { name: 'Month before' })).toHaveAttribute(
      'href',
      '/rankings/time-machine?day=2020-06-09&division=lightweight',
    );
    expect(page.queryByRole('link', { name: 'Month after' })).not.toBeInTheDocument();
    expect(page.getAllByRole('link', { name: "Women's Flyweight" })[0]).toHaveAttribute(
      'href',
      '/rankings/time-machine?day=2020-07-09&division=womens-flyweight',
    );
  });

  it('takes any day inside the ones we have', async () => {
    const page = await show();

    const day = page.getByLabelText('Your birthday, or any day');
    expect(day).toHaveAttribute('type', 'date');
    expect(day).toHaveAttribute('min', '1993-11-12');
    expect(day).toHaveAttribute('max', '2026-12-12');
    expect(day).toHaveValue('2020-07-09');
  });

  it('says when the day asked was moved, and when nobody was there', async () => {
    vi.mocked(getDayRanking).mockResolvedValue({
      ...VIEW,
      moved: true,
      ranked: 0,
      list: [],
      runs: [],
      lead: null,
      future: [],
    });

    const page = await show({ day: '1980-05-05' });

    expect(page.getByText(/Our fights go from Nov 12, 1993 to Dec 12, 2026/)).toBeInTheDocument();
    expect(page.getByText(/Nobody had fought at this weight/)).toBeInTheDocument();
  });

  it('says when only one was on the list', async () => {
    vi.mocked(getDayRanking).mockResolvedValue({
      ...VIEW,
      lead: null,
      future: [],
      list: VIEW.list.slice(0, 1),
    });

    expect((await show()).getByText(/Alves was the only one on the list/)).toBeInTheDocument();
  });

  it('waits for the first import', async () => {
    vi.mocked(getDayRanking).mockResolvedValue(null);

    expect((await show()).getByText(/after the first import/)).toBeInTheDocument();
  });

  it('takes its words from the language of the page, and has a canonical address', async () => {
    testLocale.set('pt');

    const page = await show();

    expect(page.getByRole('heading', { level: 1 })).toHaveTextContent(
      MESSAGES.pt.timeMachine.title('9 de julho de 2020'),
    );
    expect((await generateMetadata()).alternates?.canonical).toBe('/pt/rankings/time-machine');
  });
});
