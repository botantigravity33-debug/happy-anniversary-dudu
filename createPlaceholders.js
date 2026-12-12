import fs from 'fs';
import path from 'path';

const targetDir = path.join(process.cwd(), 'public', 'images');

for (let i = 1; i <= 10; i++) {
  const svgContent = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600" viewBox="0 0 800 600">
  <defs>
    <linearGradient id="grad${i}" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:#f43f5e;stop-opacity:1" />
      <stop offset="50%" style="stop-color:#be123c;stop-opacity:1" />
      <stop offset="100%" style="stop-color:#0f172a;stop-opacity:1" />
    </linearGradient>
  </defs>
  <rect width="800" height="600" fill="url(#grad${i})"/>
  <circle cx="400" cy="250" r="100" fill="#ffffff" opacity="0.15"/>
  <text x="50%" y="45%" dominant-baseline="middle" text-anchor="middle" font-family="sans-serif" font-size="40" font-weight="bold" fill="#ffffff">
    Photo #${i} Placeholder ❤️
  </text>
  <text x="50%" y="58%" dominant-baseline="middle" text-anchor="middle" font-family="sans-serif" font-size="22" fill="#fecdd3">
    Replace with your photo in public/images/photo${i}.jpg
  </text>
</svg>`;

  fs.writeFileSync(path.join(targetDir, `photo${i}.svg`), svgContent);
  fs.writeFileSync(path.join(targetDir, `photo${i}.jpg`), svgContent); // fallback SVG with jpg extension
}

console.log('Created 10 placeholder images in public/images/');
