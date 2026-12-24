// Pauza, ustawienia i źródła.
import { e, guzik, IKONY } from './pomoc.js';
import { ustawienia, czytaj, zapisz, jezyk } from './magazyn.js';

const okienko = (okna, nazwa, tytul, klasa, tresc) => { // wąskie okno z nagłówkiem i krzyżykiem
  const el = e('div', 'gra-menu ' + klasa), pudlo = e('div', 'gra-pudlo'), x = guzik('gra-x', IKONY.x, 'Zamknij'), nagl = e('header', 'gra-nagl', `<h2 id="gra-${nazwa}-t">${tytul}</h2>`); nagl.append(x); el.setAttribute('aria-labelledby', `gra-${nazwa}-t`);
  pudlo.append(nagl, tresc); el.append(pudlo); const o = okna.otworz({ el, nazwa, fokus: x }); x.addEventListener('click', () => okna.zamknij(o)); return o;
};

export function menuPauzy(okna, { dziennik, mapa, ust, zrodla, wyjdz, plyn }) {
  const c = e('div', 'gra-przyciski');
  const b = (kl, ik, t, f) => { const g = guzik(kl, `${ik}<span>${t}</span>`); g.addEventListener('click', f); c.append(g); return g };
  const wroc = b('gra-glowny', IKONY.graj, 'Wracam do spaceru', () => okna.zamknij(o));
  b('', IKONY.dziennik, 'Dziennik miejsc', dziennik); b('', IKONY.mapa, 'Mapa przewodu', mapa); b('', IKONY.ust, 'Ustawienia', ust); b('', IKONY.info, 'Skąd są opisy', zrodla); b('gra-wyjdz', IKONY.wyjdz, 'Wyjdź z wnętrza', wyjdz);
  // płynność z ostatnich ok. 20 s grania (silnik/jakosc.js), żeby dało się ją komuś podać
  { const q = plyn?.(); if (q?.kl) c.append(e('small', 'gra-plyn', `Płynność: ${q.kl} kl./s${q.min ? `, najmniej ${Math.min(q.min, q.kl)}` : ''} · grafika ${q.st} z ${q.z}`)) }
  const o = okienko(okna, 'pauza', 'Pauza', 'waskie', c); wroc.focus({ preventScroll: true }); return o;
}

