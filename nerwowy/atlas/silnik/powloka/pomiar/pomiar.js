// POMIAR PŁYNNOŚCI (tylko wydanie robocze). Osobny plik pomiar.js – atlas wczytuje go po dotknięciu przycisku na ekranie startowym (../plynnosc.js).
// Sam otwiera po kolei stałą listę miejsc i w każdym mierzy: czas od wywołania do pierwszego i do pełnego obrazu, a potem ok. 3 s ruchu:
// średnią liczbę klatek na sekundę, najdłuższą klatkę i liczbę klatek dłuższych niż 50 ms. Otwiera wszystko tą samą drogą co dotknięcie ucznia.
// Niczego nie wysyła i niczego nie zapisuje poza pamięcią strony.
import { h } from '../ui.js';

export const STACJE = [
  { n: 'cała postać', typ: 'postac' },
  { n: 'splot ramienny', typ: 'okolica', id: 'o-splot-ramienny' },
  { n: 'pień – jądra nerwów', typ: 'okolica', id: 'o-jadra-nerwow-czaszkowych' },
  { n: 'wnętrze pnia – przekrój przez oliwki', typ: 'okolica', id: 'o-wnetrze-pnia', widok: 'przekroj-oliwki' },
  { n: 'jądra wzgórza – przekrój przedni', typ: 'okolica', id: 'o-wzgorze', widok: 'przekroj-przedni' },
  { n: 'jądra podstawne', typ: 'okolica', id: 'o-jadra-podstawne' },
  { n: 'oko – gałka rozłożona', typ: 'oko', widok: 'warstwy' },
  { n: 'oko – oczodół', typ: 'oko', widok: 'miesnie' },
  { n: 'ucho – spacer, jama bębenkowa', typ: 'ucho', miejsce: 'jama' },
  { n: 'schemat – drogi rdzeniowo-opuszkowe', typ: 'schemat', id: 's-drogi-rdzeniowo-opuszkowe' },
  { n: 'schemat – splot ramienny', typ: 'schemat', id: 's-splot-ramienny' },
];
// CZAS.budzet – tyle mniej więcej ma trwać całość: miejsce, które się nie wczyta w swoim limicie, dostaje „ponad … s” i pomiar idzie dalej
// (obiekt, żeby próba w przeglądarce bez karty graficznej mogła dać sobie więcej czasu i zmierzyć wszystkie miejsca)
export const CZAS = { budzet: 110000 };
const RUCH = 3000, DLUGO = 5000, STOP = Symbol('przerwane');

const teraz = () => performance.now(), liczba = (x, m = 1) => x.toFixed(m).replace('.', ','), sek = ms => liczba(ms / 1000, ms < 9950 ? 1 : 0) + ' s';
export const ocena = kl => (Math.round(kl) >= 50 ? 'płynnie' : Math.round(kl) >= 30 ? 'przycina' : 'wolno');

/** jedna linia bloku do skopiowania */
function linia(w) {
  if (w.brak) return 'pominięte – ' + w.brak; if (w.blad) return 'nie udało się – ' + w.blad;
  const X = [`obraz ${w.obraz == null ? 'ponad ' + sek(w.limit) : sek(w.obraz)}, pełny ${w.pelny == null ? 'ponad ' + sek(w.limit) : sek(w.pelny)}${w.pelny == null || w.pelny > DLUGO ? ' (długo)' : ''}`];
  if (w.kl != null) X.push(`${Math.round(w.kl)} kl./s, najgorsza ${Math.round(w.najgorsza)} ms, >50 ms: ${w.dlugie} z ${w.klatek}`, ocena(w.kl));
  if (w.ostrosc != null && w.ostrosc < .97) X.push(`ostrość w ruchu ${Math.round(100 * w.ostrosc)}%`); if (w.zPamieci) X.push('dane były już w pamięci');
  return X.join('; ');
}

