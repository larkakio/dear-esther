/**
 * Generates distinct JPG app icon (1:1, max 1024) and thumbnail (1.91:1), max 1MB each.
 * Run: node scripts/generate-assets.mjs
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const publicDir = path.join(__dirname, "..", "public");

const iconSvg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="1024" height="1024" viewBox="0 0 1024 1024">
  <defs>
    <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:#080510"/>
      <stop offset="45%" style="stop-color:#12081c"/>
      <stop offset="100%" style="stop-color:#050812"/>
    </linearGradient>
    <radialGradient id="glow" cx="35%" cy="30%" r="55%">
      <stop offset="0%" style="stop-color:#22d3ee;stop-opacity:0.55"/>
      <stop offset="55%" style="stop-color:#a855f7;stop-opacity:0.2"/>
      <stop offset="100%" style="stop-color:#080510;stop-opacity:0"/>
    </radialGradient>
    <radialGradient id="glow2" cx="70%" cy="75%" r="45%">
      <stop offset="0%" style="stop-color:#e879f9;stop-opacity:0.45"/>
      <stop offset="100%" style="stop-color:#080510;stop-opacity:0"/>
    </radialGradient>
  </defs>
  <rect width="1024" height="1024" fill="url(#bg)"/>
  <rect width="1024" height="1024" fill="url(#glow)"/>
  <rect width="1024" height="1024" fill="url(#glow2)"/>
  <text x="512" y="540" text-anchor="middle" font-family="system-ui,sans-serif" font-size="120" font-weight="700" fill="#22d3ee" style="filter:blur(0.5px)">ND</text>
  <text x="512" y="700" text-anchor="middle" font-family="system-ui,sans-serif" font-size="36" letter-spacing="0.35em" fill="#fbbf24" opacity="0.85">NEON DRIFT</text>
</svg>`;

const thumbW = 1910;
const thumbH = 1000;
const thumbSvg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="${thumbW}" height="${thumbH}" viewBox="0 0 ${thumbW} ${thumbH}">
  <defs>
    <linearGradient id="tb" x1="0%" y1="50%" x2="100%" y2="50%">
      <stop offset="0%" style="stop-color:#0c0618"/>
      <stop offset="35%" style="stop-color:#1a0a24"/>
      <stop offset="70%" style="stop-color:#0a1628"/>
      <stop offset="100%" style="stop-color:#050510"/>
    </linearGradient>
    <linearGradient id="beam" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" style="stop-color:#22d3ee;stop-opacity:0"/>
      <stop offset="50%" style="stop-color:#22d3ee;stop-opacity:0.9"/>
      <stop offset="100%" style="stop-color:#e879f9;stop-opacity:0"/>
    </linearGradient>
  </defs>
  <rect width="${thumbW}" height="${thumbH}" fill="url(#tb)"/>
  <rect x="0" y="420" width="${thumbW}" height="160" fill="url(#beam)" opacity="0.65"/>
  <text x="${thumbW / 2}" y="480" text-anchor="middle" font-family="system-ui,sans-serif" font-size="72" font-weight="700" fill="#f0fdfa">Neon Drift</text>
  <text x="${thumbW / 2}" y="560" text-anchor="middle" font-family="system-ui,sans-serif" font-size="28" letter-spacing="0.4em" fill="#fbbf24" opacity="0.9">LETTERS IN STATIC</text>
</svg>`;

async function main() {
  if (!fs.existsSync(publicDir)) fs.mkdirSync(publicDir, { recursive: true });

  const iconPath = path.join(publicDir, "icon.jpg");
  const thumbPath = path.join(publicDir, "thumbnail.jpg");

  await sharp(Buffer.from(iconSvg))
    .jpeg({ quality: 88, mozjpeg: true })
    .toFile(iconPath);

  await sharp(Buffer.from(thumbSvg))
    .jpeg({ quality: 88, mozjpeg: true })
    .toFile(thumbPath);

  for (const p of [iconPath, thumbPath]) {
    const st = fs.statSync(p);
    const kb = (st.size / 1024).toFixed(1);
    console.log(`${path.basename(p)}: ${kb} KB`);
    if (st.size > 1024 * 1024) {
      console.warn(`Warning: ${p} exceeds 1MB`);
    }
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
