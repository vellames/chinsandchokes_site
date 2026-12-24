import Link from 'next/link';
import { Kicker } from '@/components/atoms/kicker/kicker';
import { FighterSearch } from '@/components/molecules/fighter-search/fighter-search';

export default function NotFound() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-24 text-center sm:px-6">
      <Kicker>404</Kicker>
      <h1 className="headline mt-4 text-5xl sm:text-7xl">Tapped out</h1>
      <p className="mt-4 text-muted">This page doesn&apos;t exist, or the story was taken down.</p>
      <FighterSearch id="lost-search" className="mx-auto mt-10 max-w-md" />
      <Link href="/" className="mt-6 inline-flex min-h-11 items-center link">
        Back to the front page
      </Link>
    </div>
  );
}
