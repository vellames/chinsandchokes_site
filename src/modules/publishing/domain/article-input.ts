import { z } from 'zod';

/**
 * What the publishing API accepts. Mirrors the database CHECK constraints so a bad request gets a
 * readable 400 instead of a constraint error.
 */
const slug = z
  .string()
  .trim()
  .max(200)
  .regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, 'lowercase letters, digits and single hyphens');
const text = (max: number) => z.string().trim().min(1).max(max);
const optionalText = (max: number) =>
  z
    .string()
    .trim()
    .max(max)
    .nullable()
    .transform((v) => (v ? v : null));

export const articleStatus = z.enum(['draft', 'published', 'archived']);
export type ArticleStatus = z.infer<typeof articleStatus>;

const sourceSchema = z.object({
  label: text(300),
  url: z
    .url({ protocol: /^https?$/ })
    .nullish()
    .transform((v) => v ?? null),
});

/** A tag by slug (the name is derived from it when the tag does not exist yet) or slug + name. */
const tagSchema = z
  .union([slug, z.object({ slug, name: text(100) })])
  .transform((tag) => (typeof tag === 'string' ? { slug: tag, name: null } : tag));

const coverSchema = z.object({
  url: z.url({ protocol: /^https$/ }),
  alt: text(300),
  credit: optionalText(300)
    .optional()
    .transform((v) => v ?? null),
});

const fields = {
  slug,
  title: text(300),
  dek: text(500),
  body: text(200_000),
  status: articleStatus,
  /** ISO 8601 instant with an offset, e.g. 2026-12-08T23:00:00Z. A future value schedules the article. */
  publishedAt: z.iso
    .datetime({ offset: true })
    .transform((v) => new Date(v))
    .nullable(),
  featured: z.boolean(),
  /** Category slug (must exist; see GET /api/v1/categories). */
  category: slug,
  /** Author slug (must exist) or null. */
  author: slug.nullable(),
  tags: z.array(tagSchema).max(30),
  cover: coverSchema.nullable(),
  youtubeVideoId: z
    .string()
    .regex(/^[A-Za-z0-9_-]{11}$/, 'an 11-character YouTube id')
    .nullable(),
  videoOrientation: z.enum(['landscape', 'portrait']),
  sources: z.array(sourceSchema).max(50),
  seoTitle: optionalText(300),
  seoDescription: optionalText(500),
};

export const createArticleSchema = z
  .object({
    ...fields,
    status: fields.status.default('draft'),
    publishedAt: fields.publishedAt.optional(),
    featured: fields.featured.default(false),
    author: fields.author.optional(),
    tags: fields.tags.default([]),
    cover: fields.cover.optional(),
    youtubeVideoId: fields.youtubeVideoId.optional(),
    videoOrientation: fields.videoOrientation.default('landscape'),
    sources: fields.sources.default([]),
    seoTitle: fields.seoTitle.optional(),
    seoDescription: fields.seoDescription.optional(),
  })
  .strict();

/** Every field optional; only the fields present change. `tags` and `sources` replace the whole list. */
export const updateArticleSchema = z
  .object(fields)
  .partial()
  .strict()
  .refine((patch) => Object.keys(patch).length > 0, 'nothing to update');

export type CreateArticleInput = z.output<typeof createArticleSchema>;
export type UpdateArticleInput = z.output<typeof updateArticleSchema>;

export const listQuerySchema = z.object({
  status: articleStatus.optional(),
  category: slug.optional(),
  tag: slug.optional(),
  /** Case-insensitive match on slug or title. */
  q: z.string().trim().min(1).max(200).optional(),
  limit: z.coerce.number().int().min(1).max(100).default(20),
  offset: z.coerce.number().int().min(0).default(0),
});
export type ListArticlesQuery = z.output<typeof listQuerySchema>;

/** "ufc-334" -> "Ufc 334": a readable default name for a tag created from its slug. */
export function nameFromSlug(value: string): string {
  return value
    .split('-')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}
