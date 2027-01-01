// POWŁOKA ATLASU: wszystko, co leży na scenie i czego się dotyka. Zbudowana z poleceń silnika (OPIS_TECHNICZNY.md, p. 7), układ i zachowanie według WIZJA.md.
// Droga jest zawsze ta sama: cała postać → okolica → struktura → schemat. Strzałka wstecz cofa o jeden krok; krzyżyk karty wraca od razu do okolicy.
import { h, ik, guzik, czekanie, Wielka } from './ui.js';
import { opisStruktury, opisZRejestru, rysujKarte } from './karta.js';
import { Szukaj } from './szukaj.js';
import { Schematy } from './schematy.js';
import { Miernik } from './miernik.js';
import { Spacer } from './spacer.js';
import { Oko } from './oko.js';
import { odslon } from './odslon.js';
import { Plynnosc } from './plynnosc.js';


/** telefon poziomo (an-niski): ile ekranu u góry zajmują przyciski, a u dołu pasek widoków – w ten pas model domyślnie nie wchodzi (wymiary zgodne z powloka.css) */
const PAS_NISKI = { gora: 56, dol: 46, gasnie: { gora: 14, dol: 10 } };   // gasnie: od tej linii od brzegu model rozpływa się w tło (na długości ok. 54 px)
const ZMYSLY = [['oko', 'Oko'], ['ucho', 'Ucho'], ['wech', 'Węch'], ['smak', 'Smak'], ['skora', 'Skóra']], KROKOW = 12;

/** człon serii nerwów rdzeniowych („nerwy-szyjne.c6”) nie ma własnego wpisu, a schemat pyta o jego nazwę, np. w tytule karty po przecięciu */
const SERIE = { szyjne: 'szyjny', piersiowe: 'piersiowy', ledzwiowe: 'lędźwiowy', krzyzowe: 'krzyżowy' };
function czlonSerii(id) {
  const m = /^nerwy-(szyjne|piersiowe|ledzwiowe|krzyzowe)\.(c|th|l|s)(\d+)$/.exec(id); if (!m) return null;
  const seg = m[2][0].toUpperCase() + m[2].slice(1) + m[3];
  return { id, pl: `nerw ${SERIE[m[1]]} ${seg}`, la: null, skr: null, segmenty: null, wlokna: null, strona: null };
}
export class Powloka {
  constructor(A, el, o) {
    this.A = A; this.el = el; this.o = o; this.hist = []; this.skad = []; this.dotyk = false; this.rejestr = null;
    this.mgla = h('i', { class: 'an-mgla', 'aria-hidden': 'true' }); this.gora = h('header', { class: 'an-gora' }); this.gleb = h('div', { class: 'an-gleb', role: 'radiogroup', 'aria-label': 'Głębokość' }); this.kciuk = h('div', { class: 'an-pod-kciuk an-prawe' }); this.karta = h('aside', { class: 'an-karta an-mleko', 'aria-live': 'polite' }); this.pusto = h('div', { class: 'an-pusto an-mleko', hidden: true }); this.rozsun = h('div', { class: 'an-rozsun an-szklo', hidden: true }); this.widoki = h('div', { class: 'an-widoki', role: 'radiogroup', 'aria-label': 'Widok okolicy', hidden: true }); this.lupa = h('div', { class: 'an-lupa an-mleko', hidden: true });
    this.czekanie = czekanie(); el.append(this.mgla, this.pusto, this.gora, this.gleb, this.kciuk, this.rozsun, this.widoki, this.karta, this.lupa, this.czekanie);
    for (const e of [this.gora, this.gleb, this.kciuk, this.rozsun, this.widoki, this.karta]) this.wyjmij(e); el.addEventListener('pointerdown', e => { if (e.pointerType === 'touch') this.dotyk = true; if (this.lo && !this.lo.contains(e.target) && !e.target.closest('.an-wybor-okol')) this.zamknijListe(); }, { capture: true, passive: true });
    this.schematy = new Schematy(this); this.spacer = new Spacer(this); this.oko = new Oko(this); this.szukaj = new Szukaj(this); this.wyjmij(this.szukaj.el); if (typeof ATLAS_POMIAR !== 'undefined' && ATLAS_POMIAR && o.pomiar !== false) this.plynnosc = new Plynnosc(this);          // „Pomiar płynności”: tylko wydanie robocze (PRZYCISK_POMIARU w narzedzia/zbuduj.py)
    const na = A.na, st = { ...na }, lacz = (n, f) => { na[n] = (...a) => { const w = st[n] && st[n](...a); if (w !== false) f(...a); return w; }; };
    lacz('wybor', (S, x) => this.wybrano(S, x || {})); lacz('okolica', () => this.rys()); lacz('nadOkolica', id => { this.nad = id; if (!A.sk && !A.wyb) this.rys(); }); lacz('widok', () => this.rys()); lacz('tryb', () => this.rys()); lacz('motyw', () => { this.klasy(); this.oko.motyw(); this.schematy.motyw(); }); lacz('glebokosc', () => this.rysGlebokosc()); lacz('odbudowa', () => this.poWyborze()); lacz('rozsun', () => this.rysRozsun(A.sk && A.okolicaTeraz())); lacz('rozmiar', () => { this.klasy(); if (this.kl) this.rysKarte(); this.rys(); this.schematy.rozmiar(); }); lacz('lupa', p => this.rysLupe(p)); lacz('paczka', () => { this.znakCzekania(); if (this.kl && this.czeka) this.rysKarte(); }); lacz('gest', () => { if (this.szukaj.otwarte) this.szukaj.zamknij(); });
    if (!st.blad) na.blad = e => { console.error(e); if (e && e.kod === 'dane') this.komunikat('Nie udało się pobrać części atlasu. Sprawdź połączenie i spróbuj jeszcze raz.'); };
    document.addEventListener('keydown', this.fKl = e => { if (e.key !== 'Escape' || this.spacer.otwarty || A.koniec || A.ukryty || e.defaultPrevented) return; if (this.cofnij()) e.preventDefault(); });
    this.wejscieDoMozgowia(); this.bezDoklikniec();
    this.klasy(); this.rys(true); const q = new URLSearchParams(location.search); if (o.miernik || q.get('miernik') === '1') this.miernik(true); this.tSp = setTimeout(() => this.schematy.wczytajSpis(), 1500);
  }
  /** dotknięcie sceny (np. napisu) otwiera okolicę już przy podniesieniu palca, a kliknięcie dosyłane przez przeglądarkę trafiało w przycisk, który właśnie się pod palcem pojawił */
  bezDoklikniec() {
    let zeSceny = false; const scena = t => !!t.closest('.an-plotno, .an-napisy');
    this.el.addEventListener('pointerdown', e => { zeSceny = scena(e.target); }, true);
    this.el.addEventListener('click', e => { if (zeSceny && e.detail && !scena(e.target)) { e.preventDefault(); e.stopPropagation(); } }, true);
  }

