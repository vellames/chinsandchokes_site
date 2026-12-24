import type { EloReason } from '@/modules/fights';
import { useT } from '@/i18n/server';

/** The sentences that say why the number moved, then the chance and the weight behind it. */
export function EloReasonText({ reason, name }: { reason: EloReason; name: string }) {
  const t = useT().parts.eloReason;
  return (
    <div className="max-w-3xl">
      <p>{reason.text}</p>
      <dl className="mt-4 grid grid-cols-2 gap-x-6 sm:flex sm:gap-x-10">
        <div>
          <dt className="text-sm text-muted">{t.chance(name)}</dt>
          <dd className="num mt-0.5">{t.chanceValue(Math.round(100 * reason.chance))}</dd>
        </div>
        <div>
          <dt className="text-sm text-muted">{t.weight}</dt>
          <dd className="num mt-0.5">{t.weightValue(reason.weight)}</dd>
        </div>
      </dl>
    </div>
  );
}
