// upraszczanie wsadu siatek (meshoptimizer) z zachowaniem cieniowania: node uprosc.mjs <plik bez rozszerzenia>
import fs from 'fs'; import { MeshoptSimplifier as S } from '../node_modules/meshoptimizer/index.js'
const p = process.argv[2], D = JSON.parse(fs.readFileSync(p + '.json')), raw = fs.readFileSync(p + '.bin'), B = raw.buffer.slice(raw.byteOffset, raw.byteOffset + raw.length)
await S.ready
const out = [], opis = []; let o = 0
for (const d of D) {
  const n = d.v[1], v = new Float32Array(B, d.v[0], n * 3), N = new Float32Array(B, d.v[0] + n * 12, n * 3), t = new Uint32Array(B, d.t[0], d.t[1] * 3)
  let r = t
  if (d.cel < d.t[1]) { const s = S.getScale(v, 3); r = S.simplifyWithAttributes(t, v, 3, N, 3, [d.w, d.w, d.w], null, d.cel * 3, d.bl / s, d.lock ? ['LockBorder', 'RegularizeLight'] : ['RegularizeLight'])[0] }
  const u = new Uint8Array(r.buffer, r.byteOffset, r.byteLength); opis.push([o, r.length]); out.push(Buffer.from(u)); o += u.length
}
fs.writeFileSync(p + '.wyj.bin', Buffer.concat(out)); fs.writeFileSync(p + '.wyj.json', JSON.stringify(opis))
