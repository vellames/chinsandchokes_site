import type { ReactNode } from 'react';
import { Bone } from '@/components/atoms/bone/bone';
import {
  ChipBones,
  H1_BONE,
  RowBones,
  Skeleton,
  TitleBones,
} from '@/components/molecules/skeleton/skeleton';

/** The pages that open with a dark band, each in the shape it has once loaded. */
const SECTION = 'mx-auto max-w-6xl px-4 sm:px-6';

function Band({ className, children }: { className: string; children: ReactNode }) {
  return (
    <div data-theme="dark" className="band overflow-hidden">
      <div className={`${SECTION} ${className}`}>{children}</div>
    </div>
  );
}

function Photo({ className = '' }: { className?: string }) {
  return <Bone part="photo" className={`aspect-[4/5] ${className}`} />;
}

/** A fighter: the tape (`FighterHeader`), the Elo chart and the fights. */
export function FighterSkeleton() {
  const tape = (order: string) => (
    <div className={`grid flex-[1_1_17.5rem] gap-1.5 ${order}`}>
      {[0, 1, 2].map((i) => (
        <Bone key={i} className="slab h-16" />
      ))}
    </div>
  );
  return (
    <Skeleton>
      <Band className="pt-8 pb-9 sm:pt-12">
        <div className="flex flex-col items-center">
          <Bone className="mb-2.5 h-5 w-52 max-w-full" />
          <Bone part="title" className="h-[clamp(3.05rem,8.8vw,7.3rem)] w-4/5 max-w-3xl" />
        </div>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-7">
          {tape('max-lg:order-2')}
          <div className="mb-14 w-56 shrink-0 sm:w-[18.75rem]">
            <Photo />
          </div>
          {tape('max-lg:order-3')}
        </div>
        <div className="mt-10 flex flex-wrap gap-x-2.5 gap-y-1.5">
          {[0, 1, 2, 3, 4].map((i) => (
            <Bone key={i} className="slab h-[4.5rem] flex-[1_1_11.25rem]" />
          ))}
        </div>
        <Bone className="mx-auto mt-4 h-5 w-2/3 max-w-xl" />
        <ChipBones count={5} className="mt-7 justify-center" />
      </Band>
      <div className={`${SECTION} pt-14`}>
        <TitleBones note />
        <Bone className="mt-6 h-72 sm:h-96" />
      </div>
      <div className={`${SECTION} pt-16`}>
        <TitleBones note />
        <div className="mt-5">
          <RowBones rows={6} />
        </div>
      </div>
    </Skeleton>
  );
}

/** A matchup: the two face to face and the bar of the chance (`MatchupHeader`), the gaps and the tape. */
export function MatchupSkeleton() {
  return (
    <Skeleton>
      <Band className="pt-7 pb-9 sm:pt-9 sm:pb-12">
        <div className="flex min-h-11 items-center justify-between gap-x-6">
          <Bone className="h-6 w-56 max-w-[50%]" />
          <Bone className="h-6 w-36" />
        </div>
        <div className="mt-5 grid grid-cols-2 items-center gap-x-4 gap-y-3 [grid-template-areas:'pa_pb'_'na_nb'_'sa_sb'] sm:gap-x-6 lg:mt-8 lg:grid-cols-[minmax(0,1fr)_13rem_auto_13rem_minmax(0,1fr)] lg:gap-y-2.5 lg:[grid-template-areas:'na_pa_vs_pb_nb'_'sa_pa_vs_pb_sb']">
          <Bone
            part="title"
            className="h-[clamp(1.9rem,5.3vw,4.5rem)] w-4/5 self-start [grid-area:na] lg:self-end lg:justify-self-end"
          />
          <Photo className="[grid-area:pa]" />
          <Bone className="h-6 w-3/5 self-start [grid-area:sa] lg:justify-self-end" />
          <Bone className="h-11 w-14 [grid-area:vs] max-lg:hidden" />
          <Bone className="h-[clamp(1.9rem,5.3vw,4.5rem)] w-4/5 self-start [grid-area:nb] max-lg:justify-self-end lg:self-end" />
          <Photo className="[grid-area:pb]" />
          <Bone className="h-6 w-3/5 self-start [grid-area:sb] max-lg:justify-self-end" />
        </div>
        <div className="mt-9 lg:mt-11">
          <Bone className="mx-auto h-6 w-44" />
          <Bone className="mx-auto mt-1.5 h-[clamp(2.1rem,4.7vw,3.75rem)] w-2/3" />
          <div data-bone="bar" className="mt-6 flex gap-1">
            <Bone className="h-[5.25rem] grow-[6]" />
            <Bone className="h-[5.25rem] grow-[4]" />
          </div>
          <Bone className="mx-auto mt-4 h-7 max-w-2xl" />
        </div>
        <ChipBones count={4} className="mt-7 justify-center" />
      </Band>
      <div className={`${SECTION} pt-14`}>
        <TitleBones note />
        <div className="mt-7 grid gap-x-7 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} data-bone="gap" className="border-t-[3px] border-ink pt-3.5">
              <Bone className="h-5 w-24" />
              <Bone className="mt-2 h-11 w-32" />
              <Bone className="mt-2.5 h-12" />
            </div>
          ))}
        </div>
      </div>
      <div className={`${SECTION} pt-14`}>
        <TitleBones note />
        <div className="mt-7 border-t-[3px] border-ink">
          {Array.from({ length: 8 }, (_, i) => (
            <div
              key={i}
              data-bone="row"
              className="flex h-[3.75rem] items-center justify-between gap-4 border-b border-line"
            >
              <Bone className="h-7 w-16" />
              <Bone className="h-5 w-28" />
              <Bone className="h-7 w-16" />
            </div>
          ))}
        </div>
      </div>
    </Skeleton>
  );
}

