import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const dist = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../dist');
const base = (process.env.ASTRO_BASE || '/').replace(/\/$/, '');
const errors = [];

function walk(dir) {
  const found = [];
  for (const entry of readdirSync(dir)) {
    const full = path.join(dir, entry);
    if (statSync(full).isDirectory()) found.push(...walk(full));
    else found.push(full);
  }
  return found;
}

if (!existsSync(dist)) {
  console.error('[Quality Guardian] dist/ missing. Run build first.');
  process.exit(1);
}

const mandatoryFiles = [
  '.nojekyll',
  'robots.txt',
  'sitemap.xml',
  'llms.txt',
  'llms-full.txt',
  'ai.txt',
  'ai.json',
  'robots-ai.txt',
  'brand.txt',
  'faq-ai.txt',
  'identity.json',
  'site.webmanifest',
  'sw.js',
];

for (const file of mandatoryFiles) {
  if (!existsSync(path.join(dist, file))) {
    errors.push(`Missing mandatory file in dist/: ${file}`);
  }
}

const htmlFiles = walk(dist).filter((f) => f.endsWith('.html'));
console.log(`[Quality Guardian] Auditing ${htmlFiles.length} HTML files...`);

for (const htmlFile of htmlFiles) {
  const rel = path.relative(dist, htmlFile);
  const content = readFileSync(htmlFile, 'utf8');

  const titleMatch = content.match(/<title>([^<]*)<\/title>/i);
  if (!titleMatch || !titleMatch[1].trim()) {
    errors.push(`${rel}: Missing or empty <title>`);
  }

  const descMatch = content.match(/<meta\s+name="description"\s+content="([^"]*)"/i);
  if (!descMatch || !descMatch[1].trim()) {
    errors.push(`${rel}: Missing or empty <meta name="description">`);
  }

  const canonicalMatch = content.match(/<link\s+rel="canonical"\s+href="([^"]*)"/i);
  if (!canonicalMatch || !canonicalMatch[1].startsWith('https://')) {
    errors.push(`${rel}: Missing or non-HTTPS canonical URL`);
  }

  const jsonLdMatches = content.matchAll(
    /<script\s+type="application\/ld\+json">([\s\S]*?)<\/script>/gi
  );
  for (const match of jsonLdMatches) {
    try {
      JSON.parse(match[1]);
    } catch (err) {
      errors.push(`${rel}: Invalid JSON-LD: ${err.message}`);
    }
  }

  const linkMatches = content.matchAll(/<a\b[^>]*\bhref="([^"]+)"/gi);
  for (const lm of linkMatches) {
    const href = lm[1];
    if (!href.startsWith('/') || href.startsWith('//')) continue;
    let clean = href.split('#')[0].split('?')[0];
    if (base && clean.startsWith(base)) clean = clean.slice(base.length);
    if (!clean || clean === '/') continue;

    const stripped = clean.replace(/^\/|\/$/g, '');
    const exists =
      existsSync(path.join(dist, stripped)) ||
      existsSync(path.join(dist, `${stripped}.html`)) ||
      existsSync(path.join(dist, stripped, 'index.html'));

    if (!exists) {
      errors.push(`${rel}: Broken internal link "${href}"`);
    }
  }
}

if (errors.length) {
  console.error('[Quality Guardian] Failed:');
  for (const e of errors) console.error(' ✗ ' + e);
  process.exit(1);
}

console.log(`[Quality Guardian] ✓ All ${htmlFiles.length} pages passed SEO, Schema, and link checks.`);
