import Link from "next/link";

/** A row of links to sibling lists, with the open one filled. */
export function ChipLinks({ label, links, current }: { label: string; links: readonly { href: string; label: string }[]; current?: string }) {
  return (
    <nav aria-label={label}>
      <ul className="flex flex-wrap gap-2">
        {links.map((link) => {
          const on = link.href === current;
          return (
            <li key={link.href}>
              <Link
                href={link.href}
                aria-current={on ? "page" : undefined}
                className={`flex min-h-11 items-center border px-3.5 text-[0.95rem] font-semibold ${on ? "border-lime bg-lime text-charcoal" : "border-muted/50 text-bone hover:border-lime"}`}
              >
                {link.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
