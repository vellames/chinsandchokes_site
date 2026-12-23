import { describe, expect, it } from 'vitest';
import { layoutName } from './name-card';

describe('layoutName', () => {
  it('keeps short names at the biggest size and shrinks long ones to fit', () => {
    expect(layoutName('Yan', 88)).toEqual({ lines: ['Yan'], size: 42 });
    const { lines, size } = layoutName('Nurmagomedov', 88);
    expect(lines).toEqual(['Nurmagomedov']);
    expect(size).toBeGreaterThan(14);
    expect(size).toBeLessThan(18);
  });

  it('breaks compound names in two when that makes them bigger', () => {
    expect(layoutName('Della Maddalena', 88).lines).toEqual(['Della', 'Maddalena']);
    expect(layoutName('Waterson-Gomez', 88).lines).toEqual(['Waterson-', 'Gomez']);
    expect(layoutName('dos Santos e Silva', 88).lines).toEqual(['dos Santos', 'e Silva']);
    expect(layoutName('Te Huna', 88).lines).toEqual(['Te Huna']);
  });

  it('measures accented letters like plain ones and survives an empty name', () => {
    expect(layoutName('Procházka', 88).size).toBe(layoutName('Prochazka', 88).size);
    expect(layoutName('', 88)).toEqual({ lines: [''], size: 42 });
  });
});