export function oknoUstawien(okna, { zmiana, wstep, restart }) {
  const u = ustawienia(), c = e('div', 'gra-ust');
  const zapis = k => { zapisz('ust', u); zmiana(u, k) };
  const wiersz = (tytul, opis, ...el) => { const w = e('div', 'gra-wiersz', `<div class="et"><b>${tytul}</b>${opis ? `<small>${opis}</small>` : ''}</div>`); w.append(...el); c.append(w); return w };
  const przelacznik = (klucz, tytul, opis) => { const b = guzik('gra-przel', '<i></i>'); b.setAttribute('role', 'switch'); b.setAttribute('aria-label', tytul); b.setAttribute('aria-checked', u[klucz]); b.addEventListener('click', () => { u[klucz] = !u[klucz]; b.setAttribute('aria-checked', u[klucz]); zapis(klucz) }); const w = wiersz(tytul, opis, b); w.classList.add('klik'); w.addEventListener('click', ev => { if (!ev.target.closest('button')) b.click() }) };
  const wybor = (tytul, opis, opcje, teraz, f) => { const s = e('div', 'gra-seg'); s.setAttribute('role', 'group'); s.setAttribute('aria-label', tytul); for (const [v, t] of opcje) { const b = guzik('', t); b.dataset.v = v; b.setAttribute('aria-pressed', v == teraz); b.addEventListener('click', () => { for (const x of s.children) x.setAttribute('aria-pressed', x == b); f(v) }); s.append(b) } return wiersz(tytul, opis, s) };

  // bez przegrywania (dla tych, którzy chcą tylko oglądać i uczyć się) – klucz brzuszek:gra:spokojny, czyta go gra/wyzwania.js
  { const jest = czytaj('spokojny', false), b = guzik('gra-przel', '<i></i>'), t = 'Spokojny spacer'; b.setAttribute('role', 'switch'); b.setAttribute('aria-label', t); b.setAttribute('aria-checked', jest); b.addEventListener('click', () => { const v = b.getAttribute('aria-checked') != 'true'; b.setAttribute('aria-checked', v); zapisz('spokojny', v); zmiana(u, 'spokojny') }); const w = wiersz(t, 'bez przegrywania: kwas i komórki nic nie zrobią', b); w.classList.add('klik'); w.addEventListener('click', ev => { if (!ev.target.closest('button')) b.click() }) }
  const zak = e('div', 'gra-suwak', `<input type="range" min="0.4" max="2" step="0.1" value="${u.czulosc}" aria-label="Czułość kamery"><output></output>`), r = zak.firstChild, out = zak.lastChild, pokaz = () => { out.textContent = Math.round(u.czulosc * 100) + '%'; r.setAttribute('aria-valuetext', out.textContent) }; pokaz();
  r.addEventListener('input', () => { u.czulosc = +r.value; pokaz(); zapis('czulosc') }); wiersz('Czułość kamery', 'jak szybko obraca się widok', zak);
  przelacznik('odwrocX', 'Odwróć obrót w bok', ''); przelacznik('odwrocY', 'Odwróć obrót góra–dół', '');
  const w = wybor('Jakość obrazu', 'gdy się przycina, wybierz „Telefon”', [['sama', 'Sama'], ['telefon', 'Telefon'], ['tablet', 'Tablet'], ['komputer', 'Komputer']], u.jakosc, v => { u.jakosc = v; zapis('jakosc'); uw.hidden = false }); w.classList.add('pion');
  const uw = e('small', 'gra-uwaga', restart ? 'Zmieni się po ponownym wejściu. ' : 'Zmieni się przy następnym wejściu do środka.'); uw.hidden = true; w.append(uw);
  if (restart) { const b = guzik('gra-druk', 'Wejdź od nowa'); b.addEventListener('click', restart); uw.append(b) }
  przelacznik('spokoj', 'Mniej ruchu', 'spokojniejsza kamera i bez animacji okien');
  wybor('Wielkość liter', '', [[1, 'A'], [1.15, 'A+'], [1.3, 'A++']], u.litery, v => { u.litery = v; zapis('litery') });
  wybor('Nazwy', 'przy każdym opisie', [['la', 'łacińskie'], ['en', 'angielskie']], jezyk(), v => { jezyk(v); zmiana(u, 'jezyk') });
  przelacznik('pytania', 'Pytania', 'po kilku kuleczkach krótkie pytanie, na końcu odcinka kolokwium; zawsze można pominąć');
  przelacznik('podpisy', 'Podpisy struktur', 'nazwy przy tym, co widać dookoła; stuknij nazwę, a przeczytasz zdanie');
  przelacznik('podpowiedzi', 'Podpowiedzi sterowania', 'klawisze na dole ekranu i znaki kciuków');
  const jeszcze = guzik('gra-druk gra-jeszcze', 'Pokaż wstęp jeszcze raz'); jeszcze.addEventListener('click', wstep); c.append(jeszcze);
  return okienko(okna, 'ustawienia', 'Ustawienia', '', c);
}

export function oknoZrodel(okna) {
  const c = e('div', 'gra-zrodla', `
<div class="zr-b J"><span class="zr">${IKONY.J}Junqueira</span><p>Budowa ścian, gruczołów i komórek. A. L. Mescher, <i>Junqueira. Histologia. Podręcznik i atlas</i>, wyd. I polskie (red. Z. Kmieć, R. Wiaderkiewicz), Edra Urban &amp; Partner, Wrocław 2020. Numer przy znaku to strona.</p></div>
<div class="zr-b B"><span class="zr">${IKONY.B}Bochenek</span><p>Anatomia miejsca. A. Bochenek, M. Reicher, <i>Anatomia człowieka</i>, t. III. Numer przy znaku to tom i strona.</p></div>
<div class="zr-b"><b>Zdjęcia preparatów</b><p>M. Brzozowa-Zasada, M. Michalski, Ł. Mielańczyk, A. Piecuch, <i>Przewodnik do ćwiczeń z histologii. Semestr I</i>, Śląski Uniwersytet Medyczny w Katowicach, Katowice 2023, ISBN 978-83-7509-467-1. Licencja <a href="https://creativecommons.org/licenses/by/4.0/deed.pl" target="_blank" rel="noopener">CC BY 4.0</a>. Zdjęcia kadrowane i zmniejszone.</p></div>
<div class="zr-b"><p>Teksty kart napisano własnymi słowami na podstawie tych książek. Wnętrze jest uproszczoną, powiększoną wersją prawdziwego przewodu.</p></div>`);
  return okienko(okna, 'zrodla', 'Skąd są opisy', '', c);
}
