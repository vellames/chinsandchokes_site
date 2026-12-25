import { describe, expect, it } from 'vitest';
import { HEAD_BOTS } from './head-bots';

describe('HEAD_BOTS', () => {
  it.each([
    'Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)',
    'Mozilla/5.0 (compatible; bingbot/2.0; +http://www.bing.com/bingbot.htm)',
    'facebookexternalhit/1.1',
    'WhatsApp/2.23.20.0',
  ])('waits for the title and the address before it answers %s', (agent) => {
    expect(HEAD_BOTS.test(agent)).toBe(true);
  });

  it('keeps answering readers at once', () => {
    expect(
      HEAD_BOTS.test(
        'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 Chrome/143.0.0.0 Safari/537.36',
      ),
    ).toBe(false);
  });
});