class Pomiar {
  constructor(P, po) {
    this.P = P; this.A = P.A; this.po = po; this.stan = 'biegnie'; this.stop = false; this.sygnal = new Promise(r => { this.daj = r; }); this.wyniki = []; this.uwagi = new Set(); this.pobrane = 0; this.wTrakcie = null;
    // każdy nowy plik atlasu przychodzi jako <script> w nagłówku strony: licząc je, wiemy, czy miejsce miało dane już wcześniej
    this.ob = new MutationObserver(M => { for (const m of M) for (const e of m.addedNodes) if (e.tagName === 'SCRIPT') this.pobrane++; }); this.ob.observe(document.head, { childList: true });
    addEventListener('keydown', this.fKl = e => { if (e.key !== 'Escape') return; e.preventDefault(); e.stopPropagation(); this.cofnij(); }, true);
    document.addEventListener('visibilitychange', this.fWid = () => { if (document.hidden) this.przerwij('Pomiar przerwany: atlas zniknął z ekranu. Spróbuj jeszcze raz i nie przełączaj się w tym czasie na nic innego.'); });
    this.co = h('p', { class: 'an-pom-co', 'aria-live': 'polite' }, 'Przygotowuję…'); this.pasek = h('i');
    this.el = h('div', { class: 'an-pom', role: 'dialog', 'aria-label': 'Pomiar płynności' }, h('div', { class: 'an-pom-karta an-mleko' },
      h('div', { class: 'an-pom-tekst' }, h('b', {}, 'Mierzę płynność'), h('p', {}, 'Nie dotykaj ekranu. Atlas sam przejdzie przez kilka miejsc – do dwóch minut.'), this.co, h('div', { class: 'an-pom-pasek' }, this.pasek)),
      h('button', { type: 'button', class: 'an-guzik an-szklo an-pom-przerwij', onclick: () => this.przerwij() }, h('span', {}, 'Przerwij'))));
    P.el.append(this.el); P.wyjmij(this.el);
    // tablet, którego nikt nie dotyka przez dwie minuty, sam wygasiłby ekran i przerwał pomiar; gdzie przeglądarka nie umie go przytrzymać, trudno
    if (navigator.wakeLock) navigator.wakeLock.request('screen').then(b => { if (this.stan === 'biegnie') this.blokada = b; else b.release().catch(() => { }); }, () => { });
    this.biegnij();
  }
  /** ekran znów może gasnąć */
  pusc() { if (this.blokada) this.blokada.release().catch(() => { }); this.blokada = null; }

  // ——— czekanie (każde da się przerwać) ———
  async czekaj(p) { const w = await Promise.race([p, this.sygnal]); if (this.stop) throw STOP; return w; }
  rama() { return this.czekaj(new Promise(r => requestAnimationFrame(r))); }
  async dwieRamy() { await this.rama(); await this.rama(); return teraz(); }
  spij(ms) { return this.czekaj(new Promise(r => setTimeout(r, ms))); }
  /** chwila, od której warunek() trzyma się przez trzy kolejne sprawdzenia; null = nie doczekał do `koniec` */
  async az(warunek, koniec) { let od = null, ile = 0; for (;;) { const t = teraz(); if (warunek()) { od ??= t; if (++ile >= 3) return od; } else { od = null; ile = 0; if (t > koniec) return null; } await this.spij(60); } }
  /** czy obietnica spełniła się przed `koniec` */
  zdazy(p, koniec) { let t; return this.czekaj(Promise.race([Promise.resolve(p).then(() => true), new Promise(r => { t = setTimeout(r, Math.max(0, koniec - teraz()), false); })])).finally(() => clearTimeout(t)); }
  /** obraz postaci skończony: nic się nie rysuje, nic się nie wczytuje, napisy stoją, pełna ostrość */
  spokoj() { const A = this.A; return !A.diag().praca && !A.wToku.size && !A.glebia.czeka() && !A.napisy.trzeba && A.dpr >= A.dprM - .01; }
  /** zaraz po otwarciu atlas sam dociąga w tle paczki nerwów; pomiar czeka, aż skończy, żeby nie doliczyć tego któremuś miejscu */
  wTle() { const A = this.A, p = A.D.spis.paczki; return Object.keys(p).some(k => p[k].typ === 'nerwy' && !A.gotowe.has(k) && (!p[k].tryb || p[k].tryb === A.tryb)); }

