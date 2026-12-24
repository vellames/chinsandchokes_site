'use client';

import { useT } from '@/i18n/client';

export default function ErrorPage({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const t = useT().error;
  return (
    <div className="mx-auto max-w-3xl px-4 py-24 text-center sm:px-6">
      <p className="kicker text-muted">{t.kicker}</p>
      <h1 className="headline mt-4 text-5xl sm:text-7xl text-ink">{t.title}</h1>
      <p className="mt-4 text-muted">{t.text}</p>
      <button type="button" onClick={reset} className="kicker mt-10 btn px-6 py-4">
        {t.retry}
      </button>
    </div>
  );
}
