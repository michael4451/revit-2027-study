/* Exercise content. Append new items at the end of a list: progress is saved by position. */
(function () {
  const { svg, t, ln, r, dot, arrow } = SVGK;

  /* ---------- 1. Find the command. A simplified ribbon: the commands structural engineers use most. ---------- */
  const RIBBON = {
    Structure: { Structure: ['Beam', 'Wall', 'Column', 'Floor', 'Truss', 'Brace', 'Beam System'], Connection: ['Connection'], Foundation: ['Isolated', 'Wall', 'Slab'], Opening: ['By Face', 'Shaft', 'Wall', 'Vertical'], Datum: ['Level', 'Grid'], 'Work Plane': ['Set', 'Ref Plane'] },
    Concrete: { Reinforcement: ['Rebar', 'Path', 'Morphed', 'Cover'], Settings: ['Reinforcement Settings'], 'Precast Settings': ['Configuration'] },
    Steel: { Connection: ['Connection'], 'Fabrication Elements': ['Plate', 'Bolts', 'Welds'], 'Parametric Cuts': ['Cope', 'Miter'] },
    Insert: { Link: ['Link Revit', 'Link IFC', 'Link CAD'], 'Load from Library': ['Load Family'] },
    Annotate: { Dimension: ['Aligned', 'Spot Elevation'], Detail: ['Detail Line', 'Region'], Text: ['Text'], Tag: ['Tag by Category', 'Tag All', 'Beam Annotations'] },
    Analyze: { 'Structural Analytical Model': ['Analytical Member', 'Analytical Panel', 'Analytical Automation', 'Loads', 'Load Cases and Combinations', 'Boundary Conditions'], 'Structural Analysis': ['Robot Structural Analysis'] },
    Collaborate: { 'Manage Collaboration': ['Collaborate', 'Worksets'], Synchronize: ['Synchronize with Central', 'Reload Latest'], Coordinate: ['Copy/Monitor', 'Coordination Review', 'Interference Check'] },
    View: { Graphics: ['View Templates', 'Visibility/Graphics', 'Filters'], Create: ['3D View', 'Section', 'Callout', 'Plan Views', 'Elevation', 'Drafting View', 'Schedules'], 'Sheet Composition': ['Sheet', 'Sheet Issues/Revisions'] },
    Manage: { Settings: ['Materials', 'Object Styles', 'Project Parameters', 'Project Units', 'Transfer Project Standards', 'Purge Unused', 'Structural Settings', 'Numbering'], 'Project Location': ['Coordinates'], Inquiry: ['Warnings'] }
  };
  /* [task, accepted paths, note, lesson] */
  const FIND = [
    ['Place stirrups in a concrete beam.', ['Concrete>Reinforcement>Rebar'], 'New place in 2027. Until 2026 it was on the Structure tab.', 'D2'],
    ['Change the rules that give rebar its numbers.', ['Manage>Settings>Numbering'], 'The central, rule-based tool replaced the old rebar numbering.', 'D5'],
    ['Create the analytical model from the physical frame.', ['Analyze>Structural Analytical Model>Analytical Automation'], 'Then choose Run Physical to Analytical for Buildings.', 'F2'],
    ['Copy the architect\'s grids and watch them for changes.', ['Collaborate>Coordinate>Copy/Monitor'], 'Choose Select Link, then pick the architectural link.', 'B2'],
    ['Cut one opening through six slabs for a lift.', ['Structure>Opening>Shaft'], 'A shaft cuts every slab within its height.', 'C5'],
    ['Place a pad under each column.', ['Structure>Foundation>Isolated'], 'Then use At Columns to place many at once.', 'C4'],
    ['Apply an area load to an analytical floor panel.', ['Analyze>Structural Analytical Model>Loads'], 'Choose Area Load, then On Host, to load the whole panel.', 'F3'],
    ['Put a pinned support at a column base.', ['Analyze>Structural Analytical Model>Boundary Conditions'], 'Set the state to Pinned.', 'F3'],
    ['Define load cases and combinations.', ['Analyze>Structural Analytical Model>Load Cases and Combinations'], 'Older tutorials use Structural Settings. In 2027 that dialog only controls how load cases are displayed.', 'F3'],
    ['Connect a steel beam to a column.', ['Steel>Connection>Connection', 'Structure>Connection>Connection'], 'The tool is on both the Steel and the Structure tab.', 'E1'],
    ['Link the architect\'s Revit model.', ['Insert>Link>Link Revit'], 'Pin the link as soon as it is placed.', 'B1'],
    ['Check ducts against beams for clashes.', ['Collaborate>Coordinate>Interference Check'], 'Test small, meaningful pairs of categories.', 'H2'],
    ['Send your changes to the team\'s central model.', ['Collaborate>Synchronize>Synchronize with Central'], 'Every 30 to 60 minutes is a good habit.', 'H1'],
    ['Create a bending schedule.', ['View>Create>Schedules'], 'Choose Schedule/Quantities, then Structural Rebar.', 'D5'],
    ['Create a plan for a level you copied.', ['View>Create>Plan Views'], 'Copied levels do not get a plan automatically.', 'B2'],
    ['Fill a bay with equally spaced secondary beams.', ['Structure>Structure>Beam System'], 'The layout rule recalculates when the bay changes.', 'C2'],
    ['Reinforce a curved pier with bars that change shape gradually from one end to the other.', ['Concrete>Reinforcement>Morphed'], 'Then choose Surface. Revit interpolates between the first and the last bar.', 'D4'],
    ['Open the link to Robot.', ['Analyze>Structural Analysis>Robot Structural Analysis'], 'Then choose Robot Structural Analysis Link.', 'F5'],
    ['See the list of problems Revit has found in the model.', ['Manage>Inquiry>Warnings'], 'Fix them in groups, starting with duplicates.', 'H4'],
    ['Set force units to kN.', ['Manage>Settings>Project Units'], 'Structural units have their own discipline in this dialog.', 'B1'],
    ['Tag many beams at once, with a rule for each position.', ['Annotate>Tag>Beam Annotations'], 'It can also place spot elevations.', 'G2'],
    ['Create an analytical panel for a façade.', ['Analyze>Structural Analytical Model>Analytical Panel'], 'Then set its structural role to Cladding.', 'F4']
  ];

  /* ---------- 2. Fix the model ---------- */
  const S = (n, b) => svg(620, 230, n, b);
  const level = (y, s) => ln(20, y, 600, y, 'dash') + t(22, y - 7, s, 's', 'start');
  /* t title, f figure, q situation, c causes, x fixes (correct one first), w explanation, l lesson */
  const FIX = [
    { t: 'The beams have vanished', l: 'B3', q: 'The Level 1 structural plan shows the columns but no beams. In 3D the beams are there, 200 mm below the level.',
      f: S('Plan with columns and no beams', [130, 310, 490].map(x => [50, 180].map(y => r(x - 12, y - 12, 24, 24, 'ac')).join('')).join('') + ln(142, 50, 298, 50, 'dash') + ln(322, 50, 478, 50, 'dash') + t(310, 120, 'Expected beams (dashed) are not drawn', 's')),
      c: ['Bottom and View Depth stop at the level', 'The beams have no material', 'The beams are in a different project', 'The plan scale is too small'],
      x: ['Lower Bottom and View Depth below the beams', 'Raise the cut plane', 'Move the beams up above the level', 'Draw detail lines instead'],
      w: 'The framing hangs below its level, so the view range must reach below it. Moving the beams would make the model wrong just to fix a view.' },
    { t: 'The column went the wrong way', l: 'C1', q: 'You placed a column in the Level 1 plan. It should support Level 2, but it runs from Level 1 down to the foundation.',
      f: S('Column below Level 1 instead of above', level(50, 'Level 2') + level(120, 'Level 1') + level(205, 'Foundation') + r(298, 120, 24, 85, 'ac') + `<rect x="298" y="50" width="24" height="70" class="bx none dash"/>` + t(340, 90, 'should be here', 's', 'start') + t(340, 168, 'was placed here', 's', 'start')),
      c: ['The column was placed with Depth, not Height', 'The column is architectural', 'The grid is pinned', 'The view is in Coarse detail'],
      x: ['Set the base to Level 1 and the top to Level 2', 'Mirror the column', 'Move Level 1 down', 'Hide the lower part'],
      w: 'Depth goes down from the current level and Height goes up. Correct the base and top constraints, and set Height in Properties for the next ones.' },
    { t: 'A beam behaves like a cantilever', l: 'F2', q: 'In analysis, one end of a beam deflects a lot. The physical beam does reach the column.',
      f: S('Analytical beam that stops short of the column node', ln(150, 40, 150, 200, 'ac thick') + ln(470, 40, 470, 200, 'ac thick') + ln(150, 80, 440, 80, 'ac thick') + dot(150, 80) + dot(470, 80) + dot(440, 80, 'ac') + t(440, 62, '40 mm', 'b act', 'end') + t(310, 120, 'analytical member', 's')),
      c: ['The analytical ends do not share a node', 'The steel grade is wrong', 'The load case has no name', 'The beam has no tag'],
      x: ['Extend the analytical member to the column node', 'Add a support at the free end', 'Make the beam deeper', 'Lower the load'],
      w: 'A 40 mm gap is a free end to the solver. Restore the shared node. A false support would hide the error and give wrong reactions.' },
    { t: 'The tonnage is too high', l: 'H4', q: 'The steel schedule shows 26 beams on Level 1, but you count 24 on the plan. Revit shows warnings.',
      f: S('Two beams in the same place', r(140, 90, 340, 26, 'fill') + r(146, 96, 340, 26, 'ac') + t(310, 70, 'Two beams, one on top of the other', 'b') + t(310, 160, 'Schedule: 26     Plan: 24', 'b') + t(310, 186, 'Warning: identical instances in the same place', 's')),
      c: ['Two beams were placed twice in the same position', 'The schedule is out of date', 'The units are wrong', 'Beams on Level 2 are included'],
      x: ['Use the Warnings list to find and delete the duplicates', 'Type 24 into the schedule', 'Filter out two rows', 'Ignore the warnings'],
      w: 'Duplicates double the steel and may double the stiffness in analysis. Delete the real duplicates. Do not hide them in the report.' },
    { t: 'The cage no longer has enough cover', l: 'D1', q: 'The exposure class changed, so you increased the beam cover from 25 to 40 mm. The stirrups are still 25 mm from the face.',
      f: S('Stirrup outside the new cover line', r(230, 15, 160, 200, 'fill') + `<rect x="262" y="47" width="96" height="136" class="bx none dash"/><rect x="246" y="31" width="128" height="168" rx="10" class="bx none ac"/>` + t(410, 60, 'Stirrup: still at 25', 's', 'start') + t(410, 115, 'New cover line: 40', 's', 'start') + ln(358, 110, 404, 110)),
      c: ['Changing cover does not move bars already placed', 'The bar type is too large', 'The view has not been regenerated', 'The host is not concrete'],
      x: ['Adjust the bars to the new cover and check in section', 'Set the cover back to 25 mm', 'Make the beam wider and leave the bars', 'Hide the cover line'],
      w: 'New bars snap to cover, but existing bars inside the host stay where they are. Always check them after a cover change.' },
    { t: 'The wrong element owns the concrete', l: 'C5', q: 'Your quantity surveyor wants the beam measured to full depth, up to the top of the slab. In your model the slab runs through and the beam is cut short.',
      f: S('Slab running through above a beam', r(90, 50, 440, 40, 'fill') + r(265, 90, 90, 100, 'ac') + t(180, 75, 'slab') + t(310, 145, 'beam') + ln(265, 90, 355, 90, 'ac')),
      c: ['The join order lets the slab cut the beam', 'The beam is in the wrong phase', 'The slab has no span direction', 'The section is at the wrong scale'],
      x: ['Use Switch Join Order', 'Unjoin them and let them overlap', 'Raise the beam by the slab thickness', 'Correct the volume by hand'],
      w: 'Switch Join Order gives the shared volume to the beam. If you only unjoin them, the overlap is counted twice.' },
    { t: 'A tag shows a question mark', l: 'G2', q: 'All beam tags show type and mark, but on one beam the mark reads "?".',
      f: S('Beam tag with a question mark', [70, 160].map(y => r(80, y, 460, 14, 'fill')).join('') + t(310, 58, '300 x 600   B12', 'b') + t(310, 148, '300 x 600   ?', 'b act')),
      c: ['The Mark parameter is empty on that beam', 'The tag family is broken', 'The beam has no level', 'The text is too large'],
      x: ['Fill in the Mark of the beam', 'Type B13 over it as text', 'Delete the tag', 'Hide the tag in this view'],
      w: 'A tag reports a parameter. If you fill in the value, every tag and schedule becomes correct.' },
    { t: 'The stirrup spacing grew', l: 'D3', q: 'You stretched a beam from 6 m to 8 m. The stirrups were at 200 mm. Now they are at 267 mm, more than your design allows.',
      f: S('Two beams with the same number of stirrups', r(80, 30, 330, 45, 'fill') + Array.from({ length: 12 }, (_, i) => ln(85 + i * 29, 34, 85 + i * 29, 71, 'ac')).join('') + t(425, 58, '6 m: 200 mm', 's', 'start') + r(80, 130, 440, 45, 'fill') + Array.from({ length: 12 }, (_, i) => ln(85 + i * 39, 134, 85 + i * 39, 171, 'ac')).join('') + t(300, 202, '8 m: 267 mm, same number of bars', 's')),
      c: ['The layout rule is Fixed Number', 'The layout rule is Maximum Spacing', 'The cover is too large', 'The bars lost their host'],
      x: ['Change the rule to Maximum Spacing, 200 mm', 'Add two loose stirrups', 'Shorten the beam', 'Change the number in the tag'],
      w: 'Fixed Number keeps the quantity, so the spacing grows. Maximum Spacing adds bars and respects your limit.' },
    { t: 'Identical bars, different numbers', l: 'D5', q: 'Two beams have exactly the same bottom bars, but the schedule lists them as number 3 and number 11.',
      f: S('Two beams with identical bars numbered differently', [55, 145].map((y, i) => r(60, y, 330, 40, 'fill') + ln(75, y + 28, 375, y + 28, 'ac thick') + t(410, y + 18, ['Number 3', 'Number 11'][i], 'b', 'start') + t(410, y + 37, ['Partition: Level 1', 'Partition: Level 2'][i], 's', 'start')).join('')),
      c: ['They are in different partitions', 'One bar is hidden', 'The bars are in different views', 'The project units are wrong'],
      x: ['Give both the same partition, if they belong on one list', 'Overwrite 11 with 3 and leave the partitions', 'Delete one of the bars', 'Change the diameter'],
      w: 'Matching happens only inside a partition. First ask whether separate lists were intended. If they were, the result is correct.' },
    { t: 'Part of the wind is missing', l: 'F4', q: 'Wind of 1.0 kN/m² acts on a face 30 m wide and 12 m high. You expect 360 kN of base shear, but the analysis gives 240 kN.',
      f: S('Facade where only two of three panels are supported', [30, 90, 150].map((y, i) => r(180, y, 16, 60, i ? 'ac' : 'fill') + arrow(90, y + 30, 172, y + 30)).join('') + ln(260, 90, 260, 210, 'thick') + ln(420, 90, 420, 210, 'thick') + ln(260, 90, 420, 90, 'thick') + ln(260, 150, 420, 150, 'thick') + ln(196, 120, 250, 120, 'dash') + ln(196, 180, 250, 180, 'dash') + t(212, 50, 'Façade panels', 's', 'start')),
      c: ['The top panel has no members to carry its load', 'The pressure is in the wrong units', 'Self-weight is missing', 'The mesh is too fine'],
      x: ['Complete the frame or the panel edges, then check 360 kN again', 'Increase the pressure to 1.5 kN/m²', 'Add 120 kN at the roof by hand', 'Accept it, because the difference is small'],
      w: 'One third of the height, 120 kN, never reaches the frame. Repair the load path. Scaling the pressure would give the right total in the wrong place.' },
    { t: 'You changed one beam and 40 changed', l: 'A2', q: 'You selected one beam, clicked Edit Type and set the depth to 700. Now every 300 x 600 beam in the project is 700 deep.',
      f: S('One edit changing many beams', r(40, 85, 160, 60, 'ac') + t(120, 111, 'Type 300 x 600', 'b') + t(120, 131, 'depth = 700', 's') + [20, 70, 120, 170].map(y => r(360, y, 210, 32, 'ac') + t(465, y + 21, 'beam: 700 deep') + ln(200, 115, 360, y + 16, 'ac')).join('')),
      c: ['Depth is a type value, shared by all beams of that type', 'The beams are in one group', 'The schedule was grouped', 'The beams are joined'],
      x: ['Undo, duplicate the type as 300 x 700, assign it to one beam', 'Undo, then pin the other beams', 'Rename the type to 300 x 700', 'Set the other 39 beams back one at a time'],
      w: 'Duplicate first, then edit. Pinning only stops movement and does not protect a type value.' },
    { t: 'The architect\'s partition is missing', l: 'B3', q: 'A 100 mm partition shows in the architect\'s plan, but not in your structural plan of the same level. You need it as a background.',
      f: S('Plan with and without partition', r(50, 30, 220, 150, 'none') + ln(160, 30, 160, 180, 'thick') + t(160, 210, 'Architect\'s plan', 'b') + r(350, 30, 220, 150, 'none') + t(460, 110, 'partition not shown', 's') + t(460, 210, 'Your structural plan', 'b')),
      c: ['The Structural discipline hides non-bearing walls', 'The wall is too thin to draw', 'The architect deleted it', 'The wall is above the cut plane'],
      x: ['Set the Discipline of that view to Coordination', 'Change the wall to bearing', 'Trace it with detail lines', 'Copy the wall into your model'],
      w: 'Change the view and not the building. Marking a partition as bearing would give false structural information.' }
  ];

  /* ---------- 3. Hand checks. Each call returns new numbers. ---------- */
  const pick = a => a[Math.floor(Math.random() * a.length)], f = (v, d = 2) => String(+v.toFixed(d));
  const beam = (lab, load) => svg(620, 170, lab, ln(90, 95, 530, 95, 'thick') + `<polygon points="90,98 76,122 104,122" class="bx"/><polygon points="530,98 516,122 544,122" class="bx"/>` + load + arrow(310, 145, 530, 145) + arrow(310, 145, 90, 145) + t(310, 163, lab, 'b'));
  const udl = s => ln(90, 45, 530, 45) + Array.from({ length: 12 }, (_, i) => arrow(90 + i * 40, 45, 90 + i * 40, 88)).join('') + t(310, 32, s, 'b');
  /* t title, l lesson, make() -> q, a answer, u unit, s solution, fig, exact */
  const CALC = [
    { t: 'Beam reaction', l: 'F5', make() { const w = pick([8, 12, 15, 18, 24]), L = pick([5, 6, 7.5, 8, 9]); return { q: `A simply supported beam carries ${w} kN/m over ${L} m. What is the reaction at each end?`, a: w * L / 2, u: 'kN', s: `R = w x L / 2 = ${w} x ${L} / 2 = ${f(w * L / 2)} kN`, fig: beam(L + ' m', udl(w + ' kN/m')) }; } },
    { t: 'Area load to line load', l: 'F3', make() { const g = pick([5, 6, 6.5]), q = pick([2, 3, 4, 5]), s = pick([2.5, 3, 4, 6]); return { q: `A one-way slab carries ${g} kN/m² dead and ${q} kN/m² live load. Interior beams are ${s} m apart. What is the unfactored line load on one beam?`, a: (g + q) * s, u: 'kN/m', s: `w = (${g} + ${q}) x ${s} = ${f((g + q) * s)} kN/m` }; } },
    { t: 'Midspan moment', l: 'F5', make() { const w = pick([10, 16, 20, 25]), L = pick([4, 6, 7, 8]); return { q: `What is the maximum moment in a simply supported beam with ${w} kN/m over ${L} m?`, a: w * L * L / 8, u: 'kNm', s: `M = w x L² / 8 = ${w} x ${f(L * L)} / 8 = ${f(w * L * L / 8)} kNm`, fig: beam(L + ' m', udl(w + ' kN/m')) }; } },
    { t: 'Wind base shear', l: 'F4', make() { const p = pick([.6, .8, 1, 1.2]), b = pick([20, 24, 30, 36]), h = pick([10, 12, 15]); return { q: `Wind of ${p} kN/m² acts on a façade ${b} m wide and ${h} m high, held by cladding panels. What total base shear must the analysis show?`, a: p * b * h, u: 'kN', s: `V = ${p} x ${b} x ${h} = ${f(p * b * h)} kN` }; } },
    { t: 'Rebar weight', l: 'D5', make() { const d = pick([10, 12, 16, 20, 25]), n = pick([4, 6, 10, 24]), L = pick([3, 4.5, 6, 8]), a = n * L * d * d / 162; return { q: `What do ${n} bars of ${d} mm diameter, each ${L} m long, weigh?`, a, u: 'kg', s: `Mass per metre = ${d}² / 162 = ${f(d * d / 162, 3)} kg/m. Total = ${n} x ${L} x ${f(d * d / 162, 3)} = ${f(a, 1)} kg` }; } },
    { t: 'Column load', l: 'F5', make() { const a = pick([6, 7.5, 8]), b = pick([6, 7]), n = pick([3, 4, 5]), q = pick([8, 9, 10]); return { q: `An interior column stands in a regular grid of ${a} x ${b} m and carries ${n} floors of ${q} kN/m². Ignore its own weight. What is the axial load at the base?`, a: a * b * n * q, u: 'kN', s: `N = ${a} x ${b} x ${n} x ${q} = ${f(a * b * n * q)} kN` }; } },
    { t: 'Bars from a spacing formula', l: 'D3', make() { const n = pick([5, 8, 10]), L = pick([5000, 6000, 7000, 8000]), F = `${n}x100; ?x200; ${n}x100`, m = (L - 2 * n * 100) / 200, a = parseSpacing(F, L).pos.length; return { q: `A stirrup set is ${L} mm long with the layout formula ${F}. How many bars does Revit place?`, a, u: 'bars', exact: true, s: `The middle zone is ${L} - 2 x ${n * 100} = ${L - 2 * n * 100} mm, which is ${m} spaces of 200. Total spaces = ${n} + ${m} + ${n} = ${2 * n + m}. Bars = spaces + 1 = ${a}` }; } },
    { t: 'Reinforcement ratio', l: 'D5', make() { const b = pick([.3, .4]), h = pick([.5, .6, .7]), L = pick([6, 8]), k = pick([110, 130, 150, 180]), v = b * h * L, m = Math.round(k * v); return { q: `A beam of ${b} x ${h} x ${L} m contains ${m} kg of reinforcement. What is the ratio?`, a: m / v, u: 'kg/m³', s: `Volume = ${b} x ${h} x ${L} = ${f(v, 3)} m³. Ratio = ${m} / ${f(v, 3)} = ${f(m / v, 0)} kg/m³` }; } },
    { t: 'Off-centre point load', l: 'F5', make() { const P = pick([40, 60, 90, 120]), L = pick([6, 8, 10]), a = pick([1, 1.5, 2]), x = 90 + 440 * a / L; return { q: `A point load of ${P} kN acts ${a} m from the left support of a ${L} m simply supported beam. What is the reaction at the left support?`, a: P * (L - a) / L, u: 'kN', s: `R left = P x (L - a) / L = ${P} x ${f(L - a)} / ${L} = ${f(P * (L - a) / L)} kN`, fig: beam(L + ' m', arrow(x, 25, x, 88, 'ac') + t(x + 12, 40, P + ' kN', 'b', 'start') + t(x, 115, 'a = ' + a + ' m', 's', 'start')) }; } },
    { t: 'Slab self-weight', l: 'F2', make() { const h = pick([180, 200, 220, 250]), a = pick([6, 7.5, 9]), b = pick([12, 15, 18]); return { q: `A concrete slab is ${h} mm thick and measures ${a} x ${b} m. With 25 kN/m³, what total vertical reaction should a self-weight run give for the slab alone?`, a: h / 1000 * a * b * 25, u: 'kN', s: `G = ${h / 1000} x ${a} x ${b} x 25 = ${f(h / 1000 * a * b * 25)} kN` }; } }
  ];

  /* ---------- 4. Put the steps in order ---------- */
  const ORDER = [
    { t: 'From physical model to Robot', l: 'F5', s: ['Clean up the physical model', 'Run Physical to Analytical', 'Check the nodes and close gaps', 'Add loads and supports', 'Send the model to Robot', 'Compare the self-weight reactions with a hand calculation', 'Design members and update Revit'], w: 'Connectivity comes before loads, because later repairs can disturb loads. Verify before you design.' },
    { t: 'Start a structural project', l: 'B1', s: ['Start from the structural template', 'Link the architect\'s model', 'Pin the link', 'Copy/Monitor the levels and grids', 'Place columns on the grids'], w: 'Pin the link before you copy anything from it, so that your datums cannot start from a moved reference.' },
    { t: 'Reinforce a run of similar beams', l: 'D2', s: ['Set the cover types to your code', 'Place one stirrup in the first beam', 'Give it a layout rule to make a set', 'Add the main bars in the stirrup corners', 'Propagate the cage to the other beams', 'Check the bending schedule'], w: 'Cover comes first, because bars snap to it. Stirrups come before main bars, because the main bars sit in their corners.' },
    { t: 'Make a steel connection', l: 'E1', s: ['Settle the member sizes', 'Load the connection types you need', 'Place the connection', 'Check which member is primary', 'Edit the plate, bolts and welds', 'Check the finished joint in Fine detail'], w: 'Changing a member size after connecting can break the connection. Set the primary member before you edit plates and copes, because they depend on it.' },
    { t: 'Build a parametric family', l: 'H3', s: ['Choose the right family template', 'Draw the reference planes', 'Dimension the planes and add parameters', 'Flex the planes', 'Model the solids and lock them to the planes', 'Load it into a test project'], w: 'If you flex before you add solids, you find a bad constraint while it is still easy to repair.' },
    { t: 'A day in a workshared model', l: 'H1', s: ['Open with a new local file', 'Check the active workset', 'Model your changes', 'Synchronize with Central and relinquish', 'Close Revit'], w: 'Start fresh, and release your elements before you leave, so that nobody is blocked.' },
    { t: 'Carry wind to the frame', l: 'F4', s: ['Check the primary analytical frame', 'Create panels on the façade', 'Set the panel role to Cladding', 'Split the panels at the pressure zones', 'Apply the area loads', 'Check base shear against pressure x area'], w: 'If you split before loading, each zone gets its own load from the start.' }
  ];

  window.EX = { RIBBON, FIND, FIX, CALC, ORDER };
})();
