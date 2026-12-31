// SPACER PO UCHU: ekran, na którym maskotka z gry chodzi po uchu od środka, a student ogląda i dotyka struktur.
//   const s = await SpacerUcho.otworz(element, { dane, na: { wyjscie }, jezyk: 'pl' | 'la', struktura: 'wzgorek' })
//   s.pokaz(id) – stań tak, żeby było widać strukturę; s.idz('jama') – przeskocz do pomieszczenia; s.cofnij() – krok wstecz, false = nie ma dokąd; s.zwolnij()
import { h, ik, guzik, Wielka } from '../../silnik/powloka/ui.js';
import { rysujKarte } from '../../silnik/powloka/karta.js';
import { petla } from './petla.js';
import { sterowanie } from './sterowanie.js';
import { swiat, SW, SKALA } from './swiat.js';
import { napisy, zapas } from './napisy.js';
import { mapa, KADR } from './mapa.js';
import * as THREE from 'three';

const ww = (q, p) => q.map(x => x / SKALA[p]), PI = Math.PI;
/** miejsca, do których można przeskoczyć; p – sala zderzeń, x – gdzie staje maskotka (mm ucha), k – dokąd patrzy (0 = ku środkowi głowy, π/2 = do przodu) */
const MIEJSCA = [
  { id: 'przewod', n: 'Przewód', t: 'Przewód słuchowy zewnętrzny', p: 'p', x: [-1.4, -6.5, 25.5], k: .2, pit: .12 },
  { id: 'jama', n: 'Jama bębenkowa', t: 'Jama bębenkowa', p: 'j', x: [-.7, -5.6, -5.8], k: -1.2, pit: -.2, wasko: { x: [-.9, -5.6, -2.8], k: 3, pit: -.1 } /* ekran w pionie widzi wąski pas: od razu młoteczek i błona bębenkowa, a nie goła ściana, i cała maskotka nad dolną krawędzią */, niski: { pit: -.25 } /* telefon w poziomie: nazwa nie staje tuż pod paskiem miejsc */ },
  { id: 'sutkowa', n: 'Jama sutkowa', t: 'Jama sutkowa', p: 'j', x: [-9.3, 4.6, 6.8], k: 1.05, pit: .1 },
  { id: 'przedsionek', n: 'Przedsionek', t: 'Przedsionek', p: 'v', x: [-5.4, 1.7, -3.2], k: -1.1, pit: -.1 },
  { id: 'kanaly', n: 'Kanały', t: 'Kanały półkoliste', p: 'l', orb: { cel: [-5.9, 5.9, -4], r: 35, az: .05, el: .2, min: 12, max: 60 } },
  { id: 'slimak', n: 'Ślimak', t: 'Ślimak', p: 'l', orb: { cel: [-1.0, 4.2, -8.0], r: 18, az: .22, el: .5, min: 8, max: 48 }, otw: 1 },
];
/** przejścia przez wąskie miejsca: z – skąd, w – miejsce, przy którym pojawia się przycisk, r – z jak daleka (mm), cel – dokąd skacze, zanim zgaśnie obraz */
const PRZEJSCIA = [
  { z: 'przewod', do: 'jama', w: [.3, -2.6, 1.8], r: 4.6, cel: [-.2, -.9, .4], n: 'Przejdź przez błonę bębenkową', x: [-.7, -5.4, -4.4], k: -.2 },
  { z: 'jama', do: 'przewod', w: [.6, -4.6, -3.2], r: 2.6, patrz: PI, cel: [.1, -1.6, -1.6], n: 'Wróć do przewodu', x: [.4, -3.2, 4.6], k: PI, pit: .1, poRuchu: true /* w pionie start jest tuż przy błonie – nie zaczynamy od zachęty do odwrotu */ },
  { z: 'jama', do: 'sutkowa', w: [-4.2, -5.4, -1.8], r: 3.2, patrz: -PI / 2, cel: [-3.2, 1.6, 2.2], n: 'Wskocz do jamy sutkowej' },
  { z: 'sutkowa', do: 'jama', w: [-5.4, 4.2, 5.0], r: 2.8, patrz: PI / 2, cel: [-3.4, 5.2, 2.4], n: 'Zeskocz na dno jamy bębenkowej' },
  { z: 'jama', do: 'przedsionek', w: [-2.6, -5.4, -6.4], r: 3.4, patrz: 0, cel: [-3.2, 2.8, -2.2], n: 'Wejdź przez okienko przedsionka' },
  { z: 'przedsionek', do: 'jama', w: [-4.4, 3.2, -2.9], r: 2.3, patrz: 2.3, cel: [-4.3, 3.6, -2.9], n: 'Wróć do jamy bębenkowej', x: [-2.2, -5.4, -5.0], k: .5 },
  { z: 'przedsionek', do: 'kanaly', w: [-7.8, 3.4, -2.6], r: 2.6, patrz: -PI / 2, cel: [-7.6, 4.2, -2.8], n: 'Obejrzyj kanały półkoliste' },
  { z: 'przedsionek', do: 'slimak', w: [-4.3, 2.4, -4.0], r: 2.0, patrz: .5, cel: [-4.3, 2.5, -4.1], n: 'Obejrzyj ślimak' },
];
const TAU = 2 * PI, kat = d => d - TAU * Math.round(d / TAU);

