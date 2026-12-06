// Rasterize the same original Bezier S used by BrandMark, without an image service
// or new build dependency. Re-run after editing the source control points below.
import { mkdir, writeFile } from 'node:fs/promises';
import { deflateSync } from 'node:zlib';

const output = new URL('../assets/branding/', import.meta.url);
await mkdir(output, { recursive: true });
const curves = [
  [[50, 17], [43, 7], [20, 7], [15, 20]],
  [[15, 20], [10, 36], [54, 26], [53, 44]],
  [[53, 44], [52, 60], [27, 65], [16, 52]],
];
const table = Array.from({ length: 256 }, (_, index) => {
  let value = index;
  for (let bit = 0; bit < 8; bit += 1) value = value & 1 ? 0xedb88320 ^ (value >>> 1) : value >>> 1;
  return value >>> 0;
});
function chunk(type, data) {
  const body = Buffer.concat([Buffer.from(type), data]);
  let crc = 0xffffffff;
  for (const value of body) crc = table[(crc ^ value) & 255] ^ (crc >>> 8);
  const prefix = Buffer.alloc(4); prefix.writeUInt32BE(data.length);
  const suffix = Buffer.alloc(4); suffix.writeUInt32BE((crc ^ 0xffffffff) >>> 0);
  return Buffer.concat([prefix, body, suffix]);
}
function png(size, { transparent = false, monochrome = false, scale = 1 } = {}) {
  const mask = new Float32Array(size * size);
  const radius = size * scale * 3 / 72;
  for (const points of curves) {
    for (let step = 0; step <= 240; step += 1) {
      const t = step / 240; const u = 1 - t;
      const point = [0, 1].map((axis) => {
        const coordinate = u ** 3 * points[0][axis] + 3 * u * u * t * points[1][axis]
          + 3 * u * t * t * points[2][axis] + t ** 3 * points[3][axis];
        return (36 + (coordinate - 36) * scale) / 72 * size;
      });
      for (let y = Math.max(0, Math.floor(point[1] - radius - 1)); y < Math.min(size, point[1] + radius + 1); y += 1) {
        for (let x = Math.max(0, Math.floor(point[0] - radius - 1)); x < Math.min(size, point[0] + radius + 1); x += 1) {
          const coverage = Math.max(0, Math.min(1, radius + 0.5 - Math.hypot(x + 0.5 - point[0], y + 0.5 - point[1])));
          mask[y * size + x] = Math.max(mask[y * size + x], coverage);
        }
      }
    }
  }
  const raw = Buffer.alloc(size * (size * 4 + 1));
  for (let y = 0; y < size; y += 1) {
    for (let x = 0; x < size; x += 1) {
      const pixel = y * (size * 4 + 1) + 1 + x * 4;
      const alpha = mask[y * size + x];
      const gradient = Math.min(1, Math.max(0, (y / size - 0.16) / 0.68));
      const foreground = monochrome ? [255, 255, 255] : [181 - 61 * gradient, 160 + 79 * gradient, 255 - 32 * gradient];
      const glow = transparent ? 0 : Math.exp(-((x / size - 0.45) ** 2 + (y / size - 0.35) ** 2) / 0.15);
      const background = [9 + 12 * glow, 14 + 8 * glow, 27 + 25 * glow];
      for (let channel = 0; channel < 3; channel += 1) raw[pixel + channel] = Math.round(transparent ? foreground[channel] : foreground[channel] * alpha + background[channel] * (1 - alpha));
      raw[pixel + 3] = transparent ? Math.round(alpha * 255) : 255;
    }
  }
  const header = Buffer.alloc(13); header.writeUInt32BE(size); header.writeUInt32BE(size, 4); header[8] = 8; header[9] = 6;
  return Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk('IHDR', header), chunk('IDAT', deflateSync(raw)), chunk('IEND', Buffer.alloc(0))]);
}
for (const [name, size, options] of [
  ['icon.png', 1024, { scale: 0.9 }],
  ['adaptive-foreground.png', 1024, { transparent: true, scale: 0.68 }],
  ['adaptive-monochrome.png', 1024, { transparent: true, monochrome: true, scale: 0.68 }],
  ['splash.png', 256, { transparent: true, scale: 0.9 }],
  ['favicon.png', 64, { scale: 0.9 }],
]) await writeFile(new URL(name, output), png(size, options));
await writeFile(new URL('mark.svg', output), '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 72 72"><defs><linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#B5A0FF"/><stop offset="1" stop-color="#78EFDF"/></linearGradient></defs><rect width="72" height="72" rx="20" fill="#090E1B"/><path d="M50 17C43 7 20 7 15 20C10 36 54 26 53 44C52 60 27 65 16 52" stroke="url(#s)" stroke-width="6" stroke-linecap="round" fill="none"/></svg>\n');
console.log('Generated original Screamulus app, splash, adaptive, and favicon assets.');
