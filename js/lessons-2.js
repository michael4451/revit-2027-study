/* Lesson content, part 2: modules E to H. See lessons-1.js for the markup. */
LESSONS.push(
{ id: 'E1', t: 'Steel framing and connections', goal: 'Move a steel frame from design intent to real connections.', body: `
## Three stages of steel
| Stage | What you model | Typical use |
| Design | Members with correct sizes and levels | Scheme and tender |
| Connection design | Generic or standard connections with chosen types | Coordination |
| Fabrication | Plates, bolts, welds, copes and cuts | Shop drawings |
Go only as far as your contract needs. Detail costs time and slows the model.
## Placing a connection
1. Load the types you need from the **Connection Settings** dialog (the small arrow in the corner of the Connection panel).
2. Click [[Steel > Connection > Connection]]. It is also on the Structure tab.
3. Choose the type, select the members, and press Enter.
4. Select the connection and edit its parameters: plate size, bolts, welds.
If no detailed type is loaded, Revit places a **generic** connection. This is only a symbol that says "a connection goes here". You can change it to a detailed type later.
{{steelConn}}
## Primary and secondary members
Every connection has one **primary** member, and the others connect into it. Select the connection to see the order: a **filled circle** marks the primary member and numbers mark the rest. If a plate or cope appears on the wrong member, drag the filled circle onto the right one.
## Making them visible
Steel connection details need **Fine** detail level. In Medium you see only a symbol.
E> Revit's connection tools model geometry. Treat their design checks as limited help, not proof. The capacity check belongs to your connection design software and your national standard.
N> Members with **void cuts** in their families now work consistently with steel connections and modifiers. Steel framing and columns expose the same parameters at design and fabrication levels.
!> Changing a member size after connecting it can break the connection or leave it out of range. Finish sizing first, then connect, and review warnings from the Connection drop-down on the Steel tab.
T> Connect a beam to a column flange with an end plate. Swap the beam for a deeper section and see what the connection does.
`, quiz: [
 ['You placed a connection and see only a symbol. Why?', ['It is a generic connection', 'The beam is concrete', 'The view is 3D', 'The bolts are hidden by phase'], 'A generic connection is a placeholder until you assign a detailed type.'],
 ['Which detail level do you need to see plates and bolts?', ['Fine', 'Coarse', 'Medium', 'Any'], 'Steel connection details display in Fine.'],
 ['The cope appeared on the wrong beam. What is the likely cause?', ['The wrong member is set as primary', 'The wrong units', 'A missing level', 'The wrong phase'], 'Select the connection and drag the filled circle onto the member that should be primary.'] ] },

{ id: 'E2', t: 'Fabrication detail and custom connections', goal: 'Use modifiers, cuts and custom connections when standard ones do not fit.', body: `
The Steel tab holds the parts used for fabrication-level modelling.
## Fabrication elements
**Plate, bolts, anchors, holes, shear studs and welds.** They are placed on members, usually with a work plane set on the relevant face.
## Modifiers and cuts
| Tool | Result |
| Cope | Removes flange or web for clearance |
| Shorten | Cuts a member end back, square or at an angle |
| Corner cut | Trims plate corners |
| Contour cut | Any sketched cut-out |
| Cut by / cut through | One element cuts another |
## Custom connections
When you have a repeating non-standard joint, model it once and reuse it:
1. Place a standard or generic connection between the members.
2. Add your plates, bolts and cuts.
3. Select the connection and use **Customize**, on the contextual [[Modify | Structural Connections > Connection]] panel, to define it as a type.
4. Place that type at similar joints.
A custom connection can be defined for a **limited number of members**. Autodesk's Help gives a maximum of three connected elements.
{{customConn}}
N> 2027.3: **stiffeners** can be included in custom connections.
N> 2027.1: **member extension handles** keep working on members that already have steel connections, including negative extensions. Openings in columns stay in place when a connection is applied, and design-phase dimensions are kept when members go to fabrication level.
N> Rule-based numbering can match steel connections **by parameters** instead of exact geometry, which helps to group similar joints.
## Should you detail steel in Revit?
| Revit suits | A dedicated tool suits |
| Coordination of complex joints | High-volume shop drawings |
| Moderate detail in design documents | CNC output and fabricator workflows |
| Mixed concrete and steel projects | Fabricator's own standards |
E> Many teams model typical and critical connections in Revit for coordination, and leave the full shop model to the fabricator in Advance Steel or Tekla. Write that boundary into the BIM execution plan.
!> Independent reviewers describe the 2027 steel changes as groundwork for later releases rather than a finished detailing package. Test your own workflow before you promise shop drawings from Revit.
T> Build a custom beam-to-beam connection with a fin plate and one stiffener. Save it as a type and reuse it at another joint of the same kind.
`, quiz: [
 ['Which 2027 update brought stiffeners into custom connections?', ['2027.3', '2027 (first release)', '2027.1', '2027.2'], 'Autodesk lists "Stiffeners in Custom Connections" under 2027.3.'],
 ['What should you do with a repeating non-standard joint?', ['Define it once as a custom connection', 'Model it from new every time', 'Draw it in 2D only', 'Use a wall family'], 'A custom type can be reused at similar joints.'],
 ['Which tool gives clearance by removing part of a flange?', ['Cope', 'Contour weld', 'Shear stud', 'Anchor'], 'Coping removes flange or web material at the end of a member.'] ] },

{ id: 'F1', t: 'Physical and analytical models', goal: 'Understand the two models and why they are allowed to differ.', body: `
Your building exists twice in Revit.
{{physAna}}
| Physical model | Analytical model |
| What is built | How it carries load |
| Beams, columns, slabs, walls | Analytical **members** and **panels** joined at **nodes** |
| Drawings, quantities, coordination | Analysis, loads, supports |
| Real offsets and eccentricities | Idealised centre lines that must meet |
## Since Revit 2023 they are independent
In older versions each physical element carried an automatic analytical line. Now analytical elements are **elements in their own right**. You can:
- build the analytical model first, for scheme design, and create physical elements later
- build the physical model first and generate the analytical one
- have either one without the other
- **associate** the two, so that properties such as section and material can pass between them
!> Older tutorials that mention "Enable Analytical Model" or "Analytical Adjust" on a beam describe Revit 2022 and earlier. That workflow no longer exists.
## Why let them differ?
A beam 150 mm below a slab needs to be exact on the drawing. In analysis, you may want the beam and slab to share one plane, or to use a rigid link. Neither model is wrong. They answer different questions.
E> You already do this by hand: a real frame becomes a stick model through engineering judgement. Revit gives that judgement its own place, instead of pretending that geometry equals behaviour.
## What sits in the analytical model
- **Member**: structural role (beam, column, member), section, material, end releases, cross-section rotation
- **Panel**: role (floor, wall and, new in 2027, cladding), thickness, material
- **Node**: where elements meet
- **Link**: a rigid or defined connection between two nodes
- **Loads** and **boundary conditions**
T> Open the default analytical view of a sample model (Structural Analytical Model). Select a beam's analytical member and compare its properties with the physical beam.
`, quiz: [
 ['Since which version are analytical elements independent of physical ones?', ['2023', '2020', '2027', '2015'], 'Revit 2023 introduced standalone analytical members and panels.'],
 ['Why may the analytical model differ from the physical one?', ['It idealises load-carrying behaviour', 'It is always out of date', 'Because of rounding', 'It must never differ'], 'Analysis needs connected centre lines, while drawings need real positions.'],
 ['What do analytical members meet at?', ['Nodes', 'Levels only', 'Tags', 'Worksets'], 'Shared nodes transfer forces between elements.'] ] },

{ id: 'F2', t: 'Creating the analytical model', goal: 'Generate, align and refine an analytical model that will actually solve.', body: `
## Route 1: automation from the physical model
1. Clean the physical model first: beams reach their supports and columns meet levels.
2. [[Analyze > Structural Analytical Model > Analytical Automation]], then **Run Physical to Analytical for Buildings**.
3. Review the preselected elements, adjust the settings and click **Run**.
4. Read the log, then check the result (below).
{{align}}
It aligns elements to levels, grids and calculated references, so small physical offsets do not become gaps. Elements **without a location line are ignored**.
N> In 2027 the automation also **updates** an existing analytical model after physical changes, including openings. **Pinned** analytical elements are left alone, so pin anything you have adjusted by hand.
N> New controls: panel thickness from the **physical core layers**, and automatic alignment of floor panels to their supports, with control to keep features such as balconies.
## Route 2: draw it yourself
Use **Analytical Member** and **Analytical Panel** on the Analyze tab. This is good for early design, when no physical model exists. The reverse automation, **Analytical to Physical**, then creates columns, framing, walls and floors.
N> 2027.1: the **On Grids** option creates vertical members at grid intersections, beams along grids between them, and wall panels extruded along grids.
## Refining
- **Split panels** (2027): split along a line, level, grid, analytical member, or the edge of a panel, floor or wall. Loads and supports are re-hosted to the new panels.
- **Node hosting** (2027): turn it off when a member should not follow its neighbour, and on when they should move together.
- **Releases**: set the ends to fixed, pinned or user-defined on the member.
## Check before you analyse
1. Isolate analytical elements in 3D. Look for gaps and short stub members.
2. Hide analytical openings, which are not aligned to levels, then check level alignment in elevation.
3. Schedule **analytical nodes** and filter for a level offset that is not zero.
4. Use a view filter to colour **unconnected** nodes.
5. Read the automation log for elements that received no analytical representation.
E> A gap of 5 mm gives a mechanism or a cantilever where you expected a frame. Always run self-weight first and compare total reactions with a hand calculation.
!> Do not start loading until connectivity is clean. Every fix after that may disturb loads.
T> Run the automation on your practice frame. Move one beam 50 mm off grid, run it again, and see how the alignment treats it.
`, quiz: [
 ['You adjusted an analytical beam by hand. How do you protect it from the next update?', ['Pin it', 'Hide it', 'Tag it', 'Delete the physical beam'], 'The 2027 update preserves pinned analytical elements.'],
 ['Which physical elements does the automation ignore?', ['Those without a location line', 'All concrete elements', 'Beams above 6 m', 'Those on grids'], 'The Help page states that elements without a location line are ignored.'],
 ['What is a good first check after creating the model?', ['Compare self-weight reactions with a hand calculation', 'Print the sheets', 'Number the rebar', 'Export to IFC'], 'It reveals missing elements and broken load paths quickly.'] ] },

{ id: 'F3', t: 'Loads, combinations and supports', goal: 'Put loads and boundary conditions into the analytical model in a traceable way.', body: `
## The load structure
{{loads}}
- **Nature**: dead, live, wind, snow, seismic and so on
- **Case**: one named situation with a nature, for example LL1
- **Combination**: factored sums of cases, such as 1.35 DL + 1.5 LL
Define these in [[Analyze > Structural Analytical Model > Load Cases and Combinations]]. A new project includes default cases such as DL1, LL1, WIND1 and SNOW1.
{{loadDlg}}
Choose the region and design code at the top. **Automate** can then propose combinations for that code. Check every factor before you use them. If you type a formula yourself, write the case, the multiplication sign and the factor: DL1 * 1.35 + LL1 * 1.5. Natures are on the **Manage Attributes** tab.
!> Older tutorials define load cases in Structural Settings. In the 2027 Help, that dialog only controls how they are **displayed**. The symbols for supports are still set there.
## Placing loads
Use [[Analyze > Structural Analytical Model > Loads]]. **Boundary Conditions** is on the same panel.
| Load | Hosted on |
| Point | A node, or a point on a member or panel |
| Line | An analytical member, or a panel edge |
| Area | An analytical panel |
Every load has a host and follows it. **On Host** and **On End Point** fix the load to the whole panel, the whole member or its end. **Pick Position**, **Define Path** and **Define Boundary** let you put it anywhere. If you delete the host, its loads are deleted too.
Check the **Orient to** property: project, work plane or host local axes. A wind load in the wrong axis system still looks right on screen.
!> Check the sign. In project coordinates, gravity acts in **negative Z**, so Fz = -5 kN/m² is a downward area load.
## Boundary conditions
Point, line and area supports with the state **Fixed, Pinned, Roller or User**. "User" lets you set each translation and rotation as fixed, free or a spring.
N> 2027 lets you place boundary conditions **anywhere on the host element**, and they stay associated with it when it moves. They can now be **tagged, filtered and scheduled**, and they accept your own parameters.
N> **Temporary dimensions and snaps** now show the exact position of a load or support while you place it.
N> **Two-way selection**: from an element you can find its loads and supports, and from a load you can find its element.
E> Self-weight is normally generated by the analysis program from section and density. Do not also add it as an area load. Put only **superimposed** dead load in Revit, and name the case clearly, for example SDL.
## A review schedule
Create a schedule of area loads with load case, Fz, area and comments. It works as a one-page load audit that a checker can sign.
T> Apply SDL 1.5 kN/m² and LL 3.0 kN/m² to Level 1, pinned supports at all column bases, and create one ULS and one SLS combination to your code.
`, quiz: [
 ['Gravity area load in project coordinates is entered as...', ['Negative Fz', 'Positive Fz', 'Positive Fx', 'Negative Fy'], 'Global Z points up, so gravity is negative.'],
 ['Every load in Revit 2027 has a host. Why does this help?', ['They follow the analytical element', 'They are larger', 'They need no load case', 'They hide automatically'], 'When geometry changes, hosted loads move with it.'],
 ['What is new for boundary conditions in 2027?', ['They can be placed anywhere on the host, tagged and scheduled', 'They were removed', 'They create footings', 'They work only in Robot'], 'Custom placement and documentation are both on the 2027 list.'] ] },

{ id: 'F4', t: 'Cladding panels and lateral load', goal: 'Carry wind and roof loads to the frame without adding false stiffness.', body: `
Wind acts on the **façade**, but the frame resists it. If you model the façade as a normal analytical panel, it adds stiffness that does not exist and changes your drift. If you leave it out, you must work out line loads by hand.
{{cladding}}
## The 2027 answer
N> An analytical panel can be given the role of **cladding**. It **hosts and transfers** lateral loads, such as wind, and roof loads, such as snow, to the supporting structure. It represents a non-structural element in the load path, without over-constraining the main model.
## Workflow
1. Finish and check the primary analytical frame.
2. Create analytical panels on the façade or roof planes, with edges on the supporting members.
3. In Properties, set the panel's **Structural Role** to cladding.
4. Split the panels where the pressure zones change, for example at corners and by height.
5. Apply **area loads** in the correct wind case for each zone.
6. Send the model to analysis and check that total base shear equals pressure x area.
E> Step 6 is the important one. For example, 1.0 kN/m² on a face 30 m wide and 12 m high must give 360 kN of base shear in that direction. If it does not, a panel has an unsupported edge, or the axis is wrong.
For complicated façades, reviewers suggest Dynamo to generate the panels.
!> Revit does not work out wind pressures from a code for you in this step. The zones and values come from your own calculation.
!> Check that your analysis program reads the cladding role the way you expect. Test with one bay before you do the entire building.
T> Add a cladding panel to one face of your practice frame, apply 1.0 kN/m², and check the reaction total by hand.
`, quiz: [
 ['What problem does the cladding role solve?', ['Load transfer without adding false stiffness', 'Rendering of façades', 'Thermal analysis', 'Curtain wall schedules'], 'Cladding passes load to the frame but does not over-constrain it.'],
 ['Wind of 0.8 kN/m² acts on a 20 x 10 m face. What base shear do you expect?', ['160 kN', '80 kN', '16 kN', '200 kN'], '0.8 x 20 x 10 = 160 kN.'],
 ['Pressure changes near the building corner. What do you do with the panel?', ['Split it at the zone boundary', 'Make it thicker', 'Pin it', 'Delete it'], 'Each zone then gets its own area load.'] ] },

{ id: 'F5', t: 'Robot link, results and round trips', goal: 'Exchange with Robot Structural Analysis without losing control of either model.', body: `
## The exchange
{{robot}}
1. Finish the checks in lesson F2 and the loads in F3.
2. Analyze tab, **Structural Analysis** panel, Robot Structural Analysis, then **Robot Structural Analysis Link**.
3. Choose the direction and type: **send** a model, or **update** one. Direct integration needs both programs on the same computer. An intermediate **.smxx** file can be used when they are not.
4. Check the options: self-weight, end releases and supports.
5. In Robot, verify first: materials, sections, releases, supports, panels, combinations.
6. Mesh, run, design.
7. Return to Revit with **update model**, or **update model and results**.
## Who owns what?
| Information | Usual owner |
| Geometry and levels | Revit |
| Section sizes after design | Robot, sent back to Revit |
| Loads | One of them only. Decide and write it down |
| Mesh, analysis settings, design parameters | Robot |
| Drawings and rebar detailing | Revit |
!> The most common failure is editing the same thing in both programs. Agree one owner per item and one direction per step.
## Section mapping
If a Revit family has no match in Robot's database, the section may arrive as something else. Check the mapping once with a small test model that contains each section in the project.
## Seeing results in Revit
**Results Explorer** displays the stored results, for example moments and reactions on the analytical model. You also remove old result sets there. If the analytical model or the load cases have changed since the run, it marks the results **Out of date**.
N> 2027.1 has a redesigned **Results Explorer**, listed as "Exploration of Structural Analysis Results". Robot 2027 also received **design code updates**. Check that the edition of your code is included.
E> Results in Revit are a stored copy. If the model changes afterwards, they are out of date. Write the analysis date and model revision on any drawing that shows forces.
## Sanity checks after every import
1. Total vertical reaction = your hand estimate of the total load, within a few percent.
2. Total base shear in X and Y = applied lateral load.
3. Deflected shape makes sense, with no free pieces.
4. First mode period is in a sensible range.
5. Moment diagrams match the supports you intended.
T> Send the practice frame to Robot, run self-weight only, compare the reactions with a hand calculation, change one beam size and send it back.
`, quiz: [
 ['What is the most common cause of round-trip problems?', ['Editing the same data in both programs', 'Too many levels', 'Using metric units', 'Pinned grids'], 'Give each kind of data a single owner.'],
 ['You see stored results in Revit, but a beam has since moved. The results are...', ['Out of date', 'Updated automatically', 'Deleted', 'Still valid'], 'Revit keeps a stored copy of the last analysis. Results Explorer marks it Out of date when the analytical model changes.'],
 ['A section arrives in Robot as a different profile. What should you check?', ['Section mapping', 'View range', 'Phase', 'Sheet size'], 'Families need a match in the Robot section database.'] ] },

{ id: 'G1', t: 'Sections, details and sheets', goal: 'Build a drawing set in which every reference is live.', body: `
## Views are the source of drawings
- **Section**: [[View > Create > Section]]. Moving the line updates the view.
- **Callout**: an enlarged part of a view with its own scale.
- **Framing elevation**: snaps to a grid and limits its depth. Good for braced bays.
- **Drafting view**: 2D only, not linked to the model. For standard details.
- **Duplicate**: copies model settings. **Duplicate with Detailing** also copies tags and text. **Dependent** stays tied to the parent, which is good for matchline parts of a large plan.
## Sheets
1. [[View > Sheet Composition > Sheet]], then choose your title block.
2. Drag views from the Project Browser onto it.
3. Section heads and callouts get their detail and sheet numbers automatically.
A view can sit on **one sheet only**. Legends and schedules can sit on many.
{{sheetRef}}
N> 2027.2 adds **Tag by Example** and better snapping for **view titles**, so sheets are quicker to tidy.
## Good structural detailing
1. Let the model do most of the work: cut a real section.
2. Add **detail components** (bolts, plates, break lines) over it, not loose lines.
3. Tag materials and elements instead of typing.
4. Use **repeating details** for things such as blockwork or studs.
E> Use the one-third test. If you are about to draw many 2D lines over a section, ask whether the model is missing something. If the detail repeats on many projects, make it a drafting view in your office library.
## Revisions and output
- Enter revisions in [[View > Sheet Composition > Sheet Issues/Revisions]], then draw clouds. The title block fills itself in.
- Print or export PDF from the File menu. A saved **view/sheet set** gives the same issue each time.
!> A drafting view never updates with the model. If a slab changes from 200 to 250 mm, no drafting detail will notice.
T> Produce one A1 sheet with a framing plan, one section and one callout. Move the section line and check the sheet.
`, quiz: [
 ['Which view type is not connected to the model?', ['Drafting view', 'Section', 'Callout', 'Framing elevation'], 'Drafting views are 2D only.'],
 ['You need the same plan in two halves with matchlines. What do you use?', ['Duplicate as Dependent', 'Duplicate', 'Two drafting views', 'Two projects'], 'Dependent views keep settings and annotation in step with the parent.'],
 ['Which of these can be placed on several sheets?', ['A schedule', 'A structural plan', 'A section', 'A 3D view'], 'Schedules and legends can be on many sheets. Other views can be on only one.'] ] },

{ id: 'G2', t: 'Tags, dimensions and schedules', goal: 'Report the model instead of typing it.', body: `
## Tags read, text does not
A tag displays a parameter. If the beam changes, the tag changes. Use text notes only for general notes.
- **TG**: tag by category. Hover, then click.
- **Tag All**: everything not yet tagged in the view.
- **Beam Annotations** (on the Annotate tab): place tags and spot elevations on many beams at once, with a rule for each position.
- A tag showing **?** means the parameter is empty. Fill in the value rather than hiding the tag.
## Dimensions
**DI** places aligned dimensions. The values are real, and you cannot type a false number over them. You can add text above, below, before or after, or replace the value with words such as "varies". Use **EQ** to space elements equally. **EL** places a spot elevation, such as top of steel.
## Schedules
A schedule is an **editable view of the database**, not a report. Changing a cell changes the building.
| Tab | Purpose |
| Fields | Columns, including calculated values |
| Filter | Which rows appear |
| Sorting/Grouping | Order, totals, itemise or group |
| Formatting | Headings, alignment, totals, conditional colour |
| Appearance | Lines, fonts, title |
{{schedDlg}}
## Useful structural schedules
| Schedule | Key fields |
| Framing tonnage | Type, Count, Length, Volume or weight |
| Concrete volumes | Material takeoff by category and level |
| Column loads | Mark, Level, your shared force parameters |
| Footing | Mark, Width, Length, Thickness, Count |
| Analytical nodes | Connectivity checks |
**Graphical Column Schedule** ([[View > Create > Schedules]]) draws all columns by grid position and level. Contractors expect it, and it is generated from the model.
E> Make **checking schedules** that never go on a sheet: beams without a Mark, walls with no structural usage, columns with an unusual offset. Ten minutes of schedule checks find what hours of looking at 3D will miss.
!> Because schedules edit the model, be careful with grouped rows. One change in a grouped row applies to all elements in that group.
T> Create a framing schedule grouped by type, with total length. Then add a column for weight by using a calculated value.
`, quiz: [
 ['A beam tag shows "?". What is the right fix?', ['Fill in the missing parameter', 'Type over the tag', 'Delete the tag', 'Change the scale'], 'The tag is reporting an empty value.'],
 ['You edit a grouped schedule row that represents 12 beams. What changes?', ['All 12 beams', 'Only the first beam', 'Only the schedule text', 'Nothing'], 'A grouped row edits every element in it.'],
 ['Can you type a false value over a dimension?', ['No. You can use words, but not another number', 'Yes, always', 'Only on sheets', 'Only in 3D'], 'Revit protects the numeric value, which keeps drawings honest.'] ] },

{ id: 'G3', t: 'Filters, phases and numbering', goal: 'Control large sets of elements by rule.', body: `
## View filters
A filter selects elements **by rule**, and a view then changes how they look or hides them.
1. In **VG**, open the **Filters** tab, then Edit/New.
2. Choose categories, and add rules such as "Structural Usage equals Shear" or "Type Name contains 300".
3. Add the filter to the view and set the colour, pattern or visibility.
Uses for a structural engineer:
- shear walls in one colour and bearing walls in another
- members with a utilisation above 0.9 in red, if you store it as a parameter
- beams without a Mark highlighted before issue
- unconnected analytical nodes
E> A filter is a visual check. One "QA" view with five filters shows the state of the whole model in seconds.
## Phases
Phases describe **time**: Existing, New Construction and any you add. Each element has **Phase Created** and **Phase Demolished**. Each view has a **Phase** and a **Phase Filter**.
For a refurbishment, model the existing structure in the Existing phase. Then demolish with the Demolish tool while in the New Construction view. Never delete existing elements.
{{phases}}
## Design options
Use them to compare alternatives, such as two bracing layouts, inside one model. Accept one and delete the rest once a decision is made, because options add weight and confusion.
## Rule-based numbering
N> [[Manage > Settings > Numbering]] is a central tool for numbering **model elements**, not only rebar.
| Part | Meaning |
| **Scope** | Which elements, by filter |
| **Partition** | Where numbering restarts, for example by Level |
| **Formatting** | Digits, prefix, suffix, start value |
| **Matching** | Same number for identical elements, by geometry or by parameter |
| **Priority** | Which template wins when two write to the same parameter |
{{numberDlg}}
You can also remove gaps after deletions. If you disable or delete a template, the numbers stay as plain editable text.
!> Numbers are given in the order in which elements were **created or modified**, not by their position, for example left to right along a grid. If the order on the drawing matters, test this first. You may still need Dynamo or an add-in.
T> Create a numbering template for structural foundations, with the partition by level and the prefix F. Then make a filter that shows any foundation without a Mark in red.
`, quiz: [
 ['In a refurbishment, an existing beam is to be removed. What do you do?', ['Demolish it in the New Construction phase', 'Delete it', 'Hide it', 'Move it to another workset'], 'Demolishing keeps it in the existing drawings and shows it as removed.'],
 ['Two numbering templates write to the same parameter. Which one wins?', ['The one with higher priority', 'The newest', 'The one with more elements', 'Neither'], 'Template priority resolves the conflict.'],
 ['How do you colour all shear walls in one view?', ['A view filter', 'Object Styles', 'Paint each one', 'A new phase'], 'A rule-based filter also catches walls added later.'] ] },

{ id: 'H1', t: 'Worksharing', goal: 'Work with a team in one model without losing work.', body: `
{{worksharing}}
## The idea
One **central** model holds the truth. Everyone works in a personal **local** copy and exchanges changes with **Synchronize with Central**. In the cloud version (Autodesk's cloud worksharing), the same idea applies, with the central model hosted online.
## Ownership
When you edit an element, you **borrow** it. Nobody else can change it until you synchronise and **relinquish** it. This is how Revit avoids conflicts, so there is no merge step.
| Message | Meaning |
| "Can't edit the element until..." | Someone else has it. Place a request or ask them |
| "Element is out of date" | Reload Latest (**RL**), then try again |
## Worksets
A workset is a named group of elements. Use them to control **what is loaded and visible**, not as CAD layers. A sensible structural set:
- Shared Levels and Grids
- Structure - Foundations
- Structure - Frame
- Structure - Reinforcement
- Link - Architecture, Link - MEP (one workset per link)
## Daily routine
1. Open with **Create New Local** ticked.
2. Check the active workset before you model.
3. Synchronise every 30 to 60 minutes and before breaks. Write a short comment.
4. Before you leave: synchronise, tick **relinquish** everything, close.
{{openDlg}}
!> Never open or edit the central file directly. Never copy it with Windows Explorer and carry on working in the copy, because the copy will still point to the original central model.
!> Never work in an old local file. Make a fresh one each day.
E> Agree zones: one person takes the frame, another the reinforcement of the core. Most "can't edit" messages are signs of unclear responsibilities and not software problems.
N> 2027.1 added **Forma Connected Client** improvements, which Autodesk describes as less friction in worksharing.
T> Enable worksharing on a copy of your practice model. Create the worksets above and put the architectural link on its own workset. Then open the file with that workset closed.
`, quiz: [
 ['How often should you create a new local file?', ['Each day', 'Once per project', 'Every month', 'Never'], 'A fresh local avoids conflicts from old data.'],
 ['What is a sensible purpose for worksets?', ['Control what is loaded and visible', 'Replace CAD layers for every element', 'Store materials', 'Number sheets'], 'One workset per link is especially useful.'],
 ['Revit says you cannot edit a beam because a colleague has it. What must happen?', ['They synchronise and relinquish it', 'You delete it', 'You save as a new central', 'You restart Revit'], 'Borrowed elements are released when they are relinquished.'] ] },

{ id: 'H2', t: 'Coordination, clashes and IFC', goal: 'Coordinate with architects and MEP, and exchange data with other software.', body: `
## Working with links
Each discipline normally has its own model, linked into the others. In **Manage Links** you can reload, unload and set the reference type:
- **Overlay**: not carried along when your model is linked elsewhere. A good default.
- **Attachment**: carried along. This can produce duplicates and circular links.
{{overlay}}
## Copy/Monitor
Use it for levels and grids, and sometimes for columns or walls. Review changes with [[Collaborate > Coordinate > Coordination Review]].
## Interference check
1. [[Collaborate > Coordinate > Interference Check > Run Interference Check]].
2. Left: your structural framing. Right: ducts and pipes from the MEP link.
3. Run it, click a result, then **Show** to find the clash.
For whole-project clash control with many models, teams use Navisworks or Autodesk's cloud coordination tools.
E> A clash list with 4,000 items is not coordination. Test small, meaningful pairs: ducts against beams, then pipes against shear walls. Agree a **zone** for services under the beams early, and most clashes will never occur.
## Openings in beams and walls
Decide who models the hole. A common method: MEP proposes **provisions for voids**, you check them for shear and bending, then you make the opening in the structural model.
## IFC
IFC is the open exchange format, used with Tekla, Archicad, Allplan and for handover.
1. Agree the **version and view definition** (for example IFC4 Reference View).
2. Export a small test and open it in an independent IFC viewer.
3. Check categories, levels, names and property sets.
N> 2027 includes an improved **IFC parameter mapping** tool, so it is easier to control which Revit parameter goes to which IFC property.
!> IFC is for **reference and handover**. Do not expect a full, editable Revit model on the way back.
T> Run an interference check between structural framing and structural columns in your own model, and find out which overlaps are real.
`, quiz: [
 ['Which link type prevents your links being carried into other models?', ['Overlay', 'Attachment', 'Import', 'Bind'], 'Overlay is ignored when your host model is linked elsewhere.'],
 ['What makes a clash test useful?', ['Small, meaningful pairs of categories', 'Checking everything against everything', 'Running it once at the end', 'Including furniture'], 'Focused tests give results that people can act on.'],
 ['What should you do before the first formal IFC issue?', ['Export a test and check it in an independent viewer', 'Delete all grids', 'Convert to DWG', 'Number the rebar'], 'Checking in another viewer shows what the receiver will see.'] ] },

{ id: 'H3', t: 'Building structural families', goal: 'Create a simple parametric family with the right structural settings.', body: `
You will need your own families for precast sections, special footings and built-up steel.
## Order of work
1. **Pick the right template**: Structural Framing - Beams and Braces, Structural Column, or Structural Foundation. The template decides the category and behaviour. A Generic Model does not become a beam later.
2. **Reference planes first.** They are the skeleton.
3. **Dimension** the planes and **label** the dimensions with parameters such as b and h.
4. **Flex**: change the values and check that the planes move correctly.
5. **Then add solids** and lock their faces to the planes.
6. Flex again, and add materials, types and visibility settings.
7. Load it into a test project before the real one.
{{family}}
E> It is like designing a frame: get the grid stable first, then hang the elements on it. A family that breaks when flexed is under-restrained or over-restrained.
## Settings that matter for structure
| Setting | Why |
| **Material for Model Behavior** | Steel, concrete, precast or wood. Decides end joins, rebar hosting and connections |
| **Can host rebar** | Needed for foundations and other concrete families |
| **Section Shape** | Lets analysis, schedules and steel tools recognise the profile and its dimensions |
| **Shared** | Lets nested parts be scheduled on their own |
## Visibility by detail level
Show a simple line or box in Coarse and the real shape in Fine. This keeps plans quick and readable.
## Type catalogues
For families with many sizes, a text file with the same name lets users load only the sizes they need. Never load a whole steel table into a project.
!> Do not model threads, tiny fillets or bolts in a beam family. Small detail multiplied by thousands of instances slows everything.
T> Make a stepped pad footing with parameters for width, length and two thicknesses. Allow it to host rebar, flex three sizes and test it in a project.
`, quiz: [
 ['What do you create first in a family?', ['Reference planes', 'Solids', 'Materials', 'Types'], 'Planes, dimensions and a flex test come before geometry.'],
 ['What does "flexing" a family mean?', ['Changing parameter values to test it', 'Bending the geometry', 'Loading it twice', 'Applying loads'], 'It proves that the constraints work.'],
 ['Your custom precast beam behaves like steel at joints. What should you check?', ['Material for Model Behavior', 'View scale', 'Type catalogue', 'Phase'], 'This setting decides how framing joins and hosts rebar.'] ] },

{ id: 'H4', t: 'Model health and performance', goal: 'Keep a large structural model quick and reliable.', body: `
## Weekly health check
1. **Warnings**: [[Manage > Inquiry > Warnings]]. Fix them in groups. Start with "identical instances in the same place", since these double your quantities.
2. **Purge Unused**: remove unused families and types. Do it on milestones, not every day.
3. **Audit**: tick Audit in the Open dialog for the central model. Autodesk advises doing this weekly. Everyone else must be out of the model.
4. **Views**: delete old working views.
5. **CAD imports**: link rather than import, only in the view needed, and never explode.
6. **Groups and in-place families**: count them. Many of them is a warning sign.
## Warnings that matter most to structure
| Warning | Risk |
| Identical instances in the same place | Double steel or concrete, and double stiffness |
| Beam or column is slightly off axis | Bad analytical alignment |
| Highlighted elements are joined but do not intersect | Wasted calculation |
| Rebar is placed completely outside of its host | Missing steel in the drawings |
{{worth}}
E> Treat warnings like cracks. One is often harmless. A growing number tells you that something is moving.
## Graphics
N> **Accelerated Graphics** is no longer a preview in 2027. It uses the graphics card for faster navigation. 2027.2 adds a **Vulkan** engine option for accelerated views.
N> **2027.1 Model Analytics** and **2027.2 Incremental Model Open** (Tech Preview) are both worth testing on a large model.
## System notes for 2027
- 64-bit **Windows 11** is required. Windows 10 is no longer supported.
- Revit now runs on **.NET 10**. Check every add-in with its vendor before you move a live project.
- Revit does not run on an iPad. For site use, look at published views in Autodesk's cloud viewer or at PDFs.
## Splitting a big model
Split by building or by zone, with a separate reinforcement model if needed. Decide this at the start.
!> Never upgrade a live project in the middle of a deadline. Test on a copy: open it, compare key schedules before and after, print one sheet, check rebar numbers.
T> Open the warnings list of a real project, export it, and sort it by type. Fix the largest group.
`, quiz: [
 ['Which warning can double your steel tonnage?', ['Identical instances in the same place', 'Room is not enclosed', 'Line is slightly off axis', 'A view has no template'], 'Two beams in one place are both scheduled and may both be analysed.'],
 ['What is the main risk to add-ins when moving to 2027?', ['Revit now uses .NET 10', 'The ribbon is a new colour', 'Metric units changed', 'Families were removed'], 'Add-ins may need an update from the vendor.'],
 ['How should CAD backgrounds be brought in?', ['Linked, and only in the view needed', 'Imported and exploded', 'Traced as model lines', 'Pasted as images'], 'Exploded imports fill the file with styles and lines.'] ] },

{ id: 'H5', t: 'Assistant, Dynamo and carbon', goal: 'Use automation and carbon data with engineering judgement.', body: `
## Autodesk Assistant
N> Sign in and click the Assistant icon in the title bar. It handles three kinds of request:
| Kind | Example |
| Product help | "How do I transfer project standards?" |
| Model query | "How many columns are on the ground floor?" |
| Task | "Create a column schedule" |
N> 2027.2 added Insights and Recommended Prompts, and Assistant can now be updated separately from Revit itself. 2027.3 brought it into **Dynamo**, to help you build graphs.
E> Treat it as a fast junior colleague. It is good for finding, counting and preparing. Check numbers against a schedule before you rely on them, and never let it make an engineering decision.
!> Before you allow a bulk edit: synchronise first, test on a copy, and check your company's policy on AI and client data.
## MCP server
N> The **Revit Public MCP Server** is a Tech Preview. It lets AI models use Revit tools to find elements, read or edit parameters in bulk, and capture views.
## Dynamo
Dynamo is visual programming: you connect nodes instead of writing code. Run finished graphs from **Dynamo Player** without opening the editor. Good first projects:
- number columns in order along the grids
- write coordinates of piles into parameters
- create sheets from a spreadsheet
- place analytical cladding panels on a façade
N> Dynamo now runs on .NET 10, and new Python nodes use **PythonNet 3**. Test old graphs that contain Python.
## Embodied carbon
Structure often accounts for a large share of a building's embodied carbon, so this is your subject.
N> Materials now have a **Carbon** tab with Carbon Database, Carbon Category and EC Coefficient. The updated material library is already mapped to **EC3** categories. A "Carbon Info" indicator lets you find materials with data.
**Embodied carbon = quantity x coefficient.** For example, 100 m³ of concrete at 300 kg CO2e/m³ gives 30 tonnes CO2e.
{{carbon}}
Because rebar now has a calculated mass, reinforcement can be included in the estimate as well.
!> Default coefficients are averages. For a real decision, use a product declaration (EPD) from the supplier.
T> Ask Assistant how many structural columns are on one level, then check with a schedule. Then compare the carbon of a 200 mm and a 250 mm slab for one bay.
`, quiz: [
 ['Assistant says there are 48 columns. What should you do before using the number?', ['Check it against a schedule', 'Print it', 'Ask again until it changes', 'Nothing, it is always right'], 'A schedule reads the database directly.'],
 ['80 m³ of concrete at 250 kg CO2e/m³ gives...', ['20 tonnes CO2e', '2 tonnes CO2e', '200 tonnes CO2e', '3.2 tonnes CO2e'], '80 x 250 = 20,000 kg = 20 tonnes.'],
 ['Why might an old Dynamo graph fail in 2027?', ['Python nodes and packages may need updating', 'Dynamo was removed', 'Graphs need rebar', 'Nodes now need levels'], 'Dynamo moved to .NET 10, with PythonNet 3 for new Python nodes.'] ] }
);
