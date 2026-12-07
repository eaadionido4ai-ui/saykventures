/* Builds index.html: one self-contained page with the game's CSS and JavaScript inside.
   Run: npm run build. Edit src/App.tsx, never index.html. */
import { build } from 'esbuild';
import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync, mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const tmp = mkdtempSync(join(tmpdir(), 'skv-'));
await build({
  entryPoints: ['src/main.jsx'], bundle: true, minify: true, format: 'iife', target: ['es2019'],
  define: { 'process.env.NODE_ENV': '"production"' }, outfile: join(tmp, 'app.js'), logLevel: 'warning'
});
execFileSync(process.execPath, ['node_modules/tailwindcss/lib/cli.js', '-c', 'tailwind.config.js', '-i', 'src/input.css', '-o', join(tmp, 'app.css'), '--minify'], { stdio: 'inherit' });
const js = readFileSync(join(tmp, 'app.js'), 'utf8').replace(/<\/script/gi, '<\\/script');
const css = readFileSync(join(tmp, 'app.css'), 'utf8');
const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>SayKventures: Learning and Practice for Mental Wellness-Centered Campus Response</title>
<meta name="description" content="SayKventures: Learning and Practice for Mental Wellness-Centered Campus Response. Built on psychological first aid principles.">
<link rel="icon" href="img/logo-icon.png">
<style>${css}</style>
</head>
<body>
<div id="root"></div>
<noscript>SayKventures needs JavaScript to run.</noscript>
<script>${js}</script>
</body>
</html>
`;
writeFileSync('index.html', html);
console.log('index.html', Math.round(html.length / 1024) + ' KB (css ' + Math.round(css.length / 1024) + ' KB, js ' + Math.round(js.length / 1024) + ' KB)');
