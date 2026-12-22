-- CreateEnum
CREATE TYPE "BoutResult" AS ENUM ('win', 'loss', 'draw', 'no_contest');

-- CreateEnum
CREATE TYPE "BoutMethod" AS ENUM ('decision', 'ko_tko', 'submission', 'dq');

-- AlterTable
ALTER TABLE "Fighter" ADD COLUMN     "birthDate" DATE,
ADD COLUMN     "country" TEXT,
ADD COLUMN     "heightInches" DOUBLE PRECISION,
ADD COLUMN     "nickname" TEXT,
ADD COLUMN     "reachInches" DOUBLE PRECISION,
ADD COLUMN     "recordDate" DATE,
ADD COLUMN     "recordDraws" INTEGER,
ADD COLUMN     "recordLosses" INTEGER,
ADD COLUMN     "recordNoContests" INTEGER,
ADD COLUMN     "recordWins" INTEGER,
ADD COLUMN     "stance" TEXT,
ADD COLUMN     "team" TEXT;

-- AlterTable
ALTER TABLE "FightRound" ALTER COLUMN "seconds" DROP NOT NULL;

-- CreateTable
CREATE TABLE "Promotion" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "slug" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "shortName" TEXT NOT NULL,
    "createdAt" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Promotion_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "CareerBout" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "fighterId" UUID NOT NULL,
    "date" DATE NOT NULL,
    "opponentName" TEXT NOT NULL,
    "opponentId" UUID,
    "eventName" TEXT,
    "result" "BoutResult" NOT NULL,
    "method" "BoutMethod",
    "endRound" INTEGER,
    "endSecond" INTEGER,
    "createdAt" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "CareerBout_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Promotion_slug_key" ON "Promotion"("slug");

-- Every event so far is a UFC card.
INSERT INTO "Promotion" ("slug", "name", "shortName") VALUES ('ufc', 'UFC', 'UFC');
ALTER TABLE "FightEvent" ADD COLUMN "promotionId" UUID;
UPDATE "FightEvent" SET "promotionId" = (SELECT "id" FROM "Promotion" WHERE "slug" = 'ufc');
ALTER TABLE "FightEvent" ALTER COLUMN "promotionId" SET NOT NULL;

-- CreateIndex
CREATE INDEX "CareerBout_fighterId_date_idx" ON "CareerBout"("fighterId", "date" DESC);

-- CreateIndex
CREATE INDEX "CareerBout_opponentId_idx" ON "CareerBout"("opponentId");

-- CreateIndex
CREATE INDEX "FightEvent_promotionId_date_idx" ON "FightEvent"("promotionId", "date" DESC);

-- AddForeignKey
ALTER TABLE "FightEvent" ADD CONSTRAINT "FightEvent_promotionId_fkey" FOREIGN KEY ("promotionId") REFERENCES "Promotion"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "CareerBout" ADD CONSTRAINT "CareerBout_fighterId_fkey" FOREIGN KEY ("fighterId") REFERENCES "Fighter"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "CareerBout" ADD CONSTRAINT "CareerBout_opponentId_fkey" FOREIGN KEY ("opponentId") REFERENCES "Fighter"("id") ON DELETE SET NULL ON UPDATE CASCADE;


-- Rules the schema file can't express
ALTER TABLE "Promotion" ADD CONSTRAINT "Promotion_slug_format" CHECK ("slug" ~ '^[a-z0-9]+(-[a-z0-9]+)*$');
ALTER TABLE "Fighter" ADD CONSTRAINT "Fighter_record_complete"
  CHECK (num_nonnulls("recordWins", "recordLosses", "recordDraws", "recordNoContests", "recordDate") IN (0, 5));
ALTER TABLE "CareerBout" ADD CONSTRAINT "CareerBout_not_against_self" CHECK ("opponentId" IS DISTINCT FROM "fighterId");
CREATE TRIGGER "Promotion_set_updatedAt"  BEFORE UPDATE ON "Promotion"  FOR EACH ROW EXECUTE FUNCTION set_updated_at();
CREATE TRIGGER "CareerBout_set_updatedAt" BEFORE UPDATE ON "CareerBout" FOR EACH ROW EXECUTE FUNCTION set_updated_at();
ALTER TABLE "Promotion"  ENABLE ROW LEVEL SECURITY;
ALTER TABLE "CareerBout" ENABLE ROW LEVEL SECURITY;
