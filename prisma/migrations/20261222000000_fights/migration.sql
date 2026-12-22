-- CreateEnum
CREATE TYPE "FightCorner" AS ENUM ('a', 'b');

-- CreateEnum
CREATE TYPE "FightMethod" AS ENUM ('decision_unanimous', 'decision_split', 'decision_majority', 'draw', 'ko_tko', 'submission', 'dq', 'no_contest');

-- CreateTable
CREATE TABLE "FightEvent" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "sourceId" INTEGER NOT NULL,
    "slug" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "date" DATE NOT NULL,
    "venue" TEXT,
    "city" TEXT,
    "country" TEXT,
    "createdAt" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "FightEvent_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Fighter" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "sourceId" INTEGER NOT NULL,
    "slug" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "shortName" TEXT NOT NULL,
    "photoUrl" TEXT,
    "photoAuthor" TEXT,
    "photoLicense" TEXT,
    "photoLicenseUrl" TEXT,
    "photoSourceUrl" TEXT,
    "createdAt" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Fighter_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Judge" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "sourceId" INTEGER NOT NULL,
    "slug" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "createdAt" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Judge_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Fight" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "sourceId" INTEGER NOT NULL,
    "eventId" UUID NOT NULL,
    "slug" TEXT NOT NULL,
    "position" INTEGER NOT NULL,
    "weightClass" TEXT NOT NULL,
    "isTitle" BOOLEAN NOT NULL DEFAULT false,
    "scheduledRounds" INTEGER NOT NULL,
    "fighterAId" UUID NOT NULL,
    "fighterBId" UUID NOT NULL,
    "method" "FightMethod" NOT NULL,
    "methodDetail" TEXT,
    "winner" "FightCorner",
    "endRound" INTEGER NOT NULL,
    "endSecond" INTEGER NOT NULL,
    "referee" TEXT,
    "deductions" JSONB NOT NULL DEFAULT '[]',
    "aiTotalA" INTEGER,
    "aiTotalB" INTEGER,
    "aiDisagrees" BOOLEAN NOT NULL DEFAULT false,
    "headline" TEXT,
    "dek" TEXT,
    "createdAt" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Fight_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "FightRound" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "fightId" UUID NOT NULL,
    "number" INTEGER NOT NULL,
    "seconds" INTEGER NOT NULL,
    "groundSeconds" INTEGER,
    "stats" JSONB NOT NULL,
    "takedowns" JSONB,
    "aiWinner" "FightCorner",
    "aiScoreA" INTEGER,
    "aiScoreB" INTEGER,
    "aiConfidence" DOUBLE PRECISION,
    "aiFactors" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "createdAt" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "FightRound_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "JudgeScore" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "fightId" UUID NOT NULL,
    "judgeId" UUID NOT NULL,
    "round" INTEGER NOT NULL,
    "scoreA" INTEGER NOT NULL,
    "scoreB" INTEGER NOT NULL,
    "createdAt" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "JudgeScore_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "FightEvent_sourceId_key" ON "FightEvent"("sourceId");

-- CreateIndex
CREATE UNIQUE INDEX "FightEvent_slug_key" ON "FightEvent"("slug");

-- CreateIndex
CREATE INDEX "FightEvent_date_idx" ON "FightEvent"("date" DESC);

-- CreateIndex
CREATE UNIQUE INDEX "Fighter_sourceId_key" ON "Fighter"("sourceId");

-- CreateIndex
CREATE UNIQUE INDEX "Fighter_slug_key" ON "Fighter"("slug");

-- CreateIndex
CREATE UNIQUE INDEX "Judge_sourceId_key" ON "Judge"("sourceId");

-- CreateIndex
CREATE UNIQUE INDEX "Judge_slug_key" ON "Judge"("slug");

-- CreateIndex
CREATE UNIQUE INDEX "Fight_sourceId_key" ON "Fight"("sourceId");

-- CreateIndex
CREATE INDEX "Fight_eventId_position_idx" ON "Fight"("eventId", "position");

-- CreateIndex
CREATE INDEX "Fight_fighterAId_idx" ON "Fight"("fighterAId");

-- CreateIndex
CREATE INDEX "Fight_fighterBId_idx" ON "Fight"("fighterBId");

-- CreateIndex
CREATE UNIQUE INDEX "Fight_eventId_slug_key" ON "Fight"("eventId", "slug");

-- CreateIndex
CREATE UNIQUE INDEX "FightRound_fightId_number_key" ON "FightRound"("fightId", "number");

-- CreateIndex
CREATE INDEX "JudgeScore_judgeId_idx" ON "JudgeScore"("judgeId");

