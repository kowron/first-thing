// Miejsce na schematy: spis zbudowanych, wczytanie podsystemu, wspólna rama (góra, karta, przyciski). Umowa: UMOWA_SCHEMATY.md. Niezbudowanych schematów atlas nie pokazuje.
import { h, ik, ZNAK, guzik } from './ui.js';
import { opisStruktury, opisZRejestru, rysujKarte } from './karta.js';

const skrypt = u => new Promise((ok, nie) => { const s = document.createElement('script'); s.src = u; s.async = true; s.onload = () => { s.remove(); ok(); }; s.onerror = () => { s.remove(); nie(Object.assign(new Error('Nie udało się pobrać: ' + u.split('?')[0]), { kod: 'dane' })); }; document.head.append(s); });
const arkusz = u => new Promise(ok => { const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = u; l.onload = l.onerror = () => ok(); document.head.append(l); });

export class Schematy {
  constructor(P) { this.P = P; const o = P.o; this.baza = (o.schematy ?? (o.baza || 'paczki/').replace(/paczki\/?$/, 'schematy/')).replace(/\/?$/, '/'); this.w = o.wersja ? '?v=' + o.wersja : ''; this.spis = []; this.akt = null; this.ekranSpisu = null; }
  /** spis gotowych schematów (mały plik); wczytuje się po pierwszym obrazie */
  async wczytajSpis() { if (this.P.o.schematy === false) return; try { if (!self.ATLAS_SCHEMATY) await skrypt(this.baza + 'spis.js' + this.w); this.spis = (self.ATLAS_SCHEMATY || []).filter(s => s && s.id && s.tytul).sort((a, b) => (a.kolej || 0) - (b.kolej || 0)); if (this.spis.length) this.P.rys(); } catch (e) { this.P.blad(e, true); } }
  /** kod i style schematów – dopiero przy pierwszym otwarciu; razem z nazwami struktur, których nie ma na postaci */
  podsystem() { return (this.pod ||= (async () => { await Promise.all([self.AtlasSchematy ? null : skrypt(this.baza + 'schematy.js' + this.w), arkusz(this.baza + 'schematy.css' + this.w), this.P.wczytajRejestr()]); if (!self.AtlasSchematy) throw new Error('Plik schematów jest pusty'); return self.AtlasSchematy; })().catch(e => { this.pod = null; throw e; })); }
  wTrybie() { return this.spis.filter(s => (s.tryby || [s.tryb || 'uklad']).includes(this.P.A.tryb)); }
  /** schematy okolicy: najpierw te, dla których jest okolicą główną */
  okolicy(id) { const q = this.P.A.D.spis.okolice[id], L = (q && q.sch) || [], m = s => { const a = L.indexOf(s.id), b = (s.okolice || []).indexOf(id); return a >= 0 ? a : b >= 0 ? 100 + b : -1; }; return this.spis.filter(s => m(s) >= 0).sort((a, b) => m(a) - m(b)); }
  /** schemat dla struktury: ten, który jest o niej; potem z bieżącej okolicy; potem najmniejszy */
  dla(id) { const g = id && id.split('#')[0], W = this.spis.filter(s => [id, g].some(k => (s.temat || []).includes(k) || (s.cele || []).includes(k))); if (!W.length) return null; const ok = this.P.A.okol, w = s => ((s.temat || []).some(t => t === id || t === g) ? 0 : 10 + (ok && (s.okolice || []).includes(ok) ? 0 : 5) + Math.min(4, (s.cele || []).length / 20)); return W.sort((a, b) => w(a) - w(b))[0]; }
  get otwarty() { return !!this.akt; }