  // ——— przebieg ———
  async biegnij() {
    const A = this.A, el = this.P.el, start = teraz(), r0 = [el.clientWidth, el.clientHeight];
    try {
      this.sprzatnij(); await this.az(() => !this.wTle() && this.spokoj(), teraz() + 12000);
      for (let i = 0; i < STACJE.length; i++) {
        const s = STACJE[i], nast = STACJE[i + 1], minelo = teraz() - start; this.co.textContent = `${i + 1} z ${STACJE.length}: ${s.n}`; this.pasek.style.width = `${Math.round(100 * i / STACJE.length)}%`;
        if (minelo > CZAS.budzet + 10000) { this.wyniki.push({ n: s.n, brak: 'zabrakło czasu' }); continue; }
        const limit = Math.round(Math.max(8000, Math.min(40000, CZAS.budzet - minelo - (STACJE.length - 1 - i) * 6000 - RUCH)));
        if (s.typ === 'postac' || s.typ === 'okolica') await this.az(() => this.spokoj(), teraz() + 8000);
        const przed = this.pobrane; this.wTrakcie = null; let w;
        try { w = await this[s.typ](s, limit); } catch (e) { if (e === STOP) throw e; console.error(e); w = { blad: 'błąd w atlasie' }; }
        if (A.utrata) { w = { blad: 'przeglądarka na chwilę straciła grafikę (zwykle brak pamięci)' }; await this.az(() => !A.utrata, teraz() + 8000); }
        if (this.wTrakcie && (w.obraz == null || w.pelny == null)) await this.zdazy(this.wTrakcie, teraz() + 10000);          // niech się skończy, zanim zacznie się następne miejsce
        this.wyniki.push({ n: s.n, ...w, limit, zPamieci: s.typ !== 'postac' && w.kl != null && this.pobrane === przed });
        this.sprzatnij(s.typ === 'oko' && nast && nast.typ === 'oko');
      }
      if (Math.abs(el.clientWidth - r0[0]) > 40 || Math.abs(el.clientHeight - r0[1]) > 40) this.uwagi.add('w czasie pomiaru zmienił się rozmiar ekranu');
      this.trwalo = teraz() - start; this.wynik();
    } catch (e) { if (e !== STOP) { console.error(e); this.przerwij('Pomiar się nie udał. Spróbuj jeszcze raz.'); } }
  }
  /** zamyka to, co pomiar otworzył, i wraca na ekran startowy; zostawOko – następne miejsce jest w tym samym ekranie oka */
  sprzatnij(zostawOko) {
    const P = this.P, A = this.A; if (P.schematy.akt) P.schematy.zamknij(true); P.schematy.zamknijSpis(); if (P.spacer.otwarty) P.spacer.zamknij(); if (zostawOko) return;
    if (P.oko.otwarty) P.oko.zamknij(); P.oko.wroc = null; if (P.szukaj.otwarte) P.szukaj.zamknij(); P.zamknijListe(); if (A.tryb !== 'uklad') P.ustTryb('uklad');
    if (A.wyb) A.wybierz(null, { skad: 'spis' }); P.hist.length = P.skad.length = 0; A.K.v.az = A.K.v.el = 0; A.lec('calosc', 0); P.rys();
  }
  /** ok. 3 s ruchu: krok(ms od początku) przed każdą klatką; liczy się odstęp między kolejnymi klatkami przeglądarki */
  async ruch(krok, rysunki, ostrosc) {
    const D = [], t0 = await this.rama(), n0 = rysunki ? rysunki() : 0; let ost = t0, najm = 1; krok(0);
    for (;;) { const t = await this.rama(); D.push(t - ost); ost = t; if (ostrosc) najm = Math.min(najm, ostrosc()); if ((t - t0 >= RUCH && D.length >= 3) || t - t0 > 9000) break; krok(t - t0); }
    return { kl: 1000 * D.length / (ost - t0), najgorsza: Math.max(...D), dlugie: D.filter(d => d > 50).length, klatek: D.length, rysunkow: rysunki ? rysunki() - n0 : null, ostrosc: ostrosc ? najm : null };
  }
  /** obrót postaci w obie strony przez „rozpęd” kamery – tak jak po machnięciu palcem, z obniżaniem ostrości, gdy klatki trwają za długo */
  obrot() { const A = this.A; return this.ruch(t => { const v = A.K.v; v.az = t < RUCH / 4 || t > RUCH * 3 / 4 ? .03 : -.03; v.el = v.x = v.y = 0; A.zadanie(); }, () => A.klatek, () => A.dpr / A.dprM).finally(() => { A.K.v.az = 0; }); }

