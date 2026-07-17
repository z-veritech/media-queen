/**
 * Generates the 1200x630 Open Graph share card used for WhatsApp, Meta/Facebook,
 * LinkedIn and X link previews.
 *
 * Composition: navy brand panel on the left with name + tagline + descriptor,
 * portrait cover-cropped on the right, blended into the panel with a gradient.
 *
 * Output: public/og-image.jpg
 * Run: node scripts/build-og-image.mjs
 */
import sharp from 'sharp';
import { writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, '..');

const W = 1200;
const H = 630;
const PORTRAIT_W = 520;
const PORTRAIT_X = W - PORTRAIT_W;

const NAVY = '#0A1F3D';
const NAVY_DEEP = '#081729';
const ORANGE = '#f26522';
const WHITE = '#ffffff';
const MUTED = '#b9c4d4';

const portrait = await sharp(join(root, 'public/images/og-portrait.png'))
  .resize(PORTRAIT_W, H, { fit: 'cover', position: 'top' })
  .toBuffer();

const escape = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const background = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="${NAVY}"/>
      <stop offset="1" stop-color="${NAVY_DEEP}"/>
    </linearGradient>
  </defs>
  <rect x="0" y="0" width="${W}" height="${H}" fill="url(#bg)"/>
</svg>`;

const overlay = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
  <defs>
    <linearGradient id="blend" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="${NAVY}" stop-opacity="1"/>
      <stop offset="0.45" stop-color="${NAVY}" stop-opacity="0"/>
    </linearGradient>
  </defs>
  <rect x="${PORTRAIT_X}" y="0" width="${PORTRAIT_W}" height="${H}" fill="url(#blend)"/>
  <rect x="0" y="0" width="10" height="${H}" fill="${ORANGE}"/>

  <text x="72" y="150" font-family="Helvetica, Arial, sans-serif" font-size="22" font-weight="700" letter-spacing="4" fill="${ORANGE}">JOURNALIST · ENTREPRENEUR · ADVOCACY</text>

  <text x="70" y="255" font-family="Georgia, 'Times New Roman', serif" font-size="82" font-weight="700" fill="${WHITE}">Manoranjana</text>
  <text x="70" y="345" font-family="Georgia, 'Times New Roman', serif" font-size="82" font-weight="700" fill="${WHITE}">Gupta</text>

  <rect x="72" y="386" width="120" height="4" fill="${ORANGE}"/>

  <text x="72" y="452" font-family="Georgia, 'Times New Roman', serif" font-size="40" font-style="italic" fill="${ORANGE}">The Media Queen of India</text>

  <text x="72" y="512" font-family="Helvetica, Arial, sans-serif" font-size="25" fill="${MUTED}">${escape('25+ years shaping India\u2019s media &')}</text>
  <text x="72" y="548" font-family="Helvetica, Arial, sans-serif" font-size="25" fill="${MUTED}">public policy across the nation.</text>

  <text x="72" y="588" font-family="Helvetica, Arial, sans-serif" font-size="20" font-weight="700" letter-spacing="1" fill="${WHITE}">mediaqueen.netlify.app</text>
</svg>`;

const out = await sharp(Buffer.from(background))
  .composite([
    { input: portrait, left: PORTRAIT_X, top: 0 },
    { input: Buffer.from(overlay), left: 0, top: 0 },
  ])
  .jpeg({ quality: 88, mozjpeg: true })
  .toBuffer();

writeFileSync(join(root, 'public/og-image.jpg'), out);
console.log(`\u2713 public/og-image.jpg (${W}x${H})`);
