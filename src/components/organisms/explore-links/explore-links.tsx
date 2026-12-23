import Link from 'next/link';
import type { FighterRef } from '@/modules/fights';
import { FighterThumb, FightThumbs } from '@/components/atoms/fighter-thumb/fighter-thumb';

export interface ExploreLink {
  readonly href: string;
  readonly title: string;
  readonly note: string;
  /** One or two fighters to show beside the text. */
  readonly fighters?: readonly [FighterRef] | readonly [FighterRef, FighterRef];
}

/** The rest of the site seen from this fighter or this fight. */
export function ExploreLinks({ title, links }: { title: string; links: readonly ExploreLink[] }) {
  if (links.length === 0) return null;
  return (
    <section id="explore" className="mx-auto max-w-6xl scroll-mt-28 px-4 pt-14 sm:px-6">
      <h2 className="title">{title}</h2>
      <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {links.map(({ href, title: name, note, fighters }) => (
          <li key={href}>
            <Link
              href={href}
              className="card group flex h-full items-center gap-3.5 p-4 hover:border-edge"
            >
              {fighters?.length === 2 && <FightThumbs fighters={fighters} />}
              {fighters?.length === 1 && <FighterThumb fighter={fighters[0]} />}
              <span className="min-w-0">
                <span className="block font-semibold group-hover:underline">{name}</span>
                <span className="block text-sm text-muted">{note}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
