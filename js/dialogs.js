/* Simplified drawings of Revit dialogs and settings. Drawn for this course: they show what each part does, not the exact look. */
(function () {
  const { svg, t, ln, r, dot, arrow } = window.SVGK, F = window.FIG;
  const L = (x, y, s, c = '') => t(x, y, s, c, 'start');
  const no = (x, y, n) => `<circle cx="${x}" cy="${y}" r="11" class="no"/>` + t(x, y + 5, n, 'non');
  const box = (x, y, w, s, c = '') => r(x, y, w, 24, c) + L(x + 8, y + 17, s, 's');
  const tick = (x, y, s, on = true) => r(x, y, 14, 14, on ? 'ac' : '') + (on ? `<path d="M${x + 3} ${y + 7}l3 4 5-8" class="ln ac"/>` : '') + L(x + 22, y + 12, s, 's');
  const win = (x, y, w, h, title) => r(x, y, w, h) + r(x, y, w, 28, 'bar') + L(x + 12, y + 19, title, 'b');
  const head = (x, y, w, s) => r(x, y, w, 22, 'bar') + L(x + 10, y + 16, s, 's');
  const row = (x, y, w, a, b, c = '') => L(x + 10, y + 17, a, 's') + box(x + w * .48, y, w * .52 - 10, b, c);
  /* Numbered notes: [y, number, bold line, small lines...] */
  const notes = (x, a) => a.map(([y, n, b, ...s]) => no(x, y, n) + L(x + 20, y + 5, b, 'b') + s.map((q, i) => L(x + 20, y + 25 + i * 18, q, 's')).join('')).join('');
  const tabs = (x, y, a, on, gap) => a.map((s, i) => t(x + i * gap, y, s, i === on ? 'b act' : 's')).join('');

  F.typeDlg = ['The Type Properties dialog. Duplicate first, then change the size.', svg(700, 270, 'Type Properties dialog with Family, Type, Duplicate and dimensions',
    win(5, 5, 400, 258, 'Type Properties') +
    L(18, 58, 'Family', 's') + box(80, 41, 200, 'Concrete Rectangular Beam') + L(18, 92, 'Type', 's') + box(80, 75, 200, '300 x 600', 'ac') +
    box(292, 75, 100, 'Duplicate...', 'ac') + box(292, 109, 100, 'Rename...') + no(405, 53, 1) + no(405, 87, 2) +
    head(18, 142, 374, 'Dimensions') + row(18, 168, 374, 'b', '300.0') + row(18, 196, 374, 'h', '600.0') + no(405, 194, 3) + box(240, 230, 70, 'OK') + box(320, 230, 72, 'Cancel') +
    notes(435, [[53, 1, 'Family', 'the shape and its rules'], [105, 2, 'Type and Duplicate', 'duplicate before you change a size'], [175, 3, 'Type values', 'every beam of this type changes']]))];

  F.propsPal = ['The Properties palette, with a structural wall selected.', svg(700, 350, 'Properties palette with Type Selector, Edit Type, instance groups and Apply',
    win(5, 5, 340, 340, 'Properties') +
    r(15, 40, 320, 40, 'ac') + L(27, 65, 'Basic Wall: Concrete 250') + no(345, 60, 1) + box(15, 88, 200, 'Structural Walls (1)') + no(215, 100, 2) + box(240, 88, 95, 'Edit Type', 'ac') + no(345, 100, 3) +
    head(15, 122, 320, 'Constraints') + row(5, 148, 330, 'Base Constraint', 'Level 1') + row(5, 175, 330, 'Top Constraint', 'Up to level: Level 2') +
    head(15, 206, 320, 'Structural') + L(15, 249, 'Structural', 's') + tick(164, 237, '') + row(5, 258, 330, 'Structural Usage', 'Bearing') + no(345, 249, 4) + box(255, 308, 80, 'Apply') + no(345, 320, 5) +
    notes(375, [[52, 1, 'Type Selector', 'swap to another type'], [104, 2, 'Filter and count', 'what is selected, or the view itself'], [156, 3, 'Edit Type', 'values shared by the whole type'], [220, 4, 'Instance values', 'only the selected elements change.', 'New elements: set them before you click'], [306, 5, 'Apply', 'or move the cursor off the palette']]))];

  F.selectBox = ['The direction of the drag changes what you select.', svg(680, 215, 'Window selection from left to right and crossing selection from right to left',
    [[20, 'ac', ''], [360, 'dash none', '']].map(([x, c], i) => `<rect x="${x + 50}" y="30" width="180" height="110" class="bx none ${i ? 'dash ac' : 'ac'}"/>` +
      r(x + 85, 55, 100, 16, 'fill') + r(x + 185, 100, 100, 16, i ? 'fill' : '') + (i ? arrow(x + 225, 160, x + 60, 160, 'ac') : arrow(x + 55, 160, x + 220, 160, 'ac'))).join('') +
    t(160, 186, 'Left to right', 'b') + t(160, 206, 'only what is fully inside (filled)', 's') + t(510, 186, 'Right to left', 'b') + t(510, 206, 'everything it touches (filled)', 's'))];

  F.paramDlg = ['Parameter Properties, simplified. Three choices matter most.', svg(700, 300, 'Parameter Properties dialog with parameter type, type or instance, and categories',
    win(5, 5, 420, 290, 'Parameter Properties') +
    head(18, 42, 394, 'Parameter Type') + tick(28, 72, 'Project parameter', false) + tick(210, 72, 'Shared parameter') + no(425, 79, 1) +
    head(18, 98, 190, 'Parameter Data') + L(28, 142, 'Name', 's') + box(82, 125, 126, 'End reaction') + L(28, 172, 'Data', 's') + box(82, 155, 126, 'Force') + tick(28, 192, 'Type', false) + tick(110, 192, 'Instance') + no(208, 199, 2) +
    head(224, 98, 188, 'Categories') + tick(236, 130, 'Structural Framing') + tick(236, 154, 'Structural Columns') + tick(236, 178, 'Walls', false) + tick(236, 202, 'Floors', false) + no(425, 160, 3) + box(260, 260, 70, 'OK') + box(340, 260, 72, 'Cancel') +
    notes(455, [[70, 1, 'Project or shared', 'only shared can be tagged'], [140, 2, 'Type or instance', 'can two elements differ?'], [210, 3, 'Categories', 'where the field appears']]))];

  F.rangeDlg = ['The View Range dialog. The offsets are examples.', svg(700, 270, 'View Range dialog with Top, Cut plane, Bottom and View Depth',
    win(5, 5, 410, 258, 'View Range') + head(18, 40, 384, 'Primary Range') +
    [[70, 'Top', 'Associated Level', '2300', 1], [102, 'Cut plane', 'Associated Level', '1200', 2], [134, 'Bottom', 'Associated Level', '-800', 3], [202, 'Level', 'Associated Level', '-800', 4]].map(([y, a, b, c, n]) =>
      L(28, y + 17, a, 's') + box(105, y, 160, b) + L(276, y + 17, 'Offset', 's') + box(325, y, 74, c, n === 1 ? '' : 'ac') + no(415, y + 12, n)).join('') +
    head(18, 172, 384, 'View Depth') +
    notes(445, [[48, 1, 'Top', 'above this, nothing shows'], [102, 2, 'Cut plane', 'cut lines are heavier here'], [156, 3, 'Bottom', 'lower it to see the beams'], [214, 4, 'View Depth', 'at or below Bottom, drawn', 'with the &lt;Beyond&gt; line style']]))];

  F.colPlace = ['Settings to check before you place a column. The level is the plan you are in.', svg(700, 280, 'Column placement settings and the result of Height and Depth',
    win(5, 5, 285, 130, 'Properties') + tick(18, 46, 'Rotate after placement', false) + box(18, 74, 110, 'Height', 'ac') + box(140, 74, 138, 'Level 2', 'ac') + no(290, 86, 1) + L(18, 122, 'or Unconnected and a height', 's') +
    L(5, 165, 'Height: up from the plan level', 's') + L(5, 187, 'Depth: down from the plan level', 's') + L(5, 220, 'Wrong choice: the column is', 's') + L(5, 238, 'below you and seems to vanish.', 's') +
    [['Level 2', 50], ['Level 1', 150], ['Foundation', 250]].map(([s, y]) => ln(395, y, 690, y, 'dash') + L(312, y + 5, s, 's')).join('') +
    r(450, 50, 26, 100, 'ac') + t(463, 30, 'Height', 'b act') + arrow(500, 145, 500, 60, 'ac') + r(590, 150, 26, 100, 'fill') + t(603, 135, 'Depth', 'b') + arrow(640, 155, 640, 240))];

  F.layers = ['Edit Assembly for a compound wall. Only the core is structural.', svg(700, 280, 'Edit Assembly dialog with layers, core boundaries, material and thickness',
    win(5, 5, 440, 270, 'Edit Assembly') + head(18, 40, 414, 'Function') + L(208, 56, 'Material', 's') + L(322, 56, 'Thickness', 's') + L(400, 56, 'Str.', 's') +
    [['Finish 1 [4]', 'Render', '15', 0], ['Core Boundary', '', '', 1], ['Structure [1]', 'Concrete C32/40', '250', 2], ['Core Boundary', '', '', 1], ['Finish 2 [5]', 'Plaster', '15', 0]].map(([a, b, c, k], i) => {
      const y = 66 + i * 30; return r(18, y, 414, 26, k === 2 ? 'ac' : k ? 'bar' : '') + L(28, y + 18, a, 's') + L(208, y + 18, b, 's') + L(340, y + 18, c, 's') + (k === 1 ? '' : tick(404, y + 6, '', k === 2)); }).join('') +
    no(445, 107, 1) + no(445, 139, 2) + box(18, 236, 70, 'Insert') + box(96, 236, 70, 'Delete') + box(174, 236, 50, 'Up') + box(232, 236, 62, 'Down') + box(362, 236, 70, 'OK') + no(294, 248, 3) +
    notes(475, [[70, 1, 'Core Boundary', 'structure between the two'], [130, 2, 'Structural layer', 'material and thickness', 'feed volume and weight'], [215, 3, 'Order', 'top of the list is the', 'exterior side']]))];

  F.rebarTab = ['What to set before the click. Panel names are simplified.', svg(700, 230, 'Rebar placement settings on the ribbon and in Properties',
    win(5, 5, 440, 112, 'Modify | Place Rebar (ribbon)') + ['Placement Plane', 'Orientation', 'Method'].map((s, i) => r(15 + i * 142, 46, 134, 62) + t(82 + i * 142, 66, s, 'b') + no(149 + i * 142, 46, i + 1)).join('') +
    t(82, 84, 'Current work plane,', 's') + t(82, 100, 'near or far cover', 's') + t(224, 84, 'parallel or perp.', 's') + t(224, 100, 'to the cover', 's') + t(366, 84, 'Expand to Host,', 's') + t(366, 100, 'Two Points', 's') +
    win(5, 126, 440, 98, 'Properties') + row(5, 160, 440, 'Bar type and shape', '10 / closed stirrup', 'ac') + row(5, 190, 440, 'Layout Rule', 'Maximum Spacing', 'ac') + no(445, 187, 4) +
    notes(475, [[25, 1, 'Where', 'the plane the bar lies in'], [78, 2, 'Which way', 'bar in section or along'], [131, 3, 'How it sizes', 'fill the host, or two points'], [184, 4, 'What and how many', 'type, shape, layout']]))];

  F.layoutPal = ['The set in Properties, and the zones that the formula makes.', svg(700, 215, 'Rebar Set properties with Custom Spacing formula and a beam with three stirrup zones',
    win(5, 5, 330, 118, 'Properties') + head(15, 40, 310, 'Rebar Set') + row(5, 66, 330, 'Layout Rule', 'Custom Spacing', 'ac') + row(5, 94, 330, 'Layout Formula', '6x100;?x200;6x100', 'ac') +
    L(360, 40, 'Read the formula from left to right:', 'b') + L(360, 64, '6 spaces of 100 at one end', 's') + L(360, 84, 'spaces of 200 until the space runs out', 's') + L(360, 104, '6 spaces of 100 at the other end', 's') +
    r(40, 140, 620, 50, 'fill') + [0, 1, 2, 3, 4, 5, 6].map(i => ln(50 + i * 15, 145, 50 + i * 15, 185, 'ac') + ln(650 - i * 15, 145, 650 - i * 15, 185, 'ac')).join('') + Array.from({ length: 13 }, (_, i) => ln(170 + i * 30, 145, 170 + i * 30, 185, 'ac')).join('') +
    t(95, 208, '6x100', 's') + t(350, 208, '?x200', 's') + t(605, 208, '6x100', 's'))];

  F.freeForm = ['The three ideas behind free form rebar.', svg(700, 215, 'Path distribution, bars that follow stirrups, and surface distribution',
    `<path d="M25 130C70 60 150 60 205 100" class="ln dash"/>` + [[38, 112], [66, 86], [100, 73], [135, 72], [170, 82], [198, 96]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="14" class="bx none ac"/>`).join('') + t(115, 170, 'Path', 'b') + t(115, 190, 'same shape along a path', 's') +
    [260, 295, 330, 365, 400, 435].map((x, i) => ln(x, 50 + i * 5, x, 130 - i * 5)).join('') + ln(255, 54, 440, 80, 'ac') + ln(255, 126, 440, 100, 'ac') + t(350, 170, 'Morphed, By Rebar', 'b') + t(350, 190, 'main bars follow the stirrups', 's') +
    [0, 1, 2, 3, 4, 5].map(i => `<path d="M${500 + i * 32} 130Q${500 + i * 32 + 6 + i * 3} ${120 - i * 14} ${500 + i * 32} ${100 - i * 12}" class="ln ${i % 5 ? '' : 'ac'}"/>`).join('') + t(585, 170, 'Morphed, Surface', 'b') + t(585, 190, 'shape changes from first to last', 's') + t(585, 208, '(coloured bars)', 's'))];

  F.barList = ['How a number, a partition and a schedule fit together. Example values.', svg(700, 240, 'Rebar partitions with numbers that restart, and the resulting bending schedule',
    [['Partition: L1 Beams', 20, ['1', '1', '2']], ['Partition: L2 Beams', 130, ['1', '2', '2']]].map(([s, y, a]) => r(5, y, 230, 90) + L(17, y + 24, s, 'b') + a.map((n, i) => ln(20, y + 42 + i * 17, 20 + (n === '1' ? 150 : 100), y + 42 + i * 17, n === '1' ? 'ac' : '') + L(190, y + 47 + i * 17, 'No. ' + n, 's')).join('')).join('') + arrow(240, 120, 285, 120) +
    win(295, 20, 400, 200, 'Bending schedule') + ['Partition', 'No.', 'Qty', 'Length', 'Mass kg'].map((s, i) => L([305, 405, 455, 510, 600][i], 70, s, 'b')).join('') + ln(295, 80, 695, 80) +
    [['L1 Beams', '1', '2', '6000', '18.96'], ['L1 Beams', '2', '1', '4000', '6.32'], ['L2 Beams', '1', '1', '6000', '9.48'], ['L2 Beams', '2', '2', '4000', '12.64']].map((a, j) => a.map((s, i) => L([305, 405, 455, 510, 600][i], 105 + j * 24, s, 's')).join('')).join('') + ln(295, 188, 695, 188) + L(305, 209, 'Total, bars of 16 mm at 1.58 kg/m', 's') + L(600, 209, '47.40', 'b'))];

  F.customConn = ['A custom connection: one primary member, others into it, plus your parts.', svg(680, 230, 'Custom connection with a primary member, one secondary member and added parts',
    r(120, 15, 34, 200, 'fill') + r(154, 90, 200, 56) + ln(154, 100, 354, 100) + ln(154, 136, 354, 136) + r(154, 82, 14, 72, 'ac') + [106, 130].map(y => `<circle cx="161" cy="${y}" r="4" class="dot"/>`).join('') + ln(120, 90, 154, 90, 'ac') + ln(120, 146, 154, 146, 'ac') +
    dot(137, 40, 'ac') + no(330, 118, 1) + L(400, 45, 'Primary member (filled circle)', 'b') + ln(150, 40, 392, 40, 'dash') + L(400, 85, 'Added parts: plate, bolts,', 'b') + L(400, 105, 'stiffeners (2027.3)', 's') + ln(172, 80, 392, 80, 'dash') + L(400, 160, 'Secondary member (number)', 'b') + ln(343, 126, 392, 155, 'dash') + L(400, 180, 'at most three members in total', 's'))];

  F.align = ['What the automation tries to correct. Offsets are exaggerated.', svg(680, 220, 'Physical beams with small offsets compared to an aligned analytical model',
    r(60, 50, 24, 130, 'fill') + r(240, 50, 24, 130, 'fill') + r(84, 62, 156, 22) + ln(30, 50, 295, 50, 'dash') + L(300, 55, 'Level', 's') + ln(84, 73, 240, 73, 'dash') + t(162, 108, 'beam axis below', 's') + t(162, 126, 'the level', 's') + t(162, 205, 'Physical', 'b') +
    arrow(340, 115, 395, 115) + ln(440, 50, 660, 50, 'dash') + ln(470, 50, 630, 50, 'ac') + ln(470, 50, 470, 180, 'ac') + ln(630, 50, 630, 180, 'ac') + [[470, 50], [630, 50], [470, 180], [630, 180]].map(a => dot(a[0], a[1], 'ac')).join('') + t(550, 110, 'members share nodes', 's') + t(550, 205, 'Analytical', 'b'))];

  F.loadDlg = ['Load Cases and Combinations, simplified. The factors are only an example.', svg(700, 310, 'Load Cases and Combinations dialog with code, load cases, and combinations',
    win(5, 5, 440, 300, 'Load Cases and Combinations') + L(18, 58, 'Region', 's') + box(72, 41, 120, 'your country') + L(208, 58, 'Design Code', 's') + box(300, 41, 132, 'your code', 'ac') + no(445, 53, 1) +
    tabs(75, 90, ['Load Scenarios', 'Manage Attributes'], 0, 145) + ln(5, 98, 445, 98) + no(300, 85, 2) +
    head(18, 106, 414, 'Load Cases') + [['DL1', 'Dead'], ['LL1', 'Live']].map(([a, b], i) => L(28, 146 + i * 20, a, 's') + L(130, 146 + i * 20, b, 's')).join('') + no(445, 145, 3) +
    head(18, 180, 414, 'Load Combinations') + box(18, 208, 60, 'Add') + box(86, 208, 90, 'Automate', 'ac') + no(190, 220, 4) + L(28, 252, 'Name', 'b') + L(120, 252, 'Formula', 'b') + L(310, 252, 'DL1', 'b') + L(370, 252, 'LL1', 'b') + ln(18, 260, 432, 260) + L(28, 282, 'ULS 1', 's') + L(120, 282, 'DL1 * 1.35 + LL1 * 1.5', 's') + L(310, 282, '1.35', 's') + L(370, 282, '1.5', 's') +
    notes(475, [[40, 1, 'Code', 'sets the natures offered'], [98, 2, 'Manage Attributes', 'load natures and usages'], [156, 3, 'Load cases', 'each load points to one'], [214, 4, 'Automate', 'proposes combinations;', 'you check the factors']]))];

  F.sheetRef = ['How a section mark finds its own number.', svg(680, 230, 'A section mark in plan filled in from the sheet that holds the section view',
    r(15, 20, 250, 170) + r(40, 45, 200, 100, 'fill') + ln(140, 30, 140, 160, 'dash') + `<circle cx="140" cy="160" r="27" class="bx ac"/>` + ln(113, 160, 167, 160, 'ac') + t(140, 155, '3', 's act') + t(140, 174, 'S-201', 's act') + t(140, 215, 'Plan view', 'b') +
    r(390, 20, 270, 170) + r(560, 145, 100, 45) + t(610, 173, 'S-201', 'b act') + r(410, 40, 130, 80, 'fill') + t(475, 85, 'Section', 's') + L(410, 142, '3   Section at grid B', 's act') + t(525, 215, 'Sheet', 'b') + arrow(385, 130, 176, 160, 'ac'))];

  F.schedDlg = ['Schedule Properties. Work through the tabs from left to right.', svg(700, 285, 'Schedule Properties dialog with its five tabs and the Fields tab open',
    win(5, 5, 690, 275, 'Schedule Properties') + tabs(80, 55, ['Fields', 'Filter', 'Sorting/Grouping', 'Formatting', 'Appearance'], 0, 135) + ln(5, 65, 695, 65) + [80, 215, 350, 485, 620].map((x, i) => no(x, 86, i + 1)).join('') +
    t(80, 116, 'what to show', 's') + t(215, 116, 'which elements', 's') + t(350, 116, 'group, total', 's') + t(485, 116, 'units, totals', 's') + t(620, 116, 'lines, fonts', 's') +
    L(20, 150, 'Available fields', 'b') + r(20, 160, 240, 90) + ['Volume', 'Base Level', 'Comments'].map((s, i) => L(32, 182 + i * 24, s, 's')).join('') + arrow(275, 190, 325, 190, 'ac') + arrow(325, 220, 275, 220) +
    L(340, 150, 'Scheduled fields, in this order', 'b') + r(340, 160, 240, 90, 'ac') + ['Family and Type', 'Mark', 'Count'].map((s, i) => L(352, 182 + i * 24, s, 's')).join('') + L(20, 270, 'Itemize every instance is on the Sorting/Grouping tab.', 's'))];

  F.numberDlg = ['Numbering Options, simplified. The template numbers footings per level.', svg(700, 285, 'Numbering Options dialog with templates, scope, partition, format and matching',
    win(5, 5, 440, 275, 'Numbering Options') + L(18, 58, 'Templates', 'b') + r(18, 68, 130, 160) + r(18, 68, 130, 26, 'ac') + L(28, 86, 'Footings', 's') + L(28, 112, 'Rebar', 's') + L(28, 138, 'Couplers', 's') + box(18, 238, 26, '+') + box(50, 238, 44, 'Up') + box(100, 238, 58, 'Down') + no(148, 60, 1) +
    [['Filter', 'Foundations', 2], ['Parameter', 'Mark', 3], ['Partitioning', 'by Level', 4], ['Number format', 'F-01, F-02', 5], ['Matching', 'off', 6]].map(([a, b, n], i) => L(165, 75 + i * 34, a, 's') + box(275, 58 + i * 34, 157, b, 'ac') + no(445, 70 + i * 34, n)).join('') + box(272, 238, 74, 'Apply') + box(356, 238, 76, 'OK') +
    notes(475, [[28, 1, 'Priority', 'higher in the list wins'], [74, 2, 'Scope'], [106, 3, 'Where it is written'], [138, 4, 'Where it restarts'], [170, 5, 'Prefix, digits, start'], [202, 6, 'Same number for', 'identical elements?']]))];

  F.openDlg = ['The Worksharing options when you open a central model.', svg(700, 200, 'Open dialog options Audit, Detach from Central and Create New Local',
    win(5, 5, 400, 188, 'Open') + r(18, 42, 374, 60) + L(30, 65, 'Project_S_Central.rvt', 'b') + L(30, 87, 'central model on the server', 's') +
    tick(18, 120, 'Audit', false) + tick(150, 120, 'Detach from Central', false) + tick(150, 146, 'Create New Local') + no(110, 127, 1) + no(350, 127, 2) + no(350, 153, 3) + box(18, 156, 72, 'Open', 'ac') +
    notes(435, [[30, 1, 'Audit', 'a check and repair, not daily'], [88, 2, 'Detach from Central', 'a separate copy, not synced back'], [146, 3, 'Create New Local', 'your copy for today: leave it on']]))];

  F.overlay = ['What appears when you link a model that has its own links.', svg(680, 220, 'Overlay and attachment for nested links',
    [[10, 'Overlay', 0], [350, 'Attachment', 1]].map(([x, s, on]) => r(x, 10, 90, 60) + t(x + 45, 45, 'Arch') + arrow(x + 92, 40, x + 118, 40, 'ac') + r(x + 120, 10, 90, 60, 'fill') + t(x + 165, 45, 'Structure') + arrow(x + 165, 72, x + 165, 108) + r(x + 60, 110, 210, 60) + t(x + 165, 135, 'Host: MEP sees', 'b') + t(x + 165, 157, on ? 'Structure and Arch' : 'Structure only', 's') + t(x + 165, 205, s, 'b act')).join(''))];

  F.phases = ['A refurbishment in phases. Nothing is deleted.', svg(700, 200, 'The same frame shown in an existing view and in a new construction view',
    [[20, 'View phase: Existing', 0], [370, 'View phase: New Construction', 1]].map(([x, s, n]) => r(x + 20, 30, 260, 18, 'fill') + [x + 20, x + 264].map(q => r(q, 48, 16, 100, 'fill')).join('') +
      (n ? `<rect x="${x + 142}" y="48" width="16" height="100" class="bx none dash"/>` + r(x + 36, 48, 228, 14, 'ac') : r(x + 142, 48, 16, 100, 'fill')) + t(x + 150, 185, s, 'b')).join('') +
    t(460, 95, 'demolished', 's') + ln(499, 91, 510, 91) + t(590, 95, 'new beam', 's act') + arrow(590, 82, 590, 66, 'ac'))];

  F.worth = ['Which warnings to clear first.', svg(700, 200, 'Warnings sorted by risk to the structure',
    [['Fix today', 'Identical instances in one place', 'Rebar outside its host', 'ac'], ['Fix this week', 'Slightly off axis', 'Joined but not intersecting', 'fill'], ['Watch the count', 'All other groups', 'Is the number growing?', '']].map(([a, b, c, k], i) => r(10 + i * 232, 20, 216, 120, k) + t(118 + i * 232, 50, a, 'b') + t(118 + i * 232, 85, b, 's') + t(118 + i * 232, 109, c, 's')).join('') + arrow(20, 170, 680, 170) + t(350, 192, 'less effect on quantities and drawings', 's'))];

  F.carbon = ['From the material to the number in your report.', svg(700, 240, 'Material Browser Carbon tab and the quantity times coefficient calculation',
    win(5, 5, 390, 165, 'Material: Concrete C32/40') + tabs(65, 55, ['Identity', 'Graphics', 'Physical', 'Carbon'], 3, 88) + ln(5, 65, 395, 65) + row(5, 76, 390, 'Carbon Database', 'EC3') + row(5, 106, 390, 'Carbon Category', 'Ready mix') + row(5, 136, 390, 'EC Coefficient', '300 kg CO2e/m³', 'ac') +
    arrow(400, 148, 440, 148, 'ac') + r(445, 60, 245, 110) + t(567, 85, 'Material takeoff', 'b') + t(567, 112, 'Volume 100 m³', 's') + t(567, 134, 'x 300 kg CO2e/m³', 's') + t(567, 158, '= 30 tonnes CO2e', 'b act') +
    L(5, 205, 'Both numbers need a check: is the volume right, and does the coefficient suit your mix?', 's'))];
})();
