/**
 * Generates application icons (SVG and PNG formats) for Capacitor Assets and Web PWA.
 * Uses pure Node.js (zlib + Buffer) without third-party dependencies.
 */
import fs from 'fs';
import path from 'path';
import zlib from 'zlib';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const assetsDir = path.resolve(__dirname, '../assets');
const iconsDir = path.resolve(assetsDir, 'icons');

if (!fs.existsSync(assetsDir)) fs.mkdirSync(assetsDir, { recursive: true });
if (!fs.existsSync(iconsDir)) fs.mkdirSync(iconsDir, { recursive: true });

// 1. Generate High-Resolution Vector SVG App Icon
const svgIconContent = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 1024" width="1024" height="1024">
  <defs>
    <linearGradient id="bgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#4f46e5" />
      <stop offset="50%" stop-color="#6366f1" />
      <stop offset="100%" stop-color="#06b6d4" />
    </linearGradient>
    <linearGradient id="cardGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="rgba(255, 255, 255, 0.25)" />
      <stop offset="100%" stop-color="rgba(255, 255, 255, 0.05)" />
    </linearGradient>
    <linearGradient id="checkGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#ffffff" />
      <stop offset="100%" stop-color="#e0e7ff" />
    </linearGradient>
    <filter id="shadow" x="-10%" y="-10%" width="130%" height="130%">
      <feDropShadow dx="0" dy="24" stdDeviation="32" flood-color="#0f172a" flood-opacity="0.35" />
    </filter>
    <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="16" result="blur" />
      <feComposite in="SourceGraphic" in2="blur" operator="over" />
    </filter>
  </defs>

  <!-- Background Base with Squircle -->
  <rect width="1024" height="1024" rx="240" fill="url(#bgGrad)" />

  <!-- Subtle ambient inner glow ring -->
  <rect x="32" y="32" width="960" height="960" rx="216" fill="none" stroke="rgba(255, 255, 255, 0.15)" stroke-width="4" />

  <!-- Floating Glassmorphic Container -->
  <rect x="192" y="192" width="640" height="640" rx="140" fill="url(#cardGrad)" stroke="rgba(255, 255, 255, 0.35)" stroke-width="6" filter="url(#shadow)" />

  <!-- Task Bullet Accent lines -->
  <rect x="272" y="300" width="120" height="28" rx="14" fill="#a5b4fc" opacity="0.8" />
  <rect x="424" y="300" width="320" height="28" rx="14" fill="#ffffff" opacity="0.9" />

  <rect x="272" y="380" width="90" height="28" rx="14" fill="#38bdf8" opacity="0.8" />
  <rect x="394" y="380" width="260" height="28" rx="14" fill="#ffffff" opacity="0.75" />

  <!-- Dynamic Checkmark Emblem -->
  <g filter="url(#shadow)">
    <circle cx="512" cy="620" r="140" fill="#ffffff" />
    <path d="M440 620 L488 668 L584 564" fill="none" stroke="#4f46e5" stroke-width="32" stroke-linecap="round" stroke-linejoin="round" />
  </g>

  <!-- Sparkle Accent -->
  <path d="M720 280 Q740 280 740 260 Q740 280 760 280 Q740 280 740 300 Q740 280 720 280 Z" fill="#fbbf24" filter="url(#glow)" />
