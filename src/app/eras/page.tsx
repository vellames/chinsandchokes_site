import type { Metadata } from 'next';
import Link from 'next/link';
import { FighterThumb } from '@/components/atoms/fighter-thumb/fighter-thumb';
import { eras as era, getEras } from '@/modules/fights';
import { paths } from '@/lib/site';

export const metadata: Metadata = {
  title: 'UFC eras by Elo: who ruled each division, year by year',
  description:
    'The No. 1 of our Elo at the end of every year, next to who had won the last title fight. See who stayed on top the longest in each UFC division.',
  alternates: { canonical: paths.eras() },
};

export default async function ErasPage() {
  const eras = await getEras();
  return (
    <div className="mx-auto max-w-6xl px-4 pt-12 sm:px-6">
      <h1 className="headline text-4xl sm:text-6xl">Who ruled each division?</h1>
      <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">
        A title fight says who won one night. Our Elo says who had the best results. Most years the
        same name is on both. Pick a division to see the years it wasn&apos;t.
      </p>
      {eras.length === 0 ? (
        <p className="mt-10 border-t border-line py-8 text-muted">
          The eras show up here after the first ratings update.
        </p>
      ) : (
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {eras.map(({ slug, name, longest }) => (
            <li key={slug}>
              <Link
                href={paths.era(slug)}
                className="card group flex h-full items-center gap-3.5 p-4 hover:border-edge"
              >
                {longest && <FighterThumb fighter={longest.fighter} />}
                <span className="min-w-0">
                  <span className="subtitle block group-hover:underline">{name}</span>
                  {longest && (
                    <span className="block text-sm text-muted">
                      <span className="font-semibold text-ink">{longest.fighter.name}</span>:{' '}
                      {era.reignText(longest)}
                    </span>
                  )}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
