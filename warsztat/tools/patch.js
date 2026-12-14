// Apply the documented template patches (tools/patches.js) to the original app.js -> build/app.js
const fs = require('fs');
const patches = require('./patches.js');
let js = fs.readFileSync('build/orig/app.js', 'utf8');
let ok = true;
for (const p of patches) {
  const n = js.split(p.find).length - 1;
  const want = p.count || 1;
  if (n !== want) { console.error(`PATCH "${p.name}": expected ${want} occurrence(s), found ${n}`); ok = false; continue; }
  js = js.split(p.find).join(p.replace);
}
if (!ok) process.exit(1);
fs.writeFileSync('build/app.js', js);
console.log('patched', patches.length, 'places');
