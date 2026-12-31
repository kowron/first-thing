// KARTKA (w plikach schematów: R) – pole rysunku 1280 × 800, na którym autor kładzie nici, kształty, znaki i napisy.
// Każda rzecz z polem „cel” (identyfikator z rejestru) sama staje się wybieralna: ma pole dotyku, cichnie z resztą i ożywa razem ze swoimi nićmi.
// Lista poleceń z przykładami: BRIEF_SCHEMAT.md.
import { Nici, el, kl, krzywa, sciezka, styczna } from './nici.js';
import { Rury } from './rury.js';
import * as Z from './znaki.js';
import { rysujPlytke, podpisyPlytki, zamk, granice, malowana } from './plytki.js';
import { wzorniki } from './wzorniki.js';

let egz = 0;
const lista = x => (x == null ? [] : [].concat(x));
/** nazwa w najwyżej dwóch wierszach, możliwie równych; | łamie tam, gdzie chce autor; skrót „n.” nie zostaje na końcu wiersza, dzielenie przy łączniku dopiero wtedy, gdy przy odstępie się nie mieści */
export function naWiersze(t, szer) {
  if (t.includes('|')) return t.split('|'); if (t.length <= szer) return [t]; const u = t.replace(/(^| )(nn?|gg?|mm?|zww?|tt?|żż?)\. /g, '$1$2.\u00a0').replace(/ ([IVX]+)$/, '\u00a0$1'), W = [];
  for (let i = 1; i < u.length; i++) if (u[i] === ' ') W.push([u.slice(0, i), u.slice(i + 1), 0]); else if (u[i] === '-') W.push([u.slice(0, i + 1), u.slice(i + 1), 1]); if (!W.length) return [u];
  const dl = q => Math.max(q[0].length, q[1].length), ocena = q => dl(q) + (dl(q) > szer ? 100 : 0) + q[2] * 40; return W.sort((a, b) => ocena(a) - ocena(b))[0].slice(0, 2);
}

export class Kartka {
  /** host – element HTML; spec – opis schematu; pole – [x, y, szerokość, wysokość] rysunku */
  constructor(host, spec, { pole = spec.pole || [0, 0, 1280, 800], etykieta } = {}) {
    wzorniki(); this.spec = spec; this.pole = pole; this.nr = ++egz; this.el = el; this.krzywa = krzywa; this.sciezka = sciezka; this.zamk = zamk;
    const s = this.svg = el('svg', { viewBox: pole.join(' '), class: 'rys', preserveAspectRatio: 'xMidYMid meet', role: 'group', 'aria-label': etykieta || spec.tytul }, host);
    this.defs = el('defs', {}, s);
    /* warstwy od spodu: tło (kości, narządy) · spód (tył pierścieni, jądra, z których wychodzą nici) · nici · wierzch (znaki, zwoje) · napisy */
    for (const w of ['tlo', 'spod', 'splot', 'wierzch', 'napisy']) this[w] = el('g', { class: 'w-' + w }, s);
    this.zestawy = []; this.nitki = []; this.grupyCeli = new Map(); this.zwiazki = new Map(); this.przy = new Map();
  }
  /* R.P – polecenia powłoki (UMOWA_SCHEMATY.md, p. 4): zdjęcie sceny 3D, otwarcie innego schematu; w miniaturze jest samo zdjęcie */
  /** własny identyfikator we wzornikach (maska, przycięcie): zawsze niepowtarzalny */
  id(n) { return `${this.spec.id}-${n}-${this.nr}`; }

