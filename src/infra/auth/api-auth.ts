import 'server-only';
import { apiKeyFrom, isAllowedApiKey, parseKeyHashes } from './api-key';
import { serverEnv } from '../config/env';

export type ApiKeyCheck = 'ok' | 'denied' | 'disabled';

/** Checks the request's API key against API_KEY_HASHES. "disabled" when no hash is configured. */
export function checkApiKey(headers: Headers): ApiKeyCheck {
  const hashes = parseKeyHashes(serverEnv().API_KEY_HASHES);
  if (hashes.length === 0) return 'disabled';
  return isAllowedApiKey(apiKeyFrom(headers), hashes) ? 'ok' : 'denied';
}
