import { within } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { type FighterSummary, findFighterByName, getRankings, rating } from '@/modules/fights';
import { aFighter, aRanked } from '@/modules/fights/testing/in-memory-fight-repository';
import { MESSAGES } from '@/i18n/messages';
import { testLocale } from '@/testing/locale';
import { renderServer } from '@/testing/render-server';
import ComparePage, { generateMetadata } from './page';

vi.mock(import('@/modules/fights'), async (importOriginal) => ({
  ...(await importOriginal()),
  findFighterByName: vi.fn(),
  getRankings: vi.fn(),
}));

const aListed = (name: string, overrides: Partial<FighterSummary> = {}): FighterSummary => ({
  ...aFighter(name),
  nickname: null,
  record: null,
  ...overrides,
});

const ANA = aListed('Ana Alves');
const BIA = aListed('Bia Braga');
const SILVAS = [
  aListed('Jon Silva', {
    country: 'Brazil',
    record: { wins: 8, losses: 1, draws: 0, noContests: 0, date: '2026-05-09' },
  }),
  aListed('Jon Silva Junior'),
];

/** Who each typed name means; anything else matches nobody. */
const known = (answers: Record<string, Awaited<ReturnType<typeof findFighterByName>>>) =>
  vi
    .mocked(findFighterByName)
    .mockImplementation(async (name) => answers[name] ?? { fighter: null, choices: [] });
const one = (fighter: FighterSummary) => ({ fighter, choices: [fighter] });

const props = (searchParams: Record<string, string> = {}) => ({
  params: Promise.resolve({ locale: 'en' }),
  searchParams: Promise.resolve(searchParams),
});
const render = async (searchParams?: Record<string, string>) =>
  within(await renderServer(<ComparePage {...props(searchParams)} />));

