// Draws the app icon (a small building model) and writes PNG files. Run: node tools/make-icons.js
const z = require('zlib'), fs = require('fs'), path = require('path');
const crc = b => { let c = ~0; for (const x of b) { c ^= x; for (let k = 0; k < 8; k++) c = c & 1 ? c >>> 1 ^ 0xedb88320 : c >>> 1; } return ~c >>> 0; };
const chunk = (t, d) => { const l = Buffer.alloc(4), b = Buffer.concat([Buffer.from(t), d]), c = Buffer.alloc(4); l.writeUInt32BE(d.length); c.writeUInt32BE(crc(b)); return Buffer.concat([l, b, c]); };
/* Isometric boxes, painted back to front. x runs right and down, y left and down, z up. */
const S = .104, MID = 1.92, faces = [];
const at = (x, y, z) => [.5 + (x - y) * .8660254 * S, .5 + ((x + y) / 2 - z + MID - 1.5) * S];
const box = (x, y, z, a, b, c, [top, left, right]) => faces.push(
  [top, at(x, y, z + c), at(x + a, y, z + c), at(x + a, y + b, z + c), at(x, y + b, z + c)],
  [left, at(x, y + b, z), at(x + a, y + b, z), at(x + a, y + b, z + c), at(x, y + b, z + c)],
  [right, at(x + a, y, z), at(x + a, y + b, z), at(x + a, y + b, z + c), at(x + a, y, z + c)]);
const LEFT = [169, 196, 255], RIGHT = [107, 149, 245], ROOF = [[255, 255, 255], LEFT, RIGHT], FLOOR = [[214, 226, 255], LEFT, RIGHT];
const PICKED = [[255, 221, 150], [255, 200, 87], [240, 160, 40]]; // one column stands out, like a selected element
const slab = (z, k) => box(-.25, -.25, z, 3.5, 3.5, .38, k);
const columns = (z, front) => [[0, 0], [2.5, 0], [0, 2.5], [2.5, 2.5]].forEach(([x, y], i) => box(x, y, z, .5, .5, 1.35, i === 3 ? front : FLOOR));
slab(0, FLOOR); columns(.38, FLOOR); slab(1.73, FLOOR); columns(2.11, PICKED); slab(3.46, ROOF);
const inside = (x, y, p) => { let r = false; for (let i = 0, j = p.length - 1; i < p.length; j = i++) if ((p[i][1] > y) !== (p[j][1] > y) && x < (p[j][0] - p[i][0]) * (y - p[i][1]) / (p[j][1] - p[i][1]) + p[i][0]) r = !r; return r; };
faces.reverse();
const colour = (x, y) => { const f = faces.find(([, ...p]) => inside(x, y, p)); return f ? f[0] : [37 - 17 * y, 96 - 36 * y, 224 - 66 * y]; }; // unit square
for (const n of [180, 192, 512]) {
  const s = 4, raw = Buffer.alloc((n * 3 + 1) * n);
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const a = [0, 0, 0];
    for (let i = 0; i < s; i++) for (let j = 0; j < s; j++) colour((x + (i + .5) / s) / n, (y + (j + .5) / s) / n).forEach((v, k) => a[k] += v);
    a.forEach((v, k) => raw[y * (n * 3 + 1) + 1 + x * 3 + k] = Math.round(v / s / s)); }
  const h = Buffer.alloc(13); h.writeUInt32BE(n, 0); h.writeUInt32BE(n, 4); h[8] = 8; h[9] = 2;
  fs.writeFileSync(path.join(__dirname, '../icons', `icon-${n}.png`), Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk('IHDR', h), chunk('IDAT', z.deflateSync(raw, { level: 9 })), chunk('IEND', Buffer.alloc(0))]));
}
