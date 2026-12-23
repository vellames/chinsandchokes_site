import type { BoutResult } from "@/modules/fights";

const RESULT: Record<BoutResult, { label: string; tint: string }> = {
  win: { label: "Win", tint: "bg-lime text-charcoal" },
  loss: { label: "Loss", tint: "border-2 border-muted text-bone" },
  draw: { label: "Draw", tint: "border border-line text-muted" },
  no_contest: { label: "No contest", tint: "border border-line text-muted" },
};

/** Filled lime for a win, an empty frame for a loss: the difference shows without reading. */
export function ResultBadge({ result, className = "" }: { result: BoutResult; className?: string }) {
  return (
    <span className={`inline-flex min-h-8 min-w-16 items-center justify-center px-2.5 text-sm font-bold ${RESULT[result].tint} ${className}`}>
      {RESULT[result].label}
    </span>
  );
}
