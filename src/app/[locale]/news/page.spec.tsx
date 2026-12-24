import { within } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { getLatestPage, getNavigation } from '@/modules/news';
import { aPage, aSummary } from '@/modules/news/testing/article-fixtures';
import { MESSAGES } from '@/i18n/messages';
import { testLocale } from '@/testing/locale';
import { renderServer } from '@/testing/render-server';
import LatestPage, { generateMetadata } from './page';

vi.mock('@/modules/news', () => ({ getLatestPage: vi.fn(), getNavigation: vi.fn() }));

const props = (searchParams: Record<string, string> = {}) => ({
  params: Promise.resolve({ locale: 'en' }),
  searchParams: Promise.resolve(searchParams),
});

describe('/news', () => {
  beforeEach(() => {
    vi.mocked(getNavigation).mockResolvedValue([{ slug: 'fight-iq', name: 'Fight IQ' }]);
    vi.mocked(getLatestPage).mockResolvedValue(
      aPage([aSummary()], { page: 2, pageCount: 3, total: 30 }),
    );
  });

  it('lists the stories of the page asked for, with the sections and the pages around it', async () => {
    const page = within(await renderServer(<LatestPage {...props({ page: '2' })} />));

    expect(getLatestPage).toHaveBeenCalledWith(2);
    expect(page.getByRole('heading', { level: 1 })).toHaveTextContent('News and breakdowns');
    expect(page.getByRole('link', { name: /Gane keeps the belt/ })).toHaveAttribute(
      'href',
      '/news/gane-keeps-belt',
    );
    expect(page.getByRole('link', { name: 'Fight IQ' })).toHaveAttribute(
      'href',
      '/category/fight-iq',
    );
    expect(page.getByRole('link', { name: /Older/ })).toHaveAttribute('href', '/news?page=3');
  });

  it('says so when there is no story yet', async () => {
    vi.mocked(getLatestPage).mockResolvedValue(aPage([]));

    const page = within(await renderServer(<LatestPage {...props()} />));

    expect(getLatestPage).toHaveBeenCalledWith(1);
    expect(page.getByText('Nothing here yet')).toBeInTheDocument();
  });

  it('is not found for a page that is not a number, without asking for it', async () => {
    await expect(renderServer(<LatestPage {...props({ page: 'abc' })} />)).rejects.toMatchObject({
      digest: expect.stringContaining('404'),
    });
    expect(getLatestPage).not.toHaveBeenCalled();
  });

  it('is not found past the last page', async () => {
    vi.mocked(getLatestPage).mockResolvedValue(null);

    await expect(renderServer(<LatestPage {...props({ page: '99' })} />)).rejects.toMatchObject({
      digest: expect.stringContaining('404'),
    });
  });

  it('takes its words from the table of the language of the page', async () => {
    testLocale.set('pt');

    const page = within(await renderServer(<LatestPage {...props()} />));

    expect(page.getByRole('heading', { level: 1 })).toHaveTextContent(MESSAGES.pt.news.title);
  });

  it('points the canonical address at /news', async () => {
    const metadata = await generateMetadata();

    expect(metadata.alternates?.canonical).toBe('/news');
  });
});
