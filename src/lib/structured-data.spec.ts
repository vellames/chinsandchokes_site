import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { breadcrumbs, eventData, siteData } from './structured-data';

const SITE = 'https://www.chinsandchokes.com';

beforeEach(() => {
  vi.stubEnv('NEXT_PUBLIC_SITE_URL', SITE);
});

afterEach(() => {
  vi.unstubAllEnvs();
});

describe('breadcrumbs', () => {
  it('says where a page is, from the front page down, in the language of the page', () => {
    const data = breadcrumbs('pt', [
      { name: 'Lutadores', path: '/fighters' },
      { name: 'Ana Alves', path: '/fighters/ana-alves' },
    ]);

    expect(data['@type']).toBe('BreadcrumbList');
    expect(data.itemListElement).toEqual([
      { '@type': 'ListItem', position: 1, name: 'Chins & Chokes', item: `${SITE}/pt` },
      { '@type': 'ListItem', position: 2, name: 'Lutadores', item: `${SITE}/pt/fighters` },
      {
        '@type': 'ListItem',
        position: 3,
        name: 'Ana Alves',
        item: `${SITE}/pt/fighters/ana-alves`,
      },
    ]);
  });
});

describe('siteData', () => {
  it('names the site and who makes it, with the social profiles', () => {
    const data = siteData('en');

    expect(data).toMatchObject({
      '@type': 'WebSite',
      name: 'Chins & Chokes',
      url: `${SITE}/`,
      inLanguage: 'en-US',
      publisher: {
        '@type': 'Organization',
        name: 'Chins & Chokes',
        logo: `${SITE}/brand/mark.png`,
      },
    });
    expect(data.publisher.sameAs).toHaveLength(3);
  });
});

describe('eventData', () => {
  const event = {
    slug: 'ufc-1',
    name: 'UFC 1',
    date: '2026-05-09',
    promotion: { slug: 'ufc', shortName: 'UFC' },
    venue: 'T-Mobile Arena',
    city: 'Las Vegas',
  };

  it('says what, when, where and who promotes it', () => {
    expect(eventData('en', event)).toMatchObject({
      '@type': 'SportsEvent',
      name: 'UFC 1',
      sport: 'Mixed martial arts',
      startDate: '2026-05-09',
      url: `${SITE}/fights/ufc-1`,
      organizer: { '@type': 'Organization', name: 'UFC' },
      location: { '@type': 'Place', name: 'T-Mobile Arena', address: 'Las Vegas' },
    });
  });

  it('names the city when that is all we know, and no place when we know nothing', () => {
    expect(eventData('en', { ...event, venue: null }).location).toEqual({
      '@type': 'Place',
      name: 'Las Vegas',
      address: 'Las Vegas',
    });
    expect(eventData('en', { ...event, venue: null, city: null }).location).toBeUndefined();
  });
});
