import { apiHandler, createArticle, listArticles } from '@/modules/publishing';

/** GET /api/v1/articles?status=&category=&tag=&q=&limit=&offset= — every status, newest first. */
export const GET = apiHandler(async (request) => {
  return Response.json(await listArticles(new URL(request.url).searchParams));
});

/** POST /api/v1/articles — create an article (draft unless `status` says otherwise). */
export const POST = apiHandler(async (request) => {
  const article = await createArticle(request);
  return Response.json(article, {
    status: 201,
    headers: { Location: `/api/v1/articles/${article.slug}` },
  });
});
