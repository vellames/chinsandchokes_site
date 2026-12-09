import { apiHandler, deleteArticle, getArticle, updateArticle } from "@/modules/publishing";

type Context = RouteContext<"/api/v1/articles/[slug]">;

/** GET /api/v1/articles/:slug — one article, any status. */
export const GET = apiHandler(async (_request, context: Context) => {
  const { slug } = await context.params;
  return Response.json(await getArticle(slug));
});

/** PATCH /api/v1/articles/:slug — change only the fields sent (`tags`/`sources` replace the list). */
export const PATCH = apiHandler(async (request, context: Context) => {
  const { slug } = await context.params;
  return Response.json(await updateArticle(slug, request));
});

/** DELETE /api/v1/articles/:slug — removes the article for good (use status "archived" to hide it). */
export const DELETE = apiHandler(async (_request, context: Context) => {
  const { slug } = await context.params;
  await deleteArticle(slug);
  return new Response(null, { status: 204 });
});