-- CreateIndex
CREATE UNIQUE INDEX "JudgeScore_fightId_judgeId_round_key" ON "JudgeScore"("fightId", "judgeId", "round");

-- AddForeignKey
ALTER TABLE "Fight" ADD CONSTRAINT "Fight_eventId_fkey" FOREIGN KEY ("eventId") REFERENCES "FightEvent"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Fight" ADD CONSTRAINT "Fight_fighterAId_fkey" FOREIGN KEY ("fighterAId") REFERENCES "Fighter"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Fight" ADD CONSTRAINT "Fight_fighterBId_fkey" FOREIGN KEY ("fighterBId") REFERENCES "Fighter"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "FightRound" ADD CONSTRAINT "FightRound_fightId_fkey" FOREIGN KEY ("fightId") REFERENCES "Fight"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "JudgeScore" ADD CONSTRAINT "JudgeScore_fightId_fkey" FOREIGN KEY ("fightId") REFERENCES "Fight"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "JudgeScore" ADD CONSTRAINT "JudgeScore_judgeId_fkey" FOREIGN KEY ("judgeId") REFERENCES "Judge"("id") ON DELETE RESTRICT ON UPDATE CASCADE;


-- ---------------------------------------------------------------------------------------------
-- Hand-written: guards, updatedAt triggers and RLS, like the first migration
-- ---------------------------------------------------------------------------------------------
ALTER TABLE "FightEvent" ADD CONSTRAINT "FightEvent_slug_format" CHECK ("slug" ~ '^[a-z0-9]+(-[a-z0-9]+)*$');
ALTER TABLE "Fighter"    ADD CONSTRAINT "Fighter_slug_format"    CHECK ("slug" ~ '^[a-z0-9]+(-[a-z0-9]+)*$');
ALTER TABLE "Judge"      ADD CONSTRAINT "Judge_slug_format"      CHECK ("slug" ~ '^[a-z0-9]+(-[a-z0-9]+)*$');
ALTER TABLE "Fight"      ADD CONSTRAINT "Fight_slug_format"      CHECK ("slug" ~ '^[a-z0-9]+(-[a-z0-9]+)*$');

-- A photo never goes out without its credit.
ALTER TABLE "Fighter" ADD CONSTRAINT "Fighter_photo_has_credit"
  CHECK (num_nonnulls("photoUrl", "photoAuthor", "photoLicense", "photoSourceUrl") IN (0, 4));
ALTER TABLE "Fight" ADD CONSTRAINT "Fight_two_fighters" CHECK ("fighterAId" <> "fighterBId");
ALTER TABLE "Fight" ADD CONSTRAINT "Fight_deductions_is_array" CHECK (jsonb_typeof("deductions") = 'array');
ALTER TABLE "Fight" ADD CONSTRAINT "Fight_winner_matches_method"
  CHECK (("winner" IS NULL) = ("method" IN ('draw', 'no_contest')));
ALTER TABLE "FightRound" ADD CONSTRAINT "FightRound_takedowns_is_array" CHECK ("takedowns" IS NULL OR jsonb_typeof("takedowns") = 'array');
ALTER TABLE "FightRound" ADD CONSTRAINT "FightRound_confidence_range"
  CHECK ("aiConfidence" IS NULL OR "aiConfidence" BETWEEN 0.5 AND 1);

CREATE TRIGGER "FightEvent_set_updatedAt" BEFORE UPDATE ON "FightEvent" FOR EACH ROW EXECUTE FUNCTION set_updated_at();
CREATE TRIGGER "Fighter_set_updatedAt"    BEFORE UPDATE ON "Fighter"    FOR EACH ROW EXECUTE FUNCTION set_updated_at();
CREATE TRIGGER "Judge_set_updatedAt"      BEFORE UPDATE ON "Judge"      FOR EACH ROW EXECUTE FUNCTION set_updated_at();
CREATE TRIGGER "Fight_set_updatedAt"      BEFORE UPDATE ON "Fight"      FOR EACH ROW EXECUTE FUNCTION set_updated_at();
CREATE TRIGGER "FightRound_set_updatedAt" BEFORE UPDATE ON "FightRound" FOR EACH ROW EXECUTE FUNCTION set_updated_at();
CREATE TRIGGER "JudgeScore_set_updatedAt" BEFORE UPDATE ON "JudgeScore" FOR EACH ROW EXECUTE FUNCTION set_updated_at();

ALTER TABLE "FightEvent" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "Fighter"    ENABLE ROW LEVEL SECURITY;
ALTER TABLE "Judge"      ENABLE ROW LEVEL SECURITY;
ALTER TABLE "Fight"      ENABLE ROW LEVEL SECURITY;
ALTER TABLE "FightRound" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "JudgeScore" ENABLE ROW LEVEL SECURITY;
