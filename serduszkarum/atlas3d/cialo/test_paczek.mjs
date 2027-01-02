// node cialo/test_paczek.mjs – kontrola wszystkich paczek ciała (dekoder, limity z PLAN.md, spójność)
import fs from 'fs'; import { rozpakuj } from './dekoder.js'
const W = new URL('./wyjscie/', import.meta.url), spis = JSON.parse(fs.readFileSync(new URL('spis.json', W))), zle = []; let kB = 0, tr = 0, ob = 0; const ids = new Map(), ok = (w, t) => w || zle.push(t)
for (const [n, p] of Object.entries(spis.paczki)) {
  const f = new URL(p.plik, W), b = fs.statSync(f).size, t0 = performance.now(), d = await rozpakuj(JSON.parse(fs.readFileSync(f)), { plynnie: false }), ms = performance.now() - t0; kB += b / 1024; if (n !== 'zyly') tr += d.idx.length / 3; ob += d.obiekty.length
  let m = 0; for (const i of d.idx) if (i > m) m = i; ok(m < d.n, n + ': indeks poza zakresem'); for (const x of d.poz) if (!(x > -400 && x < 1700)) { zle.push(n + ': punkt poza ciałem ' + x); break }
  let krz = 0; for (let i = 0; i < d.n * 3; i += 3) if (Math.abs(Math.hypot(d.nor[i], d.nor[i + 1], d.nor[i + 2]) - 1) > .01) krz++; ok(!krz, n + ': normalne niejednostkowe ' + krz)
  let t = 0, w = 0; for (const [k, o] of d.obiekty.entries()) { ok(o.t[0] === t && o.w[0] === w, n + '/' + o.id + ': zakresy'); t += o.t[1]; w += o.w[1]; ok(d.nr[o.w[0]] === k && d.nr[o.w[0] + o.w[1] - 1] === k, n + '/' + o.id + ': nr'); ok(o.n && o.la && o.g && o.mat && 'LPS'.includes(o.str), n + '/' + o.id + ': opis'); const id = o.id + o.str + (o.plec || ''); ok(!ids.has(id), 'powtórzony obiekt ' + id + ' w ' + n + ' i ' + ids.get(id)); ids.set(id, n) }
  console.log(n.padEnd(14), String(Math.round(b / 1024)).padStart(5), 'kB', String(d.idx.length / 3).padStart(7), 'tr.', String(d.obiekty.length).padStart(4), 'ob.', Math.round(ms), 'ms'); if (n === 'podstawa') { ok(b < 1.6e6, 'podstawa > 1,6 MB'); ok(d.idx.length / 3 <= 260000, 'podstawa > 260 tys.') }
}
ok(kB < 9216, 'razem > 9 MB'); ok(tr <= 700000, 'razem > 700 tys. trójkątów: ' + tr); console.log('RAZEM', Math.round(kB), 'kB;', tr, 'trójkątów bez żył;', ob, 'obiektów;', zle.length ? 'BŁĘDY:\n' + zle.join('\n') : 'wszystko w porządku'); process.exit(zle.length ? 1 : 0)
