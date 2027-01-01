// EKRAN – zachowanie każdego schematu: dotknięcie → wyciszenie reszty → karta, „Przetnij”, „Puść impuls”, osobny układ na wąskie ekrany.
// Ramę, kartę i przyciski robi powłoka (UMOWA_SCHEMATY.md); tutaj jest tylko rysunek i to, co się na nim dzieje.
import { el, kl, doLamanej } from './nici.js';
import { Kartka } from './kartka.js';

/** element HTML; klasy bez przedrostka */
export const h = (t, a = {}, ...d) => { const e = document.createElement(t); for (const k in a) { if (k === 'class') e.className = kl(a[k]); else if (k.startsWith('on')) e.addEventListener(k.slice(2), a[k]); else if (k === 'html') e.innerHTML = a[k]; else if (a[k] != null && a[k] !== false) e.setAttribute(k, a[k] === true ? '' : a[k]); } for (const x of d.flat()) if (x != null && x !== false) e.append(x.nodeType ? x : document.createTextNode(x)); return e; };
/** wiersz karty: krótka lista od razu, długa – początek i reszta po dotknięciu */
const wiersz = x => (!Array.isArray(x) ? { zdanie: x } : x.length > 6 ? { zdanie: x.slice(0, 2).join(', ') + ` i jeszcze ${x.length - 2}`, lista: x } : { lista: x, otwarte: true });
const PALEC = 24;                                                     // tyle px od palca szukamy najbliższej rzeczy (pole dotyku 48 px)
const ZNAK = 30;                                                      // mały znak (kula, pierścień) łapie palec na co najmniej tylu px
const GORA = 84;                                                      // górny pas kartki zajęty przez tytuł (WIZJA.md, p. 8: treść od y = 84)

export class Ekran {
  constructor(host, o, spec) {
    this.host = host; this.o = o; this.P = o.P || {}; this.spec = spec; this.ruch = o.ruch !== false; this.wyb = null; this.tnie = false; this.czasy = new Set(); this.widok = null;
    this.w = h('div', { class: 'ekran rodzina-' + spec.rodzina + ' dr-' + (spec.ton || spec.przekroj?.ton || 'ruch') + (spec.naczynie ? ' krew-' + spec.naczynie : '') + (this.ruch ? '' : ' bez-ruchu') + (o.motyw === 'noc' ? ' noc' : '') }); this.pl = h('div', { class: 'plansza' }); this.w.append(this.pl); host.append(this.w); this.szczypta();
    this.nasluch = { click: e => this.klik(e), keydown: e => this.klawisz(e) }; for (const n in this.nasluch) this.w.addEventListener(n, this.nasluch[n]); this.zbuduj();
    if (o.ekran) this.rozmiar(o.ekran); this.przyciski(); if (o.wybrana) this.wybierz(o.wybrana);
    // krój pisma może dojść po pierwszym rysunku: nazwy zmierzone zastępczym krojem trzeba wtedy rozstawić jeszcze raz
    if (document.fonts?.status === 'loading') document.fonts.ready.then(() => { if (this.R && !this.tnie && !this.ciecie) this.poKrojach(); });
  }
  zbuduj() { this.narysuj(this.ukladNa(this.o.ekran)); }
  /** po dojściu kroju pisma: ten sam rysunek z nazwami zmierzonymi już właściwym krojem; wybór zostaje */
  poKrojach() { const w = this.wyb; this.impulsStop(); this.narysuj(this.uklad); if (w != null) { this.odslon(w); this.wyb = w; this.zaznacz(w); } if (this.ekran) this.rozmiar(this.ekran); }
  /** który rysunek pasuje do ekranu: zwykły (1280 × 800) albo liczony na wąski ekran (waski(R, { w, h, tel }) – tyle px ma na całość; pion: { pole, rysuj } – narysowany ręcznie) */
  ukladNa(e) {
    const s = this.spec, p = s.pion; if (!e || !this.czyWaski(e)) return { klucz: 'caly', rysuj: s.rysuj }; const w = Math.round(e.w), h = Math.round(e.h - e.wolne.y - this.dolPas(e));
    if (s.waski) return { klucz: `w${w}x${h}`, waski: 1, rysuj: R => s.waski(R, { w, h: Math.max(h, 340), tel: w < 600 }) }; return p ? { klucz: 'pion', waski: 1, pole: p.pole, rysuj: p.rysuj } : { klucz: 'caly', rysuj: s.rysuj };
  }
  /** pas na dole zajęty przez przyciski (nie przez kartę) */
  dolPas(e) { if (e.karta !== 'dol') this.dol0 = Math.max(0, e.h - e.wolne.y - e.wolne.h); return this.dol0 ?? (e.urz === 'telefon' ? 74 : 16); }
  narysuj(u) { this.uklad = u; this.zoom = 1; this.pl.replaceChildren(); this.R = new Kartka(this.pl, this.spec, u.pole ? { pole: u.pole } : {}); this.R.P = this.P; this.R.waski = !!u.waski; this.R.widok = this.widok; u.rysuj.call(this.spec, this.R); }
  // ——— rozwijanie dużego drzewka (rodziny/rozwijanie.js): to samo miejsce na ekranie, inny wycinek drzewa ———
  ustawWidok(s) {
    this.widok = s; this.ciecie = null; this.wyb = null; this.narysuj(this.uklad); const e = this.ekran; if (e) (this.uklad.waski ? this.ulozWaski : this.wst ? this.ulozWstege : this.ulozCaly).call(this, e); else if (this.R.pole) this.R.svg.setAttribute('viewBox', this.R.pole.join(' '));
    if (this.ruch) this.R.svg.classList.add('sch-wejscie');
  }
  /** rysuje taki wycinek, na którym widać „id” (gdy go teraz nie ma) */
  odslon(id) { const R = this.R; if (!R.schowane?.size) return; const L = [...this.rozwin(id)], widac = new Set(R.cele()); if (L.some(c => widac.has(c))) return; const c = L.find(x => R.schowane.has(x)); if (c) this.ustawWidok(R.schowane.get(c)); }
  /** powrót do pierwszego widoku */
  zwinWszystko() { if (this.widok) this.ustawWidok(null); }
  /** wszystkie widoki, do których da się dojść dotknięciami (dla kontroli) */
  async stany() {
    const W = new Map([['null', null]]), poprz = this.widok; const dodaj = s => { const k = JSON.stringify(s); if (!W.has(k)) W.set(k, s); };
    for (const s of W.values()) { this.ustawWidok(s); for (const x of this.R.widoki?.values() || []) dodaj(x); if (this.R.duze) for (const [id, d] of this.R.rozwijalne) if (d.length && this.R.cele().includes(id)) dodaj({ otw: id }); if (W.size > 60) break; }
    this.ustawWidok(poprz); return [...W.values()];
  }
  /** wszystkie kartki na ekranie (droga ma dwie: stos pięter i duży przekrój) */
  get kartki() { return [this.R]; }
  umie(co) { return (this.spec.umie || []).includes(co); }
  poChwili(f, ms) { const t = setTimeout(() => { this.czasy.delete(t); f(); }, ms); this.czasy.add(t); return t; }