  // ——— nici ———
  /** nici w pęczkach: { szer, przerwa, odcinki, nici } – patrz nici.js */
  nici(o) { return this.zestawNa(new Nici(o)); }
  /** naczynia z objętością: { odcinki } – patrz rury.js */
  rury(o) { return this.zestawNa(new Rury(o)); }
  zestawNa(S) { S.rysuj(this.splot); this.zestawy.push(S); this.S ||= S; for (const id in S.o.odcinki) { const q = S.o.odcinki[id]; if (q.cel) this.zwiaz(q.cel, { odcinek: id }); } return S; }
  /** pojedyncza nić poza pęczkami. gdzie – punkty [[x,y]…] albo ścieżka 'M…'. przerywana – odcinek za zwojem. po – której nici jest dalszym ciągiem (id, cel albo skr; można kilka): cichnie i szarzeje razem z nią */
  nitka(gdzie, ton, { cel, po, przerywana = false, szer = 4.1, poziom, w = this.splot } = {}) {
    const d = typeof gdzie === 'string' ? gdzie : sciezka(krzywa(gdzie, 4)), g = el('g', { class: `nic nitka ton-${ton}${przerywana ? ' zazwojowe' : ''}${poziom > 1 ? ' szcz-nic' : ''}`, 'data-cel': cel }, w);
    if (!przerywana) el('path', { class: 'nb', d, 'stroke-width': szer + .5 }, g); const e = el('path', { class: 'ns', d, 'stroke-width': przerywana ? szer - .8 : szer - 1.1 }, g); if (!przerywana) el('path', { class: 'nj', d, 'stroke-width': szer * .27 }, g);
    const n = { id: 'nitka-' + this.nitki.length, cel, ton, E: [g], ec: [], po: lista(po), nitka: 1, szer, sciezka: e }; if (typeof gdzie !== 'string') n.P = krzywa(gdzie, 4); this.nitki.push(n); return g;
  }
  odcinek(id) { for (const S of this.zestawy) if (S.o.odcinki[id]) return S.o.odcinki[id]; return null; }
  zestaw(id) { return this.zestawy.find(S => S.o.odcinki[id]); }
  /** grupa pod nićmi warstwy war albo wyższej – na tętnicę, więzadło, kość między nićmi */
  podNicmi(war) { const g = el('g', {}); for (const S of this.zestawy) { const w = Object.keys(S.grupy).map(Number).sort((a, b) => a - b).find(x => x >= war); if (w != null) { S.grupy[w].before(g); return g; } } this.splot.append(g); return g; }

  // ——— cele ———
  /** mówi, które nici należą do struktury: odcinek – te, które przez niego biegną; nici – id, cel albo skr nici; t – gdzie na odcinku ciąć */
  zwiaz(id, { odcinek, nici, t } = {}) { let z = this.zwiazki.get(id); if (!z) this.zwiazki.set(id, z = { odc: new Set(), nici: new Set() }); for (const o of lista(odcinek)) z.odc.add(o); for (const n of lista(nici)) z.nici.add(n); if (t != null) z.t = t; return z; }
  /** grupa należąca do struktury; wszystko, co się do niej narysuje, wybiera tę strukturę. przy – ożywa tylko razem z podanymi strukturami (domyślnie: ze wszystkim, co ma z nią wspólne nici).
   *  tylko – ta grupa należy tylko do tych nici struktury (gruczoł łzowy do przywspółczulnych, śluzówka do czuciowych) */
  cel(id, { odcinek, nici, t, przy, tylko, w = 'napisy' } = {}) {
    if (odcinek || nici || t != null) this.zwiaz(id, { odcinek, nici, t }); if (przy) this.przy.set(id, new Set([...(this.przy.get(id) || []), ...lista(przy)]));
    const k = `${w} ${lista(tylko)} ${id}`; let g = this.grupyCeli.get(k); if (!g) { const pierwsza = ![...this.grupyCeli.keys()].some(x => x.endsWith(' ' + id)); g = el('g', { class: 'cel', 'data-cel': id, ...(pierwsza ? { tabindex: 0, role: 'button' } : { 'aria-hidden': 'true' }) }, this[w]); if (tylko) g.dataset.nici = lista(tylko).join(' '); this.grupyCeli.set(k, g); } return g;
  }
  gdzie(a, w) { return a.r || (a.cel ? this.cel(a.cel, { odcinek: a.odcinek, nici: a.nici, t: a.t, przy: a.przy, tylko: a.tylko, w }) : this[w]); }

