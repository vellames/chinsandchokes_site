import { rating } from '@/modules/fights';

/** "+120" strong, "−92" soft. The sign says which way, so no color is needed. */
export function EloChange({ change, className = '' }: { change: number; className?: string }) {
  return (
    <span
      className={`whitespace-nowrap tabular-nums ${change > 0 ? 'font-bold' : 'font-semibold text-muted'} ${className}`}
    >
      {rating.signed(change)}
    </span>
  );
}