  // ——— rodzaje miejsc ———
  /** cała postać stoi już na ekranie, więc jej czasem wczytania jest otwarcie atlasu: od pobrania pliku atlas.js do gotowego wejścia */
  async postac() {
    const A = this.A, e = performance.getEntriesByType('resource').find(r => /\/atlas\.js(\?|$)/.test(r.name)), od = e && e.startTime <= A.tOtwarcia && A.tOtwarcia - e.startTime < 30000 ? e.startTime : A.tOtwarcia, czas = A.tGotowy - od;
    return { obraz: czas, pelny: czas, ...await this.obrot() };
  }
  async okolica(s, limit) {
    const A = this.A, q = A.D.spis.okolice[s.id]; if (!q || !(q.st || []).length || (s.widok && !(q.widoki || []).some(w => w.id === s.widok))) return { brak: 'nie ma w tym wydaniu' };
    const gl = A.gl, px = new Uint8Array(4); let pierwszy = null; const odlacz = A.rozwijanie.poKlatce(() => { if (pierwszy != null) return; gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px); pierwszy = teraz(); });          // odczyt punktu czeka, aż karta graficzna naprawdę skończy
    try {
      const t0 = teraz(); A.lec(s.id, { czas: 0, widok: s.widok }); A.zadanie();
      const pelny = await this.az(() => pierwszy != null && this.spokoj(), t0 + limit);
      return { obraz: pierwszy == null ? null : pierwszy - t0, pelny: pelny == null ? null : pelny - t0, ...await this.obrot() };
    } finally { odlacz(); }
  }
  async oko(s, limit) {
    const P = this.P; if (!P.oko.jest) return { brak: 'nie ma w tym wydaniu' };
    const t0 = teraz(), jest = P.oko.ekran, p = this.wTrakcie = Promise.resolve(jest ? jest.widok(s.widok) : P.oko.otworz(null, s.widok));
    if (!await this.zdazy(p, t0 + limit)) return { obraz: null, pelny: null }; const e = P.oko.ekran; if (!e) return { blad: 'ekran oka się nie otworzył' };
    const obraz = await this.dwieRamy() - t0, S = e.S, pelny = await this.az(() => e.st.wid === s.widok && (s.widok !== 'miesnie' || !!e.OC) && !S.anim.size && !S.brud && S.dpr >= S.dprMax - .01, t0 + limit), az = S.k.az;
    const r = await this.ruch(t => { S.k.az = az + 25 * Math.sin(2 * Math.PI * t / RUCH); S.odrysuj(); }, () => S.klatek || 0, () => S.dpr / S.dprMax); S.k.az = az;
    return { obraz, pelny: pelny == null ? null : pelny - t0, ...r };
  }
  async ucho(s, limit) {
    const P = this.P; if (!P.spacer.jest) return { brak: 'nie ma w tym wydaniu' };
    const t0 = teraz(), p = this.wTrakcie = P.spacer.otworz();
    if (!await this.zdazy(p, t0 + limit)) return { obraz: null, pelny: null }; const sp = P.spacer.ekran; if (!sp) return { blad: 'spacer po uchu się nie otworzył' };
    const obraz = await this.dwieRamy() - t0, doszedl = await this.zdazy(sp.idz(s.miejsce), t0 + limit), pelny = doszedl ? await this.dwieRamy() - t0 : null;
    const L = sp.L, ostr = L.diag().dpr; let ost = 0;                                                                        // rozglądanie się w obie strony – to samo co przeciąganie palcem
    const r = await this.ruch(t => { sp.we.dx += Math.min(100, t - ost) * .2 * Math.cos(2 * Math.PI * t / RUCH); ost = t; }, () => L.ren.info.render.frame, () => L.diag().dpr / ostr);
    return { obraz, pelny, ...r };
  }
  async schemat(s, limit) {
    const P = this.P, Sc = P.schematy; await this.czekaj(Sc.wczytajSpis()); if (!Sc.spis.some(x => x.id === s.id)) return { brak: 'nie ma w tym wydaniu' };
    const t0 = teraz(); let ok = false; this.schematId = s.id; const p = this.wTrakcie = Sc.otworz(s.id, null).then(w => { ok = w; });
    if (!await this.zdazy(p, t0 + limit)) return { obraz: null, pelny: null }; const a = Sc.akt; if (!ok || !a || !a.x) return { blad: 'schemat się nie otworzył' };
    const obraz = await this.dwieRamy() - t0, U = [...a.poj.querySelectorAll('image, img')].map(e => e.getAttribute('href') || e.getAttribute('src')).filter(Boolean);
    const wczytane = await this.zdazy(Promise.all([document.fonts && document.fonts.ready, ...U.map(u => { const i = new Image(); i.src = u; return i.decode().catch(() => { }); })]), t0 + limit), pelny = wczytane ? await this.dwieRamy() - t0 : null;
    // ruch schematu: tam, gdzie jest „Puść impuls” – biegnące iskry; gdzie go nie ma – kolejne zaznaczenia, jak po dotknięciach
    const impuls = a.guziki.find(g => g.id === 'impuls'), cele = [...new Set([...a.poj.querySelectorAll('[data-cel]')].map(e => e.getAttribute('data-cel')))]; let nr = 0, ost = -1e9;
    const r = await this.ruch(impuls ? () => { if (!a.x.iskry) impuls.na(); } : t => { if (t - ost < 450 || !cele.length) return; ost = t; Sc.zaznacz(a, cele[nr++ % cele.length]); });
    return { obraz, pelny, ...r };
  }

  // ——— wynik ———
  urzadzenie() {
    const A = this.A, gl = A.gl, el = this.P.el, ua = navigator.userAgent; let g = '';
    try { const e = gl.getExtension('WEBGL_debug_renderer_info'); g = gl.getParameter(e ? e.UNMASKED_RENDERER_WEBGL : gl.RENDERER) || ''; } catch { /* przeglądarka nie mówi */ }
    return `Pomiar płynności; wydanie atlasu ${A.o.wersja || 'nieznane'}; ekran ${el.clientWidth}×${el.clientHeight} px, gęstość ${liczba(window.devicePixelRatio || 1, 2).replace(/,?0+$/, '')}; grafika: ${String(g).slice(0, 140) || 'nieznana'}; system: ${/Android/i.test(ua) ? 'Android' : /Windows/i.test(ua) ? 'Windows' : 'inny'}${[...this.uwagi].map(u => '; uwaga: ' + u).join('')}`;
  }
  tabela() {
    const zle = t => h('em', { class: 'an-pom-zn an-pom-wolno' }, t), wiersz = w => {
      if (w.brak || w.blad) return h('tr', {}, h('th', { scope: 'row' }, w.n), h('td', { colspan: 3, class: 'an-pom-brak' }, w.brak ? 'pominięte – ' + w.brak : 'nie udało się – ' + w.blad));
      return h('tr', {}, h('th', { scope: 'row' }, w.n),
        h('td', { class: 'an-pom-wcz' }, h('b', {}, w.pelny == null ? 'ponad ' + sek(w.limit) : sek(w.pelny)), (w.pelny == null || w.pelny > DLUGO) && zle('długo'), h('small', {}, [w.obraz != null && 'pierwszy obraz po ' + sek(w.obraz), w.zPamieci && 'dane były już w pamięci'].filter(Boolean).join(' · '))),
        h('td', { class: 'an-pom-ruch' }, w.kl == null ? '–' : [h('b', {}, `${Math.round(w.kl)} kl./s`), h('small', {}, `najgorsza klatka ${Math.round(w.najgorsza)} ms · zacięć: ${w.dlugie}`)]),
        h('td', { class: 'an-pom-oc' }, w.kl != null && h('em', { class: 'an-pom-zn an-pom-' + ocena(w.kl) }, ocena(w.kl))));
    };
    return h('table', { class: 'an-pom-tab' }, h('thead', {}, h('tr', {}, ['Miejsce', 'Wczytanie', 'W ruchu', 'Ocena'].map(t => h('th', { scope: 'col' }, t)))), h('tbody', {}, this.wyniki.map(wiersz)));
  }
  wynik() {
    this.stan = 'wynik'; this.pusc(); this.ob.disconnect(); document.removeEventListener('visibilitychange', this.fWid); this.el.remove();
    const tekst = [this.urzadzenie(), ...this.wyniki.map((w, i) => `${i + 1}. ${w.n}: ${linia(w)}`)].join('\n');
    this.pole = h('textarea', { class: 'an-pom-pole', readonly: true, spellcheck: 'false', 'aria-label': 'Wynik jako tekst do skopiowania' }); this.pole.value = tekst; this.mowi = h('p', { class: 'an-pom-mowi', role: 'status' });
    this.el = h('section', { class: 'an-pom-wyniki', role: 'dialog', 'aria-label': 'Wynik pomiaru płynności' }, h('div', { class: 'an-pom-kol' },
      h('h2', {}, 'Wynik pomiaru'), h('p', {}, 'Dotknij „Kopiuj wynik” i wklej go do rozmowy. Niczego nigdzie nie wysłano.'),
      h('div', { class: 'an-pom-guziki' }, h('button', { type: 'button', class: 'an-przejscie an-pom-kopiuj', onclick: () => this.kopiuj() }, 'Kopiuj wynik'), h('button', { type: 'button', class: 'an-guzik an-szklo an-pom-zamknij', onclick: () => this.zamknij() }, h('span', {}, 'Zamknij'))), this.mowi,
      this.tabela(), h('p', { class: 'an-pom-legenda' }, 'kl./s – klatki na sekundę: płynnie od 50, przycina od 30 do 49, wolno poniżej 30. Zacięcie to klatka dłuższa niż 50 ms. Wczytanie dłuższe niż 5 s jest oznaczone „długo”.'),
      this.pole));
    this.P.el.append(this.el); this.P.wyjmij(this.el); this.pole.style.height = this.pole.scrollHeight + 4 + 'px';
  }
  async kopiuj() {
    const zaznacz = () => { this.pole.focus({ preventScroll: true }); this.pole.select(); this.pole.setSelectionRange(0, this.pole.value.length); }; let ok = false;
    try { await navigator.clipboard.writeText(this.pole.value); ok = true; } catch { zaznacz(); try { ok = document.execCommand('copy'); } catch { /* zostaje zaznaczone pole */ } }
    if (!ok) { zaznacz(); this.pole.scrollIntoView({ block: 'nearest' }); }
    this.mowi.textContent = ok ? 'Skopiowane. Wklej do rozmowy.' : 'Przeglądarka nie pozwoliła skopiować. Tekst na dole jest zaznaczony – przytrzymaj go i wybierz „Kopiuj”.';
  }

  // ——— koniec ———
  przerwij(t = 'Pomiar przerwany.') {
    if (this.stan !== 'biegnie') return; this.stop = true; this.daj(); const p = this.wTrakcie, id = this.schematId; this.zamknij(); this.sprzatnij(); this.P.komunikat(t);
    if (p) p.then(() => { const a = this.P.schematy.akt; if (a && a.s.id === id) this.P.schematy.zamknij(true); }, () => { });          // schemat, który jeszcze się otwierał, zamyka się, gdy dojdzie
  }
  zamknij() { this.stan = 'zamkniety'; this.pusc(); this.ob.disconnect(); removeEventListener('keydown', this.fKl, true); document.removeEventListener('visibilitychange', this.fWid); this.el.remove(); this.po(); }
  zwolnij() { this.stop = true; this.daj(); if (this.stan !== 'zamkniety') this.zamknij(); }
  /** „wstecz” i Escape */
  cofnij() { if (this.stan === 'biegnie') { this.przerwij(); return true; } if (this.stan === 'wynik') { this.zamknij(); return true; } return false; }
}

/** po() – wejście w powłoce znów jest wolne */
export const start = (P, po) => new Pomiar(P, po);