let bylWlot = false;
export async function otworz(el, o = {}) {
  const dane = o.dane || window.UCHO_DANE, K = dane.karty, bez = matchMedia('(prefers-reduced-motion: reduce)').matches, dotyk = matchMedia('(pointer: coarse)').matches || navigator.maxTouchPoints > 0, na = o.na || {};
  const root = h('div', { class: 'an su', lang: 'pl' }), plotno = h('canvas', { class: 'su-plotno', tabindex: 0, 'aria-label': 'Wnętrze ucha prawego. Strzałki albo WASD – chodzenie, spacja – skok, przeciąganie – rozglądanie, kliknięcie struktury – jej nazwa.' });
  const gora = h('header', { class: 'an-gora' }), miejsca = h('div', { class: 'su-miejsca', role: 'radiogroup', 'aria-label': 'Gdzie jestem w uchu' }), karta = h('aside', { class: 'an-karta an-mleko', 'aria-live': 'polite' }), galka = h('div', { class: 'su-galka', 'aria-hidden': 'true' }, h('i')), skok = h('button', { type: 'button', class: 'su-skok an-szklo', 'aria-label': 'Skok' }, 'Skok'), akcja = h('button', { type: 'button', class: 'su-akcja', hidden: true }), zaslona = h('div', { class: 'su-zaslona su-pelna' }, h('b', {}, 'Wchodzę do ucha…')), rada = h('p', { class: 'su-rada an-mleko', hidden: true });
  root.append(plotno); el.append(root); const S = { wyb: null, etyk: null, nr: 0, m: MIEJSCA[0], hist: [], jezyk: o.jezyk || 'pl', prz: null, zywy: true, ruszyl: false };
  const urz = () => { const w = root.clientWidth, H = root.clientHeight; return w < 700 || H < 480 ? 'telefon' : w < 1000 || (w < 1400 && H < 1000) || dotyk ? 'tablet' : 'komputer'; }, naz = q => K[q]?.pl;
  const uklad = () => { const u = urz(), c = root.classList; c.toggle('an-tel', u === 'telefon'); c.toggle('an-tab', u === 'tablet'); c.toggle('an-komp', u === 'komputer'); c.toggle('an-pion', root.clientHeight > root.clientWidth); c.toggle('su-niski', root.clientHeight < 480); c.toggle('su-dotyk', dotyk); };
  root.append(gora, miejsca, akcja, skok, galka, karta, rada, zaslona); uklad(); await new Promise(r => setTimeout(r, 30));
  const sw = await swiat(dane); if (!S.zywy) return null;
  const St = sterowanie(plotno, galka, skok, { zywy: () => S.zywy && !S.prz, orbita: () => !!S.m.orb || !!S.mapa, stuk: (x, y) => stuk(x, y), dotyk: () => { if (!S.ruszyl) { S.ruszyl = true; setTimeout(() => { rada.hidden = true; }, 2500); } } }), sr = { s: new THREE.Vector3() };
  sw.swiatlo = (kam, poz, dt, g) => { SW.uLampa.value.copy(kam.position); if (!S.m.orb) SW.uLampa.value.y += .55; else { const r = kam.position.distanceTo(poz); SW.uLampa.value.add(sr.s.set(r * .42, r * .62, 0).applyQuaternion(kam.quaternion)); SW.uLampM.value = 1.08 * (1 + 1.55 * r * r * .034); } /* z zewnątrz lampa oddala się razem z kamerą i świeci z góry i z boku */ if (S.m.orb) SW.uMask.value.set(0, -99, 0); else SW.uMask.value.copy(poz).y -= g.pod || 0; SW.uCien.value = .55 * Math.exp(-(g.pod || 0) * .8); };
  const L = petla({ plotno, swiat: sw, we: St.we, urz: urz(), reczny: o.reczny, zrzuty: o.zrzuty, po: dt => { zsun(dt); if (S.mapa) { lotO(dt); return mp.klatka(dt); } N.klatka(dt); pilnuj(dt); if (mp && !S.m.orb) mp.zapisz(tuStoi()); } });
  const pr = e => { const b = root.getBoundingClientRect(), r = e.getBoundingClientRect(); return { x: r.left - b.left, y: r.top - b.top, w: r.width, h: r.height }; };
  /** miejsce na ekranie, które zajmuje maskotka: nazwy je omijają */
  const mA = new THREE.Vector3(), pluszak = () => { if (S.m.orb || !L.mask.obj.parent.visible) return []; const W = plotno.clientWidth, H = plotno.clientHeight, p = y => { mA.copy(L.poz); mA.y += y; const z = -mA.clone().applyMatrix4(L.kam.matrixWorldInverse).z; mA.project(L.kam); return [(mA.x + 1) / 2 * W, (1 - mA.y) / 2 * H, z]; }, a = p(0), b = p(1.16), h_ = Math.max(24, Math.hypot(a[0] - b[0], a[1] - b[1]), H * .5 / Math.max(.3, a[2])); return a[2] < .4 || h_ > H * .8 ? [] : [{ m: 1, x: (a[0] + b[0]) / 2 - h_ * .52, y: (a[1] + b[1]) / 2 - h_ * .56, w: h_ * 1.04, h: h_ * 1.12 }]; };
  /** pasek miejsc: ani nazwa, ani kropka (k) nie stają tuż przy nim */
  const zOdstepem = (r, z) => ({ x: r.x, y: r.y - z, w: r.w, h: r.h + 2 * z, k: 1 });
  const N = napisy({ el: root, L, dane, urz, jezyk: () => S.jezyk, wyb: () => S.wyb, duch: id => S.m.p !== 'v' && sw.maDucha(id), za: () => S.za || [], zajete: () => [...pluszak(), ...[...root.querySelectorAll('.su-przelacz')].filter(e => e.offsetWidth).map(e => ({ ...pr(e), k: 1 })), /* przełącznik „w środku / z zewnątrz”: ani nazwa, ani kropka pod nim nie stają (k) */ ...(karta.classList.contains('an-jest') ? [pr(karta)] : []), ...(akcja.hidden ? [] : [pr(akcja)]), zOdstepem(pr(miejsca), 8), ...(skok.offsetWidth ? [pr(skok)] : []), ...(rada.hidden ? [] : [pr(rada)]), ...[...gora.children].filter(e => !e.classList.contains('an-rozporka')).map(pr)],
    przeslona: (() => { const R = new THREE.Raycaster(); return (q, D, dl) => { R.set(L.kam.position, D); const t = R.intersectObjects(sw.zewn, false)[0]; return !t || t.distance >= dl - .3; }; })() }); root.insertBefore(root.querySelector('.su-napisy'), gora);

  // ——— miejsca ———
  const guziki = MIEJSCA.map(m => h('button', { type: 'button', role: 'radio', 'data-m': m.id, onclick: () => { wybierz(null); if (S.mapa) naStacje(m.id); else idz(m.id); } }, m.n)); miejsca.append(h('div', { class: 'su-miejsca-rz an-szklo' }, guziki));
  const porada = m => (m.orb ? (dotyk ? 'Przeciągnij, żeby obrócić. Dwa palce przybliżają.' : 'Przeciągnij, żeby obrócić. Kółko przybliża.') : dotyk ? 'Lewy kciuk chodzi, prawy rozgląda się. Dotknij struktury, żeby zobaczyć jej nazwę.' : 'Chodzenie: WASD albo strzałki, skok: spacja, rozglądanie: przeciąganie myszą. Kliknij strukturę, żeby zobaczyć jej nazwę.');
  /** pasek, który się nie mieści (telefon), przesuwa się tak, żeby zaznaczone miejsce było na środku; rusza się tylko sam pasek.
   *  Ruch liczymy sami: płynne przewijanie przeglądarki przy wolnym rysowaniu 3D potrafi w ogóle nie ruszyć i pasek zostaje na poprzednim miejscu. */
  let ruch = 0;
  function przewin(plynnie = true) {
    const b = guziki.find(q => q.getAttribute('aria-checked') === 'true'); cancelAnimationFrame(ruch); if (!b || miejsca.scrollWidth <= miejsca.clientWidth) return;
    const q = b.getBoundingClientRect(), r = miejsca.getBoundingClientRect(), od = miejsca.scrollLeft, cel = Math.max(0, Math.min(miejsca.scrollWidth - miejsca.clientWidth, od + q.left - r.left - (r.width - q.width) / 2));
    if (!plynnie || bez) { miejsca.scrollLeft = cel; return; }
    const t0 = performance.now(), krok = () => { const t = Math.min(1, (performance.now() - t0) / 320); miejsca.scrollLeft = od + (cel - od) * t * (2 - t); if (t < 1) ruch = requestAnimationFrame(krok); }; ruch = requestAnimationFrame(krok);
  }
  const zaznaczM = id => { for (const b of guziki) b.setAttribute('aria-checked', String(b.dataset.m === id)); przewin(); };
  function ustMiejsce(m) { if (S.m === m && S.byl) return; S.m = m; rada.textContent = porada(m); S.byl = true; root.classList.toggle('su-orbita', !!m.orb); zaznaczM(m.id); rysGore(); }
  let kier = ''; function rysGore() { gora.replaceChildren(guzik('wroc', '', () => cofnij() || na.wyjscie?.(), { 'aria-label': 'Wróć do atlasu' }), h('div', { class: 'an-tytul' }, h('h2', { class: !S.mapa && S.m.t.length > 16 ? 'an-dlugi' : null }, S.mapa ? 'Ucho z zewnątrz' : S.m.t), h('p', { class: 'an-pol' }, S.mapa ? 'jesteś tu: ' + miejsceMapy().n.toLowerCase() : 'ucho prawe', h('span', { class: 'su-kier' }, S.mapa ? '' : kier))), guzik('jezyk', urz() === 'telefon' ? '' : 'Łacina', () => { S.jezyk = S.jezyk === 'la' ? 'pl' : 'la'; rysGore(); N.odswiez(); }, { 'aria-pressed': String(S.jezyk === 'la'), 'aria-label': 'Nazwy łacińskie' })); }
  /** ustawia pomieszczenie bez przejścia; m.x można podmienić (inne miejsce w tej samej sali) */
  const ciemne = new THREE.Color('#1b1210'), noc = () => !!root.closest('.an-noc'), tla = {}, tlo = n => (tla[n] ||= (() => { const c = document.createElement('canvas'); c.width = c.height = 256; const x = c.getContext('2d'), g = x.createRadialGradient(118, 104, 10, 128, 128, 182); (n ? ['#3A2470', '#21133F', '#110926'] : ['#f4effb', '#e6def3', '#cdbfe3']).forEach((k, i) => g.addColorStop(i / 2, k)); x.fillStyle = g; x.fillRect(0, 0, 256, 256); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; })());
  const waski = m => (root.clientHeight > root.clientWidth ? m.wasko : root.clientHeight < 480 ? m.niski : null) || {};      // poprawki ujęcia: ekran w pionie, niski ekran
  function postaw(m, x = waski(m).x ?? m.x, k = waski(m).k ?? m.k, pit = waski(m).pit ?? m.pit) { sw.pokaz(m.p); sw.otwarty(m.otw); N.ustWidok(m.otw ? 2 : 1); const nc = !!m.orb && noc(); L.sc.background = m.orb ? tlo(nc ? 1 : 0) : ciemne; root.classList.toggle('su-noc', nc); N.ustPokoj(m.p); if (m.orb) L.orbita({ ...m.orb, cel: ww(m.orb.cel, 'l'), r: m.orb.r / SKALA.l, min: m.orb.min / SKALA.l, max: m.orb.max / SKALA.l }); else L.postaw(ww(x, m.p), k, pit ?? .15, m.p); ustMiejsce(m); S.skad = x; L.S.t && L.krok(.001); }
  /** krótkie zaciemnienie z nazwą miejsca, w środku f() */
  function zgas(t, f) { S.prz = true; St.zer(); akcja.hidden = true; zaslona.firstChild.textContent = t; zaslona.classList.add('w'); const c = bez ? 0 : 260; return new Promise(r => setTimeout(() => { f(); setTimeout(() => { zaslona.classList.remove('w'); S.prz = false; r(); }, bez ? 60 : 420); }, c)); }
  async function idz(id, x, k, pit) { const m = MIEJSCA.find(q => q.id === id); if (!m || S.prz) return; if (x === undefined && m === S.m && !m.orb) return postaw(m); const byl = S.wyb && !widoczneTu(S.wyb, m); if (byl) wybierz(null); await zgas(m.t, () => postaw(m, x, k, pit)); }
  const widoczneTu = (id, m) => dane.napisy.some(q => q.i === id && (q.p === m.p || q.p === 'z'));
  function przejdz(q) { if (S.prz || L.S.lot) return; S.prz = true; St.zer(); akcja.hidden = true; const m = MIEJSCA.find(x => x.id === q.do); L.skocz(ww(q.cel, S.m.p), bez ? .05 : .75, () => { S.prz = false; if (S.wyb && !widoczneTu(S.wyb, m)) wybierz(null); zgas(m.t, () => (q.k == null ? postaw(m, q.x) : postaw(m, q.x, q.k, q.pit ?? m.pit))); }); }
  // co chwilę: w którym miejscu jesteśmy, dokąd patrzymy, czy jest obok przejście
  let cz = 0; const mm = [0, 0, 0]; function pilnuj(dt) {
    if (S.blisko && Math.hypot(St.we.x, St.we.y) > .3) { S.blisko = false; L.c.zoom = 3.4; } if ((cz += dt) < .15 || S.prz) return; cz = 0; if (S.m.orb) { ustAkcje({ n: 'Wróć do przedsionka', f: () => idz('przedsionek') }); if (kier) { kier = ''; gora.querySelector('.su-kier').textContent = ''; } return; } L.poz.toArray(mm); for (let i = 0; i < 3; i++) mm[i] *= SKALA[S.m.p];
    if (S.m.p === 'j') { const s = mm[0] < -4.4 && mm[1] > 3.2; ustMiejsce(MIEJSCA[s ? 2 : S.m.id === 'sutkowa' && mm[1] > 3.2 ? 2 : 1]); }
    const y = kat(L.c.yaw), p = L.c.pit, k = ', patrzysz ' + (p > .95 ? 'w dół' : p < -.8 ? 'w górę' : Math.abs(y) < PI / 4 ? 'przyśrodkowo' : Math.abs(y) > .75 * PI ? 'w bok' : y > 0 ? 'do przodu' : 'do tyłu'); if (k !== kier) { kier = k; const e = gora.querySelector('.su-kier'); if (e) e.textContent = k; }
    let naj = null, bd = 1e9; for (const q of PRZEJSCIA) { if (q.z !== S.m.id || (q.poRuchu && S.skad && Math.hypot(mm[0] - S.skad[0], mm[2] - S.skad[2]) < .6)) continue; const d = Math.hypot(...q.w.map((x, i) => (x - mm[i]) * (i === 1 ? .6 : 1))); if (d > q.r) continue; const oc = d + (q.patrz == null ? 0 : 1.3 * Math.abs(kat(y - q.patrz))); if (oc < bd) { bd = oc; naj = q; } } ustAkcje(naj && { n: naj.n, f: () => przejdz(naj) });
  }
  function ustAkcje(q) { if (akcja.dataset.n === (q?.n || '') && akcja.hidden === !q) return; akcja.dataset.n = q?.n || ''; akcja.hidden = !q; if (q) { akcja.replaceChildren(h('span', {}, q.n), ik('dalej')); akcja.onclick = () => { wybierz(null); q.f(); }; } }

  // ——— ucho z zewnątrz: przełącznik przy mapce miejsc (mapa.js) ———
  let mp = null; const przel = h('div', { class: 'su-przelacz an-szklo', role: 'radiogroup', 'aria-label': 'Ucho w środku albo z zewnątrz' }, [['w środku', false], ['z zewnątrz', true]].map(([n, z]) => h('button', { type: 'button', role: 'radio', 'aria-checked': String(!z), onclick: () => (z ? zZewnatrz() : wSrodku()) }, n)));
  const srodekM = m => (m.orb ? m.orb.cel : m.x), miejsceMapy = () => MIEJSCA.find(m => m.id === S.cel) || S.m, ustPrzel = () => { [...przel.children].forEach((b, i) => b.setAttribute('aria-checked', String(!!i === !!S.mapa))); root.classList.toggle('su-mapa', !!S.mapa); };
  /** gdzie stoi wędrowiec, w milimetrach ucha */
  function tuStoi() { return S.m.orb ? S.m.orb.cel : [0, 1, 2].map(i => L.poz.getComponent(i) * SKALA[S.m.p] + (i === 1 ? .45 * SKALA[S.m.p] : 0)); }
  const spij = ms => new Promise(r => setTimeout(r, ms));
  /** odsuwa się od miejsca, w którym stoi wędrowiec, aż widać całe ucho; stan spaceru zostaje nietknięty */
  function zZewnatrz(szybko) {
    if (S.mapa || S.prz || L.S.lot || !mp) return; wybierz(null); St.zer(); const t = tuStoi(), K_ = q => q.map(v => v * mp.SK); S.mapa = { orb: L.S.orbita, tlo: L.sc.background, klasa: root.classList.contains('su-orbita') }; S.cel = null; sw.g.visible = false; root.classList.add('su-orbita'); root.classList.toggle('su-noc', noc()); L.sc.background = tlo(noc() ? 1 : 0);
    mp.pokaz(true, t); L.orbita({ ...KADR, cel: K_(KADR.cel) }); if (!szybko && !bez) { const z = L.S.orbita; z.r = 7; z.cel.set(...K_(t)); S.mapa.lot = { t: 0, T: 1.15, r: [7, KADR.r], a: z.cel.clone(), b: z.cel.clone().set(...K_(KADR.cel)) }; } ustPrzel(); rysGore(); zaznaczM(S.m.id); rada.hidden = true; ustAkcje({ n: 'Wejdź tutaj', f: wSrodku });
  }
  /** dolot i wlot: kamera jedzie między ikonką a całym uchem; palec go przerywa */
  function lotO(dt) { const q = S.mapa.lot, z = L.S.orbita, w = St.we; if (!q || !z) return; if (!S.prz && (w.dx || w.dy || w.zoom || w.szczyp)) { S.mapa.lot = null; return; } q.t = Math.min(1, q.t + dt / q.T); const e = q.t * q.t * (3 - 2 * q.t); z.r = Math.exp(Math.log(q.r[0]) + (Math.log(q.r[1]) - Math.log(q.r[0])) * e); z.cel.lerpVectors(q.a, q.b, e); if (q.t >= 1) S.mapa.lot = null; }
  /** wędrowiec przenosi się na mapce do wybranej stacji; do środka wchodzi się dopiero przełącznikiem albo przyciskiem */
  function naStacje(id) { const m = MIEJSCA.find(q => q.id === id); if (!m || !S.mapa) return; S.cel = id === S.m.id ? null : id; mp.przenies(id === S.m.id ? tuStoi() : srodekM(m), bez); zaznaczM(id); rysGore(); }
  /** kamera wlatuje w miejsce ikonki i spacer rusza dokładnie tam, gdzie stanął (albo z wybranej stacji) */
  async function wSrodku() {
    if (!S.mapa || S.prz) return; S.prz = true; ustAkcje(null); const o_ = L.S.orbita; if (!bez && o_) { S.mapa.lot = { t: 0, T: .62, r: [o_.r, 3.4], a: o_.cel.clone(), b: o_.cel.clone().set(...mp.poz.toArray().map(v => v * mp.SK)) }; if (!o.reczny) await spij(640); } if (!S.zywy) return; const q = S.mapa, m = MIEJSCA.find(x => x.id === S.cel); S.prz = false;
    await zgas((m || S.m).t, () => { S.mapa = null; S.cel = null; mp.pokaz(false); sw.g.visible = true; root.classList.toggle('su-orbita', q.klasa); root.classList.toggle('su-noc', q.klasa && noc()); L.sc.background = q.tlo; L.orbita(null); if (q.orb) L.S.orbita = q.orb; ustPrzel(); if (m) postaw(m); else { zaznaczM(S.m.id); rysGore(); } });
  }

  // ——— wybór i karta ———
  /** na telefonie górę zajmują przyciski i karta, więc środek obrazu zsuwa się na wolne miejsce */
  let zs = 0; function zsun(dt) { const W = plotno.clientWidth, H = plotno.clientHeight, cel = urz() === 'telefon' ? Math.round(H * (S.wyb ? .17 : .045)) : 0; if (Math.abs(zs - cel) < .5 && zs === cel) { if (zs && (L.kam.view?.fullHeight !== H || L.kam.view?.fullWidth !== W)) L.kam.setViewOffset(W, H, 0, -zs, W, H); return; } zs += (cel - zs) * Math.min(1, dt * 9); if (Math.abs(zs - cel) < .5) zs = cel; if (zs) L.kam.setViewOffset(W, H, 0, -zs, W, H); else L.kam.clearViewOffset(); }
  /** dwa stuknięcia w puste tło przy oglądaniu bez maskotki: z powrotem ujęcie tego miejsca */
  function dwaWTlo(x, y) { const t = St.we.czasStuku ?? performance.now(), q = S.tlo; if (q && t - q.t < 350 && Math.hypot(q.x - x, q.y - y) < 32) { S.tlo = null; L.prosto(); } else S.tlo = { t, x, y }; }
  function stuk(x, y) { if (S.prz) return; if (S.mapa) { const m = mp.pod(x, y); if (m) naStacje(m); else dwaWTlo(x, y); return; } const n = N.pod(x, y); if (n) return wybierz(n); const e = sw.wskaz(L.ren, L.sc, L.kam, x, y, plotno.clientWidth, plotno.clientHeight, dotyk ? 13 : 7); L.ren.render(L.sc, L.kam); if (!e.length) { if (S.m.orb) dwaWTlo(x, y); return wybierz(null); } const ten = S.etyk === e && S.wyb === e[S.nr]; wybierz(e[S.nr = ten ? (S.nr + 1) % e.length : 0], e); }
  /** pokazuje kartę i podświetla strukturę; e – etykieta dotkniętego miejsca (co jeszcze tu jest) */
  function wybierz(id, e) {
    if (id && !K[id]) return; S.etyk = e || null; if (!e) S.nr = 0; if (id && S.wyb && S.wyb !== id) { S.hist.push(S.wyb); if (S.hist.length > 12) S.hist.shift(); } else if (!id) S.hist.length = 0; S.wyb = id; const k = id && K[id], za = k ? [...(k.za || [])] : []; const ukryte = id && dane.etykiety.some(x => x[0] === id) && !za.length ? [id] : [];
    S.za = za.filter(x => dane.napisy.some(q => q.i === x && 'zlv'.includes(q.p))); sw.zaznacz(id ? [id] : [], [...za, ...ukryte]); if (S.m.orb) sw.duchy.visible = false; root.classList.toggle('an-z-karta', !!id); karta.classList.toggle('an-jest', !!id); przewin(); /* w niskim oknie karta zwęża pasek */ if (id) rysKarte(id, e); N.ustPokoj(S.m.p); L.S.t && !L.S.lot && o.reczny && L.krok(.001);
  }
  function rysKarte(id, e) {
    const k = K[id], jest = x => K[x] && !K[x].tylko, od = x => jest(x) ? { t: Wielka(K[x].pl), id: x } : Wielka(naz(x)), W = [], wsz = L_ => L_.map(od);
    if (k.za) W.push({ znak: 'trasa', tytul: 'Za ścianą', lista: wsz(k.za), otwarte: true }); if (k.czyn) W.push({ znak: 'ruch', tytul: 'Czynność', zdanie: k.czyn }); if (k.zam) W.push({ znak: 'czesci', tytul: 'Co je zamyka', lista: wsz(k.zam), otwarte: true }); if (k.lacz) W.push({ znak: 'galaz', tytul: 'Łączy się z', lista: wsz(k.lacz), otwarte: true });
    if (k.r) W.push({ znak: 'nalezy', tytul: 'Należy do', lista: [od(k.r)], otwarte: true }); if (k.cz) W.push({ znak: 'czesci', tytul: id.startsWith('sciana-') ? 'Na tej ścianie' : 'Części', zdanie: null, lista: wsz(k.cz), otwarte: !k.za || k.cz.length < 5 }); const tu = (e || []).filter(x => x !== id && x !== k.r && !(k.cz || []).includes(x)); if (tu.length) W.push({ znak: 'nalezy', tytul: 'W tym miejscu także', lista: wsz(tu), otwarte: true });
    if (k.wym) W.push({ znak: 'nalezy', tytul: 'Wymiary', zdanie: k.wym }); const g = gdzie(id), tuJest = g && g.p === S.m.p && ((e || []).includes(id) || widacStad(id, true)), pz = g && !tuJest ? [h('button', { type: 'button', class: 'an-przejscie', onclick: () => pokaz(id) }, ik('dalej'), g.m === S.m ? 'Pokaż mi to' : `Przenieś mnie: ${g.m.n.toLowerCase()}`)] : [];
    rysujKarte(karta, { tytul: Wielka(k.pl), la: k.la || '', wiersze: W, zrodlo: k.s }, { zamknij: () => wybierz(null), dalej: x => wybierz(x), przyciski: pz }); karta.querySelector('.an-tresc').scrollTop = 0;
  }
  /** najlepsze miejsce napisu struktury: tu, gdzie jesteśmy, a jak nie – w innym pomieszczeniu */
  function gdzie(id) { const kol = [S.m.p, 'j', 'v', 'p', 'l'], L_ = dane.napisy.filter(q => q.i === id && q.p !== 'z'); if (!L_.length) return null; const wd = S.m.otw ? 2 : 1, q = kol.map(p => L_.find(x => x.p === p && (!x.z || x.z === wd)) || L_.find(x => x.p === p)).find(Boolean); return { ...q, m: q.p === 'l' ? MIEJSCA[q.z === 2 ? 5 : 4] : MIEJSCA.find(m => m.p === q.p && (q.p !== 'j' || (m.id === 'sutkowa') === (q.x[0] < -4 && q.x[1] > 3.2))) }; }
  const wA = new THREE.Vector3(), wB = new THREE.Vector3(); /** czy strukturę widać stąd; duch: liczy się też prześwitywanie przez ścianę */
  function widacStad(id, duch) { const q = N.N.find(q => q.i === id && N.tu(q)); if (!q) return false; if (S.m.orb) return true; wA.copy(q.v).project(L.kam); if (wA.z > 1 || Math.abs(wA.x) > .9 || Math.abs(wA.y) > .85) return false; wB.copy(q.v).sub(L.kam.position); const d = wB.length(); return (duch && d < 9 && S.m.p !== 'v' && sw.maDucha(id)) || L.FZ.droga(L.g, L.kam.position, wB.divideScalar(d), d + .3, 0) >= d - zapas(q); }
  /** staje tam, skąd strukturę widać, i patrzy na nią */
  function pokaz(id) {
    const g = gdzie(id); if (!g) return false; wybierz(id); const q = N.N.find(x => x.i === id && x.p === g.p && x.z === g.z); if (g.m.orb) { const obr = () => { wybierz(id); if (g.k) L.obroc(...g.k); }; if (S.m !== g.m) return idz(g.m.id).then(() => { obr(); return true; }); obr(); return true; }
    const o_ = q.o || g.m.x, k = q.x.map((v, i) => v - o_[i] - (i === 1 ? 1.1 * SKALA[g.p] : 0)), kat_ = Math.atan2(k[0], -k[2]), pit = Math.max(-1.1, Math.min(.95, -Math.atan2(k[1], Math.hypot(k[0], k[2]))));
    return idz(g.m.id, o_, kat_, pit).then(async () => { wybierz(id); for (let i = 0; i < 24; i++) await klatkaNa(.02); if (q.b || !widacStad(id)) { L.c.zoom = .5; S.blisko = true; for (let i = 0; i < 16; i++) await klatkaNa(.02); } if (S.wyb === id) rysKarte(id, S.etyk); return widacStad(id, true); });                  // gdy ściana zasłania zza pleców maskotki, patrzymy jej oczami, aż ruszy
  }
  const klatkaNa = dt => (o.reczny ? L.krok(dt) : new Promise(r => requestAnimationFrame(r)));
  function cofnij() { if (S.mapa) { wSrodku(); return true; } if (S.wyb) { const p = S.hist.pop(); if (p) { S.wyb = null; wybierz(p); } else wybierz(null); return true; } return false; }
  const klaw = e => { if (!S.zywy || e.defaultPrevented) return; if (e.key === 'Escape') { if (cofnij()) e.preventDefault(); else if (na.wyjscie) { na.wyjscie(); e.preventDefault(); } } else if ((e.key === 'e' || e.key === 'E' || e.key === 'Enter') && !akcja.hidden && (e.key !== 'Enter' || e.target === plotno)) { akcja.click(); e.preventDefault(); } }; document.addEventListener('keydown', klaw);
  const RO = new ResizeObserver(() => { uklad(); rysGore(); przewin(false); N.odswiez(); }); RO.observe(root);

  if (dane.mapa) { mp = await mapa({ root, L, dane: dane.mapa, noc, stacje: MIEJSCA.map(m => ({ id: m.id, n: m.t, x: srodekM(m) })), wybrano: naStacje }); if (!S.zywy) return null; root.append(przel); }
  ustMiejsce(MIEJSCA[0]); postaw(MIEJSCA[0]); await L.ren.compileAsync(L.sc, L.kam).catch(() => { }); L.krok(.001); L.budz();
  rada.textContent = porada(MIEJSCA[0]); rada.hidden = false; setTimeout(() => { rada.hidden = true; }, 14000); zaslona.classList.remove('su-pelna'); plotno.focus({ preventScroll: true });
  if (mp && !o.struktura && !o.reczny && !bylWlot) { bylWlot = true; zZewnatrz(true); (async () => { await spij(bez ? 1400 : 2300); if (S.zywy && S.mapa && !S.ruszyl && !S.cel) wSrodku(); })(); }                                      // pierwsze wejście: przez chwilę widać całe ucho z ikonką u wejścia do przewodu, potem wlot
  const api = { zZewnatrz, wSrodku, naStacje, get mp() { return mp; }, we: St.we, SKALA, L, S, N, sw, idz, pokaz, wybierz, cofnij, stuk, MIEJSCA, PRZEJSCIA, K, dane, root, pauza: v => L.pauza(v), zwolnij() { if (!S.zywy) return; S.zywy = false; document.removeEventListener('keydown', klaw); RO.disconnect(); St.zwolnij(); L.zwolnij(); N.zwolnij(); mp?.zwolnij(); root.remove(); } };
  if (o.struktura && K[o.struktura]) await pokaz(o.struktura); return api;
}