  /** ile miejsca ma rysunek (umowa, p. 5) */
  ekran() { const A = this.P.A, a = this.akt, w = this.P.el.clientWidth, H = this.P.el.clientHeight, u = A.urz, tel = u === 'telefon', pion = H > w, jest = a && a.karta.classList.contains('an-jest'), dol = jest && (tel || pion), hk = jest ? a.karta.offsetHeight + 8 : 0, g = tel ? 70 : 84; return { urz: u, w, h: H, pion, karta: jest ? (dol ? 'dol' : 'bok') : null, wolne: { x: 0, y: g, w: w - (jest && !dol ? 336 : 0), h: H - g - (dol ? hk : tel ? 74 : 16) } }; }
  klasy(e) { const A = this.P.A, u = A.urz; for (const [k, t] of [['an-tel', u === 'telefon'], ['an-tab', u === 'tablet'], ['an-komp', u === 'komputer'], ['an-pion', this.P.el.clientHeight > this.P.el.clientWidth]]) e.classList.toggle(k, t); }
  /** otwiera schemat; skad: 'postac' | 'spis' | 'schemat' – dokąd wrócić */
  async otworz(id, wybrana, skad = 'postac') {
    const s = this.spis.find(x => x.id === id), P = this.P; if (!s || this.trwa) return false; this.trwa = true; let S; try { S = await this.podsystem(); } catch (e) { this.trwa = false; P.blad(e); return false; }
    const stary = this.akt, el = h('section', { class: 'an-warstwa an-kartka', role: 'region', 'aria-label': 'Schemat: ' + s.tytul }), poj = h('div', { class: 'an-schemat' }), karta = h('aside', { class: 'an-karta an-mleko', 'aria-live': 'polite' }), gora = h('header', { class: 'an-gora' }), kciuk = h('div', { class: 'an-pod-kciuk an-prawe' }); el.append(poj, gora, kciuk, karta); const a = this.akt = { s, el, poj, karta, gora, kciuk, guziki: [], wybrana: wybrana || null, tytul: s.tytul, la: s.la, wroc: stary ? [...stary.wroc, { id: stary.s.id, wybrana: stary.wybrana }] : [], skad: stary ? stary.skad : skad, kroki: [] }; P.wyjmij(el); this.klasy(el); this.klasy(poj); this.rysGore(); P.el.append(el);
    try { a.x = await S.otworz(poj, { id, wybrana: a.wybrana, str: P.A.wyb ? P.A.wyb.str : 'L', motyw: P.A.mot, ekran: this.ekran(), ruch: !P.A.bez, baza: this.baza, wersja: P.o.wersja || '', P: this.polecenia(a) }); } catch (e) { this.trwa = false; el.remove(); this.akt = stary; P.blad(e); return false; }
    this.trwa = false; if (this.akt !== a) return false; el.getBoundingClientRect(); el.classList.add('an-jest'); if (a.wybrana && !(P.A.urz === 'telefon' && skad === 'postac' && P.A.wyb)) this.kartaStruktury(a, a.wybrana); /* telefon: kartę tego nerwu właśnie widział na postaci, więc schemat dostaje cały ekran; karta wraca po dotknięciu */ setTimeout(() => { if (stary) this.usun(stary); if (this.akt === a) P.A.uspij(true); }, P.A.bez ? 0 : 340); P.zdarzenie('schemat', id); return true;
  }
  /** polecenia powłoki dla schematu (umowa, p. 4) */
  polecenia(a) {
    const P = this.P, T = this; return {
      // odznaczenie (dotknięcie tła, „Puść impuls”, „Przetnij”) to jak krzyżyk karty: nie jest krokiem, do którego „Wróć” miałoby wracać
      wybrano: (id, dod) => { if (!id) { if (!a.cofa) a.kroki.length = 0; return T.chowaj(a); } T.krok(a, id); a.wybrana = id; T.kartaStruktury(a, id, dod); }, karta: d => { if (!d) return T.chowaj(a); a.wybrana = null; a.gdzie = d.id || null; T.karta(a, d, d.id); }, przyciski: L => { a.guziki = (L || []).slice(0, 2); T.rysGore(); }, tytul: t => { Object.assign(a, t); T.rysGore(); },
      naPostaci: id => T.naPostaci(id || a.wybrana), schemat: (id, w) => T.otworz(id, w, 'schemat'), zamknij: () => T.zamknij(), struktura: id => P.struktura(id), jestNaPostaci: id => P.jestNaPostaci(id), zdjecie: o => P.A.zdjecie(o), blad: e => P.blad(e), ui: { h, ik, ZNAK, guzik },
    };
  }
  rysGore() {
    const a = this.akt, P = this.P; if (!a) return; const tel = P.A.urz === 'telefon', g = a.guziki.map(b => guzik(b.ikona, b.napis, b.na, { 'aria-pressed': b.wcisniety == null ? null : String(!!b.wcisniety), 'data-id': b.id })), cel = a.wybrana || a.gdzie, oko = P.wOku(cel, a.s), post = oko ? guzik('warstwy', 'W oku', () => this.wOku(cel)) : guzik('postac', 'Na postaci', () => this.naPostaci(cel)), jest = oko || (cel ? P.jestNaPostaci(cel) : (a.s.okolice || []).some(o => P.maOkolice(o)) || (a.s.temat || []).some(t => P.jestNaPostaci(t)));
    a.gora.replaceChildren(guzik('wroc', '', () => P.cofnij(), { 'aria-label': 'Wróć' }), h('div', { class: 'an-tytul' }, h('h2', { class: a.tytul.length > 16 ? 'an-dlugi' : null }, a.tytul), a.la && h('p', { lang: 'la' }, a.la)), ...(tel ? [] : [h('div', { class: 'an-prawe' }, g, jest && post)])); a.kciuk.replaceChildren(...(tel ? [...g, jest ? post : ''] : [])); a.kciuk.classList.toggle('an-same-ikony', g.length + !!jest > 2);
    this.naKarcie(a, tel);
  }
  /** telefon: otwarta karta zakrywa przyciski spod kciuka, więc „Puść impuls” i „Przetnij” stoją na jej dole */
  naKarcie(a, tel) {
    a.karta.querySelectorAll('.an-z-kciuka').forEach(e => e.remove()); if (!tel || !a.karta.classList.contains('an-jest') || !a.guziki.length) return;
    let r = a.karta.querySelector('.an-przejscia'); if (!r) a.karta.append(r = h('div', { class: 'an-przejscia' }));
    r.prepend(...a.guziki.map(b => h('button', { type: 'button', class: 'an-przejscie an-z-kciuka', 'data-id': b.id, 'aria-pressed': b.wcisniety == null ? null : String(!!b.wcisniety), onclick: b.na }, ik(b.ikona), b.napis)));
  }
  async kartaStruktury(a, id, dod) { dod ??= a.x && a.x.dodatki ? a.x.dodatki(id) : null; const d = (await this.P.opis(id)) || (dod && dod.tytul ? { wiersze: [] } : null); if (this.akt !== a || a.wybrana !== id) return; if (!d) return this.chowaj(a); if (dod) { if (dod.opis) d.opis = dod.opis; if (dod.tytul) d.tytul = dod.tytul; if (dod.wiersze) { const mam = new Set(d.wiersze.map(w => w.tytul)), nowe = dod.wiersze.filter(w => !(w.gdyBrak && mam.has(w.tytul))), juz = new Set(nowe.map(w => w.tytul)); d.wiersze = [...nowe, ...d.wiersze.filter(w => !juz.has(w.tytul))]; } } for (const w of d.wiersze) delete w.na; this.karta(a, d, id); }
  /** pamięta, co było zaznaczone przed tym krokiem; samo polecenie wybierz() z powłoki krokiem nie jest */
  krok(a, id) { if (!a.cofa && id !== a.wybrana) { a.kroki.push(a.wybrana); if (a.kroki.length > 12) a.kroki.shift(); } }
  /** zaznacza na schemacie bez dopisywania kroku */
  zaznacz(a, id) { a.cofa = true; let w; try { w = a.x ? a.x.wybierz(id) : false; } finally { a.cofa = false; } return w; }
  karta(a, d, id) { const P = this.P; rysujKarte(a.karta, { wiersze: [], ...d }, { zamknij: () => { a.kroki.length = 0; this.chowaj(a); this.zaznacz(a, null); }, dalej: k => this.dalej(a, k), przyciski: id && P.jestNaPostaci(id) ? [h('button', { type: 'button', class: 'an-przejscie', onclick: () => this.naPostaci(id) }, ik('postac'), 'Pokaż na postaci')] : id && P.wOku(id) ? [h('button', { type: 'button', class: 'an-przejscie', onclick: () => this.wOku(id) }, ik('warstwy'), 'Pokaż w oku')] : [] }); a.karta.classList.add('an-jest'); a.el.classList.add('an-z-karta'); this.rysGore(); P.brzegKarty(a.karta.querySelector('.an-tresc')); a.x && a.x.rozmiar(this.ekran()); }
  chowaj(a) { a.wybrana = a.gdzie = null; a.karta.classList.remove('an-jest'); a.el.classList.remove('an-z-karta'); this.rysGore(); a.x && a.x.rozmiar(this.ekran()); }
  /** odsyłacz z karty: na tym samym rysunku, a gdy go tam nie ma – na schemacie, który go ma, albo na postaci */
  dalej(a, id) { if (this.zaznacz(a, id) !== false) { this.krok(a, id); a.wybrana = id; this.kartaStruktury(a, id); return; } const s = this.dla(id); if (s && s.id !== a.s.id) this.otworz(s.id, id, 'schemat'); else if (this.P.jestNaPostaci(id)) this.naPostaci(id); else { a.wybrana = id; this.kartaStruktury(a, id); } }
  /** postać właśnie pozuje do zdjęcia: przerwij je i dopiero potem zrób swoje */
  potem(f) { const A = this.P.A; if (!A.zdjTrwa) return false; A.przerwijZdjecia().then(f); return true; }
  naPostaci(id) { if (this.potem(() => this.naPostaci(id))) return; const P = this.P, s = this.akt && this.akt.s; if (id && P.jestNaPostaci(id)) { P.pokazNaPostaci(id); this.zamknij(true); return; } const ok = s && (s.okolice || []).find(o => P.maOkolice(o)); this.zamknij(true); if (ok) { P.A.wybierz(null); P.A.lec(ok, 0); } else if (s) { const t = (s.temat || []).find(t => P.jestNaPostaci(t)); if (t) P.pokazNaPostaci(t); } }
  /** struktura, której nie ma na postaci, ale jest w rozkładanym oku */
  wOku(id) { if (this.potem(() => this.wOku(id))) return; this.zamknij(true); this.P.oko.otworz(id || null); }
  /** „Wróć”: najpierw to, co schemat sam potrafi cofnąć, potem poprzednie zaznaczenie na nim, potem poprzedni schemat, na końcu postać (z tym, co było na niej wybrane) albo spis */
  cofnij() { const a = this.akt; if (!a) return false; if (a.x && a.x.cofnij && a.x.cofnij()) return true; if (a.kroki.length) { const w = a.kroki.pop(); this.zaznacz(a, w); if (w) { a.wybrana = w; this.kartaStruktury(a, w); } else this.chowaj(a); return true; } if (a.karta.classList.contains('an-jest') && !a.wybrana) { this.chowaj(a); return true; } const p = a.wroc[a.wroc.length - 1]; if (p) { const w = a.wroc.slice(0, -1); this.akt = null; this.otworz(p.id, p.wybrana, a.skad).then(() => { if (this.akt) this.akt.wroc = w; this.usun(a); }); return true; } this.zamknij(); return true; }
  zamknij(naPostac) { if (this.potem(() => this.zamknij(naPostac))) return; const a = this.akt; if (!a) return; this.P.A.przerwijZdjecia(); this.akt = null; if (a.skad !== 'spis' || naPostac) { this.zamknijSpis(); this.P.A.uspij(false); } a.el.classList.remove('an-jest'); setTimeout(() => this.usun(a), this.P.A.bez ? 0 : 330); this.P.zdarzenie('schemat', null); this.P.rys(); }
  usun(a) { try { a.x && a.x.zwolnij && a.x.zwolnij(); } catch (e) { this.P.blad(e, true); } a.el.remove(); }
  rozmiar() { const a = this.akt; if (a) { this.klasy(a.el); this.klasy(a.poj); this.rysGore(); a.x && a.x.rozmiar(this.ekran()); } if (this.ekranSpisu) this.klasy(this.ekranSpisu); }

