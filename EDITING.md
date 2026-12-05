# Editing DEEP — The Digital Experience (cinematic)

- Text, links, contact details, skill levels, projects: `src/content.js` (one file, plain strings).
  Project live-site / GitHub URLs are empty placeholders (`live`, `repo`): fill them in and the buttons appear.
- Colours, fonts, spacing: top of `src/styles.css` (`:root` tokens).
- Chapter order and camera path: `src/engine/rail.js` (`STOPS`, `BASE_POINTS`).
- Chapter visuals: `src/engine/scenes/` (hero, foundation, algo, orbits, work, lattice, signal, journey).
- Chapter UI: `src/ui/` (algorithms, work, interface, lab, minibfs); shell in `src/app.jsx`.
- Build: `node build.mjs` writes `out/index.html` (published) and `out/test.html` (offline test copy).
- Tests: `node test-algos.mjs`, `node test-bfs.mjs`; browser tests `audit.py`, `t5/t8/t9/t11/t12.py`.
