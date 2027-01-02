import fs from 'fs'; import { rozpakuj } from '../cialo/dekoder.js'
const d = await rozpakuj(JSON.parse(fs.readFileSync(process.argv[2]))); let zle = []
d.obiekty.forEach(o => { const m = new Map(), I = d.idx, P = d.poz, k = v => Math.round(P[3*v]*200)+','+Math.round(P[3*v+1]*200)+','+Math.round(P[3*v+2]*200); let V = 0
  for (let i = o.t[0]; i < o.t[0]+o.t[1]; i += 3) { const a = [I[i], I[i+1], I[i+2]], q = a.map(v => [P[3*v], P[3*v+1], P[3*v+2]]); V += q[0][0]*(q[1][1]*q[2][2]-q[1][2]*q[2][1])-q[0][1]*(q[1][0]*q[2][2]-q[1][2]*q[2][0])+q[0][2]*(q[1][0]*q[2][1]-q[1][1]*q[2][0]); for (let j = 0; j < 3; j++) { const x = k(a[j]), y = k(a[(j+1)%3]); m.set(x+'|'+y, (m.get(x+'|'+y) || 0)+1) } }
  let n = 0; for (const [e, c] of m) { const [x, y] = e.split('|'); if ((m.get(y+'|'+x) || 0) !== c) n++ } zle.push([o.id, o.str, o.t[1]/3, n, Math.round(V/6000)]) })
for (const z of zle) console.log(z.join(' '))
