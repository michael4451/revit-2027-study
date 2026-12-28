/* Official pages for each lesson, and what the 2027 Help did not settle.
   CHECKS[lesson] = [ [title, 'Section/GUID', 1 if video], ... ], [open points] */
window.CHECKED = 'December 2026';
window.helpUrl = p => 'https://help.autodesk.com/cloudhelp/2027/ENU/Revit-' + p.replace('/', '/files/GUID-') + '.htm';
window.CHECKS = {
 A1: [[
  ['About Revit', 'GetStarted/D8835F8E-1330-4DBC-8A55-AF5941056C58', 0],
  ['About Element Behavior in Revit', 'GetStarted/5BFA499A-5ACA-4069-852C-9B60C9DE6708', 0]
 ], []],
 A2: [[
  ['Properties Palette', 'GetStarted/A764EA7A-FE26-469B-857C-F3A70812FC34', 0],
  ['About Element Properties', 'GetStarted/1B5B5C2E-072F-4349-9C70-D88204F9145D', 0],
  ['About Families', 'Model/6DDC1D52-E847-4835-8F9A-466531E5FD29', 0],
  ['Change Element Types', 'GetStarted/6B966275-DDC7-4B01-A87F-8040FAF952FE', 0],
  ['Load a Family with a Type Catalog', 'Model/5DB0797C-B0CA-4C3F-B72A-84176738AEC5', 0]
 ], []],
 A3: [[
  ['Configure the User Interface', 'Customize/553A2A75-0962-441C-B31B-7EFBF35D5D2D', 1],
  ['User Interface', 'GetStarted/3197A4ED-323F-4D32-91C0-BA79E794B806', 0],
  ['Ribbon', 'GetStarted/1CA04013-04CE-4F55-9B0C-68FD7E7FF80B', 0],
  ['Properties Palette', 'GetStarted/A764EA7A-FE26-469B-857C-F3A70812FC34', 0],
  ['Status Bar', 'GetStarted/23CCC541-4E99-4BCF-B1BA-3271F66477D0', 0]
 ], ['the exact place of every setting that was on the Options Bar']],
 A4: [[
  ['Control Element Selection and Double-Click Actions', 'GetStarted/A410D4EA-0EFB-4D8E-92F3-18F2F3FC5F71', 1],
  ['Select Multiple Elements', 'GetStarted/2BCBE79A-BB10-4447-B4ED-BA85395E2649', 0],
  ['Selection - Essential Skill', 'GetStarted/AC1CAA25-037D-4EA1-B357-D59CE29FE754', 0],
  ['Align Elements', 'Model/9C867721-1970-4ECC-90F1-3C112B9EC2E6', 0]
 ], ['the default two-letter shortcuts. Type KS to see yours']],
 A5: [[
  ['Create a Project Parameter', 'Model/148EF7EA-A0F1-495D-880F-EFA9006A4AB6', 1],
  ['Use Shared Parameters', 'Model/CDFAD603-F337-4430-A9BC-1E9BD182723B', 1],
  ['Use Global Parameters', 'Model/72286CD2-FE52-4936-A71E-C64B1527B69A', 1],
  ['Shared Parameters', 'Model/E7D12B71-C50D-46D8-886B-8E0C2B285988', 0],
  ['Project Parameters', 'Model/24033B80-62D4-4E04-AC15-FA8A6194A64F', 0],
  ['Valid Formula Syntax and Abbreviations', 'Model/B37EA687-2BDF-4712-9951-2088B2A8E523', 0]
 ], []],
 B1: [[
  ['Change Project Units', 'Customize/9ADA8136-CF32-440F-9F5A-175158947C52', 1],
  ['About Structural Templates', 'GetStarted/AFD0CA97-A2AE-46ED-A287-63B34EB0038E', 0],
  ['Set Project Units', 'Customize/3128F39D-34A3-4D09-A5BC-86C8D7300895', 0],
  ['Project Base Point and Survey Point', 'Model/68611F67-ED48-4659-9C3B-59C5024CE5F2', 0],
  ['Positioning for Imports and Links', 'Model/C922A152-0A30-4E27-BED2-BCE9FF2E5E30', 0],
  ['About the Internal Origin', 'Model/363D008B-69DF-4FAA-AA01-6BE9C10267A8', 0]
 ], []],
 B2: [[
  ['Create and Modify Levels', 'Model/7C53972A-CE81-445D-AC80-C7E1D1DA0D66', 1],
  ['Create and Modify Grids', 'Model/A529C10A-F22F-4919-A7B3-B1847A498004', 1],
  ['About Levels', 'Model/10A920FD-1A4C-457B-8827-D36AD7EA2D23', 0],
  ['Copy Levels for Monitoring', 'Collaborate/3B5AAC45-B5DC-48C0-8312-B90F06653F37', 0],
  ['About Copy/Monitor', 'Collaborate/604A097E-3C10-4D1A-B115-9BBB11B88416', 0]
 ], ['that a copied level creates no plan view']],
 B3: [[
  ['Use the View Range', 'DocumentPresent/26445846-A258-42D6-9FD3-25200A78BE7E', 1],
  ['Use Detail Levels', 'Customize/053A163B-3C98-41DA-9303-D626BB2043E0', 1],
  ['About the View Range', 'DocumentPresent/58711292-AB78-4C8F-BAA1-0855DDB518BF', 0],
  ['View Range Properties', 'DocumentPresent/D5545CBE-822F-4A55-820E-6813AAA63888', 0],
  ['About the View Discipline', 'DocumentPresent/5D8831F6-6F15-4BF3-ACEB-06FBC14A5491', 0]
 ], ['every detail of what each category shows in Coarse']],
 C1: [[
  ['Place Columns', 'StructEng/22967061-29AB-4A26-9390-88C76D441B9B', 1],
  ['Place a Vertical Structural Column', 'StructEng/FD24B443-6B62-4936-A4BF-D3601BA6A9B8', 0],
  ['Structural Column Instance Properties', 'StructEng/5EBA5016-4E9C-4131-BD5B-36FC99A92846', 0],
  ['Place a Slanted Structural Column', 'StructEng/1061B216-30EF-4B90-B14E-D7D4CABC1E6F', 0],
  ['Lock Columns to a Grid', 'StructEng/8B484FA9-1657-4EA7-BCB5-955BC96B6CFF', 0]
 ], ['Attach Top/Base in every case']],
 C2: [[
  ['Create and Modify Beams', 'StructEng/3EDB4645-01BD-4F2F-A24B-4D769FE72229', 1],
  ['Sketch a Beam', 'StructEng/7CC5D45F-3012-4BCB-B0E0-15810E69553D', 0],
  ['Beam Instance Properties', 'StructEng/89D4AB0D-4D2E-4391-802E-F8AF478637FC', 0],
  ['About Placing Beams', 'StructEng/FEF30696-3189-4EC1-9384-F58C9BDC29F3', 0],
  ['Place Beams with the Grid Tool', 'StructEng/6EEC6840-13D2-4A45-9220-82B8D1785634', 0],
  ['Create a Framing Elevation View', 'DocumentPresent/51425064-8E56-4E95-86A9-A020740E7ECA', 0]
 ], []],
 C3: [[
  ['Setting the Wall Location Line', 'GetStarted/8608922A-15DF-457F-A26A-55DAC2B357E0', 1],
  ['Compound Structure', 'Model/08E47F82-BFA1-4CAB-B2EA-6C8DC9049AD8', 0],
  ['Edit Layers in a Compound Structure', 'Model/B6EEDFEF-641E-409A-8C42-AB5A66BDC554', 0],
  ['Structural Walls', 'StructEng/865DE02B-EF46-46F1-A97E-AEEFE0F5CF5C', 0],
  ['Structural Wall Instance Properties', 'StructEng/F1AD4E4F-3505-4B3F-8096-61BAC86B7ACC', 0],
  ['Create a Structural Floor', 'StructEng/DB7EB7A8-0D5A-404C-A9FA-89FBA38318B8', 0],
  ['Structural Floors', 'StructEng/F54B64F1-5BF3-4810-9EFE-8A3536FD6F72', 0]
 ], []],
 C4: [[
  ['Create an Isolated Foundation', 'StructEng/887EAFE1-12D3-4F63-B906-732723B0B367', 0],
  ['Create a Wall Foundation', 'StructEng/C88E34FE-1303-47BA-8E6F-DCBB9F65B700', 0],
  ['Wall Foundation Type Properties', 'StructEng/BA5CCD13-82D2-421B-A3FA-B7155A916E4C', 0]
 ], ['what happens to a wall foundation when you delete its wall']],
 C5: [[
  ['Use Join Geometry to Merge Walls, Floors, and Roofs', 'Model/DEE8BDAA-54EA-4399-93B1-75FDAB7DFB0E', 1],
  ['Cut a Shaft Opening', 'GetStarted/E6FB5A2B-A9AB-40C8-A568-167ED615EACE', 1],
  ['Join Geometry', 'Model/F3D6884F-F1E3-471B-81FB-ECE93D9C2671', 0],
  ['Switch Join Order', 'Model/98BA1E25-34BD-455A-B423-E06E7EFD1BB7', 0]
 ], []],
 D1: [[
  ['Adjust the Rebar Cover for a Host', 'StructEng/4770D847-9CD5-4D12-AB0D-697D866CF88A', 0],
  ['Rebar Shape Constraints and Cover', 'StructEng/C9757E0B-5ADB-4BEB-B6D4-28AC730FBE5E', 0],
  ['General Reinforcement Settings', 'StructEng/D893035B-FA99-41E6-B024-EFBB31C22F0E', 0],
  ['Allow Stirrup and Tie Rebar to Snap to the Exterior of Rebar Cover', 'StructEng/EEE1A9F5-CC29-4755-87C9-F10B4B4F42E1', 0]
 ], []],
 D2: [[
  ['Place Rebar - Expand to Host', 'StructEng/9C6898B9-1D47-4E08-B92C-86B3253286E5', 1],
  ['Place Rebar - By Two Points', 'StructEng/D3AFA43A-F508-4FA4-97EB-ED590F52F7A8', 1],
  ['Adaptive Rebar Propagation', 'StructEng/926C16F9-8D07-4B7A-AC65-6F07BE620C31', 1],
  ['Place Rebar - Expand to Host', 'StructEng/BE39CFB8-7506-44E9-A862-A893ECAF8ACF', 0],
  ['Morphed Rebar Driven Distribution', 'StructEng/E0821FE8-B1F1-4C4C-9350-C56D0DA6DD75', 0],
  ['Adjust the Visibility for Rebar and Rebar Couplers in a View', 'StructEng/5B522686-01A7-4A3F-BAE9-A4DB8806A976', 0]
 ], []],
 D3: [[
  ['Rebar Set Layouts', 'StructEng/52EF6C01-8B3E-45B5-A80B-F4EF7A404D7C', 0],
  ['Rebar Instance Properties', 'StructEng/A1D6AB67-B60F-4A15-913C-FD534C94D491', 0]
 ], []],
 D4: [[
  ['Area Reinforcement', 'StructEng/604FB500-7472-4BE9-96CB-FBDA7696960B', 0],
  ['About Path Reinforcement', 'StructEng/5D220BF9-857F-4F78-88D3-3CB84C0F00E3', 0],
  ['Path Free Form Rebar', 'StructEng/04C6FA19-F358-4828-B165-019EA5659C39', 0],
  ['Free Form Rebar Surface Distribution', 'StructEng/57FE55B6-AE8A-4F33-BD5C-96EA04AAECF6', 0],
  ['Place the Morphed Rebar Driven Distribution', 'StructEng/6B4FF79A-D2D5-4CAE-ABCC-2DFCC38F2F50', 0],
  ['Splice Rebar', 'StructEng/EB3E9433-6B7B-4252-99A3-34E5742025E7', 0]
 ], []],
 D5: [[
  ['Number Rebar', 'GetStarted/8CC7DE61-EE91-4366-A78A-24B86D1777EB', 1],
  ['Multi-Rebar Annotations', 'DocumentPresent/4FBE05B5-2F96-4731-9E4E-34043B49B04F', 1],
  ['Rebar Numbering for Schedules and Annotation', 'StructEng/6AC222F6-CDE0-4572-8A26-7E0250D2DD5D', 0],
  ['Rebar Instance Properties', 'StructEng/A1D6AB67-B60F-4A15-913C-FD534C94D491', 0],
  ['Rebar Bending Details', 'DocumentPresent/7D1B95F0-FDE2-4A4F-B0F7-42BBA11A8B6C', 0]
 ], []],
 E1: [[
  ['Load and Place a Structural Connection', 'GetStarted/C6E1D473-1B03-4E6F-9CAE-3354FCAE7790', 1],
  ['Place a Structural Connection', 'StructEng/B2CBA19E-3CA8-422F-AB7F-E04EDAEC556E', 0],
  ['Change the Order of Connected Elements', 'StructEng/87E073BC-3428-41DC-8A99-F7F89DB2A6B5', 0],
  ['Load a Structural Connection', 'StructEng/A2C4E1CB-E297-476E-B465-5FEF9AD252C6', 0],
  ['About Structural Connection Visibility', 'StructEng/021414F2-E8D6-4760-9EE5-6D7E248F4790', 0]
 ], []],
 E2: [[
  ['Detailed Steel Modeling', 'StructEng/F4AA1E38-F253-41BF-8FB2-AD98A1C994D1', 0],
  ['Steel Fabrication Elements', 'StructEng/0CB9D92E-F41A-46AB-A7D6-955F4B831425', 0],
  ['Steel Parametric Cut Tools', 'StructEng/528C46CA-5C95-4D60-987B-8B3E44A52790', 0],
  ['Define a Custom Connection', 'StructEng/FA037FEF-E577-4121-9614-D4BF8989DD3D', 0]
 ], ['stiffeners in custom connections: the 2027.3 news page and the main Help page disagree']],
 F1: [[
  ['Analytical Model Migration Guide - What\'s Changed?', 'StructEng/A23F0F2D-C5D4-426A-8130-5F491B0D7C6C', 0],
  ['The Structural Analytical Model', 'StructEng/2A0652F2-2AC1-4009-9AD4-ADF41E0048D2', 0],
  ['Structural Analytical Automation', 'StructEng/C08DBB49-1096-4272-80AD-8E990066085B', 0]
 ], []],
 F2: [[
  ['Physical to Analytical Automation', 'StructEng/BE343C51-5F71-488E-BFCA-5DB4D5CF1106', 0],
  ['Customize the Physical to Analytical Automation', 'StructEng/03ACEC83-913F-4F33-ACE0-2040E19C0F18', 0],
  ['Analytical to Physical Automation', 'StructEng/8BFAADF7-E2AF-4072-B29E-539E9FFECE23', 0],
  ['Align Analytical Model for Entire Buildings with Grids and Levels', 'StructEng/900D3635-E1FE-4037-B619-72F29CB8E630', 0],
  ['Place Analytical Members', 'StructEng/E64EEDF7-58CE-4CDE-86EA-1D40D1A9E4E5', 0],
  ['Analytical Panels', 'StructEng/D313AE03-B3A3-450F-B482-86B5F9F88843', 0]
 ], []],
 F3: [[
  ['Load Cases and Combinations', 'StructEng/8C420DC3-7E39-4D59-906E-2028BCE0417E', 0],
  ['Load Cases', 'StructEng/4E877656-6ADE-4141-B0E4-96D2C44CD9A8', 0],
  ['Load Combinations', 'StructEng/83CC4548-F220-4C5B-A50B-82D42CE03460', 0],
  ['Automate Load Combination Creation', 'StructEng/905B163D-DE84-424C-951E-5E975F25ACE2', 0],
  ['Loads', 'StructEng/41B2EE62-B206-45A7-BAFF-BF9B19EAC07A', 0],
  ['Boundary Conditions', 'StructEng/537703E1-9AA8-49E6-9835-7D779C3FD547', 0]
 ], []],
 F4: [[
  ['Analytical Panel Instance Properties', 'StructEng/2510F71C-8F99-4DBD-BFA9-1693F4A9EE08', 0],
  ['Analytical Panels', 'StructEng/D313AE03-B3A3-450F-B482-86B5F9F88843', 0],
  ['Loads', 'StructEng/41B2EE62-B206-45A7-BAFF-BF9B19EAC07A', 0]
 ], ['the name of the cladding setting in Properties']],
 F5: [[
  ['Integration with Robot Structural Analysis', 'StructEng/7089A0C1-8D8C-499C-B111-3BF91126485D', 0],
  ['Sending a model to Robot', 'StructEng/02F2D263-4E3C-4521-A299-09BBCF460615', 0],
  ['Analysis Results Exploration and Management', 'StructEng/1969D2FA-D4B1-4329-80E8-BAA2017BE558', 0],
  ['Manage Analysis Results', 'StructEng/F42FB7C3-C039-4AE7-B454-D94CB4EBE096', 0]
 ], []],
 G1: [[
  ['Create Sheet Views', 'DocumentPresent/01BB56D6-703F-4D3D-9C6A-4BE3B9E5405A', 1],
  ['Sheets', 'DocumentPresent/3F663CC2-A83E-409F-94F8-ACE7737AE59C', 0],
  ['Add Views to a Sheet', 'DocumentPresent/D3E7FDC3-57AB-4497-AB87-D195476254C2', 0],
  ['Callout Views', 'DocumentPresent/E9929D3A-ED0B-4478-80E4-C8937A8874EF', 0],
  ['Revisions', 'DocumentPresent/0F2A9A13-0A88-4D18-9DF7-C0296DE0FFE4', 0],
  ['Duplicate Views', 'DocumentPresent/E1274C64-CD88-45DC-AE31-61211742F2F2', 0]
 ], []],
 G2: [[
  ['Create and Modify Schedules', 'DocumentPresent/A219FB51-457E-45A6-A643-76921C23E0FC', 1],
  ['Create Graphical Column Schedules', 'DocumentPresent/4A4BC9DC-ED9A-4BD4-8110-188E68968C4C', 1],
  ['Create a Material Takeoff Schedule', 'DocumentPresent/46FFC071-FC40-4A2F-8985-8BB783374628', 1],
  ['Create a Schedule or Quantity', 'DocumentPresent/6D4DBBDA-3611-40CD-9A45-BE40EB07188A', 0],
  ['Select Fields for a Schedule', 'DocumentPresent/F7D48874-EDB0-454B-8E5B-19C551A78978', 0],
  ['Override a Dimension or an Equality Text Label', 'DocumentPresent/C5C18399-EF84-44EA-B39B-A65EF072409C', 0],
  ['Place Multiple Framing Tags and Spot Elevations', 'StructEng/D19789A7-9C71-4B40-BAFF-3347A3389991', 0]
 ], []],
 G3: [[
  ['Create a Rule-Based View Filter', 'DocumentPresent/97AEFBB4-7B8E-4BD2-BF02-43588689CF66', 1],
  ['Configure a Numbering Template Using Filters', 'DocumentPresent/C2CB8F22-F281-4E40-B40D-82A898B41FBB', 1],
  ['Partitioning for a Numbering Template', 'DocumentPresent/4F0CF507-B47A-4D40-878A-8183771A4158', 1],
  ['Element Matching for a Numbering Template', 'DocumentPresent/3C66818B-D4B8-4027-BF83-667FE953E316', 1],
  ['Numbering Options', 'DocumentPresent/08136068-D28B-4F26-B06D-7E1C42B084B3', 0],
  ['Demolish Elements', 'DocumentPresent/F9DFEDF3-FA2C-4A9D-80A4-DDDA1898A0E4', 0]
 ], []],
 H1: [[
  ['Workflow: Working on a Team Project', 'Collaborate/D2579433-CBF9-4853-8BE6-1D6013CD3BFC', 0],
  ['About Worksets', 'Collaborate/86810293-6510-4F5A-8009-27B4767CA136', 0],
  ['Create a Local Copy of a Central Model', 'Collaborate/A3B005C4-5988-4CE6-9772-92F4F3FC68BC', 0],
  ['Synchronize with the Central Model', 'Collaborate/7AF97381-C703-4ACE-8153-E328605CB018', 0],
  ['Borrow Elements', 'Collaborate/27E3B22D-79D3-44F5-A630-6E5F614585B4', 0],
  ['Relinquish Ownership without Synchronize with Central', 'Collaborate/CB878234-4510-457F-838F-408A68EC60B3', 0]
 ], []],
 H2: [[
  ['Link Models', 'Collaborate/55FF609E-FF65-4386-8640-BAB12A62B599', 1],
  ['Link One Model to Another', 'Collaborate/3D79F9CC-005B-4C4D-9F47-60CEAAE65638', 0],
  ['About Nesting Linked Models', 'Collaborate/F8929030-3D77-4F7B-A01F-3C88C600466E', 0],
  ['Use the Manage Links Dialog', 'Collaborate/5E8B0871-E4F0-49A0-9B8F-E36C495E04C3', 0],
  ['Interference Checking', 'Collaborate/890A9FE0-EFF4-4CFB-9E81-B0DE1A132BEC', 0],
  ['About Revit and IFC', 'Model/6708CFD6-0AD7-461F-ADE8-6527423EC895', 0]
 ], []],
 H3: [[
  ['Select a Family Template', 'Customize/DD989CA4-F9F5-4C48-AF20-3A033416C68A', 1],
  ['Use Reference Planes', 'Model/2357F1AB-2B2F-4C55-8B2B-A492EF5A6E6E', 1],
  ['Use Nested and Shared Families', 'Customize/32FD07FC-7CB2-45FD-8279-702D5013E4C0', 1],
  ['About Family Templates', 'Customize/E36987A9-A68F-4121-A391-907306BAA60A', 0],
  ['Isolated Foundation Family Properties', 'StructEng/06CF2113-215C-4C48-AFA7-606DD0F3D604', 0],
  ['Beam Family Properties', 'StructEng/97DE744A-CDC8-45D3-9963-BAA7C721F1CD', 0]
 ], []],
 H4: [[
  ['Purge Unused Objects', 'Customize/4EBBDE76-E019-486E-BFBF-EE326CAAE2C4', 0],
  ['Audit a Model', 'GetStarted/5A8746C7-0AC9-41EE-BA21-37A386F2EEA2', 0],
  ['About Importing Foreign Files', 'GetStarted/7CEDA377-9C1B-4486-B127-492922233759', 0]
 ], ['the Windows 11 requirement. It comes from a reseller review', 'the exact wording of every warning']],
 H5: [[
  ['Dynamo for Revit', 'GetStarted/261D5CD1-4129-42C9-AE4A-2269FCA47597', 1],
  ['Update Element Names Using Autodesk Assistant', 'DocumentPresent/8D0069AB-D868-40D8-B220-A4768F9CBB83', 1],
  ['Autodesk Assistant', 'WhatsNew/68D8FE6D-C5B0-4503-AE27-02C715BAC25B', 0]
 ], ['the carbon coefficients of any material']]
};
