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

describe('/eras/[division]', () => {
  it('opens with the answer: how many eras, the latest No. 1 and each era', async () => {
    vi.mocked(getEras).mockResolvedValue([anEraDivision()]);

    const page = within(await renderServer(<EraPage {...params('lightweight')} />));

    expect(page.getByRole('heading', { level: 1 })).toHaveTextContent('Who ruled lightweight?');
    expect(
      page.getByText(
        'One fighter was our No. 1 for three years in a row or more. The latest No. 1 is Bia Braga.',
      ),
    ).toBeVisible();
    const eras = within(page.getByRole('list', { name: 'The eras' })).getAllByRole('listitem');
    expect(eras).toHaveLength(1);
    expect(eras[0]).toHaveTextContent('2018 to 2020');
    expect(eras[0]).toHaveTextContent('3 years as our No. 1');
    expect(eras[0]).toHaveTextContent('Best year-end Elo 2500 · widest lead 150 points');
    expect(within(eras[0] as HTMLElement).getByRole('link', { name: 'Ana Alves' })).toHaveAttribute(
      'href',
      '/fighters/ana-alves',
    );
  });

  it('draws the years on one line and lists every No. 1', async () => {
    vi.mocked(getEras).mockResolvedValue([anEraDivision()]);

    const page = within(await renderServer(<EraPage {...params('lightweight')} />));

    expect(
      page.getByRole('heading', { level: 2, name: 'The whole story on one line' }),
    ).toBeVisible();
    expect(page.getByRole('img', { name: /^Lightweight, 2018 to 2021/ })).toBeInTheDocument();
    expect(
      page.getByRole('heading', { level: 2, name: 'Every No. 1, newest first' }),
    ).toBeVisible();
    expect(
      within(page.getByRole('list', { name: 'Lightweight: every No. 1' })).getAllByRole('listitem'),
    ).toHaveLength(2);
  });

  it('closes with the numbers of the division and how we count', async () => {
    vi.mocked(getEras).mockResolvedValue([anEraDivision()]);

    const page = within(await renderServer(<EraPage {...params('lightweight')} />));

    expect(
      page.getByText(/^years with a title fight on record where our No. 1 had also won/)
        .parentElement,
    ).toHaveTextContent('2 of 3');
    expect(page.getByText(/^the widest lead over our No. 2/).parentElement).toHaveTextContent(
      'the widest lead over our No. 2: Ana Alves over Bia Braga, 2020.150 points',
    );
    expect(
      page.getByText(/^have ended a year as our No. 1 since 2018/).parentElement,
    ).toHaveTextContent('2 fighters');
    expect(page.getByText('Our No. 1.')).toBeVisible();
    expect(page.getByText('Last title fight.')).toBeVisible();
    expect(page.getByRole('link', { name: 'How our Elo works' })).toHaveAttribute(
      'href',
      '/rankings#how',
    );
  });

  it('has no list of eras when no reign reached three years', async () => {
    vi.mocked(getEras).mockResolvedValue([
      anEraDivision({ eras: [], years: anEraDivision().years.slice(3) }),
    ]);

    const page = within(await renderServer(<EraPage {...params('lightweight')} />));

    expect(page.queryByRole('list', { name: 'The eras' })).not.toBeInTheDocument();
    expect(
      page.getByText(/^Nobody has been our No. 1 for three years in a row yet\./),
    ).toBeVisible();
  });

  it('links the other divisions and marks the open one', async () => {
    vi.mocked(getEras).mockResolvedValue([
      anEraDivision(),
      anEraDivision({ slug: 'heavyweight', name: 'Heavyweight' }),
    ]);

    const page = within(await renderServer(<EraPage {...params('heavyweight')} />));

    const nav = within(page.getByRole('navigation', { name: 'Division' }));
    expect(nav.getByRole('link', { name: 'Heavyweight', hidden: true })).toHaveAttribute(
      'aria-current',
      'page',
    );
    expect(nav.getByRole('link', { name: 'Lightweight', hidden: true })).toHaveAttribute(
      'href',
      '/eras/lightweight',
    );
    expect(page.getByRole('link', { name: 'Eras' })).toHaveAttribute('href', '/eras');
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
