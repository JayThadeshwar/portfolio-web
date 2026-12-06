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
  .flatten({ background: '#121211' })
  .png()
  .toFile(new URL('apple-touch-icon.png', pub).pathname);

const og = `
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="#121211"/>
  <g stroke="#2e2d2a" stroke-width="1">
    ${Array.from({ length: 19 }, (_, i) => `<line x1="${(i + 1) * 60}" y1="0" x2="${(i + 1) * 60}" y2="630"/>`).join('')}
  </g>
  <rect x="0" y="0" width="1200" height="630" fill="#121211" opacity="0.82"/>
  <text x="80" y="120" font-family="Menlo, 'DejaVu Sans Mono', monospace" font-size="22" letter-spacing="3" fill="#8c8980">DATA ENGINEER · SOFTWARE · AI/ML</text>
  <text x="80" y="300" font-family="Georgia, 'Times New Roman', serif" font-size="104" fill="#eceae4" letter-spacing="-2">Jay Thadeshwar</text>
  <text x="80" y="380" font-family="Georgia, 'Times New Roman', serif" font-size="38" fill="#b9b6ad">Data, software and social impact.</text>
  <line x1="80" y1="470" x2="1120" y2="470" stroke="#5a5852" stroke-width="1"/>
  <line x1="80" y1="470" x2="300" y2="470" stroke="#f0804a" stroke-width="3"/>
  <text x="80" y="530" font-family="Menlo, 'DejaVu Sans Mono', monospace" font-size="24" fill="#b9b6ad">jay-thadeshwar.tech</text>
</svg>`;

await mkdir(new URL('og/', pub), { recursive: true });
await sharp(Buffer.from(og)).png({ compressionLevel: 9 }).toFile(new URL('og/default.png', pub).pathname);
console.log('Icons and Open Graph image written to public/.');
