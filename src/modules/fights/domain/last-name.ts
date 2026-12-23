const PARTICLES = new Set([
  'da',
  'das',
  'de',
  'del',
  'della',
  'der',
  'di',
  'do',
  'dos',
  'du',
  'la',
  'le',
  'saint',
  'st.',
  'te',
  'van',
  'von',
]);
const SUFFIXES = new Set(['jr.', 'jr', 'sr.', 'sr', 'ii', 'iii']);

/** Short name of someone who isn't in our database: "Cia Costa" to "Costa", "Ana dos Reis" to "dos Reis", "Al Fox Jr." to "Fox Jr." */
export function lastName(name: string): string {
  const words = name.trim().split(/\s+/);
  const end = words.length - 1;
  const particle = words.findIndex(
    (word, i) => i > 0 && i < end && PARTICLES.has(word.toLowerCase()),
  );
  if (particle > 0) return words.slice(particle).join(' ');
  return words
    .slice(SUFFIXES.has(words[end]?.toLowerCase() ?? '') ? Math.max(0, end - 1) : end)
    .join(' ');
}
