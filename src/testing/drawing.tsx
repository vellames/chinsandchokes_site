import { render } from '@testing-library/react';
import type { ReactElement } from 'react';

/**
 * Stands in for `ImageResponse` of next/og: keeps what it was asked to draw, so a spec can read it as HTML.
 *
 *     vi.mock('next/og', async () => ({ ImageResponse: (await import('@/testing/drawing')).Drawing }));
 */
export class Drawing {
  constructor(readonly element: ReactElement) {}
}

/** Puts the picture an `opengraph-image.tsx` returned in the document. */
export function show(image: unknown) {
  if (!(image instanceof Drawing)) throw new Error('not drawn with next/og');
  return render(image.element);
}
