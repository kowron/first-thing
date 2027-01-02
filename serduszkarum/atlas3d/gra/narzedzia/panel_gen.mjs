// node gra/narzedzia/panel_gen.mjs – dane dla panelu gry:
//  gra/panel/mapa-dane.json    uproszczone tory całego przewodu (mm atlasu), do mapy i położenia kart
//  gra/panel/preparaty.json    spis zdjęć preparatów (z gra/preparaty/spis.json, gdy istnieje; inaczej pusty)
// Puścić po zmianie torów albo po dodaniu preparatów.
import fs from 'fs'; import path from 'path'; import { fileURLToPath } from 'url';
const G = path.dirname(path.dirname(fileURLToPath(import.meta.url))), czytaj = f => JSON.parse(fs.readFileSync(path.join(G, f), 'utf8'));
const tory = {};
for (const f of ['tory/tor_usta.json', 'tory/tor_zoladek.json', 'tory/tor_jelita.json']) // kolejny plik nadpisuje (jelita: nowsza wersja czczego i krętego)
  for (const t of czytaj(f).tory) if (!t.id.includes('zachylek')) tory[t.id] = t;
const out = {};
for (const [id, t] of Object.entries(tory)) {
  const P = t.os, L = [0]; for (let i = 1; i < P.length; i++) L.push(L[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1], P[i][2] - P[i - 1][2]));
  const D = L[L.length - 1] || 1, p = []; let ost = null;
  for (let i = 0; i < P.length; i++) if (!ost || i == P.length - 1 || Math.hypot(P[i][0] - ost[0], P[i][1] - ost[1], P[i][2] - ost[2]) >= 6) { ost = P[i]; p.push([Math.round(P[i][0]), Math.round(P[i][1]), Math.round(P[i][2]), Math.round(L[i] / D * 1000) / 1000]) }
  out[id] = p;
}
fs.writeFileSync(path.join(G, 'panel/mapa-dane.json'), JSON.stringify(out));
let prep = []; const sp = path.join(G, 'preparaty/spis.json');
if (fs.existsSync(sp)) { const d = czytaj('preparaty/spis.json'); prep = Array.isArray(d) ? d : d.preparaty || d.spis || []; prep = prep.map(x => ({ ...x, plik: x.plik && !/^(data:|https?:|preparaty\/)/.test(x.plik) ? 'preparaty/' + x.plik.replace(/^\.?\//, '') : x.plik })) }
fs.writeFileSync(path.join(G, 'panel/preparaty.json'), JSON.stringify(prep));
console.log('tory:', Object.keys(out).length, 'punkty:', Object.values(out).reduce((a, p) => a + p.length, 0), 'KB:', Math.round(JSON.stringify(out).length / 1024), '· preparaty:', prep.length);
