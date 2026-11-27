// Friday 27 November 2026 — The World in One Day.
// A newspaper poster drawn pixel by pixel with Node's standard library only.
// No network, no randomness, no clock: the same bytes come out every run.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { deflateSync } from 'node:zlib';

const W = 1024;
const H = 1024;

type RGB = [number, number, number];
const PAPER: RGB = [246, 242, 231];
const INK: RGB = [22, 22, 20];
const RED: RGB = [176, 32, 22];
const ORANGE: RGB = [226, 110, 28];
const AMBER: RGB = [232, 178, 90];
const BLUE: RGB = [32, 72, 122];
const SKY: RGB = [214, 196, 168];
const GREY: RGB = [112, 112, 106];
const DARK: RGB = [58, 58, 56];
const TEAL: RGB = [22, 108, 108];
const GOLD: RGB = [188, 148, 38];

const px = new Uint8Array(W * H * 3);
for (let i = 0; i < W * H; i++) {
  px[i * 3] = PAPER[0];
  px[i * 3 + 1] = PAPER[1];
  px[i * 3 + 2] = PAPER[2];
}

function set(x: number, y: number, c: RGB): void {
  if (x < 0 || y < 0 || x >= W || y >= H) return;
  const i = (y * W + x) * 3;
  px[i] = c[0];
  px[i + 1] = c[1];
  px[i + 2] = c[2];
}

function rect(x: number, y: number, w: number, h: number, c: RGB): void {
  for (let yy = y; yy < y + h; yy++) {
    for (let xx = x; xx < x + w; xx++) set(xx, yy, c);
  }
}

function hline(x: number, y: number, w: number, c: RGB): void {
  rect(x, y, w, 1, c);
}

function vline(x: number, y: number, h: number, c: RGB): void {
  rect(x, y, 1, h, c);
}

function line(x0: number, y0: number, x1: number, y1: number, c: RGB): void {
  const dx = Math.abs(x1 - x0);
  const dy = -Math.abs(y1 - y0);
  const sx = x0 < x1 ? 1 : -1;
  const sy = y0 < y1 ? 1 : -1;
  let err = dx + dy;
  let x = x0;
  let y = y0;
  for (;;) {
    set(x, y, c);
    if (x === x1 && y === y1) break;
    const e2 = 2 * err;
    if (e2 >= dy) { err += dy; x += sx; }
    if (e2 <= dx) { err += dx; y += sy; }
  }
}

function circle(cx: number, cy: number, r: number, c: RGB): void {
  for (let y = -r; y <= r; y++) {
    for (let x = -r; x <= r; x++) {
      if (x * x + y * y <= r * r) set(cx + x, cy + y, c);
    }
  }
}

function tri(x1: number, y1: number, x2: number, y2: number, x3: number, y3: number, c: RGB): void {
  const minX = Math.min(x1, x2, x3);
  const maxX = Math.max(x1, x2, x3);
  const minY = Math.min(y1, y2, y3);
  const maxY = Math.max(y1, y2, y3);
  const d = (x2 - x1) * (y3 - y1) - (y2 - y1) * (x3 - x1);
  if (d === 0) return;
  for (let y = minY; y <= maxY; y++) {
    for (let x = minX; x <= maxX; x++) {
      const a = ((x2 - x) * (y3 - y) - (y2 - y) * (x3 - x)) / d;
      const b = ((x3 - x) * (y1 - y) - (y3 - y) * (x1 - x)) / d;
      const cc = 1 - a - b;
      if (a >= 0 && b >= 0 && cc >= 0) set(x, y, c);
    }
  }
}

