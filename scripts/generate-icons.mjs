/**
 * Generates raster icons and the default Open Graph image from SVG sources.
 * Run once after changing them: `node scripts/generate-icons.mjs` (uses sharp, which ships with Astro).
 * Output is committed to /public so builds need no image tooling.
 */
import sharp from 'sharp';
import { readFile, mkdir } from 'node:fs/promises';

const pub = new URL('../public/', import.meta.url);
const favicon = await readFile(new URL('favicon.svg', pub));

await sharp(favicon, { density: 384 }).resize(32, 32).png().toFile(new URL('favicon-32.png', pub).pathname);
await sharp(favicon, { density: 384 })
  .resize(180, 180)
  .flatten({ background: '#0d1020' })
  .png()
  .toFile(new URL('apple-touch-icon.png', pub).pathname);

const og = `
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <filter id="blur" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="60"/></filter>
  </defs>
  <rect width="1200" height="630" fill="#0d1020"/>
  <g filter="url(#blur)" opacity="0.55">
    <circle cx="980" cy="140" r="170" fill="#4c7dff"/>
    <circle cx="1110" cy="380" r="140" fill="#c6f432"/>
    <circle cx="880" cy="520" r="150" fill="#ff6b6b"/>
  </g>
  <text x="80" y="140" font-family="Menlo, 'DejaVu Sans Mono', monospace" font-size="26" font-weight="700" fill="#c6f432">hi, I’m Jay</text>
  <text x="80" y="280" font-family="'Helvetica Neue', Arial, sans-serif" font-size="92" font-weight="800" fill="#eef0f8" letter-spacing="-3">Jay Thadeshwar</text>
  <text x="80" y="360" font-family="'Helvetica Neue', Arial, sans-serif" font-size="36" font-weight="500" fill="#b8bfdc">Data engineer · software · AI/ML</text>
  <rect x="80" y="440" width="100" height="8" rx="4" fill="#4c7dff"/>
  <rect x="180" y="440" width="100" height="8" rx="4" fill="#c6f432"/>
  <rect x="280" y="440" width="100" height="8" rx="4" fill="#ff6b6b"/>
  <rect x="380" y="440" width="100" height="8" rx="4" fill="#ffb547"/>
  <text x="80" y="530" font-family="Menlo, 'DejaVu Sans Mono', monospace" font-size="26" fill="#b8bfdc">jay-thadeshwar.tech</text>
</svg>`;

await mkdir(new URL('og/', pub), { recursive: true });
await sharp(Buffer.from(og)).png({ compressionLevel: 9 }).toFile(new URL('og/default.png', pub).pathname);
console.log('Icons and Open Graph image written to public/.');
