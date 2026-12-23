import { describe, expect, it } from 'vitest';
import { initials } from './initials';

describe('initials', () => {
  it('takes the first name and the short name', () => {
    expect(initials({ name: 'Ana Alves', shortName: 'Alves' })).toBe('AA');
    expect(initials({ name: 'Bia dos Reis', shortName: 'dos Reis' })).toBe('BD');
    expect(initials({ name: "Íris O'Neil Jr.", shortName: "O'Neil Jr." })).toBe('ÍO');
  });

  it('uses one letter for a single name', () => {
    expect(initials({ name: 'Cia', shortName: 'Cia' })).toBe('C');
  });
});
