import { NextRequest } from 'next/server';
import { describe, expect, it } from 'vitest';
import { config, proxy } from './proxy';

const request = (path: string, headers: Record<string, string> = {}, method = 'GET') =>
  new NextRequest(`https://site.test${path}`, { headers, method });

const rewrittenTo = (response: Response) => response.headers.get('x-middleware-rewrite');
const passes = (response: Response) => response.headers.get('x-middleware-next') === '1';

describe('proxy', () => {
  it('serves English at the plain address, with no language in it', () => {
    const response = proxy(request('/rankings?page=2', { cookie: 'locale=en' }));

    expect(rewrittenTo(response)).toBe('https://site.test/en/rankings?page=2');
    expect(response.headers.get('location')).toBeNull();
    expect(rewrittenTo(proxy(request('/', { cookie: 'locale=en' })))).toBe('https://site.test/en');
  });

  it('is English for a visitor that says nothing, like a crawler', () => {
    expect(rewrittenTo(proxy(request('/fighters/bia-braga')))).toBe(
      'https://site.test/en/fighters/bia-braga',
    );
  });

  it('sends a reader who picked another language to its address, just for now', () => {
    const response = proxy(request('/rankings?page=2', { cookie: 'locale=pt' }));

    expect(response.status).toBe(307);
    expect(response.headers.get('location')).toBe('https://site.test/pt/rankings?page=2');
  });

  it('follows the browser when the reader has not picked', () => {
    const response = proxy(request('/', { 'accept-language': 'ja,en;q=0.8' }));

    expect(response.headers.get('location')).toBe('https://site.test/ja');
  });

  it('never moves what a page sends, only what it asks for', () => {
    const response = proxy(request('/daily', { cookie: 'locale=pt' }, 'POST'));

    expect(rewrittenTo(response)).toBe('https://site.test/en/daily');
  });

  it('serves the language of the address, whatever the reader picked', () => {
    expect(passes(proxy(request('/pt', { cookie: 'locale=fr' })))).toBe(true);
    expect(passes(proxy(request('/pt/rankings', { cookie: 'locale=en' })))).toBe(true);
  });

  it('has one address for English: the one with "en" moves for good', () => {
    const response = proxy(request('/en/rankings?page=2'));

    expect(response.status).toBe(308);
    expect(response.headers.get('location')).toBe('https://site.test/rankings?page=2');
    expect(proxy(request('/en')).headers.get('location')).toBe('https://site.test/');
  });

  it('lets a share picture through: its address is written by Next with the language in it', () => {
    expect(passes(proxy(request('/en/fighters/bia-braga/opengraph-image-1abc?x=1')))).toBe(true);
    expect(passes(proxy(request('/en/opengraph-image-1abc')))).toBe(true);
  });

  it('keeps out of the API, the build files and anything with an extension', () => {
    const [pattern] = config.matcher;
    const matches = (path: string) => new RegExp(`^${pattern}$`).test(path);

    expect(matches('/')).toBe(true);
    expect(matches('/fights/ufc-300/a-vs-b')).toBe(true);
    expect(matches('/api/v1/articles')).toBe(false);
    expect(matches('/_next/static/chunk.js')).toBe(false);
    expect(matches('/feed.xml')).toBe(false);
    expect(matches('/fighters/bia-braga.webp')).toBe(false);
    expect(matches('/icon.png')).toBe(false);
  });
});