  /** napis „mózgowie” to jedyne oczywiste dotykowe wejście do mózgowia; na telefonie, gdzie napisów mieści się mniej, przegrywał z nazwami nerwów */
  wejscieDoMozgowia() {
    const A = this.A, nap = A.napisy, k0 = nap.kropki.bind(nap), ile = A.W.napisy.ile.telefon; A.W.napisy.ile.telefon = [ile[0] + 1, ...ile.slice(1)];
    nap.kropki = (L, cal) => { const q = A.D.spis.okolice['o-cala-postac'], i = cal ? L.findIndex(x => { const j = cal.indexOf(x.S.id); return j >= 0 && q.nazwy[j][2] === q.warstwy.mozg; }) : -1; if (i > 0) L.unshift(...L.splice(i, 1)); return k0(L, cal); };
  }
  /** dotknięcia na przyciskach i kartach nie są gestami postaci */
  wyjmij(e) { for (const z of ['pointerdown', 'wheel', 'touchstart', 'gesturestart']) e.addEventListener(z, x => x.stopPropagation(), { passive: true }); }
  zdarzenie(n, ...a) { const f = this.A.na[n]; return f && f(...a); }
  blad(e, cicho) { if (cicho) console.warn(e); else this.A.blad(e); }
  komunikat(t, ms = 5200) { if (this.kom) this.kom.remove(); const k = this.kom = h('div', { class: 'an-komunikat an-mleko', role: 'status' }, t); this.el.append(k); setTimeout(() => k.remove(), ms); }
  klasy() { const u = this.A.urz, c = this.el.classList; c.toggle('an-tel', u === 'telefon'); c.toggle('an-tab', u === 'tablet'); c.toggle('an-komp', u === 'komputer'); c.toggle('an-pion', this.el.clientHeight > this.el.clientWidth); c.toggle('an-niski', this.el.clientHeight < 480 && u !== 'telefon'); }
  get tel() { return this.A.urz === 'telefon'; }
  get arkusz() { return this.tel || (this.el.clientHeight > this.el.clientWidth && this.el.clientWidth < 700); }              // karta jako arkusz od dołu; na tablecie, także w pionie, stoi z boku

