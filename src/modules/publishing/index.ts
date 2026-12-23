import 'server-only';
import { revalidateTag } from 'next/cache';
import { z } from 'zod';
import { type ApiKeyCheck, checkApiKey } from '@/core/api-auth';
import { db } from '@/core/db';
import { NEWS_CACHE_TAG } from '@/modules/news';
import { createPublishingService, type PublishingService } from './application/publishing-service';
import { createArticleSchema, listQuerySchema, updateArticleSchema } from './domain/article-input';
import {
  type ManagedArticle,
  PublishingError,
  type PublishingErrorCode,
} from './domain/managed-article';
import { PrismaPublishingRepository } from './infra/prisma-publishing-repository';

/**
 * Composition root of the publishing API (/api/v1). Reads are never cached (they show drafts);
 * every write refreshes the public pages' cache so the change is live right away.
 */
let instance: PublishingService | undefined;
function publishing(): PublishingService {
  instance ??= createPublishingService({
    repository: new PrismaPublishingRepository(db()),
    clock: () => new Date(),
  });
  return instance;
}

const STATUS: Record<PublishingErrorCode, number> = {
  INVALID: 400,
  NOT_FOUND: 404,
  SLUG_TAKEN: 409,
  UNKNOWN_CATEGORY: 422,
  UNKNOWN_AUTHOR: 422,
};

/** Wraps a route handler: API key check, then maps domain/validation errors to JSON responses. */
export function apiHandler<Args extends unknown[]>(
  run: (request: Request, ...args: Args) => Promise<Response>,
) {
  return async (request: Request, ...args: Args): Promise<Response> => {
    const auth: ApiKeyCheck = checkApiKey(request.headers);
    if (auth === 'disabled') return new Response('Not found', { status: 404 });
    if (auth === 'denied') {
      return Response.json(
        { error: { code: 'UNAUTHORIZED', message: 'Missing or invalid API key.' } },
        { status: 401, headers: { 'WWW-Authenticate': 'Bearer' } },
      );
    }
    try {
      return await run(request, ...args);
    } catch (error) {
      if (error instanceof PublishingError) {
        return Response.json(
          { error: { code: error.code, message: error.message } },
          { status: STATUS[error.code] },
        );
      }
      if (error instanceof z.ZodError) {
        return Response.json(
          {
            error: { code: 'INVALID', message: 'Invalid request.', issues: z.flattenError(error) },
          },
          { status: 400 },
        );
      }
      console.error('publishing API error', error);
      return Response.json(
        { error: { code: 'INTERNAL', message: 'Unexpected error.' } },
        { status: 500 },
      );
    }
  };
}

export async function jsonBody(request: Request): Promise<unknown> {
  try {
    return await request.json();
  } catch {
    throw new PublishingError('INVALID', 'The body must be valid JSON.');
  }
}

/** Expire the public pages now: the next request renders fresh (an unpublished article never lingers). */
function refreshSite() {
  revalidateTag(NEWS_CACHE_TAG, { expire: 0 });
}

/** JSON shape of an article (dates as ISO strings) plus its public URL path. */
function present(article: ManagedArticle) {
  return { ...article, path: `/news/${article.slug}` };
}

export async function listArticles(searchParams: URLSearchParams) {
  const query = listQuerySchema.parse(Object.fromEntries(searchParams));
  const page = await publishing().list(query);
  return { ...page, items: page.items.map(present) };
}

export async function getArticle(slug: string) {
  return present(await publishing().get(slug));
}

export async function createArticle(request: Request) {
  const article = await publishing().create(createArticleSchema.parse(await jsonBody(request)));
  refreshSite();
  return present(article);
}

export async function updateArticle(slug: string, request: Request) {
  const article = await publishing().update(
    slug,
    updateArticleSchema.parse(await jsonBody(request)),
  );
  refreshSite();
  return present(article);
}

export async function deleteArticle(slug: string) {
  await publishing().remove(slug);
  refreshSite();
}

export function listCategories() {
  return publishing().listCategories();
}
