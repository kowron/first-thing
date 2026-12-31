// DROGA PRZEZ PIĘTRA – z lewej stos szkiełek, przez które przechodzi droga, z prawej piętro, na którym jesteś: na wprost i podpisane.
// Schemat podaje listę pięter (pietra), nici (niciDrogi) i neurony kończące się poza stosem (neurony). Droga może biec w dół albo w górę.
import { Nici, el, sciezka } from './nici.js';
import { Kartka } from './kartka.js';
import { Ekran, h } from './ekran.js';
import { rysujPlytke, drogaNaPlytce, srodekPola, zamk, malowana, granicePelne } from './plytki.js';
import * as Z from './znaki.js';

const WIEZA = { x: 392, skala: .62, kat: .37 };                          // oś stosu, skala płytek, spłaszczenie (widok z góry)
const DUZY = { x: 852, y: 292, nx: 1046, skala: 1.02 };                  // duży przekrój: środek, kolumna nazw
const PION = { wieza: '196 58 400 742', duzy: '664 126 652 372' };       // te same rysunki w pionie: wieża z lewej u góry, przekrój pod nią
const pogrub = t => t.split('**').map((s, i) => (i % 2 ? h('b', {}, s) : s));
const IK = { wyzej: 'm5 14.5 7-7 7 7', nizej: 'm5 9.5 7 7 7-7' };

/** pomocnik autora: gdzie na piętrze przechodzi droga i gotowy odcinek w tym miejscu */
export class Wieza {
  constructor(spec) { this.w = { ...WIEZA, ...spec.wieza }; this.pietra = spec.pietra; }
  pietro(id) { const p = this.pietra.find(q => q.id === id); if (!p) throw new Error(`Nie ma piętra „${id}”.`); return p; }
  /** punkt płytki → punkt w stosie; strona −1: lewa na obrazie */
  punkt(id, [x, y], strona = 1) { const p = this.pietro(id), { x: cx, skala, kat } = this.w; const ss = p.plytka.skalaStoi || 1; return p.stoi ? [cx + strona * x * ss, p.y + (y + (p.plytka.dyStoi || 0)) * ss] : [cx + strona * x * skala, p.y + y * skala * kat]; }
  /** miejsce drogi na piętrze */
  miejsce(id, droga) { const p = this.pietro(id), k = droga || (p.drogi || [])[0], s = drogaNaPlytce(p.plytka, k); if (!s) throw new Error(`Na płytce piętra „${id}” nie ma drogi „${k}”.`); return this.punkt(id, s.os || srodekPola(s), s.nieskrzyzowana ? -p.strona : p.strona); }
  /** odcinek stojący na piętrze: nici przechodzą przez płytkę z góry na dół (gore: true – z dołu do góry) */
  odcinek(id, { droga, ciasno = 1, dl = 9, gore = false, kol, ...reszta } = {}) { const [x, y] = this.miejsce(id, droga), z = gore ? -1 : 1; return { os: [[x, y - z * dl], [x, y + z * dl]], ciasno, sila: .46, kol, pietro: id, stoi: 1, ...reszta }; }
}

