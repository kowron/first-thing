// node proby/ujecia.mjs → model/ujecia.json: dla każdej nazwy punkt i miejsce, z którego maskotka naprawdę ją widzi. Kandydatów liczy `python3 model/karty.py --kandydaci`; tutaj maskotka staje w każdym po kolei i sprawdzamy, co jest pod punktem na ekranie.
// Kolejność po zmianie modelu: stanowiska.mjs → karty.py --kandydaci → buduj.mjs, strona.py → ujecia.mjs → karty.py → buduj.mjs.
import { okno, R } from './okno.mjs'; import fs from 'fs'; const K = JSON.parse(fs.readFileSync(R + '/rob/kandydaci.json')), U = {}, zle = [];
await okno({ rozmiar: 'tablet' }, async ({ f }) => {
  for (const k in K) { const [p, id] = k.split('|'), w = await f.evaluate(([p, id, L_]) => { const L = s.L, sk = s.SKALA[p], R = L.ren.render, W = innerWidth, H = innerHeight; if (s.S.m.p !== p) { s.sw.pokaz(p); s.S.m = s.MIEJSCA.find(m => m.p === p); s.N.ustPokoj(p); } let drugi = null; const V = L.poz.constructor;
      for (const blisko of [0, 1]) for (const [x, n, o] of L_) { const d = x.map((v, i) => v - o[i] - (i === 1 ? 1.1 * sk : 0)), y = Math.atan2(d[0], -d[2]), pit = Math.max(-1.1, Math.min(.95, -Math.atan2(d[1], Math.hypot(d[0], d[2])))); L.postaw(o.map(v => v / sk), y, pit, p); L.c.zoom = blisko ? .5 : 3.4; L.ren.render = () => { }; for (let i = 0; i < 26; i++) L.krok(.03); L.ren.render = R;
        L.kam.updateMatrixWorld(); const v = new V(...x).divideScalar(sk).project(L.kam); if (v.z > 1 || Math.abs(v.x) > .6 || Math.abs(v.y) > .7) continue; const e = s.sw.wskaz(L.ren, L.sc, L.kam, (v.x + 1) / 2 * W, (1 - v.y) / 2 * H, W, H, 10); if (e[0] === id) return [x, n, o, blisko, 1]; if (e.includes(id)) drugi ||= [x, n, o, blisko, 2]; } return drugi; }, [p, id, K[k]]);
    if (w) U[k] = w.slice(0, 4); else zle.push(k); }
  console.log('nazw', Object.keys(K).length, 'widać', Object.keys(U).length, 'z bliska', Object.values(U).filter(u => u[3]).length, 'nie widać:', zle.join(', ')); fs.writeFileSync(new URL('../model/ujecia.json', import.meta.url), JSON.stringify(U));
});
