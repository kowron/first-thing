// Rozkodowanie paczek brył z dotychczasowych atlasów do surowych tablic dla narzędzi: node rozkoduj.mjs <katalog paczek> <dokąd> <paczka> …
import fs from 'fs'; import path from 'path'; import { pathToFileURL } from 'url';
const [, , skad, dokad, ...paczki] = process.argv; const { rozpakuj } = await import(pathToFileURL(path.join(skad, '..', 'dekoder.js')));
const b = a => Buffer.from(a.buffer, a.byteOffset, a.byteLength);
for (const p of paczki) {
  const d = await rozpakuj(JSON.parse(fs.readFileSync(path.join(skad, p + '.json'))), { plynnie: false });
  fs.writeFileSync(path.join(dokad, p + '.raw'), Buffer.concat([d.poz, d.nor, d.idx, d.ao, d.go, d.kr, ...(d.wl ? [d.wl] : [])].map(b)));
  fs.writeFileSync(path.join(dokad, p + '.json'), JSON.stringify({ n: d.n, t: d.idx.length, wl: !!d.wl, obiekty: d.obiekty }));
  console.log('rozkodowana', p, d.n, 'punktów');
}
