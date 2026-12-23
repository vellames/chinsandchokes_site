import { importFightEvent } from '@/modules/fights';
import { apiHandler, jsonBody } from '@/modules/publishing';

/** PUT /api/v1/fight-events — create or update one finished event. Write-only: the data is licensed, so there is no GET. */
export const PUT = apiHandler(async (request) => {
  return Response.json(await importFightEvent(await jsonBody(request)));
});
