import type { EloReason } from "@/modules/fights";

/** Chance and weight as numbers, then the sentences that say what they mean. */
export function EloReasonText({ reason, name }: { reason: EloReason; name: string }) {
  return (
    <div className="max-w-3xl">
      <dl className="grid grid-cols-2 gap-x-6 sm:flex sm:gap-x-10">
        <div>
          <dt className="text-sm text-muted">{name}’s chance, by our Elo</dt>
          <dd className="headline mt-1 text-3xl">{Math.round(100 * reason.chance)}%</dd>
        </div>
        <div>
          <dt className="text-sm text-muted">What the result counts for</dt>
          <dd className="headline mt-1 text-3xl">{reason.weight} <span className="text-xl text-muted">of 100</span></dd>
        </div>
      </dl>
      <p className="mt-3 leading-relaxed">{reason.sentences.join(" ")}</p>
    </div>
  );
}
