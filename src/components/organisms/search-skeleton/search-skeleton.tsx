import { useT } from '@/i18n/server';
import { Bone } from '@/components/atoms/bone/bone';
import {
  ChipBones,
  FightCardBones,
  RowBones,
  Skeleton,
  TitleBones,
} from '@/components/molecules/skeleton/skeleton';

/** The parts of a page that wait for what the reader searched, while the rest of the page is already there. */

function Field({ className = '', height = 'h-11' }: { className?: string; height?: string }) {
  return (
    <div className={className}>
      <Bone className="mb-1.5 h-5 w-28" />
      <Bone part="field" className={height} />
    </div>
  );
}

/** `/fights`: the card's name next to the search box, the filters, then the fights. */
export function FightBrowserSkeleton() {
  const t = useT().profileParts.searchSkeleton;
  return (
    <Skeleton label={t.fights}>
      <div className="flex flex-wrap items-end justify-between gap-5">
        <div>
          <Bone className="h-6 w-32" />
          <Bone className="mt-0.5 h-[1.875rem] w-72 max-w-full sm:h-10" />
        </div>
        <div className="flex w-full items-end gap-2 sm:w-auto">
          <Field className="grow sm:w-64" />
          <Bone className="h-11 w-24" />
        </div>
      </div>
      <ChipBones count={4} className="my-6" />
      <FightCardBones count={8} />
    </Skeleton>
  );
}

/** `/fighters`: the search box, a chip per letter, the count and the list. */
export function FighterResultsSkeleton() {
  const t = useT().profileParts.searchSkeleton;
  return (
    <Skeleton label={t.fighters}>
      <div className="flex max-w-xl items-end gap-2">
        <Field className="grow" />
        <Bone className="h-11 w-24" />
      </div>
      <div className="mt-6 flex flex-wrap gap-1.5">
        {Array.from({ length: 26 }, (_, i) => (
          <Bone key={i} part="chip" className="size-11" />
        ))}
      </div>
      <div className="mt-12 mb-5">
        <TitleBones />
      </div>
      <RowBones rows={12} columns={2} />
    </Skeleton>
  );
}

/** `/compare`: the two boxes, then our No. 1 against our No. 2 of each division. */
export function MatchupPickerSkeleton() {
  return (
    <Skeleton>
      <div className="grid items-end gap-x-4 gap-y-4 sm:grid-cols-[1fr_1fr_auto]">
        <Field height="h-12" />
        <Field height="h-12" />
        <Bone className="h-12 sm:w-32" />
      </div>
      <div className="mt-16">
        <TitleBones />
        <div className="mt-5">
          <RowBones rows={8} columns={2} />
        </div>
      </div>
    </Skeleton>
  );
}
