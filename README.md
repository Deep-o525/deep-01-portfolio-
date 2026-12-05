# DEEP — The Digital Experience

My personal developer portfolio: a scroll-driven 3D story in a black void with electric-blue light.

I'm Deep Chauhan, an IT student at PCCOE, Pune. I write C and C++, practise data structures and algorithms, and I'm learning to build for the web. This site is one of my learning projects, built and tested entirely on an Android phone, with AI assistance from Claude (Anthropic) for much of the code.

## What's inside

- A custom **WebGL2** engine written from scratch (no Three.js): a camera that flies along a rail, with a 3D scene for each chapter.
- **React 18** for the interface layer (loaded from cdnjs).
- Seven chapters: Home, Foundation, Algorithms, Skills, Work, The Lab, Contact.
- An interactive **sorting visualizer** (instrumented sorting algorithms drawn as 3D bars).
- A **BFS lab**: draw walls on a grid and watch breadth-first search find the shortest path.
- Adaptive quality: the 3D drops detail on slow devices, and a short message is shown when WebGL2 is unavailable.

## Run / build

```bash
npm install      # installs esbuild (the only dev dependency)
npm run build    # writes index.html (single file)
npm test         # checks the sorting algorithms
```

Open `index.html` through any static server. It loads React from cdnjs and fonts from Google Fonts, so it needs an internet connection.

## Editing

All text, links, skill levels and projects live in `src/content.js`. See `EDITING.md`.

## Structure

```
src/app.jsx          page shell, header, contact, footer
src/content.js       all editable content
src/styles.css       theme and layout
src/engine/          WebGL2 engine, camera rail, scenes
src/algorithms/      sorting (with step recording) and BFS
src/ui/              chapter interfaces
build.mjs            production build
```
