import { within } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { getEras } from '@/modules/fights';
import { anEraDivision } from '@/modules/fights/testing/era-fixtures';
import { MESSAGES } from '@/i18n/messages';
import { testLocale } from '@/testing/locale';
import { renderServer } from '@/testing/render-server';
import ErasPage, { generateMetadata } from './page';

vi.mock(import('@/modules/fights'), async (importOriginal) => ({
  ...(await importOriginal()),
  getEras: vi.fn(),
}));

const section = (page: ReturnType<typeof within>, name: string) => {
  const heading = page.getByRole('heading', { level: 2, name });
  return within(heading.parentElement ?? heading);
};

describe('/eras', () => {
  it('says what our No. 1 and an era are before the list', async () => {
    vi.mocked(getEras).mockResolvedValue([anEraDivision()]);

    const page = within(await renderServer(<ErasPage />));

    expect(page.getByRole('heading', { level: 1 })).toHaveTextContent('Who ruled each division?');
    expect(page.getByText(/^The highest Elo in the division at the end of the year/)).toBeVisible();
    expect(page.getByText(/^The same No. 1 for 3 years in a row or more/)).toBeVisible();
  });

  it('has a line per division with the No. 1 now, the years as squares and the longest era', async () => {
    const lightweight = anEraDivision();
    vi.mocked(getEras).mockResolvedValue([
      lightweight,
      anEraDivision({
        slug: 'heavyweight',
        name: 'Heavyweight',
        years: lightweight.years.slice(0, 3),
        reigns: lightweight.reigns.slice(0, 1),
      }),
      anEraDivision({ slug: 'womens-flyweight', name: "Women's Flyweight", eras: [] }),
    ]);

    const page = within(await renderServer(<ErasPage />));

    const men = section(page, 'Men').getAllByRole('link');
    expect(men.map((link) => link.getAttribute('href'))).toEqual([
      '/eras/lightweight',
      '/eras/heavyweight',
    ]);
    expect(men[0]).toHaveTextContent('Lightweight');
    expect(men[0]).toHaveTextContent('Bia Braga');
    expect(men[0]).toHaveTextContent('New in 2021');
    expect(men[0]).toHaveTextContent('Ana Alves3 years, 2018 to 2020');
    expect(within(men[0] as HTMLElement).getByRole('img')).toHaveAccessibleName(
      /^Lightweight, 2018 to 2021/,
    );
    expect(men[1]).toHaveTextContent('Ana Alves');
    expect(men[1]).toHaveTextContent('Last year with fights: 2020');
    const women = section(page, 'Women').getAllByRole('link');
    expect(women).toHaveLength(1);
    expect(women[0]).toHaveTextContent('No era yet');
  });

  it('says for how long the No. 1 has been on top', async () => {
    const division = anEraDivision();
    vi.mocked(getEras).mockResolvedValue([
      anEraDivision({ years: division.years.slice(0, 3), reigns: division.reigns.slice(0, 1) }),
    ]);

    const page = within(await renderServer(<ErasPage />));

    expect(page.getByRole('link', { name: /Lightweight/ })).toHaveTextContent(
      '3 years in a row, since 2018',
    );
    expect(page.queryByRole('heading', { level: 2, name: 'Women' })).not.toBeInTheDocument();
  });

  it('says the eras are on the way before the first ratings', async () => {
    vi.mocked(getEras).mockResolvedValue([]);

    const page = within(await renderServer(<ErasPage />));

    expect(page.getByText('The eras show up here after the first ratings update.')).toBeVisible();
  });

  it('takes its words from the table of the language of the page', async () => {
    testLocale.set('pt');
    vi.mocked(getEras).mockResolvedValue([]);

    const page = within(await renderServer(<ErasPage />));

    expect(page.getByRole('heading', { level: 1 })).toHaveTextContent(MESSAGES.pt.eras.title);
  });

  it('points the canonical address at /eras', async () => {
    const metadata = await generateMetadata();

    expect(metadata.alternates?.canonical).toBe('/eras');
  });
});
