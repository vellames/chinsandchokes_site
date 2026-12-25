import { Link } from '@/components/atoms/link/link';
import { Kicker } from '@/components/atoms/kicker/kicker';
import { useT } from '@/i18n/server';
import { FighterSearch } from '@/components/molecules/fighter-search/fighter-search';

export default function NotFound() {
  const t = useT().chrome.notFound;
  return (
    <div className="mx-auto max-w-3xl px-4 py-24 text-center sm:px-6">
      <Kicker>404</Kicker>
      <h1 className="headline mt-4 text-5xl sm:text-7xl">{t.title}</h1>
      <p className="mt-4 text-muted">{t.text}</p>
      <FighterSearch id="lost-search" className="mx-auto mt-10 max-w-md" />
      <Link href="/" className="mt-6 inline-flex min-h-11 items-center link">
        {t.home}
      </Link>
    </div>
  );
}
