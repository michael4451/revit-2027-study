# Revit 2027 Study

An offline study app for structural engineers learning Revit 2027. Plain HTML, CSS and JavaScript, with no build step.

- 33 lessons in 8 modules, each with a short quiz and a task to try in Revit
- A lesson tree that shows which lessons come first
- 2027 changes, up to 2027.4, with links to the Autodesk Help pages
- Interactive view range and custom rebar spacing tools
- Four kinds of exercise: find the command, fix the model, hand checks, put the steps in order
- Flashcards, a practice project, shortcuts, notes, search and progress backup

## Install on iPad

1. Open the site in Safari while online.
2. Tap Share, then **Add to Home Screen**.
3. Open it once from the new icon while online. It then works offline.

## Change something

- Lessons are in `js/lessons-1.js` and `js/lessons-2.js`. The markup is explained at the top of the first file. The prerequisites and the tree layout are in `js/tree.js`. Exercises are in `js/practice-data.js`.
- Increase `VERSION` in `sw.js` after every change, or installed copies will not update. Users can also tap **Settings > Check for updates**.
- Check: `node tools/check.js`. Preview: `node tools/serve.js`, then open http://localhost:8127

Independent study aid, not made or endorsed by Autodesk. Autodesk and Revit are trademarks of Autodesk, Inc.
