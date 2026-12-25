import { Bone } from '@/components/atoms/bone/bone';
import {
  ChipBones,
  FactBones,
  FightCardBones,
  HeadBones,
  RowBones,
  Skeleton,
  TitleBones,
} from '@/components/molecules/skeleton/skeleton';

/** The pages that are a title over ruled tables, each in the shape it has once loaded. */
const PAGE = 'mx-auto max-w-6xl px-4 pt-12 sm:px-6';

/** One ranking: the list picker, then the table. */
export function RankingSkeleton() {
  return (
    <Skeleton className={PAGE}>
      <HeadBones crumb lines={1} />
      <ChipBones count={13} wide className="mt-8 mb-10" />
      <RowBones rows={15} head />
    </Skeleton>
  );
}

/** A promotion: the other ones, the note about the margin, then a table per division. */
export function LeagueSkeleton() {
  return (
    <Skeleton className={PAGE}>
      <HeadBones crumb lines={3} />
      <ChipBones count={4} className="mt-8" />
      <Bone className="mt-10 h-12 max-w-2xl" />
      <div className="mt-10 grid gap-x-12 gap-y-14 md:grid-cols-2">
        {[0, 1, 2, 3].map((table) => (
          <div key={table}>
            <Bone className="mb-3 h-9 w-48" />
            <RowBones rows={10} head />
          </div>
        ))}
      </div>
    </Skeleton>
  );
}

/** One event: its fights as cards. */
export function EventSkeleton() {
  return (
    <Skeleton className={PAGE}>
      <div className="mb-10">
        <HeadBones crumb />
      </div>
      <FightCardBones count={8} />
    </Skeleton>
  );
}

/** The events of a year, then the other years. */
export function YearSkeleton() {
  return (
    <Skeleton className={PAGE}>
      <HeadBones crumb />
      <div className="mt-12">
        <TitleBones />
        <div className="mt-5">
          <RowBones rows={16} columns={2} thumb={false} />
        </div>
      </div>
      <div className="mt-16">
        <TitleBones />
        <ChipBones count={8} className="mt-5" />
      </div>
    </Skeleton>
  );
}

/** One judge: three numbers, then the split cards. */
export function JudgeSkeleton() {
  return (
    <Skeleton className="mx-auto max-w-4xl px-4 pt-12 sm:px-6">
      <HeadBones crumb lines={2} />
      <div className="mt-10">
        <FactBones count={3} />
        <Bone className="mt-4 h-10 max-w-2xl" />
      </div>
      <div className="mt-14">
        <TitleBones note />
        <div className="mt-5">
          <RowBones rows={6} />
        </div>
      </div>
    </Skeleton>
  );
}

/** One country or team: its numbers, then men and women side by side. */
export function GroupSkeleton() {
  return (
    <Skeleton className={PAGE}>
      <HeadBones crumb />
      <div className="mt-7 grid grid-cols-2 gap-px overflow-hidden border border-line bg-line sm:grid-flow-col sm:auto-cols-fr sm:grid-cols-none">
        {Array.from({ length: 4 }, (_, i) => (
          <div key={i} data-bone="fact" className="bg-card p-4 sm:p-5">
            <Bone className="h-9 w-20 sm:h-12" />
            <Bone className="mt-1 h-5" />
          </div>
        ))}
      </div>
      <div className="mt-14">
        <TitleBones note />
        <div className="mt-6 grid items-start gap-x-14 gap-y-10 lg:grid-cols-2">
          {[0, 1].map((list) => (
            <div key={list}>
              <Bone className="mb-4 h-6 w-28" />
              <RowBones rows={6} />
            </div>
          ))}
        </div>
      </div>
    </Skeleton>
  );
}