  // ——— umowa z powłoką ———
  wybierz(id) { if (id == null) { this.odznacz(); return true; } if (!this.jest(id)) return false; this.odslon(id); this.zaznacz(id); this.doWybranego(); return true; }      // „null” nie zwija: zamknięta karta zostawia rozwiniętą gałąź
  cofnij() { if (!this.tnie) return false; this.ustTnie(false); this.P.wybrano?.(null); return true; }
  /** 'dzien' | 'noc' – w nocy ciemna kartka i jasne napisy (schematy.css, na końcu) */
  motyw(m) { this.w.classList.toggle('sch-noc', m === 'noc'); }
  zwolnij() { this.impulsStop(); this.czasy.forEach(clearTimeout); this.czasy.clear(); for (const n in this.nasluch) this.w.removeEventListener(n, this.nasluch[n]); this.w.remove(); this.R = this.S = null; }
  przyciski() {
    const L = []; if (this.umie('przetnij')) L.push({ id: 'przetnij', ikona: 'nozyczki', napis: 'Przetnij', wcisniety: this.tnie, na: () => { this.ustTnie(!this.tnie); this.P.wybrano?.(null); } });
    if (this.umie('impuls')) L.push({ id: 'impuls', ikona: 'impuls', napis: this.spec.impuls?.napis || 'Puść impuls', na: () => this.impuls() }); this.P.przyciski?.(L);
  }

  // ——— co należy do czego ———
  cele() { return [...new Set(this.kartki.flatMap(R => [...R.cele(), ...(R.schowane?.keys() || [])]))]; }
  /** czy strukturę da się tu zaznaczyć: jest na rysunku, jest nazwą zbiorczą czegoś z rysunku albo to temat całego schematu */
  jest(id, gl = 0) { return this.cele().includes(id) || (this.spec.temat || []).includes(id) || (gl < 6 && this.R.czesci(id).some(c => this.jest(c, gl + 1))); }
  rozwin(id, W = new Set(), gl = 0) { W.add(id); if (gl < 6) for (const c of this.R.czesci(id)) this.rozwin(c, W, gl + 1); return W; }
  nazwa(id) { const s = this.P.struktura?.(id); return s ? s.skr || s.pl : (this.spec.dane?.nazwy || {})[id] || this.napisCelu(id) || id; }
  napisCelu(id) { for (const R of this.kartki) for (const g of R.svg.querySelectorAll(`[data-cel="${id}"] text`)) if (/sch-nap(-os|-cz)?(\s|$)/.test(g.getAttribute('class'))) return g.textContent; return null; }

