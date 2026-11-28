import { gzipSync } from 'node:zlib';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const dist = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../dist');
const base = (process.env.ASTRO_BASE || '/').replace(/\/$/, '');
const failures = [];
const notes = [];

function walk(dir) {
  const found = [];
  for (const entry of readdirSync(dir)) {
    const full = path.join(dir, entry);
    if (statSync(full).isDirectory()) found.push(...walk(full));
    else found.push(full);
  }
  return found;
}

function linkedAssets(html, ext) {
  const pattern =
    ext === 'js'
      ? /<script\b[^>]*\bsrc="([^"]+\.js)"/g
      : /<link\b[^>]*\bhref="([^"]+\.css)"/g;
  const urls = [];
  for (const match of html.matchAll(pattern)) urls.push(match[1]);
  return urls;
}

function readDistUrl(url) {
  let rel = url;
  if (base && rel.startsWith(base)) rel = rel.slice(base.length);
  if (rel.startsWith('/')) rel = rel.slice(1);
  return readFileSync(path.join(dist, rel));
}

function collectJs(urls, seen = new Set()) {
  for (const url of urls) {
    if (seen.has(url)) continue;
    seen.add(url);
    const source = readDistUrl(url).toString('utf8');
    const specs = [...source.matchAll(/import\s*(?:[^'"\n]+from\s*)?["'](\.[^"']+\.js)["']/g)].map(
      (m) => m[1]
    );
    const dir = path.posix.dirname(url);
    collectJs(
      specs.map((spec) => path.posix.normalize(path.posix.join(dir, spec))),
      seen
    );
  }
  return seen;
}

const files = walk(dist);
const htmlFiles = files.filter((f) => f.endsWith('.html'));
const homeHtml = readFileSync(path.join(dist, 'index.html'), 'utf8');

const homeGzip = gzipSync(Buffer.from(homeHtml)).length;
notes.push(`home HTML gzip: ${homeGzip} bytes`);
if (homeGzip > 45 * 1024) failures.push(`Home HTML ${homeGzip}B exceeds 45 KB gzip limit.`);

const cssUrls = [...new Set(linkedAssets(homeHtml, 'css'))];
let cssGzip = 0;
for (const url of cssUrls) cssGzip += gzipSync(readDistUrl(url)).length;
notes.push(`home CSS gzip: ${cssGzip} bytes across ${cssUrls.length} file(s)`);
if (cssGzip > 20 * 1024) failures.push(`CSS ${cssGzip}B exceeds 20 KB gzip limit.`);

const entryJs = linkedAssets(homeHtml, 'js');
const allJs = collectJs(entryJs);
let jsGzip = 0;
for (const url of allJs) jsGzip += gzipSync(readDistUrl(url)).length;
notes.push(`app JS gzip: ${jsGzip} bytes across ${allJs.size} file(s)`);
if (jsGzip > 45 * 1024) failures.push(`JS ${jsGzip}B exceeds 45 KB gzip limit.`);

const forbidden = ['facebook.net', 'hotjar.com', 'tiktok.com', 'doubleclick.net', 'googletagmanager.com'];
for (const file of htmlFiles) {
  const html = readFileSync(file, 'utf8');
  for (const token of forbidden) {
    if (html.includes(token)) {
      failures.push(`${path.relative(dist, file)} contains forbidden tracker: ${token}`);
    }
  }
}

for (const n of notes) console.log(n);
if (failures.length) {
  for (const f of failures) console.error('Budget Failure:', f);
  process.exit(1);
}
console.log('✓ All asset and privacy budgets passed.');
