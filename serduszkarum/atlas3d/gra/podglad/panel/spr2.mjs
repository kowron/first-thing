import { createRequire } from 'module';
const T3 = '/tmp/claude-0/s/560123589124/scratchpad/t3d', G = T3 + '/gra', require = createRequire(T3 + '/node_modules/x.js'), { build } = require('esbuild');
for (const f of ['gra.js', 'podglad/usta_gra.js', 'podglad/jelita_gra.js']) {
  try { const r = await build({ entryPoints: [G + '/' + f], bundle: true, minify: true, format: 'iife', globalName: 'X', write: false, loader: { '.json': 'json' }, nodePaths: [T3 + '/node_modules'], logLevel: 'silent' }); console.log('ok', f, Math.round(r.outputFiles[0].text.length / 1024), 'KB') } catch (e) { console.log('BŁĄD', f, e.errors?.slice(0, 3).map(x => x.text + ' @' + x.location?.file + ':' + x.location?.line)) }
}
