import { createRequire } from 'module'; import fs from 'fs';
const G = process.argv[2], require = createRequire(G + '/../x.js'), { build } = require('esbuild');
const r = await build({ stdin: { contents: fs.readFileSync(G + '/panel/nowy_panel.tmp', 'utf8'), resolveDir: G, loader: 'js' }, bundle: true, minify: true, format: 'iife', write: false, loader: { '.json': 'json' }, logLevel: 'warning' }); console.log('ok', Math.round(r.outputFiles[0].text.length / 1024), 'KB');