  // ——— góra ekranu, głębokość, tryby ———
  rys(odRazu) {
    const A = this.A, q = A.sk && A.okolicaTeraz(), cal = !q, wyb = !!A.wyb, tel = this.tel, sch = q ? this.schematy.okolicy(A.okol) : this.schematy.wTrybie(), gz = sch.length ? guzik('schemat', q ? 'Schemat' : 'Schematy', () => (q && sch.length === 1 ? this.schematy.otworz(sch[0].id, null) : this.schematy.spisEkran(q ? A.okol : null)), { class: 'an-gl' }) : null, zm = this.zmysly(), wyjscie = !!this.o.na?.wyjscie || !!A.na.wyjscie, wstecz = !cal || wyb || wyjscie;
    const uch = q && q.rej === 'ucho' && this.spacer.jest ? guzik('dalej', 'Wejdź do ucha', () => this.spacer.otworz(), { class: 'an-gl' }) : q && A.okol === 'o-oczodol' && this.oko.jest ? guzik('dalej', 'Mięśnie oka', () => this.oko.otworz(null, 'miesnie', { okol: A.okol, tryb: A.tryb }), { class: 'an-gl' }) : null, [t, pod] = q ? ((A.widokTeraz() || {}).tyt ? [A.widokTeraz().tyt] : q.kr ? [q.kr, q.n.split(' – ')[1]] : q.n.split(' – ')) : [], la = q && q.la, h2 = q && h('h2', { class: t.length > 16 ? 'an-dlugi' : null }, t), tyt = q && h('div', { class: 'an-tytul' }, this.rodzina(q).length > 1 ? h('button', { type: 'button', class: 'an-wybor-okol', 'aria-haspopup': 'menu', 'aria-expanded': String(!!this.lo), title: q.podstawa ? 'Inne części mózgowia' : 'Inne okolice tego zmysłu', onclick: () => this.listaOkolic() }, h2, ik('dalej')) : h2, la ? h('p', { lang: 'la' }, la) : pod && h('p', { class: 'an-pol' }, pod));
    if (!q) this.skad.length = 0; if (!q || this.rodzina(q).length < 2) this.zamknijListe();
    const tryby = () => h('div', { class: 'an-tryby an-szklo', role: 'tablist', 'aria-label': 'Tryb atlasu' }, [['uklad', 'Układ nerwowy'], ['zmysly', 'Zmysły']].map(([k, n]) => h('button', { type: 'button', role: 'tab', 'aria-selected': String(A.tryb === k), onclick: () => this.ustTryb(k) }, n)));
    this.gora.replaceChildren(...[wstecz && guzik('wroc', '', () => this.cofnij(), { 'aria-label': cal && !wyb ? 'Zamknij atlas' : 'Wróć' }), q ? tyt : tryby(), !q && h('span', { class: 'an-rozporka' }), cal && !wyb && zm.length ? this.kamee() : null, !wyb && !tel && uch, !wyb && !tel && gz, (!wyb || tel) && guzik('szukaj', '', () => this.szukaj.otworz(), { 'aria-label': 'Szukaj i spis' })].filter(Boolean)); const nad = cal && !wyb && this.nad && this.maOkolice(this.nad) && A.D.spis.okolice[this.nad];          // kadr całej postaci stoi na okolicy: wejść do niej można tylko świadomie, tym przyciskiem (albo nazwą)
    this.kciuk.replaceChildren(...[nad && guzik('dalej', 'Otwórz: ' + this.krotka(nad), () => A.lec(this.nad), { class: 'an-otworz' }), ...(tel && !wyb ? [uch, gz] : [])].filter(Boolean));
    this.el.classList.toggle('an-w-okolicy', !!q); const pusto = A.tryb !== 'uklad' && cal && !wyb && !zm.length; this.pusto.hidden = !pusto; if (pusto) this.pusto.replaceChildren(h('div', { class: 'an-medale' }, ZMYSLY.map(([k]) => h('i', { class: 'an-medal an-m-' + k }))), h('h2', {}, 'Zmysły są w budowie'), h('p', {}, 'Oko, ucho, węch, smak i czucie skóry pojawią się tutaj, jeden po drugim.'));
    this.rysGlebokosc(); this.rysRozsun(q); this.rysWidoki(); this.podNaglowkiem(); this.plynnosc?.rys(); this.marginesy(odRazu); this.prostokaty(); this.oko.rys(); this.znakCzekania();
  }
  /** telefon: przełącznik widoków (i to, co pod nim) zaczyna się pod nagłówkiem, także dwuwierszowym z dwuwierszowym podtytułem */
  podNaglowkiem() {
    const t = this.tel && this.gora.querySelector('.an-tytul'), y = t ? Math.max(62, Math.ceil(t.getBoundingClientRect().bottom - this.el.getBoundingClientRect().top) + 2) : 62;
    this.widoki.style.top = this.tel ? y + 'px' : ''; this.nagl = y;
    if (!this.krojeOk && document.fonts?.status === 'loading') document.fonts.ready.then(() => { this.krojeOk = 1; if (this.el.isConnected) this.podNaglowkiem(); });
  }
  // ——— czekanie na bryły ———
  /** czy w tym miejscu brakuje jeszcze brył: własnych okolicy, zdjęcia przekroju albo tła, które właśnie się pobiera (dokładniejsze wersje i nerwy się nie liczą) */
  brakBryl() {
    const A = this.A, sp = A.D.spis; if (!sp || this.oko.otwarty || this.spacer.otwarty || this.schematy.otwarty) return false; const zdj = A.sk && (A.widokTeraz() || {}).zdj;
    return Object.entries(sp.paczki).some(([n, p]) => !A.gotowe.has(n) && (!p.tryb || p.tryb === A.tryb) && (p.typ === 'zdjecie' ? n === zdj && !(A.zdjZle && A.zdjZle.has(n))
      : p.typ === 'bryly' && (p.wlasne ? !!A.sk && (p.id || []).some(id => A.potrzebna(id, n)) : !p.lod && !p.od && A.wToku.has(n))));
  }
  /** nić widać od wejścia do narysowania klatki z bryłami; jeśli od dłuższej chwili nic się nie pobiera (np. brak sieci), gaśnie */
  znakCzekania() {
    clearTimeout(this.tCz); const A = this.A, z = this.czekanie.classList, t = performance.now(), brak = this.brakBryl();
    // wchodzimy gdzie indziej, a bryły dopiero płyną: nazwy z miejsca, z którego wychodzimy, znikają od razu (inaczej bledną pod znakiem, już pod nowym tytułem)
    const m = [A.tryb, A.okol, A.sk && (A.widokTeraz() || {}).id].join(); if (brak && this.mCz != null && this.mCz !== m && A.napisy) { A.napisy.wyczysc(); A.brud = true; A.zadanie(); } this.mCz = m;
    if (brak) { if (A.wToku.size || this.ruchCz == null) this.ruchCz = t; z.toggle('an-widac', t - this.ruchCz < 4000); this.tCz = setTimeout(() => this.znakCzekania(), 150); return; }
    this.ruchCz = null; if (z.contains('an-widac')) requestAnimationFrame(() => requestAnimationFrame(() => { if (this.brakBryl()) this.znakCzekania(); else z.remove('an-widac'); }));
  }
  /** kamee zmysłów; tu – zmysł, na którego ekranie jesteśmy */
  kamee(tu) { return h('nav', { class: 'an-zmysly', 'aria-label': 'Zmysły' }, this.zmysly().map(([k, n, L]) => h('button', { type: 'button', 'aria-current': k === tu ? 'page' : null, onclick: () => { if (k === tu) return; this.oko.zamknij(); if (L[0] === 'oko') this.oko.otworz(); else if (L[0] === 'spacer') this.spacer.otworz(); else this.A.lec(L[0]); } }, h('i', { class: 'an-medal an-m-' + k }), h('span', {}, n)))); }
  /** przełącznik widoków okolicy: same nazwy w jednym rzędzie, bieżąca na jasnym polu. Pokazuje się tylko tam, gdzie widoki są */
  rysWidoki() {
    const A = this.A, W = A.widokiOkolicy(), t = A.widokTeraz(), k = A.okol + '|' + W.map(w => w.id).join(); this.widoki.hidden = W.length < 2; this.el.classList.toggle('an-ma-widoki', W.length > 1); if (W.length < 2) return;
    if (this.widoki.dataset.k !== k) { this.widoki.dataset.k = k; this.widoki.replaceChildren(h('div', { class: 'an-widoki-rz an-szklo' }, W.map(w => h('button', { type: 'button', role: 'radio', 'data-w': w.id, onclick: () => A.ustWidok(w.id, { skad: 'pasek' }) }, w.n)))); }
    if (!this.obW) { this.obW = new ResizeObserver(() => this.wybranyWDostepie()); this.obW.observe(this.widoki); this.widoki.addEventListener('scroll', () => this.brzegiWidokow(), { passive: true }); }
    const rz = this.widoki.firstElementChild; if (this.rzW !== rz) { if (this.rzW) this.obW.unobserve(this.rzW); this.obW.observe(this.rzW = rz); }
    for (const b of this.widoki.querySelectorAll('button')) { const jest = b.dataset.w === t.id; if (b.getAttribute('aria-checked') !== String(jest)) { b.setAttribute('aria-checked', String(jest)); if (jest && this.widoki.scrollWidth > this.widoki.clientWidth + 2) this.widoki.scrollTo({ left: b.offsetLeft - (this.widoki.clientWidth - b.offsetWidth) / 2, behavior: A.bez ? 'auto' : 'smooth' }); } }
    this.brzegiWidokow();
  }
  /** pasek widoków: brzeg gaśnie tylko po tej stronie, w którą da się przewinąć */
  brzegiWidokow() { const w = this.widoki, z = w.classList, reszta = w.scrollWidth - w.clientWidth; z.toggle('an-wiecej-l', w.scrollLeft > 2); z.toggle('an-wiecej-p', w.scrollLeft < reszta - 2); }
  /** po zmianie szerokości (karta, obrót ekranu, wczytane kroje) wybrany widok wraca w całości na widok, poza wygaszony brzeg */
  wybranyWDostepie() {
    const w = this.widoki, b = w.querySelector('[aria-checked=true]'); if (b && w.clientWidth && w.scrollWidth > w.clientWidth + 2) {
      const r = b.getBoundingClientRect(), od = r.left - w.getBoundingClientRect().left + w.scrollLeft, m = Math.max(0, Math.min(this.tel ? 40 : 54, (w.clientWidth - r.width) / 2)), x = Math.min(od - m, Math.max(w.scrollLeft, od + r.width + m - w.clientWidth));
      if (Math.abs(x - w.scrollLeft) > 1) w.scrollLeft = x; }
    this.brzegiWidokow();
  }
  /** kamee zmysłów, które mają już swoją okolicę: [klucz, nazwa, [okolice]] */
  zmysly() { const A = this.A, sp = A.D.spis; if (A.tryb === 'uklad' || !sp) return []; const W = Object.entries(sp.okolice).filter(([, q]) => q.tryb === 'zmysly' && (q.st || []).length), kt = q => q.zmysl || { oko: 'oko', ucho: 'ucho', 'smak-wech': /smak|język|kub/i.test(q.n) ? 'smak' : 'wech', skora: 'skora' }[q.rej]; return ZMYSLY.map(([k, n]) => [k, n, W.filter(([, q]) => kt(q) === k).map(x => x[0])]).map(x => (x[0] === 'oko' && this.oko.jest ? [x[0], x[1], ['oko', ...x[2]]] : x[0] === 'ucho' && !x[2].length && this.spacer.jest ? [x[0], x[1], ['spacer']] : x)).filter(x => x[2].length); }          // oko: kamea otwiera rozkładaną gałkę; ucho: dopóki nie ma jego okolicy, kamea prowadzi prosto do spaceru
  ustTryb(t) { const A = this.A; if (A.tryb === t) return; this.oko.zamknij(); this.hist.length = 0; A.ustTryb(t); if (A.K.m > 1.1) A.lec('calosc'); this.rys(); }
  rysGlebokosc() { const A = this.A, W = A.wezlyGl(), ust = A.wezelGl().id, wid = A.tryb === 'uklad' || !!A.sk; this.gleb.hidden = !wid || W.length < 2 || A.bezGl(); this.gleb.style.setProperty('--ile', W.length); { const leg = W.some(w => w.barwa); this.gleb.classList.toggle('an-legenda', leg); this.gleb.classList.toggle('an-zwarta', leg && W.length <= (this.tel ? 9 : 6)); } if (this.gleb.dataset.w !== W.map(w => w.id).join()) { this.gleb.dataset.w = W.map(w => w.id).join(); this.gleb.replaceChildren(...W.map(w => h('button', { type: 'button', role: 'radio', 'data-w': w.id, 'aria-label': w.n, style: w.barwa ? `--b:${w.barwa}` : null, onclick: () => { A.glebokosc(w.id); this.mignij(); } }, h('span', {}, w.n)))); } for (const b of this.gleb.children) b.setAttribute('aria-checked', String(b.dataset.w === ust)); }
  /** po zmianie głębokości przez chwilę widać nazwy wszystkich węzłów */
  mignij() { clearTimeout(this.tMg); this.gleb.classList.add('an-pokaz'); this.tMg = setTimeout(() => this.gleb.classList.remove('an-pokaz'), 1400); }
  /** suwak rozsuwania brył (tylko w okolicy, która ma pole rozsun=); ustawienie z zewnątrz przesuwa też gałkę */
  rysRozsun(q) {
    const A = this.A, v = q && A.widokTeraz(), jest = q && q.rozsun && (!v || v.rozsun != null), [a, b] = (q && q.rozsunNazwy) || ['złożone', 'rozłożone']; this.rozsun.hidden = !jest; this.el.classList.toggle('an-ma-rozsun', !!jest); if (!jest) return; let s = this.rozsun.querySelector('input');
    if (!s || this.rozsun.dataset.o !== A.okol) { this.rozsun.dataset.o = A.okol; s = h('input', { type: 'range', min: 0, max: 1000, 'aria-label': `Od „${a}” do „${b}”`, oninput: () => { A.rozsun(s.value / 1000); } }); this.rozsun.replaceChildren(h('span', {}, a), s, h('span', {}, b)); }
    s.value = Math.round(A.rozsun() * 1000); s.style.setProperty('--k', A.rozsun());
  }
  /** ile ekranu zajmują nakładki: środek obrazu przesuwa się do wolnego miejsca. Tablet w pionie: karta stoi u góry, więc obraz idzie pod nią na całą szerokość, a nie na wąski pas obok */
  marginesy(odRazu) { const wd0 = this.A.widokTeraz(), jest = this.karta.classList.contains('an-jest') && !(wd0 && wd0.ciecie && this.el.classList.contains('an-pion') && !this.tel),          // przekrój na tablecie w pionie: karta mieści się nad obrazem, nic się nie przesuwa
      zm = !!this.gora.querySelector('.an-zmysly'),
      g = this.tel ? (zm ? 122 : this.widoki.hidden ? Math.max(58, (this.nagl || 62) - 4) : (this.nagl || 62) + 42) : zm && this.el.classList.contains('an-pion') ? 56 : this.el.classList.contains('an-niski') ? PAS_NISKI.gora + (zm ? 14 : 0) : 0, zw = !this.gleb.hidden && this.gleb.classList.contains('an-zwarta') && (this.tel ? Math.ceil(this.gleb.children.length / 2) * 32 + 8 + 56 : this.el.classList.contains('an-pion') ? 78 : 0), nisko = this.el.classList.contains('an-niski'), wd = (this.tel || this.widoki.hidden ? 0 : nisko ? PAS_NISKI.dol : 62) + zw,                    // zwarta legenda (do sześciu barw) stoi w rzędach pod obrazem
      lw = nisko && !this.gleb.hidden && this.gleb.classList.contains('an-legenda') ? this.gleb.offsetLeft + this.szerLegendy() : 0,          // telefon poziomo: nazwy legendy mają własną kolumnę, model i jego podpisy stoją obok
      bez = { gora: g, dol: wd, lewy: lw, prawy: 0 };
    this.el.classList.toggle('an-pas', !this.tel && !this.widoki.hidden && !(jest && this.arkusz));          // pod paskiem widoków preparat rozpływa się w tło, zamiast pod nim leżeć (silnik: pasWidokow)
    this.A.pasyE = nisko ? PAS_NISKI.gasnie : { gora: this.tel ? (jest && this.arkusz ? 60 : g) : this.el.clientHeight > this.el.clientWidth ? 66 : 0, dol: wd && !(jest && this.arkusz) ? wd + (this.rozplywZDanych() ? 4 : -22) : 0 }; this.A.napisy.pomin = lw ? new Set([...this.gleb.querySelectorAll('span')].map(s => s.textContent)) : null;          // preparat, który rozpływa się tylko przez pasek, gaśnie dopiero za jego połową – inaczej ginęłoby to, co leży tuż nad nim (nerka w polach Heada)
    this.A.margines(!jest ? bez : this.arkusz ? { ...bez, dol: Math.min(this.karta.offsetHeight + 8, this.el.clientHeight * .5) } : this.el.classList.contains('an-pion') && this.karta.offsetHeight < this.el.clientHeight * (this.A.sk && (this.A.okolicaTeraz() || {}).kartaGora || .46) ? { ...bez, gora: Math.max(g, 84 + this.karta.offsetHeight + 8) } : { ...bez, prawy: 316 + 20 }, { odRazu, baz: bez }); }
  /** czy okolica (albo widok) sama prosi o rozpływanie się preparatu (pole rozplyw w danych) */
  rozplywZDanych() { const A = this.A, q = A.sk && A.okolicaTeraz(), w = q && A.widokTeraz(); return !!q && !!((w && w.rozplyw) ?? q.rozplyw); }
  /** od lewego brzegu legendy do końca jej najdłuższej nazwy */
  szerLegendy() { let w = this.gleb.offsetWidth; for (const s of this.gleb.querySelectorAll('span')) w = Math.max(w, s.offsetLeft + s.offsetWidth); return w; }
  /** prostokąty, na których nie wolno postawić napisu ani kropki: przyciski, tytuł, nić głębokości, licznik, a na ekranie pionowym także karta (pod nią jest jeszcze miejsce) */
  prostokaty() {
    const b = this.el.getBoundingClientRect(), W = [], k = this.karta.classList.contains('an-jest'), dod = (e, w = 0) => { const r = e.getBoundingClientRect(); if (r.width) W.push({ x: r.left - b.left, y: r.top - b.top, w: r.width + w, h: r.height }); }; for (const e of this.gora.children) if (!e.classList.contains('an-rozporka')) dod(e.classList.contains('an-tytul') ? e.firstChild : e); for (const e of this.kciuk.children) if (!k) dod(e); if (!this.gleb.hidden && !k) dod(this.gleb, this.gleb.classList.contains('an-legenda') && !(this.gleb.classList.contains('an-zwarta') && (this.tel || this.el.classList.contains('an-pion'))) ? Math.max(140, this.szerLegendy() - this.gleb.offsetWidth + 8) : 58); if (!this.rozsun.hidden && !(k && this.arkusz)) dod(this.rozsun); if (!this.widoki.hidden && !(k && this.arkusz)) dod(this.widoki); if (this.m) dod(this.m.el); if (this.plynnosc && !this.plynnosc.el.hidden && !k) dod(this.plynnosc.el);
    if (k && !this.arkusz && this.el.clientHeight > this.el.clientWidth) W.push({ x: this.el.clientWidth - 336, y: 84, w: 336, h: this.karta.offsetHeight + 6, karta: true }); this.A.napisy.zajete = W; this.A.napisy.trzeba = true;
  }

