'use client';

import { useState } from 'react';
import { useT } from '@/i18n/client';

/** Our goal is a story people send to a friend: native share sheet first, then direct links. */
export function ShareBar({ url, title }: { url: string; title: string }) {
  const t = useT().shareBar;
  const [copied, setCopied] = useState(false);
  const encodedUrl = encodeURIComponent(url);
  const encodedText = encodeURIComponent(title);

  async function share() {
    if (typeof navigator.share === 'function') {
      try {
        await navigator.share({ title, url });
        return;
      } catch {
        // Cancelled or blocked: fall back to copying the link.
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard unavailable: the direct links below still work.
    }
  }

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
