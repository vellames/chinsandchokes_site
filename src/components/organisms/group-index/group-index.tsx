import { Link } from '@/components/atoms/link/link';
import { formatNumber } from '@/core/format';
import { useLocale, useT } from '@/i18n/server';

/** Every country or team with a page, in alphabetical order. */
export function GroupIndex({
  title,
  items,
}: {
  title: string;
  items: readonly { href: string; name: string; size: number }[];
}) {
  const t = useT().fightParts.groupIndex;
  const locale = useLocale();
  return (
    <section id="all" className="mt-16 scroll-mt-32">
      <h2 className="title">{title}</h2>
      <p className="mt-2 mb-5 text-muted">{t.intro}</p>
      <ul className="columns-2 gap-x-8 sm:columns-3 lg:columns-4">
        {items.map(({ href, name, size }) => (
          <li key={href} className="break-inside-avoid">
            <Link
              href={href}
              className="flex min-h-11 items-center justify-between gap-3 border-b border-line py-2 hover:underline"
            >
              <span className="min-w-0 [overflow-wrap:anywhere]">{name}</span>
              <span className="text-sm text-muted tabular-nums">{formatNumber(size, locale)}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
