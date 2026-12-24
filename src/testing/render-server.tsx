import type { ReactNode } from 'react';
import { prerender } from 'react-dom/static';

/**
 * Renders a route or a server component the way the server does: async components are awaited and
 * every `<Suspense>` is resolved before the HTML comes back. Effects and event handlers do not run;
 * for those, use `render` from Testing Library on the client component itself.
 *
 * An error thrown while rendering (`notFound()` included) rejects, so a spec can expect it.
 * Query the result with `within(container)` or `screen`.
 */
export async function renderServer(element: ReactNode): Promise<HTMLElement> {
  const errors: unknown[] = [];
  const { prelude } = await prerender(element, {
    // Past this many bytes React keeps a fallback in the HTML and swaps the content in with a script, which never
    // runs here: ask for the content in place, whatever the size of the page and of its skeletons.
    progressiveChunkSize: Number.POSITIVE_INFINITY,
    onError: (error) => {
      errors.push(error);
    },
  });
  const html = await new Response(prelude).text();
  if (errors.length > 0) throw errors[0];
  const container = document.createElement('div');
  container.innerHTML = html;
  document.body.append(container);
  return container;
}
