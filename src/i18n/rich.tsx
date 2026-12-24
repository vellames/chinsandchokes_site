import { Fragment, type ReactNode } from 'react';

const TAG = /<(\w+)>([\s\S]*?)<\/\1>/g;

/**
 * A translated sentence with a link or an emphasis inside: the message marks the words (`<link>here</link>`)
 * and the component says what the mark becomes. The whole sentence stays in one message, so each language
 * can put the link where it belongs.
 */
export function rich(
  text: string,
  tags: Readonly<Record<string, (words: string) => ReactNode>>,
): ReactNode {
  const parts: ReactNode[] = [];
  let from = 0;
  for (const match of text.matchAll(TAG)) {
    const [whole, name = '', words = ''] = match;
    const render = tags[name];
    if (!render) continue;
    parts.push(
      text.slice(from, match.index),
      <Fragment key={match.index}>{render(words)}</Fragment>,
    );
    from = match.index + whole.length;
  }
  parts.push(text.slice(from));
  return parts;
}
