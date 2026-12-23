import type { BoutResult } from '@/modules/fights';

const RESULT: Record<BoutResult, { letter: string; label: string; tint: string }> = {
  win: { letter: 'W', label: 'Win', tint: 'bg-lime text-charcoal' },
  loss: { letter: 'L', label: 'Loss', tint: 'bg-fill' },
  draw: { letter: 'D', label: 'Draw', tint: 'border border-edge text-muted' },
  no_contest: { letter: 'NC', label: 'No contest', tint: 'border border-edge text-muted' },
};

/** W on lime, L on gray: the only place a result wears a color. */
export function ResultBadge({
  result,
  className = '',
}: {
  result: BoutResult;
  className?: string;
}) {
  const { letter, label, tint } = RESULT[result];
  return (
    <span
      title={label}
      className={`grid h-7 min-w-7 shrink-0 place-items-center rounded-md px-1 text-sm font-bold ${tint} ${className}`}
    >
      <span aria-hidden="true">{letter}</span>
      <span className="sr-only">{label}</span>
    </span>
  );
}
