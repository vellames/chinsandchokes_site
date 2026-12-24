import { NextRequest } from 'next/server';
import { describe, expect, it } from 'vitest';
import { config, proxy } from './proxy';

const request = (path: string, headers: Record<string, string> = {}) =>
  new NextRequest(`https://site.test${path}`, { headers });

const rewrittenTo = (response: Response) => response.headers.get('x-middleware-rewrite');

describe('proxy', () => {
  it('serves the page in the language of the cookie, at the same address', () => {
    const response = proxy(request('/rankings?page=2', { cookie: 'locale=pt' }));

    expect(rewrittenTo(response)).toBe('https://site.test/pt/rankings?page=2');
    expect(response.headers.get('location')).toBeNull();
  });

  it('follows the browser when the reader has not picked', () => {
    const response = proxy(request('/', { 'accept-language': 'ja,en;q=0.8' }));

    expect(rewrittenTo(response)).toBe('https://site.test/ja');
  });

  it('is English for a visitor that says nothing, like a crawler', () => {
    expect(rewrittenTo(proxy(request('/fighters/bia-braga')))).toBe(
      'https://site.test/en/fighters/bia-braga',
    );
  });

  it('never takes the language from the address', () => {
    const response = proxy(request('/pt/rankings', { cookie: 'locale=fr' }));

    expect(rewrittenTo(response)).toBe('https://site.test/fr/pt/rankings');
  });

  it('lets a share picture through: its address is written by Next with the language in it', () => {
    const response = proxy(request('/en/fighters/bia-braga/opengraph-image-1abc?x=1'));

    expect(rewrittenTo(response)).toBeNull();
    expect(response.headers.get('x-middleware-next')).toBe('1');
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
