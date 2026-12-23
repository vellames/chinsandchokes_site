-- Why a fight moved the Elo. The table is emptied first: every import fills it again.
DELETE FROM "RatingChange";
ALTER TABLE "RatingChange" ADD COLUMN "number" INTEGER NOT NULL,
ADD COLUMN "weight" INTEGER,
ADD COLUMN "winnerAhead" BOOLEAN,
ADD COLUMN "passed" BOOLEAN NOT NULL DEFAULT false;

-- CreateTable
CREATE TABLE "OfficialRank" (
    "fighterId" UUID NOT NULL,
    "division" TEXT NOT NULL,
    "rank" INTEGER NOT NULL,
    "asOf" DATE NOT NULL,
    "createdAt" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "OfficialRank_pkey" PRIMARY KEY ("fighterId","division")
);

-- CreateIndex
CREATE UNIQUE INDEX "OfficialRank_division_rank_key" ON "OfficialRank"("division", "rank");

-- CreateIndex
CREATE INDEX "RatingChange_after_idx" ON "RatingChange"("after" DESC);

-- AddForeignKey
ALTER TABLE "OfficialRank" ADD CONSTRAINT "OfficialRank_fighterId_fkey" FOREIGN KEY ("fighterId") REFERENCES "Fighter"("id") ON DELETE CASCADE ON UPDATE CASCADE;


-- Rules the schema file can't express
ALTER TABLE "RatingChange" ADD CONSTRAINT "RatingChange_number_positive" CHECK ("number" > 0);
ALTER TABLE "RatingChange" ADD CONSTRAINT "RatingChange_weight_percent" CHECK ("weight" BETWEEN 0 AND 100);
ALTER TABLE "OfficialRank" ADD CONSTRAINT "OfficialRank_rank_not_negative" CHECK ("rank" >= 0);
CREATE TRIGGER "OfficialRank_set_updatedAt" BEFORE UPDATE ON "OfficialRank" FOR EACH ROW EXECUTE FUNCTION set_updated_at();
ALTER TABLE "OfficialRank" ENABLE ROW LEVEL SECURITY;
