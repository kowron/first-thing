// Zagrożenia narządów rozdziału 16 (wersja 2). Fakty: Junqueira s. 354 (lizozym w ślinie), 360–362 i 367 (komórki Kupffera).
// kupffer: makrofag wątrobowy przyczepiony do ściany zatoki. Kto stoi obok, tego oblepia wypustkami; wystarczy odejść. p: {s, x, r zasięg}
// lizozym: półksiężyc surowiczy sypie ziarnami z lizozymem – ten sam mechanizm co komórki Panetha, inne zdania. p: {s, th, r}
import { cl, gl, lerp, TAU } from '../silnik/rura.js'; import { V, kol } from './wspolne.js'; import { ZDANIA } from './zdania.js'; import panetha from './panetha.js';
const { sin, cos, min, max, abs, hypot, random } = Math, WYP = kol('#c9a6ff'), RDZA = kol('#e8894a');
Object.assign(ZDANIA, {
  kupffer: { t: 'Komórka Kupffera była szybsza', z: [
    ['Wzięła Cię za zużytą krwinkę. Komórki Kupffera to makrofagi w wyściółce zatok wątroby.', '360–361'],
    ['Makrofagi zatok czyszczą krew wrotną z bakterii i resztek komórek. Nie zatrzymuj się tuż przy nich.', '361–362'],
    ['Ze starych krwinek komórka Kupffera odzyskuje żelazo. Z Ciebie nic by nie miała, więc Cię wypuściła.', '361–362']] },
  lizozym: { t: 'Grad lizozymu', z: [
    ['Komórki surowicze półksiężyca wzięły Cię za bakterię i sypnęły lizozymem. Ten enzym rozkłada ściany bakterii.', '354'],
    ['Lizozym w ślinie to obrona działająca szeroko, przeciw wielu bakteriom naraz. Futerko odrośnie.', '354']] },
});
const kupffer = { typ: 'kupffer', zbuduj(X, p, sw) {
  let t = 0, tI = 0, stan = 0; const R = (p.r || 1.4) + 1.1;
  return { get stan() { return stan }, odNowa() { t = 0 }, krok(dt) {
    const g = X.g, L = X.latwo(p.id); if (g.sw != sw || X.S.przej) { t = 0; return } const d = hypot(g.s - p.s, g.x - p.x) / g.k, blisko = d < R && g.pod < 1.6; stan = blisko ? 1 : 0;
    t = cl(t + dt * (blisko ? (X.cisza ? 0 : 1 / lerp(2.6, 4.6, L)) : -.7)); if (t <= 0) return;
    if (blisko) { X.wolno = min(X.wolno, lerp(1, X.spokojny ? .7 : .52, gl(.05, .8, t))); X.czuj(Math.atan2(p.x - g.x, p.s - g.s) - X.c.yaw, .5 + .5 * t); X.ostrzez('Komórka Kupffera, makrofag wątroby, wyciąga do Ciebie wypustki. Odejdź kawałek dalej!', 'kupffer', [40]) }
    if ((tI -= dt) < 0) { tI = lerp(.16, .05, t); const a = random() * TAU, q = sw.ru.xy(p.s + cos(a) * .7, p.x + sin(a) * .7, g.y + (.3 + random() * .7) * g.k), cel = X.srodek.clone().sub(q).multiplyScalar(1.5); X.dr.dodaj({ sw, p: q, v: cel.divideScalar(g.k), r: .10 + .12 * t, zycie: .62, typ: random() < .2 ? X.DR.ziarno : X.DR.babel, kol: random() < .2 ? RDZA : WYP, k: g.k }) }
    if (t >= 1 && !X.spokojny) { t = 0; X.przegrana('kupffer', p.id) }
  }, grozi: (s, x) => hypot(s - p.s, x - p.x) < R + .6 };
} };
const lizozym = { typ: 'lizozym', zbuduj(X, p, sw) {
  const Y = Object.create(X, { ubytek: { value: (o, _, id) => X.ubytek(o, 'lizozym', id) }, ostrzez: { value: (t, k, s) => X.ostrzez('Komórki surowicze biorą Cię za bakterię. Gdy ziarna z lizozymem świecą i zbierają się w jednym miejscu – odsuń się!', 'lizozym', s) } }), m = panetha.zbuduj(Y, { ...p, od: 0, co: p.co || 4.2, sila: p.sila || .13 }, sw), kon = p.s + (p.r || 8);
  return { odNowa: () => m.odNowa?.(), krok(dt) { if (X.g.sw == sw && X.g.s < kon) m.krok(dt) }, grozi: s => s < kon };
} };
export const DODATKOWE = [kupffer, lizozym];
