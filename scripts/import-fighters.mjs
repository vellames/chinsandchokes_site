#!/usr/bin/env node
/**
 * Sends fighter profiles (bio, record, fights in other promotions) to the site, 50 per request:
 *
 *   node scripts/import-fighters.mjs <fighters.json> [--dry-run]
 *
 * The JSON comes from referee_model/src/export_fighters.py. It holds licensed data: never commit it
 * (this repository is public). Import the fights first: a profile without a fight here is skipped.
 * Key: CC_API_KEY from the environment or .env.local. Base URL: CC_API_URL (default production).
 */
import { readFileSync } from 'node:fs';
import { config } from 'dotenv';

config({ path: ['.env.local', '.env'], quiet: true });
const [file, ...flags] = process.argv.slice(2);
const key = process.env.CC_API_KEY;
if (!file || file.startsWith('--') || !key) {
  console.error(
    'Usage: node scripts/import-fighters.mjs <fighters.json> [--dry-run]  (needs CC_API_KEY)',
  );
  process.exit(1);
}
const base = (process.env.CC_API_URL ?? 'https://www.chinsandchokes.com/api/v1').replace(/\/$/, '');
const BATCH = 50;

const { fighters } = JSON.parse(readFileSync(file, 'utf8'));
let sent = 0;
let failed = 0;
const unknown = [];
for (let i = 0; i < fighters.length && !flags.includes('--dry-run'); i += BATCH) {
  const response = await fetch(`${base}/fighters`, {
    method: 'PUT',
    headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ fighters: fighters.slice(i, i + BATCH) }),
  });
  if (response.ok) {
    const result = await response.json();
    sent += result.fighters;
    unknown.push(...result.unknown);
  } else {
    failed += 1;
    console.error(`${i}–${i + BATCH}: ${response.status} ${(await response.text()).slice(0, 300)}`);
    if (response.status === 401 || response.status === 404) break;
  }
}
console.log(
  `${new URL(base).host}: ${fighters.length} profiles, ${sent} sent, ${unknown.length} without a fight here, ${failed} requests failed`,
);
if (failed > 0) process.exitCode = 1;
