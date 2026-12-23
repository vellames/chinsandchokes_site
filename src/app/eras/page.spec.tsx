import { within } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { getEras } from '@/modules/fights';
import { anEraDivision } from '@/modules/fights/testing/era-fixtures';
import { renderServer } from '@/testing/render-server';
import ErasPage, { metadata } from './page';

vi.mock(import('@/modules/fights'), async (importOriginal) => ({
  ...(await importOriginal()),
  getEras: vi.fn(),
}));

describe('/eras', () => {
  it('lists each division with who stayed on top the longest', async () => {
    vi.mocked(getEras).mockResolvedValue([
      anEraDivision(),
      anEraDivision({ slug: 'heavyweight', name: 'Heavyweight' }),
    ]);

    const page = within(await renderServer(<ErasPage />));

    expect(page.getByRole('heading', { level: 1 })).toHaveTextContent('Who ruled each division?');
    const links = page.getAllByRole('link', { name: /years in a row/ });
    expect(links.map((link) => link.getAttribute('href'))).toEqual([
      '/eras/lightweight',
      '/eras/heavyweight',
    ]);
    expect(links[0]).toHaveTextContent('Lightweight');
    expect(links[0]).toHaveTextContent('Ana Alves');
    expect(links[0]).toHaveTextContent('3 years in a row, 2018 to 2020');
  });

  it('says the eras are on the way before the first ratings', async () => {
    vi.mocked(getEras).mockResolvedValue([]);

    const page = within(await renderServer(<ErasPage />));

    expect(page.getByText('The eras show up here after the first ratings update.')).toBeVisible();
  });

  it('points the canonical address at /eras', () => {
    expect(metadata.alternates?.canonical).toBe('/eras');
  });
});
