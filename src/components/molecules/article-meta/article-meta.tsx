import { useLocale, useT } from '@/i18n/server';
import { formatDate } from '@/lib/dates';

export function ArticleMeta({
  publishedAt,
  readingMinutes,
  authorName,
  className = '',
}: {
  publishedAt: Date;
  readingMinutes: number;
  authorName?: string | null;
  className?: string;
}) {
  const t = useT().parts.articleMeta;
  const locale = useLocale();
  return (
    <p className={`flex flex-wrap items-center gap-x-2 text-sm text-muted ${className}`}>
      {authorName && (
        <>
          <span className="font-medium text-ink">{authorName}</span>
          <span aria-hidden>·</span>
        </>
      )}
      <time dateTime={publishedAt.toISOString()}>{formatDate(publishedAt, locale)}</time>
      <span aria-hidden>·</span>
      <span>{t.minRead(readingMinutes)}</span>
    </p>
  );
}
