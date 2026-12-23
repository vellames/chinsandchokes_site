import { beforeEach, describe, expect, it, vi } from 'vitest';
import { serverEnv } from '../config/env';
import { checkApiKey } from './api-auth';
import { hashApiKey } from './api-key';

vi.mock('../config/env', () => ({ serverEnv: vi.fn() }));

const KEY = 'cc_live_the-right-key';

const configure = (hashes?: string) => {
  vi.mocked(serverEnv).mockReturnValue({
    databaseUrl: 'postgres://localhost/test',
    API_KEY_HASHES: hashes,
  });
};

describe('checkApiKey', () => {
  beforeEach(() => {
    configure(`${hashApiKey('an-older-key')},${hashApiKey(KEY)}`);
  });

  it('lets in a key whose hash is configured, as a bearer token', () => {
    expect(checkApiKey(new Headers({ authorization: `Bearer ${KEY}` }))).toBe('ok');
  });

  it('lets in the same key sent as X-API-Key', () => {
    expect(checkApiKey(new Headers({ 'x-api-key': KEY }))).toBe('ok');
  });

  it('denies a request with no key', () => {
    expect(checkApiKey(new Headers())).toBe('denied');
  });

  it('denies a key whose hash is not configured', () => {
    expect(checkApiKey(new Headers({ authorization: 'Bearer cc_live_another-key' }))).toBe(
      'denied',
    );
  });

  it('is disabled while no hash is configured', () => {
    configure(undefined);

    expect(checkApiKey(new Headers({ authorization: `Bearer ${KEY}` }))).toBe('disabled');
  });

  it('is disabled when what is configured is not a hash', () => {
    configure('not-a-hash, ');

    expect(checkApiKey(new Headers({ authorization: `Bearer ${KEY}` }))).toBe('disabled');
  });
});