/** A division's eras: the eras in the band, the years on one line, then one line per No. 1. */
export function EraSkeleton() {
  return (
    <Skeleton>
      <Band className="pt-7 pb-10 sm:pt-9 sm:pb-12">
        <div className="flex items-center justify-between gap-x-6">
          <Bone className="h-6 w-40" />
          <Bone className="h-11 w-36" />
        </div>
        <Bone part="title" className={`mt-6 w-4/5 sm:w-2/3 ${H1_BONE}`} />
        <Bone className="mt-4 h-7 max-w-3xl" />
        <Bone className="mt-1.5 h-7 w-1/2" />
        <div className="mt-8 grid gap-x-6 gap-y-5 sm:grid-cols-2 lg:grid-cols-3">
          {[0, 1, 2].map((i) => (
            <div key={i} className="flex gap-4 border-t-2 border-ink pt-4">
              <Photo className="w-24 shrink-0" />
              <div className="min-w-0 grow">
                <Bone className="h-6 w-28" />
                <Bone className="mt-2 h-7 w-40 max-w-full" />
                <Bone className="mt-2 h-4 w-36" />
                <Bone className="mt-1.5 h-4 w-44 max-w-full" />
              </div>
            </div>
          ))}
        </div>
      </Band>
      <div className={`${SECTION} flex flex-col gap-14 pt-12`}>
        <div>
          <TitleBones note />
          <div className="card mt-5 pt-4 pb-5">
            <Bone className="h-7" />
            <Bone className="mt-1.5 h-4" />
          </div>
        </div>
        <div>
          <TitleBones note />
          <div className="mt-5">
            <RowBones rows={8} />
          </div>
        </div>
      </div>
    </Skeleton>
  );
}

const TALL_BAND = 'pt-10 pb-12 sm:pt-12 sm:pb-14';

/** The closest fights: the closest one with its rounds, judge by judge, then the list. */
export function ClosestSkeleton() {
  return (
    <Skeleton>
      <Band className={TALL_BAND}>
        <Bone part="title" className={`w-4/5 ${H1_BONE}`} />
        <Bone className="mt-5 h-7 max-w-2xl" />
        <div className="mt-9 grid items-center gap-x-12 gap-y-9 lg:grid-cols-2">
          <div>
            <div className="grid grid-cols-2 gap-px">
              <Photo />
              <Photo />
            </div>
            <Bone className="mt-9 h-6 w-4/5" />
          </div>
          <div className="grid gap-5 pt-6">
            {[0, 1, 2, 3].map((i) => (
              <div key={i} data-bone="judge">
                <Bone className="h-6 w-1/2" />
                <Bone className="mt-2 h-11" />
              </div>
            ))}
            <Bone className="mt-1 h-11 w-52" />
          </div>
        </div>
      </Band>
      <div className={`${SECTION} pt-14`}>
        <TitleBones />
        <ChipBones count={4} className="mt-5 mb-6" />
        <RowBones rows={8} />
      </div>
    </Skeleton>
  );
}

