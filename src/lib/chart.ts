/** Round steps that give about four gridlines. */
export function ticks(low: number, high: number): number[] {
  const step = [50, 100, 200, 250, 500].find((s) => (high - low) / s <= 4) ?? 1000;
  const from = Math.floor(low / step) * step;
  return Array.from({ length: Math.ceil((high - from) / step) + 1 }, (_, i) => from + i * step);
}