  // ——— zaznaczenie ———
  odznacz() { this.wyb = null; this.zagoj(); this.pokazCiche(null); }
  zaznacz(id) { this.zagoj(); this.wyb = id; const calosc = (this.spec.temat || []).includes(id); this.pokazCiche(calosc ? null : id); }
  /** wycisza wszystko poza podaną strukturą i tym, co ma z nią wspólne nici; null – wszystko w pełnej barwie */
  pokazCiche(id) {
    const swoje = id == null ? null : this.rozwin(id);
    for (const R of this.kartki) {
      const N = swoje ? R.niciDla(id) : null, tu = swoje && (N.size || R.cele().some(c => swoje.has(c))), T = tu ? N : null;
      R.svg.classList.toggle('sch-jest-wybor', !!tu); R.svg.classList.remove('sch-jest-ciecie'); for (const S of R.zestawy) S.stan?.(T, swoje);     // rury naczyń same przenoszą się między tłem a wierzchem
      for (const n of R.wszystkieNici()) { const t = !T || T.has(n); for (const e of n.E) { e.classList.toggle('sch-cicha', !t); e.classList.toggle('sch-wyb', !!T && t); } for (const e of n.ec) e.classList.toggle('sch-cicha', !t); }
      this.oznaczCele(R, T, c => !!tu && (swoje.has(c) || (R.przy.has(c) ? [...R.przy.get(c)].some(x => swoje.has(x)) : T.size > 0 && [...R.niciDla(c)].some(n => T.has(n)))));
      R.svg.querySelectorAll('.sch-rozwin').forEach(g => { const k = g.dataset.rozwin; g.classList.toggle('sch-wyb', !!tu && (k === 'zwin:' + id || [...T].some(n => n.cel === k))); });
    }
  }
  /** f(cel) → czy żyje; grupa, która należy tylko do części nici swojej struktury, żyje razem z nimi */
  oznaczCele(R, T, f) {
    const M = new Map(), wsrod = L => [...T].some(n => L.includes(n.id) || L.includes(n.skr));
    R.svg.querySelectorAll('.sch-cel, .sch-pole').forEach(g => { const c = g.dataset.cel, L = g.dataset.nici; if (!M.has(c)) M.set(c, f(c)); g.classList.toggle('sch-wyb', M.get(c) && (!L || !T?.size || wsrod(L.split(' ')))); g.classList.toggle('sch-sama', c === this.wyb); }); R.svg.classList.toggle('sch-ma-swoj', !!R.svg.querySelector('.sch-sama .sch-swoj'));
  }

  // ——— karta ———
  /** treść, którą zna tylko schemat: wiersze z pól porusza/czuje/pobudza/… i to, dokąd biegną nici */
  dodatki(id) {
    const k = { ...(this.spec.karty || {})[id] }, m = (this.spec.dane?.miesnie || {})[id], W = []; if (!k.porusza && m) k.porusza = m;
    for (const [pole, znak, tytul] of [['porusza', 'ruch', 'Porusza'], ['czuje', 'czucie', 'Czuje'], ['pobudza', 'gruczol', 'Pobudza'], ['trasa', 'trasa', 'Którędy biegnie'], ['uszkodzenie', 'brak', 'Po uszkodzeniu']]) if (k[pole]?.length) W.push({ znak, tytul, ...wiersz(k[pole]), gdyBrak: true });     // gdyBrak: powłoka może zostawić swój wiersz, jeśli go ma
    if (k.wiersze) W.push(...k.wiersze);
    if (this.spec.rodzina === 'naczynia') { if (k.konce !== false) W.push(...this.wierszeNaczynia(id)); }
    else if (this.R.kierunki) { const x = this.R.kierunki.get(id), plyn = this.spec.rodzina === 'obieg';
      if (x && k.konce !== false && !this.spec.bezKoncow) for (const [kl, tytul] of [['z', plyn ? 'Dopływa z' : 'Włókna biegną z'], ['do', plyn ? 'Płynie do' : 'Włókna biegną do'], ['r', 'Łączy się z']]) { const L = [...x[kl]].filter(c => c !== id); if (L.length) W.push({ znak: 'galaz', tytul, lista: L.map(c => ({ t: this.nazwa(c), id: c })), otwarte: L.length < 11 }); } }
    else { const T = this.R.niciDla(id), konce = this.rozpisz([...T].filter(n => !n.nitka).map(n => n.cel)), dz = this.R.duze && this.R.rozwijalne.get(id);
      if (konce.length && !konce.includes(id) && k.konce !== false && !this.spec.bezKoncow && !this.R.czesci(id).length) W.push({ znak: 'galaz', tytul: 'Włókna biegną do', lista: konce.map(c => ({ t: this.nazwa(c), id: c })), otwarte: konce.length < 11 }); else if (dz && k.konce !== false) W.push({ znak: 'galaz', tytul: 'Gałęzie', lista: dz.map(c => ({ t: this.nazwa(c), id: c })), otwarte: dz.length < 11, gdyBrak: true }); }
    const o = {}; for (const p of ['tytul', 'la', 'segmenty', 'opis', 'zrodlo']) if (k[p] != null) o[p] = k[p]; if (W.length) o.wiersze = W; return o;
  }
  /** cele nici bez powtórzeń; pozycja „+ n dalsze” → to, co zbiera */
  rozpisz(L) { return [...new Set(L.flatMap(c => this.R.zbiorcze?.get(c) || [c]))]; }
  /** wiersze karty naczynia z drzewka: tętnica – „Zaopatruje” i „Gałęzie”, żyła albo zatoka – „Uchodzi do” i „Dopływy”; miejsce (otwór, płat) nie ma żadnego */
  wierszeNaczynia(id) {
    const q = this.R.naczynia?.[id]; if (!q) return []; const W = [], dodaj = (znak, tytul, lista, a = {}) => { if (lista.length) W.push({ znak, tytul, lista, otwarte: lista.length < 11, ...a }); }, L = X => [...new Set(X)].filter(c => c !== id).map(c => ({ t: this.nazwa(c), id: c }));
    if (q.zyla) { dodaj('trasa', 'Uchodzi do', L(q.ujscie)); dodaj('galaz', 'Dopływy', L(q.galezie)); } else { dodaj('czesci', 'Zaopatruje', q.zap); dodaj('galaz', 'Gałęzie', L(q.galezie), { gdyBrak: true }); }     // gdyBrak: pełniejszy spis gałęzi z postaci ma pierwszeństwo
    return W;
  }
  /** użytkownik dotknął struktury */
  wybrano(id) { const R = this.R;
    // zwiniętą gałąź dotknięcie rozwija, rozwiniętą i już wybraną – zwija
    if (R.duze && R.rozwijalne.get(id)?.length) { const otwarta = R.widoki.has('zwin:' + id); if (!otwarta) this.ustawWidok({ otw: id }); else if (this.wyb === id) this.ustawWidok(R.widoki.get('zwin:' + id)); }
    this.zaznacz(id); const d = this.dodatki(id); if (d.tytul) this.P.karta?.({ id, ...d }); else this.P.wybrano?.(id, d); this.doWybranego(); }