/** rysuje stos na kartce R; zwraca { S, grupy pięter, sciezki neuronów } */
function rysujStos(R, spec, T) {
  const o = spec.niciDrogi(T), S = new Nici({ szer: 2.3, przerwa: .2, krok: 4, ...o }), stos = el('g', { class: 'stos' }, R.splot), E = {}, N = {}, P = spec.pietra, nrP = id => P.findIndex(p => p.id === id); R.zestawy.push(S); R.S = S;
  const { skala: SK, kat: KAT, x: CX } = T.w; for (const id in S.o.odcinki) { const q = S.o.odcinki[id]; if (q.cel) R.zwiaz(q.cel, { odcinek: id }); }
  for (const n of S.o.nici) { n.E = []; n.ec = []; n.pietra = []; for (const id of n.droga) { const p = S.o.odcinki[id].pietro; if (p && n.pietra[n.pietra.length - 1] !== p) n.pietra.push(p); } n.wDol = n.pietra.length < 2 || nrP(n.pietra[0]) < nrP(n.pietra[n.pietra.length - 1]); }
  const odcinkiNa = (n, p) => n.droga.filter(id => S.o.odcinki[id].pietro === p), srodek = (n, id) => { const [a, b] = n.znacz[id]; return Math.round((a + b) / 2); };
  /** gdzie nić przechodzi przez płytkę p. Koniec drogi: na odcinku stojącym (T.odcinek) – środek pola, na innym (skrzyżowanie na wierzchu płytki, wachlarz w korze) – cały */
  const kotwica = (n, p, dolne) => { const L = odcinkiNa(n, p), na = nrP(p), gora = P[na].stoi, koncowe = n.pietra[0] === p || n.pietra[n.pietra.length - 1] === p, pocz = n.pietra[0] === p; if (koncowe && (gora || (dolne && (L.length > 1 || !S.o.odcinki[L[0]].stoi)))) return pocz ? 0 : n.P.length - 1; return srodek(n, n.wDol ? L[L.length - 1] : L[0]); };
  const nitki = (g, c, n, d) => { const s = S.o.szer; n.ec.push(el('path', { d, 'stroke-width': s + 6 }, c)); const e = el('g', { class: `nic ton-${n.ton}`, 'data-cel': n.cel }, g); el('path', { class: 'nb', d, 'stroke-width': s + .5 }, e); el('path', { class: 'ns', d, 'stroke-width': s - .8 }, e); el('path', { class: 'nj', d, 'stroke-width': s * .26 }, e); n.E.push(e); };
  const kawalki = (r, dol) => {                                          // nici między piętrem dol a tym, które jest nad nim
    const grupy = new Map(); for (const n of S.o.nici) { const i = n.pietra.indexOf(dol); if (i < 0) continue; const gora = n.pietra[n.wDol ? i - 1 : i + 1]; if (!gora) continue; const k = odcinkiNa(n, dol).join('+'); (grupy.get(k) || grupy.set(k, []).get(k)).push([n, gora]); }
    for (const L of grupy.values()) { const g = el('g', { class: 'nici' }, r), c = el('g', { class: 'nici-cien' }, g); for (const [n, gora] of L) { const a = kotwica(n, gora, false), b = kotwica(n, dol, true), i0 = Math.min(a, b), i1 = Math.max(a, b); if (i1 - i0 < 2) continue; nitki(g, c, n, sciezka(n.P.slice(i0, i1 + 1))); } }
  };
  /** neuron, który cały mieści się na jednym piętrze (ze wzgórza do kory) */
  const miejscowe = (r, p) => { const L = S.o.nici.filter(n => n.pietra.length === 1 && n.pietra[0] === p); if (!L.length) return; const g = el('g', { class: 'nici' }, r), c = el('g', { class: 'nici-cien' }, g); for (const n of L) nitki(g, c, n, n.d); };
  /** początek (albo koniec, gdy droga biegnie w górę) na wierzchu najwyższej leżącej płytki: nici wychodzą z jądra i krzyżują się, zanim zejdą pod nią */
  const naWierzchu = (r, p) => { const L = []; for (const n of S.o.nici) { if (n.pietra.length < 2 || (n.wDol ? n.pietra[0] : n.pietra[n.pietra.length - 1]) !== p) continue; const O = odcinkiNa(n, p); if (S.o.odcinki[n.wDol ? O[0] : O[O.length - 1]].stoi) continue; const a = kotwica(n, p, false), [i0, i1] = n.wDol ? [0, a] : [a, n.P.length - 1]; if (i1 - i0 > 1) L.push([n, i0, i1]); } if (!L.length) return; const g = el('g', { class: 'nici' }, r), c = el('g', { class: 'nici-cien' }, g); for (const [n, i0, i1] of L) nitki(g, c, n, sciezka(n.P.slice(i0, i1 + 1))); };
  /** przełączenie: kula w miejscu jądra, w którym kończy się jeden neuron, a zaczyna następny */
  const kula = p => { for (const q of [].concat(p.kula || [])) { const s = q.z ? null : drogaNaPlytce(p.plytka, (p.drogi || [])[0]), [x, y] = T.punkt(p.id, q.z || s.os || srodekPola(s), q.strona ?? p.strona); Z.zwoj(cel(q.cel), x, y, q.r || 6.5, q.barwa || 'czucie', { sp: .8 }); } };
  const cel = (c, ids) => { if (ids?.length) R.zwiaz(c, { nici: ids }); return el('g', { class: 'cel', 'data-cel': c, tabindex: 0, role: 'button' }, stos); };
  const plytka = p => {
    const g = E[p.id] = el('g', { class: 'pietro' + (p.stoi ? ' stoi' : ''), 'data-pietro': p.id, tabindex: 0, role: 'button', 'aria-label': p.tytul, filter: p.stoi && !malowana(p.plytka) ? 'url(#sch-f-cien2)' : null }, stos), opt = { strona: p.strona, drogi: p.drogi || [], ton: p.ton || spec.ton || 'ruch' };
    if (p.stoi) { rysujPlytke(el('g', { transform: `translate(${CX} ${p.y}) scale(${p.plytka.skalaStoi || 1}) translate(0 ${p.plytka.dyStoi || 0})` }, g), p.plytka, { ...opt, drogi: [] }); return; }
    const d = zamk(p.plytka.obrys); el('path', { d, transform: `translate(${CX} ${p.y + 13}) scale(${SK * 1.05} ${SK * KAT * 1.12})`, fill: '#5A3E9A', opacity: .13 }, g); el('path', { d, transform: `translate(${CX} ${p.y + 7}) scale(${SK} ${SK * KAT})`, fill: malowana(p.plytka) ? 'url(#sch-p-boktk)' : 'url(#sch-p-bok)', stroke: malowana(p.plytka) ? '#8B6A5A' : '#A893CF', 'stroke-width': malowana(p.plytka) ? 1 : 1.6 }, g); if (malowana(p.plytka)) el('path', { d, transform: `translate(${CX} ${p.y + 3.5}) scale(${SK} ${SK * KAT})`, fill: 'url(#sch-p-boktk)' }, g);
    rysujPlytke(el('g', { transform: `translate(${CX} ${p.y}) scale(${SK} ${SK * KAT})` }, g), p.plytka, opt);
  };
  // neuron poza stosem: komórka w rogu przednim i nić do mięśnia albo (doRdzenia: true) nić od skóry przez zwój do rdzenia
  const neuron = q => {
    const p = T.pietro(q.pietro), [x, y] = T.punkt(q.pietro, q.z || p.plytka.miejsca?.['rog-przedni'] || [60, 32], q.strona ?? 1), { x: x1 = 566, y: y1, ton = 'ruch3' } = q, d = `M${x} ${y}C${x + 26} ${y + 16} ${x + 52} ${y1} ${x1 - 74} ${y1}L${x1 - 14} ${y1}`;
    const moje = q.grupa ? S.o.nici.filter(n => n.grupa === q.grupa).map(n => n.id) : [], g = cel(q.cel, moje), e = el('g', { class: `nic ton-${ton}` }, g); el('path', { class: 'nb', d, 'stroke-width': 5.6 }, e); const s = el('path', { class: 'ns', d, 'stroke-width': 4 }, e); el('path', { class: 'nj', d, 'stroke-width': 1.3 }, e);
    const k = q.komorka && !q.doRdzenia ? cel(q.komorka, moje) : g; if (!q.doRdzenia) Z.zwoj(k, x, y, 6.5, q.barwa || 'ruch', { sp: .8 }); if (q.zwoj) Z.zwoj(q.komorka && q.doRdzenia ? cel(q.komorka, moje) : g, ...q.zwoj, 9, q.barwa || 'czucie'); const zn = R.znak(q.znak || 'miesien', x1, y1, { r: g, skala: .82 }); N[q.pietro] = { sciezka: s, znak: zn, czuciowy: !!q.doRdzenia };
  };
  // malujemy od dołu: niższe szkiełko, neuron, nici nad nim, wyższe szkiełko…
  for (let i = P.length - 1; i >= 0; i--) { if (P[i].stoi) continue; plytka(P[i]); for (const q of spec.neurony || []) if (q.pietro === P[i].id) neuron(q); miejscowe(stos, P[i].id); naWierzchu(stos, P[i].id); if (!(i && P[i - 1].stoi)) { kawalki(stos, P[i].id); kula(P[i]); } }
  for (let i = P.length - 1; i >= 0; i--) if (P[i].stoi) { plytka(P[i]); miejscowe(stos, P[i].id); if (P[i + 1]) { kawalki(stos, P[i + 1].id); kula(P[i + 1]); } kula(P[i]); }
  return { S, E, N };
}

