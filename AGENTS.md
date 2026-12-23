<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Chins & Chokes site

Public news portal. Audience-facing copy is English and written for Alex (`../persona/guideline.md`);
the look follows `../workspace/brand/visual.md` and `../visual-identity/brand-board-en.jpg`.

## Architecture

A single Next.js app (monolith), organized like the finance project's API but without tenants:

```
src/
  app/                  routes only: read params, call a module, render components
  modules/<feature>/    one folder per feature (today: news, publishing, fights)
    domain/             pure types and rules (no I/O, no framework)
    application/        use cases + ports (interfaces they depend on)
    infra/              adapters for the ports (Prisma)
    testing/            in-memory doubles for the ports
    index.ts            composition root + cache boundary ('use cache', cacheTag 'news')
  core/                 env validation (Zod), Prisma client, database settings
  components/           atoms → molecules → organisms → templates
  lib/                  small framework-free helpers (site config, dates, image hosts)
  generated/prisma/     generated client (git-ignored, `postinstall` regenerates it)
```

Rules:

- Dependencies point inward: `app` → `modules/*/index.ts` → `application` → `domain`. Routes and
  components never import Prisma or `infra/` directly.
- Strict TypeScript, no `any`. Validate anything typed by hand (env, JSON columns) with Zod.
- Tests next to the code (`*.spec.ts`, Vitest). New use cases get tests against the in-memory repository.
- Cache Components is on. Data reads go through the cached functions in `modules/news/index.ts`;
  pages that read `params`/`searchParams` do it inside `<Suspense>`; dynamic routes need
  `generateStaticParams` with at least one entry.
- `npm run check` must pass before a change is done; then look at the touched pages in the browser.

## Look

Clarity comes before a strong identity. The roles and utilities are in `src/app/globals.css`.

- Light and dark themes: the system picks, the reader can change it in the header (and go back to the system in the footer). Color with the roles (`page`, `card`, `fill`,
  `line`, `ink`, `muted`...), never with a fixed color. The header and the footer stay dark in both.
- `headline` (Barlow, capitals) only in the `<h1>` and the name card. Sections use `title`, blocks use `subtitle`, names are Inter.
- Lime is a fill: a win, the main button, one key thing per block. Never the color of a text on `page` or `card`.
- Group a list in a `card`. The winner is bold and the loser is muted. No text under 14px, except in the scorecard on phones and chart axes.

## Database

- Tables PascalCase, columns camelCase, ids UUID (`gen_random_uuid()`), every instant `timestamptz`,
  every table has `createdAt`/`updatedAt` (a trigger keeps `updatedAt` current on manual edits).
- Schema changes: edit `prisma/schema.prisma`, run `npm run db:migration -- --name <name>`, review
  the SQL, commit it. Never edit an applied migration.
- RLS is enabled with no policies so Supabase's REST API (anon key) cannot read or write the
  tables. The app connects as the owner. Add policies only on purpose.
- CHECK constraints guard hand-typed rows: slug format, published needs `publishedAt`, non-blank
  title/dek/body, `sources` is a JSON array.

## Fights

- `modules/fights` shows finished fights round by round, with the official cards next to our AI judge, and a page per fighter
  (`/fighters/<slug>`). It is built for several promotions: never assume UFC in code, use `event.promotion`. All of it is read
  from Postgres; never call UFCalendar or the round judge from the site.
- `domain/story.ts` writes the text from the numbers. Only state what the data says: no guesses about damage, no "robbery".
- Elo (`/rankings` and the fighter page) is computed in `../referee_model` (ranking v3) and only shown here. An active fighter shows
  today's number; anyone else shows the number after the last UFC fight. Say "retired" only when `FighterRating.retired` is true.
- A chance of winning always comes from `rating.winChance` (900 points for ten wins per loss, fitted and tested in
  `../referee_model/src/site_ranking/chance_scale.py`). Never use the 400 of chess: it promises 85% and delivers 69%. Say who our Elo
  favors, never who will win, and never as betting advice.