  // ——— wybór i karta ———
  /** opis karty dla dowolnej struktury: z postaci (dociąga jej paczkę) albo z samego rejestru */
  async opis(id) { const y = await this.A.szczegoly(id); return y ? opisStruktury(this.A, y) : opisZRejestru(await this.wczytajRejestr(), id); }
  wczytajRejestr() { return (this.rejP ||= this.A.D.spis && this.A.D.spis.rejestr ? this.A.paczki.wez('rejestr').then(q => (this.rejestr = q[1].r)).catch(() => (this.rejP = null)) : Promise.resolve(null)); }
  struktura(id) { const S = this.A.D.st.get(id) || this.A.D.grupy.get(id), q = this.rejestr && this.rejestr[id]; return S ? { id, pl: S.nazwa || S.pl, la: S.la || null, skr: S.skr || null, segmenty: S.seg || (q && q[3]) || null, wlokna: (q && q[4]) || null, strona: S.s || (q && q[5]) || null } : q ? { id, pl: q[0], la: q[1], skr: q[2], segmenty: q[3], wlokna: q[4], strona: q[5] } : czlonSerii(id); }
  jestNaPostaci(id) { return !!id && this.A.jest(id) && !this.tylkoOko(id); }
  /** główne miejsce tej struktury to rozkładane oko (rogówka, dźwigacz powieki); na postaci jest tylko tłem okolicy powiek, więc szukanie i schematy prowadzą do oka */
  tylkoOko(id) { const D = this.A.D, S = D.st.get(id) || D.grupy.get(id); return !!S && this.oko.ma(S.id) && !!this.oko.okolica(S.okolica); }
  /** czy tę strukturę (albo cały schemat s, gdy nic nie jest wybrane) pokazuje rozkładane oko, a nie postać */
  wOku(id, s) { return id ? !this.jestNaPostaci(id) && this.oko.ma(id) : !!s && this.oko.jest && (s.okolice || []).some(o => this.oko.okolica(o)) && !(s.okolice || []).some(o => this.maOkolice(o)); }
  maOkolice(id) { const q = this.A.D.spis.okolice[id]; return !!(q && (q.st || []).length); }
  /** zapamiętany krok: co było wybrane i skąd patrzyliśmy */
  krok_() { const A = this.A, K = A.K; return { wyb: A.wyb && [A.wyb.klucz, A.wyb.str], okol: A.okol, wid: A.sk && A.widokiOkolicy().length ? A.wid : null, cam: { az: K.az, el: K.elw, cel: K.cel.slice(), m: K.m } }; }
  /** zdarzenie z silnika: coś wybrano (albo S = null – odznaczono) */
  wybrano(S, { skad } = {}) { if (skad === 'cofnij') { setTimeout(() => this.poWyborze()); return; } if (S) { if (!this.A.wyb || this.A.wyb.klucz !== (S.klucz || S.id)) { this.hist.push(this.krok_()); if (this.hist.length > KROKOW) this.hist.shift(); } } else this.hist.length = 0; this.oczek = S; setTimeout(() => this.gdyWybrane(S, 0)); }
  /** pierwszy wybór struktury może poczekać na swoją paczkę brył: karta zmienia się dopiero z nią, inaczej zostałaby na poprzedniej */
  gdyWybrane(S, n) { const y = this.A.wyb; if (this.oczek !== S || !this.el.isConnected) return; if (S && n < 240 && (!y || y.klucz !== (S.klucz || S.id))) { setTimeout(() => this.gdyWybrane(S, n + 1), 50); return; } this.poWyborze(); }
  poWyborze() { const y = this.A.wyb; this.kl = y ? y.klucz : null; if (y) this.rysKarte(); else { this.karta.classList.remove('an-jest'); this.el.classList.remove('an-z-karta'); } this.rys(); }
  rysKarte() {
    const A = this.A, y = A.wyb; if (!y) return; this.czeka = !!A.wToku.size; const s = this.schematy.dla(y.grupa ? y.grupa.id : y.L[0].id), o = (this.tel || this.el.clientHeight < 640) && !A.sk && (y.grupa || y.L[0]).poziom && !(A.D.spis.okolice[this.okolicaKarty(y)] || {}).podstawa ? null : this.okolicaKarty(y) /* telefon i niski ekran, cała postać: drugi przycisk zabierałby treść karty – do okolicy prowadzi „Otwórz: …” po zbliżeniu */, d = opisStruktury(A, { L: y.grupa ? y.grupa.czl.map(k => A.D.st.get(k)).filter(Boolean) : y.L, G: y.grupa, klucz: y.klucz }), odcisk = JSON.stringify(d) + (s ? s.id : '') + (o || ''); if (this.kartaK === y.klucz && this.karta.classList.contains('an-jest') && this.kartaD === odcisk) return; this.kartaK = y.klucz; this.kartaD = odcisk;
    rysujKarte(this.karta, d, { zamknij: () => this.zamknijKarte(), dalej: k => this.zKarty(k, y.str), przyciski: [s && h('button', { type: 'button', class: 'an-przejscie', onclick: () => this.schematy.otworz(s.id, y.grupa ? y.grupa.id : y.L[0].id) }, ik('schemat'), 'Rozłóż na schemat'), o && h('button', { type: 'button', class: 'an-przejscie an-do-okolicy', onclick: () => this.skok(o, o === 'o-' + (y.grupa || y.L[0]).id ? null : [y.klucz, y.str]) }, ik('dalej'), 'Otwórz: ' + this.krotka(A.D.spis.okolice[o]))].filter(Boolean) }); this.karta.classList.add('an-jest'); this.el.classList.add('an-z-karta'); this.brzegKarty(this.karta.querySelector('.an-tresc'));
  }
  /** treść karty, która nie mieści się w całości, gaśnie u dołu (klasa an-dalej) – widać, że jest dalszy ciąg */
  brzegKarty(t) { if (!t) return; const f = () => t.classList.toggle('an-dalej', t.scrollHeight - t.scrollTop - t.clientHeight > 4); t.addEventListener('scroll', f, { passive: true }); new ResizeObserver(f).observe(t); t.addEventListener('toggle', e => { f(); const d = e.target; if (!d.open || !this.el.classList.contains('an-niski')) return; const r = d.getBoundingClientRect(), q = t.getBoundingClientRect(), o = Math.min(r.bottom - q.bottom, r.top - q.top); if (o > 0) t.scrollTop += o; }, true); requestAnimationFrame(f); }
  // ——— okolice mózgowia ———
  /** wszystkie zbudowane okolice mózgowia (w spisie mają wspólną podstawę) – nowa dochodzi sama */
  /** okolice, między którymi przełącza lista pod tytułem: [identyfikator, nazwa, wejście]; mózgowie – wszystkie jego części, zmysły – wszystko, co należy do tego samego zmysłu */
  rodzina(q) {
    if (q.podstawa) return this.mozgowie().map(([id, x]) => [id, this.krotka(x), () => this.skok(id)]); if (q.tryb !== 'zmysly') return []; const z = this.zmysly().find(x => x[2].includes(this.A.okol)); if (!z) return []; const O = this.A.D.spis.okolice;
    return [...(z[0] === 'oko' && this.oko.jest ? this.oko.okolice.map(([id, n, , w]) => [id, n.split(' – ')[0], () => this.oko.otworz(null, w)]) : []), ...z[2].filter(id => O[id]).map(id => [id, this.krotka(O[id]), () => this.skok(id)]), ...(z[0] === 'ucho' && this.spacer.jest ? [['spacer', 'Spacer po uchu', () => this.spacer.otworz()]] : [])];
  }
  mozgowie() { const sp = this.A.D.spis; return sp ? Object.entries(sp.okolice).filter(([, q]) => q.podstawa && (q.st || []).length) : []; }
  krotka(q) { return q.kr || q.n.split(' – ')[0]; }
  /** dokąd prowadzi karta: do własnej okolicy struktury (o-…), a część mózgowia – do tej, w której ma swoje miejsce */
  okolicaKarty(y) { const A = this.A, S = y.grupa || y.L[0], wl = 'o-' + S.id, d = S.okolica; if (this.maOkolice(wl)) return wl === A.okol ? null : wl; return d && d !== A.okol && this.maOkolice(d) && (!A.sk || A.D.spis.okolice[d].podstawa) ? d : null; }          // z całej postaci karta prowadzi też do okolicy ciała, w której leży nerw
  /** odnośnik z karty: struktura spoza bieżącej okolicy otwiera tę, w której leży (inaczej stałaby sama na tle kości) */
  zKarty(k, str) { const A = this.A, S = A.D.st.get(k) || A.D.grupy.get(k) || [...A.D.st.values()].find(s => s.id === k), o = S && S.okolica; if (o && this.maOkolice(o) && A.D.spis.okolice[o].podstawa && !(A.sk && (S.czl || [S.klucz]).some(x => A.sk.has(x)))) return this.pokazNaPostaci(k); return A.wybierz(k, { str, skad: 'karta' }).then(w => { if (w) odslon(A).catch(e => this.blad(e, true)); return w; }); }
  /** przejście do innej okolicy, z wybraną strukturą albo bez; wstecz wraca tam, skąd się przyszło */
  async skok(o, wyb) {
    const A = this.A; if (o === A.okol) return; const z = A.sk ? { ...this.krok_(), hist: [...this.hist] } : null; this.hist.length = 0; if (A.wyb) await A.wybierz(null, { skad: 'spis' }); if (z) this.skad.push(z); const byl = this.skad.findIndex(p => p.okol === o); if (byl >= 0) this.skad.length = byl;          // powrót do odwiedzonej skraca ślad
    A.lec(o);
    if (wyb) { const w = A.wybierz(wyb[0], { str: wyb[1], skad: 'spis' }); this.hist.length = 0; await w; }
    this.rys();
  }
  wroc() { const A = this.A, p = this.skad.pop(); if (A.wyb) A.wybierz(null, { skad: 'cofnij' }); A.lec(p.okol, { czas: 900, widok: p.wid }); if (p.wyb) { this.hist = p.hist; A.wybierz(p.wyb[0], { str: p.wyb[1], lot: false, skad: 'cofnij' }); } this.poWyborze(); }
  listaOkolic() {
    if (this.lo) return this.zamknijListe(); const A = this.A, L = this.lo = h('div', { class: 'an-okolice an-mleko', role: 'menu', 'aria-label': A.okolicaTeraz()?.podstawa ? 'Części mózgowia' : 'Okolice tego zmysłu' }, this.rodzina(A.okolicaTeraz()).map(([id, n, wejdz]) => h('button', { type: 'button', role: 'menuitemradio', 'aria-checked': String(id === A.okol), onclick: () => { this.zamknijListe(); wejdz(); } }, n)));
    this.el.append(L); this.wyjmij(L); L.style.top = `${Math.round(this.gora.getBoundingClientRect().bottom - this.el.getBoundingClientRect().top + 6)}px`; this.gora.querySelector('.an-wybor-okol')?.setAttribute('aria-expanded', 'true');
  }
  zamknijListe() { if (!this.lo) return false; this.lo.remove(); this.lo = null; this.gora.querySelector('.an-wybor-okol')?.setAttribute('aria-expanded', 'false'); return true; }

