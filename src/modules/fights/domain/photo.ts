import { z } from 'zod';

const text = z.string().trim().min(1).max(200);

/** A picture of a fighter in public/fighters, with the credit of the openly licensed photo it comes from. */
export const photoSchema = z.object({
  url: z.string().regex(/^\/fighters\/[a-z0-9-]+\.webp$/),
  author: text,
  license: text,
  licenseUrl: z.url({ protocol: /^https?$/ }).nullable(),
  sourceUrl: z.url({ protocol: /^https$/ }),
});

export type PhotoImport = z.infer<typeof photoSchema>;