- `/compare/<a>-vs-<b>` (`domain/matchup.ts`) has one address per pair, in alphabetical order. `/records` lists peaks and upsets.
- `/countries` and `/teams` (`domain/group.ts`) are worked out from `Fighter.country` and `Fighter.team` on each import; there are no
  tables for them. Today's table gives points to our top 15 of each division, so men and women count alike. The all-time one counts the
  best 100 men and 25 women by highest Elo, only for countries: the team history has too many gaps for a fair one.
- `Fighter.gyms` says where a fighter trained and when; `domain/gym.ts` gives the team in the year of a fight. The source has years, not
  days, and many gaps: show "we don't know", never today's team, on an old fight.
- A team's record (`domain/team-record.ts`) counts only fights from a year when the fighter was surely there: not the year of a move,
  not teammates against each other. Known teams lean to famous fighters, so say the numbers run a little high and don't rank teams by them.
- The data spells one gym in several ways. `domain/team.ts` joins the spellings; add a line there only when it's surely the same gym.
- Pictures for shared links are drawn in `lib/share-image.tsx` (`opengraph-image.tsx` next to each page).
- The UFC's own ranking (`OfficialRank`, the "C" badge) is there for reference. It never feeds our Elo.
- The home page headlines (`domain/headlines.ts`) and the "Why +N" texts (`domain/elo-reason.ts`) are written from the data, so
  they change by themselves after each import. A reason may only cite numbers the ranking used.
- The data is licensed. **This repository is public: never commit the export JSON**, and never expose the data as a readable API,
  feed or download.
- A fighter's picture is our own color drawing, made with AI from an openly licensed photo (`public/fighters/<slug>.webp`, 640×800, from
  `referee_model/src/site_photos`): no hats, caps or glasses. It needs the photo's author, license and source (checked in the database), shown by
  `PhotoCredits` and on `/image-credits`. Never use a UFC or agency photo as the base. Without a picture the card shows the name.
- Pictures go up with the profile import (`photo` in the JSON), after the file itself is live.

## Publishing API

Prefer the API (`/api/v1/articles`, module `src/modules/publishing`) over SQL: list, create, update
and delete articles with an API key. Usage, fields and errors are in [README.md](README.md#publishing-api).
Keys are checked against SHA-256 hashes in `API_KEY_HASHES`; never commit a key.

## Adding content by hand

An article is visible when `status = 'published'` and `publishedAt <= now()`; a future
`publishedAt` schedules it. `featured = true` puts it in the home page lead slot (newest featured
wins; otherwise the newest article leads).

```sql
INSERT INTO "Article" ("slug", "title", "dek", "body", "status", "publishedAt", "categoryId",
                       "coverImageUrl", "coverImageAlt", "coverImageCredit", "sources")
VALUES (
  'ufc-example-story',                       -- lowercase, digits, single hyphens
  'Headline the hook promises',
  'One line: what Alex will understand after reading.',
  E'Markdown body.\n\n## Subheading\n\nText.',
  'published', now(),
  (SELECT id FROM "Category" WHERE slug = 'news'),
  'https://<store>.public.blob.vercel-storage.com/covers/photo.jpg',
  'What the photo shows',
  'Photo: Name / License',
  '[{"label": "UFC Stats", "url": "https://ufcstats.com"}]'
);
```

- Video: set `youtubeVideoId` (the 11-character id) and `videoOrientation` (`portrait` for a
  Short, `landscape` otherwise); the player replaces the cover at the top of the article.
- Sources: `[{"label": "...", "url": "https://..."}]`; `url` may be omitted for offline sources.
- Body is Markdown (GFM tables, lists, quotes). Raw HTML is ignored. A Markdown `#` heading becomes
  an `h2` (the page has its own `h1`).
- Covers: licensed or own images only (see `../workspace/brand/do-dont.md`); always fill
  `coverImageAlt` and `coverImageCredit`. Upload them to the public Vercel Blob store
  `storage-chinsandchokes-public` (Vercel → Storage, e.g. a `covers/` folder) and paste the file URL
  into `coverImageUrl`. Hosts in `src/lib/images.ts` (plus `IMAGE_HOSTS`) are
  optimized by next/image; other hosts still work as plain images.
- Categories with a `position` appear in the navigation, ordered by it.
- Tags: insert into `"Tag"`, then link with `"ArticleTag" ("articleId", "tagId")`.
- `prisma/seed-dev.sql` is a working example of every table.
