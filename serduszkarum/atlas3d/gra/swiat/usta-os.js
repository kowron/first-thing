// Oś i skala górnej drogi: wargi → jama ustna → gardło → przełyk → wpust (mm świata atlasu). Tej samej rury używa gra i narzędzie liczące mapy podłogi (narzedzia/usta_mapy.mjs).
import { Rura, cl, gl, lerp } from '../silnik/rura.js';
/** nagłośnia: nasada [y, z], kierunek listka [y, z], długość czynna, kąt domknięcia przy połykaniu – wspólne dla cieniowania, zderzeń i map (te same liczby w narzedzia/usta_siatka.py) */
export const NAG = { b: [-117.4, 1417.5], a: [.656, .755], L: 20, kat: .85 };
export const M = -.65; // płaszczyzna pośrodkowa głowy
const SALA = [[-187.8, 1449], [-182, 1449.6], [-174, 1452.4], [-166, 1457], [-157, 1462.6], [-147, 1465.8], [-136, 1467.2], [-126, 1466.6], [-118, 1463.6], [-112, 1458.8], [-107.6, 1452.6], [-104.4, 1445.6], [-102, 1437.8], [-99.8, 1429.6], [-97.6, 1421], [-95.8, 1412.6]].map(p => [M, ...p]).concat([[.2, -94.4, 1405], [2, -93.2, 1397.6], [4.2, -92.5, 1390.6]]);
// wielkość maskotki [mm] wzdłuż osi: [z albo y punktu osi → k]
const KSKALA = [[0, 3.0], [62, 3.0], [84, 2.6], [98, 2.2], [112, 1.65], [124, 1.25], [140, 1.15]];
// część brzuszna skręca w lewo i wchodzi do żołądka z boku, prostopadle do ściany krainy dno-trzon (kąt wpustowy); koniec osi 4–5 mm za ścianą
const WPUST = [[13.0, -112.1, 1126.2], [16.0, -114.8, 1121.4], [20.6, -117.6, 1118.0], [26.4, -119.9, 1116.4]];
const na = (T, s) => { let i = 0; while (i < T.length - 2 && s > T[i + 1][0]) i++; return lerp(T[i][1], T[i + 1][1], cl((s - T[i][0]) / (T[i + 1][0] - T[i][0]))) };
/** przelyk: tor {os, r} z gra/tory/tor_zoladek.json (id p-przelyk) */
// od połowy przełyku podłoga powoli (niezauważalnie, ok. 1° na krok) obraca się wokół osi, tak że przy wpuście „dół” przełyku przechodzi wprost w dół ściany żołądka i można iść dalej bez obracania świata
const SKRET = 2.94;
export function ruraGory(przelyk) {
  const P = [...przelyk.os.slice(3, -2), ...WPUST], os = [...SALA, ...P], L_ = [0]; for (let i = 1; i < os.length; i++) L_.push(L_[i - 1] + Math.hypot(...os[i].map((x, k) => x - os[i - 1][k])));
  const iK = SALA.length - 1, sP = L_[iK], Lc = L_[L_.length - 1], rP = [...przelyk.r.slice(3, -2), 5.2, 5.4, 5.6, 6.0]; // sP: tu kończy się siatka sali, dalej cewa
  const sr = s => { if (s < sP) return lerp(38, 4.6, gl(sP - 62, sP - 8, s)); let i = iK + 1; while (i < L_.length - 1 && L_[i + 1] < s) i++; const j = i - iK - 1, q = lerp(rP[j], rP[Math.min(j + 1, rP.length - 1)], cl((s - L_[i]) / Math.max(1e-6, (L_[Math.min(i + 1, L_.length - 1)] || Lc) - L_[i]))); return lerp(4.6, .95 * q + 2.9, gl(sP + 4, sP + 16, s)) };
  const ks = s => s < sP + 10 ? na(KSKALA, s) : lerp(1.15, sr(s) / 5.0, gl(sP + 6, sP + 30, s));
  const ru = new Rura({ id: 'gora', os, r: (s, L) => sr(s / L * Lc), miara: s => sr(s) / ks(s), gora: [0, 0, 1], krok: .5, skret: (s, L) => SKRET * gl(.52 * L, .93 * L, s), wygladz: 10, wygladzR: 3, wygladzK: 5, obwod: 24 }); ru.sP = sP / Lc * ru.L; return ru;
}
/** miejsce na osi najbliższe punktowi świata */
export function sPunktu(ru, p, s0 = 60) { let b = 0, bd = 1e9; for (let i = 0; i <= ru.n; i += 2) { const d = Math.hypot(ru.C[3 * i] - p[0], ru.C[3 * i + 1] - p[1], ru.C[3 * i + 2] - p[2]); if (d < bd) { bd = d; b = i } } return b * ru.ds }
