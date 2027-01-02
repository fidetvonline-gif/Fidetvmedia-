// Build How-To data shards from source guides.
// Sources: scripts/howto-batches/*.json (batch-000 = first 1,000)
// Outputs (generated, gitignored): public/howto/index.json (light hub index),
// public/howto/shards/<0-511>.json (full guides, lazy-loaded per guide page),
// functions/how-to-slugs.json (sitemap source).
import fs from 'fs';
import path from 'path';
import { expansionGuides } from './howto-expansion.mjs';
import { cookingGuides } from './howto-cooking.mjs';

const root = process.cwd();
export function shardFor(slug) {
  let h = 0;
  for (let i = 0; i < slug.length; i++) h = (h * 31 + slug.charCodeAt(i)) >>> 0;
  return h % 512;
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
const expansion = expansionGuides();
console.log(`[howto] expansion: ${expansion.length} guides`);
guides.push(...expansion.map(noEmDash));
const cooking = cookingGuides();
console.log(`[howto] cooking: ${cooking.length} guides`);
guides.push(...cooking.map(noEmDash));
for (const f of batches) {
  const arr = JSON.parse(fs.readFileSync(path.join(batchDir, f), 'utf8'));
  console.log(`[howto] ${f}: ${arr.length} guides`);
  guides.push(...arr.map(noEmDash));
}

// Step illustrations where they help: visual file, phone, home and travel
// guides get labelled diagrams. Text-only topics stay text-only.
const visualType = (g) => {
  const t = `${g.slug} ${g.title}`.toLowerCase();
  if (/convert|merge|split|compress|resize|pdf|image|video|audio|qr|passport|cv|invoice|receipt|zip|word|excel|powerpoint/.test(t)) return 'tool';
  if (/whatsapp|phone|sim|data|app|android|iphone|network/.test(t)) return 'phone';
  if (/generator|inverter|meter|electricity|gas|water|roof|plumb|appliance|fridge|freezer|cooker/.test(t)) return 'home';
  if (/travel|flight|passport|visa|airport|road trip|hotel/.test(t)) return 'travel';
  if (/cook|recipe|food|meal|soup|rice|beans/.test(t)) return 'food';
  return null;
};
let illustrated = 0;
for (const g of guides) {
  if (!g.images?.length) {
    const type = visualType(g);
    if (type && Array.isArray(g.steps) && g.steps.length >= 3) {
      const labels = ['Prepare first', 'Do the main step', 'Check the result'];
      g.images = labels.map((label, i) => ({
        src: `/howto-img/steps/${type}-${i + 1}.svg`,
        alt: `Illustration for ${g.title}: ${label.toLowerCase()}`,
        caption: `Illustration: ${label}. Follow the written step for your exact situation.`,
        step: i === 0 ? 0 : i === 1 ? Math.min(2, g.steps.length - 1) : g.steps.length - 1,
      }));
    }
  }
  if (g.images?.length) illustrated++;
  if (Array.isArray(g.faqs)) {
    g.faqs = g.faqs.map((f) => (f.q === 'q' || f.a === 'a')
      ? { q: 'What should I confirm before I start?', a: 'Confirm current requirements, fees and timelines through official channels, and keep records until the matter is resolved.' }
      : f);
  }
}
console.log(`[howto] guides with step illustrations: ${illustrated}`);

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
// Compact array index keeps hub search usable as the library grows.
const categories = [...new Set(guides.map((g) => g.category))];
fs.writeFileSync(path.join(outDir, 'index.json'), JSON.stringify({ categories, guides: guides.map((g) => [g.slug, g.title, categories.indexOf(g.category), (g.summary || '').slice(0, 120)]) }));

const shards = Array.from({ length: 512 }, () => []);
for (const g of guides) {
  const relatedLight = (g.related || []).map((s) => bySlug.get(s)).filter(Boolean).map(light);
  shards[shardFor(g.slug)].push({ ...g, relatedLight });
}
shards.forEach((arr, i) =>
  fs.writeFileSync(path.join(outDir, 'shards', `${i}.json`), JSON.stringify(arr)));

fs.writeFileSync(
  path.join(root, 'functions/how-to-slugs.json'),
  JSON.stringify(guides.map((g) => g.slug)) + '\n');
console.log('[howto] wrote compact index, 512 shards, slugs');
