import { CAP_HEIGHT, layoutName } from '@/lib/name-card';

const EDGE = 6;
const LEADING = 0.86;

/** The standard card of a fighter without a photo: the last name as a poster, set on its side next to the lime slash. */
export function NameCard({ name }: { name: string }) {
  const { lines, size } = layoutName(name, 100 - 2 * EDGE);
  return (
    <span aria-hidden="true" className="relative block h-full w-full bg-graphite">
      <span className="absolute inset-x-0 top-0 h-3/5 bg-linear-to-b from-lime from-75% to-lime/0 [clip-path:polygon(62%_0,85%_0,65%_100%,42%_100%)]" />
      <svg viewBox="0 0 80 100" className="absolute inset-0 h-full w-full">
        {lines.map((line, index) => (
          <text
            key={line}
            transform={`translate(${EDGE + (CAP_HEIGHT + index * LEADING) * size} ${100 - EDGE}) rotate(-90)`}
            fontSize={size}
            className="headline fill-bone"
            style={{ letterSpacing: 0 }}
          >
            {line}
          </text>
        ))}
      </svg>
    </span>
  );
}
