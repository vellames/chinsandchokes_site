import type { ReactNode } from 'react';
import { Link } from '@/components/atoms/link/link';

/** Small label over a headline, like the section of a story. */
export function Kicker({ children, href }: { children: ReactNode; href?: string }) {
  return href ? (
    <Link href={href} className="link text-sm">
      {children}
    </Link>
  ) : (
    <span className="kicker text-muted">{children}</span>
  );
}