export class EkranDrogi extends Ekran {
  zbuduj() {
    // z podkładu zostaje to, co należy do tego schematu: droga, punkty orientacyjne (orient) i struktury z listy sceny
    const I = this.spec.dane?.struktury || {}; this.spec = { ...this.spec, pietra: this.spec.pietra.map(p => (p.plytka.id && p.plytka.orient ? { ...p, tylko: p.nazwy || p.plytka.orient, plytka: { ...p.plytka, pola: p.plytka.pola.filter(q => q.cel && !(p.bez || []).includes(q.cel) && ((p.drogi || []).includes(q.cel) || (p.nazwy || p.plytka.orient).includes(q.cel) || (I[q.cel] && I[q.cel][4] !== 2))).map(q => (q.n ? q : { ...q, n: (I[q.cel] || [q.cel])[0] })) } } : p)) };
    const { spec, pl } = this, P = this.pietra = spec.pietra; this.R = new Kartka(pl, spec); this.T = new Wieza(spec); Object.assign(this, rysujStos(this.R, spec, this.T)); const R = this.R; R.svg.classList.add('sch-wieza'); this.w.classList.add('sch-z-wieza');
    // nazwy pięter – jednocześnie przyciski windy
    const win = el('g', { class: 'winda' }, R.napisy), y0 = P[0].y, y1 = P[P.length - 1].y; this.W = {}; el('path', { d: `M40 ${y0}V${y1}`, class: 'winda-nic' }, win); this.oslonka = el('path', { d: '', class: 'winda-oslonka' }, win);
    for (const p of P) { const g = this.W[p.id] = el('g', { class: 'przystanek', 'data-pietro': p.id, tabindex: 0, role: 'button', 'aria-label': p.napis }, win); el('circle', { cx: 40, cy: p.y, r: 8 }, g); Z.napis(g, 60, p.y + 5, 'nap-pietro', p.napis); el('rect', { x: 22, y: p.y - 27, width: 190, height: 54, class: 'traf' }, g); }
    // przy końcach: ile włókien i do czego
    const kon = el('g', { class: 'konce' }, R.napisy); for (const q of spec.neurony || []) { if (q.ile) Z.napis(kon, 590, q.y + 6, 'nap-ile', q.ile); if (q.doCzego) Z.napis(kon, q.ile ? 640 : 590, q.y + 5, 'nap-m ciemny', q.doCzego); }
    // duży przekrój ma własne płótno: na tablecie leży w tym samym układzie, w pionie schodzi pod wieżę
    this.pl2 = h('div', { class: 'plansza-duza' }); this.R2 = new Kartka(this.pl2, spec, { etykieta: 'Przekrój' });
    this.lista = h('nav', { class: 'pietra', 'aria-label': 'Piętra' }, P.map(p => { const q = (spec.neurony || []).find(x => x.pietro === p.id); return h('button', { type: 'button', 'data-pietro': p.id, onclick: () => this.ustaw(p.id) }, h('span', {}, p.napis), q?.ile ? h('i', {}, q.ile) : null); }));
    const guzik = (n, t, na) => h('button', { type: 'button', class: 'guzik', onclick: na, html: `<svg viewBox="0 0 24 24" class="sch-ik" aria-hidden="true"><path d="${IK[n]}"/></svg><span>${t}</span>` });
    this.ster = h('div', { class: 'ster' }, guzik('wyzej', 'Wyżej', () => this.obok(-1)), guzik('nizej', 'Niżej', () => this.obok(1))); this.opis = h('div', { class: 'opis-pietra' }); this.gdzie = h('p', { class: 'pietro-nazwa' });
    this.w.append(this.pl2, this.lista, this.gdzie, this.opis, this.ster); this.ustaw(P[0].id);
  }
  get kartki() { return this.R2 ? [this.R, this.R2] : [this.R]; }
  obok(d) { const i = this.pietra.findIndex(p => p.id === this.akt); this.ustaw(this.pietra[Math.min(this.pietra.length - 1, Math.max(0, i + d))].id); }

