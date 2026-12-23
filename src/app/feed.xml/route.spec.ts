import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { getFeed } from '@/modules/news';
import { aSummary } from '@/modules/news/testing/article-fixtures';
import { GET } from './route';

vi.mock('@/modules/news', () => ({ getFeed: vi.fn() }));

const SITE = 'https://www.chinsandchokes.com';

describe('/feed.xml', () => {
  beforeEach(() => {
    vi.stubEnv('NEXT_PUBLIC_SITE_URL', SITE);
  });

  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it('answers RSS 2.0 about the site, pointing at itself', async () => {
    vi.mocked(getFeed).mockResolvedValue([]);

    const response = await GET();
    const xml = await response.text();

    expect(response.status).toBe(200);
    expect(response.headers.get('Content-Type')).toBe('application/rss+xml; charset=utf-8');
    expect(xml.startsWith('<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0"')).toBe(true);
    expect(xml).toContain('<title>Chins &amp; Chokes</title>');
    expect(xml).toContain(`<link>${SITE}/</link>`);
    expect(xml).toContain(
      `<atom:link href="${SITE}/feed.xml" rel="self" type="application/rss+xml" />`,
    );
    expect(xml).not.toContain('<item>');
  });

  it('has one item per story, with its address, section and day', async () => {
    vi.mocked(getFeed).mockResolvedValue([
      aSummary(),
      aSummary({ slug: 'second-story', title: 'Second story' }),
    ]);

    const xml = await (await GET()).text();

    expect(xml.match(/<item>/g)).toHaveLength(2);
    expect(xml).toContain('<title>Gane keeps the belt</title>');
    expect(xml).toContain(`<link>${SITE}/news/gane-keeps-belt</link>`);
    expect(xml).toContain(`<guid isPermaLink="true">${SITE}/news/gane-keeps-belt</guid>`);
    expect(xml).toContain('<description>A split decision in Paris.</description>');
    expect(xml).toContain('<category>News</category>');
    expect(xml).toContain('<pubDate>Tue, 01 Dec 2026 10:00:00 GMT</pubDate>');
    expect(xml.indexOf('Gane keeps the belt')).toBeLessThan(xml.indexOf('Second story'));
  });

  it('escapes what would break the XML', async () => {
    vi.mocked(getFeed).mockResolvedValue([
      aSummary({
        title: `"Chins" & <Chokes>`,
        dek: "It's a draw",
        category: { slug: 'q-a', name: 'Q&A' },
      }),
    ]);

    const xml = await (await GET()).text();

    expect(xml).toContain('<title>&quot;Chins&quot; &amp; &lt;Chokes&gt;</title>');
    expect(xml).toContain('<description>It&apos;s a draw</description>');
    expect(xml).toContain('<category>Q&amp;A</category>');
  });
});
