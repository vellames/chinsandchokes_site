'use client';

import { useT } from '@/i18n/client';
import { useShare } from '@/lib/use-share';

/** Our goal is a story people send to a friend: native share sheet first, then direct links. */
export function ShareBar({ url, title }: { url: string; title: string }) {
  const t = useT().shareBar;
  const [copied, share] = useShare({ title, url }, url);
  const encodedUrl = encodeURIComponent(url);
  const encodedText = encodeURIComponent(title);

  const link = 'chip !min-h-10 text-sm';
  return (
    <div className="flex flex-wrap items-center gap-2">
      <button type="button" onClick={share} className="btn min-h-10 px-4 text-sm">
        {copied ? t.copied : t.send}
      </button>
      <a
        className={link}
        target="_blank"
        rel="noopener noreferrer"
        href={`https://wa.me/?text=${encodedText}%20${encodedUrl}`}
      >
        WhatsApp
      </a>
      <a
        className={link}
        target="_blank"
        rel="noopener noreferrer"
        href={`https://x.com/intent/post?text=${encodedText}&url=${encodedUrl}`}
      >
        X
      </a>
      <a
        className={link}
        target="_blank"
        rel="noopener noreferrer"
        href={`https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`}
      >
        Facebook
      </a>
    </div>
  );
}
