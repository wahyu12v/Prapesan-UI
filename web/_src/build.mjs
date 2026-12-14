// Generator halaman statis. Jalankan dari folder web:  node _src/build.mjs
// Hasil: file .html di web/, web/app/, web/toko/ — bisa dibuka langsung di browser.
import { writeFileSync, mkdirSync, readdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import * as data from './data.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const out = join(here, '..');
let n = 0;
const all = [];
for (const f of readdirSync(join(here, 'pages')).filter((x) => x.endsWith('.mjs')).sort()) {
  const pages = (await import(pathToFileURL(join(here, 'pages', f)).href)).default;
  for (const p of pages) {
    const file = join(out, p.path);
    mkdirSync(dirname(file), { recursive: true });
    writeFileSync(file, p.html);
    all.push(p.path); n++;
  }
}
// sitemap dibuat terakhir supaya berisi semua halaman
const { sitemapGroups } = await import(pathToFileURL(join(here, 'pages', 'docs.mjs')).href);
const pagesMeta = [];
for (const f of readdirSync(join(here, 'pages')).filter((x) => x.endsWith('.mjs')).sort()) pagesMeta.push(...(await import(pathToFileURL(join(here, 'pages', f)).href)).default);
pagesMeta.push({ path: 'sitemap.html', html: '<title>Semua halaman · Prapesan</title>' });
writeFileSync(join(out, 'sitemap.html'), sitemapGroups(pagesMeta)); all.push('sitemap.html'); n++;
mkdirSync(join(out, 'data'), { recursive: true });
writeFileSync(join(out, 'data', 'contoh.json'), JSON.stringify(data, null, 2));
console.log(`${n} halaman dibuat:\n` + all.join('\n'));
