import { createHash, randomBytes, timingSafeEqual } from 'node:crypto';

/**
 * API keys for the publishing API. The server only knows their SHA-256 hashes (env
 * `API_KEY_HASHES`, comma-separated), so a leaked environment does not leak a usable key.
 * Several hashes can be active at once, which lets a key be rotated without downtime.
 */
export const API_KEY_PREFIX = 'cc_live_';

export function hashApiKey(key: string): string {
  return createHash('sha256').update(key).digest('hex');
}

/** A new random key (prefix + 43 base64url characters, 256 bits). */
export function generateApiKey(): string {
  return API_KEY_PREFIX + randomBytes(32).toString('base64url');
}

/** Reads the key from `Authorization: Bearer <key>` or `X-API-Key: <key>`. */
export function apiKeyFrom(headers: Headers): string | null {
  const bearer = headers.get('authorization')?.match(/^Bearer\s+(\S+)\s*$/i)?.[1];
  const key = bearer ?? headers.get('x-api-key')?.trim();
  return key ? key : null;
}

export function parseKeyHashes(value: string | undefined): string[] {
  return (value ?? '')
    .split(',')
    .map((hash) => hash.trim().toLowerCase())
    .filter((hash) => /^[0-9a-f]{64}$/.test(hash));
}

/** True when the key's hash matches one of the allowed hashes (constant-time per comparison). */
export function isAllowedApiKey(key: string | null, allowedHashes: readonly string[]): boolean {
  if (!key) return false;
  const given = Buffer.from(hashApiKey(key), 'hex');
  let allowed = false;
  for (const hash of allowedHashes) {
    if (timingSafeEqual(given, Buffer.from(hash, 'hex'))) allowed = true;
  }
  return allowed;
}
