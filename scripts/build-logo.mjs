/**
 * Recolors signature from new-logo.png — light stroke boost, trimmed canvas.
 * Run: node scripts/build-logo.mjs
 */
import sharp from 'sharp';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, '..');
const src = join(root, 'public/new-logo.png');
const TARGET_WIDTH = 814;

function hexRgb(hex) {
  return {
    r: parseInt(hex.slice(1, 3), 16),
    g: parseInt(hex.slice(3, 5), 16),
    b: parseInt(hex.slice(5, 7), 16),
  };
}

async function build(inkHex, outPath) {
  const ink = hexRgb(inkHex);
  const meta = await sharp(src).metadata();
  const height = Math.round(meta.height * (TARGET_WIDTH / meta.width));

  const { data, info } = await sharp(src)
    .resize(TARGET_WIDTH, height, { fit: 'fill', kernel: sharp.kernel.lanczos3 })
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  const { width, height: h } = info;
  const rgba = Buffer.alloc(width * h * 4);
  for (let i = 0, p = 0; i < data.length; i += 4, p++) {
    const a = data[i + 3];
    if (a > 14) {
      const boosted = Math.min(255, Math.round(a * 1.15 + 6));
      const o = p * 4;
      rgba[o] = ink.r;
      rgba[o + 1] = ink.g;
      rgba[o + 2] = ink.b;
      rgba[o + 3] = boosted;
    }
  }

  await sharp(rgba, { raw: { width, height: h, channels: 4 } })
    .trim({ threshold: 24 })
    .extend({
      top: 6,
      bottom: 6,
      left: 8,
      right: 8,
      background: { r: 0, g: 0, b: 0, alpha: 0 },
    })
    .png({ compressionLevel: 9 })
    .toFile(outPath);

  const outMeta = await sharp(outPath).metadata();
  console.log(`✓ ${outPath.replace(`${root}/`, '')} (${outMeta.width}x${outMeta.height})`);
}

await build('#12151c', join(root, 'public/logo-signature.png'));
await build('#ffffff', join(root, 'public/logo-signature-light.png'));