  /** wynik szukania i odsyłacz: od razu na miejsce, w okolicy, do której struktura należy */
  async przejdz(p) { const A = this.A; if (p.spacer) return this.spacer.otworz(p.id === 'spacer' ? null : p.id); if (p.tryb && p.tryb !== A.tryb && !(p.tryby || []).includes(A.tryb)) this.ustTryb(p.tryb); if (p.oko) return this.oko.otworz(p.widok ? null : p.id, p.widok); if (p.rodzaj !== 'schemat') this.oko.zamknij(); if (p.rodzaj === 'okolica') { this.hist.length = this.skad.length = 0; if (A.wyb) await A.wybierz(null, { skad: 'spis' }); A.lec(p.id); return; } if (p.rodzaj === 'schemat') { this.schematy.otworz(p.id, null); return; } if (p.schemat && !this.jestNaPostaci(p.id)) { this.schematy.otworz(p.schemat, p.id); return; } this.pokazNaPostaci(p.id); }
  async pokazNaPostaci(id) { this.oko.zamknij(); const A = this.A, k = this.krok_(), S = A.D.st.get(id) || [...A.D.st.values()].find(s => s.id === id) || A.D.grupy.get(id); if (!S) return false; const maja = i => { const q = A.D.spis.okolice[i]; return !!q && (q.st || []).length > 0; }, moja = !maja(S.okolica) && (S.bryly || S.grupa) ? Object.keys(A.D.spis.okolice).find(i => maja(i) && A.D.spis.okolice[i].podstawa && (S.czl || [S.klucz]).some(x => A.D.spis.okolice[i].st.some(n => A.kluczSt(n) === x))) : null, o = moja || S.okolica, q = o && A.D.spis.okolice[o]; /* okolicy głównej jeszcze nie ma: struktura pokazuje się w tej okolicy mózgowia, która już ją ma */ let nowa = false; if (q && !(A.sk && A.sk.has(S.klucz)) && (q.st || []).length && (S.poziom > 1 || q.podstawa)) { nowa = A.okol !== o; A.ustOkolice(o); } A.trzymaj = true; let w = false; const ile = this.hist.length; try { w = await A.wybierz(id, { skad: 'spis', cele: true, nowa });
      // okolica główna ma strukturę na liście, ale jej nie pokazuje (nerwy błędnika w kości skroniowej): szukanie prowadzi do pierwszej innej, w której ją widać
      if (w && A.sk && !A.widacWybrana()) { const tam = A.okol, L = (S.czl || [S.klucz]), inne = Object.keys(A.D.spis.okolice).filter(i => i !== tam && i !== 'o-cala-postac' && (A.D.spis.okolice[i].st || []).some(n => L.includes(A.kluczSt(n)))), tr = i => A.D.spis.okolice[i].tryb || 'uklad', byl = A.tryb, idz = i => { if (tr(i) !== A.tryb) this.ustTryb(tr(i)); A.ustOkolice(i); }; inne.sort((x, y) => (tr(x) !== byl) - (tr(y) !== byl)); let jest = false; for (const i of inne) { idz(i); w = await A.wybierz(id, { skad: 'spis', cele: true, nowa: true }); if (jest = w && A.widacWybrana()) break; } if (inne.length && !jest) { idz(tam); w = await A.wybierz(id, { skad: 'spis', cele: true, nowa }); } this.hist.length = Math.min(this.hist.length, ile + 1); }
    } finally { A.trzymaj = false; }          // w trakcie wczytywania brył okolica zostaje
     if (this.hist.length) this.hist[this.hist.length - 1] = k; if (w) odslon(A).catch(e => this.blad(e, true)); return w; }

