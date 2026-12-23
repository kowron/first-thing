// Budowa w tle: ciężkie liczenie (siatki, łaty) można odłożyć na później. pozniej(f) wykonuje f od razu albo – gdy trwa zbieranie – dopisuje do kolejki, którą silnik opróżnia po kilka milisekund na klatkę.
import * as THREE from 'three'; let kolejka = null;
export const pozniej = f => { kolejka ? kolejka.push(f) : f() };
/** wywołuje f, a wszystko, co odłoży przez pozniej(), oddaje jako listę zadań */
export function zbieraj(f) { const s = kolejka; kolejka = []; try { const w = f(); return { w, zadania: kolejka } } finally { kolejka = s } }
/** odcinki siatki mikrorury jako gotowe obiekty; kształt dochodzi w tle */
export function siatkiRury(ru, mat, ile, gest, ln, barwa, jak = 1) { const o = []; for (let z = 0; z < ile; z++) { const me = new THREE.Mesh(new THREE.BufferGeometry(), mat); me.visible = false; o.push(me); pozniej(() => { const ge = ru.odcinek(z * ru.L / ile, (z + 1) * ru.L / ile, { gest: gest / jak, ln: Math.round(ln * jak / 4) * 4, barwa }); me.geometry = ge; me.position.copy(ge.userData.c); me.visible = true }) } return o }
