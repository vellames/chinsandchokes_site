import { importFighterProfiles } from "@/modules/fights";
import { apiHandler, jsonBody } from "@/modules/publishing";

/** PUT /api/v1/fighters — update up to 100 fighter profiles. Write-only: the data is licensed, so there is no GET. */
export const PUT = apiHandler(async (request) => {
  return Response.json(await importFighterProfiles(await jsonBody(request)));
});
