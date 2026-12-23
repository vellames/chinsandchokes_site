import { describe, expect, it } from 'vitest';
import { lastName } from './last-name';

describe('lastName', () => {
  it.each([
    ['Cia Costa', 'Costa'],
    ['Ana dos Reis', 'dos Reis'],
    ['Al Fox Jr.', 'Fox Jr.'],
    ['Van Lima', 'Lima'],
    ['Bo', 'Bo'],
    ['', ''],
  ])('shortens %j to %j', (name, short) => {
    expect(lastName(name)).toBe(short);
  });
});
