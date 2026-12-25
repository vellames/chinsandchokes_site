import { Link } from '@/components/atoms/link/link';
import type { FighterRef } from '@/modules/fights';
import { FightThumbs } from '@/components/atoms/fighter-thumb/fighter-thumb';

export interface ExploreLink {
  readonly href: string;
  readonly title: string;
  readonly note: string;
  /** Who the link is about, to show beside the text: one fighter, both of a fight or the top of a list. */
  readonly fighters?: readonly FighterRef[];
}

/** The rest of the site seen from this fighter or this fight, as a ruled list. */
export function ExploreLinks({ title, links }: { title: string; links: readonly ExploreLink[] }) {
  if (links.length === 0) return null;
  return (
    <section id="explore" className="mx-auto max-w-6xl scroll-mt-28 px-4 pt-16 sm:px-6">
      <h2 className="title">{title}</h2>
      <ul className="mt-4 grid gap-x-12 border-t-[3px] border-ink md:grid-cols-2">
        {links.map(({ href, title: name, note, fighters }) => (
          <li key={href} className="border-b border-line">
            <Link href={href} className="group flex h-full items-center gap-3.5 py-3.5">
              {fighters && fighters.length > 0 && <FightThumbs fighters={fighters} />}
              <span className="min-w-0">
                <span className="block font-bold group-hover:underline">{name}</span>
                <span className="block text-sm text-muted">{note}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
