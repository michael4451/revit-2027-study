/* Static diagrams (SVG strings) and the two interactive figures. */
(function () {
  const svg = (w, h, title, body) =>
    `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${title}">${body}</svg>`;
  const t = (x, y, s, c = '', a = 'middle') => `<text x="${x}" y="${y}" text-anchor="${a}" class="${c}">${s}</text>`;
  const ln = (x1, y1, x2, y2, c = '') => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="ln ${c}"/>`;
  const r = (x, y, w, h, c = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" class="bx ${c}"/>`;
  const p = (d, c = '') => `<path d="${d}" class="ln ${c}"/>`;
  const dot = (x, y, c = '') => `<circle cx="${x}" cy="${y}" r="6" class="dot ${c}"/>`;
  const arrow = (x1, y1, x2, y2, c = '') => {
    const a = Math.atan2(y2 - y1, x2 - x1), q = 9;
    const f = d => `${x2 - q * Math.cos(a + d)},${y2 - q * Math.sin(a + d)}`;
    return ln(x1, y1, x2, y2, c) + `<polygon points="${x2},${y2} ${f(.42)} ${f(-.42)}" class="hd ${c}"/>`;
  };
  const cell = (x, y, w, h, a, b, c = '') => r(x, y, w, h, c) + t(x + w / 2, y + h / 2 + (b ? -3 : 5), a, 'b') + (b ? t(x + w / 2, y + h / 2 + 17, b, 's') : '');

  window.SVGK = { svg, t, ln, r, dot, arrow };
  const F = {};
  F.oneModel = ['Every view and schedule reads from, and writes to, the same model.', svg(680, 250, 'One model in the centre connected to a plan, section, schedule and sheet',
    cell(250, 90, 180, 70, 'Building model', 'one beam, stored once', 'ac') +
    cell(20, 20, 150, 56, 'Plan') + cell(20, 174, 150, 56, 'Section') + cell(510, 20, 150, 56, 'Schedule') + cell(510, 174, 150, 56, 'Tag on sheet') +
    arrow(250, 105, 176, 60) + arrow(250, 145, 176, 190) + arrow(430, 105, 504, 60) + arrow(430, 145, 504, 190))];

  F.hierarchy = ['A change at one step affects everything to its right.', svg(700, 230, 'Category, family, type and instance hierarchy',
    cell(10, 85, 150, 60, 'Category', 'Structural Framing') + cell(190, 85, 150, 60, 'Family', 'Concrete Rectangular') +
    cell(370, 30, 140, 60, 'Type', '300 x 600', 'ac') + cell(370, 140, 140, 60, 'Type', '300 x 700') +
    [12, 47, 82].map((y, i) => cell(560, y, 130, 28, 'Beam B' + (i + 1), '', 'ac')).join('') + cell(560, 156, 130, 28, 'Beam B4') +
    ln(160, 115, 190, 115) + p('M340 115H355V60H370') + p('M355 115V170H370') + [26, 61, 96].map(y => p(`M510 60H535V${y}H560`, 'ac')).join('') + ln(510, 170, 560, 170) +
    t(350, 222, 'Edit type 300 x 600 and beams B1, B2 and B3 all change. B4 does not.', 's'))];

  F.ribbon = ['The parts of the window, simplified. Exact icons differ.', svg(700, 340, 'Layout of the Revit window',
    r(5, 5, 690, 330) + r(5, 5, 690, 26) + t(350, 23, 'Title bar and Autodesk Assistant', 's') +
    ['Structure', 'Concrete', 'Steel', 'Annotate', 'Analyze', 'Collaborate', 'View', 'Manage'].map((s, i) => t(50 + i * 86, 50, s, i === 1 ? 'b act' : 's')).join('') +
    ln(5, 60, 695, 60) + t(350, 87, 'Ribbon: panels and commands of the active tab', 's') + t(350, 112, 'A contextual tab appears while a command is active', 's') + ln(5, 128, 695, 128) +
    r(5, 128, 150, 180) + t(80, 150, 'Properties', 'b') + t(80, 172, 'Type Selector', 's') + t(80, 192, 'Instance values', 's') + t(80, 226, 'New in 2027: the', 's act') + t(80, 246, 'command settings', 's act') + t(80, 266, 'are here too', 's act') +
    r(155, 128, 150, 180) + t(230, 150, 'Project Browser', 'b') + t(230, 172, 'Views, schedules', 's') + t(230, 192, 'Sheets, families', 's') +
    t(500, 205, 'Drawing area', 'b') + ln(305, 284, 695, 284) + t(500, 301, 'View Control Bar', 's') + ln(5, 308, 695, 308) + t(350, 326, 'Status bar: what Revit expects next', 's'))];

  F.origins = ['The internal origin never moves. The other two are references you set.', svg(680, 250, 'Internal origin, project base point and survey point',
    r(250, 80, 190, 110) + t(345, 105, 'Building', 'b') +
    dot(250, 190, 'ac') + t(250, 215, 'Project Base Point', 'b') + t(250, 233, 'often grid A/1', 's') +
    dot(180, 150) + t(170, 130, 'Internal origin', 'b') + t(120, 113, 'fixed', 's') +
    `<polygon points="545,32 558,56 532,56" class="hd"/>` + t(566, 44, 'Survey Point', 'b', 'start') + t(545, 80, 'known site position', 's', 'start') +
    p('M256 186L532 60', 'dash') + arrow(40, 220, 40, 160) + t(40, 150, 'Project N', 's') + arrow(40, 220, 78, 172, 'ac') + t(104, 176, 'True N', 's act'))];

  F.levels = ['In a structural model the level is usually the top of structure.', svg(680, 280, 'Section through a frame showing levels, slab, beam and column',
    [[50, 'Level 2   +7.60'], [170, 'Level 1   +4.00']].map(([y, s]) => ln(90, y, 660, y, 'dash') + t(20, y - 8, s, 's', 'start')).join('') +
    [170, 50].map(y => r(180, y, 380, 14, 'fill') + r(204, y + 14, 332, 26)).join('') +
    [180, 536].map(x => r(x, 64, 24, 106, 'ac') + r(x, 184, 24, 80, 'ac')).join('') +
    t(370, 120, 'Slab top at the level', 's') + arrow(370, 126, 370, 166) +
    t(370, 240, 'Beam below the slab', 's') + arrow(370, 225, 370, 212) +
    t(572, 110, 'Column: base', 's', 'start') + t(572, 128, 'and top level', 's', 'start'))];

  F.beamPos = ['The same beam line with three positions of the section.', svg(680, 220, 'z justification top, center and bottom for a beam section',
    [['Top (default)', 70], ['Center', 45], ['Bottom', 20]].map(([s, y], i) => { const x = 110 + i * 220, o = [90, 50, 10][i];
      return ln(x - 70, 90, x + 90, 90, 'dash') + r(x - 20, o, 40, 80, 'fill') + dot(x, 90, 'ac') + t(x, 195, s, 'b'); }).join('') + t(20, 212, 'Dashed line: level. Dot: location line.', 's', 'start'))];

  F.foundations = ['Three foundation types and what each one follows.', svg(680, 220, 'Isolated footing, wall foundation and foundation slab',
    r(95, 30, 30, 95, 'ac') + r(50, 125, 120, 35, 'fill') + t(110, 185, 'Isolated', 'b') + t(110, 204, 'follows the column', 's') +
    r(330, 30, 20, 95, 'ac') + r(290, 125, 100, 30, 'fill') + t(340, 185, 'Wall', 'b') + t(340, 204, 'hosted by the wall', 's') +
    r(480, 30, 20, 95, 'ac') + r(620, 30, 20, 95, 'ac') + r(460, 125, 200, 35, 'fill') + t(560, 185, 'Slab', 'b') + t(560, 204, 'your own sketch', 's'))];

  F.joins = ['Join order decides which element owns the shared concrete.', svg(680, 210, 'Slab cutting beam compared to beam cutting slab',
    r(30, 40, 270, 40, 'fill') + r(135, 80, 60, 70, 'ac') + t(165, 178, 'Slab runs through', 'b') + t(165, 198, 'more slab volume', 's') +
    r(380, 40, 105, 40, 'fill') + r(545, 40, 105, 40, 'fill') + r(485, 40, 60, 110, 'ac') + t(515, 178, 'Beam runs through', 'b') + t(515, 198, 'more beam volume', 's'))];

  F.cover = ['Bars are positioned from the cover line, not from the view.', svg(680, 260, 'Beam section with cover, stirrup and bars',
    r(230, 20, 150, 220, 'fill') + `<rect x="248" y="38" width="114" height="184" class="bx none dash"/><rect x="253" y="43" width="104" height="174" rx="12" class="bx none ac"/>` +
    [[266, 56], [344, 56], [266, 204], [305, 204], [344, 204]].map(a => `<circle cx="${a[0]}" cy="${a[1]}" r="8" class="dot ac"/>`).join('') +
    t(430, 60, 'Concrete host', 's', 'start') + ln(380, 55, 424, 55) + t(430, 110, 'Cover line (dashed)', 's', 'start') + ln(362, 105, 424, 105) +
    t(430, 160, 'Stirrup, held at cover', 's', 'start') + ln(357, 155, 424, 155) + t(430, 209, 'Main bars, held by the stirrup', 's', 'start') + ln(352, 204, 424, 204) +
    ln(230, 130, 248, 130, 'ac') + t(215, 135, 'cover', 's', 'end'))];

  F.steelConn = ['From a placeholder to a detailed joint.', svg(680, 190, 'Generic connection symbol next to a detailed end plate connection',
    r(120, 20, 26, 120, 'fill') + r(146, 60, 130, 40) + `<circle cx="146" cy="80" r="26" class="bx none ac"/>` + t(200, 170, 'Generic: a symbol only', 'b') +
    r(420, 20, 26, 120, 'fill') + r(446, 45, 9, 70, 'ac') + r(455, 60, 140, 40) + [55, 105].map(y => ln(412, y, 463, y, 'ac')).join('') + t(505, 170, 'Detailed: plate, bolts, welds', 'b'))];

  F.physAna = ['The same bay: real positions on the left, idealised behaviour on the right.', svg(680, 240, 'Physical frame beside analytical frame',
    r(50, 50, 30, 150, 'fill') + r(240, 50, 30, 150, 'fill') + r(50, 30, 220, 14, 'fill') + r(80, 44, 160, 34) + t(160, 228, 'Physical: what is built', 'b') +
    ln(430, 50, 620, 50, 'ac thick') + ln(430, 50, 430, 200, 'ac thick') + ln(620, 50, 620, 200, 'ac thick') + [[430, 50], [620, 50], [430, 200], [620, 200]].map(a => dot(...a)).join('') +
    [450, 490, 530, 570, 605].map(x => arrow(x, 15, x, 42)).join('') + t(525, 125, 'members and nodes', 's') + t(525, 228, 'Analytical: how it carries load', 'b') + arrow(310, 120, 390, 120) + t(350, 108, 'associate', 's'))];

  F.loads = ['Loads belong to cases. Cases have a nature and go into combinations.', svg(680, 170, 'Nature to case to combination',
    cell(20, 15, 130, 44, 'Dead') + cell(20, 100, 130, 44, 'Live') + cell(250, 15, 150, 50, 'SDL', '1.5 kN/m²') + cell(250, 97, 150, 50, 'LL1', '3.0 kN/m²') + cell(500, 50, 165, 62, 'ULS 1', '1.35 DL + 1.5 LL', 'ac') +
    arrow(150, 38, 246, 38) + arrow(150, 122, 246, 122) + arrow(400, 40, 496, 72) + arrow(400, 122, 496, 92) + t(85, 165, 'Nature', 's') + t(325, 165, 'Case', 's') + t(582, 165, 'Combination', 's'))];

  F.cladding = ['Pressure goes to the panel, then to the members, then to the supports.', svg(680, 250, 'Wind load on cladding panel transferred to frame',
    [50, 90, 130, 170].map(y => arrow(30, y, 115, y)).join('') + t(72, 30, 'Wind area load', 's') + r(120, 30, 14, 170, 'ac') + t(127, 226, 'Cladding panel', 'b') + t(127, 243, 'no added stiffness', 's') +
    [55, 115, 175].map(y => arrow(140, y, 262, y, 'dash')).join('') + t(205, 45, 'transfer', 's') +
    ln(270, 30, 270, 200, 'thick') + ln(420, 30, 420, 200, 'thick') + ln(270, 30, 420, 30, 'thick') + ln(270, 115, 420, 115, 'thick') + t(345, 226, 'Primary frame', 'b') +
    arrow(500, 200, 440, 200, 'ac') + t(510, 195, 'Base shear must equal', 's', 'start') + t(510, 214, 'pressure x area', 'b', 'start'))];

  F.robot = ['Give each kind of data one owner.', svg(680, 190, 'Round trip between Revit and Robot',
    cell(20, 55, 190, 80, 'Revit', 'geometry, drawings, rebar') + cell(470, 55, 190, 80, 'Robot', 'mesh, results, design', 'ac') +
    arrow(210, 78, 464, 78) + t(337, 66, 'send: members, panels, loads, supports', 's') + arrow(470, 114, 216, 114, 'ac') + t(340, 136, 'update: sections, results', 's') + t(340, 180, 'Check reactions and base shear after every transfer', 's'))];

  F.worksharing = ['Nobody edits the central model directly.', svg(680, 220, 'Central model with three local copies',
    cell(250, 15, 180, 62, 'Central model', 'the shared truth', 'ac') + ['Local: you', 'Local: colleague', 'Local: BIM lead'].map((s, i) => cell(20 + i * 230, 145, 180, 50, s)).join('') +
    arrow(110, 142, 262, 82) + arrow(340, 142, 340, 82) + arrow(570, 142, 418, 82) + t(130, 105, 'synchronise', 's') + t(560, 105, 'relinquish', 's'))];

  F.family = ['Planes first, then dimensions, then solids.', svg(680, 230, 'Family built from reference planes, dimensions and solid',
    [0, 1, 2].map(i => { const x = 45 + i * 225; return [x + 30, x + 130].map(a => ln(a, 25, a, 165, 'dash')).join('') + [55, 135].map(a => ln(x, a, x + 160, a, 'dash')).join('') +
      (i > 0 ? arrow(x + 80, 178, x + 128, 178, 'ac') + arrow(x + 80, 178, x + 32, 178, 'ac') + t(x + 80, 171, 'b', 'b act') : '') + (i > 1 ? r(x + 30, 55, 100, 80, 'fill') : '') + t(x + 80, 215, ['1. Planes', '2. Dimensions, flex', '3. Solid, locked'][i], 'b'); }).join(''))];

  /* ---------- custom spacing: parser follows the rules in Autodesk's "Rebar Set Layouts" ---------- */
  function parseSpacing(formula, total) {
    const bad = m => ({ error: m });
    if (!(total > 0)) return bad('Enter a set length greater than 0.');
    const parts = formula.split(';').map(s => s.trim().replace(/,/g, '.')).filter(Boolean);
    if (!parts.length) return bad('Enter a formula, for example 10x100; ?x200; 10x100.');
    const segs = []; let pct = 0, allPct = true, fixed = 0, vars = 0;
    for (const s of parts) {
      const m = s.match(/^(\?|\d+(?:\.\d+)?)\s*(%?)\s*([x×*@])\s*(\d+(?:\.\d+)?)$/i);
      if (!m) return bad(`Cannot read "${s}". Use 3x100, 1400@100, 33%@100 or ?x200.`);
      const q = m[1], isPct = !!m[2], at = m[3] === '@', sp = +m[4];
      if (!(sp > 0)) return bad('Spacing must be greater than 0.');
      if (isPct && !at) return bad('Percentages use "@", for example 33%@100.');
      if (q === '?') { if (isPct) return bad('Write ?@200, without the % sign.'); vars++; segs.push({ v: true, sp }); continue; }
      if (!isPct) allPct = false; else pct += +q;
      if (!at && !Number.isInteger(+q)) return bad(`"${s}": the number of spaces must be a whole number.`);
      const n = at ? Math.floor((isPct ? total * q / 100 : +q) / sp + 1e-9) : +q;
      if (n > 2000) return bad('Too many bars for this study tool.');
      fixed += n * sp; segs.push({ n, sp });
    }
    if (vars > 1) return bad('This study tool accepts one "?" zone per formula.');
    if (!vars && allPct && Math.abs(pct - 100) > 1e-6) return bad(`Percentages add up to ${+pct.toFixed(2)}%. They must total 100%, or use one "?" part.`);
    if (fixed > total + 1e-6) return bad(`The fixed zones need ${Math.round(fixed)} mm, more than the set length.`);
    const pos = [0]; let x = 0, rem = 0;
    for (const g of segs) {
      if (g.v) {
        const len = total - fixed; g.n = Math.floor(len / g.sp + 1e-9); rem = len - g.n * g.sp;
        if (rem < 1e-6) rem = 0;
        if (g.n > 2000) return bad('Too many bars for this study tool.');
      }
      for (let i = 0; i < g.n; i++) pos.push(x += g.sp);
      if (g.v && rem) pos.push(x += rem);
    }
    return { pos, segs, rem, used: x, max: Math.max(0, ...pos.slice(1).map((v, i) => v - pos[i])) };
  }

  function mountSpacing(el) {
    el.innerHTML = `<div class="ctl"><label>Layout formula<input class="f" value="10x100; ?x200; 10x100" autocapitalize="off" autocorrect="off" spellcheck="false"></label>
      <label>Set length: <output></output><input class="l" type="range" min="1000" max="10000" step="50" value="6000"></label></div>
      <div class="chips">${['10x100; ?x200; 10x100', '33%@100; ?@200; 33%@100', '1400@100; 900@300', '?x175'].map(s => `<button type="button">${s}</button>`).join('')}</div>
      <div class="draw"></div><p class="res" aria-live="polite"></p>`;
    const f = el.querySelector('.f'), l = el.querySelector('.l'), o = el.querySelector('output'), d = el.querySelector('.draw'), res = el.querySelector('.res');
    const run = () => {
      const T = +l.value, a = parseSpacing(f.value, T); o.textContent = T + ' mm';
      res.classList.toggle('err', !!a.error);
      if (a.error) { res.textContent = a.error; d.innerHTML = svg(700, 110, 'Empty beam', r(20, 25, 660, 60, 'fill')); return; }
      const X = v => 20 + 660 * v / T;
      d.innerHTML = svg(700, 110, `Beam with ${a.pos.length} bars`, r(20, 25, 660, 60, 'fill') + a.pos.map(v => ln(X(v).toFixed(1), 30, X(v).toFixed(1), 80, 'ac')).join('') + t(20, 104, '0', 's', 'start') + t(680, 104, T + ' mm', 's', 'end'));
      const gap = T - a.used;
      res.innerHTML = `<b>${a.pos.length} bars.</b> Zones: ${a.segs.map(g => `${g.n} x ${g.sp}`).join(', ')}. Largest spacing ${+a.max.toFixed(1)} mm.` +
        (a.rem ? ` Remainder of ${+a.rem.toFixed(1)} mm at the end of the "?" zone.` : '') + (gap > 1 ? ` The set stops ${Math.round(gap)} mm before the end, because there is no "?" zone to fill it.` : '');
    };
    f.oninput = l.oninput = run;
    el.querySelectorAll('.chips button').forEach(b => b.onclick = () => { f.value = b.textContent; run(); });
    run();
  }

  /* ---------- view range ---------- */
  function mountViewRange(el) {
    const S = { cut: 1200, bottom: 0, depth: 0 };
    const E = [['Column above', 0, 3200, 250, 34], ['Upstand, 900 high', 0, 900, 430, 16], ['Slab', -200, 0, 150, 400], ['Beam', -700, -200, 184, 332], ['Column below', -2400, -700, 250, 34]];
    el.innerHTML = `<div class="ctl">${[['cut', 'Cut plane', 0, 3000], ['bottom', 'Bottom', -2400, 1200], ['depth', 'View Depth', -2400, 1200]].map(a =>
      `<label>${a[1]}: <output data-o="${a[0]}"></output><input type="range" data-k="${a[0]}" min="${a[2]}" max="${a[3]}" step="100"></label>`).join('')}</div>
      <div class="duo"><div class="draw"></div><ul class="legend" aria-live="polite"></ul></div>`;
    const state = (lo, hi) => lo < S.cut && hi > S.cut ? 'cut' : lo >= S.cut ? 'none' : hi >= S.bottom ? 'proj' : hi >= S.depth ? 'beyond' : 'none';
    const name = { cut: 'cut lines', proj: 'projection', beyond: 'Beyond line style', none: 'not shown' };
    const draw = () => {
      const Y = v => 210 - v * .055;
      el.querySelectorAll('[data-k]').forEach(i => i.value = S[i.dataset.k]);
      el.querySelectorAll('[data-o]').forEach(i => i.textContent = S[i.dataset.o] + ' mm');
      el.querySelector('.draw').innerHTML = svg(620, 360, 'Section through a floor with the view range planes',
        `<rect x="60" y="${Y(S.cut)}" width="500" height="${Y(S.depth) - Y(S.cut)}" class="band"/>` +
        E.map(e => `<rect x="${e[3]}" y="${Y(e[2])}" width="${e[4]}" height="${(e[2] - e[1]) * .055}" class="vr ${state(e[1], e[2])}"/>`).join('') +
        ln(60, Y(0), 560, Y(0), 'dash') + t(4, Y(0) + 4, 'Level', 's', 'start') +
        [['cut', 'Cut', 0], ['bottom', 'Bottom', 0], ['depth', 'Depth', 1]].map(a => ln(60, Y(S[a[0]]), 560, Y(S[a[0]]), 'ac') + t(566, Y(S[a[0]]) + (a[2] ? 17 : -3), a[1], 's act', 'start')).join(''));
      el.querySelector('.legend').innerHTML = E.map(e => { const s = state(e[1], e[2]); return `<li><i class="sw ${s}"></i><span>${e[0]}<small>${name[s]}</small></span></li>`; }).join('');
    };
    el.querySelectorAll('[data-k]').forEach(i => i.oninput = () => {
      const k = i.dataset.k; S[k] = +i.value;
      if (k === 'cut') S.bottom = Math.min(S.bottom, S.cut);
      if (k === 'bottom') S.cut = Math.max(S.cut, S.bottom);
      if (k === 'depth') { S.bottom = Math.max(S.bottom, S.depth); S.cut = Math.max(S.cut, S.bottom); }
      S.depth = Math.min(S.depth, S.bottom); draw();
    });
    draw();
  }

  window.FIG = F;
  window.parseSpacing = parseSpacing;
  window.INTERACTIVE = {
    spacing: ['Study model of the 2027 syntax. Revit is the final reference for the layout.', mountSpacing],
    viewRange: ['Lower Bottom or View Depth below the slab to make the beam appear. In a Structural view, Revit then draws beams under a slab as hidden lines.', mountViewRange]
  };
})();
