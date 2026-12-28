/* Lesson content, part 1: modules A to D.
   Markup: "## " heading, "- " bullet, "1. " step, "| a | b |" table (first row = header),
   "E> " engineering note, "!> " pitfall, "N> " new in 2027, "T> " try it in Revit,
   "{{name}}" figure, **bold**, [[Tab > Panel > Command]] interface path.
   Quiz: [question, [options, the CORRECT one first], explanation]. Options are shuffled on screen. */
window.MODULES = [
  { id: 'A', t: 'How Revit thinks', d: 'The database behind the drawings. Learn this first and the commands make sense.' },
  { id: 'B', t: 'Project setup', d: 'Template, coordinates, levels, grids and views: the skeleton everything hangs on.' },
  { id: 'C', t: 'Modelling the structure', d: 'Columns, beams, slabs, walls and foundations, and how they connect.' },
  { id: 'D', t: 'Reinforcement', d: 'Cover, bars, sets, free form rebar, numbering and weights.' },
  { id: 'E', t: 'Structural steel', d: 'Framing, connections and fabrication-level modelling.' },
  { id: 'F', t: 'Analysis and loads', d: 'The analytical model, loads, supports and the link to Robot.' },
  { id: 'G', t: 'Drawings and schedules', d: 'Turning the model into coordinated deliverables.' },
  { id: 'H', t: 'Teamwork and control', d: 'Worksharing, coordination, families, model health and automation.' }
];
window.LESSONS = [];
LESSONS.push(
{ id: 'A1', t: 'One model, many views', goal: 'Understand why Revit is a database and not a drawing program.', body: `
Revit stores **one building database**. A plan, a section, a 3D view and a schedule are four ways of asking that database a question. None of them holds its own copy of the beam.
Change a beam from one size to another in a schedule and the plan, section, tag, sheet and quantity all change, because there was only ever one beam.
{{oneModel}}
## What this changes for you
| In 2D CAD | In Revit |
| You draw lines that represent a beam | You place a beam, and Revit draws the lines |
| Layers control appearance | Categories, view settings and templates control appearance |
| Each drawing is edited separately | Every view reports the same model |
| Scale is chosen when plotting | Scale belongs to the view; text and tags resize to suit |
| Quantities are counted | Quantities are read from the model |
## Relationships, not just geometry
Revit also stores **intent**. A column top is constrained to a level. A beam end is joined to a column. A bar is held at cover from a concrete face. When the thing being referenced moves, the dependent things follow.
E> Think of constraints as support conditions for geometry. A well-made model is properly restrained: move a level and the frame follows. An under-restrained model leaves pieces floating, and an over-restrained one throws errors when anything changes.
## The two kinds of content
- **Model elements** exist in the building: beams, walls, rebar. They appear in every view that can see them.
- **View-specific elements** exist in one view only: text, tags, dimensions, detail lines, filled regions.
!> Deleting a beam in a plan deletes it from the building. To remove it from one view only, hide it: select it, then type **EH**.
T> Open the structural sample model. Tile a plan, a 3D view and a structural framing schedule with **WT**. Click a row in the schedule and watch the beam highlight in the other views. Change its type and watch all three update.
`, quiz: [
 ['You change a beam size in a schedule. What happens to the plan?', ['It updates, because both read the same element', 'Nothing until you synchronise', 'You must update the plan tag by hand', 'Only the tag changes, not the beam'], 'Views and schedules are live reports of one database.'],
 ['Which of these exists in only one view?', ['A detail line', 'A structural column', 'A rebar set', 'A floor'], 'Detail lines, text, tags and dimensions are view-specific. The others are model elements.'],
 ['You want a beam to disappear from one plan only. What do you do?', ['Hide it in that view', 'Delete it in that view', 'Move it to another layer', 'Change its level'], 'Deleting removes it from the whole building. Revit has no layers for model elements.'] ] },

{ id: 'A2', t: 'Category, family, type, instance', goal: 'Place any element in the four-step hierarchy and know what a change at each step affects.', body: `
Everything in Revit sits in a strict hierarchy. Most beginner confusion comes from changing something at the wrong step.
{{hierarchy}}
| Step | What it is | Structural example |
| **Category** | Fixed by Autodesk. Controls behaviour and visibility | Structural Framing |
| **Family** | The parametric shape definition | W Shapes, or Concrete Rectangular Beam |
| **Type** | A named set of values | W12x26, or 300 x 600 mm |
| **Instance** | One placed element | The beam on grid B between 2 and 3 |
## The rule that matters
A **type** change affects every instance of that type in the project. An **instance** change affects only what you selected.
Suppose 40 beams are 300 x 600 and one needs to be 300 x 700. Do not edit the type depth, because all 40 will change. Duplicate the type, name it 300 x 700, set the depth, and assign it to the one beam.
1. Select the beam and click **Edit Type** in the Properties palette.
2. Click **Duplicate** and name it by size.
3. Change the dimension, then click OK. Only the selected beam uses the new type.
{{typeDlg}}
## Three kinds of family
- **System families**: walls, floors, levels, grids, foundation slabs. They live inside the project and cannot be saved as separate files. Copy them between projects with [[Manage > Settings > Transfer Project Standards]].
- **Loadable families**: beams, columns, isolated footings, tags, title blocks. They are RFA files loaded into the project.
- **In-place families**: one-off shapes modelled inside the project. Use them rarely, since they are harder to schedule and reuse.
## Datum elements
Levels, grids and reference planes are a special group. They define position and drive other elements, but they are not physical parts of the building.
!> The type name is only text. A type named 300 x 600 can hold a depth of 700. Always check the values when you inherit a model.
T> Select any beam and read the Properties palette from top to bottom. Name its category, family and type aloud. Then use **SA** (Select All Instances) to see how many siblings share the type.
`, quiz: [
 ['One of 40 identical beams must be deeper. What is the right move?', ['Duplicate the type, then change the depth of the new type', 'Edit the depth of the existing type', 'Create a new category', 'Model it in place'], 'Editing the shared type would change all 40 beams.'],
 ['Which of these is a system family?', ['A foundation slab', 'A steel W shape', 'An isolated footing', 'A beam tag'], 'Slabs, walls, floors, levels and grids are system families. The others are loadable.'],
 ['Which level of the hierarchy can you not create yourself?', ['Category', 'Family', 'Type', 'Instance'], 'Categories are fixed by Autodesk.'] ] },

{ id: 'A3', t: 'The interface and the 2027 ribbon', goal: 'Find structural tools quickly, including those that moved in 2027.', body: `
{{ribbon}}
## The parts you use constantly
- **Ribbon**: commands, grouped into tabs and panels.
- **Properties palette**: instance values of the selection. With nothing selected, it shows the **view's** properties.
- **Type Selector**: the drop-down at the top of Properties.
- **Project Browser**: all views, schedules, sheets, families and links.
- **View Control Bar**: scale, detail level, visual style, crop, temporary hide and reveal hidden.
- **Settings for the active command**: in the Properties palette and on the contextual ribbon tab. Beginners miss them, so look there before you click in the drawing.
- **Status bar**: tells you what Revit expects next. Read it when stuck.
{{propsPal}}
N> The **Options Bar is gone** in 2027. Its settings moved to the Properties palette and the ribbon. Older tutorials, and many Autodesk Help pages and videos, still tell you to look on the Options Bar.
## Where structural work lives
| Tab | What you find there |
| **Structure** | Beams, columns, floors, walls, foundations, trusses, braces, openings, reference planes |
| **Concrete** | Rebar, Path and Morphed rebar, cover, reinforcement settings, plus precast tools |
| **Steel** | Connections, fabrication elements, modifiers and cuts |
| **Analyze** | Analytical members and panels, automation, loads, load cases and combinations, supports, Robot link |
| **Annotate** | Dimensions, tags, text, detail lines |
| **View** | Sections, callouts, schedules, sheets, templates |
| **Manage** | Units, materials, parameters, structural settings, numbering |
| **Collaborate** | Worksharing and coordination |
| **Modify** | Edit tools, and the contextual tab for whatever is selected |
N> Reinforcement tools **moved from the Structure tab to a dedicated Concrete tab**. Tutorials made for 2026 or earlier will send you to the wrong place. They also still appear on the contextual tab when you select a valid concrete host.
## If a tab is missing
Tab visibility, including Concrete and the precast tools, is controlled in [[File > Options > User Interface]].
## Autodesk Assistant
N> With an Autodesk account signed in, the Assistant icon in the title bar answers product questions, queries the model ("How many columns are on the ground floor?") and runs some tasks. It needs an internet connection. Lesson H5 covers how far to trust it.
!> Press **Esc** twice, or type **MD**, to leave a command. Many accidental elements come from a command that was still active.
T> Open Options and confirm that Structure, Concrete, Steel and Analyze are all switched on. Select a concrete beam and find the reinforcement tools on its contextual tab.
`, quiz: [
 ['Where is the Rebar command in Revit 2027?', ['Concrete tab', 'Structure tab', 'Annotate tab', 'Manage tab'], 'It moved from the Structure tab to the new Concrete tab in 2027.'],
 ['Nothing is selected. What does the Properties palette show?', ['The properties of the active view', 'Nothing', 'Project Information', 'The last selected element'], 'This is how you reach View Range, Discipline and view template settings.'],
 ['The Steel tab is missing. Where do you turn it on?', ['Options, User Interface', 'Visibility/Graphics', 'Project Units', 'Object Styles'], 'Tab visibility is a user interface option.'] ] },

{ id: 'A4', t: 'Selecting and modifying', goal: 'Select exactly what you want and edit it without breaking relationships.', body: `
## Selection
- **Left to right** drag: a window that selects only what is fully inside.
- **Right to left** drag: a crossing that selects everything it touches.
{{selectBox}}
- **Tab** before clicking: cycles through overlapping elements and chains of joined walls or beams.
- **Ctrl + click** adds. **Shift + click** removes.
- **SA**: select all instances of the same type in the project.
- **Filter** (on the contextual tab): untick the categories you do not want.
Small toggles at the bottom right of the window control whether you can select links, underlay elements, pinned elements, and elements by face.
## The edit tools worth memorising
| Keys | Tool | Structural use |
| **AL** | Align | Beam face flush to column face |
| **MV** / **CO** | Move / Copy | Repeating framing |
| **TR** | Trim/Extend to corner | Wall corners |
| **SL** | Split | Breaking a wall or beam |
| **OF** | Offset | Parallel secondary beams |
| **AR** | Array | Equal spacing, grouped if wanted |
| **MM** / **DM** | Mirror (pick / draw axis) | Symmetrical cores |
| **MA** | Match type | Copy a type onto other elements |
| **CS** | Create similar | Place another of the same thing |
| **PN** / **UP** | Pin / Unpin | Protect grids and levels |
Align is the most important. Pick the **reference first**, then the thing that moves. A padlock appears, and closing it makes the relationship permanent.
## Temporary dimensions
Select an element and blue dimensions appear. Type a value to move the element. Drag the witness line dots to measure from another reference.
E> Before you move something, ask what is constrained to it. Moving a level moves every beam, slab and column end attached to it. This is powerful early in design and dangerous after drawings are issued.
!> Do not lock everything. Each padlock is a constraint that must still be satisfied after every edit. Too many of them cause the "Constraints are not satisfied" error.
!> Pin your grids, levels and links as soon as they are agreed.
T> Place two beams slightly out of line. Use AL to align the second to the first, then move the first. Undo, align again, close the padlock, and move the first once more to see the difference.
`, quiz: [
 ['You drag a selection box from right to left. What is selected?', ['Everything the box touches', 'Only what is fully inside', 'Only model elements', 'Only the nearest element'], 'Right to left is a crossing selection.'],
 ['With Align, what do you pick first?', ['The reference that stays still', 'The element that moves', 'The level', 'Either one'], 'Reference first, then the element to move.'],
 ['Two elements overlap. How do you reach the one behind?', ['Hover and press Tab', 'Zoom in', 'Press Ctrl', 'Delete the front one'], 'Tab cycles through what is under the cursor.'] ] },

{ id: 'A5', t: 'Parameters and formulas', goal: 'Know which kind of parameter to use so that tags and schedules work.', body: `
A parameter is a named field in the database. If a value matters on a drawing or in a schedule, it should be a parameter, not typed text.
## Built-in, project, shared, global
| Kind | Lives in | Can be tagged? | Use it for |
| **Built-in** | Revit | Mostly | Mark, Length, Volume, Comments |
| **Project** | One project | No | Extra fields for schedules only |
| **Shared** | An external text file | **Yes** | Design force or fire rating that appears in tags |
| **Global** | One project | No | One value that drives many dimensions |
| **Family** | One family | No | Internal geometry of a component |
E> Decide early. If beam end reactions must appear on the framing plan **in a tag**, create them as **shared** parameters. A plain project parameter will schedule but not tag, and you would have to redo the work.
## Type or instance?
Ask whether two elements of the same type could ever need different values. If yes, make it an instance parameter. Depth of a standard section is a type value. End reaction is an instance value.
## Adding a project parameter
1. Go to [[Manage > Settings > Project Parameters]].
2. Choose project or shared, then name it and set the discipline and data type.
3. Choose type or instance, and tick the categories that need it.
{{paramDlg}}
## Formulas
Formulas work in families, in global parameters and in schedule calculated values.
- Unit-aware: a force divided by an area gives a stress, and mismatched units are rejected.
- Conditional: if(Span > 8000 mm, 600 mm, 450 mm)
- Case-sensitive: names must match exactly.
!> Two shared parameters with the same name but created separately are **different** parameters, because the hidden ID (GUID) differs. Keep one shared parameter file per office.
T> Add a shared instance parameter called Design_Reaction to Structural Framing. Fill it for three beams, then make a schedule that shows Mark, Type and Design_Reaction.
`, quiz: [
 ['A value must appear in a custom beam tag. Which parameter do you create?', ['Shared parameter', 'Project parameter', 'Global parameter', 'Text note'], 'Of the parameters you create yourself, only shared ones can be read by tags.'],
 ['End reaction differs for every beam. What should it be?', ['An instance parameter', 'A type parameter', 'A global parameter', 'A type name'], 'Values that vary within the same type must be instance parameters.'],
 ['Two shared parameters have the same name but act separately. Why?', ['Their GUIDs differ', 'They are in different views', 'One is hidden', 'Units are different'], 'Revit identifies shared parameters by GUID, not by name.'] ] },

{ id: 'B1', t: 'Template, units, links and coordinates', goal: 'Start a project so that it lines up with the architect and the site.', body: `
Decisions made in the first hour are the hardest to undo. Go in this order.
1. Start from a **structural template**, not a blank file. It brings families, view templates, tags and title blocks.
2. Set units: [[Manage > Settings > Project Units]] or **UN**. Check length, force, moment, stress and reinforcement units.
3. Link the architect's model: [[Insert > Link > Link Revit]]. Use **Auto - Internal Origin to Internal Origin** unless the team has agreed shared coordinates.
4. **Pin** the link.
5. Copy/Monitor the levels and grids (lesson B2).
6. Save, then enable worksharing if more than one person will work on it.
## Three origins
{{origins}}
- **Internal origin**: fixed and cannot be moved. Keep the building near it. Geometry further than about 16 km (10 miles) away becomes unreliable.
- **Project Base Point**: a useful building reference, often grid A/1.
- **Survey Point**: ties the model to real-world site coordinates.
**Project North** is square to your sheet. **True North** is the real orientation. Each plan view can use either one, set in its Orientation property.
## Shared coordinates
Usually one model, often the site model, owns the coordinates. The other teams link it and use [[Manage > Project Location > Coordinates > Acquire Coordinates]]. After that, links can be placed "By Shared Coordinates".
!> Never move your building to match real-world coordinates of hundreds of kilometres. Keep geometry near the internal origin and let the coordinate system carry the large numbers.
!> Files saved in 2027 **cannot be opened in 2026** or earlier, and there is no "save as older version". Agree the release with the whole team before upgrading.
T> Start a project from the structural template. Set force to kN and moment to kN-m, or your own units. Turn on the base point and survey point in a site plan through **VG** > Site.
`, quiz: [
 ['Which origin can never be moved?', ['Internal origin', 'Project Base Point', 'Survey Point', 'Shared origin'], 'The internal origin is fixed. Keep your geometry close to it.'],
 ['The architect is still on Revit 2026. You save your model in 2027. What happens?', ['They cannot open it', 'It opens read-only', 'It opens without rebar', 'Revit converts it automatically'], 'Revit files are not backward compatible.'],
 ['What should you do straight after linking the architectural model?', ['Pin it', 'Explode it', 'Bind it', 'Delete its levels'], 'Pinning prevents an accidental move of the whole reference.'] ] },

{ id: 'B2', t: 'Levels and grids', goal: 'Build a reliable datum framework that drives the whole frame.', body: `
Levels are horizontal planes that host elements. Grids are vertical planes that locate columns. Together they are the skeleton of the model.
{{levels}}
## Levels
- Create them in an **elevation or section** with **LL**. Plans cannot show a level line.
- A level placed with the tool can create matching plan views. A level **copied** from another has no view until you make one with [[View > Create > Plan Views > Structural Plan]].
- In a structural model, a level is normally **top of structure** (SSL), not finished floor (FFL). Write down which one you use.
## Grids
- Draw them in plan with **GR**. They appear in every view that cuts them at right angles.
- Numbering continues from the last bubble, so set the first name correctly.
- Letters **I** and **O** are commonly skipped because they look like 1 and 0.
- Dragging a grid end shows **3D** or **2D**. In 3D mode the change affects all views. In 2D mode it affects only this one.
## Copy/Monitor the architect's datums
1. [[Collaborate > Coordinate > Copy/Monitor > Select Link]], then pick the link.
2. Choose **Copy**, tick **Multiple**, and select the levels and grids.
3. Click **Finish** for the selection, then the green **Finish** on the Copy/Monitor tab. Up to 2026, Multiple and the first Finish were on the Options Bar.
Your copies now watch the originals. If the architect moves a grid, you get a **Coordination Review** warning and decide what to do. Nothing in your model moves without you.
E> The architect's level may be FFL while you need SSL. The Copy/Monitor options let you set an offset for copied levels, for example -50 mm for finishes, so the monitored relationship is still kept.
N> In 2027.1, grids can create **analytical** members and panels directly. A clean grid now pays off in analysis as well (lesson F2).
!> Do not make a level for every step and beam offset. Use offsets from a main level. Too many levels clutter views and confuse schedules and analytical alignment.
T> Make levels at 0, 4.0, 7.6 and 11.2 m and a 3 x 4 bay grid. Pin them. Move one level by 200 mm later and check that the frame follows.
`, quiz: [
 ['Where do you draw a new level?', ['Elevation or section', 'Structural plan', 'Schedule', '3D view only'], 'A level is horizontal, so you need to look at it side-on.'],
 ['You copied a level, but no plan exists for it. Why?', ['Copied levels do not create views', 'The view is hidden', 'The level is pinned', 'It needs a grid'], 'Create the plan from View > Plan Views > Structural Plan.'],
 ['The architect moves a monitored grid. What happens in your model?', ['You get a coordination warning to review', 'Your grid moves automatically', 'Nothing at all', 'The link unloads'], 'Copy/Monitor reports the change. You stay in control.'] ] },

{ id: 'B3', t: 'Views, view range and templates', goal: 'Work out why something is not visible, and control how drawings look.', body: `
"Where did my beam go?" is the most common question in Revit. The answer is almost always in this lesson.
## View range
A plan is a horizontal cut with a depth. Four planes control it. Move the sliders and watch how each element is drawn.
{{viewRange}}
- **Cut by the cut plane**: drawn with heavy cut lines.
- **Below the cut, above Bottom**: drawn in projection.
- **Between Bottom and View Depth**: drawn in the **<Beyond>** line style.
- **Above the cut plane**: not shown, except windows, casework and generic models.
Open it from the view's Properties, or type **VR**.
{{rangeDlg}}
## Two exceptions worth knowing
- **Floors** just below the range are still drawn in projection, down to about 1.22 m (4 feet) below Bottom. This is why a slab can show while the beams under it do not.
- **Low walls**, under about 2 m (6 feet) with an unconnected top, are not drawn as cut, even if the cut plane passes through them.
E> In a structural plan, the floor framing sits **below** its own level, because beam tops align with the slab or level. Bottom and View Depth must reach below the level or the beams disappear.
## Discipline
A view's **Discipline** property changes behaviour. Set to **Structural**, it hides non-structural walls and shows beams under a slab as hidden lines. If an architect's partition is missing from your plan, this is why.
## Detail level
| Level | Steel beam in plan |
| Coarse | Single line |
| Medium | Flange outline |
| Fine | True shape with fillets |
## The order of control
1. **Object Styles**: project-wide defaults.
2. **Visibility/Graphics (VG)**: per view, by category.
3. **View filters**: per view, by rule (lesson G3).
4. **Element overrides**: one element in one view. Avoid these, because nobody can find them later.
A **view template** stores these settings and applies them to many views. If settings are greyed out in Properties, a template controls them.
## Missing element checklist
1. Reveal Hidden Elements (the light bulb, **RH**). Is it hidden?
2. Category switched off in **VG**? Or its workset, or its link?
3. Outside the **view range** or the crop region?
4. Wrong **discipline**, or a **filter** hiding it?
5. Wrong **phase**?
6. Covered by something else? Try wireframe with **WF**.
T> In a structural plan, set Bottom and View Depth to 0 and look for the beams. Then set View Depth to -1000 mm. Restore it and save the settings as a view template.
`, quiz: [
 ['Beams at this level vanished from the plan. What is the likely cause?', ['Bottom and View Depth do not reach below the level', 'The beams are the wrong material', 'The scale is too small', 'The level is pinned'], 'Beams hang below their level, so the range must extend down to them.'],
 ['View settings are greyed out in Properties. Why?', ['A view template controls them', 'The file is read-only', 'The view is on a sheet', 'The view is 3D'], 'Edit the template, or set it to None for that view.'],
 ['A non-bearing wall is missing from a plan. Which property explains it?', ['Discipline is Structural', 'Detail level is Fine', 'Scale is 1:100', 'Visual style is Hidden Line'], 'The Structural discipline hides non-bearing walls.'] ] },

{ id: 'C1', t: 'Structural columns', goal: 'Place columns correctly and control their tops, bases and slope.', body: `
Use **structural** columns, from [[Structure > Structure > Column]] or **CL**. Architectural columns are finishes or cladding. They have no analytical role and do not belong in your frame.
## Placing
1. Start **CL** and choose the type. Load more with **Load Family** if needed.
2. In the **Properties palette**, check **Height** or **Depth**. This is the classic trap. Up to 2026 it was on the Options Bar.
3. Set the level it reaches, or Unconnected and a height.
4. Click a point, or use **At Grids** and select many grids to fill every intersection. Press Space to rotate before placing.
| Setting | The column goes |
| **Depth** (often the default for structural) | **Down** from the current plan |
| **Height** | **Up** from the current plan |
!> If you place a column and see nothing or a warning that it is not visible, it probably went downwards. Check Depth and Height.
{{colPlace}}
## Constraints
A column has a **base level + offset** and a **top level + offset**. Use offsets for base plates and pour breaks rather than extra levels.
**Attach Top/Base** joins a column end to a beam, slab, footing or roof, so it follows sloping geometry.
Turning on **Moves With Grids** makes the column follow a grid that moves.
## One column per storey, or one full height?
| Material | Usual approach | Why |
| Concrete | One per storey | Pours, rebar and sizes change by level |
| Steel | One per splice length | Matches fabrication and erection |
E> The physical model should follow **how it is built**. The analytical model can still be continuous, because it is separate from the physical one (module F).
## Slanted columns
Choose **Slanted Column** while placing and click the two ends. Decide whether the ends are driven by angle or by end point, because that sets what happens when a beam or level moves.
N> For common concrete framing shapes, 2027 **calculates section properties** such as area and moment of inertia from the geometry and updates them when dimensions change. You can override them if you need modified values.
T> On your 3 x 4 grid, place 400 x 400 concrete columns with At Grids from the base to Level 1. Then copy them up with **Copy to Clipboard** and **Paste > Aligned to Selected Levels**.
`, quiz: [
 ['You place a column in the Level 1 plan and it goes down to the level below. Which option was set?', ['Depth', 'Height', 'Slanted', 'Moves With Grids'], 'Depth extends down. Height extends up.'],
 ['Which column belongs in a structural frame?', ['Structural column', 'Architectural column', 'Either one', 'In-place column'], 'Architectural columns have no analytical behaviour.'],
 ['How should you usually model steel columns?', ['Split at the real splice positions', 'One per storey', 'Always full height', 'Split at every beam'], 'Following fabrication gives correct piece counts and lengths.'] ] },

{ id: 'C2', t: 'Beams, bracing and beam systems', goal: 'Frame a floor quickly and control the exact position of every beam.', body: `
## Placing beams
1. Open the structural plan of the **floor being supported**, then type **BM**.
2. Choose the type. Before you click, check the **Placement Plane** and **Structural Usage** in Properties or on the ribbon. Up to 2026 they were on the Options Bar.
3. Click end to end, or use **On Grids** to place a beam between every column on the selected grids.
Place girders first, then secondary beams. Revit joins ends to the supports it finds, so the order gives clean connections.
## Where the beam actually sits
{{beamPos}}
| Property | Effect |
| **Start / End Level Offset** | Raises or lowers each end. Different values make a slope |
| **z Justification** | Which part of the section sits on the reference line. The default is Top |
| **z Offset Value** | Moves the section from the justification point |
| **y Justification / Offset** | Sideways position, for example flush with an edge |
| **Cross-Section Rotation** | Rotates about its own axis |
E> Use **level offsets** when the beam really is at another height. Use **y and z justification** when only the section moves relative to its line. Location line and physical position are separate ideas, and this matters when you create the analytical model.
## Structural usage
Each beam has a **Structural Usage**: girder, joist, purlin, horizontal bracing or other. Revit guesses it from what supports it. You can use it to filter, schedule and control line weight.
## Beam systems
**BS** fills a bay with parallel beams using a layout rule: fixed distance, fixed number, maximum spacing or clear spacing. When the bay changes, the layout is recalculated.
## Bracing and trusses
- **BR** places a brace, best drawn in a framing elevation ([[View > Create > Elevation > Framing Elevation]]), which snaps to a grid.
- [[Structure > Structure > Truss]] places a layout family. You assign section types to the chords and webs.
!> In Coarse detail, gaps at beam ends are a **drawing convention** (symbolic cutback). They do not mean that the beam is short or disconnected. Check in Fine or in 3D.
!> If you place a beam in the wrong plan, it lands on that plan's level. Look at the Reference Level parameter, which cannot always be edited. Use Edit Work Plane instead.
T> Frame Level 1: girders with On Grids, then a beam system with a maximum spacing of 2.5 m. Change a bay width and see what the beam system does.
`, quiz: [
 ['A beam end must be 100 mm lower than the other end. Which property do you use?', ['Start or End Level Offset', 'z Justification', 'Cross-Section Rotation', 'Structural Usage'], 'Different start and end offsets create a slope.'],
 ['There is a small gap between beam and column in Coarse detail. What is it?', ['A symbolic cutback for clarity', 'A modelling error', 'A missing connection', 'A wrong level'], 'Coarse view shows a drawing convention. Verify in Fine detail.'],
 ['What is the advantage of a beam system over copied beams?', ['It recalculates the layout when the bay changes', 'It is stronger', 'It adds loads', 'It creates rebar'], 'The layout rule stays active.'] ] },

{ id: 'C3', t: 'Floors, decks and structural walls', goal: 'Model slabs and walls that carry the right structural information.', body: `
## Structural floors
1. Use **SB** or [[Structure > Structure > Floor > Floor: Structural]].
2. Sketch a **closed loop**. Pick Supports or Pick Walls keeps edges linked to the framing.
3. Set the **span direction** (the edge with parallel marks), then finish.
The slab's **top face** sits at the level and its thickness goes down.
## Layers and function
A floor or wall type is a stack of layers, each with a function such as Structure, Substrate or Finish, separated by **core boundaries**. The core is the structural part. To see the layers, click **Edit Type**, then **Edit** beside Structure.
{{layers}}
N> The analytical automation can now use only the **physical core layer thickness**, so a 200 mm slab with 60 mm of finishes can be analysed as 200 mm. This makes correct layer functions an engineering matter.
## Metal deck
Assign the function **Structural Deck** to a layer, then choose a deck profile and "Bound Layer Above" or "Standalone Deck". Ribs show in sections at medium or fine detail. The span direction symbol sets the rib direction.
## Slopes
- **Slope arrow** in the sketch for one plane.
- **Modify Sub Elements** for drainage falls. Tick **Variable** for a layer to keep the underside flat.
## Structural walls
Place with [[Structure > Structure > Wall > Wall: Structural]]. As with columns, check **Depth or Height** before you draw.
| Structural Usage | Meaning |
| Non-bearing | A partition: **Structural** is not ticked. Hidden in Structural views |
| Bearing | Carries vertical load |
| Shear | Carries lateral load |
| Structural combined | More than one role |
**Location Line** decides which face or centre stays still when the thickness changes. For a core wall that may grow inwards, use Finish Face: Exterior or Core Face: Exterior.
E> Agree **who owns what** with the architect. If both models contain the same slab, quantities are doubled. The usual rule is that the structural engineer owns the structural slab and core, and the architect owns finishes and partitions.
!> Do not sketch one floor for a whole building with different thicknesses, pours or spans. Separate slabs give correct quantities, reinforcement hosts and span directions.
T> Create a type "RC Slab 200 + 50 screed" with the 200 inside the core and the screed outside as a finish. Place it on Level 1, using the edge beams as supports.
`, quiz: [
 ['A slab is placed at Level 2. Where is its top face?', ['At Level 2', 'One thickness above Level 2', 'Half a thickness above', 'It depends on the span'], 'The top face aligns with the level and the thickness extends down.'],
 ['Which layers should be inside the core boundary?', ['The structural layers', 'Finishes', 'All layers', 'Insulation only'], 'The core represents structure. In 2027 it can also drive analytical thickness.'],
 ['A core wall may get thicker, but its outer face must not move. What do you set?', ['Location Line on the exterior face', 'Structural Usage to Shear', 'Top offset', 'Span direction'], 'The location line stays fixed when the thickness changes.'] ] },

{ id: 'C4', t: 'Foundations', goal: 'Choose the right foundation tool and attach it to what it supports.', body: `
All tools are on [[Structure > Foundation]].
{{foundations}}
| Tool | Family kind | Use |
| **Isolated** | Loadable | Pads, pile caps, single piles |
| **Wall** (**FT**) | System | Strip footings hosted by a wall |
| **Slab** | System | Rafts, irregular pads, slabs on grade |
## Isolated footings
Use **At Columns** to place one under each selected column. The footing attaches to the column base and follows it. If the column base moves down, so does the footing.
## Wall foundations
They are **hosted by the wall**. Pick the wall and the footing appears under it with toe and heel dimensions you control. Bearing and retaining versions exist. If the wall is deleted, the footing goes too.
## Rafts
Use a foundation slab, then add **slab edges** for thickenings and shaft openings for pits. Join geometry between the raft and local thickenings so that concrete is not counted twice.
## Piles
Model a pile cap as a family with nested piles. If you need to schedule individual piles with coordinates, the nested piles must be **shared** families. Otherwise the schedule sees only the cap.
E> For setting out, tag or schedule the coordinates of piles and pads. Confirm that the shared coordinates are right **before** you issue a pile list. This is a costly mistake on site.
N> The rule-based **Numbering** tool in 2027 works on model elements as well as rebar, so it can number foundations by rule instead of by hand (lesson G3).
!> Foundations are usually below the lowest plan's view range. Create a separate foundation plan with its own view range.
T> Place pads at all columns and a strip footing under the core walls. Lower one column's base offset by 500 mm and confirm that its pad follows.
`, quiz: [
 ['You delete a wall. What happens to its wall foundation?', ['It is deleted too', 'It stays in place', 'It becomes a slab', 'It moves to the next wall'], 'Wall foundations are hosted by the wall.'],
 ['Nested piles do not show in the pile schedule. Why?', ['The nested pile family is not shared', 'The cap is too large', 'The level is wrong', 'Piles cannot be scheduled'], 'Only nested families marked Shared can be scheduled separately.'],
 ['Which tool suits a raft of irregular shape?', ['Foundation slab', 'Isolated footing', 'Wall foundation', 'Structural floor deck'], 'Foundation slab lets you sketch any boundary.'] ] },

{ id: 'C5', t: 'Openings, joins and geometry control', goal: 'Get correct concrete volumes and clean sections.', body: `
## Openings
| Tool | Cuts | Use |
| **Shaft** | All floors, roofs and ceilings in its height | Stairs, lifts, risers |
| **By Face** | One element, square to its face | Holes in sloping slabs or beam webs |
| **Vertical** | One element, vertically | Roof and slab penetrations |
| **Wall** | One wall | Rectangular wall openings |
Use a **shaft** for a riser that passes several levels. If it moves, all slabs update together.
## Joining concrete
When concrete elements overlap, Revit must decide which one owns the shared volume. **Join Geometry** removes the line between them and removes the duplicated volume. **Switch Join Order** changes which element is cut.
{{joins}}
E> Set a rule for the project, for example: columns run through, beams are cut by columns, and slabs are cut by beams, or the reverse. It decides whether concrete is counted as slab or beam, so it should match your quantity surveyor's method.
Many beams, walls and floors join automatically. You can stop a wall or beam end from joining with a right-click on its end handle and **Disallow Join**.
## Cut geometry
**Cut Geometry** subtracts a void from a solid. Use it with void families for pockets and rebates.
## Materials show in sections
Two joined elements of the **same material** merge without a line between them. If you still see a line, check that the materials are the same.
## Groups and assemblies
- **Groups** (**GP**) repeat a layout. Edit one and all copies change. Good for typical bays, but do not nest them deeply.
- **Assemblies** treat several elements as one fabricated unit with its own views and lists. Good for precast and steel.
!> Do not try to join everything in a large model. Every join costs calculation time. Join where the drawing or the quantity needs it.
T> Schedule the concrete volume of one bay before and after switching the join order between slab and beam. The total should stay the same while the split changes.
`, quiz: [
 ['A riser passes through six slabs. What is the best opening tool?', ['Shaft', 'By Face, six times', 'Edit each slab sketch', 'Wall opening'], 'One shaft cuts all slabs within its height.'],
 ['What does Switch Join Order change?', ['Which element is cut at the overlap', 'The levels', 'The material', 'The analytical model'], 'It decides who owns the overlapping volume.'],
 ['Two joined concrete elements still show a line between them. What is the likely reason?', ['They have different materials', 'They are on different sheets', 'The scale is wrong', 'They are pinned'], 'Revit merges the cut only when materials match.'] ] },

{ id: 'D1', t: 'Concrete cover and rebar settings', goal: 'Set up the project so that bars land in the right place the first time.', body: `
Rebar is hosted. It belongs to a concrete element and is positioned relative to that element's **cover**, not to the view.
{{cover}}
## Before you place a single bar
1. Check that the host is structural and has a **concrete** material.
2. Define your **cover types** in [[Concrete > Reinforcement > Cover]], then **Edit Settings**, for example Interior 25 mm, Exterior 40 mm, Cast against ground 75 mm. Take the values from your design code and exposure class.
3. Assign cover to hosts with the same tool, for the whole element or for one face at a time.
4. Review [[Concrete > Settings > Reinforcement Settings]]. Several options must be decided **before any rebar exists**, such as whether hooks are included in the shape definition.
5. Load the rebar **shapes** and check the bar **types** for your national standard: diameters, bend diameters, hook lengths.
## How cover behaves
- A new, sketched or dragged bar snaps to the cover when its axis is within half a bar diameter of it.
- A **copied or moved** shape-driven bar does not snap. This keeps numbering stable.
- Changing the cover of a host does **not** push bars that are already placed inside it. Check them yourself.
!> Do not assume that a cover change updates the cage. After changing cover, open a section and check the bars against the dashed cover line.
## Type data drives everything
The rebar type holds the diameter, bend diameters, material and **Bar Mass per Unit Length**. Wrong type data gives a wrong bending schedule with no warning.
E> Revit positions and counts reinforcement. It does **not** check your design. Minimum steel, spacing limits, anchorage and laps remain your calculation and responsibility.
N> Rebar tools are on the **Concrete tab** in 2027. When you select a concrete host, they also appear on the contextual tab.
T> Create three cover types. Assign the exterior cover to only the outer face of an edge beam, then cut a section and check the dashed line on each side.
`, quiz: [
 ['You increase the cover on a beam that already has stirrups inside. What happens to them?', ['They do not move, so you must check them', 'They always shrink', 'They are deleted', 'They change diameter'], 'The 2027 Help states that changing cover does not offset rebar already placed inside the host.'],
 ['When should you review Reinforcement Settings?', ['Before placing any rebar', 'After numbering', 'When printing', 'Only for precast'], 'Some of its options cannot be changed once rebar exists.'],
 ['Rebar will not place in a beam. What do you check first?', ['The host is structural with a concrete material', 'The sheet size', 'The grid name', 'The view scale'], 'Rebar needs a valid concrete host.'] ] },

{ id: 'D2', t: 'Placing rebar', goal: 'Place main bars and stirrups with the right method and orientation.', body: `
Start with [[Concrete > Reinforcement > Rebar]]. The Rebar Shape Browser opens on the side.
## The two placement methods
| Method | How it works | Good for |
| **Expand to Host** | The shape stretches to fill the host up to cover | Stirrups, full-length bars |
| **By Two Points** | You click two points that define the bar's extent | Bars of a chosen length, such as top steel over supports |
## Placement plane and orientation
- **Plane**: current work plane, near cover or far cover.
- **Orientation**: parallel to work plane, parallel to cover, or perpendicular to cover.
{{rebarTab}}
A typical beam, starting in a **cross-section** view:
1. Section through the beam. Start Rebar and pick the closed stirrup shape.
2. Orientation: **parallel to work plane**. Hover over the beam and click. Press Space to rotate the hook position.
3. Set the layout rule to a maximum spacing (lesson D3).
4. Switch to a straight bar. Orientation: **perpendicular to cover**. Click near a corner of the stirrup, and the bar snaps to it.
5. Repeat for the top and bottom bars, then check in a long section.
N> 2027.1 lets you place shape-driven bars **directly in a 3D view**. Valid host faces highlight, and **Tab** cycles between overlapping hosts. It covers longitudinal bars, and stirrups in beams and columns.
N> You can now create **longitudinal bars driven by existing transverse rebar**. Click [[Concrete > Reinforcement > Morphed]], choose **By Rebar**, then select a stirrup set or a spiral. The main bars follow it when it changes. This suits tapered or curved members.
## Shape-driven or free form?
- **Shape-driven** bars match a named shape in the browser. Use them for most work.
- **Free form** bars follow surfaces. Use them for geometry that changes along its length (lesson D4).
## Useful edits
- **Pick New Host** moves a bar's ownership to another element.
- **Edit Constraints** shows what each bar segment is tied to, so you can choose another target.
- **Propagate Rebar** copies a complete cage to similar hosts and adapts it.
- The **View Visibility States** of a bar let you show it unobscured in chosen views.
E> Detail one good typical beam, then **propagate** it. Detailing each beam from the start is slow and gives inconsistent cages.
!> If your bars are invisible, set the view to Fine detail, and turn on "unobscured" for that view in the bar's View Visibility States.
T> Reinforce one beam: stirrups, 3 bottom bars, 2 top bars. Then propagate the cage to the next bay.
`, quiz: [
 ['You are in a beam cross-section and want main bars running along the beam. Which orientation?', ['Perpendicular to cover', 'Parallel to work plane', 'Parallel to cover', 'Any'], 'The bar runs out of the section plane, so it is perpendicular.'],
 ['Top bars over a support need a chosen length. Which method is best?', ['By Two Points', 'Expand to Host', 'Area reinforcement', 'Morphed'], 'Two points define the extent. Expand to Host would fill the full beam.'],
 ['What is the fastest way to reinforce ten similar beams?', ['Detail one, then Propagate Rebar', 'Place each cage separately', 'Mirror the drawing', 'Use detail lines'], 'Propagation adapts the cage to each host.'] ] },

{ id: 'D3', t: 'Rebar sets and custom spacing', goal: 'Control a set with layout rules, including the 2027 formula syntax.', body: `
A **rebar set** is one element that represents many identical bars. Modelling 40 stirrups as one set keeps the file light and the schedule clean.
## Layout rules
| Rule | You fix | Revit works out |
| **Single** | One bar | Nothing |
| **Fixed Number** | Quantity | Spacing |
| **Maximum Spacing** | The largest allowed spacing | Quantity, never exceeding it |
| **Number with Spacing** | Quantity and spacing | Set length |
| **Minimum Clear Spacing** | The smallest clear gap | Quantity |
| **Custom Spacing** | A formula with several zones | The whole layout |
E> For code-limited stirrups use **Maximum Spacing**. When the beam gets longer, Revit adds bars and still respects your limit. With Fixed Number, a longer beam quietly **increases** the spacing, which could break your design.
N> **Custom Spacing** is new in 2027. One set can now have close spacing at the supports and wider spacing in the middle. Before 2027 you needed three separate sets.
## The three formats
| Format | Example | Reads as |
| Spaces x spacing | 3x100; ?x200; 5x100 | 3 spaces at 100, fill at 200, 5 spaces at 100 |
| Length @ spacing | 1400@100; 900@300 | 1400 long at 100, then 900 long at 300 |
| Percent @ spacing | 33%@100; ?@200; 33%@100 | A third at each end at 100, middle at 200 |
The **?** marks the variable zone that absorbs changes in length. Any remainder goes at the end of that zone. Without a "?", percentages must add up to 100%.
## Try it here
{{spacing}}
## In Revit
1. Select the set. In Properties, set **Layout Rule** to Custom Spacing.
2. Enter the **Layout Formula**.
{{layoutPal}}
3. To reverse it, right-click and choose **Flip Rebar Set**.
4. Tag it with **Spacing Summary**, or use Detailed Spacing Summary.
!> "3x100" means 3 **spaces**, which is 4 bars, not 3.
T> Give a 6 m beam the formula 10x100; ?x200; 10x100. Stretch the beam to 7 m and confirm that only the middle zone changes.
`, quiz: [
 ['In the formula 10x100; ?x200; 10x100, what does the "?" do?', ['Fills the remaining length at 200', 'Asks you for a value', 'Marks an error', 'Leaves a gap without bars'], 'The variable zone absorbs any change in length.'],
 ['A beam becomes longer. Which rule can silently exceed your maximum spacing?', ['Fixed Number', 'Maximum Spacing', 'Number with Spacing', 'Custom Spacing with ?'], 'The quantity stays constant, so the spacing grows.'],
 ['How many bars does "3x100" produce on its own?', ['4', '3', '2', '100'], 'Three spaces need four bars.'] ] },

{ id: 'D4', t: 'Slabs, walls and free form rebar', goal: 'Pick the right tool for surfaces, curved members and civil shapes.', body: `
## Tools for surfaces
| Tool | What it does | Use |
| **Area reinforcement** | A two-way mat, top and bottom, in a sketched boundary | Slabs, walls, rafts |
| **Path reinforcement** | Bars perpendicular to a line, with optional alternating lengths | Top steel at edges and over supports |
| **Fabric** | Welded mesh sheets with laps | Slabs on grade, light slabs |
Look for these on the **Concrete** tab. Some 2027 Help pages still give the old Structure tab path.
Area and path systems are controlled as one object. **Remove System** turns them into separate sets when you need special editing, but you cannot go back afterwards.
## Free form tools
| Tool | Use |
| **Path** | Planar bars distributed along a path: one identical shape, or bars that take their shape from the host |
| **Morphed > By Rebar** | Longitudinal bars that follow existing stirrups or a spiral (lesson D2) |
| **Morphed > Surface** | Bars along curved faces. Revit interpolates between the first and the last bar, so the shape changes gradually |
{{freeForm}}
N> **3D Path Rebar Shape Distribution**: an identical shape is distributed along a 3D path made from one or more host edges. It is meant for double-curved hosts such as bridges and tunnels. Place the main bar in a section or plan, then select the host edges. The set follows changes to the host, accepts custom spacing formulas and can be split.
## Splices
**Splice Rebar** breaks a bar into lengths with laps while keeping the pieces related. You control the lap length, position and stagger.
N> 2027 adds splicing of **longitudinal free form bars** along lines you select, for bars or whole sets, with an optional stagger. If you remove a splice, the bars join up again.
N> 2027.2 adds the presentation option **Middle of Splice Chain**, which shows only the middle bars of a chain of spliced sets, so the drawing stays readable.
## Couplers
Couplers join bars mechanically. They are separate families, they can be scheduled, and they have their own numbering template.
E> Match the level of detail to the deliverable. For a tender, area reinforcement with a clear tag and a rate in kg/m³ is often enough. For shop drawings, model each set with splices. Deciding this first saves weeks.
!> Full reinforcement makes a model much heavier. Split large projects by zone or by linked file, and turn off rebar in views that do not need it.
T> Reinforce one slab bay with area reinforcement, and add path reinforcement over a support with alternating bars.
`, quiz: [
 ['Which tool gives top bars across a support line with alternating lengths?', ['Path reinforcement', 'Area reinforcement', 'Fabric', 'Morphed rebar'], 'Path reinforcement distributes bars perpendicular to a line and can alternate.'],
 ['What is 3D Path Rebar Shape Distribution made for?', ['Double-curved hosts such as tunnels', 'Flat slabs', 'Pad footings', 'Mesh sheets'], 'It distributes one shape along a 3D path of host edges.'],
 ['What should you know before clicking Remove System on area reinforcement?', ['The single control object is lost', 'The concrete is deleted', 'The bars lose their host', 'The steel weight doubles'], 'You get separate sets and lose the control of the whole system.'] ] },

{ id: 'D5', t: 'Rebar numbering, weight and schedules', goal: 'Produce a bending schedule you can trust.', body: `
## How numbering works
Bars that match in **type, size, shape and material** share a number **within the same partition**. A partition is a bucket, for example "Level 1 Beams". Numbering restarts in each one.
N> The old rebar numbering method is gone. Rebar now uses the central tool at [[Manage > Settings > Numbering]]. Templates for rebar, couplers and fabric sheets are created automatically, and this also happens when you upgrade an older project.
{{barList}}
## What you can do now
- Partition by the **Partition** parameter (the default) or by another one, such as **Host Category**.
- Set start values, digits, prefixes and suffixes.
- **Remove gaps** after bars are deleted.
- **Edit** a rebar number. The # button beside it in Properties opens the template.
E> Agree the partitions before detailing starts. The usual choice is one partition per drawing or per pour, so each bending list stands alone and a late change in one area does not renumber another.
!> Changing a bar slightly can create a new number. Once a bending schedule is issued, treat numbers as frozen and check them before every revision.
## Weight
N> **Reinforcement Mass** is now calculated for every bar and can be used in properties, tags and schedules.
**Reinforcement Mass = Total Bar Length x Bar Mass per Unit Length**
Bar Mass per Unit Length is a type parameter that you can edit. Check it against your standard. A quick check for steel in kg/m is d²/162, with d in mm: a 16 mm bar gives 256/162 = 1.58 kg/m.
## Build the bending schedule
1. [[View > Create > Schedules > Schedule/Quantities]], category **Structural Rebar**.
2. Fields: Partition, Rebar Number, Type, Shape, Shape Image, dimensions A to E, Quantity, Bar Length, Total Bar Length, Reinforcement Mass.
3. Sort by Partition, then Rebar Number. Untick **Itemize every instance**.
4. Turn on totals for Total Bar Length and Reinforcement Mass.
Revit also has **bending details**, which draw the bar shape with its dimensions beside the bar or in a schedule.
## Useful check
Divide the total reinforcement mass by the concrete volume. If a beam gives 20 or 900 kg/m³, something is missing or duplicated.
T> Build the schedule above for your beam. Calculate one bar weight by hand and compare it.
`, quiz: [
 ['Where is rebar numbering controlled in Revit 2027?', ['Manage > Settings > Numbering', 'Structure > Reinforcement', 'Annotate > Tag', 'Object Styles'], 'Rebar uses the new central, rule-based Numbering tool.'],
 ['Two identical bars have different numbers. What is the likely reason?', ['They are in different partitions', 'They are in different views', 'They have different tags', 'One is hidden'], 'Matching happens only inside a partition.'],
 ['What is the approximate mass of a 20 mm bar?', ['2.47 kg/m', '1.58 kg/m', '4.94 kg/m', '0.89 kg/m'], '20² / 162 = 400 / 162 = 2.47 kg/m.'] ] }
);
