import { afterEach } from 'vitest';
import { testLocale } from '@/testing/locale';

afterEach(() => {
  testLocale.reset();
});
