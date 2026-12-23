-- CreateTable
CREATE TABLE "FighterRating" (
    "fighterId" UUID NOT NULL,
    "elo" INTEGER NOT NULL,
    "asOf" DATE NOT NULL,
    "active" BOOLEAN NOT NULL,
    "retired" BOOLEAN NOT NULL DEFAULT false,
    "division" TEXT,
    "divisionRank" INTEGER,
    "poundForPoundRank" INTEGER,
    "createdAt" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "FighterRating_pkey" PRIMARY KEY ("fighterId")
);

-- CreateTable
CREATE TABLE "RatingChange" (
    "fighterId" UUID NOT NULL,
    "fightId" UUID NOT NULL,
    "before" INTEGER NOT NULL,
    "after" INTEGER NOT NULL,
    "createdAt" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "RatingChange_pkey" PRIMARY KEY ("fighterId","fightId")
);

-- CreateIndex
CREATE INDEX "FighterRating_division_divisionRank_idx" ON "FighterRating"("division", "divisionRank");

-- CreateIndex
CREATE INDEX "FighterRating_poundForPoundRank_idx" ON "FighterRating"("poundForPoundRank");

-- CreateIndex
CREATE INDEX "RatingChange_fightId_idx" ON "RatingChange"("fightId");

-- AddForeignKey
ALTER TABLE "FighterRating" ADD CONSTRAINT "FighterRating_fighterId_fkey" FOREIGN KEY ("fighterId") REFERENCES "Fighter"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "RatingChange" ADD CONSTRAINT "RatingChange_fighterId_fkey" FOREIGN KEY ("fighterId") REFERENCES "Fighter"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "RatingChange" ADD CONSTRAINT "RatingChange_fightId_fkey" FOREIGN KEY ("fightId") REFERENCES "Fight"("id") ON DELETE CASCADE ON UPDATE CASCADE;


-- Rules the schema file can't express
ALTER TABLE "FighterRating" ADD CONSTRAINT "FighterRating_ranked_when_active"
  CHECK (("divisionRank" IS NULL) = ("poundForPoundRank" IS NULL) AND ("divisionRank" IS NULL OR ("active" AND "division" IS NOT NULL)));
ALTER TABLE "FighterRating" ADD CONSTRAINT "FighterRating_retired_not_active" CHECK (NOT ("active" AND "retired"));
CREATE TRIGGER "FighterRating_set_updatedAt" BEFORE UPDATE ON "FighterRating" FOR EACH ROW EXECUTE FUNCTION set_updated_at();
CREATE TRIGGER "RatingChange_set_updatedAt"  BEFORE UPDATE ON "RatingChange"  FOR EACH ROW EXECUTE FUNCTION set_updated_at();
ALTER TABLE "FighterRating" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "RatingChange"  ENABLE ROW LEVEL SECURITY;
