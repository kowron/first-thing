// NAJMNIEJSZY SCHEMAT – skopiuj ten plik i podmień dane. Rysunek ma zawsze pole 1280 × 800 (tu mniejsze, bo to próbka).
// 1. odcinki  – oś każdego kawałka drogi (punkty x, y od początku do końca) i kolejność nici w poprzek (kol: od góry)
// 2. nici     – każda ma początek, drogę przez odcinki i cel; barwa (ton) mówi albo o korzeniu (z1–z5), albo o czynności (ruch, czucie, wspol, przyw)
// 3. znaki    – to, w czym nić się kończy: wrzecionko = mięsień, płatek = skóra, kropla = gruczoł, kula = zwój albo jądro
// 4. napisy   – nazwa nerwu biegnie wzdłuż nici (nap-os), nazwa celu stoi obok znaku (nap), szczegół pod nią (nap-m)
// Treść: Bochenek, obwodowy, s. 137–141. Liczba nici ma znaczenie: nerw głęboki jest głównie ruchowy, powierzchowny głównie czuciowy.
import { Nici, definicje, el } from './nici.js'; import { wrzeciono, platek, defZnakow, napis } from './znaki.js';
const odcinki = () => ({
  wsp: { os: [[30, 150], [190, 150]], kol: ['glm', 'gls', 'pom', 'pos'] },                       // n. strzałkowy wspólny
  gl: { os: [[330, 88], [470, 84]], kol: ['glm', 'gls'] }, po: { os: [[330, 214], [470, 218]], kol: ['pom', 'pos'] },   // głęboki, powierzchowny
  glm: { os: [[570, 50], [632, 48]] }, gls: { os: [[570, 116], [632, 118]] }, pom: { os: [[570, 184], [632, 182]] }, pos: { os: [[570, 252], [632, 254]] },
});
const ILE = { glm: 3, gls: 1, pom: 1, pos: 3 }, GDZIE = { glm: 'gl', gls: 'gl', pom: 'po', pos: 'po' }, TON = { glm: 'ruch', gls: 'czucie', pom: 'ruch', pos: 'czucie' };
const nici = () => Object.entries(ILE).flatMap(([cel, n]) => Array.from({ length: n }, (_, nr) => ({ id: cel + nr, cel, nr, droga: ['wsp', GDZIE[cel], cel], ton: TON[cel], war: 1 })));
export function rysuj(host) {
  const svg = el('svg', { viewBox: '0 0 940 310', class: 'schemat', role: 'img', 'aria-label': 'Nerw strzałkowy wspólny: gałąź głęboka i powierzchowna' }, host); defZnakow(definicje(svg));
  const S = new Nici(svg, { szer: 7, przerwa: .5, odcinki: odcinki(), nici: nici() }).rysuj();
  napis(svg, 40, 108, 'nap-os', 'n. strzałkowy wspólny'); napis(svg, 326, 62, 'nap-os', 'n. strzałkowy głęboki'); napis(svg, 282, 260, 'nap-os', 'n. strzałkowy powierzchowny');
  const K = { glm: [48, wrzeciono, 'prostowniki goleni', 'i mięśnie grzbietu stopy'], gls: [118, platek, 'brzegi palucha i palca II', 'zwrócone do siebie, grzbiet'], pom: [182, wrzeciono, 'mm. strzałkowe', 'długi i krótki'], pos: [254, platek, 'grzbiet stopy', 'przez nn. skórne grzbietowe'] };
  for (const [cel, [y, znak, t, m]] of Object.entries(K)) { const g = el('g', { class: 'cel cel-n', 'data-cel': cel }, svg); znak(g, 650, y, 1); napis(g, 680, y - 1, 'nap', t); napis(g, 680, y + 17, 'nap-m', m); }
  svg.addEventListener('click', e => { const g = e.target.closest('[data-cel]'); S.wybierz(g ? n => n.cel === g.dataset.cel : null); });      // dotknięcie: jego nici zostają, reszta cichnie
  return { svg, S };
}
