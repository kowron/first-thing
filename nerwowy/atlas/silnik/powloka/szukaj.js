// Szukanie: jedno okno na cały atlas i zarazem spis – puste pole pokazuje okolice i schematy. Rozumie polski bez ogonków, łacinę i inne nazwy z rejestru. W stopce: dzień/noc, język nazw, źródła modeli.
import { h, ik, ZNACZEK, Wielka, bezOgonkow } from './ui.js';
const GRUPY = { obwodowy: 'Nerwy', kresomozgowie: 'Mózgowie', miedzymozgowie: 'Mózgowie', pien: 'Mózgowie', mozdzek: 'Mózgowie', rdzen: 'Rdzeń kręgowy', 'drogi-opony': 'Drogi, naczynia i opony', oko: 'Zmysły', ucho: 'Zmysły', 'smak-wech': 'Zmysły', skora: 'Zmysły' };

/** wynik z innego trybu niż bieżący; schemat wspólny obu trybów (`tryby`) nie jest obcy w żadnym z nich */
const obcy = (p, tryb) => p.tryb && p.tryb !== tryb && !(p.tryby || []).includes(tryb);
export class Szukaj {
  constructor(P) {
    this.P = P; this.pole = h('input', { type: 'search', placeholder: 'Polska albo łacińska nazwa', 'aria-label': 'Szukaj w atlasie', autocomplete: 'off', autocapitalize: 'none', spellcheck: 'false', enterkeyhint: 'search', oninput: () => this.pokaz() }); this.lista = h('div', { class: 'an-wyniki' }); this.gora = h('div', { class: 'an-szukane' }); this.stopka = h('div', { class: 'an-opcje' });
    this.okno = h('div', { class: 'an-okno an-mleko', role: 'dialog', 'aria-label': 'Szukaj i spis' }, this.gora, this.lista, this.stopka); this.el = h('div', { class: 'an-warstwa an-zaslona', hidden: true, onclick: e => e.target === this.el && this.zamknij() }, this.okno); P.el.append(this.el);
    this.el.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target === this.pole) { const w = this.lista.querySelector('.an-wynik'); if (w) w.click(); else this.pole.blur(); } });
  }
  get otwarte() { return !this.el.hidden && !this.znika; }
  /** wszystko, co da się znaleźć: okolice, schematy, struktury na postaci (z innymi nazwami) i te, które są tylko na schematach */
  pozycje() {
    const A = this.P.A, D = A.D, sp = D.spis, L = [], juz = new Set(), dod = p => { p.k = bezOgonkow([p.pl, p.la, p.dop, ...(p.inne || [])].filter(Boolean).join(' | ')); if (p.mies) p.mk = p.mies.map(m => [bezOgonkow(m), m]); L.push(p); };
    for (const [id, q] of Object.entries(sp.okolice)) if (id !== 'o-cala-postac' && (q.st || []).length) { const [a, b] = q.podstawa && q.kr ? [q.kr] : q.n.split(' – '); dod({ rodzaj: 'okolica', id, pl: a, dop: b, la: q.la, waga: -1, gr: GRUPY[q.rej] || 'Okolice', tryb: q.tryb || 'uklad' }); }
    if (this.P.spacer.jest) dod({ rodzaj: 'okolica', id: 'spacer', spacer: true, pl: 'Spacer po uchu', dop: 'przewód, jama bębenkowa, przedsionek', waga: -1, gr: 'Zmysły', tryb: 'zmysly' });
    const O = this.P.oko; for (const [id, n, la, widok] of O.okolice) { const [a, b] = n.split(' – '); dod({ rodzaj: 'okolica', id, oko: true, widok, pl: a, dop: b, la, waga: -1, gr: 'Zmysły', tryb: 'zmysly' }); }
    for (const s of this.P.schematy.spis) dod({ rodzaj: 'schemat', id: s.id, pl: s.tytul, la: s.la, dop: s.grupa, waga: 0, gr: s.grupa, tryb: s.tryb || 'uklad', tryby: s.tryby });
    for (const G of D.grupy.values()) { juz.add(G.id); dod({ rodzaj: 'nerw', id: G.klucz, pl: G.pl, la: G.la, inne: G.inne, mies: G.mies, waga: .1 + G.poziom * .1 }); }
    const ser = new Map(); for (const S of D.st.values()) { juz.add(S.id); if (S.bezNapisu) continue; const tr = S.tryb || null, rod = S.p ? 'miejsce' : /^(zwoj|jadro|bryla)$/.test(S.rodzaj) ? 'komorki' : 'nerw'; if (S.cz != null) { const n = (ser.get(S.id) || 0) + 1; ser.set(S.id, n); if (n === 1) dod({ tryb: tr, rodzaj: rod, id: S.id, pl: S.pl, la: S.la, inne: S.inne, mies: S.mies, waga: S.poziom * .2 }); if (S.nazwa) dod({ tryb: tr, rodzaj: rod, id: S.klucz, pl: S.nazwa, la: S.la, waga: 1 + S.poziom * .2 }); } else dod({ tryb: tr, rodzaj: rod, id: S.klucz, pl: S.nazwa || S.pl, la: S.la, inne: S.inne, mies: S.mies, waga: S.poziom * .2 }); }
    for (const [id, pl, la, inne] of this.P.spacer.spis) if (!juz.has(id)) { juz.add(id); dod({ rodzaj: 'miejsce', id, spacer: true, pl, la, inne, waga: .9, tryb: 'zmysly' }); } for (const [id, pl, la, inne, poz] of O.spis) if (!juz.has(id)) { juz.add(id); dod({ rodzaj: 'miejsce', id, oko: true, pl, la, inne, waga: poz * .2, tryb: 'zmysly' }); } const R = this.P.rejestr; if (R) for (const s of this.P.schematy.spis) for (const id of s.cele || []) if (!juz.has(id) && R[id]) { juz.add(id); dod({ rodzaj: 'nerw', id, pl: R[id][0], la: R[id][1], inne: R[id][7], waga: 1.2, schemat: s.id }); } return L;
  }
  wiersz(p) { const zn = { okolica: () => ik('postac'), schemat: () => ik('schemat') }[p.rodzaj], e = h('button', { type: 'button', class: 'an-wynik' + (p.rodzaj === 'okolica' && this.P.A.okol === p.id ? ' an-tu' : ''), html: zn ? null : ZNACZEK[p.rodzaj] || ZNACZEK.nerw, onclick: () => { this.zamknij(); this.P.przejdz(p); } }, zn && zn(), h('span', {}, Wielka(p.pl), p.porusza ? h('small', {}, 'porusza: ' + p.porusza) : p.dop && p.rodzaj === 'okolica' ? h('small', {}, p.dop) : p.la ? h('i', { lang: 'la' }, p.la.replace(/^~/, '')) : null), p.rodzaj === 'schemat' && h('em', { class: 'an-rodzaj' }, 'schemat'), obcy(p, this.P.A.tryb) && h('em', {}, p.tryb === 'zmysly' ? 'Zmysły' : 'Układ nerwowy')); return e; }
  pokaz() {
    const wpis = bezOgonkow(this.pole.value.trim()); if (wpis === 'miernik') { this.pole.value = ''; this.zamknij(); this.P.miernik(true); return; } const L = [], tryb = this.P.A.tryb; if (!wpis) {
      const G = new Map(); for (const p of this.P_) if (p.rodzaj === 'okolica' && p.tryb === tryb) (G.get(p.gr) || G.set(p.gr, []).get(p.gr)).push(p); for (const [g, T] of G) L.push(h('h3', {}, G.size > 1 ? g : 'Okolice'), ...T.map(p => this.wiersz(p))); const S = this.P_.filter(p => p.rodzaj === 'schemat' && !obcy(p, tryb)); if (S.length) L.push(h('h3', {}, 'Schematy'), ...S.map(p => this.wiersz(p)));
    } else {
      const sl = wpis.split(/\s+/), W = []; for (const p of this.P_) {
        if (!sl.every(s => p.k.includes(s))) { const m = p.mk && wpis.length > 3 && p.mk.find(([k]) => sl.every(s => (' ' + k).includes(' ' + s))); if (m) W.push([300 + (p.waga || 0) * 12 + p.mk.length * .2, { ...p, porusza: m[1] }]); continue; }                 // wpisany mięsień prowadzi do nerwu, który go unerwia
        const nazwy = p.k.split(' | '), dobrze = nazwy.some(n => n.startsWith(wpis)), slowa = sl.every(s => (' ' + p.k).match(new RegExp('[ |]' + s.replace(/[^a-z0-9]/g, '.')))); W.push([(dobrze ? 0 : slowa ? 1 : 2) * 100 + (p.rodzaj === 'schemat' ? 60 : 0) + (p.waga || 0) * 12 + p.pl.length * .3 + (obcy(p, tryb) ? 20 : 0), p]); }   // przy tym samym dopasowaniu struktury przed schematami const naz = new Map(); for (const [n, p] of W) if (p.rodzaj !== 'schemat' && p.rodzaj !== 'okolica') { const k = bezOgonkow(p.pl); naz.set(k, Math.min(n, naz.get(k) ?? 1e9)); } for (const x of W) if (x[1].rodzaj === 'schemat') x[0] = Math.max(x[0], (naz.get(bezOgonkow(x[1].pl)) ?? -1) + .01);          // schemat o tej samej nazwie co struktura stoi tuż za nią
      W.sort((a, b) => a[0] - b[0]);
      if (!W.length) L.push(h('p', { class: 'an-nic' }, 'Nie ma takiej nazwy w atlasie. Spróbuj samego początku słowa, np. „promien”.')); L.push(...W.slice(0, 40).map(x => this.wiersz(x[1])));
    } this.lista.className = 'an-wyniki'; this.lista.replaceChildren(...L); this.lista.scrollTop = 0;
  }
  opcje() { const A = this.P.A, noc = A.mot === 'noc', la = A.napisy.jezyk === 'la', g = (i, t, f) => h('button', { type: 'button', onclick: f }, ik(i), t); this.stopka.replaceChildren(g(noc ? 'slonce' : 'ksiezyc', noc ? 'Dzień' : 'Noc', () => { A.motyw(noc ? 'dzien' : 'noc'); this.opcje(); }), g('jezyk', la ? 'Nazwy polskie' : 'Nazwy łacińskie', () => { A.napisy.ustJezyk(la ? 'pl' : 'la'); this.P.oko.rys(); this.opcje(); }), g('zrodla', 'Źródła modeli', () => this.zrodla())); }
  /** podpisy i licencje modeli, z których korzysta atlas (dane/nerwy/zrodla.json) */
  zrodla() {
    const sp = this.P.A.D.spis, uch = this.P.spacer.zrodla, jest = k => k === 'wlasne' || k === 'bp3d' || Object.values(sp.paczki).some(p => p.zr === k); this.gora.replaceChildren(h('button', { type: 'button', class: 'an-zamknij', 'aria-label': 'Wróć do spisu', onclick: () => { this.naglowek(); this.pokaz(); } }, ik('wroc')), h('h2', {}, 'Źródła modeli'), this.x()); this.lista.className = 'an-zrodla'; this.lista.scrollTop = 0;
    this.lista.replaceChildren(...[...Object.entries(sp.zrodla).filter(([k]) => jest(k) && !uch[k]), ...Object.entries(uch)].map(([, z]) => h('p', {}, Wielka(z.n) + '. ', z.lic && h('b', {}, 'Licencja: ' + z.lic + '. '), z.zmiany && h('small', {}, 'Zmiany: ' + z.zmiany + '.'), z.licUrl && h('small', {}, z.licUrl.replace(/^https?:\/\//, '')))));
  }
  x() { return h('button', { type: 'button', class: 'an-zamknij', 'aria-label': 'Zamknij', onclick: () => this.zamknij() }, ik('zamknij')); }
  naglowek() { this.gora.replaceChildren(ik('szukaj'), this.pole, this.x()); }
  otworz() { this.P_ = this.pozycje(); this.znika = false; clearTimeout(this.t); this.P.el.append(this.el); this.el.hidden = false; this.pole.value = ''; this.naglowek(); this.opcje(); this.pokaz(); this.el.getBoundingClientRect(); this.el.classList.add('an-jest'); if (matchMedia('(any-pointer: fine)').matches && !this.P.dotyk) this.pole.focus({ preventScroll: true }); }      // na dotyku klawiatura zasłoniłaby spis, więc wysuwa się dopiero po dotknięciu pola
  zamknij() { if (this.el.hidden) return; this.znika = true; this.pole.blur(); this.el.classList.remove('an-jest'); this.t = setTimeout(() => { this.el.hidden = true; this.znika = false; }, this.P.A.bez ? 0 : 220); }
  wpisz(t) { this.pole.value = t; this.pokaz(); }
}