  /** spis schematów z miniaturami prawdziwych rysunków; okol – tylko z jednej okolicy */
  async spisEkran(okol) {
    const P = this.P, L = okol ? this.okolicy(okol) : this.wTrybie(); if (!L.length) return; if (this.ekranSpisu) this.ekranSpisu.remove(); const G = new Map(); for (const s of L) (G.get(s.grupa) || G.set(s.grupa, []).get(s.grupa)).push(s); const mini = [], kafel = s => { const m = h('span', { class: 'an-mini-r' }); mini.push([s, m]); return h('button', { type: 'button', class: 'an-mini an-mleko', onclick: () => this.otworz(s.id, null, 'spis') }, m, h('b', {}, s.tytul), s.la && h('i', { lang: 'la' }, s.la)); };
    const q = okol && P.A.D.spis.okolice[okol], el = this.ekranSpisu = h('section', { class: 'an-warstwa an-kartka', role: 'region', 'aria-label': 'Schematy' }, h('div', { class: 'an-spis-kol' }, [...G].map(([g, T]) => [h('h3', {}, g), h('div', { class: 'an-spis-rz' }, T.map(kafel))])), h('header', { class: 'an-gora' }, guzik('wroc', '', () => P.cofnij(), { 'aria-label': 'Wróć' }), h('div', { class: 'an-tytul' }, h('h2', {}, 'Schematy'), q && h('p', { class: 'an-pol' }, q.n.split(' – ')[0])))); P.wyjmij(el); this.klasy(el); P.el.append(el); el.getBoundingClientRect(); el.classList.add('an-jest'); setTimeout(() => this.ekranSpisu === el && P.A.uspij(true), 340);
    let S; try { S = await this.podsystem(); } catch (e) { P.blad(e); return; } if (!S.miniatura) return; const nr = new Map(mini.map(([s, m]) => [m, s.id])), ob = new IntersectionObserver(W => { for (const { target: m, isIntersecting: wid } of W) { if (wid === !!m.dataset.jest) continue; if (!wid) { delete m.dataset.jest; m.replaceChildren(); continue; } m.dataset.jest = '1'; Promise.resolve(S.miniatura(nr.get(m), m, { zdjecie: o => P.A.zdjecie(o) })).then(() => { if (!m.dataset.jest) return m.replaceChildren(); if (P.A.mot === 'noc') { m.classList.add('an-schemat'); m.querySelector('.sch-ekran')?.classList.add('sch-noc'); } }, e => P.blad(e, true)); } }, { root: el.querySelector('.an-spis-kol'), rootMargin: '500px' }); for (const [, m] of mini) ob.observe(m);
  }
  /** dzień albo noc przy otwartym schemacie i w otwartym spisie: kartka i miniatury przechodzą razem z obwódką, bez zamykania */
  motyw() {
    const m = this.P.A.mot, a = this.akt; if (a && a.x && a.x.motyw) a.x.motyw(m);
    this.ekranSpisu?.querySelectorAll('.sch-ekran').forEach(e => { e.classList.toggle('sch-noc', m === 'noc'); e.closest('[data-jest]')?.classList.toggle('an-schemat', m === 'noc'); });
  }
  zamknijSpis() { const e = this.ekranSpisu; if (!e) return false; if (this.potem(() => this.zamknijSpis())) return true; if (!this.akt) this.P.A.przerwijZdjecia(); this.ekranSpisu = null; this.P.A.uspij(false); e.classList.remove('an-jest'); setTimeout(() => e.remove(), this.P.A.bez ? 0 : 330); return true; }
  zwolnij() { if (this.akt) this.usun(this.akt); if (this.ekranSpisu) this.ekranSpisu.remove(); }
}
export { opisStruktury, opisZRejestru };
