#!/usr/bin/env node
/**
 * Sends the rankings of the promotions other than the UFC to the site, in one request that replaces them all:
 *
 *   node scripts/import-leagues.mjs <leagues.json> [--dry-run]
 *
 * The JSON comes from referee_model/src/ranking_ligas/export.py; keep it out of git (this repository is public).
 * A fighter with no page on the site is stored with just the name.
 * Key: CC_API_KEY from the environment or .env.local. Base URL: CC_API_URL (default production).
 */
import { readFileSync } from 'node:fs';
import { config } from 'dotenv';

config({ path: ['.env.local', '.env'], quiet: true });
const [file, ...flags] = process.argv.slice(2);
const key = process.env.CC_API_KEY;
if (!file || file.startsWith('--') || !key) {
  console.error(
    'Usage: node scripts/import-leagues.mjs <leagues.json> [--dry-run]  (needs CC_API_KEY)',
  );
  process.exit(1);
}
const base = (process.env.CC_API_URL ?? 'https://www.chinsandchokes.com/api/v1').replace(/\/$/, '');
const body = JSON.parse(readFileSync(file, 'utf8'));
const total = body.leagues.reduce((sum, league) => sum + league.ranks.length, 0);
const summary = `${new URL(base).host}: ${body.leagues.map((l) => l.shortName).join(', ')}, ${total} fighters, fights through ${body.asOf}`;
if (flags.includes('--dry-run')) {
  console.log(`${summary}, ${Math.round(JSON.stringify(body).length / 1024)} KB, nothing sent`);
  process.exit(0);
}
const response = await fetch(`${base}/leagues`, {
  method: 'PUT',
  headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
  body: JSON.stringify(body),
});
if (response.ok) {
  const result = await response.json();
  console.log(`${summary}; ${result.fighters} stored, ${result.linked} with a page on the site`);
} else {
  console.error(`${summary}: ${response.status} ${(await response.text()).slice(0, 500)}`);
  process.exitCode = 1;
}
