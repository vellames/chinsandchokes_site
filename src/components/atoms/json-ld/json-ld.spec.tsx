import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { JsonLd } from './json-ld';

const script = (container: HTMLElement) =>
  container.querySelector('script[type="application/ld+json"]')?.textContent ?? '';

describe('JsonLd', () => {
  it('writes the data as JSON-LD for search engines', () => {
    const data = { '@type': 'NewsArticle', headline: 'Gane keeps the belt' };

    const { container } = render(<JsonLd data={data} />);

    expect(JSON.parse(script(container))).toEqual(data);
  });

  it('escapes "<" so a title can never close the script tag', () => {
    const data = { headline: '</script><script>alert(1)</script>' };

    const { container } = render(<JsonLd data={data} />);

    expect(script(container)).not.toContain('<');
    expect(script(container)).toContain('\\u003c/script>');
    expect(JSON.parse(script(container))).toEqual(data);
  });
});
