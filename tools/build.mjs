// Builds both installable apps in this repo.
// Each app is one source file (it also runs as a Claude artifact), wrapped into an installable page.
//
//   node tools/build.mjs
//
// For each app this writes index.html (the page) and sw.js (the offline service worker,
// stamped with a new cache name so phones pick up the update).
import { readFileSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';

const root = new URL('..', import.meta.url);
const read = path => readFileSync(new URL(path, root), 'utf8');

const APPS = [
  {
    dir: '',
    cache: 'blockday',
    src: 'src/blockday.html',
    title: 'Blockday',
    description: 'Score your days out of 10, clear quests, keep habit streaks and level up.',
    skip: ['quill/'],
  },
  {
    dir: 'quill/',
    cache: 'quillquest',
    src: 'quill/src/quillquest.html',
    title: 'Quill Quest',
    description: 'A pixel-art quest map for your college essays.',
    skip: [],
  },
];

for (const app of APPS) {
  const src = read(app.src);
  const cut = src.indexOf('</style>') + '</style>'.length;
  if (cut < '</style>'.length) throw new Error(`${app.src} needs a <style> block near the top`);

  // Everything up to the first </style> (title, font link, styles) belongs in <head>.
  const head = src.slice(0, cut).replace(/<meta name="claude:[^>]*>\n?/g, '');
  const body = src.slice(cut).trim();

  const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="description" content="${app.description}">
<meta name="theme-color" content="#0b0f22">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-title" content="${app.title}">
<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
<link rel="manifest" href="manifest.webmanifest">
<link rel="icon" type="image/png" sizes="32x32" href="icons/icon-32.png">
<link rel="apple-touch-icon" href="icons/apple-touch-icon.png">
<style>:root{padding-top:env(safe-area-inset-top);padding-bottom:env(safe-area-inset-bottom)}body{margin:0}img{max-width:100%}[hidden]{display:none!important}</style>
${head}
</head>
<body>
${body}
<script>
if ('serviceWorker' in navigator) window.addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
</script>
</body>
</html>
`;
  writeFileSync(new URL(app.dir + 'index.html', root), html);

  const template = read('tools/sw.template.js');
  const version = createHash('sha256').update(html).update(template).update(read(app.dir + 'manifest.webmanifest')).digest('hex').slice(0, 10);
  const sw = template
    .replace("const CACHE = '__CACHE__';", `const CACHE = '${app.cache}-${version}';`)
    .replace('const SKIP = __SKIP__;', `const SKIP = ${JSON.stringify(app.skip)};`);
  if (sw.includes('__CACHE__') || sw.includes('__SKIP__')) throw new Error('tools/sw.template.js placeholders were not filled in');
  writeFileSync(new URL(app.dir + 'sw.js', root), sw);

  console.log(`Built ${app.dir || './'}index.html and sw.js (${app.cache}-${version})`);
}
