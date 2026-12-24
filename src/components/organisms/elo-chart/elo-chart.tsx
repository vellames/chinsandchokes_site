'use client';

import Link from 'next/link';
import { type KeyboardEvent, type PointerEvent, type ReactNode, useState } from 'react';
import type { FighterRef } from '@/modules/fights';
import { ticks } from '@/lib/chart';
import { FighterThumb } from '@/components/atoms/fighter-thumb/fighter-thumb';

export interface EloChartPoint {
  readonly date: string;
  readonly day: string;
  readonly elo: number;
  readonly change: string;
  readonly result: string;
  readonly won: boolean;
  readonly opponent: string;
  /** "Submission in round 2". */
  readonly how?: string;
  /** The page of the fight. */
  readonly href?: string;
  /** A title fight the fighter won. */
  readonly title?: boolean;
  /** What the opponent was worth on the way in. */
  readonly opponentElo?: number;
  /** The opponent, for the small picture in the panel. */
  readonly face?: Omit<FighterRef, 'slug'>;
}

/** Days in a row to shade: the fighter was the last to win a title fight of a division. */
export interface EloChartStretch {
  /** Calendar day, "2026-05-09". */
  readonly from: string;
  /** Null while it is still running. */
  readonly to: string | null;
  /** "Lightweight title, since May 9, 2026". */
  readonly label: string;
  /** Which division it is, from 0: the stretches of one division are shaded alike. */
  readonly tone: number;
}

/** One strength of lime per division, so two of them can be told apart. */
const TINTS = ['opacity-25', 'opacity-50'] as const;
const tintOf = (index: number) => TINTS[index % TINTS.length] ?? TINTS[0];

/** Drawn twice, once per screen size, so the text stays readable on a phone. */
const WIDE = {
  width: 1000,
  height: 320,
  top: 16,
  right: 64,
  bottom: 34,
  left: 58,
  font: 15,
  dot: 5,
  years: 7,
  className: 'hidden sm:block',
};
const NARROW = {
  width: 400,
  height: 270,
  top: 12,
  right: 54,
  bottom: 30,
  left: 42,
  font: 13,
  dot: 4,
  years: 3,
  className: 'sm:hidden',
};
type Frame = typeof WIDE;

/**
 * Elo after every fight, with the picked fight in a panel next to it: the latest one until the reader
 * picks another. The same numbers are in the fight list below the chart.
 */
export function EloChart({
  name,
  points,
  stretches = [],
  children,
}: {
  name: string;
  points: readonly EloChartPoint[];
  stretches?: readonly EloChartStretch[];
  /** Goes under the panel of the picked fight. */
  children?: ReactNode;
}) {
  const [active, setActive] = useState<number | null>(null);
  const picked = active === null ? undefined : points[active];
  const shown = picked ?? points.at(-1);

  function step(event: KeyboardEvent) {
    const move = event.key === 'ArrowRight' ? 1 : event.key === 'ArrowLeft' ? -1 : 0;
    if (move === 0) return;
    event.preventDefault();
    setActive((now) =>
      Math.min(points.length - 1, Math.max(0, (now ?? (move > 0 ? -1 : points.length)) + move)),
    );
  }

  return (
    <figure className="grid gap-x-10 gap-y-4 lg:grid-cols-[1fr_19rem]">
      {/* The chart is read point by point with the arrow keys, and no native element does that. */}
      {/* eslint-disable-next-line jsx-a11y/no-noninteractive-element-interactions -- see above */}
      <div
        className="min-w-0 border-t-[3px] border-ink pt-4"
        role="group"
        // eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- see above
        tabIndex={0}
        aria-label={`Elo of ${name} after each fight. Use the left and right arrow keys to read it fight by fight.`}
        onKeyDown={step}
      >
        <Plot
          frame={WIDE}
          points={points}
          stretches={stretches}
          active={active}
          onPick={setActive}
        />
        <Plot
          frame={NARROW}
          points={points}
          stretches={stretches}
          active={active}
          onPick={setActive}
        />
        <p className="sr-only" aria-live="polite">
          {picked &&
            `${picked.day}: ${picked.result} against ${picked.opponent}, Elo ${picked.elo}, ${picked.change}`}
        </p>
      </div>
      <div className="min-w-0 lg:row-span-2">
        {shown && (
          <div className="bg-fill p-5">
            <p className="kicker text-muted">{shown.day}</p>
            <div className="mt-2.5 flex items-center gap-3.5">
              {shown.face && (
                <FighterThumb fighter={shown.face} className="h-[5.5rem] w-[4.5rem]" />
              )}
              <div className="min-w-0">
                <p className="subtitle">
                  {shown.result} vs. {shown.opponent}
                </p>
                {shown.how && <p className="text-sm text-muted">{shown.how}</p>}
                {shown.opponentElo !== undefined && (
                  <p className="text-sm text-muted">Elo {shown.opponentElo} that night</p>
                )}
              </div>
            </div>
            <p className="mt-3.5 flex items-baseline gap-3.5">
              <span
                className={`figure px-2.5 ${shown.won ? 'bg-lime text-charcoal' : 'border border-edge'}`}
              >
                {shown.change}
              </span>
              <span className="text-muted">to Elo {shown.elo}</span>
            </p>
            {shown.href && (
              <Link href={shown.href} className="link mt-2 inline-flex min-h-11 items-center">
                Round by round
              </Link>
            )}
          </div>
        )}
        {children}
      </div>
      <figcaption className="flex flex-wrap gap-x-6 gap-y-1 text-sm text-muted lg:col-start-1">
        <span className="flex items-center gap-2">
          <span className="size-2.5 rounded-full bg-ink" aria-hidden="true" /> Won
        </span>
        <span className="flex items-center gap-2">
          <span className="size-2.5 rounded-full border-2 border-ink" aria-hidden="true" /> Lost or
          drew
        </span>
        {points.some((p) => p.title) && (
          <span className="flex items-center gap-2">
            <span
              className="size-2.5 rounded-full border-2 border-ink bg-lime"
              aria-hidden="true"
            />{' '}
            Title fight won
          </span>
        )}
        {stretches.map((stretch) => (
          <span key={`${stretch.from}-${stretch.label}`} className="flex items-center gap-2">
            <span className="relative h-3 w-3.5 border-t-[3px] border-lime" aria-hidden="true">
              <span className={`absolute inset-0 bg-lime ${tintOf(stretch.tone)}`} />
            </span>{' '}
            {stretch.label}
          </span>
        ))}
      </figcaption>
    </figure>
  );
}

