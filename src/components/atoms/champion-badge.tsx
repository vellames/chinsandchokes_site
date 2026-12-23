/** A "C" next to the name of a current UFC champion. */
export function ChampionBadge({ className = "" }: { className?: string }) {
  return (
    <span
      title="UFC champion"
      className={`inline-flex size-[1.35em] shrink-0 items-center justify-center bg-lime align-middle font-sans text-[0.55em] font-bold not-italic leading-none text-charcoal ${className}`}
    >
      <span aria-hidden="true">C</span>
      <span className="sr-only"> (UFC champion)</span>
    </span>
  );
}
