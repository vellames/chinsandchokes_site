import { within } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { getPicturedFighters } from '@/modules/fights';
import { aFighter } from '@/modules/fights/testing/in-memory-fight-repository';
import { MESSAGES } from '@/i18n/messages';
import { testLocale } from '@/testing/locale';
import { renderServer } from '@/testing/render-server';
import ImageCreditsPage, { generateMetadata } from './page';

vi.mock(import('@/modules/fights'), async (importOriginal) => ({
  ...(await importOriginal()),
  getPicturedFighters: vi.fn(),
}));

const UPDATED = new Date('2026-12-02T08:00:00Z');

const PHOTO = {
  url: '/fighters/ana-alves.webp',
  author: 'Jane Doe',
  license: 'CC BY-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
  sourceUrl: 'https://commons.wikimedia.org/wiki/File:Ana_Alves.jpg',
};

describe('/image-credits', () => {
  beforeEach(() => {
    vi.mocked(getPicturedFighters).mockResolvedValue([]);
  });

  it('explains that the portraits are drawings made from photos, without promising a license for all of them', async () => {
    const page = within(await renderServer(<ImageCreditsPage />));

    expect(page.getByRole('heading', { level: 1 })).toHaveTextContent('Image credits');
    expect(page.getByText(/are drawings, not photos/)).toBeInTheDocument();
    expect(page.queryByText(/openly licensed/)).not.toBeInTheDocument();
    expect(page.getByText(/Share Alike license \(CC BY-SA\)/)).toBeInTheDocument();
    expect(page.queryByRole('listitem')).not.toBeInTheDocument();
  });

  it('credits the photo behind each drawing: fighter, author, license and source', async () => {
    vi.mocked(getPicturedFighters).mockResolvedValue([
      { ...aFighter('Ana Alves'), photo: PHOTO, updatedAt: UPDATED },
    ]);

    const page = within(await renderServer(<ImageCreditsPage />));

    const credit = within(page.getByRole('listitem'));
    expect(credit.getByRole('link', { name: 'Ana Alves' })).toHaveAttribute(
      'href',
      '/fighters/ana-alves',
    );
    expect(credit.getByRole('link', { name: 'Jane Doe' })).toHaveAttribute('href', PHOTO.sourceUrl);
    expect(credit.getByRole('link', { name: 'CC BY-SA 4.0' })).toHaveAttribute(
      'href',
      PHOTO.licenseUrl,
    );
  });

  it('names a public domain license without a link', async () => {
    vi.mocked(getPicturedFighters).mockResolvedValue([
      {
        ...aFighter('Ana Alves'),
        photo: { ...PHOTO, license: 'Public domain', licenseUrl: null },
        updatedAt: UPDATED,
      },
    ]);

    const page = within(await renderServer(<ImageCreditsPage />));

    expect(page.getByRole('listitem')).toHaveTextContent('Photo: Jane Doe, Public domain');
    expect(page.queryByRole('link', { name: 'Public domain' })).not.toBeInTheDocument();
  });

  it('leaves out a drawing whose photo has no credit', async () => {
    const photo = { ...PHOTO, author: null, license: null, licenseUrl: null, sourceUrl: null };
    vi.mocked(getPicturedFighters).mockResolvedValue([
      { ...aFighter('Ana Alves'), photo, updatedAt: UPDATED },
    ]);

    const page = within(await renderServer(<ImageCreditsPage />));

    expect(page.queryByRole('listitem')).not.toBeInTheDocument();
  });

  it('skips a fighter without a picture', async () => {
    vi.mocked(getPicturedFighters).mockResolvedValue([
      { ...aFighter('Bia Braga'), updatedAt: UPDATED },
    ]);

    const page = within(await renderServer(<ImageCreditsPage />));

    expect(page.queryByText('Bia Braga')).not.toBeInTheDocument();
  });

  it('takes its words from the table of the language of the page', async () => {
    testLocale.set('pt');

    const page = within(await renderServer(<ImageCreditsPage />));

    expect(page.getByRole('heading', { level: 1 })).toHaveTextContent(
      MESSAGES.pt.imageCredits.title,
    );
  });

  it('has its own title, description and canonical address', async () => {
    const metadata = await generateMetadata();

    expect(metadata.title).toBe('Image credits');
    expect(metadata.description).toMatch(/author and license/);
    expect(metadata.alternates?.canonical).toBe('/image-credits');
  });
});
