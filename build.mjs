// Builds the production page: node build.mjs  ->  index.html (single file; React comes from cdnjs, fonts from Google Fonts)
import fs from 'fs';
import esbuild from 'esbuild';
const css = fs.readFileSync('src/styles.css', 'utf8');
const app = esbuild.buildSync({
  entryPoints: ['src/app.jsx'], bundle: true, write: false, format: 'iife', target: 'es2020', jsx: 'transform', loader: { '.jsx': 'jsx' },
}).outputFiles[0].text;
const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="theme-color" content="#05060A">
<title>Deep Chauhan | Developer Portfolio</title>
<meta name="description" content="Portfolio of Deep Chauhan, an IT student in Pune who writes C and C++, practises data structures and algorithms, and is learning web development. Projects, skills and an interactive sorting and BFS lab. Open to internships.">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Hanken+Grotesk:wght@400;500;600&family=Instrument+Serif:ital@0;1&family=JetBrains+Mono:wght@400;500;600&display=swap" rel="stylesheet">
<style>
${css}
</style>
</head>
<body>
<div id="root"><p class="boot">DEEP / 01</p></div>
<script src="https://cdnjs.cloudflare.com/ajax/libs/react/18.3.1/umd/react.production.min.js"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/react-dom/18.3.1/umd/react-dom.production.min.js"></script>
<script>
${app}
</script>
</body>
</html>
`;
fs.writeFileSync('index.html', html);
console.log('built index.html', fs.statSync('index.html').size, 'bytes');
