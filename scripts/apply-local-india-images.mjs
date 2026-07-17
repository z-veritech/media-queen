/** Apply local India image copies (no network). Run: node scripts/apply-local-india-images.mjs */
import { copyFileSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { LOCAL_INDIA_COPIES } from './india-image-sources.mjs';

const __dirname = dirname(fileURLToPath(import.meta.url));
const imagesDir = join(__dirname, '../public/images');

for (const [dest, src] of Object.entries(LOCAL_INDIA_COPIES)) {
  copyFileSync(join(imagesDir, src), join(imagesDir, dest));
  console.log(`✓ ${dest} ← ${src}`);
}

const aboutPortrait = join(imagesDir, 'about-portrait.jpg');
if (!existsSync(aboutPortrait) && existsSync(join(__dirname, '../public/image.jpg'))) {
  copyFileSync(join(__dirname, '../public/image.jpg'), aboutPortrait);
  console.log('✓ about-portrait.jpg ← image.jpg');
} else if (existsSync(aboutPortrait)) {
  console.log('• about-portrait.jpg (kept — studio portrait)');
}
