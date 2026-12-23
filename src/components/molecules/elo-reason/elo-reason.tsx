import type { EloReason } from '@/modules/fights';

/** The sentences that say why the number moved, then the chance and the weight behind it. */
export function EloReasonText({ reason, name }: { reason: EloReason; name: string }) {
  return (
    <div className="max-w-3xl">
      <p>{reason.sentences.join(' ')}</p>
      <dl className="mt-4 grid grid-cols-2 gap-x-6 sm:flex sm:gap-x-10">
        <div>
          <dt className="text-sm text-muted">{name}’s chance, by our Elo</dt>
          <dd className="mt-0.5 text-lg font-bold">{Math.round(100 * reason.chance)}%</dd>
        </div>
        <div>
          <dt className="text-sm text-muted">What the result counts for</dt>
          <dd className="mt-0.5 text-lg font-bold">{reason.weight} of 100</dd>
        </div>
      </dl>
    </div>
  );
}
