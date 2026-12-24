import { rating } from '@/modules/fights';

/** "+120" on lime, "−92" in an outline. The sign says which way, so the color is only an echo. */
export function EloChange({
  change,
  className = 'text-[0.9375rem]',
}: {
  change: number;
  className?: string;
}) {
  return (
    <span
      className={`inline-block px-1.5 py-0.5 text-center whitespace-nowrap tabular-nums ${change > 0 ? 'bg-lime font-bold text-charcoal' : 'border border-edge font-semibold text-muted'} ${className}`}
    >
      {rating.signed(change)}
    </span>
  );
}
