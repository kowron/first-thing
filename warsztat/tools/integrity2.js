// Compare everything outside <style> and the main <script>: head meta/title and static body text + attributes that carry text.
const fs = require('fs');
const [,, A = 'src/orig.html', B = 'build/brzuszek.html'] = process.argv;
const strip = f => { let s = fs.readFileSync(f, 'utf8'); const i = s.lastIndexOf('<script>'), j = s.lastIndexOf('</script>'); s = s.slice(0, i) + s.slice(j + 9); return s.replace(/<style[\s\S]*?<\/style>/g, ''); };
const a = strip(A), b = strip(B);
const texts = s => { const out = []; s.replace(/>([^<>]+)</g, (m, t) => { t = t.replace(/\s+/g, ' ').trim(); if (t) out.push(t); return m; }); return out; };
const attrs = s => { const out = []; s.replace(/\b(aria-label|title|alt|placeholder|content|name|id|data-[a-z-]+|href|value|type|role|lang)="([^"]*)"/g, (m, k, v) => { out.push(k + '=' + v); return m; }); return out; };
const cmp = (name, x, y) => { const sx = new Map(), sy = new Map(); x.forEach(t => sx.set(t, (sx.get(t) || 0) + 1)); y.forEach(t => sy.set(t, (sy.get(t) || 0) + 1));
  const onlyA = [], onlyB = []; sx.forEach((n, t) => { const d = n - (sy.get(t) || 0); if (d > 0) onlyA.push(t + (d > 1 ? ' ×' + d : '')); }); sy.forEach((n, t) => { const d = n - (sx.get(t) || 0); if (d > 0) onlyB.push(t + (d > 1 ? ' ×' + d : '')); });
  console.log('== ' + name + ': orig ' + x.length + ', new ' + y.length); console.log('  only in ORIGINAL:'); onlyA.forEach(t => console.log('   - ' + t.slice(0, 300))); console.log('  only in NEW:'); onlyB.forEach(t => console.log('   + ' + t.slice(0, 300))); };
cmp('visible text nodes of static HTML', texts(a), texts(b));
cmp('text-bearing / functional attributes of static HTML', attrs(a), attrs(b));
console.log('static html size orig', a.length, 'new', b.length);