</svg>`;

fs.writeFileSync(path.resolve(assetsDir, 'icon.svg'), svgIconContent, 'utf8');
fs.writeFileSync(path.resolve(iconsDir, 'icon.svg'), svgIconContent, 'utf8');

/**
 * Creates an uncompressed 32-bit RGBA PNG image buffer.
 */
function createMinimalPNG(width, height, fillGradient) {
  // PNG Signature
  const signature = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);

  // IHDR Chunk
  const ihdrData = Buffer.alloc(13);
  ihdrData.writeUInt32BE(width, 0);
  ihdrData.writeUInt32BE(height, 4);
  ihdrData.writeUInt8(8, 8); // bit depth 8
  ihdrData.writeUInt8(6, 9); // color type 6 (RGBA)
  ihdrData.writeUInt8(0, 10); // compression method
  ihdrData.writeUInt8(0, 11); // filter method
  ihdrData.writeUInt8(0, 12); // interlace method
  const ihdrChunk = createChunk('IHDR', ihdrData);

  // Generate Scanlines (Filter 0 + RGBA pixels)
  const rowStride = 1 + width * 4;
  const rawData = Buffer.alloc(rowStride * height);

  for (let y = 0; y < height; y++) {
    const rowOffset = y * rowStride;
    rawData.writeUInt8(0, rowOffset); // filter type: 0 (None)
    for (let x = 0; x < width; x++) {
      const pxOffset = rowOffset + 1 + x * 4;
      const { r, g, b, a } = fillGradient(x, y, width, height);
      rawData.writeUInt8(r, pxOffset);
      rawData.writeUInt8(g, pxOffset + 1);
      rawData.writeUInt8(b, pxOffset + 2);
      rawData.writeUInt8(a, pxOffset + 3);
    }
  }

  const compressedData = zlib.deflateSync(rawData);
  const idatChunk = createChunk('IDAT', compressedData);
  const iendChunk = createChunk('IEND', Buffer.alloc(0));

  return Buffer.concat([signature, ihdrChunk, idatChunk, iendChunk]);
}

function createChunk(type, data) {
  const length = data.length;
  const buffer = Buffer.alloc(8 + length + 4);
  buffer.writeUInt32BE(length, 0);
  buffer.write(type, 4, 4, 'ascii');
  data.copy(buffer, 8);
  const crc = crc32(buffer.subarray(4, 8 + length));
  buffer.writeUInt32BE(crc, 8 + length);
  return buffer;
}

// Standard CRC32 table generator
function crc32(buf) {
  let table = [];
  for (let i = 0; i < 256; i++) {
    let c = i;
    for (let k = 0; k < 8; k++) {
      c = (c & 1) ? (0xedb88320 ^ (c >>> 1)) : (c >>> 1);
    }
    table[i] = c;
  }
  let crc = 0 ^ (-1);
  for (let i = 0; i < buf.length; i++) {
    crc = (crc >>> 8) ^ table[(crc ^ buf[i]) & 0xff];
  }
  return (crc ^ (-1)) >>> 0;
}

// Generate the 1024x1024 and standard icon PNGs with Indigo/Cyan gradient + Checkmark pattern
console.log('Generating PNG App Icons for Capacitor and PWA...');

function iconPixel(x, y, w, h) {
  const nx = x / w;
  const ny = y / h;
  const cx = w / 2;
  const cy = h / 2;
  const distSq = (x - cx) ** 2 + (y - cy) ** 2;
  const maxR = (w / 2) * 0.92;

  // Squircle boundary check
  const p = 4.2;
  const sqDist = Math.pow(Math.abs(x - cx) / (w * 0.44), p) + Math.pow(Math.abs(y - cy) / (h * 0.44), p);
  if (sqDist > 1.0) {
    return { r: 0, g: 0, b: 0, a: 0 };
  }

  // Base vibrant gradient (#4f46e5 -> #06b6d4)
  let r = Math.round(79 * (1 - nx) + 6 * nx);
  let g = Math.round(70 * (1 - ny) + 182 * ny);
  let b = Math.round(229 * (1 - (nx + ny) / 2) + 212 * ((nx + ny) / 2));
  let a = 255;

  // White checkmark circle
  const checkCircleR = w * 0.18;
  const checkCx = w * 0.5;
  const checkCy = h * 0.62;
  const cDist = Math.hypot(x - checkCx, y - checkCy);

  if (cDist < checkCircleR) {
    // Inside white circle
    r = 255; g = 255; b = 255;
    // Checkmark strokes in purple #4f46e5
    const dx1 = x - (w * 0.43);
    const dy1 = y - (h * 0.62);
    const dx2 = x - (w * 0.57);
    const dy2 = y - (h * 0.58);
    // Simple check mark math
    if ((Math.abs(dx1 + dy1) < w * 0.025 && x >= w * 0.42 && x <= w * 0.48) ||
        (Math.abs(dx2 - dy2) < w * 0.025 && x >= w * 0.47 && x <= w * 0.58)) {
      r = 79; g = 70; b = 229;
    }
  }

  // Top header task bars inside card
  if (y > h * 0.28 && y < h * 0.32 && x > w * 0.28 && x < w * 0.72) {
    r = 240; g = 245; b = 255;
  }
  if (y > h * 0.36 && y < h * 0.40 && x > w * 0.28 && x < w * 0.62) {
    r = 210; g = 230; b = 255;
  }

  return { r, g, b, a };
}

const icon1024Buffer = createMinimalPNG(1024, 1024, iconPixel);
fs.writeFileSync(path.resolve(assetsDir, 'icon.png'), icon1024Buffer);
fs.writeFileSync(path.resolve(iconsDir, 'icon-512.png'), icon1024Buffer);

const icon192Buffer = createMinimalPNG(192, 192, iconPixel);
fs.writeFileSync(path.resolve(iconsDir, 'icon-192.png'), icon192Buffer);

console.log('App icons generated successfully in assets/ and assets/icons/');