  // ——— powrót ———
  /** krzyżyk karty: zostajemy w tej samej okolicy. W małej wracamy do kadru sprzed wyboru, w dużej tylko wtedy, gdy wybór wyprowadził kamerę poza nią; na całej postaci kamera stoi tam, gdzie była */
  zamknijKarte() {
    const A = this.A, o = A.sk ? A.okol : null, w = o ? A.wid : null, p = this.hist.find(x => !x.wyb); if (!o) return A.wybierz(null, { skad: 'karta' });
    A.trzymaj = true; A.wybierz(null, { skad: 'karta' }); A.trzymaj = false; if (!A.malaOkolica() && !A.pozaKadrem()) return; if (p && p.okol === o && p.wid === w) this.kamera(p.cam); else if (w) A.ustWidok(w); else A.lec(o, { czas: 900 });
  }
  /** jeden krok wstecz; false = nie ma już dokąd. zostan = true: na całej postaci nie zamykaj atlasu, tylko odpowiedz false (systemowe „wstecz” obsługuje strona) */
  cofnij(zostan) {
    const A = this.A; if (this.plynnosc && this.plynnosc.cofnij()) return true; if (this.zamknijListe() || this.spacer.cofnij()) return true; if (this.szukaj.otwarte) { this.szukaj.zamknij(); return true; } if (this.schematy.otwarty) return this.schematy.cofnij(); if (this.schematy.zamknijSpis()) { this.rys(); return true; } if (this.oko.cofnij() || this.oko.powrot()) return true;
    if (A.sk && this.skad.length && !this.hist.length) { this.wroc(); return true; }
    if (A.wyb) { const p = this.hist.pop(); if (p && p.wyb) { A.ustOkolice(p.okol); A.wybierz(p.wyb[0], { str: p.wyb[1], lot: false, skad: 'cofnij' }); this.kamera(p.cam); } else { A.wybierz(null, { skad: 'cofnij' }); this.poWyborze(); if (p) { A.ustOkolice(p.okol); if (p.okol && A.sk) A.lec(p.okol, { czas: 900, widok: p.wid }); else this.kamera(p.cam); } } return true; }
    if (A.sk || A.K.m > 1.25) { A.lec('calosc'); this.rys(); return true; } if (A.na.wyjscie && !zostan) { A.na.wyjscie(); return true; } return false;
  }
  kamera(c) { const A = this.A; A.trzymaj = true; A.K.lec({ az: c.az, el: c.el, cel: c.cel, skala: c.m * A.K.calosc() }, A.bez ? 0 : 800).then(() => { A.trzymaj = false; A.przelicz(); A.zadanie(); }); }

