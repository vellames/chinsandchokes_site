@AGENTS.md

# Key architecture decisions (summary)

Short summary of the decisions recorded in full in AGENTS.md. **Rule: any important decision that changes the
architecture must update both AGENTS.md (detail) and this summary in the same change.**

- **Shape**: one Next.js 16 app (App Router, Cache Components), React 19, strict TypeScript, npm, Node 24. Vercel +
  Supabase Postgres. Not a monorepo, no tenants, no login: the only protected surface is the publishing API (API keys).
- **Workflow**: TDD always (domain, use cases, adapters, components, routes). Definition of done: tests first, a refactor
  review of the touched code (only when it really helps; report the outcome), `npm run check` green, the touched pages
  and endpoints verified in the running app, docs reviewed (AGENTS.md, CLAUDE.md, README, `.env.example`).
- **Language**: code, comments and docs in English. Conventional Commits (commitlint + husky/lint-staged). Prettier formats all.
- **Types**: no `any`; a justified, line-scoped `eslint-disable ... -- <reason>` is the only exception.
- **Architecture**: Clean Architecture by feature module (`domain` → `application` → `infra` → `index.ts`), manual
  dependency injection in the module's `index.ts`, which is also the cache boundary. Layer boundaries are enforced by
  ESLint. The domain is pure and synchronous; **ports belong to the application layer** (`application/ports`). Modules
  may use each other's domain and application contracts, never each other's infra. Routes and components reach a module
  only through its `index.ts`.
- **Use cases**: one class per file (`*.use-case.ts`), one public method `execute(input)`, spec next to it. Time comes
  from the `Clock` port. Written entities have `create()`/`restore()`; read-only data is a plain type.
- **Shared code**: `src/core` (pure kernel), `src/application` (UseCase, pagination, Clock), `src/infra` (env config,
  Prisma client, API-key auth). `process.env` is read only in `src/infra/config`, validated with Zod.
- **Persistence**: Postgres + Prisma 7. Tables PascalCase, columns camelCase (no `@map`); every table has
  `createdAt`/`updatedAt`; every id of ours is a UUID (an article's comes from the domain, imported rows' from the
  database); instants are `timestamptz`, calendar days are `date`. RLS on with no policies. Convention tests check it.
- **Cache**: reads of whole tables use `'use cache: remote'` (shared by every server); a plain `'use cache'` is for one row. It is paid by size: the pages of a
  fighter and of a fight never read a whole list, only `getSignposts` / `getDivisionTable`; they live for a day and send each row
  once (`CareerFilter`). `robots.ts` keeps crawlers out of searches. Detail in AGENTS.md.
- **Tests**: Vitest. Unit specs next to the code (Node); components and pages in jsdom with Testing Library
  (`renderServer` for server components); Prisma adapters against a real Postgres (Testcontainers) in
  `*.integration.spec.ts`. 90% coverage gate. Tests run in UTC.
- **Components**: atomic design, each component in its own folder with its spec. Look rules in AGENTS.md ("Look"): a
  dark poster band on top (home, fighter), ruled tables with no boxes or round corners under it, the brand's letter in
  titles and numbers, lime only as a fill (as text only on charcoal). A fighter's page opens with the tape (`FighterHeader`, leaning
  `slab` blocks). A `<Suspense>` fallback has the shape of its page (`*-skeleton`, built from `Bone`), never one generic grid.
- **Fights data**: read from Postgres only, licensed (the repository is public: never commit the export or expose it as
  an API or feed), written for several promotions (`event.promotion`, never assume UFC). Elo is computed in
  `../referee_model` (ranking v5) and only shown here; a chance of winning always comes from `rating.winChance`.
  `/elo` explains the method with real fights; every "how our Elo works" link goes there and its hand-typed numbers are
  logged in `../referee_model/docs/pagina_elo.md`.
  `/leagues` (module `leagues`, tables `League` and `LeagueRank`) ranks the PFL, KSW, Oktagon and Rizin apart from the UFC, always with the margin of each number.
  Eras (`/eras`, `domain/era.ts`) are worked out on read from the rating history (year-end No. 1, three years make an era; the last winner of a division's title fight stays in it);
  no table for them. A division's page lists one line per spell as No. 1 (`eras.reignStories`), with the title fights
  said by `eras.titleNote`. A fighter's Elo chart shades the title stretches (`eras.titleStretches`): until someone else wins a
  title fight there, never "champion from X to Y". `/compare` says where two fighters differ most (`domain/gap.ts`) with the two
  numbers only, never what it means for a fight. Also on read, with no table: `/closest-fights`, `/rankings/time-machine`,
  `/compare/path`, and the fighter's map and `/fighters/<slug>/similar` (`domain/style.ts`, from `FightRound.positions`). `/daily` is a
  game drawn from the date: its answer never reaches the browser before the end (server action, blurred picture from
  `/api/daily/picture`, `sharp`). `/judges` (`domain/judge.ts`) and `/numbers` (`domain/numbers.ts`) are also worked out on read, from lean
  rows (`listJudgedRounds`, `listOutcomes`) that the pure domain adds up.
- **i18n**: 16 languages (en, pt, es, it, ru, fr, ja, zh, de, nl, sv, id, ko, cs, pl, tr), English is the source. Each has its address: English the plain one,
  the others `/pt/...`; the address alone decides (`src/proxy.ts`), never a cookie or the browser. `paths` has no language: `atoms/link`, `atoms/form` and `localePath()` add it. Search engines may list
  `SEARCH_LOCALES` (the first eight, reviewed against English), the rest is `noindex`. Every page lives in `app/[locale]/...`, still
  static. Words come from `src/i18n/messages/<locale>/<namespace>.ts` (`useT()` / `await getT()` on
  the server via `next/root-params`, `@/i18n/client` and its `client` namespace in the browser) and, for the sentences the
  domain writes, from `modules/fights/domain/words/<locale>.ts` (those functions take `locale` last). Whole sentences per
  entry, plurals and numbers inside it, `rich()` for marks. Data (names, articles) is not translated; share pictures, the
  feed and the API stay in English. Detail in AGENTS.md ("Languages").
- **SEO**: `pageAlternates` / `storyAlternates` in each page's metadata, one sitemap per language from `lib/search-pages.ts`,
  structured data in `lib/structured-data.ts`, a share picture next to each page. Detail in AGENTS.md ("Search engines").
- **Content**: every change to articles goes through the publishing API (`/api/v1`), not SQL.
