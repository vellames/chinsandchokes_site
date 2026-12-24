import { existsSync, readdirSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { countryName, flagUrl } from './flags';

describe('flagUrl', () => {
  it('finds the flag of a country and of the nations of the UK', () => {
    expect(flagUrl('Brazil')).toBe('/flags/br.svg');
    expect(flagUrl('England')).toBe('/flags/gb-eng.svg');
    expect(existsSync('public/flags/gb-eng.svg')).toBe(true);
    expect(readdirSync('public/flags').length).toBeGreaterThan(100);
  });

  it('shows nothing when the country is missing, unknown or two at once', () => {
    expect(flagUrl(null)).toBeNull();
    expect(flagUrl('Atlantis')).toBeNull();
    expect(flagUrl('Japan / South Korea')).toBeNull();
  });
});

describe('countryName', () => {
  it('is the name of the country in the language of the reader', () => {
    expect(countryName('Brazil', 'pt')).toBe('Brasil');
    expect(countryName('Japan', 'ja')).toBe('日本');
    expect(countryName('United States', 'es')).toBe('Estados Unidos');
  });

  it('stays as the data writes it in English and when the country has no code of its own', () => {
    expect(countryName('Brazil', 'en')).toBe('Brazil');
    expect(countryName('England', 'fr')).toBe('England');
    expect(countryName('Atlantis', 'pt')).toBe('Atlantis');
    expect(countryName('Japan / South Korea', 'pt')).toBe('Japan / South Korea');
  });
});
