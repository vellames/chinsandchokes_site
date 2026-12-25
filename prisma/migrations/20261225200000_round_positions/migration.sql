-- Where each round took place and who was in control there, for a fighter's map and the page of who fights alike.
ALTER TABLE "FightRound" ADD COLUMN "positions" JSONB;
ALTER TABLE "FightRound" ADD CONSTRAINT "FightRound_positions_object"
  CHECK ("positions" IS NULL OR jsonb_typeof("positions") = 'object');
