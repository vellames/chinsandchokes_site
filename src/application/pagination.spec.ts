import { describe, expect, it } from 'vitest';
import { MAX_PAGE, pageCount, pageWindow, parsePageNumber, toPage } from './pagination';

describe('parsePageNumber', () => {
  it('defaults to page 1 when absent', () => {
    expect(parsePageNumber(undefined)).toBe(1);
  });

  it('reads whole numbers', () => {
    expect(parsePageNumber('3')).toBe(3);
  });

  it.each(['0', '-1', '1.5', 'abc', '01', '', String(MAX_PAGE + 1)])('rejects %j', (raw) => {
    expect(parsePageNumber(raw)).toBeNull();
  });

  it('rejects repeated parameters', () => {
    expect(parsePageNumber(['1', '2'])).toBeNull();
  });
});

describe('pageCount', () => {
  it('is at least 1, even with no items', () => {
    expect(pageCount(0, 12)).toBe(1);
  });

  it('rounds up', () => {
    expect(pageCount(25, 12)).toBe(3);
  });
});

describe('pageWindow', () => {
  it('starts each page where the one before ended', () => {
    expect(pageWindow(1, 12)).toEqual({ limit: 12, offset: 0 });
    expect(pageWindow(3, 12)).toEqual({ limit: 12, offset: 24 });
  });
});

describe('toPage', () => {
  it('keeps an empty first page', () => {
    expect(toPage({ items: [], total: 0 }, 1, 12)).toEqual({
      items: [],
      page: 1,
      pageCount: 1,
      total: 0,
    });
  });

  it('is null past the last page', () => {
    expect(toPage({ items: ['a'], total: 13 }, 2, 12)?.pageCount).toBe(2);
    expect(toPage({ items: [], total: 13 }, 3, 12)).toBeNull();
  });
});
