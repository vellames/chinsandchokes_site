/** Advance widths of Barlow Condensed ExtraBold Italic, in thousandths of the font size. */
const WIDTHS: Readonly<Record<string, number>> = {
  A: 493,
  B: 463,
  C: 456,
  D: 465,
  E: 428,
  F: 414,
  G: 459,
  H: 469,
  I: 228,
  J: 448,
  K: 490,
  L: 423,
  M: 541,
  N: 506,
  O: 464,
  P: 459,
  Q: 453,
  R: 467,
  S: 441,
  T: 470,
  U: 466,
  V: 490,
  W: 685,
  X: 475,
  Y: 477,
  Z: 406,
  ' ': 194,
  "'": 182,
  '-': 327,
  '.': 228,
};
const OTHER = 500;
/** Biggest font sizes, on a card 80 wide and 100 tall. */
const ONE_LINE = 42;
const TWO_LINES = 28;

/** Capitals are this tall for a font size of 1. */
export const CAP_HEIGHT = 0.7;

export interface NameLayout {
  readonly lines: readonly string[];
  readonly size: number;
}

/** Width of a text in capitals for a font size of 1. */
function widthOf(text: string): number {
  const plain = text.toUpperCase().normalize('NFD').replace(/\p{M}/gu, '');
  return [...plain].reduce((sum, letter) => sum + (WIDTHS[letter] ?? OTHER), 0) / 1000;
}

function fit(lines: readonly string[], length: number, max: number): NameLayout {
  return { lines, size: Math.min(max, length / Math.max(...lines.map(widthOf), Number.EPSILON)) };
}

/** Sets a name as big as it fits in `length`: on one line, or on two when a compound name gets bigger that way. */
export function layoutName(name: string, length: number): NameLayout {
  const breaks = [...name.matchAll(/[ -]/g)].map(({ index }) =>
    fit([name.slice(0, index + 1).trim(), name.slice(index + 1)], length, TWO_LINES),
  );
  return breaks.reduce(
    (best, option) => (option.size > best.size ? option : best),
    fit([name], length, ONE_LINE),
  );
}
