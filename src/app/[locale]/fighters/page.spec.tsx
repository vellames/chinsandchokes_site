import { within } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { toPage } from '@/application/pagination';
import { type FighterSummary, findFighterByName, searchFighters } from '@/modules/fights';
import { aFighter } from '@/modules/fights/testing/in-memory-fight-repository';
import { MESSAGES } from '@/i18n/messages';
import { testLocale } from '@/testing/locale';
import { renderServer } from '@/testing/render-server';
import FightersPage, { generateMetadata } from './page';

vi.mock(import('@/modules/fights'), async (importOriginal) => ({
  ...(await importOriginal()),
  findFighterByName: vi.fn(),
  searchFighters: vi.fn(),
}));

const aListed = (name: string, overrides: Partial<FighterSummary> = {}): FighterSummary => ({
  ...aFighter(name),
  nickname: null,
  record: null,
  ...overrides,
});

const ANA = aListed('Ana Alves', {
  country: 'Brazil',
  record: { wins: 12, losses: 3, draws: 0, noContests: 0, date: '2026-05-09' },
});
const BIA = aListed('Bia Braga');

const props = (searchParams: Record<string, string> = {}) => ({
  params: Promise.resolve({ locale: 'en' }),
  searchParams: Promise.resolve(searchParams),
});
const found = (items: readonly FighterSummary[], total = items.length, page = 1) =>
  toPage({ items, total }, page, 60);

describe('/fighters', () => {
  beforeEach(() => {
    vi.mocked(searchFighters).mockResolvedValue(found([ANA, BIA]));
    vi.mocked(findFighterByName).mockResolvedValue({ fighter: null, choices: [] });
  });

  it('lists everyone with the country and the record we know', async () => {
    const page = within(await renderServer(<FightersPage {...props()} />));

    expect(searchFighters).toHaveBeenCalledWith(null, null, 1);
    expect(findFighterByName).not.toHaveBeenCalled();
    expect(page.getByRole('heading', { level: 1 })).toHaveTextContent('Fighters');
    expect(page.getByRole('heading', { level: 2 })).toHaveTextContent(/^2 fighters$/);
    const ana = page.getByRole('link', { name: /Ana Alves/ });
    expect(ana).toHaveAttribute('href', '/fighters/ana-alves');
    expect(ana).toHaveTextContent('Brazil');
    expect(ana).toHaveTextContent('12–3');
    expect(page.getByRole('link', { name: /Bia Braga/ })).toHaveTextContent(/Bia Braga$/);
    expect(page.queryByRole('navigation', { name: 'Pagination' })).not.toBeInTheDocument();
  });

  it('lists the fighters of a letter and marks it', async () => {
    vi.mocked(searchFighters).mockResolvedValue(found([BIA], 61, 2));

    const page = within(
      await renderServer(<FightersPage {...props({ letter: 'b', page: '2' })} />),
    );

    expect(searchFighters).toHaveBeenCalledWith(null, 'b', 2);
    expect(page.getByRole('heading', { level: 2 })).toHaveTextContent(
      '61 fighters starting with B',
    );
    const letters = within(page.getByRole('list', { name: 'First letter of the first name' }));
    expect(letters.getAllByRole('link')).toHaveLength(26);
    expect(letters.getByRole('link', { name: 'b' })).toHaveAttribute('aria-current', 'true');
    expect(letters.getByRole('link', { name: 'c' })).toHaveAttribute('href', '/fighters?letter=c');
    expect(letters.getByRole('link', { name: 'c' })).not.toHaveAttribute('aria-current');
    expect(page.getByRole('link', { name: /Previous/ })).toHaveAttribute(
      'href',
      '/fighters?letter=b',
    );
  });

  it('ignores a letter that is not one', async () => {
    await renderServer(<FightersPage {...props({ letter: 'BB' })} />);

    expect(searchFighters).toHaveBeenCalledWith(null, null, 1);
  });

  it('searches by name, which wins over the letter', async () => {
    vi.mocked(searchFighters).mockResolvedValue(found([ANA], 130, 1));

    const page = within(
      await renderServer(<FightersPage {...props({ name: ' ana ', letter: 'b' })} />),
    );

    expect(findFighterByName).toHaveBeenCalledWith('ana');
    expect(searchFighters).toHaveBeenCalledWith('ana', null, 1);
    expect(page.getByRole('heading', { level: 2 })).toHaveTextContent(/^130 fighters for “ana”$/);
    expect(page.getByRole('searchbox', { name: "Fighter's name" })).toHaveValue('ana');
    expect(page.getByRole('link', { name: /Next/ })).toHaveAttribute(
      'href',
      '/fighters?name=ana&page=2',
    );
  });

  it('goes straight to the fighter when the name means only one', async () => {
    vi.mocked(findFighterByName).mockResolvedValue({ fighter: ANA, choices: [ANA] });

    await expect(
      renderServer(<FightersPage {...props({ name: 'ana alves' })} />),
    ).rejects.toMatchObject({ digest: expect.stringContaining(';/fighters/ana-alves;') });
    expect(searchFighters).not.toHaveBeenCalled();
  });

  it('does not look for the one fighter again on the next pages', async () => {
    vi.mocked(searchFighters).mockResolvedValue(found([ANA], 130, 2));

    await renderServer(<FightersPage {...props({ name: 'ana', page: '2' })} />);

    expect(findFighterByName).not.toHaveBeenCalled();
  });

  it('says so when no one matches', async () => {
    vi.mocked(searchFighters).mockResolvedValue(found([]));

    const page = within(await renderServer(<FightersPage {...props({ name: 'zzz' })} />));

    expect(page.getByRole('heading', { level: 2 })).toHaveTextContent('0 fighters for “zzz”');
    expect(page.getByText(/No one matches/)).toBeInTheDocument();
  });

  it('counts one fighter in the singular', async () => {
    vi.mocked(searchFighters).mockResolvedValue(found([BIA]));

    const page = within(await renderServer(<FightersPage {...props({ letter: 'b' })} />));

    expect(page.getByRole('heading', { level: 2 })).toHaveTextContent('1 fighter starting with B');
  });

  it('is not found for a page that is not a number, without searching', async () => {
    await expect(renderServer(<FightersPage {...props({ page: '0' })} />)).rejects.toMatchObject({
      digest: expect.stringContaining('404'),
    });
    expect(searchFighters).not.toHaveBeenCalled();
  });

  it('is not found past the last page', async () => {
    vi.mocked(searchFighters).mockResolvedValue(null);

    await expect(renderServer(<FightersPage {...props({ page: '99' })} />)).rejects.toMatchObject({
      digest: expect.stringContaining('404'),
    });
  });

  it('points the canonical address at /fighters', async () => {
    expect((await generateMetadata()).alternates?.canonical).toBe('/fighters');
  });

  it("takes its words from the table of the reader's language", async () => {
    testLocale.set('pt');

    expect((await generateMetadata()).title).toBe(MESSAGES.pt.fighters.meta.title);
  });
});
