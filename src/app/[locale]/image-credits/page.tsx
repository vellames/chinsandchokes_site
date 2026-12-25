import type { Metadata } from 'next';
import { Link } from '@/components/atoms/link/link';
import { FighterThumb } from '@/components/atoms/fighter-thumb/fighter-thumb';
import { PhotoSource } from '@/components/molecules/photo-credits/photo-credits';
import { getPicturedFighters, hasCredit } from '@/modules/fights';
import { rich } from '@/i18n/rich';
import { getT } from '@/i18n/server';
import { pageAlternates } from '@/lib/alternates';
import { paths } from '@/lib/site';

export async function generateMetadata(): Promise<Metadata> {
  const t = (await getT()).imageCredits;
  return { title: t.title, ...t.meta, alternates: await pageAlternates(paths.imageCredits()) };
}

export default async function ImageCreditsPage() {
  const fighters = await getPicturedFighters();
  const t = (await getT()).imageCredits;
  return (
    <div className="mx-auto max-w-3xl px-4 pt-12 sm:px-6">
      <h1 className="headline text-5xl sm:text-7xl">{t.title}</h1>
      <p className="mt-5 text-lg leading-relaxed text-muted">{t.intro}</p>
      <p className="mt-4 text-muted">{t.shareAlike}</p>
      <ul className="mt-8">
        {fighters.map((fighter) => {
          const { photo } = fighter;
          return (
            photo &&
            hasCredit(photo) && (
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
                    {rich(t.photo, { source: () => <PhotoSource photo={photo} /> })}
                  </span>
                </span>
              </li>
            )
          );
        })}
      </ul>
    </div>
  );
}
