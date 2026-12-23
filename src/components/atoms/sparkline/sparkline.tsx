const WIDTH = 96;
const HEIGHT = 28;
const PAD = 2;

/** The shape of a number over time, with no axes: decoration next to the number itself. */
export function Sparkline({
  values,
  className = '',
}: {
  values: readonly number[];
  className?: string;
}) {
  if (values.length < 2) return null;
  const low = Math.min(...values);
  const span = Math.max(...values) - low;
  const points = values.map((value, i) => {
    const x = PAD + (i * (WIDTH - 2 * PAD)) / (values.length - 1);
    const y = span === 0 ? HEIGHT / 2 : HEIGHT - PAD - ((value - low) * (HEIGHT - 2 * PAD)) / span;
    return `${Math.round(x)},${Math.round(y)}`;
  });
  return (
    <svg
      viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
      width={WIDTH}
      height={HEIGHT}
      aria-hidden="true"
      className={className}
    >
      <polyline
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
        strokeLinecap="round"
        points={points.join(' ')}
      />
    </svg>
  );
}
