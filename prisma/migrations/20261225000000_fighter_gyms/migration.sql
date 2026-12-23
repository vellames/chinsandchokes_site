-- Where each fighter trained over the years, to show the team on the night of each fight.
ALTER TABLE "Fighter" ADD COLUMN "gyms" JSONB NOT NULL DEFAULT '[]';
ALTER TABLE "Fighter" ADD CONSTRAINT "Fighter_gyms_array" CHECK (jsonb_typeof("gyms") = 'array');
