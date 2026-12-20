#!/usr/bin/env node
// Reads the A/B test of the homepage (src/data/homeExperiment.ts) from web server access logs.
//
//   node scripts/ab-report.mjs /var/log/apache2/access.log [more logs...]
//   zcat access.log.*.gz | node scripts/ab-report.mjs
//
// It expects the usual "combined" log format. A visitor is an IP address and user agent pair,
// which is only an approximation; requests from crawlers are left out.
import { createReadStream } from 'node:fs';
import { createInterface } from 'node:readline';

const LINE = /^(\S+) .*?"GET \/exp\/(\w+)\.txt\?(\S+) HTTP[^"]*" \d+ \S+(?: "[^"]*" "([^"]*)")?/;
const BOT = /bot|crawl|spider|slurp|headless|lighthouse|preview|monitor/i;

const experiments = new Map();

async function read(stream) {
  for await (const line of createInterface({ input: stream, crlfDelay: Infinity })) {
    const match = LINE.exec(line);
    if (!match) continue;
    const [, ip, experiment, query, agent = ''] = match;
    if (BOT.test(agent)) continue;
    const params = new URLSearchParams(query);
    const variant = params.get('v');
    const event = params.get('e');
    if (!variant || !event) continue;

    if (!experiments.has(experiment)) experiments.set(experiment, new Map());
    const variants = experiments.get(experiment);
    if (!variants.has(variant)) variants.set(variant, { views: 0, visitors: new Set(), goals: new Map() });
    const stats = variants.get(variant);
    const visitor = `${ip} ${agent}`;

    if (event === 'view') {
      stats.views++;
      stats.visitors.add(visitor);
    } else if (event === 'click') {
      const goal = params.get('g') ?? 'other';
      for (const name of [goal, 'any']) {
        if (!stats.goals.has(name)) stats.goals.set(name, { clicks: 0, visitors: new Set() });
        stats.goals.get(name).clicks++;
        stats.goals.get(name).visitors.add(visitor);
      }
    }
  }
}

// Wilson score interval at 95%, in percent.
function interval(hits, total) {
  if (total === 0) return '-';
  const z = 1.96;
  const p = hits / total;
  const centre = (p + (z * z) / (2 * total)) / (1 + (z * z) / total);
  const half = (z * Math.sqrt((p * (1 - p)) / total + (z * z) / (4 * total * total))) / (1 + (z * z) / total);
  const pct = (value) => (100 * Math.min(Math.max(value, 0), 1)).toFixed(1);
  return `${pct(p)}% (${pct(centre - half)}-${pct(centre + half)})`;
}

const files = process.argv.slice(2);
if (files.length === 0) await read(process.stdin);
for (const file of files) await read(createReadStream(file));

if (experiments.size === 0) console.log('No request for /exp/*.txt in these logs.');

for (const [experiment, variants] of experiments) {
  const goals = [...new Set([...variants.values()].flatMap((stats) => [...stats.goals.keys()]))]
    .filter((goal) => goal !== 'any')
    .sort();
  goals.unshift('any');

  console.log(`\nExperiment "${experiment}"`);
  console.log('Share of visitors who clicked at least one link of each kind, with its 95% interval.\n');
  const rows = [['variant', 'views', 'visitors', ...goals]];
  for (const [variant, stats] of [...variants].sort()) {
    const total = stats.visitors.size;
    rows.push([
      variant,
      String(stats.views),
      String(total),
      // A click whose view is missing from the logs still counts for one visitor at most.
      ...goals.map((goal) => interval(Math.min(stats.goals.get(goal)?.visitors.size ?? 0, total), total)),
    ]);
  }
  const widths = rows[0].map((_, column) => Math.max(...rows.map((row) => row[column].length)));
  for (const row of rows) console.log(row.map((cell, column) => cell.padEnd(widths[column])).join('  '));
  console.log('\nIntervals that overlap do not tell the variants apart yet: keep the test running.');
}
