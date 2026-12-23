import { describe, expect, it } from 'vitest';
import {
  API_KEY_PREFIX,
  apiKeyFrom,
  generateApiKey,
  hashApiKey,
  isAllowedApiKey,
  parseKeyHashes,
} from './api-key';

describe('api keys', () => {
  it('generates distinct prefixed keys', () => {
    const a = generateApiKey();
    expect(a.startsWith(API_KEY_PREFIX)).toBe(true);
    expect(a).not.toBe(generateApiKey());
  });

  it('accepts a key whose hash is allowed, from either header', () => {
    const key = generateApiKey();
    const hashes = parseKeyHashes(`${hashApiKey('other')}, ${hashApiKey(key).toUpperCase()}`);
    expect(
      isAllowedApiKey(apiKeyFrom(new Headers({ authorization: `Bearer ${key}` })), hashes),
    ).toBe(true);
    expect(isAllowedApiKey(apiKeyFrom(new Headers({ 'x-api-key': key })), hashes)).toBe(true);
  });

  it('rejects missing, wrong and unconfigured keys', () => {
    const hashes = parseKeyHashes(hashApiKey('right'));
    expect(isAllowedApiKey(null, hashes)).toBe(false);
    expect(isAllowedApiKey('wrong', hashes)).toBe(false);
    expect(isAllowedApiKey('right', parseKeyHashes(undefined))).toBe(false);
    expect(isAllowedApiKey('right', parseKeyHashes('not-a-hash'))).toBe(false);
  });
});
