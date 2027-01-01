// Build How-To data shards from source guides.
// Sources: scripts/howto-batches/*.json (batch-000 = first 1,000)
// Outputs (generated, gitignored): public/howto/index.json (light hub index),
// public/howto/shards/<0-127>.json (full guides, lazy-loaded per guide page),
// functions/how-to-slugs.json (sitemap source).
import fs from 'fs';
import path from 'path';

const root = process.cwd();
export function shardFor(slug) {
  let h = 0;
  for (let i = 0; i < slug.length; i++) h = (h * 31 + slug.charCodeAt(i)) >>> 0;
  return h % 128;
}

// Fidelis: no em dashes in visible copy. Clean guide text at build time
// so future batches stay clean even if a source file slips one in.
const noEmDash = (v) => {
  if (typeof v === 'string') return v.replace(/ — /g, ', ').replace(/—/g, ', ');
  if (Array.isArray(v)) return v.map(noEmDash);
  if (v && typeof v === 'object') {
    return Object.fromEntries(Object.entries(v).map(([k, val]) => [k, noEmDash(val)]));
  }
  return v;
};

const base = [];
const batchDir = path.join(root, 'scripts/howto-batches');
const batches = fs.existsSync(batchDir)
  ? fs.readdirSync(batchDir).filter((f) => f.endsWith('.json')).sort()
  : [];
let guides = [...base];
for (const f of batches) {
  const arr = JSON.parse(fs.readFileSync(path.join(batchDir, f), 'utf8'));
  console.log(`[howto] ${f}: ${arr.length} guides`);
  guides.push(...arr.map(noEmDash));
}

// Validate + dedupe (first wins)
const seen = new Set();
const clean = [];
for (const g of guides) {
  if (!g.slug || !g.title || !g.category || !Array.isArray(g.steps) || g.steps.length < 2) continue;
  if (seen.has(g.slug)) continue;
  seen.add(g.slug);
  clean.push(g);
}
guides = clean;
console.log(`[howto] total ${guides.length} guides`);

const light = (g) => ({ slug: g.slug, title: g.title, category: g.category, summary: g.summary });
const bySlug = new Map(guides.map((g) => [g.slug, g]));

const outDir = path.join(root, 'public/howto');
fs.rmSync(outDir, { recursive: true, force: true });
fs.mkdirSync(path.join(outDir, 'shards'), { recursive: true });
fs.writeFileSync(path.join(outDir, 'index.json'), JSON.stringify(guides.map(light)));

const shards = Array.from({ length: 128 }, () => []);
for (const g of guides) {
  const relatedLight = (g.related || []).map((s) => bySlug.get(s)).filter(Boolean).map(light);
  shards[shardFor(g.slug)].push({ ...g, relatedLight });
}
shards.forEach((arr, i) =>
  fs.writeFileSync(path.join(outDir, 'shards', `${i}.json`), JSON.stringify(arr)));

fs.writeFileSync(
  path.join(root, 'functions/how-to-slugs.json'),
  JSON.stringify(guides.map((g) => g.slug)) + '\n');
console.log('[howto] wrote index, 128 shards, slugs');
