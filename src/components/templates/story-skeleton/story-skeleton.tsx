import { Bone } from '@/components/atoms/bone/bone';
import { ChipBones, Skeleton, TitleBones } from '@/components/molecules/skeleton/skeleton';

/** The size of a line of an `<h1>` in `headline text-4xl sm:text-6xl`. */
const H1_LINE = 'h-[2.125rem] sm:h-14';

function Headline() {
  return (
    <>
      <Bone part="title" className={H1_LINE} />
      <Bone className={`mt-0.5 w-2/3 ${H1_LINE}`} />
    </>
  );
}

/** A story: a narrow column with the title and the byline, the cover across, then the text. */
export function ArticleSkeleton() {
  return (
    <Skeleton>
      <div className="mx-auto max-w-4xl px-4 pt-12 sm:px-6 sm:pt-16">
        <Bone className="h-5 w-24" />
        <div className="mt-4">
          <Headline />
        </div>
        <Bone className="mt-5 h-8 sm:h-10" />
        <Bone className="mt-1.5 h-8 w-3/4 sm:h-10" />
        <div className="mt-6 flex items-center justify-between gap-5 border-y border-line py-5">
          <Bone className="h-5 w-48" />
          <Bone className="h-11 w-40 max-sm:hidden" />
        </div>
      </div>
      <div className="mx-auto mt-10 max-w-6xl sm:px-6">
        <Bone part="cover" className="aspect-[16/9]" />
      </div>
      <div className="mx-auto mt-12 max-w-3xl px-4 sm:px-6">
        {['', '', 'w-11/12', '', 'w-4/5', 'w-1/2'].map((width, i) => (
          <Bone key={i} part="line" className={`mb-3 h-5 ${width}`} />
        ))}
      </div>
    </Skeleton>
  );
}

/** A fight: the headline and the result next to the two fighters, then the strip and the scorecards. */
export function FightSkeleton() {
  return (
    <Skeleton>
      <div className="mx-auto max-w-6xl px-4 pt-8 sm:px-6 sm:pt-12">
        <Bone className="h-5 w-72 max-w-full" />
        <div className="mt-4 grid gap-x-14 gap-y-9 lg:grid-cols-[2fr_1fr]">
          <div className="flex flex-col justify-between gap-9">
            <div>
              <Headline />
              <Bone className="mt-5 h-7 max-w-2xl" />
              <Bone className="mt-1.5 h-7 w-1/2" />
            </div>
            <div className="card grid divide-line max-sm:divide-y sm:grid-flow-col sm:auto-cols-fr sm:divide-x">
              {[0, 1].map((i) => (
                <div key={i} data-bone="fact" className="p-5">
                  <Bone className="h-5 w-28" />
                  <Bone className="mt-1 h-12 w-40 max-w-full" />
                  <Bone className="mt-1.5 h-6 w-48 max-w-full" />
                </div>
              ))}
            </div>
          </div>
          <div className="grid w-full max-w-sm grid-cols-2 gap-3 self-start">
            {[0, 1].map((i) => (
              <div key={i}>
                <Bone part="photo" className="aspect-[4/5]" />
                <Bone className="mt-2 h-6 w-3/4" />
              </div>
            ))}
          </div>
        </div>
        <ChipBones count={5} className="mt-8" />
      </div>
      <div className="mx-auto max-w-6xl px-4 pt-14 sm:px-6">
        <TitleBones note />
        <Bone className="mt-5 h-40" />
      </div>
      <div className="mx-auto max-w-6xl px-4 pt-14 sm:px-6">
        <TitleBones note />
        <Bone className="mt-5 h-72" />
      </div>
    </Skeleton>
  );
}