  // ——— dotyk ———
  klik(e) {
    if (e.target.closest('button, a')) return;
    const rz = this.trafRozwin(e.clientX, e.clientY, e.target); if (rz) { this.odznacz(); this.P.wybrano?.(null); this.ustawWidok(this.R.widoki.get(rz)); return; }
    if (this.tnie) { const m = this.trafCiecia(e.clientX, e.clientY, e.target); if (m) this.przetnij(m); else { this.zagoj(); this.pokazCiche(null); this.P.wybrano?.(null); } return; }
    const id = this.traf(e.clientX, e.clientY, e.target); if (id) this.wybrano(id); else if (this.wyb != null || this.ciecie) { this.odznacz(); this.P.wybrano?.(null); }
  }
  /** czy palec trafił w przycisk rozwijania („+ 4 dalsze”, „zwiń”) albo w nici pozycji zbiorczej */
  trafRozwin(x, y, cel) { if (!this.R.widoki?.size) return null; const k = this.traf(x, y, cel); return k && this.R.widoki.has(k) ? k : null; }
  klawisz(e) { if (e.key !== 'Enter' && e.key !== ' ') return; const r = e.target.closest?.('[data-rozwin]'); if (r) { e.preventDefault(); this.ustawWidok(this.R.widoki.get(r.dataset.rozwin)); return; } const g = e.target.closest?.('[data-cel]'); if (!g) return; e.preventDefault(); const m = this.tnie && this.miejsceCelu(g.dataset.cel); if (this.tnie) { if (m) this.przetnij(m); } else this.wybrano(g.dataset.cel); }
  /** punkt ekranu → jednostki rysunku; k – ile px ma jednostka */
  naRysunek(R, x, y) { const r = R.svg.getBoundingClientRect(), [px, py, pw, ph] = R.svg.getAttribute('viewBox').split(' ').map(Number), k = Math.min(r.width / pw, r.height / ph) || 1; return { x: px + (x - r.left - (r.width - k * pw) / 2) / k, y: py + (y - r.top - (r.height - k * ph) / 2) / k, k }; }
  /** prostokąty napisów i znaków każdego celu, w px okna: [{ id, g, x, y, r, b }] */
  ramki(R, widoczne = true) {
    const W = []; for (const g of R.svg.querySelectorAll('.sch-cel, .sch-rozwin')) { const wyb = g.classList.contains('sch-wyb') && R.svg.classList.contains('sch-jest-wybor'); for (const e of g.querySelectorAll('text, .sch-wrzeciono, .sch-kropla, .sch-platek, .sch-zwoj, .sch-krazek, .sch-traf, .sch-pierscien, .sch-kropka')) { if (widoczne && !wyb && e.classList.contains('sch-szcz')) continue; const r = e.getBoundingClientRect(); if (!r.width) continue; const px = e.tagName === 'text' ? 0 : Math.max(0, ZNAK - r.width) / 2, py = e.tagName === 'text' ? 0 : Math.max(0, ZNAK - r.height) / 2; W.push({ id: g.dataset.cel || g.dataset.rozwin, g, e, x: r.left - px, y: r.top - py, r: r.right + px, b: r.bottom + py }); } }
    // drobne pola przekroju (kanał środkowy, małe jądra) palec też ma trafić
    for (const g of R.svg.querySelectorAll('.sch-pole')) for (const e of g.children) { const r = e.tagName === 'clipPath' ? { width: 0 } : e.getBoundingClientRect(); if (!r.width || (r.width > ZNAK && r.height > ZNAK)) continue; const px = Math.max(0, ZNAK - r.width) / 2, py = Math.max(0, ZNAK - r.height) / 2; W.push({ id: g.dataset.cel, g, e, x: r.left - px, y: r.top - py, r: r.right + px, b: r.bottom + py }); }
    return W;
  }
  /** położenie wszystkiego, co da się trafić; liczone raz na dotknięcie (kontrola liczy raz na tysiące punktów) */
  mapa() { return this.kartki.map(R => ({ R, obrot: !!R.obrot, ramki: this.ramki(R), p0: this.naRysunek(R, 0, 0), nici: R.wszystkieNici().filter(n => n.cel).map(n => { this.doNici(n, { x: 0, y: 0 }); if (!n.zasieg) { const X = n.P.map(p => p[0]), Y = n.P.map(p => p[1]); n.zasieg = [Math.min(...X), Math.min(...Y), Math.max(...X), Math.max(...Y)]; } return n; }) })); }
  /** co leży pod palcem: napis albo znak, potem nić, potem pole; w zasięgu PALEC px wygrywa to, co najbliżej */
  traf(x, y, cel = document.elementFromPoint(x, y), mapa = this.mapa()) {
    const wprost = cel?.closest?.('[data-cel], [data-rozwin]'), pole = wprost && wprost.classList.contains('sch-pole') ? wprost.dataset.cel : null; let naj = { d: PALEC }, wys = 1e9;
    for (const { ramki, nici, p0, obrot } of mapa) {
      for (const q of ramki) { const dx = Math.max(q.x - x, 0, x - q.r), dy = Math.max(q.y - y, 0, y - q.b), d = Math.hypot(dx, dy), s = Math.hypot((q.x + q.r) / 2 - x, (q.y + q.b) / 2 - y); if (d < naj.d - .01 || (d <= naj.d && d < PALEC && s < wys)) { naj = { d, id: q.id, napis: 1 }; wys = s; } }
      const p = obrot ? { x: p0.y + y / p0.k, y: p0.x + x / p0.k, k: p0.k } : { x: p0.x + x / p0.k, y: p0.y + y / p0.k, k: p0.k }, z = PALEC / p.k + 12; for (const n of nici) { const [a, b, c, e] = n.zasieg; if (p.x < a - z || p.x > c + z || p.y < b - z || p.y > e + z) continue; const d = this.doNici(n, p) * p.k; if (d < naj.d - (naj.napis ? 2 : 0) && d < PALEC) naj = { d, id: n.cel }; }
    }
    this.trafD = naj.d; if (pole && naj.d > 8) return pole; if (naj.id) return naj.id; return wprost ? wprost.dataset.cel || wprost.dataset.rozwin : null;
  }
  doNici(n, p) { if (!n.cel) return 1e9; if (!n.P) { const L = n.sciezka.getTotalLength(), m = Math.max(2, Math.round(L / 6)); n.P = Array.from({ length: m + 1 }, (_, i) => { const q = n.sciezka.getPointAtLength(L * i / m); return [q.x, q.y]; }); } return Math.max(0, doLamanej(n.P, p.x, p.y).d - (n.szer || this.szerNici(n)) / 2); }
  szerNici(n) { for (const R of this.kartki) for (const S of R.zestawy) if (S.o.nici.includes(n)) return S.o.szer; return 4; }