describe('/compare', () => {
  beforeEach(() => {
    vi.mocked(getRankings).mockResolvedValue(null);
    known({});
  });

  it('opens with two empty boxes and our top two of each division', async () => {
    vi.mocked(getRankings).mockResolvedValue(
      rating.toRankings(
        [
          aRanked('Ana Alves'),
          aRanked('Bia Braga', { divisionRank: 2 }),
          aRanked('Lia Lima', { division: "Women's Strawweight" }),
        ],
        '2026-12-12',
      ),
    );

    const page = await render();

    expect(findFighterByName).not.toHaveBeenCalled();
    expect(page.getByRole('heading', { level: 1 })).toHaveTextContent('Compare two fighters');
    expect(page.getByRole('combobox', { name: 'First fighter' })).toHaveValue('');
    expect(page.getByRole('combobox', { name: 'Second fighter' })).toHaveValue('');
    const heading = page.getByRole('heading', { name: 'Our No. 1 against our No. 2' });
    const pairs = within(heading.parentElement ?? heading).getAllByRole('link');
    expect(pairs).toHaveLength(1);
    expect(pairs[0]).toHaveAttribute('href', '/compare/ana-alves-vs-bia-braga');
    expect(pairs[0]).toHaveTextContent('LightweightAna Alves vs. Bia Braga');
  });

  it('sends the reader to the path between two fighters', async () => {
    const page = await render();

    expect(page.getByRole('link', { name: 'A path between two fighters' })).toHaveAttribute(
      'href',
      '/compare/path',
    );
  });

  it('has no suggested pairs before the first ratings', async () => {
    const page = await render();

    expect(
      page.queryByRole('heading', { name: 'Our No. 1 against our No. 2' }),
    ).not.toBeInTheDocument();
  });

  it('goes to the comparison when both names mean one fighter each', async () => {
    known({ bia: one(BIA), ana: one(ANA) });

    await expect(
      renderServer(<ComparePage {...props({ a: 'bia', b: 'ana' })} />),
    ).rejects.toMatchObject({
      digest: expect.stringContaining(';/compare/ana-alves-vs-bia-braga;'),
    });
  });

  it('asks for someone else when both names mean the same fighter', async () => {
    known({ ana: one(ANA), 'ana alves': one(ANA) });

    const page = await render({ a: 'ana', b: 'ana alves' });

    expect(page.getByText(/That's the same fighter twice/)).toBeInTheDocument();
    expect(page.getByRole('combobox', { name: 'First fighter' })).toHaveValue('Ana Alves');
    expect(page.getByRole('combobox', { name: 'Second fighter' })).toHaveValue('Ana Alves');
  });

  it('asks which one when a name could be several fighters, keeping the other side', async () => {
    known({ silva: { fighter: null, choices: SILVAS }, ana: one(ANA) });

    const page = await render({ a: 'silva', b: 'ana' });

    expect(page.getByText('Which “silva”?')).toBeInTheDocument();
    expect(page.getByRole('link', { name: /^Jon Silva ?Brazil, 8–1$/ })).toHaveAttribute(
      'href',
      '/compare?a=jon-silva&b=ana',
    );
    expect(page.getByRole('link', { name: 'Jon Silva Junior' })).toHaveAttribute(
      'href',
      '/compare?a=jon-silva-junior&b=ana',
    );
    expect(page.getByRole('combobox', { name: 'First fighter' })).toHaveValue('silva');
    expect(page.getByRole('combobox', { name: 'Second fighter' })).toHaveValue('Ana Alves');
    expect(page.queryByText(/Not in the list/)).not.toBeInTheDocument();
  });

  it('puts the choice on the second side when that is the unclear name', async () => {
    known({ silva: { fighter: null, choices: SILVAS }, ana: one(ANA) });

    const page = await render({ a: 'ana', b: 'silva' });

    expect(page.getByRole('link', { name: 'Jon Silva Junior' })).toHaveAttribute(
      'href',
      '/compare?a=ana&b=jon-silva-junior',
    );
  });

  it('leaves the other side empty in the choices when only one name was typed', async () => {
    known({ silva: { fighter: null, choices: SILVAS } });

    const page = await render({ b: 'silva' });

    expect(page.getByRole('link', { name: 'Jon Silva Junior' })).toHaveAttribute(
      'href',
      '/compare?a=&b=jon-silva-junior',
    );
  });

  it('shows at most twelve choices and says how to find the others', async () => {
    const many = Array.from({ length: 14 }, (_, i) => aListed(`Jon Silva ${'I'.repeat(i + 1)}`));
    known({ silva: { fighter: null, choices: many } });

    const page = await render({ a: 'silva' });

    expect(page.getAllByRole('link', { name: /^Jon Silva I+$/ })).toHaveLength(12);
    expect(page.getByText('Not in the list? Type the full name.')).toBeInTheDocument();
  });

  it('says so when a name matches nobody', async () => {
    const page = await render({ a: 'zzz' });

    expect(
      page.getByText('No fighter matches “zzz”. Check the spelling, or try only the last name.'),
    ).toBeInTheDocument();
  });

  it('keeps the address in the box for a fighter picked among namesakes', async () => {
    known({ 'jon-silva': one(SILVAS[0] ?? ANA), 'Jon Silva': { fighter: null, choices: SILVAS } });

    const page = await render({ a: 'jon-silva' });

    expect(page.getByRole('combobox', { name: 'First fighter' })).toHaveValue('jon-silva');
  });

  it('shows the name in the box for an address that means only one fighter', async () => {
    known({ 'ana-alves': one(ANA), 'Ana Alves': one(ANA) });

    const page = await render({ a: 'ana-alves' });

    expect(page.getByRole('combobox', { name: 'First fighter' })).toHaveValue('Ana Alves');
  });

  it('offers the ranked fighters while typing', async () => {
    vi.mocked(getRankings).mockResolvedValue(
      rating.toRankings(
        [aRanked('Bia Braga'), aRanked('Ana Alves', { divisionRank: 2 })],
        '2026-12-12',
      ),
    );

    const container = await renderServer(<ComparePage {...props()} />);

    expect(
      [...container.querySelectorAll('datalist option')].map((o) => o.getAttribute('value')),
    ).toEqual(['Ana Alves', 'Bia Braga']);
  });

  it('points the canonical address at /compare', async () => {
    expect((await generateMetadata()).alternates?.canonical).toBe('/compare');
  });

  it("takes its words from the table of the reader's language", async () => {
    testLocale.set('pt');

    expect((await generateMetadata()).title).toBe(MESSAGES.pt.compare.meta.title);
  });
});
