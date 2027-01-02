// siatki dorysowanych mięśni z paczek ciała -> podglad/cialo_kd.json {id:{v,t}}
import fs from 'fs'; import {rozpakuj} from '../cialo/dekoder.js';
const T3 = new URL('..', import.meta.url).pathname, re = new RegExp(process.argv[3] || '.'), W = {};
for (const p of process.argv[2].split(',')) { const d = await rozpakuj(JSON.parse(fs.readFileSync(T3 + 'cialo/wyjscie/' + p + '.json')));
  for (const o of d.obiekty) { if (o.str === 'P' || !re.test(o.id)) { if (!process.argv[3]) console.log(p, o.id, o.str); continue; }
    const [a, n] = o.w, [b, m] = o.t; W[o.id] = {v: [...d.poz.slice(3 * a, 3 * (a + n))].map(x => +x.toFixed(2)), t: [...d.idx.slice(b, b + m)].map(i => i - a)}; } }
if (process.argv[3]) { fs.writeFileSync(T3 + 'podglad/cialo_kd.json', JSON.stringify(W)); console.log(Object.entries(W).map(([k, o]) => k + ' ' + o.v.length / 3).join('\n')); }
