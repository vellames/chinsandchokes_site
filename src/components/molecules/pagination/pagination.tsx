import Link from 'next/link';

export function Pagination({
  page,
  pageCount,
  href,
  labels: [previous, next] = ['Newer', 'Older'],
}: {
  page: number;
  pageCount: number;
  href: (page: number) => string;
  labels?: readonly [previous: string, next: string];
}) {
  if (pageCount <= 1) return null;
  const linkClass = 'chip';
  return (
    <nav aria-label="Pagination" className="mt-10 flex items-center justify-between gap-4 ">
      {page > 1 ? (
        <Link href={href(page - 1)} className={linkClass} rel="prev">
          ← {previous}
        </Link>
      ) : (
        <span />
      )}
      <span className="kicker text-muted">
        Page {page} of {pageCount}
      </span>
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