  // ——— napisy ———
  /** napis; klasa: nap (nazwa celu), nap-la (łacina), nap-m (szczegół), 'nap-m ciemny', nap-os (wzdłuż nici), nap-cz (część rysunku). a: { cel, kot: 'middle'|'end', kat, wys, obrys, poziom: 2 – po wybraniu czegoś, do czego należy; 3 – tylko po wybraniu jej samej, przy: [cel], tylko: [nić], odcinek, nici } */
  napis(x, y, klasa, t, a = {}) {
    const { cel, kot, kat, wys, poziom, odcinek, nici, przy, tylko, t: ti, r, obrys, ...reszta } = a;
    return Z.napis(this.gdzie({ cel, odcinek, nici, przy, tylko, t: ti, r }, 'napisy'), x, y, klasa + (obrys ? ' obrys' : '') + (poziom > 1 ? ' szcz' : '') + (poziom > 2 ? ' swoj' : ''), t, kot, { wys, transform: kat ? `rotate(${kat} ${x} ${y})` : null, ...reszta });
  }
  /** nazwa biegnąca wzdłuż odcinka, jak nazwa rzeki na mapie. a: { cel, bok: −1 nad | 1 pod, odst, t: 0–1, dx, luk: true – litery idą po krzywej, klasa } */
  rzeka(odc, tekst, a = {}) {
    const S = this.zestaw(odc), { bok = -1, odst = bok < 0 ? 8 : 19, t = .5, dx = 0, klasa = 'nap-os', luk, poziom, obrys = true } = a, g = this.gdzie({ odcinek: odc, ...a }, 'napisy'), kl_ = `t ${klasa}${obrys ? ' obrys' : ''}${poziom > 1 ? ' szcz' : ''}`;
    if (luk) { const id = this.id('rzeka-' + odc); el('path', { id, d: S.wzdluz(odc, bok, odst), fill: 'none' }, this.defs); const e = el('text', { class: kl_, dx }, g); el('textPath', { href: '#' + id, startOffset: t * 100 + '%', 'text-anchor': 'middle' }, e).textContent = tekst; return e; }
    const q = S.o.odcinki[odc], A = q.P[0], B = q.P[q.P.length - 1], k = Math.round(Math.atan2(B[1] - A[1], B[0] - A[0]) * 1800 / Math.PI) / 10, m = S.punkt(odc, t, bok, odst); m.x += dx;
    const e = el('text', { x: m.x, y: m.y, 'text-anchor': 'middle', transform: `rotate(${k} ${m.x} ${m.y})`, class: kl_ }, g); e.textContent = tekst; return e;
  }
  /** nagłówki kolumn: [[x od, x do, tekst albo [wiersz, cel][], cel?, odcinki?]…] z kreskami między nimi */
  naglowki(y, L) {
    const lin = el('g', { class: 'linijka' }, this.napisy);
    L.forEach(([a, b, t, cel, odcinek], i) => { const x = (a + b) / 2, W = Array.isArray(t) ? t : [[t, cel, odcinek]]; W.forEach(([s, c, o], j) => this.napis(x, y + (W.length > 1 ? j * 21 - 16 : 0), 'nap-cz', s, { kot: 'middle', cel: c, odcinek: o, ...(c ? {} : { r: lin }) })); if (i) el('path', { d: `M${a} ${y - 14}V${y + 8}` }, lin); });
  }

