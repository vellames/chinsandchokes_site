<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Chins & Chokes site

Public news portal. Audience-facing copy is written in English for Alex (`../persona/guideline.md`) and
translated into fifteen more languages (see "Languages");
the look follows `../workspace/brand/visual.md` and `../visual-identity/brand-board-en.jpg`.

## Ground rules

- **Everything in English**: code, comments, commit messages, docs, error messages, identifiers. What a reader
  sees is never typed in a component: it comes from the message tables (see "Languages").
- **`npm run check` must pass before every commit.** Never lower a coverage threshold or disable a lint rule to make
  it pass: fix the code or the tests.
- **Commits follow [Conventional Commits](https://www.conventionalcommits.org)** (`feat: ...`, `fix(fights): ...`).
  A `commit-msg` hook (commitlint) checks it; `pre-commit` formats and lints the staged files (lint-staged).
- **No `any`.** Prefer `unknown` + narrowing, generics or proper types. When it cannot be avoided, disable the rule for
  that line only, with the reason: `// eslint-disable-next-line @typescript-eslint/no-explicit-any -- <reason>`.
  Every `eslint-disable` carries a `-- reason`, blanket disables are forbidden and unused ones fail the lint.
- Small, focused changes. No new dependency without a clear reason.
- Never commit secrets. `.env*` files are git-ignored; keep `.env.example` up to date instead.
- **An architecture decision updates both AGENTS.md and CLAUDE.md** in the same change: the detail here, one line in
  the "Key architecture decisions" summary there. A decision missing from either file is not done.

## Development workflow: TDD (mandatory)

Tests first, always: domain, use cases, adapters, components and routes. No production code without a failing test
that asks for it.

1. **Red**: write the smallest test for the next behavior. Run it and watch it fail for the expected reason (not a
   typo or an import error).
2. **Green**: write the least production code that makes it pass.
3. **Refactor**: clean up code and tests while everything stays green.
4. Repeat in small steps. Commit on green.

- Bug fix: first a test that reproduces the bug and fails, then the fix.
- A refactor that changes no behavior needs no new test, but keeps the suite green.
- Tests describe behavior through public APIs (use cases, routes, components), not internals.
- Coverage is a by-product: don't write tests after the fact to reach the number.

## Definition of done (every request)

Check each item at the end of every request, before reporting back:

1. Tests were written first and cover the new or changed behavior.
2. **Refactor review.** Once green, look at the code the change touched and what it calls or repeats: duplicated logic,
   a responsibility in the wrong layer, a name that no longer says what the code does, a function that grew too big.
   Refactor only when it clearly improves the code, with behavior unchanged and the suite green. Report the outcome:
   what was refactored and why, or that nothing needed it.
3. `npm run check` passes: format, lint, typecheck, unit tests with the coverage gate, integration tests (**Docker must
   be running**) and the production build.
4. **Verified in the running app.** `npm run check` builds for production; it does not exercise the dev server. Start
   the app, open every page the change touches and look at the dev server logs, the browser console and the Next
   overlay (reload first: a console keeps old messages). For an API change, call the endpoint. If this cannot be done,
   say so and don't report the task as done.
5. **Docs are up to date**: this file and CLAUDE.md (decisions, conventions), README.md (setup, scripts, API fields),
   `.env.example` (every new or changed variable).
6. Report which docs changed (or why none did), the refactor review result and how the change was verified.

## Architecture

A single Next.js app (monolith) in Clean Architecture, one folder per feature:

```
src/
  proxy.ts                one address per language: the plain one is English, whatever the browser asks for
  app/                    routes only: read params, call a module, render components
    [locale]/             every page and the root layout; api/, the feed, the sitemap and robots stay outside
  modules/<feature>/      today: news, publishing, fights, leagues
    domain/               entities, value objects, pure rules and errors (synchronous, no I/O, no framework)
      words/              the sentences the domain writes, one table per language (fights)
    application/          one use case per file (*.use-case.ts) + the DTOs they return
      ports/              what the use cases need from outside (*.repository.ts, *.importer.ts)
    infra/                adapters for the ports (Prisma)
    testing/              in-memory doubles for the ports, fixtures and seeds
    index.ts              composition root + cache boundary ('use cache', cacheTag)
  core/                   shared kernel: pure rules more than one module uses (slug, locale, number and plural forms)
  i18n/                   the words of pages and components: messages/<locale>/<namespace>.ts, server.ts, client.tsx, rich.tsx
  application/            shared by every module's use cases: UseCase, pagination, ports/ (Clock)
  infra/                  shared adapters: config/ (env, Zod), database/ (Prisma client), auth/ (API keys), SystemClock
  components/             atoms → molecules → organisms → templates, each in its own folder
  conventions/            tests that keep the rules below true (schema naming, ids, timestamps, layers, UTC)
  testing/                helpers for specs (FixedClock, renderServer, the integration database)
  lib/                    small helpers for routes and components (site config, dates, image hosts)
  generated/prisma/       generated client (git-ignored, `postinstall` regenerates it)
test/                     Vitest setup files (jsdom, the Testcontainers database)
```

Layers (dependencies point inward; ESLint `no-restricted-imports` in `eslint.config.mjs` enforces it):

```
app / components → modules/<feature>/index.ts → infra → application (use cases + ports) → domain → core
```

- **Domain and `core`** import nothing from outside: no Prisma, no Next, no React, no `application/`, no `infra/`.
  They are synchronous: anything with a `Promise` talks to the outside world, so it is a port. Zod is allowed, to
  describe data typed by hand (import files, JSON columns, API bodies). Neither imports `@/i18n`: the domain has its
  own tables (`domain/words`) and takes the `Locale` from `src/core`.
- **Application** owns the ports and depends only on them and on the domain. It never imports an adapter or a framework.
- **A use case is one class with one public method**, `execute(input)`, in `<verb>-<noun>.use-case.ts` with its spec
  next to it. It gets its ports through the constructor. Time comes from the `Clock` port, never `new Date()`.
  Helpers shared by use cases are plain functions in `application/` (`load-rankings.ts`, `search-input.ts`).
- **Entities** that are written have a private constructor, `create()` (new: makes the id, applies the rules) and
  `restore()` (read back: trusted, nothing checked). Today: `publishing/domain/article.ts`. Data that is only read and
  shown stays a plain readonly type.
- **Modules** may use each other's `domain` and `application` contracts, never each other's `infra`.
- **`index.ts` is the only composition root**: `wire()` builds the adapters and the use cases, lazily, and the exported
  functions add the cache. Routes and components import a module only through it, and never import Prisma.
- **The environment** is read only in `src/infra/config` (`env()` for the server, `publicEnv()` for values the build
  and the browser may see), validated with Zod. `process.env` anywhere else in `src/` fails the lint.

Other rules:

- Strict TypeScript. Validate anything typed by hand (env, JSON columns, request bodies) with Zod.
- **Reads of whole tables are cached with `'use cache: remote'`**, one copy for every server (2 MB at most each). On Vercel a plain
  `'use cache'` lives in one server only: every new page would run the slow queries again, and a crawler is enough to
  block the database. Plain is for one fighter, one fight, one event (`src/conventions/cache.spec.ts`). A page lives as long as its
  shortest read, so a heavy page never reads something kept for minutes.
- **The shared cache is paid by the size of what is read** (8 KB at a time), and crawlers open every page in every language. A page
  there are thousands of (a fighter, a fight) never reads a whole list: it reads `getSignposts` (what its links need to know about
  the rankings, the records and the eras), `getDivisionTable` (one division) or an answer about one fighter, itself in the shared
  cache (`getFighterStyle`, `getTitleStretches`). `src/conventions/cache.spec.ts` checks both pages.
- **A page is paid each time it is built, by its size.** The pages of a fighter and of a fight live for a day, so nothing they read may
  be kept for less (`getArticlesMentioning` is `days`: a story published through the API still shows at once). Send each thing once:
  a client component that filters gets the rows with the cuts they are in (`CareerFilter`), never one list per cut. The classes of a
  row that repeats dozens of times in a page are one `@utility` in `globals.css` (`thumb`, `career-row`), not a long list.
- Cache Components is on. Data reads go through the cached functions of a module's `index.ts`; pages that read
  `params`/`searchParams` do it inside `<Suspense>`; dynamic routes need `generateStaticParams` with at least one entry.
- Prettier formats everything (`npm run format`): single quotes, semicolons, 100 columns.

## Testing

| What                          | Where                                | How                                                                                                      |
| ----------------------------- | ------------------------------------ | -------------------------------------------------------------------------------------------------------- |
| Domain, use cases, helpers    | `*.spec.ts` next to the file         | Vitest in Node. Use cases run against the in-memory double of `testing/`.                                |
| Components                    | `<name>/<name>.spec.tsx`             | Testing Library in jsdom. Client components are driven with `userEvent`.                                 |
| Pages and server components   | `page.spec.tsx` next to the route    | `renderServer` (`src/testing/render-server.tsx`) with the module mocked. `notFound()` rejects.           |
| Route handlers                | `route.spec.ts` next to the route    | Call `GET`/`POST`... with a `Request`, the module mocked.                                                |
| Prisma repositories/importers | `*.integration.spec.ts` next to them | A real Postgres from Testcontainers with the real migrations (`npm run test:integration`, needs Docker). |
| The rules of this file        | `src/conventions/*.spec.ts`          | Read the schema, the source tree and the message tables.                                                 |

- Arrange / Act / Assert. The thing under test is `sut`. Names say the behavior.
- Assert what a reader or a caller can see: text, roles, links, status codes, what was asked of the module. No snapshots.
- Fixtures live in `modules/<feature>/testing/`. Specs and `testing/` may import any layer of a module.
- Tests run in UTC whatever the machine says (`vitest.config.mts`).
- `npm test` fails under 90% coverage of statements, branches, functions and lines. Prisma adapters are left out of
  that number: the integration tests cover them.

## Languages

The site is in English, Portuguese (Brazil), Spanish, Italian, Russian, French, Japanese, Chinese (simplified), German,
Dutch, Swedish, Indonesian, Korean, Czech, Polish and Turkish:
`LOCALES` in `src/core/locale.ts`. English is the source, and the type of every other table.

- **Each language has its address**: English the plain one (`/rankings`), the others with their code in front
  (`/pt/rankings`). The address alone decides (`src/proxy.ts`): the plain one is always English, with no redirect
  by cookie or browser. The picker in the header (`LocalePicker`) opens the same page at the address of the other language. Links
  typed inside a story follow the page's language too (`ArticleBody`). `/en/...` moves to the plain address (308). Pages stay
  static, one copy per language.
- **`paths` never has a language.** A link is `Link` from `atoms/link` and a search form is `Form` from `atoms/form`: they
  add it (`next/link` and `next/form` fail the lint). Anything else uses `localePath(locale, path)`: a `redirect`, a
  `router.push`; and `pageUrl(locale, path)` for a whole address (sharing, structured data).
- **Search engines** may list the languages in `SEARCH_LOCALES` (`src/core/locale.ts`: en, pt, es, it, ru, fr, ja, zh). The other eight ask not
  to be listed (`noindex` in the root layout) until their texts are reviewed; opening one is adding it to that list.
  See "Search engines".
- **Every page lives under `app/[locale]`** (a convention test checks it). An address that matches no page lands on
  `[locale]/[...rest]`, which shows our "not found". Route handlers (`api/`, `feed.xml`) and the sitemaps stay outside;
  the feed and the API stay in English. So do the share pictures (`opengraph-image.tsx`: no font of ours has every script): Next
  writes their address with the language in it, "en" too, so the proxy lets those through.
- **Server components** read the language by themselves, from the root param (`next/root-params`):
  `const t = useT()` in a component that doesn't wait, `await getT()` in an async one and in `generateMetadata`
  (`src/i18n/server.ts`; `useLocale()` / `getLocale()` for dates and domain texts). Nobody passes a `locale` prop for it.
- **Client components** (`'use client'`) use `useT()` / `useLocale()` from `src/i18n/client.tsx`, which only has the
  `client` namespace: it is all the browser downloads, keep it small. A component a client file imports cannot use
  `@/i18n/server` (the build fails): it takes its words as props.
- **Messages** are in `src/i18n/messages/<locale>/<namespace>.ts`: one namespace per page (`fighter`, `elo`...),
  `chrome` for the frame, `parts` / `fightParts` / `profileParts` for the components. An entry is a string, or a function
  that returns a string from the values it needs. Rules: a whole sentence per entry (never glue translated pieces in a
  component: word order changes); plurals, number formats, capitals and list joins happen inside the entry, each
  language its own way (`plural` and `formatNumber` in `src/core/format.ts`); a link or an emphasis inside a sentence is
  a `<mark>` in the text, filled in with `rich()`. A new text goes in the English table first, then in the other fifteen:
  the types fail until every language has it, and `src/conventions/i18n.spec.ts` fails if one is a copy of English or
  lost a mark.
- **The domain writes in every language too.** `modules/fights/domain/words/<locale>.ts` has the sentences of
  `story`, `eloReason`, `headlines`, `era`... The logic (which case, which numbers) stays in the domain file; the wording
  of each case is one entry. A domain function that returns words takes `locale` as its last parameter.
- **Data stays as it comes**: names of fighters, events, teams and judges, method details, article titles and bodies,
  category names. An article is shown in the language it was written in. Three things from the data are translated on
  the way out: a division or ranking list (`divisionName`), a stance (`stanceName`) and a country (`countryName` in
  `src/lib/flags.ts`, from `Intl`).
- **A translation never promises more than English does**: "our Elo favors" stays that, "won the most recent title
  fight" never becomes "champion". Dates go through `src/lib/dates.ts` with the locale; times stay in Eastern Time.
- **In a spec** the language is English; `testLocale.set('pt')` (`src/testing/locale.ts`) changes it for one test, and a
  client component is wrapped in `<LocaleProvider locale="pt">`. Assert against the table (`MESSAGES.pt...`), not
  against a translated sentence typed in the spec.
- The brand's display letter has no Cyrillic, Japanese, Chinese or Korean, and Inter has no Japanese, Chinese or Korean:
  those fall back to the system's font.
- A fighter's name stays in Latin letters, so a language that bends the words around a name writes around it: Korean puts
  both particles after a name ("Jones은(는)"), and Russian, Polish and Czech keep the name in the nominative.

## Search engines

- Every page's `generateMetadata` gives `alternates: await pageAlternates(paths.x())` (`src/lib/alternates.ts`): its own
  address and the same page in each of `SEARCH_LOCALES`. A story, a category, a tag and `/news` aren't translated: they use
  `storyAlternates`, which points every language at the plain address.
- Crawlers get the title, the canonical address and the languages in the `<head>` (`htmlLimitedBots`, `src/lib/head-bots.ts`):
  by default Next streams them into the `<body>` for Googlebot, where Google ignores them.
- `/sitemap.xml` is a list of one sitemap per language (`app/sitemaps`, at `/sitemaps/sitemap/<language>.xml`). The pages come
  from `src/lib/search-pages.ts`: a new page goes there in the same change. Of the comparisons, only the best ten of each
  division two by two are listed.
- `robots.txt` keeps crawlers out of searches and filters (`/fights?...`, `/compare?...`): endless addresses, built on every request.
  A new page with a search in its address goes on that list (`src/app/robots.ts`), and what it leads to in the sitemap.
- Structured data goes through `JsonLd` and `src/lib/structured-data.ts` (the site, breadcrumbs, an event). Names, days and
  addresses only: never our numbers or the licensed ones.
- A page has a picture for shared links: `opengraph-image.tsx` next to it, drawn by `lib/share-image.tsx`, in English. The
  one of `/daily` never gives the answer away, and one of a league never shows an Elo without its margin.

## Dates

- Every instant is `timestamptz` (`@db.Timestamptz(3)`), stored in UTC. A calendar day with no time (the day of an
  event, a birthday) is `@db.Date` and travels as `YYYY-MM-DD`. A naive `timestamp` is never used.
- A time zone is applied on purpose, with an IANA name and `Intl` (`src/lib/dates.ts`), never by the machine's clock.

## Look

A fight poster on top, a record book under it. The roles and utilities are in `src/app/globals.css`.

- Light and dark themes: the system picks, the reader can change it in the header (and go back to the system in the footer). Color with the roles (`page`, `card`, `fill`,
  `line`, `ink`, `muted`...), never with a fixed color. The header, the footer and a `band` (the top of the home page and of a fighter's page, with `data-theme="dark"`) stay dark in both.
- The brand's letter (Barlow Condensed, italic capitals) is for what a reader scans: `headline` in the `<h1>` and the name card, `title` in a section, `figure` and `num` in the
  numbers. `kicker`, `chip` and `btn` are the same family upright, in spaced capitals. Names, sentences and anything longer than a line are Inter.
- Lime is a fill: a win, points won, the main button, the open chip, one key thing per block. As a text it only goes on charcoal (a `band`, the header), never on `page` or `card`.
- A `slab` is a leaning block, as on a fight card (what is inside goes in a `slab-in`, to stand straight). It is for the tape at the top of a fighter's page (`FighterHeader`: the name
  in the middle, the drawing with our Elo under it, the record on one side and the body on the other), a result badge and a points chip. Don't lean a whole table or a paragraph.
- No boxes and no round corners. A list is a ruled table: `card` draws a thick rule on top and a thin one under, rows split with `border-line`. The winner is bold and the loser
  is muted. No text under 14px, except in the scorecard on phones and chart axes.
- A `<Suspense>` fallback has the shape of the page it stands for, on a phone and on a desktop: the same band, columns and row heights, so nothing jumps when the page
  comes in. A page that waits for its `params` has its own skeleton: `poster-skeleton` (the pages that open with a band), `record-skeleton` (a title over ruled tables),
  `story-skeleton` (a story, a fight), `listing-skeleton` (lists of stories) and `search-skeleton` (the part of a page that waits for a search). They are built from `Bone` and
  the parts in `molecules/skeleton`. A new page, or one whose top changes, gets or updates its skeleton in the same change.
- A fighter's drawing is shown large where the page is about the fighter (`FighterPhoto`), with `PhotoCredits` under it. In a row it is the small `FighterThumb`. The home page
  shows the drawings without the credits: `/image-credits` has every credit we know (the footer has only the copyright and doesn't link it).

## Database

- Tables PascalCase, columns camelCase, never renamed with `@map`. Every table has `createdAt`/`updatedAt` (a trigger
  keeps `updatedAt` current on manual edits). `src/conventions` checks all of it.
- **Every id of ours is a UUID.** An article gets its id in the domain (`Article.create`); rows that come in through an
  import or by hand get theirs from the database (`gen_random_uuid()`). Ids that belong to someone else keep their shape:
  `sourceId` (the data provider's number) and `youtubeVideoId`.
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
- Elo (`/rankings` and the fighter page) is computed in `../referee_model` (ranking v5: fights outside the UFC count too, at 41% of the weight, and have no row of their own: they move the number between two UFC nights and set the one a newcomer arrives with) and only shown here. An active fighter shows
  today's number; anyone else shows the number after the last UFC fight. Say "retired" only when `FighterRating.retired` is true.
- A chance of winning always comes from `rating.winChance` (725 points for ten wins per loss, fitted and tested in
  `../referee_model/src/site_ranking/chance_scale.py`). Never use the 400 of chess: it promises 85% and delivers 69%. Say who our Elo
  favors, never who will win, and never as betting advice.
- `/elo` explains the method to a fan, with real fights (`EloExample`). Every "how our Elo works" link goes there, and the footer too.
  Its numbers are typed by hand and logged in `../referee_model/docs/pagina_elo.md`: check them again when the ranking version changes.
  The chances in its table come from `rating.winChance`.
- `/compare/<a>-vs-<b>` (`domain/matchup.ts`) has one address per pair, in alphabetical order. `/records` lists peaks and upsets.
  The page opens with the two face to face and one bar of the chance (`MatchupHeader`; `chanceLine` says what the number means), then
  where they differ most (`domain/gap.ts`: the two numbers of each gap, never what it means for a fight), the tape in groups and the
  latest fights of each. On the chart a stretch of more than two years without a rated fight is dashed.
- `/leagues` and `/leagues/<slug>` (module `leagues`) rank the PFL, KSW, Oktagon and Rizin, each on its own, from `League` and `LeagueRank`. The numbers come
  from `../referee_model/src/ranking_ligas` and are replaced all together by `scripts/import-leagues.mjs`. Always show the margin next to the Elo and never
  say that a small gap means someone is better: neighbors are often too close to call. Don't mix these lists with `/rankings`. The Elo here can differ from the one on a
  fighter's page (that one stops at the last UFC fight). Never call a No. 1 "the champion".
- `/eras/<division>` (`domain/era.ts`) says who was our No. 1 of a division at the end of each year: the highest Elo among those who
  fought in the 18 months before, in the weight class of their last fight (whoever won the division's most recent title fight stays in it, so a
  night at another weight doesn't break a run). Three years in a row make an era. The belt next to it is
  "won the most recent title fight": the data has no vacated or stripped belts, so never call that name "the champion" there.
  `/eras` has a line per division with one square per year (`EraStrip`: an era or not); a division's page opens with its eras, draws
  the years on one line with the title fights under them (`EraTimeline`) and lists one line per spell as No. 1 (`ReignList`,
  `eras.reignStories`), which opens to show each year. The sentences about the title fight come from `eras.titleNote`.
- The chart of a fighter's Elo shades the days the fighter was the last to win a title fight of a division (`eras.titleStretches`, from `listTitleWins`): from that win until someone
  else wins a title fight there. As on `/eras`, the data has no vacated or stripped belts: label it "<division> title" with the days and the note under the chart, never "champion from X to Y".
- `/judges` (`domain/judge.ts`) counts how often each official judge gave a round to the same fighter as the other judges and as our AI
  judge, on read from `JudgeScore`; no table for it. The list has only judges with 50 fights or more. Never present it as a ranking of who
  judges best: agreeing isn't being right, and our AI judge learned from most of those rounds.
- `/numbers` (`domain/numbers.ts`) says how fights end by year and division, and how often the fighter our Elo favored won, by the chance
  `rating.winChance` gave. It only tests fights where both had more than three rated nights.
- `/countries` and `/teams` (`domain/group.ts`) are worked out from `Fighter.country` and `Fighter.team` on each import; there are no
  tables for them. Today's table gives points to our top 15 of each division, so men and women count alike. The all-time one counts the
  best 100 men and 25 women by highest Elo, only for countries: the team history has too many gaps for a fair one.
- `Fighter.gyms` says where a fighter trained and when; `domain/gym.ts` gives the team in the year of a fight. The source has years, not
  days, and many gaps: show "we don't know", never today's team, on an old fight.
- A team's record (`domain/team-record.ts`) counts only fights from a year when the fighter was surely there: not the year of a move,
  not teammates against each other. Known teams lean to famous fighters, so say the numbers run a little high and don't rank teams by them.
- The data spells one gym in several ways. `domain/team.ts` joins the spellings; add a line there only when it's surely the same gym.
- `/closest-fights` (`domain/closest.ts`) lists the fights the official cards and our AI judge had closest. Close is not wrong:
  no "robbery" there either.
- `/rankings/time-machine` (`domain/time-machine.ts`) is our ranking on any past day, worked out on read from the rating history. It shows
  the Elo each fighter had then, never what the UFC's own list said.
- `/compare/path` (`domain/path.ts`) is the shortest chain of wins from one fighter to another. It is a game: never say it tells who is better.
- `/daily` (`domain/daily.ts`) is the fighter of the day, one for everybody, drawn from the date alone (no table). The day is Eastern Time.
  **The answer never reaches the browser before the game is over**: guesses are checked by a server action (`daily/actions.ts`), and the
  blurred drawing comes from `/api/daily/picture/<day>/<step>` (made with `sharp`), whose address and headers never name the fighter.
  The reader's run is kept in `localStorage` only (`lib/daily-record.ts`).
- `FightRound.positions` (null when the round wasn't timed) has the seconds at distance, in the clinch and on the ground, and for each corner the
  control by position and where the strikes landed. `../referee_model/src/site_positions.py` writes it. `domain/style.ts` adds it up on read, only
  for fighters with six fights and 40 minutes timed.
  The map inside the fighter's page (`FighterMap`) puts it next to the average fighter; `/fighters/<slug>/similar` finds who has the closest
  habits, men with men and women with women. "Star" means a highest Elo of 2200 or more. The percentage is how many of the others are
  further away: it is about how they fight, never how good they are, and never call it "X% alike".
- Pictures for shared links are drawn in `lib/share-image.tsx` (`opengraph-image.tsx` next to each page).
- The UFC's own ranking (`OfficialRank`, the "C" badge) is there for reference. It never feeds our Elo.
- The home page headlines (`domain/headlines.ts`) and the "Why +N" texts (`domain/elo-reason.ts`) are written from the data, so
  they change by themselves after each import. A reason may only cite numbers the ranking used.
- The data is licensed. **This repository is public: never commit the export JSON**, and never expose the data as a readable API,
  feed or download.
- A fighter's picture is our own color drawing, made with AI from a photo (`public/fighters/<slug>.webp`, 640×800, from
  `referee_model/src/site_photos`): no hats, caps or glasses. The photo's author, license and source are optional: what we have is stored and
  shown by `PhotoCredits` and on `/image-credits`, and a drawing without any of it still shows. Without a picture the card shows the name.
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
