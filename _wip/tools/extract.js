// Extract data blobs from the original html into JSON files for inspection.
const fs = require('fs');
const src = fs.readFileSync(process.argv[2], 'utf8');
const lines = src.split('\n');
function grab(name) {
  const ln = lines.find(l => l.startsWith('var ' + name + '='));
  if (!ln) throw new Error('no ' + name);
  const js = ln.slice(('var ' + name + '=').length).replace(/;\s*$/, '');
  return JSON.parse(js);
}
const out = process.argv[3];
for (const n of ['CFG', 'GFX', 'DATASETS', 'BZE', 'BZD', 'WYE', 'WYD', 'NTD', 'ENM', 'APPD']) {
  const v = grab(n);
  fs.writeFileSync(`${out}/${n}.json`, JSON.stringify(v, null, 1));
  console.log(n, typeof v, Array.isArray(v) ? v.length : Object.keys(v).join(',').slice(0, 300));
}