// 5x7 pixel font, '#' = on, '.' = off. Uppercase + digits + punctuation.
const FONT: Record<string, string[]> = {
  A: ['01110', '10001', '10001', '11111', '10001', '10001', '10001'],
  B: ['11110', '10001', '10001', '11110', '10001', '10001', '11110'],
  C: ['01110', '10001', '10000', '10000', '10000', '10001', '01110'],
  D: ['11110', '10001', '10001', '10001', '10001', '10001', '11110'],
  E: ['11111', '10000', '10000', '11110', '10000', '10000', '11111'],
  F: ['11111', '10000', '10000', '11110', '10000', '10000', '10000'],
  G: ['01110', '10001', '10000', '10111', '10001', '10001', '01111'],
  H: ['10001', '10001', '10001', '11111', '10001', '10001', '10001'],
  I: ['01110', '00100', '00100', '00100', '00100', '00100', '01110'],
  J: ['00111', '00010', '00010', '00010', '00010', '10010', '01100'],
  K: ['10001', '10010', '10100', '11000', '10100', '10010', '10001'],
  L: ['10000', '10000', '10000', '10000', '10000', '10000', '11111'],
  M: ['10001', '11011', '10101', '10101', '10001', '10001', '10001'],
  N: ['10001', '11001', '10101', '10011', '10001', '10001', '10001'],
  O: ['01110', '10001', '10001', '10001', '10001', '10001', '01110'],
  P: ['11110', '10001', '10001', '11110', '10000', '10000', '10000'],
  Q: ['01110', '10001', '10001', '10001', '10101', '10010', '01101'],
  R: ['11110', '10001', '10001', '11110', '10100', '10010', '10001'],
  S: ['01111', '10000', '10000', '01110', '00001', '00001', '11110'],
  T: ['11111', '00100', '00100', '00100', '00100', '00100', '00100'],
  U: ['10001', '10001', '10001', '10001', '10001', '10001', '01110'],
  V: ['10001', '10001', '10001', '10001', '10001', '01010', '00100'],
  W: ['10001', '10001', '10001', '10101', '10101', '11011', '10001'],
  X: ['10001', '10001', '01010', '00100', '01010', '10001', '10001'],
  Y: ['10001', '10001', '01010', '00100', '00100', '00100', '00100'],
  Z: ['11111', '00001', '00010', '00100', '01000', '10000', '11111'],
  '0': ['01110', '10001', '10011', '10101', '11001', '10001', '01110'],
  '1': ['00100', '01100', '00100', '00100', '00100', '00100', '01110'],
  '2': ['01110', '10001', '00001', '00110', '01000', '10000', '11111'],
  '3': ['11111', '00010', '00100', '00010', '00001', '10001', '01110'],
  '4': ['00010', '00110', '01010', '10010', '11111', '00010', '00010'],
  '5': ['11111', '10000', '11110', '00001', '00001', '10001', '01110'],
  '6': ['00110', '01000', '10000', '11110', '10001', '10001', '01110'],
  '7': ['11111', '00001', '00010', '00100', '01000', '01000', '01000'],
  '8': ['01110', '10001', '10001', '01110', '10001', '10001', '01110'],
  '9': ['01110', '10001', '10001', '01111', '00001', '00010', '01100'],
  ' ': ['00000', '00000', '00000', '00000', '00000', '00000', '00000'],
  '.': ['00000', '00000', '00000', '00000', '00000', '01100', '01100'],
  ',': ['00000', '00000', '00000', '00000', '01100', '01100', '01000'],
  ':': ['00000', '01100', '01100', '00000', '01100', '01100', '00000'],
  ';': ['00000', '01100', '01100', '00000', '01100', '01100', '01000'],
  '!': ['00100', '00100', '00100', '00100', '00100', '00000', '00100'],
  '?': ['01110', '10001', '00001', '00110', '00100', '00000', '00100'],
  "'": ['00100', '00100', '01000', '00000', '00000', '00000', '00000'],
  '"': ['01010', '01010', '00000', '00000', '00000', '00000', '00000'],
  '-': ['00000', '00000', '00000', '01110', '00000', '00000', '00000'],
  '(': ['00010', '00100', '01000', '01000', '01000', '00100', '00010'],
  ')': ['01000', '00100', '00010', '00010', '00010', '00100', '01000'],
  '/': ['00001', '00010', '00010', '00100', '01000', '01000', '10000'],
  '%': ['10001', '10010', '00010', '00100', '01000', '01001', '10001'],
  '&': ['01100', '10010', '10100', '01000', '10101', '10010', '01101'],
  '+': ['00000', '00100', '00100', '11111', '00100', '00100', '00000'],
  '=': ['00000', '00000', '11111', '00000', '11111', '00000', '00000'],
  $: ['00100', '01111', '10100', '01110', '00101', '11110', '00100'],
  '*': ['00000', '10101', '01110', '10101', '00000', '00000', '00000'],
  '°': ['01110', '01010', '01110', '00000', '00000', '00000', '00000'],
  '•': ['00000', '00000', '01110', '01110', '01110', '00000', '00000'],
};

function textWidth(s: string, scale: number): number {
  return s.length * 6 * scale - scale;
}