/** A ranking of the past: the day, the line of No. 1s and the days around it, then the list. */
export function TimeMachineSkeleton() {
  return (
    <Skeleton>
      <Band className={TALL_BAND}>
        <Bone className="h-5 w-52" />
        <Bone part="title" className={`mt-3 w-4/5 ${H1_BONE}`} />
        <Bone className="mt-5 h-7 max-w-2xl" />
        <Bone className="mt-1.5 h-7 w-1/2 max-w-md" />
        <Bone className="mt-9 h-5 w-64" />
        <Bone part="bar" className="mt-3 h-14" />
        <div className="mt-[4.5rem] flex flex-wrap items-end gap-2">
          <Bone className="h-11 w-36" />
          <Bone className="h-11 w-36" />
          <Bone className="h-11 w-44 sm:ml-4" />
          <Bone className="h-11 w-16" />
        </div>
      </Band>
      <div className={`${SECTION} pt-14`}>
        <TitleBones />
        <Bone className="mt-5 mb-14 h-11 w-40 sm:hidden" />
        <ChipBones count={12} wide className="mt-5 mb-14 max-sm:hidden" />
        <RowBones rows={15} />
      </div>
    </Skeleton>
  );
}

/** From one fighter to another: the two boxes, the chain, then other paths. */
export function PathSkeleton() {
  return (
    <Skeleton>
      <Band className={TALL_BAND}>
        <Bone className="h-5 w-32" />
        <Bone part="title" className={`mt-3 w-4/5 ${H1_BONE}`} />
        <Bone className="mt-5 h-7 max-w-2xl" />
        <div className="mt-8 grid items-end gap-x-4 gap-y-4 sm:grid-cols-[1fr_1fr_auto]">
          {[0, 1].map((i) => (
            <div key={i}>
              <Bone className="mb-1.5 h-5 w-12" />
              <Bone part="field" className="h-12" />
            </div>
          ))}
          <Bone className="h-12 sm:w-40" />
        </div>
        <div className="mt-9 grid gap-x-4 gap-y-3 md:grid-cols-5">
          {[0, 1, 2, 3, 4].map((i) => (
            <div key={i} className="flex gap-4 md:block">
              <Photo className="w-24 shrink-0 md:w-auto" />
              <div className="grow">
                <Bone className="h-6 w-3/4 md:mt-3" />
                <Bone className="mt-2 h-5 w-16" />
                <Bone className="mt-1.5 h-10 w-4/5" />
              </div>
            </div>
          ))}
        </div>
      </Band>
      <div className={`${SECTION} pt-14`}>
        <TitleBones />
        <div className="mt-5">
          <RowBones rows={5} thumb={false} />
        </div>
      </div>
    </Skeleton>
  );
}

/** The fighter of the day: the blurred drawing, the box for a guess, then the numbers of the reader. */
export function DailySkeleton() {
  return (
    <Skeleton>
      <Band className={TALL_BAND}>
        <Bone className="h-5 w-56" />
        <Bone part="title" className={`mt-3 w-4/5 sm:w-1/2 ${H1_BONE}`} />
        <Bone className="mt-5 h-7 max-w-2xl" />
        <div className="mt-8 grid gap-x-12 gap-y-7 md:grid-cols-[minmax(0,21.25rem)_minmax(0,1fr)]">
          <Photo className="max-md:max-w-52" />
          <div>
            <Bone part="field" className="h-12" />
            <Bone className="mt-3 h-5 w-28" />
          </div>
        </div>
      </Band>
      <div className={`${SECTION} pt-14`}>
        <TitleBones />
        <div className="mt-5">
          <RowBones rows={3} thumb={false} />
        </div>
      </div>
    </Skeleton>
  );
}

/** Who fights like a fighter: two drawings side by side, the seven lines, then two columns. */
export function SimilarSkeleton() {
  return (
    <Skeleton>
      <Band className={TALL_BAND}>
        <Bone className="mx-auto h-5 w-64 max-w-full" />
        <Bone part="title" className={`mx-auto mt-3 w-full max-w-3xl ${H1_BONE}`} />
        <div className="mx-auto mt-8 flex max-w-3xl justify-center gap-3 sm:gap-24">
          {[0, 1].map((i) => (
            <Photo key={i} className="min-w-0 max-w-xs flex-1" />
          ))}
        </div>
        <Bone className="mx-auto mt-8 h-14 max-w-xl" />
      </Band>
      <div className={`${SECTION} pt-14`}>
        <TitleBones note />
        <div className="mt-5">
          <RowBones rows={7} thumb={false} />
        </div>
      </div>
    </Skeleton>
  );
}
