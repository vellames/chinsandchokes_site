-- The rankings of the promotions other than the UFC.
-- CreateTable
CREATE TABLE "League" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "slug" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "shortName" TEXT NOT NULL,
    "position" INTEGER NOT NULL,
    "asOf" DATE NOT NULL,
    "testedFights" INTEGER NOT NULL,
    "testedSince" INTEGER NOT NULL,
    "favoriteWon" INTEGER NOT NULL,
    "createdAt" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "League_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "LeagueRank" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "leagueId" UUID NOT NULL,
    "division" TEXT NOT NULL,
    "rank" INTEGER NOT NULL,
    "name" TEXT NOT NULL,
    "country" TEXT,
    "fighterId" UUID,
    "elo" INTEGER NOT NULL,
    "margin" INTEGER NOT NULL,
    "wins" INTEGER NOT NULL,
    "losses" INTEGER NOT NULL,
    "draws" INTEGER NOT NULL,
    "lastFight" DATE NOT NULL,
    "createdAt" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "LeagueRank_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "League_slug_key" ON "League"("slug");

-- CreateIndex
CREATE INDEX "LeagueRank_fighterId_idx" ON "LeagueRank"("fighterId");

-- CreateIndex
CREATE UNIQUE INDEX "LeagueRank_leagueId_division_rank_key" ON "LeagueRank"("leagueId", "division", "rank");

-- AddForeignKey
ALTER TABLE "LeagueRank" ADD CONSTRAINT "LeagueRank_leagueId_fkey" FOREIGN KEY ("leagueId") REFERENCES "League"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "LeagueRank" ADD CONSTRAINT "LeagueRank_fighterId_fkey" FOREIGN KEY ("fighterId") REFERENCES "Fighter"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- Rules the schema file can't express
ALTER TABLE "League" ADD CONSTRAINT "League_slug_format" CHECK ("slug" ~ '^[a-z0-9]+(-[a-z0-9]+)*$');
ALTER TABLE "League" ADD CONSTRAINT "League_test_adds_up" CHECK ("favoriteWon" BETWEEN 0 AND "testedFights");
ALTER TABLE "LeagueRank" ADD CONSTRAINT "LeagueRank_rank_positive" CHECK ("rank" > 0);
ALTER TABLE "LeagueRank" ADD CONSTRAINT "LeagueRank_margin_positive" CHECK ("margin" > 0);
CREATE TRIGGER "League_set_updatedAt" BEFORE UPDATE ON "League" FOR EACH ROW EXECUTE FUNCTION set_updated_at();
CREATE TRIGGER "LeagueRank_set_updatedAt" BEFORE UPDATE ON "LeagueRank" FOR EACH ROW EXECUTE FUNCTION set_updated_at();
ALTER TABLE "League" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "LeagueRank" ENABLE ROW LEVEL SECURITY;
