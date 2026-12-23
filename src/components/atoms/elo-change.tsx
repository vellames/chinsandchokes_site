import { rating } from "@/modules/fights";

/** "+120" in lime, "−92" in white. */
export function EloChange({ change, className = "" }: { change: number; className?: string }) {
  return <b className={`tabular-nums ${change > 0 ? "text-lime" : "text-bone"} ${className}`}>{rating.signed(change)}</b>;
}