  // ——— piętra ———
  ustaw(id) {
    const P = this.pietra, i = P.findIndex(p => p.id === id), p = P[i]; if (!p) return false; this.akt = id; for (const k in this.E) this.E[k].classList.toggle('sch-akt', k === id); for (const k in this.W) this.W[k].classList.toggle('sch-akt', k === id);
    this.oslonka.setAttribute('d', `M40 ${P[0].y}V${p.y}`); this.duzy(p); this.gdzie.textContent = p.tytul;
    this.opis.replaceChildren(h('h2', {}, p.tytul), h('p', { class: 'gdzie' }, p.podtytul || ''), ...(p.opis || []).map(t => h('p', { class: 'zdanie' }, pogrub(t))), h('p', { class: 'zrodlo' }, (/^t\./.test(p.str) ? '' : 't. IV, s. ') + p.str)); this.opis.scrollTop = 0;
    this.lista.querySelectorAll('button').forEach(b => b.setAttribute('aria-current', b.dataset.pietro === id ? 'step' : 'false')); this.ster.children[0].disabled = i === 0; this.ster.children[1].disabled = i === P.length - 1; if (this.wyb != null) this.pokazCiche(this.wyb); return true;
  }
  opcjePietra(p) { const tel = !!this.ekran && this.ekran.urz === 'telefon'; const m = malowana(p.plytka) ? granicePelne(p.plytka) : null, sk = m ? Math.min(292 / (m.x1 - m.x0), 300 / (m.y1 - m.y0)) : p.duzaSkala || DUZY.skala; return { x: DUZY.x, y: m ? DUZY.y - (m.y0 + m.y1) / 2 * sk : DUZY.y, skala: sk, sr: m ? DUZY.y : undefined, nx: DUZY.nx, strona: p.strona, drogi: p.drogi || [], ton: p.ton || this.spec.ton || 'ruch', bez: p.bez, tylko: p.tylko, dodaj: (p.dodaj || []).filter(q => !(q.poziom > 1) || (this.wyb != null && this.przyWyborze(q))), wysWiersza: tel ? 20 : 15, szerokosc: tel ? 22 : 26, krok: tel ? 45 : 38, wys: tel ? 356 : 296 }; }
  /** nazwa poziomu 2–3 pojawia się, gdy wybrano ją samą albo coś z jej listy „przy” */
  przyWyborze(q) { const s = this.rozwin(this.wyb); return s.has(q.cel) || (q.przy || []).some(c => s.has(c)); }
  duzy(p) { const R = this.R2, o = this.opcjePietra(p); for (const w of ['tlo', 'spod', 'splot', 'wierzch', 'napisy']) R[w].replaceChildren(); R.grupyCeli.clear(); R.przy.clear(); const g = R.plytka(p.plytka, { ...o, drogi: p.stoi ? [] : o.drogi }); if (p.nad) p.nad(g, el); R.odnosniki(p.plytka, { ...o, yo: o.sr ?? o.y, pod: { min: 746, lewy: 672, prawy: 1238 } }); }
  /** na którym piętrze jest struktura; najpierw to, na którym stoimy */
  naPietrach(id) { const ma = p => { return this.celePietra(p).includes(id); }; return [this.pietra.find(p => p.id === this.akt), ...this.pietra].filter(p => p && ma(p)).map(p => p.id); }
  cele() { const W = new Set(this.R.cele()); for (const p of this.pietra) for (const c of this.celePietra(p)) W.add(c); return [...W]; }
  celePietra(p) { return [...p.plytka.pola.map(q => q.cel), ...(p.drogi || []), ...(p.dodaj || []).map(q => q.cel), ...[].concat(p.kula || []).map(q => q.cel), ...(this.spec.neurony || []).filter(q => q.pietro === p.id).flatMap(q => [q.cel, q.komorka])].filter(Boolean); }
  pokazCiche(id) { const p = this.pietra.find(q => q.id === this.akt); if (this.R2 && p && (p.dodaj || []).some(q => q.poziom > 1)) this.duzy(p); super.pokazCiche(id); }
  zaznacz(id) { const L = [...this.rozwin(id)].map(c => this.naPietrach(c)).find(x => x.length); if (L && L[0] !== this.akt) this.ustaw(L[0]); super.zaznacz(id); }
  /** na szkiełku w stosie: komórka albo nić tuż pod palcem, a poza tym całe piętro */
  traf(x, y, cel = document.elementFromPoint(x, y), mapa) { const id = super.traf(x, y, cel, mapa); return id && cel?.closest?.('g[data-pietro]') && this.trafD > 7 ? null : id; }
  klik(e) { const g = e.target.closest?.('g[data-pietro]'); if (g && !this.traf(e.clientX, e.clientY, e.target)) { this.impulsStop(); this.ustaw(g.dataset.pietro); return; } super.klik(e); }
  klawisz(e) { const g = e.target.closest?.('g[data-pietro]'); if (g && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); this.ustaw(g.dataset.pietro); return; } super.klawisz(e); }

  // ——— impuls: iskry biegną przez piętra, a obok zmieniają się przekroje ———
  trasy() { return (this.spec.neurony || []).filter(q => q.grupa).map(q => { const L = this.S.o.nici.filter(n => n.grupa === q.grupa), n = L[L.length >> 1], N = this.N[q.pietro]; if (!n) return null; const L2 = this.lancuch(n); return { ...L2, cel: n.cel, [N.czuciowy ? 'przed' : 'dalej']: N.sciezka, znaki: N.czuciowy ? [] : [N.znak] }; }).filter(Boolean).concat((this.spec.neurony || []).some(q => q.grupa) ? [] : super.trasy()); }
  zacznijImpuls() { const n = this.S.o.nici[0]; this.ustaw(this.pietra[n.wDol ? 0 : this.pietra.length - 1].id); }
  poDrodze(Z_) { const L = Z_.filter(q => q.naNici).map(q => q.p[1]); if (!L.length) return; const wDol = this.S.o.nici[0].wDol; let cel = null; if (wDol) { const y = Math.max(...L); cel = this.pietra[0].id; for (const p of this.pietra) if (y >= p.y - 6) cel = p.id; } else { const y = Math.min(...L); cel = this.pietra[this.pietra.length - 1].id; for (const p of [...this.pietra].reverse()) if (y <= p.y + 6) cel = p.id; } if (cel !== this.akt) this.ustaw(cel); }
  koniecImpulsu() { if (!this.ruch) this.ustaw(this.pietra[this.S.o.nici[0].wDol ? this.pietra.length - 1 : 0].id); }

  // ——— miejsce na ekranie ———
  /** stos pięter nie zależy od szerokości nazw, więc zostaje; od nowa rysuje się duży przekrój z podpisami */
  poKrojach() { this.ustaw(this.akt); }
  ukladNa() { return this.uklad || (this.uklad = { klucz: 'pietra' }); }
  rozmiar(e) { const tel = this.ekran?.urz === 'telefon'; this.w.classList.toggle('sch-nisko', this.czyWaski(e) && e.w > e.h); super.rozmiar(e); if (tel !== (e.urz === 'telefon')) this.ustaw(this.akt); }
  ulozCaly(e) {
    const { s, x, y } = this.caly(e), [px, py, pw, ph] = this.R.pole, bok = e.karta === 'bok', st = { left: x + 'px', top: y + 'px', width: s * pw + 'px', height: s * ph + 'px', margin: 0 }; for (const R of [this.R, this.R2]) { R.svg.setAttribute('viewBox', [px, py, pw, ph].join(' ')); Object.assign(R.svg.style, st); }
    // karta zajmuje miejsce opisu: stos się zmniejsza, a przekrój przysuwa się do niego
    const wolne = e.wolne.x + e.wolne.w - 10 - x, f = bok ? Math.max(.6, Math.min(1, wolne / (s * 1143))) : 1, tx = bok ? (590 - 683) * f * s + Math.max(0, wolne - 1143 * f * s) : 0;
    this.R.svg.style.transform = f < 1 || bok ? `scale(${f.toFixed(4)})` : ''; this.R2.svg.style.transform = f < 1 || bok ? `translate(${tx.toFixed(1)}px, 0) scale(${f.toFixed(4)})` : '';
    Object.assign(this.opis.style, { left: x + s * 819 + 'px', top: y + s * 492 + 'px', width: s * 423 + 'px', height: '', bottom: '78px' }); this.lista.style.cssText = ''; this.gdzie.style.cssText = ''; for (const q of [this.pl, this.pl2]) q.style.cssText = '';
  }
  /** pion: wieża i lista pięter u góry, duży przekrój pod nimi, opis na dole; gdy karta zabiera za dużo, zostaje sam przekrój */
  ulozWstege(e) {
    if (e.w > e.h) return this.ulozNisko(e); const { w, wolne } = e, y0 = wolne.y, H = e.karta === 'dol' ? wolne.h : e.h - y0 - (this.dol0 ?? 74), n = this.pietra.length, m = Math.max(12, w * .015); this.R.svg.setAttribute('viewBox', PION.wieza); this.R2.svg.setAttribute('viewBox', PION.duzy); for (const R of [this.R, this.R2]) Object.assign(R.svg.style, { left: 0, top: 0, width: '100%', height: '100%', margin: 0, transform: '' });
    const poz = (q, x, y, sz, wy) => Object.assign(q.style, { left: x + 'px', top: y + 'px', width: sz + 'px', height: wy + 'px', right: 'auto', bottom: 'auto' });
    const hp0 = w * 372 / 652, ciasno = !!e.karta && H < n * 34 + Math.min(hp0, 330); this.w.classList.toggle('sch-ciasno', ciasno);
    if (ciasno) { const hs = Math.min(H - 34, hp0); poz(this.pl2, 0, y0 + 30 + (H - 34 - hs) / 2, w, hs); poz(this.gdzie, m + 4, y0 + (H - 34 - hs) / 2, w - 2 * m, 28); return; }
    const hw = e.karta ? Math.min(460, Math.max(n * 34, H - Math.min(hp0, 400))) : Math.max(n * 38, Math.min(H * .43, 460)), hp = Math.min(e.karta ? H - hw : H * .33, hp0), y1 = y0 + hw, y2 = y1 + hp + 6; poz(this.pl, 0, y0, w / 2, hw); poz(this.lista, w * .51, y0 + 8, w * .49 - m, hw - 12); poz(this.pl2, 0, y1, w, hp); poz(this.opis, Math.max(16, w * .075 * (w > 699)), y2, w - 2 * Math.max(16, w * .075 * (w > 699)), y0 + H - y2);
  }
  /** telefon na boku: wieża, lista pięter i przekrój obok siebie, opis pod przekrojem po przesunięciu w dół; z kartą zostaje sam przekrój */
  ulozNisko(e) {
    const y0 = e.wolne.y, H = Math.max(240, e.h - y0 - 10), W = e.wolne.w, m = 12, ciasno = !!e.karta; this.w.classList.toggle('sch-ciasno', ciasno); this.R.svg.setAttribute('viewBox', PION.wieza); this.R2.svg.setAttribute('viewBox', PION.duzy); for (const R of [this.R, this.R2]) Object.assign(R.svg.style, { left: 0, top: 0, width: '100%', height: '100%', margin: 0, transform: '' });
    const poz = (q, x, y, sz, wy) => Object.assign(q.style, { left: x + 'px', top: y + 'px', width: sz + 'px', height: wy + 'px', right: 'auto', bottom: 'auto' }); if (ciasno) { const hs = Math.min(e.wolne.h - 34, W * 372 / 652); poz(this.gdzie, m + 4, y0, W - 2 * m, 28); poz(this.pl2, 0, y0 + 30, W, hs); return; }
    const wt = H * .56, wl = Math.min(210, W * .25), x2 = m + wt + wl + m, wp = W - x2 - m, hp = Math.min(H, wp * 372 / 652); poz(this.pl, m, y0, wt, H); poz(this.lista, m + wt, y0, wl, H); poz(this.pl2, x2, y0 + (H - hp) / 2, wp, hp); poz(this.opis, x2 + m, y0 + H + 14, wp - m, 200);
  }
  prawyBrzeg() { return 0; }
  doWybranego() {}
}