  // ——— końce nici i znaki ———
  /** koniec nici: znak i nazwa. a: { odcinek, znak: 'krazek' | 'miesien' | 'skora' | 'gruczol' | 'staw' | 'zwoj', x, y, nazwa, la, opis, kot, nx, ny, skala, kat, poziom: 2 – sama nazwa dopiero po dotknięciu, tylko: [nić] }. Bez x, y znak siada na końcu odcinka. */
  koniec(id, a) {
    const S = a.odcinek && this.zestaw(a.odcinek), q = S && S.o.odcinki[a.odcinek], k = q ? q.P[q.P.length - 1] : [0, 0], { znak = 'krazek', x = k[0] + (a.kot ? 0 : { krazek: 5, miesien: 12, zwoj: 0 }[znak] ?? 16), y = k[1] } = a, g = this.cel(id, { odcinek: a.odcinek, nici: a.nici, tylko: a.tylko });
    if (znak === 'krazek') Z.krazek(g, x, y, q.N.map(n => n.ton).sort()); else this.znak(znak, x, y, { r: g, skala: a.skala, kat: a.kat, barwa: a.barwa });
    const nx = a.nx ?? x + (znak === 'krazek' ? 27 : znak === 'miesien' ? 28 : 24), ny = a.ny ?? y, sz = a.poziom > 1 ? ' szcz' : '';
    const dwa = [].concat(a.nazwa || '').length > 1 ? (a.opis || a.la ? 11 : 9) : 0; if (a.nazwa) Z.napis(g, nx, ny + (a.la ? -1 : a.opis ? -2 : a.ny == null ? 5 : 0) - dwa, (a.klasa || 'nap') + sz, a.nazwa, a.kot); const pod = dwa ? 16 - dwa : 0; if (a.la) Z.napis(g, nx, ny + 17 + pod, 'nap-la' + sz, a.la, a.kot); if (a.opis) Z.napis(g, nx, ny + 15 + pod, 'nap-m' + sz, a.opis, a.kot); return g;
  }
  znak(jaki, x, y, { r, skala, kat, barwa } = {}) { return { miesien: () => Z.wrzeciono(r, x, y, skala || .8, kat ?? 90), skora: () => Z.platek(r, x, y, skala || .86, kat || 0), gruczol: () => Z.kropla(r, x, y, skala || .82), staw: () => Z.staw(r, x, y, skala || .82, kat || 0), zwoj: () => Z.zwoj(r, x, y, skala || 14, barwa || 'zwoj') }[jaki](); }
  miesien(x, y, a = {}) { return this.znak('miesien', x, y, { ...a, r: this.gdzie(a, 'wierzch') }); }
  skora(x, y, a = {}) { return this.znak('skora', x, y, { ...a, r: this.gdzie(a, 'wierzch') }); }
  staw(x, y, a = {}) { return this.znak('staw', x, y, { ...a, r: this.gdzie(a, 'wierzch') }); }
  gruczol(x, y, a = {}) { return this.znak('gruczol', x, y, { ...a, r: this.gdzie(a, 'wierzch') }); }
  /** kula: zwój albo jądro. barwa: zwoj (ametyst), ruch, czucie, pw, ws. a: { cel, kr (krycie), sp (spłaszczenie), kat, w: 'spod' – pod nićmi } */
  zwoj(x, y, R, barwa = 'zwoj', a = {}) { return Z.zwoj(this.gdzie(a, a.w || 'wierzch'), x, y, R, barwa, a); }
  /** kolbka synapsy: ton jak przy nici; ciemna: true – hamuje */
  kolbka(x, y, kat, ton, a = {}) { return Z.kolbka(this.gdzie(a, 'wierzch'), x, y, kat, ton, a.ciemna, a.skala); }
  /** otwór kostny: nici przechodzą przez pierścień (tył pod nimi, przód nad nimi). a: { cel, odcinek, grub } */
  pierscien(x, y, kat, szer, a = {}) { return Z.pierscien(this.spod, this.gdzie(a, 'wierzch'), x, y, kat, szer, a.grub || 7); }
  /** pierścień na odcinku: miejsce, kąt i szerokość liczą się same */
  otwor(odc, t, a = {}) { const S = this.zestaw(odc), q = S.o.odcinki[odc], m = S.punkt(odc, t); return this.pierscien(m.x, m.y, m.k, q.szer * (q.ciasno || 1) + (a.luz ?? 8), { odcinek: odc, ...a }); }
  /** spis jąder obok rysunku (podpisy kul, nie legenda): [{ barwa, n, opis, cel, odcinek }] */
  spis(x, y, L, krok = 41) { L.forEach((q, i) => { const g = this.gdzie(q, 'napisy'), yy = y + i * krok; Z.zwoj(g, x, yy, 8.5, q.barwa, { sp: 1 }); Z.napis(g, x + 19, yy - 2, 'nap-m ciemny', q.n); if (q.opis) Z.napis(g, x + 19, yy + 14, 'nap-m', q.opis); }); }
  /** rdzeń kręgowy z boku: ametystowy słup z segmentami: [['C5', y, cel, odcinek]…] */
  slup({ x = 40, szer = 68, od = 76, doo = 720, segmenty = [], luki = true }) {
    const a = x, b = x + szer, s = szer / 68, g = el('g', { filter: 'url(#sch-f-cien2)' }, this.wierzch), y0 = od + 16, y1 = doo - 16;
    el('path', { d: `M${a} ${y0}C${a} ${od} ${b} ${od} ${b} ${y0}L${b} ${y1}C${b} ${doo} ${a} ${doo} ${a} ${y1}Z`, fill: 'url(#sch-g-ametyst)' }, g); el('path', { d: `M${a + 18 * s} ${od + 12}C${a + 24 * s} ${od + 8} ${a + 32 * s} ${od + 8} ${a + 34 * s} ${od + 14}L${a + 34 * s} ${doo - 14}C${a + 32 * s} ${doo - 8} ${a + 22 * s} ${doo - 8} ${a + 18 * s} ${doo - 14}Z`, fill: '#fff', opacity: .16 }, g);
    segmenty.forEach(([n, y, cel, odcinek], i) => { if (luki && i) el('path', { d: `M${a + 1} ${(segmenty[i - 1][1] + y) / 2}q${szer / 2 - 1} 9 ${szer - 2} 0`, stroke: '#fff', 'stroke-opacity': .45, fill: 'none', 'stroke-width': 1.2 }, this.wierzch); const q = cel ? this.cel(cel, { odcinek, t: .4 }) : el('g', {}, this.napisy); q.classList.add(kl('korzen')); el('rect', { x: a - 6, y: y - 26, width: szer + 12, height: 52, class: 'traf' }, q); Z.segment(q, a + szer / 2 - 4, y + 6, 'nap-kor', n); });
  }

