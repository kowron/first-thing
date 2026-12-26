// Budowa w tle: ciężkie liczenie (siatki, łaty, sploty) można odłożyć na później. pozniej(f) wykonuje f od razu albo – gdy trwa zbieranie – dopisuje do kolejki, którą silnik opróżnia po kilka milisekund na klatkę.
// f może być generatorem (function*): wtedy każdy yield to miejsce, w którym praca może zaczekać do następnej klatki.
import * as THREE from 'three'; let kolejka = null; const doKonca = r => { if (r?.next) while (!r.next().done); };
export const pozniej = f => { kolejka ? kolejka.push(f) : doKonca(f()) };
/** wywołuje f, a wszystko, co odłoży przez pozniej(), oddaje jako listę zadań */
export function zbieraj(f) { const s = kolejka; kolejka = []; try { const w = f(); return { w, zadania: kolejka } } finally { kolejka = s } }
/** opróżnia listę zadań najwyżej przez ms milisekund; true = wszystko gotowe */
export function wykonaj(L, ms = 1e9) { const t = performance.now(); while (L.length) { if (L[0].next) { if (L[0].next().done) L.shift() } else { const r = L[0](); if (r?.next) L[0] = r; else L.shift() } if (performance.now() - t > ms) return !L.length } return true }
/** obiekt od razu, kształt później: f() → geometria (albo generator, który ją zwraca) */
export function siatkaPozniej(me, f) { pozniej(function* () { let g = f(); if (g?.next) g = yield* g; me.geometry.dispose(); me.geometry = g; if (g.userData?.c) me.position.copy(g.userData.c); me.userData.jest = true }); return me }
export const pusta = mat => new THREE.Mesh(new THREE.BufferGeometry(), mat);
/** odcinki siatki mikrorury jako gotowe obiekty; kształt dochodzi w tle */
export function siatkiRury(ru, mat, ile, gest, ln, barwa, jak = 1) { const o = []; for (let z = 0; z < ile; z++) o.push(siatkaPozniej(pusta(mat), () => ru.odcinekKrokami(z * ru.L / ile, (z + 1) * ru.L / ile, { gest: gest / jak, ln: Math.round(ln * jak / 4) * 4, barwa }))); return o }
