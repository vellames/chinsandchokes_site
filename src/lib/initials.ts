/** "Petr Yan" to "PY", "Benoit Saint Denis" to "BS": first name and the short name we call the fighter by. */
export function initials({
  name,
  shortName,
}: {
  readonly name: string;
  readonly shortName: string;
}): string {
  const letter = (text: string) => text.match(/\p{L}/u)?.[0]?.toUpperCase() ?? '';
  return name.trim() === shortName.trim() ? letter(name) : letter(name) + letter(shortName);
}
