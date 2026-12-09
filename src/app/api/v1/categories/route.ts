import { apiHandler, listCategories } from "@/modules/publishing";

/** GET /api/v1/categories — the slugs an article's `category` can take. */
export const GET = apiHandler(async () => {
  return Response.json({ items: await listCategories() });
});
