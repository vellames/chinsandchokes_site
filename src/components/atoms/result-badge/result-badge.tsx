import type { BoutResult } from '@/modules/fights';
import { useT } from '@/i18n/server';

const TINT: Record<BoutResult, string> = {
  win: 'bg-lime text-charcoal',
  loss: 'bg-fill',
  draw: 'border border-edge text-muted',
  no_contest: 'border border-edge text-muted',
};

/** W on lime, L on gray: the only place a result wears a color. */
export function ResultBadge({
  result,
  className = '',
}: {
  result: BoutResult;
  className?: string;
}) {
  const { letter, label } = useT().parts.resultBadge[result];
  return (
    <span
      title={label}
      className={`grid h-7 min-w-7 shrink-0 place-items-center px-1 text-sm font-bold ${TINT[result]} ${className}`}
    >
      <span aria-hidden="true">{letter}</span>
      <span className="sr-only">{label}</span>
    </span>
  );
}