function drawText(s: string, x: number, y: number, scale: number, c: RGB): void {
  s = s.toUpperCase();
  let cx = x;
  for (const ch of s) {
    const g = FONT[ch] ?? FONT['?'];
    for (let row = 0; row < 7; row++) {
      for (let col = 0; col < 5; col++) {
        if (g[row][col] === '1') {
          rect(cx + col * scale, y + row * scale, scale, scale, c);
        }
      }
    }
    cx += 6 * scale;
  }
}

function drawTextCentered(s: string, cx: number, y: number, scale: number, c: RGB): void {
  drawText(s, cx - Math.floor(textWidth(s, scale) / 2), y, scale, c);
}

function wrap(s: string, scale: number, maxW: number): string[] {
  const words = s.split(' ');
  const lines: string[] = [];
  let cur = '';
  for (const w of words) {
    const t = cur === '' ? w : cur + ' ' + w;
    if (textWidth(t, scale) <= maxW) {
      cur = t;
    } else {
      if (cur !== '') lines.push(cur);
      cur = w;
    }
  }
  if (cur !== '') lines.push(cur);
  return lines;
}

function drawPara(s: string, x: number, y: number, scale: number, maxW: number, c: RGB, lh: number): number {
  const lines = wrap(s, scale, maxW);
  let yy = y;
  for (const ln of lines) {
    drawText(ln, x, yy, scale, c);
    yy += lh;
  }
  return yy;
}

// ---- PNG encoder (color type 2, filter 0, zlib level 9; fully deterministic) ----
const CRC_TABLE: number[] = (() => {
  const t: number[] = [];
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    t[n] = c >>> 0;
  }
  return t;
})();

function crc32(buf: Buffer): number {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) c = CRC_TABLE[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}

function chunk(type: string, data: Buffer): Buffer {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length, 0);
  const td = Buffer.concat([Buffer.from(type, 'ascii'), data]);
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(td), 0);
  return Buffer.concat([len, td, crc]);
}

function encodePNG(): Buffer {
  const raw = Buffer.alloc(H * (1 + W * 3));
  for (let y = 0; y < H; y++) {
    raw[y * (1 + W * 3)] = 0;
    raw.set(px.subarray(y * W * 3, (y + 1) * W * 3), y * (1 + W * 3) + 1);
  }
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(W, 0);
  ihdr.writeUInt32BE(H, 4);
  ihdr[8] = 8; // bit depth
  ihdr[9] = 2; // color type RGB
  ihdr[10] = 0;
  ihdr[11] = 0;
  ihdr[12] = 0;
  const idat = deflateSync(raw, { level: 9 });
  const sig = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
  return Buffer.concat([sig, chunk('IHDR', ihdr), chunk('IDAT', idat), chunk('IEND', Buffer.alloc(0))]);
}

