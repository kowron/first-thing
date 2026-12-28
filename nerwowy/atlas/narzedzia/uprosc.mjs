// Upraszczanie siatek z zachowaniem cieniowania (meshoptimizer): node uprosc.mjs <plik bez rozszerzenia> (woła je zbuduj.py)
import fs from 'fs'; import { createRequire } from 'module'; import { pathToFileURL } from 'url';
const { MeshoptSimplifier: S } = await import(pathToFileURL(createRequire(process.cwd() + '/x.js').resolve('meshoptimizer')));
const p = process.argv[2], D = JSON.parse(fs.readFileSync(p + '.json')), raw = fs.readFileSync(p + '.bin'), B = raw.buffer.slice(raw.byteOffset, raw.byteOffset + raw.length); await S.ready; const out = [], op = []; let o = 0;
for (const d of D) { const n = d.v[1], v = new Float32Array(B, d.v[0], n * 3), N = new Float32Array(B, d.v[0] + n * 12, n * 3), t = new Uint32Array(B, d.t[0], d.t[1] * 3), s = S.getScale(v, 3); let r = S.simplifyWithAttributes(t, v, 3, N, 3, [d.w, d.w, d.w], null, Math.max(12, Math.floor(d.t[1] * d.min)) * 3, d.bl / s, [])[0]; r = Uint32Array.from(r); op.push([o, r.length]); out.push(Buffer.from(r.buffer)); o += r.byteLength; }
fs.writeFileSync(p + '.wyj.bin', Buffer.concat(out)); fs.writeFileSync(p + '.wyj.json', JSON.stringify(op));
