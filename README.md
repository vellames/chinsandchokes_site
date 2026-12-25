# Chins & Chokes — site

News portal for Chins & Chokes. Next.js 16 (App Router, Cache Components) + TypeScript, Postgres
through Prisma 7, hosted on Vercel with Supabase Postgres. No back office yet: content goes in through the
[publishing API](#publishing-api) (or straight into the database).

## Run locally

```bash
cp .env.example .env.local   # then point DATABASE_URL at a Postgres
npm install                  # also generates the Prisma client
npm run db:migrate           # apply migrations
npm run db:seed-dev          # optional: sample rows (local only, needs psql)
npm run dev
```

No Postgres at hand? A throwaway one in WASM works:
`npx @electric-sql/pglite-socket --db=./pgdata --port=54329 --max-connections=10`
(DATABASE_URL `postgresql://postgres:postgres@127.0.0.1:54329/postgres?sslmode=disable`).
PGlite runs one backend for every connection, so set `DATABASE_POOL_MAX=1` and expect
`next build` to need `experimental.cpus: 1` against it; Supabase has no such limit.

## Scripts

| Script                                  | What it does                                                                          |
| --------------------------------------- | ------------------------------------------------------------------------------------- |
| `npm run dev`                           | Dev server                                                                            |
| `npm run check`                         | Format, lint, typecheck, unit tests + coverage, integration tests, production build   |
| `npm run format`                        | Format every file with Prettier (`format:check` only checks)                          |
| `npm run lint`                          | ESLint, layer boundaries included                                                     |
| `npm test`                              | Unit, component and route tests (Vitest) with the 90% coverage gate                   |
| `npm run test:watch`                    | The same tests, re-run on save, no coverage                                           |
| `npm run test:integration`              | Prisma adapters against a throwaway Postgres (Testcontainers; Docker must be running) |
| `npm run db:migrate`                    | Apply pending migrations                                                              |
| `npm run db:migration -- --name <name>` | Create a migration from schema changes (review the SQL)                               |
| `npm run db:seed-dev`                   | Load `prisma/seed-dev.sql` (never in production)                                      |
| `npm run db:studio`                     | Prisma Studio, a quick table editor                                                   |
| `npm run api-key:new`                   | Make a key for the publishing API (only its hash goes in `API_KEY_HASHES`)            |

Commits follow [Conventional Commits](https://www.conventionalcommits.org); a hook checks the message and formats the
staged files. How the code is organized and tested is in [AGENTS.md](AGENTS.md).

## Languages

The site is in eight languages (English, Portuguese, Spanish, Italian, Russian, French, Japanese, Chinese). English
has the plain address (`/rankings`), the others their code in front (`/pt/rankings`). At a plain address, `src/proxy.ts`
sends the reader to the language picked in the header (the `locale` cookie) or else to the browser's:

```bash
curl -I -H 'Cookie: locale=pt' http://localhost:3000/rankings   # 307 to /pt/rankings
```

The words are in `src/i18n/messages/<locale>/` (pages and components) and `src/modules/fights/domain/words/` (the
sentences written from the data). To add a text, add it to the English table and then to the other seven: the
typecheck and `src/conventions/i18n.spec.ts` fail until every language has it. Rules in [AGENTS.md](AGENTS.md#languages).

## Deploy (Vercel + Supabase)

1. Import `vellames/chinsandchokes_site` in Vercel (Root Directory: the repo root, the default).
2. Storage → connect **Supabase**. It sets `POSTGRES_PRISMA_URL`, `POSTGRES_URL_NON_POOLING`, etc.
3. Set `NEXT_PUBLIC_SITE_URL` (the public domain) and optionally `REVALIDATE_SECRET`.
4. Deploy. `vercel-build` runs `prisma migrate deploy` (direct connection) and then `next build`.

Preview deployments migrate the same database as production unless you give previews their own
Supabase branch/database.

## Fights data

`/fights` reads finished fights from the database. To add new events:

1. In `../referee_model`: `.venv/bin/python src/export_site.py 2026-01-01 2026-12-31 data/site/fights-2026.json`
   (one file per year), then `src/check_site_export.py 2026`. It compares the file with a second source and removes the
   judges' cards that differ.
2. Here: `node scripts/import-fights.mjs ../referee_model/data/site/fights-2026.json --dry-run`, then without `--dry-run`.
   It sends one event at a time to `PUT /api/v1/fight-events` with `CC_API_KEY`, on production unless `CC_API_URL` says
   otherwise. Running it twice is safe and keeps `headline` and `dek`. The pages update right away.

3. Fighter pages: `.venv/bin/python src/export_fighters.py data/site/fighters.json` in `../referee_model`, then
   `node scripts/import-fighters.mjs ../referee_model/data/site/fighters.json` here (after the fights). It replaces each
   fighter's bio, professional record and fights in other promotions.

4. Elo and rankings: `.venv/bin/python src/site_ranking/export.py` in `../referee_model` (about a minute), then
   `src/site_ranking/check.py`, then `node scripts/import-ratings.mjs ../referee_model/data/site/ratings.json` here (after the
   fights). One request replaces every rating, because one new fight moves the whole table. Do it after each event, and first add
   anyone who retired or left the UFC to `src/site_ranking/departures.csv`, or they stay in the ranking, and refresh
   `src/site_ranking/ufc_rankings.csv` from ufc.com/rankings.

5. Rankings of the other promotions (`/leagues`): `.venv/bin/python src/ranking_ligas/export.py` in `../referee_model`, then
   `node scripts/import-leagues.mjs ../referee_model/data/site/leagues.json` here. One request replaces them all (`PUT /api/v1/leagues`). First add anyone
   who retired or left to `src/ranking_ligas/departures.csv`.

### How it is stored

| Table                                                      | What it holds                                                                                                                                                                                                                                     |
| ---------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `Promotion`                                                | Who runs the events: UFC, Contender Series, Road to UFC. A new one is created by the import (`event.promotion`).                                                                                                                                  |
| `FightEvent`, `Fight`, `FightRound`, `JudgeScore`, `Judge` | Every fight we break down, from any promotion.                                                                                                                                                                                                    |
| `Fighter`                                                  | One row per person, whatever the promotion: names, bio, photo and the published professional record with its date.                                                                                                                                |
| `League`, `LeagueRank`                                     | The rankings of the PFL, KSW, Oktagon and Rizin, with the margin of each number. A fighter with a page here is linked to it.                                                                                                                      |
| `FighterRating`                                            | Our Elo today, whether the fighter is active, and the division and pound for pound ranks.                                                                                                                                                         |
| `RatingChange`                                             | Elo right before and after each fight night, one row per fighter and night (on the last fight of a tournament), plus why it moved: how much the result counted (0 to 100), who was ahead at the finish, whether the winner had to pass the loser. |
| `OfficialRank`                                             | The UFC's own ranking (0 is the champion), shown next to ours for reference.                                                                                                                                                                      |
| `CareerBout`                                               | Fights we list but don't break down, usually in other promotions.                                                                                                                                                                                 |

To cover another promotion, import its events with their own `promotion`. Nothing else changes: the fighter page counts a
record per promotion, and a `Fight` hides the `CareerBout` of the same day.

Fights before November 2000 have no AI score (other rules and round lengths), and neither do fights with incomplete stats,
such as the first two Contender Series seasons.

`FightRound.positions` (where each round took place, for the fighter's map and "who fights like") comes in every new export. For an
export made before it existed, run `python src/site_positions.py <in.json> <out.json>` in `../referee_model` and import the
new file. A round without it still shows; it is only left out of the map.

The JSON is licensed data: keep it out of git. To show photos, put `<fighter-slug>.webp` and `credits.json` in
`public/fighters/` and import again; without them the pages show a placeholder.
The author, license and source of each photo are optional.

## Publishing API

Create, list, update and delete articles over HTTP, without touching the database. Every write
refreshes the public pages at once.

**Set up a key** (once per client; several keys can be active, so rotate by adding the new hash
before removing the old one):

```bash
npm run api-key:new    # prints the key (give it to the client) and its hash
```

Put the hash in `API_KEY_HASHES` (Vercel → Settings → Environment Variables, comma-separated) and
redeploy. The server only stores hashes. With no hash set, `/api/v1` answers 404.

**Auth:** `Authorization: Bearer <key>` (or `X-API-Key: <key>`). A missing or wrong key gets 401.

| Method   | Path                                                        | What it does                                                                                     |
| -------- | ----------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| `GET`    | `/api/v1/articles?status=&category=&tag=&q=&limit=&offset=` | List articles in any status, newest first (`limit` ≤ 100, default 20; `q` matches slug or title) |
| `POST`   | `/api/v1/articles`                                          | Create an article → 201                                                                          |
| `GET`    | `/api/v1/articles/:slug`                                    | Read one article (drafts too)                                                                    |
| `PATCH`  | `/api/v1/articles/:slug`                                    | Change only the fields sent (`slug` too); `tags` and `sources` replace the whole list            |
| `DELETE` | `/api/v1/articles/:slug`                                    | Delete for good → 204 (to hide an article but keep it, PATCH `"status": "archived"`)             |
| `GET`    | `/api/v1/categories`                                        | Category slugs for `category`                                                                    |

Article fields (POST needs `slug`, `title`, `dek`, `body`, `category`; the rest are optional):

```json
{
  "slug": "gane-keeps-the-belt",
  "title": "Did One Eye Poke Change the UFC 334 Result?",
  "dek": "One poke, one point.",
  "body": "Markdown body.",
  "status": "published",
  "publishedAt": "2026-12-09T23:00:00Z",
  "featured": false,
  "category": "news",
  "author": null,
  "tags": ["ufc", { "slug": "ufc-334", "name": "UFC 334" }],
  "cover": {
    "url": "https://<store>.public.blob.vercel-storage.com/covers/x-16x9.jpg",
    "alt": "…",
    "credit": "Photo: …"
  },
  "youtubeVideoId": "1q-ggI57BzQ",
  "videoOrientation": "portrait",
  "sources": [{ "label": "UFC Stats", "url": "https://ufcstats.com" }],
  "seoTitle": null,
  "seoDescription": null
}
```

- `status` defaults to `draft`. `published` without `publishedAt` publishes now; a future
  `publishedAt` schedules it (it goes live within about a minute of that time).
- Tags that don't exist are created (a bare slug gets a name from the slug, e.g. `ufc-334` → "Ufc 334",
  so pass `{ slug, name }` the first time). `author` and `category` must already exist.
- Errors are `{ "error": { "code", "message" } }`: 400 `INVALID` (with `issues`), 401
  `UNAUTHORIZED`, 404 `NOT_FOUND`, 409 `SLUG_TAKEN`, 422 `UNKNOWN_CATEGORY` / `UNKNOWN_AUTHOR`.

```bash
curl -X POST https://www.chinsandchokes.com/api/v1/articles \
  -H "Authorization: Bearer $CC_API_KEY" -H "Content-Type: application/json" \
  -d '{"slug":"my-story","title":"Title","dek":"Dek","body":"Body","category":"news","status":"published"}'
```

## Adding content by hand

See [AGENTS.md](AGENTS.md#adding-content-by-hand). Edits show up within about a minute, or at once
with:

```bash
curl -X POST -H "Authorization: Bearer $REVALIDATE_SECRET" https://<domain>/api/revalidate
```
