/** What a rendered page tells search engines (`JsonLd`) about one type of thing, or undefined. */
export function structuredData(root: ParentNode, type: string): unknown {
  return [...root.querySelectorAll('script[type="application/ld+json"]')]
    .map((script) => JSON.parse(script.textContent) as { '@type': string })
    .find((data) => data['@type'] === type);
}
