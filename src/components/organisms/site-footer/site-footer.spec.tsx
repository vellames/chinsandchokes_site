import { screen, within } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { renderServer } from '@/testing/render-server';
import { SiteFooter } from './site-footer';

vi.mock('@/lib/current-year', () => ({ currentYear: async () => '2026' }));

describe('SiteFooter', () => {
  it('says what the site is', async () => {
    await renderServer(<SiteFooter />);

    const footer = within(screen.getByRole('contentinfo'));
    expect(footer.getByRole('img', { name: 'Chins & Chokes' })).toBeInTheDocument();
    expect(footer.getByText('From striking to grappling')).toBeInTheDocument();
    expect(footer.getByText(/An Elo for every UFC fighter/)).toBeInTheDocument();
  });

  it('links to every part of the site', async () => {
    await renderServer(<SiteFooter />);

    const explore = within(screen.getByRole('navigation', { name: 'Explore' }));
    expect(
      explore.getAllByRole('link').map((a) => [a.textContent, a.getAttribute('href')]),
    ).toEqual([
      ['Elo rankings', '/rankings'],
      ['PFL, KSW, Oktagon and Rizin rankings', '/leagues'],
      ['How our Elo works', '/elo'],
      ['Rankings by country', '/countries'],
      ['Rankings by team', '/teams'],
      ['Best numbers and biggest upsets', '/records'],
      ['How fights end, and our Elo checked', '/numbers'],
      ['Who ruled each division', '/eras'],
      ['The ranking on any day', '/rankings/time-machine'],
      ['Every fighter', '/fighters'],
      ['Compare two fighters', '/compare'],
      ['A path between two fighters', '/compare/path'],
      ['Fights, round by round', '/fights'],
      ['The closest fights ever judged', '/closest-fights'],
      ['How our AI judge works', '/ai-judge'],
      ['UFC judges by the numbers', '/judges'],
      ['Fighter of the day', '/daily'],
      ['News and breakdowns', '/news'],
    ]);
  });

  it('links to our profiles in a new tab, and to the feed', async () => {
    await renderServer(<SiteFooter />);

    for (const [name, href] of [
      ['Instagram', 'https://www.instagram.com/chinsandchokes'],
      ['YouTube', 'https://www.youtube.com/@chinsandchokes'],
      ['TikTok', 'https://www.tiktok.com/@chinsandchokes'],
    ] as const) {
      const link = screen.getByRole('link', { name: `${name} @chinsandchokes` });
      expect(link).toHaveAttribute('href', href);
      expect(link).toHaveAttribute('target', '_blank');
      expect(link).toHaveAttribute('rel', 'noopener noreferrer');
    }
    expect(screen.getByRole('link', { name: 'RSS feed' })).toHaveAttribute('href', '/feed.xml');
  });

  it('lets the reader go back to the theme of the system', async () => {
    await renderServer(<SiteFooter />);

    const themes = within(screen.getByRole('group', { name: 'Theme' }));
    expect(themes.getAllByRole('button').map((b) => b.textContent)).toEqual([
      'System',
      'Light',
      'Dark',
    ]);
  });

  it('ends with the copyright of this year, and nothing else', async () => {
    await renderServer(<SiteFooter />);

    expect(screen.getByText(/©/)).toHaveTextContent(/^© Chins & Chokes 2026$/);
    expect(screen.queryByRole('link', { name: 'image credits' })).not.toBeInTheDocument();
  });

  it('stays dark in both themes', async () => {
    await renderServer(<SiteFooter />);

    expect(screen.getByRole('contentinfo')).toHaveAttribute('data-theme', 'dark');
  });
});
