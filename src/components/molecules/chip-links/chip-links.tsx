import { Link } from '@/components/atoms/link/link';

/** A row of links to sibling lists, with the open one filled. */
export function ChipLinks({
  label,
  links,
  current,
}: {
  label: string;
  links: readonly { href: string; label: string }[];
  current?: string;
}) {
  return (
    <nav aria-label={label}>
      <ul className="flex flex-wrap gap-2">
        {links.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              aria-current={link.href === current ? 'page' : undefined}
              className="chip"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
