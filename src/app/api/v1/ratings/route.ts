import { importFighterRatings } from "@/modules/fights";
import { apiHandler, jsonBody } from "@/modules/publishing";

export const maxDuration = 60;

/** PUT /api/v1/ratings — replace every fighter's Elo, ranks and Elo history. Write-only, like the other fight data. */
export const PUT = apiHandler(async (request) => {
  return Response.json(await importFighterRatings(await jsonBody(request)));
});
