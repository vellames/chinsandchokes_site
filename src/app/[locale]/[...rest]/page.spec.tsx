import { describe, expect, it } from 'vitest';
import { renderServer } from '@/testing/render-server';
import UnknownPage, { generateStaticParams } from './page';

describe('an address with no page', () => {
  it('is not found', async () => {
    await expect(renderServer(<UnknownPage />)).rejects.toThrow();
  });

  it('has one address to build, as every dynamic route needs', () => {
    expect(generateStaticParams()).toEqual([{ rest: ['not-found'] }]);
  });
});
