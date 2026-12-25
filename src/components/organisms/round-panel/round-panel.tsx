import { type Corner, type Fight, type Round, story } from '@/modules/fights';
import { rich } from '@/i18n/rich';
import { useLocale, useT } from '@/i18n/server';
import { TakedownTimeline } from '../takedown-timeline/takedown-timeline';

export function RoundPanel({ fight, round }: { fight: Fight; round: Round }) {
  const { common, roundPanel: t } = useT().fightParts;
  const locale = useLocale();
  const names = story.names(fight.fighters);
  const { a, b } = round.stats;
  const rows = [
    { label: common.stats.head, a: a.headLanded, b: b.headLanded },
    { label: common.stats.body, a: a.bodyLanded, b: b.bodyLanded },
    { label: common.stats.leg, a: a.legLanded, b: b.legLanded },
    { label: common.stats.takedowns, a: a.takedownsLanded, b: b.takedownsLanded },
    ...(a.controlSeconds !== null && b.controlSeconds !== null
      ? [
          {
            label: t.control,
            a: a.controlSeconds,
            b: b.controlSeconds,
            format: story.clock,
            scale: 60,
          },
        ]
      : []),
  ];
  return (
    <div className="grid gap-x-16 gap-y-8 lg:grid-cols-[1fr_1.35fr]">
      <div>
        <h3 className="subtitle">{story.roundTitle(fight, round, locale)}</h3>
        <p className="mt-4 max-w-xl leading-relaxed">{story.roundText(fight, round, locale)}</p>
        {round.ai ? (
          <p className="mt-5 max-w-xl text-muted">
            {rich(
              t.aiVerdict(
                round.ai.winner && names[round.ai.winner],
                Math.round(round.ai.confidence * 100),
                round.ai.factors.map((factor) => story.factorName(factor, locale)),
              ),
              { b: (name) => <span className="font-semibold text-ink">{name}</span> },
            )}
          </p>
        ) : (
          <p className="mt-5 max-w-xl text-muted">
            {story.cutShort(fight, round.number) ? t.cutShort : t.notScored}
          </p>
        )}
      </div>
      <div>
        <div className="mb-2 flex justify-between font-bold">
          <span>{names.a}</span>
          <span>{names.b}</span>
        </div>
        <dl>
          {rows.map((row) => (
            <StatBar key={row.label} {...row} names={names} />
          ))}
        </dl>
      </div>
      <TakedownTimeline round={round} names={names} />
    </div>
  );
}

function StatBar({
  label,
  a,
  b,
  names,
  format = String,
  scale = 1,
}: {
  label: string;
  a: number;
  b: number;
  names: Readonly<Record<Corner, string>>;
  format?: (value: number) => string;
  /** The smallest value that fills a bar, so one second of control does not look like a lot. */
  scale?: number;
}) {
  const t = useT().fightParts.roundPanel;
  const max = Math.max(a, b, scale);
  return (
    <div className="grid min-h-9 grid-cols-[2.6rem_1fr_6rem_1fr_2.6rem] items-center gap-1.5 sm:gap-2.5">
      <dt className="order-3 text-center text-sm text-muted">{label}</dt>
      <dd className="order-1 text-right font-bold">
        <span className="sr-only">{t.of(names.a)}</span>
        {format(a)}
      </dd>
      <dd aria-hidden className="order-2 flex h-2.5 justify-end overflow-hidden bg-fill">
        <span className="bg-ink" style={{ width: `${(100 * a) / max}%` }} />
      </dd>
      <dd aria-hidden className="order-4 flex h-2.5 overflow-hidden bg-fill">
        <span className=" bg-edge" style={{ width: `${(100 * b) / max}%` }} />
      </dd>
      <dd className="order-5 font-bold">
        <span className="sr-only">{t.of(names.b)}</span>
        {format(b)}
      </dd>
    </div>
  );
}
