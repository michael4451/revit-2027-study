// Content and spacing checks. Run: node tools/check.js
const fs = require('fs'), path = require('path'), assert = require('assert'), vm = require('vm');
global.window = global; const root = path.join(__dirname, '..');
for (const f of ['lessons-1', 'lessons-2', 'reference', 'tree', 'figures', 'dialogs', 'checks', 'practice-data']) vm.runInThisContext(fs.readFileSync(path.join(root, 'js', f + '.js'), 'utf8'), f);
const ids = new Set(LESSONS.map(l => l.id)); assert.equal(ids.size, LESSONS.length); assert.deepEqual(Object.keys(CHECKS).sort(), [...ids].sort());
const used = LESSONS.map(l => l.body).join(); Object.keys(FIG).forEach(f => assert(used.includes('{{' + f + '}}'), 'unused figure ' + f));
for (const l of LESSONS) {
  assert(l.t && l.goal && l.quiz.length === 3, l.id);
  l.quiz.forEach(q => assert(q[1].length === 4 && new Set(q[1]).size === 4 && q[2], l.id + ' ' + q[0]));
  for (const m of l.body.matchAll(/\{\{(\w+)\}\}/g)) assert(FIG[m[1]] || INTERACTIVE[m[1]], 'figure ' + m[1]);
  const [pages, open] = CHECKS[l.id]; assert(pages.length && Array.isArray(open), l.id + ' has no official pages');
  pages.forEach(p => assert(p.length === 3 && /^[A-Za-z]+\/[0-9A-F-]{36}$/.test(p[1]), l.id + ' ' + p[0]));
  assert.equal(new Set(pages.map(p => p[1])).size, pages.length, l.id);
  assert(/\{\{\w+\}\}/.test(l.body), l.id + ' has no figure');
  let cols = 0;
  for (const s of l.body.split('\n')) {
    if (s[0] === '|') { const n = s.split('|').length; assert(!cols || n === cols, l.id + ' table: ' + s); cols = n; }
    else { cols = 0; assert(!/^[A-Z!]>(?! )/.test(s), s); }
  }
}
[...WHATSNEW.map(w => w.lesson), ...CARDS.map(c => c[2]), ...PROJECT.map(p => p.l)].forEach(i => assert(ids.has(i), i));
[...LESSONS.map(l => l.body).join().matchAll(/lessons? ([A-H]\d)/g)].forEach(m => assert(ids.has(m[1]), m[1]));
assert.equal(new Set(CARDS.map(c => c[0])).size, CARDS.length);

for (const [task, ok, note, l] of EX.FIND) { assert(task && note && ids.has(l)); ok.forEach(p => { const [a, b, c] = p.split('>'); assert(EX.RIBBON[a]?.[b]?.includes(c), p); }); }
for (const e of EX.FIX) { assert(ids.has(e.l) && e.w && e.f); [e.c, e.x].forEach(o => assert(o.length === 4 && new Set(o).size === 4, e.t)); }
for (const e of EX.ORDER) assert(ids.has(e.l) && e.w && new Set(e.s).size === e.s.length, e.t);
for (const e of EX.CALC) { assert(ids.has(e.l)); for (let i = 0; i < 300; i++) { const p = e.make(), shown = +p.s.match(/= (-?[\d.]+)(?: [^ ]+)?$/)[1];
  assert(Number.isFinite(p.a) && p.a > 0 && Math.abs(shown - p.a) <= Math.max(p.a * .006, .051), e.t + ' ' + p.s); assert(!/\d\.\d{4,}/.test(p.q + p.s), p.q + p.s); if (p.exact) assert(Number.isInteger(p.a)); } }

// Lesson tree
assert.deepEqual(Object.keys(TREE).sort(), [...ids].sort());
const seq = LESSONS.map(l => l.id), at = new Map(Object.entries(TREE).map(([i, t]) => [t[0] + ',' + t[1], i])); assert.equal(at.size, ids.size, 'two lessons in one cell');
const up = i => new Set(TREE[i][2].flatMap(p => [p, ...up(p)]));
for (const [i, [r, c, P]] of Object.entries(TREE)) { assert(P.length || i === 'A1', i); assert(P.length < 3 && c < 6);
  for (const p of P) { const [pr, pc] = TREE[p]; assert(seq.indexOf(p) < seq.indexOf(i) && pr < r, p + ' must come before ' + i);
    P.forEach(o => assert(!up(o).has(p), i + ': ' + p + ' is already implied by ' + o));
    if (!LANE.includes(p + '>' + i)) for (let y = pr + 1; y < r; y++) assert(!at.has(y + ',' + pc), 'line ' + p + '>' + i + ' crosses ' + at.get(y + ',' + pc)); } }

const n = parseSpacing;
assert.equal(n('3x100', 300).pos.length, 4);
let a = n('10x100; ?x200; 10x100', 6000); assert.equal(a.pos.length, 41); assert.equal(a.rem, 0); assert.equal(a.used, 6000);
a = n('10x100; ?x200; 10x100', 6050); assert.equal(a.rem, 50); assert.equal(a.used, 6050); assert.equal(a.max, 200);
assert.equal(n('1400@100; 900@300', 2300).pos.length, 18);
assert.equal(Math.round(n('33%@100; ?@200; 33%@100', 6000).used), 6000);
for (const [f, L] of [['50%@100; 20%@100', 1000], ['20x100', 1000], ['abc', 1000], ['3x0', 1000], ['', 1000], ['2.5x100', 1000], ['?x100;?x200', 1000]]) assert(n(f, L).error, f);

const sw = fs.readFileSync(path.join(root, 'sw.js'), 'utf8'), list = vm.runInThisContext(sw.match(/FILES = (\[.*?\])/)[1]);
list.forEach(f => assert(fs.existsSync(path.join(root, f)), f));
fs.readdirSync(path.join(root, 'js')).forEach(f => assert(list.includes('js/' + f), f));
console.log(`OK: ${LESSONS.length} lessons, ${LESSONS.length * 3} questions, ${CARDS.length} cards, ${WHATSNEW.length} changes, ${EX.FIND.length + EX.FIX.length + EX.CALC.length + EX.ORDER.length} exercises`);