function Plot({
  frame,
  points,
  stretches,
  active,
  onPick,
}: {
  frame: Frame;
  points: readonly EloChartPoint[];
  stretches: readonly EloChartStretch[];
  active: number | null;
  onPick: (index: number) => void;
}) {
  const { width, height, top, right, bottom, left, font, dot } = frame;
  const times = points.map((p) => Date.parse(p.date));
  const [first = 0, last = 0] = [times[0], times.at(-1)];
  const elos = points.map((p) => p.elo);
  const grid = ticks(Math.min(...elos), Math.max(...elos));
  const [low = 0, high = 1] = [grid[0], grid.at(-1)];
  const x = (time: number) =>
    left + ((time - first) / (last - first || 1)) * (width - left - right);
  const y = (elo: number) =>
    height - bottom - ((elo - low) / (high - low || 1)) * (height - top - bottom);
  const dots = points.map((p, i) => ({ ...p, cx: x(times[i] ?? first), cy: y(p.elo) }));
  const firstYear = new Date(first).getUTCFullYear();
  const span = new Date(last).getUTCFullYear() - firstYear;
  const every = Math.max(1, Math.ceil(span / frame.years));
  const years = Array.from(
    { length: Math.floor(span / every) },
    (_, i) => firstYear + (i + 1) * every,
  );
  const picked = active === null ? undefined : dots[active];
  const end = dots.at(-1);
  const inside = (at: number) => Math.min(width - right, Math.max(left, x(at)));
  const bands = stretches.map(({ from, to, tone }, i) => {
    const start = inside(Date.parse(from));
    return { key: `${from}-${i}`, start, span: inside(to ? Date.parse(to) : last) - start, tone };
  });

  function nearest(event: PointerEvent<SVGSVGElement>) {
    const box = event.currentTarget.getBoundingClientRect();
    const at = ((event.clientX - box.left) / box.width) * width;
    onPick(
      dots.reduce(
        (best, d, i) => (Math.abs(d.cx - at) < Math.abs((dots[best]?.cx ?? 0) - at) ? i : best),
        0,
      ),
    );
  }

  return (
    <div className={frame.className}>
      <svg
        viewBox={`0 0 ${width} ${height}`}
        aria-hidden="true"
        className="block h-auto w-full touch-pan-y"
        onPointerMove={nearest}
        onPointerDown={nearest}
      >
        {grid.map((value) => (
          <g key={value}>
            <line
              x1={left}
              x2={width - right}
              y1={y(value)}
              y2={y(value)}
              className="stroke-line"
              vectorEffect="non-scaling-stroke"
            />
            <text
              x={left - 10}
              y={y(value) + font / 3}
              textAnchor="end"
              fontSize={font}
              className="fill-muted"
            >
              {value}
            </text>
          </g>
        ))}
        {years.map((year) => (
          <text
            key={year}
            x={x(Date.UTC(year, 0, 1))}
            y={height - 6}
            textAnchor="middle"
            fontSize={font}
            className="fill-muted"
          >
            {year}
          </text>
        ))}
        {bands.map(({ key, start, span, tone }) => (
          <g key={key}>
            <rect
              data-testid="title-stretch"
              x={start}
              y={top}
              width={span}
              height={height - top - bottom}
              className={`fill-lime ${tintOf(tone)}`}
            />
            <rect x={start} y={top} width={span} height={3} className="fill-lime" />
          </g>
        ))}
        {picked && (
          <line
            x1={picked.cx}
            x2={picked.cx}
            y1={top}
            y2={height - bottom}
            className="stroke-muted"
            vectorEffect="non-scaling-stroke"
          />
        )}
        <polyline
          points={dots.map((d) => `${d.cx},${d.cy}`).join(' ')}
          className="fill-none stroke-ink stroke-2"
          strokeLinejoin="round"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />
        {dots.map((d, i) => (
          <circle
            key={d.date}
            cx={d.cx}
            cy={d.cy}
            r={i === active ? dot + 3 : dot}
            className={
              d.title
                ? 'fill-lime stroke-ink stroke-2'
                : d.won
                  ? 'fill-ink stroke-card stroke-2'
                  : 'fill-card stroke-ink stroke-2'
            }
            vectorEffect="non-scaling-stroke"
          />
        ))}
        {end && (
          <text
            x={end.cx + 11}
            y={end.cy + font / 3}
            fontSize={font + 2}
            className="fill-ink font-bold"
          >
            {end.elo}
          </text>
        )}
      </svg>
    </div>
  );
}