  rysLupe(p) { const S = p && p.S, L = this.lupa; L.hidden = !S; if (!S) return; L.replaceChildren(h('b', {}, Wielka(S.nazwa || S.pl)), S.la ? h('i', { lang: 'la' }, S.la.replace(/^~/, '')) : ''); const w = L.offsetWidth, x = Math.max(8, Math.min(this.el.clientWidth - w - 8, p.x - w / 2)), y = p.y - L.offsetHeight - 46; L.style.transform = `translate(${Math.round(x)}px, ${Math.round(y < 8 ? p.y + 46 : y)}px)`; }
  miernik(t) { if (this.m) { this.m.zwolnij(); this.m = null; if (t === true && this.mBylo) { this.mBylo = false; return this.prostokaty(); } } if (t) { this.m = new Miernik(this); this.wyjmij(this.m.el); this.mBylo = true; } this.prostokaty(); }
  zwolnij() { clearTimeout(this.tSp); clearTimeout(this.tCz); this.obW?.disconnect(); document.removeEventListener('keydown', this.fKl); this.plynnosc?.zwolnij(); if (this.m) this.m.zwolnij(); this.schematy.zwolnij(); this.spacer.zamknij(); this.oko.zamknij(); this.zamknijListe(); for (const e of [this.mgla, this.gora, this.gleb, this.kciuk, this.karta, this.pusto, this.rozsun, this.widoki, this.lupa, this.czekanie, this.szukaj.el]) e.remove(); for (const k of ['an-tel', 'an-tab', 'an-komp', 'an-pion', 'an-w-okolicy', 'an-z-karta', 'an-ma-rozsun', 'an-ma-widoki', 'an-pas']) this.el.classList.remove(k); }
}
