'use client';

import { useState } from 'react';

/** The device's share sheet, or else a copy. `copied` is true for two seconds after a copy. */
export function useShare(data: ShareData, copy: string): readonly [boolean, () => Promise<void>] {
  const [copied, setCopied] = useState(false);

  async function share() {
    if (typeof navigator.share === 'function') {
      try {
        await navigator.share(data);
        return;
      } catch {
        // Cancelled or blocked: fall back to copying.
      }
    }
    try {
      await navigator.clipboard.writeText(copy);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard unavailable: nothing is claimed.
    }
  }

  return [copied, share];
}
