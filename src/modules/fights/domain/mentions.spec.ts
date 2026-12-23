import { describe, expect, it } from 'vitest';
import { mentioned } from './mentions';

const fighter = (name: string, slug = name.toLowerCase().replace(/ /g, '-')) => ({ name, slug });
const names = (text: string, ...fighters: ReturnType<typeof fighter>[]) =>
  mentioned(text, fighters).map((f) => f.name);

describe('mentioned', () => {
  it('finds full names in the order of the story, even next to punctuation', () => {
    expect(
      names(
        "**Jon Jones** retired. José Aldo's didn't.",
        fighter('José Aldo'),
        fighter('Jon Jones'),
        fighter('Max Holloway'),
      ),
    ).toEqual(['Jon Jones', 'José Aldo']);
  });

  it("doesn't take part of a longer name for a fighter", () => {
    expect(names('Bo Lima won', fighter('Bo Li'))).toEqual([]);
    expect(names('Bo Lima lost to Bo Li', fighter('Bo Li'))).toEqual(['Bo Li']);
    expect(names('Ábel Cruz won', fighter('bel Cruz'))).toEqual([]);
  });

  it('leaves out single names and names two fighters share', () => {
    expect(
      names(
        'Rony met Bruno Silva',
        fighter('Rony'),
        fighter('Bruno Silva', 'bruno-silva'),
        fighter('Bruno Silva', 'bruno-silva-2'),
      ),
    ).toEqual([]);
  });
});