  // ——— „Przetnij” ———
  ustTnie(t) { this.tnie = t; this.w.classList.toggle('sch-tnie', t); this.wyb = null; this.zagoj(); this.pokazCiche(null); this.przyciski(); }
  zagoj() { if (!this.ciecie) return; for (const S of this.R.zestawy) S.przetnij(null); for (const n of this.R.nitki) n.E[0].classList.remove('sch-zgaszona'); this.ciecie = null; }
  /** gdzie ciąć, gdy ktoś dotknął nazwy odcinka albo otworu */
  miejsceCelu(id) { const z = this.R.zwiazki.get(id); if (z?.odc.size === 1) return { odc: [...z.odc][0], t: z.t ?? .55 }; if (z?.odc.size) return null; for (const S of this.R.zestawy) { const n = S.o.nici.find(q => q.cel === id); if (n) return { odc: n.droga[n.droga.length - 1], t: .3 }; } return null; }
  ramkaCiecia() { const S = this.R.zestawy.find(q => q.ciecie); if (!S) return null; const r = S.ciecie.getBoundingClientRect(); return { x: r.left, y: r.top, r: r.right, b: r.bottom }; }
  trafCiecia(x, y, cel) {
    const g = cel?.closest?.('.sch-cel'); if (g && this.miejsceCelu(g.dataset.cel)) return this.miejsceCelu(g.dataset.cel);
    const q0 = this.naRysunek(this.R, x, y), p = this.R.obrot ? { x: q0.y, y: q0.x, k: q0.k } : q0; let N = null; for (const S of this.R.zestawy) { const q = S.najblizsza(p.x, p.y); if (q.d * p.k < PALEC && (!N || q.d < N.d)) N = { ...q, S }; } if (!N) return null;
    const m = N.S.miejsce(N.n, N.i); m.t = Math.min(.92, Math.max(.08, m.t)); return m;
  }
  przetnij(m) {
    this.wyb = null; this.zagoj(); this.pokazCiche(null); const S = this.R.zestaw(m.odc || m.od), W = this.ciecie = S.przetnij(m); if (!W) return null; const T = new Set(W.nici), R = this.R;
    // nić za zwojem szarzeje, gdy przecięto wszystkie, których jest dalszym ciągiem
    for (const n of R.nitki) { const Z = n.po.length ? R.zestawy.flatMap(q => q.o.nici).filter(q => n.po.some(p => p === q.id || p === q.cel || p === q.skr)) : []; n.zgaszona = Z.length > 0 && Z.every(q => T.has(q)); n.E[0].classList.toggle('sch-zgaszona', n.zgaszona); }
    R.svg.classList.add('sch-jest-ciecie'); this.oznaczCele(R, T, c => { const N = [...R.niciDla(c)].filter(n => !n.nitka); return !N.length || N.some(n => T.has(n)); });
    this.P.karta?.(this.kartaCiecia(W)); return W;
  }
  /** karta po przecięciu: własna schematu (poCieciu) albo ułożona z danych: co nie działa i które nerwy zostają bez włókien */
  kartaCiecia(W) {
    const { miejsce: m } = W, q = this.R.odcinek(m.odc || m.od), id = m.odc && q.cel, w = this.spec.poCieciu, o = { ...W, odcinek: m.odc || m.od, dalej: m.doo, cel: id, ekran: this };
    const K = typeof w === 'function' ? w(o) : w && ((id && w[id]) || w[o.odcinek]); if (K) return K.wiersze ? K : { ...K, wiersze: [] };
    const zb = pole => [...new Set(W.cale.flatMap(c => { const k = (this.spec.karty || {})[c] || {}, x = k[pole] || (pole === 'porusza' && (this.spec.dane?.miesnie || {})[c]) || []; return Array.isArray(x) ? x : [x]; }))], L = [], osobno = W.cale.length === 1 || !W.cale.length;
    for (const [pole, znak, t] of [['porusza', 'ruch', 'Nie działają'], ['czuje', 'czucie', 'Nie czuje'], ['pobudza', 'gruczol', 'Nie pobudza']]) { const x = zb(pole); if (x.length) L.push({ znak, tytul: t, ...wiersz(x), ...(osobno ? {} : { otwarte: false }) }); }
    const nazwy = X => this.rozpisz(X).map(c => ({ t: this.nazwa(c), id: c })); if (W.cale.length) L.push({ znak: 'brak', tytul: W.cale.length > 1 ? 'Zostają bez włókien' : 'Zostaje bez włókien', lista: nazwy(W.cale), otwarte: true }); if (W.czesc.length) L.push({ znak: 'galaz', tytul: W.czesc.length > 1 ? 'Tracą część włókien' : 'Traci część włókien', lista: nazwy(W.czesc), otwarte: true });
    const jeden = this.rozpisz([...W.cale, ...W.czesc]), naz = (m.odc && q.nazwa) || (id && this.nazwa(id)) || (jeden.length === 1 && this.nazwa(jeden[0])); return { tytul: naz ? 'Przecięcie: ' + naz : 'Przecięcie', la: null, wiersze: L };
  }

