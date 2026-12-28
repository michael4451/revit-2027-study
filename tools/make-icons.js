// Draws the app icon (a letter R built like a structure) and writes PNG files. Run: node tools/make-icons.js
const z = require('zlib'), fs = require('fs'), path = require('path');
const crc = b => { let c = ~0; for (const x of b) { c ^= x; for (let k = 0; k < 8; k++) c = c & 1 ? c >>> 1 ^ 0xedb88320 : c >>> 1; } return ~c >>> 0; };
const chunk = (t, d) => { const l = Buffer.alloc(4), b = Buffer.concat([Buffer.from(t), d]), c = Buffer.alloc(4); l.writeUInt32BE(d.length); c.writeUInt32BE(crc(b)); return Buffer.concat([l, b, c]); };
/* An extruded letter R, seen in isometric view: column, beams and an orange brace. x runs right, y up. An original drawing, not Autodesk's logo. */
const S = .082, D = 1, faces = [];
const at = ([x, y], d = 0) => [.5 + (x - 2.45 + d - D / 2) * .8660254 * S, .5 + (3 - y + (x - 2.45) / 2 - (d - D / 2) / 2) * S];
const WHITE = [255, 255, 255], TOP = [196, 214, 255], SIDE = [107, 149, 245], AMBER = [255, 190, 70], BROWN = [222, 138, 28];
const J = [3.9, 2.3], K = [2.5, 2.3], leg = [J, [5, 0], [3.6, 0], K];
const outer = [[0, 0], [0, 6], [4, 6], [4.9, 5.1], [4.9, 3.2], J, K, [1.2, 2.3], [1.2, 0]], hole = [[1.2, 3.4], [3.7, 3.4], [3.7, 4.9], [1.2, 4.9]];
/* Only edges that face up or right show their depth. All loops run clockwise, holes the other way. */
const sides = (loop, c) => loop.forEach((p, i) => { const q = loop[(i + 1) % loop.length], nx = q[1] - p[1], ny = p[0] - q[0];
  if (-nx - ny > 0 && !(c && p === K)) faces.push([c || (ny && Math.abs(ny) > Math.abs(nx) ? TOP : nx && ny ? [152, 182, 250] : SIDE), at(p), at(q), at(q, D), at(p, D)]); });
sides(outer.filter(p => p !== J && p !== K).toSpliced(5, 0, J)); sides(hole); sides(leg, BROWN);
const ring = [...outer, outer[0], ...hole, hole[0]];
faces.push([WHITE, ...ring.map(p => at(p))], [AMBER, ...leg.map(p => at(p))]);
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
