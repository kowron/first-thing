// WSPÓLNY OBRÓT wszystkich ekranów 3D (postać i okolice – kamera.js, rozkładane oko – oko/src/gesty.js, oglądanie w spacerze po uchu, każdy następny):
// te same palce dają ten sam ruch. Ujęcie = azymut + wysokość + przechył, w stopniach. Wysokość nie ma granic (obraca się przez biegun),
// przechył to obrót w płaszczyźnie ekranu (dodatni = zgodnie z zegarem) – razem dają każde ustawienie w przestrzeni.
const RAD = Math.PI / 180;
export const zawin = a => ((a + 180) % 360 + 360) % 360 - 180;
/** ruch palca po ekranie → ten sam ruch w układzie kamery bez przechyłu */
export const odkrec = (dx, dy, ro) => { const c = Math.cos(ro * RAD), s = Math.sin(ro * RAD); return [c * dx + s * dy, c * dy - s * dx]; };
/** do góry nogami palec w prawo musi kręcić w drugą stronę; ustala się raz, na początku przeciągnięcia, żeby nie przeskakiwało na biegunie */
export const zwrot = el => (Math.cos(el * RAD) < -1e-6 ? -1 : 1);
/** to samo ujęcie zapisane z wysokością w −90…90 (do góry nogami = przechył o 180°) */
export const rownowazne = (az, el, ro = 0) => Math.cos(el * RAD) < -1e-6 ? { az: zawin(az + 180), el: zawin(180 - el), ro: zawin(ro + 180) } : { az: zawin(az), el: zawin(el), ro: zawin(ro) };
/** prawo i góra kamery po przechyle, z osi bez przechyłu */
export const przechyl = (R, U, ro) => { const c = Math.cos(ro * RAD), s = Math.sin(ro * RAD); return [R.map((v, i) => c * v + s * U[i]), U.map((v, i) => c * v - s * R[i])]; };
/** skręt dwoma palcami. s – stan gestu (na początku {}), kat i rozstaw palców; zwraca przyrost przechyłu w stopniach.
 *  Rusza dopiero po wyraźnym obrocie palców, przy spokojnym rozstawie – samo szczypanie i przesuwanie nie przechylają widoku. */
export function skret(s, kat, rozstaw) {
  if (s.kat == null) { s.kat = kat; s.r = rozstaw; s.sk = s.sr = 0; s.kreci = false; return 0; }
  const dk = Math.atan2(Math.sin(kat - s.kat), Math.cos(kat - s.kat)); s.sk += dk; s.sr += Math.log(Math.max(1, rozstaw) / Math.max(1, s.r)); s.kat = kat; s.r = rozstaw;
  if (s.kreci) return dk / RAD;
  if (Math.abs(s.sk) > PROG_SKRETU && Math.abs(s.sr) < .3) s.kreci = true;
  return 0;
}
export const PROG_SKRETU = .28;                       // ok. 16°
/** po puszczeniu palców prawie prosty obraz staje prosto */
export const PROSTUJ = 6;
