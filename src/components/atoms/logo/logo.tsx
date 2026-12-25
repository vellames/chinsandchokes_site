import Image from 'next/image';
import { Link } from '@/components/atoms/link/link';
import { useT } from '@/i18n/server';
import { site } from '@/lib/site';

export function Logo({ className = 'h-7 w-auto' }: { className?: string }) {
  const t = useT().parts.logo;
  return (
    <Link href="/" aria-label={t.home(site.name)} className="inline-flex shrink-0 items-center">
      <Image
        src="/brand/wordmark.png"
        alt={site.name}
        width={800}
        height={190}
        priority
        className={className}
      />
    </Link>
  );
}
