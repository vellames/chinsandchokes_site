import { within } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { getEras } from '@/modules/fights';
import { anEraDivision } from '@/modules/fights/testing/era-fixtures';
import { renderServer } from '@/testing/render-server';
import EraPage, { generateMetadata, generateStaticParams } from './page';

vi.mock(import('@/modules/fights'), async (importOriginal) => ({
  ...(await importOriginal()),
  getEras: vi.fn(),
}));

const params = (division: string) => ({ params: Promise.resolve({ division }) });
const section = (page: ReturnType<typeof within>, name: string) => {
  const heading = page.getByRole('heading', { level: 2, name });
  return within(heading.parentElement ?? heading);
};

describe('/eras/[division]', () => {
  it('opens with the longest reign, how often the belt agreed and the widest lead', async () => {
    vi.mocked(getEras).mockResolvedValue([anEraDivision()]);

    const page = within(await renderServer(<EraPage {...params('lightweight')} />));

    expect(page.getByRole('heading', { level: 1 })).toHaveTextContent('Lightweight eras');
    expect(page.getByText('Longest time as our No. 1').parentElement).toHaveTextContent(
      'Ana Alves3 years in a row, 2018 to 2020',
    );
    expect(
      page.getByText('years where our No. 1 had also won the last title fight').parentElement,
    ).toHaveTextContent('2 of 3');
    expect(page.getByText(/the widest lead over our No. 2/).parentElement).toHaveTextContent(
      'the widest lead over our No. 2: Ana Alves over Bia Braga, 2020150 points',
    );
    expect(page.getByRole('table', { name: 'Lightweight, year by year' })).toBeInTheDocument();
  });

  it('lists the eras and the years the title fight and our number disagreed', async () => {
    vi.mocked(getEras).mockResolvedValue([anEraDivision()]);

    const page = within(await renderServer(<EraPage {...params('lightweight')} />));

    const era = section(page, 'The eras').getByRole('link');
    expect(era).toHaveAttribute('href', '/fighters/ana-alves');
    expect(era).toHaveTextContent('Ana Alves');
    expect(era).toHaveTextContent('2018–2020');
    expect(era).toHaveTextContent('Best year-end Elo 2500. Widest lead 150 points.');
    expect(
      section(page, 'When the title fight and our number disagreed').getByRole('listitem'),
    ).toHaveTextContent('2021Ana Alves had won the last title fight. Our No. 1 was Bia Braga.');
  });

  it('says so when no reign reached three years and the two never disagreed', async () => {
    vi.mocked(getEras).mockResolvedValue([
      anEraDivision({ eras: [], years: anEraDivision().years.slice(0, 3) }),
    ]);

    const page = within(await renderServer(<EraPage {...params('lightweight')} />));

    expect(page.getByText('Nobody stayed on top for three years in a row yet.')).toBeVisible();
    expect(page.getByText('They never did: every year, the same name.')).toBeVisible();
  });

  it('links the other divisions and marks the open one', async () => {
    vi.mocked(getEras).mockResolvedValue([
      anEraDivision(),
      anEraDivision({ slug: 'heavyweight', name: 'Heavyweight' }),
    ]);

    const page = within(await renderServer(<EraPage {...params('heavyweight')} />));

    const nav = within(page.getByRole('navigation', { name: 'Divisions' }));
    expect(nav.getByRole('link', { name: 'Heavyweight' })).toHaveAttribute('aria-current', 'page');
    expect(nav.getByRole('link', { name: 'Lightweight' })).toHaveAttribute(
      'href',
      '/eras/lightweight',
    );
  });

  it('is not found for a division with no history', async () => {
    vi.mocked(getEras).mockResolvedValue([anEraDivision()]);

    await expect(renderServer(<EraPage {...params('atomweight')} />)).rejects.toThrow();
  });

  it('describes the page and prerenders every division', async () => {
    vi.mocked(getEras).mockResolvedValue([anEraDivision()]);

    await expect(generateStaticParams()).resolves.toEqual([{ division: 'lightweight' }]);
    await expect(generateMetadata(params('lightweight'))).resolves.toMatchObject({
      title: 'UFC Lightweight eras: our Elo No. 1 year by year',
      alternates: { canonical: '/eras/lightweight' },
    });
    await expect(generateMetadata(params('atomweight'))).resolves.toEqual({});
    vi.mocked(getEras).mockResolvedValue([]);
    await expect(generateStaticParams()).resolves.toEqual([{ division: 'none' }]);
  });
});
