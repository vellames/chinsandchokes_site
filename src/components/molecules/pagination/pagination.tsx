import { Link } from '@/components/atoms/link/link';
import { useT } from '@/i18n/server';

export function Pagination({
  page,
  pageCount,
  href,
  labels,
}: {
  page: number;
  pageCount: number;
  href: (page: number) => string;
  /** "Newer" and "Older" unless the list is in another order. */
  labels?: readonly [previous: string, next: string];
}) {
  const t = useT().parts.pagination;
  if (pageCount <= 1) return null;
  const [previous, next] = labels ?? [t.newer, t.older];
  const linkClass = 'chip';
  return (
    <nav aria-label={t.label} className="mt-10 flex items-center justify-between gap-4 ">
      {page > 1 ? (
        <Link href={href(page - 1)} className={linkClass} rel="prev">
          ← {previous}
        </Link>
      ) : (
        <span />
      )}
      <span className="kicker text-muted">{t.pageOf(page, pageCount)}</span>
      {page < pageCount ? (
        <Link href={href(page + 1)} className={linkClass} rel="next">
          {next} →
        </Link>
      ) : (
        <span />
      )}
    </nav>
  );
}