  // ——— kształty tła ———
  sciezkaKsztaltu(k) { return typeof k === 'string' ? k : zamk(k); }
  /** porcelanowy kształt pod nićmi: kość, narząd, płat. a: { z: 'porcelana' | 'kosc', kr, obrys, linia, cel, w } */
  plyta(k, a = {}) { const d = this.sciezkaKsztaltu(k), { z = 'porcelana', kr, obrys = 3.2, linia = true } = a, r = this.gdzie(a, a.w || 'tlo'), g = el('g', { filter: 'url(#sch-f-cien2)', opacity: kr }, r); el('path', { d, class: z === 'kosc' ? 'tlo-plyta tlo-kosc' : 'tlo-plyta', fill: `url(#sch-g-${z === 'kosc' ? 'kosc' : 'porc'})`, stroke: '#fff', 'stroke-width': obrys, 'stroke-linejoin': 'round' }, g); if (linia) el('path', { d, class: 'tlo-obrys', fill: 'none', stroke: '#C2B0DE', 'stroke-width': 1 }, r); return g; }
  /** wgłębienie w kości: jama, zatoka, dół */
  wneka(k, a = {}) { return el('path', { d: this.sciezkaKsztaltu(k), class: 'tlo-wneka', fill: a.barwa || '#E1D5F1', filter: 'url(#sch-f-wglab)' }, this.gdzie(a, 'tlo')); }
  /** wyżłobiony kanał, którym biegną nici przez podane odcinki; przytnij – kształt kości, poza który nie wychodzi */
  kanal(ids, { szer = 106, przytnij, cel } = {}) {
    let kp = null; if (przytnij) { const id = this.id('kanal'); el('path', { d: this.sciezkaKsztaltu(przytnij) }, el('clipPath', { id }, this.defs)); kp = `url(#${id})`; }
    const P = this.zestaw(ids[0]).osDrogi(ids); return el('path', { d: P.map((p, i) => (i ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join(''), class: 'tlo-kanal', fill: 'none', stroke: '#D0C0E8', 'stroke-width': szer, 'stroke-linejoin': 'round', filter: 'url(#sch-f-wglab)', 'clip-path': kp }, this.gdzie({ cel }, 'tlo'));
  }
  /** cudzy nerw albo przewód: porcelanowa rurka */
  rurka(k, a = {}) { const d = typeof k === 'string' ? k : sciezka(krzywa(k, 6)), s = (a.szer || 17) / 17, g = el('g', { class: 'rurka' }, this.gdzie(a, a.w || 'tlo')); for (const [w, c] of [[17, '#A995CE'], [14.5, '#E6DDF3'], [5, '#FFFFFF']]) el('path', { d, fill: 'none', stroke: c, 'stroke-width': w * s, 'stroke-linecap': 'round', opacity: w < 6 ? .8 : 1, transform: w < 6 ? `translate(${-2 * s} ${-2 * s})` : null }, g); return g; }
  /** naczynie jako punkt orientacyjny: blada tętnica, na końcach rozpływa się w tle. P – punkty; a: { szer, napis, od: 0–1 gdzie napis, r: R.podNicmi(1), cel } */
  tetnica(P, { szer = 43, napis, od = .2, r, cel } = {}) {
    const g = el('g', { class: 'tetnica tlem' }, r || this.tlo), xs = P.map(p => p[0]), ys = P.map(p => p[1]), x0 = Math.min(...xs) - 6, x1 = Math.max(...xs) + 10, y0 = Math.min(...ys) - szer, y1 = Math.max(...ys) + szer, f = this.id('zanik'), m = this.id('maska'), k = szer / 43;
    el('linearGradient', { id: f, x1: 0, x2: 1 }, this.defs).innerHTML = [[0, 0], [.08, .12], [.3, 1], [.72, 1], [.93, .12], [1, 0]].map(([o, s]) => `<stop offset="${o}" stop-color="#fff" stop-opacity="${s}"/>`).join('');
    el('rect', { x: x0, y: y0, width: x1 - x0, height: y1 - y0, fill: `url(#${f})` }, el('mask', { id: m, maskUnits: 'userSpaceOnUse', x: x0, y: y0, width: x1 - x0, height: y1 - y0 }, this.defs));
    const d = gladka(P), h = el('g', { mask: `url(#${m})` }, g); for (const [w, c, o] of [[46, '#A94A5C', .22], [43, '#F3C9CE', .92], [30, '#F9DDE0', .9], [13, '#FFF4F4', .8]]) el('path', { d, fill: 'none', stroke: c, 'stroke-width': w * k, opacity: o, transform: w < 30 ? `translate(0 ${-6 * k})` : null }, h);
    if (napis) { const id = this.id('tet'); el('path', { id, d: gladka(P.map(([x, y]) => [x, y + 5])), fill: 'none' }, this.defs); const t = el('text', { class: 't nap-os naczynie' }, cel ? this.cel(cel) : g); el('textPath', { href: '#' + id, startOffset: od * 100 + '%' }, t).textContent = napis; } return g;
  }
  /** kropkowana linia pośrodkowa albo granica */
  linia(d, a = {}) { return el('path', { d, stroke: '#B9A6DA', 'stroke-width': 1.3, 'stroke-dasharray': '1 5', 'stroke-linecap': 'round', fill: 'none' }, this.gdzie(a, 'tlo')); }

  // ——— przekroje ———
  /** płytka przekroju na wprost. a: { x, y, skala, strona, drogi: ['droga-…'], ton, cele: true – pola do dotykania } */
  plytka(p, { x, y, skala = 1, r = this.tlo, cele = true, ...o }) { const g = el('g', { transform: `translate(${x} ${y}) scale(${skala})`, filter: malowana(p) || p.czesci?.some(c => malowana(c.p)) ? null : 'url(#sch-f-cien2)' }, r); rysujPlytke(g, p, { duzy: true, cele, ...o }); return g; }
  /** kolumna nazw z odnośnikami do płytki. a: jak w plytka() oraz { nx – x kolumny, yo – środek kolumny, krok, bez: [cel], tylko: [cel], dodaj: [{ n, cel, x, y, wazne }], szerokosc – ile znaków w wierszu }; kreska | w nazwie łamie wiersz */
  odnosniki(p, { x, y, skala = 1, nx, yo = y, krok = 38, wys = 296, dodaj = [], szerokosc = 26, wysWiersza = 15, r = this.napisy, pod = {}, lista: gotowa, lewo, blisko, ...o }) {
    const wiersze = t => naWiersze(t, szerokosc);
    const L = gotowa || [...podpisyPlytki(p, o), ...dodaj].sort((a, b) => a.y - b.y), z = lewo ? -1 : 1, kol = L.filter(q => !q.dol), dol = granice(p).y1 * skala, n = kol.length, W = kol.map(q => (q.wazne ? naWiersze(q.n, Math.min(szerokosc, 22)) : wiersze(q.n)));
    // odstępy równe, dopóki się mieszczą; dwa wiersze dostają tyle miejsca, ile potrzebują, a reszta się ściska
    const potrzeba = kol.slice(1).map((_, i) => (W[i].length + W[i + 1].length) / 2 * wysWiersza + 3), suma = s => potrzeba.reduce((a, b) => a + Math.max(b, s), 0); let sk = Math.min(krok, wys / n); while (sk > 14 && suma(sk) > wys * (n - 1) / n + .01) sk -= .5; const Y = []; for (let i = 0; i < n; i++) Y.push(i ? Y[i - 1] + Math.max(potrzeba[i - 1], sk) : yo - suma(sk) / 2);
    // blisko: nazwa staje na wysokości swojego miejsca, a tłok rozsuwa się w obie strony od środka grupy (kilka rysunków jeden pod drugim)
    if (blisko && n) { const d = i => (i ? Math.max(potrzeba[i - 1], Math.min(sk, blisko)) : 0), G = []; let s = 0; kol.forEach((q, i) => { s += d(i); G.push({ i: [i], p: [s], c: y + q.y * skala - s }); while (G.length > 1 && G.at(-1).c < G.at(-2).c) { const b = G.pop(), a = G.at(-1), m = a.i.length, k = b.i.length; a.c = (a.c * m + b.c * k) / (m + k); a.i.push(...b.i); a.p.push(...b.p); } }); const g0 = yo - wys / 2 + 8, g1 = yo + wys / 2 - 8; for (const g of G) g.i.forEach((i, j) => { Y[i] = g.c + g.p[j]; }); let t = g0; for (let i = 0; i < n; i++) { Y[i] = Math.max(Y[i], t); t = Y[i] + (i < n - 1 ? d(i + 1) : 0); } t = g1; for (let i = n - 1; i >= 0; i--) { Y[i] = Math.min(Y[i], t); t = Y[i] - d(i); } }
    const grupa = q => (q.cel ? el('g', { class: 'cel podpis' + (q.wazne ? ' wazny' : ''), 'data-cel': q.cel, tabindex: 0, role: 'button' }, r) : r); for (const q of L) if (q.przy) this.przy.set(q.cel, new Set(lista(q.przy)));
    for (const q of L) if (q.dol) { const g = grupa(q), px = x + q.x * skala, py = y + q.y * skala, ky = y + dol + 20; el('path', { d: `M${px} ${py}V${ky}`, class: 'odnosnik wazny' }, g); el('circle', { cx: px, cy: py, r: 3.6, class: 'kropka wazna' }, g); const e = Z.napis(g, Math.max(px, pod.min ?? 746), ky + 18, 'nap droga-n', q.n.split('|'), 'middle', { wys: wysWiersza + 3 }), b = pod.lewy == null ? null : e.getBBox(); const o = !b?.width ? 0 : b.x < pod.lewy ? pod.lewy - b.x : b.x + b.width > (pod.prawy ?? 1e9) ? pod.prawy - b.x - b.width : 0; if (o) for (const s of [e, ...e.children]) s.setAttribute('x', +s.getAttribute('x') + o); }
    kol.forEach((q, i) => { const g = grupa(q), px = x + q.x * skala, py = y + q.y * skala, ly = Y[i], w = W[i]; if (q.naglowek) { Z.napis(g, nx, ly + 5, 'nap nap-gl', w, lewo ? 'end' : null, { wys: wysWiersza }); return; } if (malowana(p) || p.czesci) el('path', { d: `M${px} ${py}L${nx - 16 * z} ${ly}H${nx - 8 * z}`, class: 'odnosnik-tlo' }, g); el('path', { d: `M${px} ${py}L${nx - 16 * z} ${ly}H${nx - 8 * z}`, class: 'odnosnik' + (q.wazne ? ' wazny' : '') }, g); el('circle', { cx: px, cy: py, r: q.wazne ? 3.6 : 2.8, class: 'kropka' + (q.wazne ? ' wazna' : '') }, g); Z.napis(g, nx, ly + (w.length > 1 ? -3 : 5), q.wazne ? 'nap droga-n' : 'nap-m ciemny', w, lewo ? 'end' : null, { wys: wysWiersza }); });
    return L;
  }

  // ——— kto do kogo należy (używa tego ekran i kontrola) ———
  wszystkieNici() { return [...this.zestawy.flatMap(S => S.o.nici), ...this.nitki]; }
  /** z czego składa się nazwa zbiorcza; na wąskim ekranie także zamiennik struktury, której tam nie narysowano (naWaskim w pliku schematu) */
  czesci(id) { const G = [...new Set([...((this.spec.dane?.grupy || {})[id] || []), ...((this.spec.grupy || {})[id] || [])])], z = this.waski && this.spec.naWaskim?.[id]; return z ? [...G, ...z.split(' ')] : G; }
  /** nici należące do struktury */
  niciDla(id, gl = 0) {
    const T = new Set(), z = this.zwiazki.get(id), gr = gl < 6 ? this.czesci(id) : [];
    for (const S of this.zestawy) for (const n of S.o.nici) if (n.cel === id || (z && (n.droga.some(o => z.odc.has(o)) || z.nici.has(n.id) || z.nici.has(n.cel) || (n.skr && z.nici.has(n.skr))))) T.add(n);
    for (const c of gr) for (const n of this.niciDla(c, gl + 1)) T.add(n);
    for (const n of this.nitki) if (n.cel === id || n.po.some(p => [...T].some(q => q.id === p || q.cel === p || q.skr === p)) || (z && z.nici.has(n.cel))) T.add(n);
    return T;
  }
  /** wszystkie struktury, które da się wybrać na rysunku */
  cele() { const W = new Set(); this.svg.querySelectorAll('[data-cel]').forEach(e => e.dataset.cel && W.add(e.dataset.cel)); return [...W]; }
}
/** krzywa Béziera przez punkty – do naczyń */
function gladka(P) { let s = `M${P[0]}`; const Q = [P[0], ...P, P[P.length - 1]]; for (let i = 1; i < Q.length - 2; i++) { const [a, b, c, d] = [Q[i - 1], Q[i], Q[i + 1], Q[i + 2]]; s += `C${b[0] + (c[0] - a[0]) / 6} ${b[1] + (c[1] - a[1]) / 6} ${c[0] - (d[0] - b[0]) / 6} ${c[1] - (d[1] - b[1]) / 6} ${c[0]} ${c[1]}`; } return s; }
