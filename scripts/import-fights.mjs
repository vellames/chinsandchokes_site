#!/usr/bin/env node
/**
 * Sends finished fights to the site, one event per request:
 *
 *   node scripts/import-fights.mjs <fights.json> [--dry-run] [--event <slug>]
 *
 * The JSON comes from referee_model/src/export_site.py. It holds licensed data: never commit it
 * (this repository is public). Safe to run again: events are updated, `headline` and `dek` are kept.
 * Key: CC_API_KEY from the environment or .env.local. Base URL: CC_API_URL (default production).
 */
import { existsSync, readFileSync } from 'node:fs';
import { config } from 'dotenv';

config({ path: ['.env.local', '.env'], quiet: true });
const args = process.argv.slice(2);
const only = args.includes('--event') ? args[args.indexOf('--event') + 1] : null;
const file = args[0];
if (!file || file.startsWith('--')) {
  console.error('Usage: node scripts/import-fights.mjs <fights.json> [--dry-run] [--event <slug>]');
  process.exit(1);
}
const base = (process.env.CC_API_URL ?? 'https://www.chinsandchokes.com/api/v1').replace(/\/$/, '');
const key = process.env.CC_API_KEY;
if (!key) {
  console.error('Missing CC_API_KEY (env or .env.local).');
  process.exit(1);
}

const data = JSON.parse(readFileSync(file, 'utf8'));
// Photos are optional: put <slug>.webp files and their credits.json in public/fighters/ and import again.
const creditsFile = new URL('../public/fighters/credits.json', import.meta.url);
const photos = new Map(
  existsSync(creditsFile)
    ? JSON.parse(readFileSync(creditsFile, 'utf8')).map((p) => [p.slug, p])
    : [],
);

function body(event) {
  const fighterIds = new Set(event.fights.flatMap((f) => [f.a, f.b]));
  const judgeIds = new Set(event.fights.flatMap((f) => f.scores.map((s) => s.judge)));
  return {
    event,
    fighters: data.fighters
      .filter((f) => fighterIds.has(f.sourceId))
      .map((f) => {
        const p = photos.get(f.slug);
        const photo = p && {
          url: `/fighters/${f.slug}.webp`,
          author: p.author,
          license: p.license,
          licenseUrl: p.licenseUrl,
          sourceUrl: p.source,
        };
        return photo ? { ...f, photo } : f;
      }),
    judges: data.judges.filter((j) => judgeIds.has(j.sourceId)),
  };
}

const events = data.events.filter((e) => !only || e.slug === only);
let sent = 0;
let failed = 0;
for (const event of events) {
  if (args.includes('--dry-run')) {
    console.log(`${event.slug}: ${event.fights.length} fights`);
    continue;
  }
  const response = await fetch(`${base}/fight-events`, {
    method: 'PUT',
    headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(body(event)),
  });
  if (response.ok) sent += (await response.json()).fights;
  else {
    failed += 1;
    console.error(`${event.slug}: ${response.status} ${(await response.text()).slice(0, 300)}`);
    if (response.status === 401 || response.status === 404) break;
  }
}
console.log(
  `${new URL(base).host}: ${events.length} events, ${sent} fights sent, ${failed} failed`,
);
if (failed > 0) process.exitCode = 1;
