/**
 * Generates all favicon assets from public/favicon-source.png.
 * Outputs PNG sizes, an SVG wrapper, and an ICO to the repo root.
 * Run: node scripts/build-favicon.mjs
 */
import sharp from 'sharp';
import { writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, '..');
const src = join(root, 'public/favicon-source.png');

const PNG_SIZES = {
  'favicon-16.png': 16,
  'favicon-32.png': 32,
  'favicon-48.png': 48,
  'favicon-192.png': 192,
  'apple-touch-icon.png': 180,
};

/** Resize source to a square PNG buffer on a transparent canvas. */
async function square(size) {
  return sharp(src)
    .resize(size, size, {
      fit: 'contain',
      background: { r: 255, g: 255, b: 255, alpha: 0 },
      kernel: sharp.kernel.lanczos3,
    })
    .png({ compressionLevel: 9 })
    .toBuffer();
}

/** Minimal ICO writer wrapping a single PNG-encoded image. */
function pngToIco(pngBuffer, size) {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0); // reserved
  header.writeUInt16LE(1, 2); // type: icon
  header.writeUInt16LE(1, 4); // image count

  const entry = Buffer.alloc(16);
  entry.writeUInt8(size >= 256 ? 0 : size, 0); // width
  entry.writeUInt8(size >= 256 ? 0 : size, 1); // height
  entry.writeUInt8(0, 2); // palette
  entry.writeUInt8(0, 3); // reserved
  entry.writeUInt16LE(1, 4); // color planes
  entry.writeUInt16LE(32, 6); // bits per pixel
  entry.writeUInt32LE(pngBuffer.length, 8); // image size
  entry.writeUInt32LE(header.length + 16, 12); // offset

  return Buffer.concat([header, entry, pngBuffer]);
}

for (const [name, size] of Object.entries(PNG_SIZES)) {
  const buf = await square(size);
  writeFileSync(join(root, name), buf);
  console.log(`✓ ${name} (${size}x${size})`);
}

// ICO from the 48px PNG
const ico48 = await square(48);
writeFileSync(join(root, 'favicon.ico'), pngToIco(ico48, 48));
console.log('✓ favicon.ico (48x48)');

// SVG wrapper embedding a crisp 64px PNG
const svgPng = await square(64);
const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" role="img" aria-label="Manoranjana Gupta">
  <image width="64" height="64" href="data:image/png;base64,${svgPng.toString('base64')}"/>
</svg>
`;
writeFileSync(join(root, 'favicon.svg'), svg);
console.log('✓ favicon.svg (64x64)');

console.log('\nDone.');
