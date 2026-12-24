import { within } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { MESSAGES } from '@/i18n/messages';
import { testLocale } from '@/testing/locale';
import { renderServer } from '@/testing/render-server';
import JudgePage, { generateMetadata } from './page';

const SITE = 'https://www.chinsandchokes.com';

describe('/ai-judge', () => {
  beforeEach(() => {
    vi.stubEnv('NEXT_PUBLIC_SITE_URL', SITE);
  });

  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it('explains how the AI judge scores a round, and when the page was updated', async () => {
    const page = within(await renderServer(<JudgePage />));

    expect(page.getByRole('heading', { level: 1 })).toHaveTextContent(
      'How our AI judge scores a round',
    );
    expect(page.getByText(/It learned that from 29,361 real scores\./)).toBeInTheDocument();
    expect(page.getByText('Updated Dec 22, 2026')).toBeInTheDocument();
    expect(
      page.getAllByRole('heading', { level: 2 }).map((heading) => heading.textContent),
    ).toEqual([
      'What it looks at',
      'How we trained it',
      'How often it agrees with the judges',
      'What the percentage means',
      "What it can't see",
      'Which fights it scores',
      'Try it on the next close round',
    ]);
  });

  it('compares its agreement with another judge and with counting strikes', async () => {
    const page = within(await renderServer(<JudgePage />));

    const shares = page
      .getAllByRole('term')
      .map((term) => [term.textContent, term.nextElementSibling?.textContent]);
    expect(shares).toEqual([
      ['Another official judge', '86.4%'],
      ['Our AI judge', '83.1%'],
      ['Giving the round to whoever landed more significant strikes', '72.2%'],
    ]);
  });

  it('makes only its own number stand out', async () => {
    const page = within(await renderServer(<JudgePage />));

    expect(page.getByText('Our AI judge', { selector: 'dt' })).toHaveClass('font-semibold');
    expect(page.getByText('Another official judge')).not.toHaveClass('font-semibold');
  });

  it('links to the fights, the example round, the rules and the training data', async () => {
    const page = within(await renderServer(<JudgePage />));

    expect(page.getByRole('link', { name: 'the page with every fight' })).toHaveAttribute(
      'href',
      '/fights',
    );
    expect(page.getByRole('link', { name: 'each official judge' })).toHaveAttribute(
      'href',
      '/judges',
    );
    expect(
      page.getByRole('link', { name: 'round 3 of Petr Yan vs. Merab Dvalishvili' }),
    ).toHaveAttribute(
      'href',
      '/fights/ufc-333-volkanovski-vs-evloev/petr-yan-vs-merab-dvalishvili',
    );
    expect(page.getByRole('link', { name: 'Unified Rules' })).toHaveAttribute(
      'href',
      'https://www.abcboxing.com/wp-content/uploads/2020/02/unified-rules-mma-2019.pdf',
    );
    expect(page.getByRole('link', { name: 'nlbair/ufc-data' })).toHaveAttribute(
      'href',
      'https://github.com/nlbair/ufc-data',
    );
    expect(page.getByRole('link', { name: 'CC BY 4.0' })).toHaveAttribute(
      'href',
      'https://creativecommons.org/licenses/by/4.0/',
    );
  });

  it('describes itself to search engines as an article of the site', async () => {
    const container = await renderServer(<JudgePage />);

    const data: unknown = JSON.parse(
      container.querySelector('script[type="application/ld+json"]')?.textContent ?? '',
    );
    expect(data).toMatchObject({
      '@type': 'Article',
      headline: 'How our AI judge scores a round',
      dateModified: '2026-12-22',
      url: `${SITE}/ai-judge`,
      author: { '@type': 'Organization', name: 'Chins & Chokes' },
    });
  });

  it('can be shared with its own address', async () => {
    const page = within(await renderServer(<JudgePage />));

    expect(page.getByRole('link', { name: /WhatsApp/ })).toHaveAttribute(
      'href',
      expect.stringContaining(encodeURIComponent(`${SITE}/ai-judge`)),
    );
  });

  it('takes its words from the table of the language of the page', async () => {
    testLocale.set('pt');

    const page = within(await renderServer(<JudgePage />));

    expect(page.getByRole('heading', { level: 1 })).toHaveTextContent(MESSAGES.pt.aiJudge.title);
  });

  it('has its own title, description and canonical address', async () => {
    const metadata = await generateMetadata();

    expect(metadata.title).toBe('How our AI judge scores a round');
    expect(metadata.description).toMatch(/how often it agrees with the official UFC judges/);
    expect(metadata.alternates?.canonical).toBe('/ai-judge');
    expect(metadata.openGraph).toMatchObject({ type: 'article' });
  });
});