  // ——— „Puść impuls” ———
  /** trasy iskier: domyślnie środkowa nić każdego celu. Trasa: { P, S, dl, przed: ścieżka SVG przed nicią (biegnie od końca), dalej: ścieżka za nicią, cel } */
  trasy() { const W = [], f = this.spec.impuls?.nici; for (const S of this.R.zestawy) for (const c of new Set(S.o.nici.map(n => n.cel))) { const L = S.o.nici.filter(n => n.cel === c && (!f || f(n))), n = L[L.length >> 1]; if (n && !S.o.nici.some(q => q.dalej === n.id)) W.push({ ...this.lancuch(n), cel: c, dalej: this.R.nitki.filter(q => q.po.some(p => p === n.id || p === n.cel || p === n.skr)).map(q => q.sciezka)[0] }); } return W; }
  /** nić i kolejne neurony (n.dalej – id nici, na którą się przełącza) jako jedna trasa */
  lancuch(n) { const P = [...n.P], byly = new Set([n.id]); let k = n; while (k.dalej && !byly.has(k.dalej)) { byly.add(k.dalej); k = this.R.zestawy.flatMap(S => S.o.nici).find(q => q.id === k.dalej); if (!k) break; P.push(...k.P); } let s = 0; const S = P.map((p, i) => (s += i ? Math.hypot(p[0] - P[i - 1][0], p[1] - P[i - 1][1]) : 0)); return { n, P, S, dl: s }; }
  poDrodze() {}
  impuls() {
    this.impulsStop(); if (this.wyb != null || this.ciecie) { this.odznacz(); this.P.wybrano?.(null); } const T = this.trasy(); if (!T.length) return; this.zacznijImpuls?.();
    if (!this.ruch) { this.koniecImpulsu(T); return; }
    const g = el('g', { class: 'iskry' }, this.R.obrot || this.R.svg), V = this.spec.impuls?.predkosc || .115, I = T.map(q => { const e = el('g', {}, g); el('circle', { r: 11, fill: '#FFF3C4', opacity: .5 }, e); el('circle', { r: 5, fill: '#fff', stroke: '#F1BE4C', 'stroke-width': 1.5 }, e); return { ...q, e, k: 1, d0: q.przed ? q.przed.getTotalLength() : 0, d2: q.dalej ? q.dalej.getTotalLength() : 0 }; }), t0 = performance.now(); this.iskry = { g, raf: 0 };
    const klatka = t => {
      if (!this.iskry || this.iskry.g !== g) return; const s0 = Math.max(0, t - t0) * V, zywe = [];
      for (const i of I) { if (i.stoi) continue; let p; const s = s0 - i.d0; if (s < 0) { const q = i.przed.getPointAtLength(-s); p = [q.x, q.y]; } else if (s < i.dl) { while (i.k < i.S.length - 1 && i.S[i.k] < s) i.k++; p = i.P[i.k]; } else if (s < i.dl + i.d2) { const q = i.dalej.getPointAtLength(s - i.dl); p = [q.x, q.y]; } else { i.stoi = 1; i.e.setAttribute('opacity', 0); this.drgnij(i); continue; } i.e.setAttribute('transform', `translate(${p[0]} ${p[1]})`); zywe.push({ p, naNici: s >= 0 && s < i.dl }); }
      if (zywe.length) { this.poDrodze(zywe); this.iskry.raf = requestAnimationFrame(klatka); } else { this.iskry = null; g.remove(); this.koniecImpulsu(T); }
    }; this.iskry.raf = requestAnimationFrame(klatka);
  }
  impulsStop() { if (!this.iskry) return; cancelAnimationFrame(this.iskry.raf); this.iskry.g.remove(); this.iskry = null; }
  /** znak na końcu drogi drga, gdy dobiegnie do niego iskra */
  drgnij(i) { const L = i.znaki || [...this.R.svg.querySelectorAll(`.sch-cel[data-cel="${i.cel}"]`)].flatMap(g => [...g.querySelectorAll('.sch-wrzeciono, .sch-kropla, .sch-platek, .sch-krazek')]); L.forEach(e => e.classList.add('sch-drgnal')); this.poChwili(() => L.forEach(e => e.classList.remove('sch-drgnal')), 700); }
  koniecImpulsu() {}

