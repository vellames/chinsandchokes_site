import { Bone } from '@/components/atoms/bone/bone';
import { ChipBones, H1_BONE, Skeleton } from '@/components/molecules/skeleton/skeleton';

/** `ListingPage` while it loads: the title block, then the grid of stories. */
export function ListingSkeleton({ sections = false }: { sections?: boolean }) {
  return (
    <Skeleton className="mx-auto max-w-6xl px-4 pt-12 sm:px-6 sm:pt-16">
      <div className="mb-10">
        <Bone className="h-6 w-24" />
        <Bone part="title" className={`mt-2 w-4/5 sm:w-1/2 ${H1_BONE}`} />
        {sections && <ChipBones count={5} className="mt-7" />}
      </div>
      <div className="grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }, (_, i) => (
          <div key={i} data-bone="story">
            <Bone className="aspect-video" />
            <Bone className="mt-4 h-5 w-20" />
            <Bone className="mt-1 h-6 w-5/6" />
            <Bone className="mt-2 h-4" />
            <Bone className="mt-1.5 h-4 w-2/3" />
          </div>
        ))}
      </div>
    </Skeleton>
  );
}
