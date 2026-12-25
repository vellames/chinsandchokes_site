import { importLeagues } from '@/modules/leagues';
import { apiHandler, jsonBody } from '@/modules/publishing';

export const maxDuration = 60;

/** PUT /api/v1/leagues — replace the rankings of the promotions other than the UFC. Write-only, like the other fight data. */
export const PUT = apiHandler(async (request) => {
  return Response.json(await importLeagues(await jsonBody(request)));
});
