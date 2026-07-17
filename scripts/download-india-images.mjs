/**
 * Downloads India-only images from Wikimedia Commons into public/images/.
 * Preserves verified India images already on disk.
 * Run: node scripts/download-india-images.mjs
 */
import { writeFileSync, copyFileSync, existsSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { INDIA_IMAGE_SOURCES, VERIFIED_INDIA_FILES, LOCAL_INDIA_COPIES } from './india-image-sources.mjs';

const __dirname = dirname(fileURLToPath(import.meta.url));
const imagesDir = join(__dirname, '../public/images');
const portraitSrc = join(__dirname, '../public/image.jpg');

mkdirSync(imagesDir, { recursive: true });

async function resolveWikiUrl(wikiTitle) {
  const title = wikiTitle.startsWith('File:') ? wikiTitle : `File:${wikiTitle}`;
  const api = new URL('https://commons.wikimedia.org/w/api.php');
  api.searchParams.set('action', 'query');
  api.searchParams.set('titles', title);
  api.searchParams.set('prop', 'imageinfo');
  api.searchParams.set('iiprop', 'url');
  api.searchParams.set('iiurlwidth', '1280');
  api.searchParams.set('format', 'json');

  const res = await fetch(api, {
    headers: { 'User-Agent': 'MediaQueenSite/1.0 (India image setup)' },
  });
  if (!res.ok) throw new Error(`API ${res.status} for ${title}`);

  const data = await res.json();
  const page = Object.values(data.query?.pages || {})[0];
  if (!page || page.missing !== undefined) {
    return searchWikiImage(wikiTitle.replace(/\.jpg$/i, ''));
  }

  const info = page.imageinfo?.[0];
  const url = info?.thumburl || info?.url;
  if (!url) throw new Error(`No URL for ${title}`);
  return url;
}

async function searchWikiImage(query) {
  const api = new URL('https://commons.wikimedia.org/w/api.php');
  api.searchParams.set('action', 'query');
  api.searchParams.set('generator', 'search');
  api.searchParams.set('gsrsearch', query);
  api.searchParams.set('gsrnamespace', '6');
  api.searchParams.set('prop', 'imageinfo');
  api.searchParams.set('iiprop', 'url');
  api.searchParams.set('iiurlwidth', '1280');
  api.searchParams.set('format', 'json');

  const res = await fetch(api, {
    headers: { 'User-Agent': 'MediaQueenSite/1.0 (India image setup)' },
  });
  const data = await res.json();
  const pages = Object.values(data.query?.pages || {});
  for (const page of pages) {
    const info = page.imageinfo?.[0];
    const url = info?.thumburl || info?.url;
    if (url && !url.endsWith('.pdf')) return url;
  }
  throw new Error(`No search result for: ${query}`);
}

async function downloadFile(filename, url, retries = 3) {
  for (let attempt = 1; attempt <= retries; attempt++) {
    const res = await fetch(url, {
      headers: { 'User-Agent': 'MediaQueenSite/1.0 (India image setup)' },
    });
    if (res.status === 429 && attempt < retries) {
      await sleep(2000 * attempt);
      continue;
    }
    if (!res.ok) throw new Error(`HTTP ${res.status} for ${filename}`);
    const buf = Buffer.from(await res.arrayBuffer());
    writeFileSync(join(imagesDir, filename), buf);
    console.log(`✓ ${filename} (${(buf.length / 1024).toFixed(0)} KB)`);
    return;
  }
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

const FALLBACK_SOURCES = [
  'tl-national-policy.jpg',
  'post-state-reforms.jpg',
  'tl-cultural-renaissance.jpg',
  'pc-voter-outreach.jpg',
  'cp-vision-bharat.jpg',
  'cp-integrity.jpg',
];

const entries = Object.entries(INDIA_IMAGE_SOURCES);
console.log(`Processing ${entries.length} India images…\n`);

for (const [filename, { wiki }] of entries) {
  const destPath = join(imagesDir, filename);
  if (existsSync(destPath)) {
    console.log(`• ${filename} (exists)`);
    continue;
  }
  if (VERIFIED_INDIA_FILES.has(filename)) {
    console.log(`↓ ${filename} (verified India — downloading)`);
  }
  try {
    const url = await resolveWikiUrl(wiki);
    await sleep(800);
    await downloadFile(filename, url);
  } catch (err) {
    const localSrc = LOCAL_INDIA_COPIES[filename] || FALLBACK_SOURCES.find((name) => existsSync(join(imagesDir, name)));
    if (!localSrc || !existsSync(join(imagesDir, localSrc))) {
      throw new Error(`No image source for ${filename}: ${err.message}`);
    }
    copyFileSync(join(imagesDir, localSrc), destPath);
    console.log(`⚠ ${filename} (local India copy from ${localSrc})`);
  }
}

if (existsSync(portraitSrc) && !existsSync(join(imagesDir, 'about-portrait.jpg'))) {
  copyFileSync(portraitSrc, join(imagesDir, 'about-portrait.jpg'));
  console.log('✓ about-portrait.jpg (copied from image.jpg)');
} else if (existsSync(join(imagesDir, 'about-portrait.jpg'))) {
  console.log('• about-portrait.jpg (kept — studio portrait)');
}
console.log('\nDone.');
