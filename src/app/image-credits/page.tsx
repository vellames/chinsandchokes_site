import type { Metadata } from 'next';
import Link from 'next/link';
import { FighterThumb } from '@/components/atoms/fighter-thumb/fighter-thumb';
import { PhotoSource } from '@/components/molecules/photo-credits/photo-credits';
import { getPicturedFighters } from '@/modules/fights';
import { paths } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Image credits',
  description:
    'The photo behind each fighter drawing on Chins & Chokes, with its author and license.',
  alternates: { canonical: paths.imageCredits() },
};

export default async function ImageCreditsPage() {
  const fighters = await getPicturedFighters();
  return (
    <div className="mx-auto max-w-3xl px-4 pt-12 sm:px-6">
      <h1 className="headline text-4xl sm:text-6xl">Image credits</h1>
      <p className="mt-5 text-lg leading-relaxed text-muted">
        The fighter portraits on this site are drawings, not photos. We make them with AI from
        openly licensed photos, change the clothes and the background, and leave out hats and
        glasses. The photographers and the fighters don&apos;t endorse us.
      </p>
      <p className="mt-4 text-muted">
        When the photo has a Share Alike license (CC BY-SA), our drawing is shared under that same
        license.
      </p>
      <ul className="mt-8">
        {fighters.map(
          (fighter) =>
            fighter.photo && (
              <li
                key={fighter.slug}
                className="flex items-center gap-3.5 border-b border-line py-2.5"
              >
                <FighterThumb fighter={fighter} />
                <span className="min-w-0">
                  <Link
                    href={paths.fighter(fighter.slug)}
                    className="block font-semibold hover:underline"
                  >
                    {fighter.name}
                  </Link>
                  <span className="block text-sm wrap-anywhere text-muted">
                    Photo: <PhotoSource photo={fighter.photo} />
                  </span>
                </span>
              </li>
            ),
        )}
      </ul>
    </div>
  );
}
