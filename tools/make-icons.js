// Draws the app icon (a column grid with a frame) and writes PNG files. Run: node tools/make-icons.js
const z = require('zlib'), fs = require('fs'), path = require('path');
const crc = b => { let c = ~0; for (const x of b) { c ^= x; for (let k = 0; k < 8; k++) c = c & 1 ? c >>> 1 ^ 0xedb88320 : c >>> 1; } return ~c >>> 0; };
const chunk = (t, d) => { const l = Buffer.alloc(4), b = Buffer.concat([Buffer.from(t), d]), c = Buffer.alloc(4); l.writeUInt32BE(d.length); c.writeUInt32BE(crc(b)); return Buffer.concat([l, b, c]); };
const BG = [27, 80, 200], W = [255, 255, 255], G = [96, 137, 226];
function colour(x, y) { // unit square
  const P = [.27, .5, .73], on = v => P.some(p => Math.abs(v - p) < .066);
  const near = v => P.some(p => Math.abs(v - p) < .02);
  if (on(x) && on(y)) return W;
  if (x > .27 && x < .73 && (Math.abs(y - .27) < .022 || Math.abs(y - .5) < .022)) return W;
  if (y > .27 && y < .73 && (Math.abs(x - .27) < .022 || Math.abs(x - .5) < .022)) return W;
  if (near(x) && Math.abs(x - P.reduce((a, b) => Math.abs(b - x) < Math.abs(a - x) ? b : a)) < .006) return G;
  if (near(y) && Math.abs(y - P.reduce((a, b) => Math.abs(b - y) < Math.abs(a - y) ? b : a)) < .006) return G;
  return BG;
}
for (const n of [180, 192, 512]) {
  const s = 4, raw = Buffer.alloc((n * 3 + 1) * n);
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const a = [0, 0, 0];
    for (let i = 0; i < s; i++) for (let j = 0; j < s; j++) colour((x + (i + .5) / s) / n, (y + (j + .5) / s) / n).forEach((v, k) => a[k] += v);
    a.forEach((v, k) => raw[y * (n * 3 + 1) + 1 + x * 3 + k] = Math.round(v / s / s)); }
  const h = Buffer.alloc(13); h.writeUInt32BE(n, 0); h.writeUInt32BE(n, 4); h[8] = 8; h[9] = 2;
  fs.writeFileSync(path.join(__dirname, '../icons', `icon-${n}.png`), Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk('IHDR', h), chunk('IDAT', z.deflateSync(raw, { level: 9 })), chunk('IEND', Buffer.alloc(0))]));
}
