// Draws icon.png: a ring around three rising bars (a count going up). Same style as the
// dotusdpeg and explorer icons. No image dependency: node zlib only,
// 4x supersampled so the edges are smooth.
import { deflateSync, crc32 } from "node:zlib";
import { writeFileSync } from "node:fs";

const N = 512, SS = 4;
const BG = [22, 24, 27], RING = [60, 207, 145], LINE = [242, 242, 240];
const cx = 256, cy = 256, rOuter = 200, rInner = 174;
// Three bars of rising height, bottoms aligned, centred in the ring.
const BARS = [[178, 300], [236, 246], [294, 192]]; // [left x, top y]
const BAR_W = 40, BAR_BOTTOM = 338, RADIUS = 8;
const inBar = (x, y, [bx, top]) => {
  if (x < bx || x > bx + BAR_W || y < top || y > BAR_BOTTOM) return false;
  const rx = Math.min(x - bx, bx + BAR_W - x), ry = Math.min(y - top, BAR_BOTTOM - y);
  return rx >= RADIUS || ry >= RADIUS || Math.hypot(RADIUS - rx, RADIUS - ry) <= RADIUS;
};
const shade = (x, y) => {
  const d = Math.hypot(x - cx, y - cy);
  if (d <= rOuter && d >= rInner) return RING;
  if (BARS.some((b) => inBar(x, y, b))) return LINE;
  return BG;
};

const raw = Buffer.alloc(N * (N * 3 + 1));
for (let y = 0; y < N; y++) {
  raw[y * (N * 3 + 1)] = 0; // filter: none
  for (let x = 0; x < N; x++) {
    const acc = [0, 0, 0];
    for (let sy = 0; sy < SS; sy++) for (let sx = 0; sx < SS; sx++) {
      const c = shade(x + (sx + 0.5) / SS, y + (sy + 0.5) / SS);
      acc[0] += c[0]; acc[1] += c[1]; acc[2] += c[2];
    }
    const o = y * (N * 3 + 1) + 1 + x * 3;
    for (let k = 0; k < 3; k++) raw[o + k] = Math.round(acc[k] / (SS * SS));
  }
}
const chunk = (type, data) => {
  const len = Buffer.alloc(4); len.writeUInt32BE(data.length);
  const body = Buffer.concat([Buffer.from(type), data]);
  const crc = Buffer.alloc(4); crc.writeUInt32BE(crc32(body) >>> 0);
  return Buffer.concat([len, body, crc]);
};
const ihdr = Buffer.alloc(13);
ihdr.writeUInt32BE(N, 0); ihdr.writeUInt32BE(N, 4); ihdr[8] = 8; ihdr[9] = 2; // 8-bit RGB
writeFileSync(new URL("./icon.png", import.meta.url), Buffer.concat([
  Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
  chunk("IHDR", ihdr), chunk("IDAT", deflateSync(raw, { level: 9 })), chunk("IEND", Buffer.alloc(0)),
]));
console.log("icon.png written");