function drawPoster(): void {
  // Outer double border.
  rect(16, 16, 992, 2, INK);
  rect(16, 1006, 992, 2, INK);
  rect(16, 16, 2, 994, INK);
  rect(1006, 16, 2, 994, INK);
  hline(26, 26, 972, GREY);
  hline(26, 998, 972, GREY);
  vline(26, 26, 972, GREY);
  vline(998, 26, 972, GREY);

  // Masthead.
  drawTextCentered('THE WORLD IN ONE DAY', 512, 44, 7, INK);
  hline(48, 102, 928, INK);
  hline(48, 106, 928, INK);
  drawTextCentered('FRIDAY 27 NOVEMBER 2026', 512, 116, 3, INK);
  hline(48, 144, 928, INK);

  // ---- Hero art: Gulf refinery at dusk, tanker on the water ----
  rect(48, 152, 928, 88, [232, 204, 158]);
  rect(48, 240, 928, 90, [234, 178, 96]);
  rect(48, 330, 928, 70, [226, 128, 58]);
  circle(830, 228, 52, [240, 214, 158]);
  // Smoke.
  circle(150, 258, 18, GREY);
  circle(182, 232, 14, GREY);
  circle(132, 228, 12, GREY);
  circle(330, 250, 15, GREY);
  // Refinery towers and tanks (silhouette).
  rect(110, 300, 36, 100, DARK);
  tri(110, 300, 146, 300, 128, 278, DARK);
  rect(160, 268, 30, 132, DARK);
  tri(160, 268, 190, 268, 175, 246, DARK);
  rect(205, 318, 42, 82, DARK);
  circle(300, 372, 28, DARK);
  circle(368, 378, 22, DARK);
  rect(420, 330, 60, 70, DARK);
  rect(420, 322, 60, 8, DARK);
  // Flare stack with flame.
  rect(700, 240, 14, 160, DARK);
  tri(692, 244, 722, 244, 707, 204, ORANGE);
  tri(700, 244, 714, 244, 707, 220, RED);
  // Small flame on a tower.
  tri(164, 268, 186, 268, 175, 246, ORANGE);
  // Ground and water.
  rect(48, 400, 928, 18, DARK);
  rect(48, 418, 928, 24, BLUE);
  // Tanker.
  rect(620, 402, 230, 16, DARK);
  tri(850, 402, 880, 418, 850, 418, DARK);
  rect(650, 388, 40, 14, DARK);
  rect(700, 392, 30, 10, GOLD);
  rect(740, 392, 30, 10, TEAL);
  rect(800, 390, 16, 12, RED);

  // Hero headline, deck, body, attribution.
  drawTextCentered('GULF IN FLAMES', 512, 452, 6, RED);
  drawTextCentered('OIL NEARS $100 AS STRIKES SPREAD', 512, 500, 3, INK);
  drawPara(
    "Houthis claim a hit on Ras Tanura, Saudi Arabia's biggest refinery. A projectile struck Jazan, killing one worker, and two tankers hit mines in the Strait of Hormuz. Brent settled at $96.57, its best close since 6 November.",
    48, 530, 2, 928, INK, 18,
  );
  drawTextCentered('RAS TANURA CLAIM - NOT INDEPENDENTLY VERIFIED', 512, 590, 2, RED);
  hline(48, 614, 928, INK);

  // ---- Second row: two stories ----
  // Storm art: cloud, rain, lightning, parade balloon.
  circle(140, 652, 22, DARK);
  circle(182, 640, 26, DARK);
  circle(224, 652, 22, DARK);
  rect(118, 652, 128, 12, DARK);
  line(140, 672, 130, 700, BLUE);
  line(170, 672, 160, 700, BLUE);
  line(200, 672, 190, 700, BLUE);
  line(230, 672, 220, 700, BLUE);
  tri(300, 628, 284, 662, 298, 662, GOLD);
  tri(296, 658, 310, 658, 288, 700, GOLD);
  circle(410, 648, 18, RED);
  line(410, 666, 410, 700, RED);
  drawText('STORM STOPS THANKSGIVING', 48, 708, 3, INK);
  drawPara(
    "Macy's 100th parade is put off to Saturday, a first in its history. About a million lose power and 400 flights are cancelled.",
    48, 738, 2, 448, INK, 17,
  );
  // Ukraine art: pylon and lightning.
  line(680, 700, 712, 632, DARK);
  line(744, 700, 712, 632, DARK);
  hline(686, 652, 52, DARK);
  hline(694, 668, 36, DARK);
  tri(800, 628, 786, 660, 800, 660, GOLD);
  tri(798, 656, 810, 656, 790, 696, GOLD);
  circle(880, 640, 14, GREY);
  circle(910, 652, 18, GREY);
  drawText('KYIV BRACES FOR GRID BLOW', 528, 708, 3, INK);
  drawPara(
    'Zelenskyy warns Russia may hit the power grid again. Drones kill three; a university in Kharkiv is struck.',
    528, 738, 2, 448, INK, 17,
  );
  hline(48, 816, 928, INK);

  // ---- Third row: three short stories ----
  drawText('EU SPLIT ON 45BN LOAN', 48, 826, 2, INK);
  drawPara('24 states back the plan to fund Ukraine. Talks resume in December.', 48, 846, 2, 304, INK, 16);
  drawText('TRUMP DOUBLES DOWN', 360, 826, 2, INK);
  drawPara("Tariffs stay, he says, and 'success is imminent' in Tehran. He tells Putin to pull back.", 360, 846, 2, 304, INK, 16);
  drawText('BLACK FRIDAY RUSH', 672, 826, 2, INK);
  drawPara('Shoppers hunt deals as stores cut prices deeper than last year.', 672, 846, 2, 304, INK, 16);
  hline(48, 912, 928, INK);

  // ---- Briefs strip + footer ----
  drawTextCentered('NZ COUNT: LABOUR 29.88% • GERMANY VOTES ON POWER RELIEF • SIX DAYS ABOVE 2°C', 512, 924, 2, INK);
  drawTextCentered('STEELERS CUT RODGERS • DEPARDIEU TO FACE TRIAL • TWO ITALIANS KILLED IN KUWAIT', 512, 942, 2, INK);
  drawTextCentered('FRIDAY 27 NOVEMBER 2026 - THE WORLD IN ONE DAY', 512, 966, 2, GREY);
}

drawPoster();
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.png'), encodePNG());
