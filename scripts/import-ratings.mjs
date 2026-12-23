#!/usr/bin/env node
/**
 * Sends every fighter's Elo, ranks and Elo history, and the UFC's own ranking, to the site, in one request that replaces them all:
 *
 *   node scripts/import-ratings.mjs <ratings.json> [--dry-run]
 *
 * The JSON comes from referee_model/src/site_ranking/export.py; keep it out of git (this repository is public).
 * Import the fights first: a fighter or fight that isn't on the site is skipped.
 * Key: CC_API_KEY from the environment or .env.local. Base URL: CC_API_URL (default production).
 */
import { readFileSync } from 'node:fs';
import { config } from 'dotenv';

config({ path: ['.env.local', '.env'], quiet: true });
const [file, ...flags] = process.argv.slice(2);
const key = process.env.CC_API_KEY;
if (!file || file.startsWith('--') || !key) {
  console.error(
    'Usage: node scripts/import-ratings.mjs <ratings.json> [--dry-run]  (needs CC_API_KEY)',
  );
  process.exit(1);
}
const base = (process.env.CC_API_URL ?? 'https://www.chinsandchokes.com/api/v1').replace(/\/$/, '');
const { asOf, fighters, official } = JSON.parse(readFileSync(file, 'utf8'));
const body = {
  asOf,
  fighters: fighters.map((f) => ({
    ...f,
    history: f.history.map(({ fight, before, after, why }) => ({ fight, before, after, why })),
  })),
  official,
};
const summary = `${new URL(base).host}: ${fighters.length} fighters, fights through ${asOf}`;
if (flags.includes('--dry-run')) {
  console.log(`${summary}, ${Math.round(JSON.stringify(body).length / 1024)} KB, nothing sent`);
  process.exit(0);
}
const response = await fetch(`${base}/ratings`, {
  method: 'PUT',
  headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
  body: JSON.stringify(body),
});
if (response.ok) {
  const result = await response.json();
  console.log(
    `${summary}; ${result.fighters} stored, ${result.changes} fight nights, ${result.unknown.length} not on the site`,
  );
} else {
  console.error(`${summary}: ${response.status} ${(await response.text()).slice(0, 500)}`);
  process.exitCode = 1;
}
