import { Link } from '@/components/atoms/link/link';

/** One choice of many siblings in a small space: the open one shows, the rest drop down. No script: it is a `<details>`. */
export function LinkMenu({
  label,
  links,
  current,
  compact = false,
}: {
  label: string;
  links: readonly { href: string; label: string }[];
  current: string;
  /** The label goes inside the button, to stand in a row of chips. */
  compact?: boolean;
}) {
  const open = links.find((link) => link.href === current);
  return (
    <nav aria-label={label} className="flex items-center gap-3">
      {!compact && (
        <span aria-hidden="true" className="text-sm text-muted">
          {label}
        </span>
      )}
      <details className="group relative">
        <summary
          aria-current={compact && open ? 'true' : undefined}
          className="chip list-none gap-3 [&::-webkit-details-marker]:hidden"
        >
          <span>{open?.label ?? label}</span>
          <svg aria-hidden="true" viewBox="0 0 12 8" className="w-3 group-open:rotate-180">
            <path d="M1 1l5 5 5-5" fill="none" stroke="currentColor" strokeWidth="2" />
          </svg>
        </summary>
        <ul
          className={`absolute right-0 z-10 mt-1 max-h-80 w-max min-w-full border border-edge overflow-y-auto bg-card py-1 ${compact ? 'left-0 right-auto' : 'max-sm:left-0 max-sm:right-auto'}`}
        >
          {links.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                aria-current={link.href === current ? 'page' : undefined}
                className="flex min-h-11 items-center px-4 hover:bg-fill aria-[current=page]:font-bold"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </details>
    </nav>
  );
}