  // ——— miejsce na ekranie ———
  /** wąski ekran: telefon, ekran w pionie i każdy, na którym cały rysunek miałby litery mniejsze niż 10 px */
  czyWaski(e) { return e.urz === 'telefon' || e.pion || Math.min(e.w / 1280, (e.h - e.wolne.y) / (800 - GORA)) < .62; }
  klasyEkranu(e, wstega) { const L = this.w.classList; for (const [k, t] of [['tel', e.urz === 'telefon'], ['tab', e.urz === 'tablet'], ['komp', e.urz === 'komputer'], ['pion', e.pion], ['wstega', wstega], ['z-karta', !!e.karta]]) L.toggle('sch-' + k, !!t); }
  rozmiar(e) {
    this.ekran = e; const wst = this.czyWaski(e), zmiana = wst !== this.wst; this.wst = wst; this.klasyEkranu(e, wst); this.dolPas(e); if (zmiana) this.bezPrzejscia(); const u = this.ukladNa(e); if (u.klucz !== this.uklad.klucz) { const w = this.wyb; this.ciecie = null; this.narysuj(u); if (w != null) { this.odslon(w); this.wyb = w; this.zaznacz(w); } }
    (u.waski ? this.ulozWaski : wst ? this.ulozWstege : this.ulozCaly).call(this, e);
    if ((this.wyb != null || this.ciecie) && e.karta) this.doWybranego();
  }
  /** przy zmianie układu rysunek ma stanąć od razu, bez przejazdu */
  bezPrzejscia() { this.w.classList.add('sch-skok'); this.w.getBoundingClientRect(); requestAnimationFrame(() => requestAnimationFrame(() => this.w.classList.remove('sch-skok'))); }
  /** cały rysunek naraz: miejsce kartki na ekranie bez karty { x, y, s } */
  caly(e) { const [, , pw, ph] = this.R.pole, w = e.w, H = e.h - e.wolne.y, s = Math.min(w / pw, H / (ph - GORA)); return { s, x: (w - s * pw) / 2, y: e.wolne.y - s * GORA + Math.max(0, (H - s * (ph - GORA)) / 2) }; }
  /** przy karcie z boku rysunek zmniejsza się tyle, żeby żaden napis nie wszedł pod nią */
  ulozCaly(e) {
    const R = this.R, [px, py, pw, ph] = R.pole, { s, x, y } = this.caly(e), S = R.svg; S.setAttribute('viewBox', [px, py, pw, ph].join(' ')); this.pl.style.cssText = ''; this.pl.scrollTo?.(0, 0);
    Object.assign(S.style, { left: x + 'px', top: y + 'px', width: s * pw + 'px', height: s * ph + 'px', margin: 0 });
    const f = e.karta === 'bok' ? Math.max(.6, Math.min(1, (e.wolne.x + e.wolne.w - 12 - x) / (this.prawyBrzeg() * s))) : 1; S.style.transform = f < 1 ? `scale(${f.toFixed(4)})` : '';
  }
  /** prawy brzeg wszystkich napisów (także ukrytych szczegółów), w jednostkach rysunku; liczony raz na rysunek */
  prawyBrzeg() { const R = this.R; if (!R.prawy) { const r = R.svg.getBoundingClientRect(), k = r.width / R.pole[2]; if (!k) return R.pole[2] * .97; let m = 0; for (const e of R.svg.querySelectorAll('text')) { const q = e.getBoundingClientRect(); if (q.width) m = Math.max(m, (q.right - r.left) / k); } R.prawy = Math.min(R.pole[2], (m || R.pole[2]) + 6); } return R.prawy; }
  ulozWstege(e) { this.ulozCaly(e); }
  /** wąski ekran: cały rysunek w oknie; dopiero gdy litery wyszłyby za małe, przesuwa się w dół. Karta zabiera dół ekranu, więc płótno kończy się nad nią */
  ulozWaski(e) {
    const [px, py, pw, ph] = this.R.pole, S = this.R.svg, hw = e.h - e.wolne.y - this.dolPas(e), k = Math.min(e.w / pw, Math.max(hw / ph, this.R.skalaMin || .62), 1.45) * (this.zoom || 1), wys = k * ph, sz = e.karta === 'bok' ? e.wolne.w : e.w;
    Object.assign(this.pl.style, { left: 0, right: 'auto', width: sz + 'px', top: e.wolne.y + 'px', bottom: (e.karta === 'dol' ? e.h - e.wolne.y - e.wolne.h : this.dolPas(e)) + 'px' }); S.setAttribute('viewBox', [px, py, pw, ph].join(' ')); Object.assign(S.style, { left: 0, top: 0, width: k * pw + 'px', height: wys + 'px', transform: '', margin: `${Math.max(0, (hw - wys) / 2)}px ${Math.max(0, (sz - k * pw) / 2)}px 0` });
  }
  /** dwa palce na wąskim ekranie: rysunek rośnie do trzech razy, jeden palec przesuwa (przeglądarka sama nie przybliży – płótno ma touch-action: pan-x pan-y) */
  szczypta() {
    let s = null; const para = e => { const [a, b] = e.touches; return { d: Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY) || 1, x: (a.clientX + b.clientX) / 2, y: (a.clientY + b.clientY) / 2 }; };
    this.pl.addEventListener('touchstart', e => { s = null; if (e.touches.length !== 2 || !this.wst || !this.uklad.waski || !this.ekran) return; const p = para(e), r = this.R.svg.getBoundingClientRect(); s = { d: p.d, z: this.zoom || 1, u: (p.x - r.left) / r.width, v: (p.y - r.top) / r.height }; }, { passive: true });
    this.pl.addEventListener('touchmove', e => { if (!s || e.touches.length !== 2) return; e.preventDefault(); const p = para(e); this.zoom = Math.max(1, Math.min(3, s.z * p.d / s.d)); this.ulozWaski(this.ekran); const r = this.R.svg.getBoundingClientRect(); this.pl.scrollLeft += r.left + s.u * r.width - p.x; this.pl.scrollTop += r.top + s.v * r.height - p.y; }, { passive: false });
  }
  /** płótno samo przesuwa się do wybranej struktury, gdy karta zabrała część ekranu */
  doWybranego() {
    const e = this.ekran; if (!e || (this.wyb == null && !this.ciecie)) return; if (!this.wst) { if (e.karta === 'bok') this.ulozCaly(e); return; }
    cancelAnimationFrame(this.dw); this.dw = requestAnimationFrame(() => {
      if (!this.R) return; const s = this.wyb != null ? this.rozwin(this.wyb) : new Set(), Q = this.ciecie ? [this.ramkaCiecia()] : this.ramki(this.R).filter(q => s.has(q.id)); if (!Q.length || !Q[0]) return; const r = this.pl.getBoundingClientRect(), T = Q.filter(q => q.e?.tagName === 'text'), L = T.length ? T : Q, y0 = Math.min(...L.map(q => q.y)), y1 = Math.max(...L.map(q => q.b)), x0 = Math.min(...L.map(q => q.x)), x1 = Math.max(...L.map(q => q.r));
      // górna krawędź okna leży tuż pod tytułem: przewinięcie dobiera się tak, żeby nie przecinała żadnej nazwy (w połowie ucięta wyglądałaby na schowaną pod tytułem)
      const st = this.pl.scrollTop, mx = Math.max(0, this.pl.scrollHeight - this.pl.clientHeight), w = v => Math.max(0, Math.min(mx, v)), N = this.ramki(this.R).filter(q => q.e?.tagName === 'text'); let top = w(st + Math.min(y0 - r.top - 14, (y0 + y1) / 2 - (r.top + r.bottom) / 2));
      for (let i = 0; i < 4; i++) { const g = r.top + top - st, C = N.filter(q => q.y < g - 1 && q.b > g + 1); if (!C.length) break; const wyzej = st + Math.min(...C.map(q => q.y)) - r.top - 4; top = w(y1 - (wyzej - st) <= r.bottom ? wyzej : st + Math.max(...C.map(q => q.b)) - r.top + 3); }
      this.pl.scrollTo({ left: this.pl.scrollLeft + (x1 > r.right - 8 ? x1 - r.right + 12 : 0) - (x0 < r.left ? r.left - x0 : 0), top, behavior: this.ruch ? 'smooth' : 'auto' });
    });
  }

  // ——— strona schematu dla przyszłego rozwijania nerwu z postaci (UMOWA, p. 8) ———
  /** którędy każda nić biegnie na ciele i na rysunku: [{ id, cel, os: [klucz osi…], wezly: [0–1 – gdzie na rysunku kończy się każda oś], XY: [x,y,…] w px pojemnika, r, ton, war, nr }] */
  nici() {
    const h0 = this.host.getBoundingClientRect(), W = [], R = this.R, r = R.svg.getBoundingClientRect(), [px, py, pw, ph] = R.svg.getAttribute('viewBox').split(' ').map(Number), k = Math.min(r.width / pw, r.height / ph), x0 = r.left - h0.left + (r.width - k * pw) / 2, y0 = r.top - h0.top + (r.height - k * ph) / 2;
    for (const S of R.zestawy) S.o.nici.forEach((n, nr) => { const os = [], wezly = []; n.droga.forEach(id => { const a = S.o.odcinki[id].os3d; if (!a) return; os.push(typeof a === 'function' ? a(n) : a); wezly.push(n.S[n.znacz[id][1]] / n.dl); }); if (os.length) wezly[wezly.length - 1] = 1; W.push({ id: n.id, cel: n.cel, os, wezly, XY: n.P.flatMap(([x, y]) => [x0 + (x - px) * k, y0 + (y - py) * k]), r: S.o.szer / 2 * k, ton: n.ton, war: n.war || 0, nr }); });
    return W;
  }
  /** krycie całego rysunku 0–1 */
  krycie(k) { this.w.style.opacity = k == null || k >= 1 ? '' : k; }
}
