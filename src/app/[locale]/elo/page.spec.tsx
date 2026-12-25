import { within } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { MESSAGES } from '@/i18n/messages';
import { testLocale } from '@/testing/locale';
import { renderServer } from '@/testing/render-server';
import EloPage, { generateMetadata } from './page';

const SITE = 'https://www.chinsandchokes.com';

const rows = (table: HTMLElement) =>
  within(table)
    .getAllByRole('row')
    .slice(1)
    .map((row) => [
      within(row).getByRole('rowheader').textContent,
      within(row).getByRole('cell').textContent,
    ]);

describe('/elo', () => {
  beforeEach(() => {
    vi.stubEnv('NEXT_PUBLIC_SITE_URL', SITE);
  });

  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it('explains how our Elo works step by step, and when the page was updated', async () => {
    const page = within(await renderServer(<EloPage />));

    expect(page.getByRole('heading', { level: 1 })).toHaveTextContent('How our Elo works');
    expect(page.getByText(/Here is what moves it, with real fights\./)).toBeInTheDocument();
    expect(page.getByText('Updated Dec 25, 2026')).toBeInTheDocument();
    expect(
      page.getAllByRole('heading', { level: 2 }).map((heading) => heading.textContent),
    ).toEqual([
      'The short version',
      'What a gap in points means',
      'A surprise moves the number more',
      'How you win matters',
      'A clear win keeps you ahead',
      'Old fights keep teaching us',
      'Time away',
      'Fights outside the UFC count too',
      'Who gets ranked',
      "What it can't see",
      "Why it isn't quite the Elo of chess",
      'What changed',
      'See it at work',
    ]);
  });

  it('turns a gap in points into a chance with our own scale, never the one of chess', async () => {
    const page = within(await renderServer(<EloPage />));

    expect(rows(page.getByRole('table', { name: 'Chance of winning by gap in Elo' }))).toEqual([
      ['50 points', '54%'],
      ['100 points', '58%'],
      ['200 points', '65%'],
      ['300 points', '72%'],
      ['450 points', '81%'],
      ['725 points', '91%'],
    ]);
    expect(page.getByText(/In chess, 400 points/)).toHaveTextContent(
      'favorites that big win far less often',
    );
  });

  it('says how much each kind of win counts, the dominant finish the most', async () => {
    const page = within(await renderServer(<EloPage />));

    const weights = page
      .getAllByRole('term')
      .map((term) => [term.textContent, term.nextElementSibling?.textContent]);
    expect(weights).toEqual([
      ['Finish by the fighter who was clearly winning', '100'],
      ['A typical finish', '76'],
      ['Finish in an even fight', '50'],
      ['Comeback finish, when the winner was clearly behind', '25'],
      ['Decision, every round on every card (30-27)', '81'],
      ['Decision, one round apart on every card (29-28)', '27'],
      ['Split decision', '8'],
      ['Draw', '5'],
    ]);
  });

  it('shows each rule on a real fight, linked, with the Elo before and after', async () => {
    const page = within(await renderServer(<EloPage />));

    const examples = page.getAllByRole('group').map((group) => {
      const link = within(group).queryByRole('link');
      return [group.getAttribute('aria-label'), link?.getAttribute('href') ?? null];
    });
    expect(examples).toEqual([
      [
        'Matt Serra vs. Georges St-Pierre',
        '/fights/ufc-69-shootout/matt-serra-vs-georges-st-pierre',
      ],
      [
        'Jon Jones vs. Dominick Reyes',
        '/fights/ufc-247-jones-vs-reyes/jon-jones-vs-dominick-reyes',
      ],
      [
        'Islam Makhachev vs. Alexander Volkanovski',
        '/fights/ufc-284-makhachev-vs-volkanovski/islam-makhachev-vs-alexander-volkanovski',
      ],
      [
        'Islam Makhachev vs. Alexander Volkanovski 2',
        '/fights/ufc-294-makhachev-vs-volkanovski-2/islam-makhachev-vs-alexander-volkanovski',
      ],
      [
        'Anderson Silva vs. Chael Sonnen',
        '/fights/ufc-117-silva-vs-sonnen/anderson-silva-vs-chael-sonnen',
      ],
      [
        'Petr Yan vs. Merab Dvalishvili 3',
        '/fights/ufc-333-volkanovski-vs-evloev/petr-yan-vs-merab-dvalishvili',
      ],
      ['Khabib Nurmagomedov, two years without a fight', null],
      [
        'Justin Gaethje vs. Michael Johnson',
        '/fights/ufc-fight-night-johnson-vs-gaethje/michael-johnson-vs-justin-gaethje',
      ],
    ]);
    const serra = within(page.getByRole('group', { name: 'Matt Serra vs. Georges St-Pierre' }));
    expect(serra.getAllByRole('listitem').map((item) => item.textContent)).toEqual([
      'Matt Serra1703 to 2018+315',
      'Georges St-Pierre2231 to 2012−219',
    ]);
    expect(serra.getByText(/Our Elo gave Serra a 16% chance/)).toBeInTheDocument();
  });

  it('says that fights outside the UFC count, for less, and that a newcomer brings them along', async () => {
    const page = within(await renderServer(<EloPage />));

    expect(page.getByText(/The same win counts 41% as much there/)).toBeInTheDocument();
    const gaethje = within(page.getByRole('group', { name: /Justin Gaethje/ }));
    expect(gaethje.getByText(/17 wins in 17 fights elsewhere/)).toBeInTheDocument();
    expect(page.queryByText(/which we don't see/)).not.toBeInTheDocument();
  });

  it('says who our Elo favors, never who will win, and that it is no betting advice', async () => {
    const page = within(await renderServer(<EloPage />));

    expect(page.getByText(/It says who our Elo favors, not who will win/)).toHaveTextContent(
      "it's no betting advice",
    );
    expect(page.getByText(/This is our own ranking, not the UFC/)).toBeInTheDocument();
  });

  it('links to the rankings, the check of the numbers, the records, the comparison and the AI judge', async () => {
    const page = within(await renderServer(<EloPage />));

    for (const [name, href] of [
      ['The rankings', '/rankings'],
      ['How often our Elo gets it right', '/numbers'],
      ['The best numbers and the biggest upsets', '/records'],
      ['Compare two fighters', '/compare'],
      ['our AI judge', '/ai-judge'],
      ['Whole-History Rating', 'https://www.remi-coulom.fr/WHR/'],
    ] as const) {
      expect(page.getByRole('link', { name })).toHaveAttribute('href', href);
    }
  });

  it('describes itself to search engines as an article of the site', async () => {
    const container = await renderServer(<EloPage />);

    const data: unknown = JSON.parse(
      container.querySelector('script[type="application/ld+json"]')?.textContent ?? '',
    );
    expect(data).toMatchObject({
      '@type': 'Article',
      headline: 'How our Elo works',
      dateModified: '2026-12-25',
      url: `${SITE}/elo`,
      author: { '@type': 'Organization', name: 'Chins & Chokes' },
    });
  });

  it('can be shared with its own address', async () => {
    const page = within(await renderServer(<EloPage />));

    expect(page.getByRole('link', { name: /WhatsApp/ })).toHaveAttribute(
      'href',
      expect.stringContaining(encodeURIComponent(`${SITE}/elo`)),
    );
  });

  it('takes its words from the table of the language of the page', async () => {
    testLocale.set('pt');

    const page = within(await renderServer(<EloPage />));

    expect(page.getByRole('heading', { level: 1 })).toHaveTextContent(MESSAGES.pt.elo.title);
  });

  it('has its own title, description and canonical address', async () => {
    const metadata = await generateMetadata();

    expect(metadata.title).toBe('How our Elo works');
    expect(metadata.description).toMatch(/with real UFC fights as examples/);
    expect(metadata.alternates?.canonical).toBe('/elo');
    expect(metadata.openGraph).toMatchObject({ type: 'article' });
  });
});
