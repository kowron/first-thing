/* Zakładka Atlas. Atlas zajmuje całe okno i dociąga się dopiero przy pierwszym otwarciu, z katalogu atlas/ leżącego obok tej strony (składa go ../atlas/narzedzia/zbuduj.py).
   Strzałka na całej postaci, Escape i systemowe „wstecz” zamykają go z powrotem do zakładki; w głębi atlasu cofają o jeden krok. Zamknięty atlas zostaje w pamięci, ale nic nie rysuje. */
(() => {
  'use strict';
  const $ = s => document.querySelector(s), html = document.documentElement, okno = $('#atlas-okno'), uwaga = $('.atlas-uwaga'), zakladka = $('#z-atlas');
  const historia = jak => { try { history[jak + 'State']({ atlas: 1 }, ''); } catch (e) { /* podgląd bez historii */ } };
  const dolacz = (e, adres) => new Promise((ok, zle) => { e.onload = ok; e.onerror = () => { e.remove(); zle(Error('Nie udało się pobrać: ' + adres)); }; e[e.rel ? 'href' : 'src'] = adres; document.head.append(e); });
  const skrypt = adres => dolacz(document.createElement('script'), adres), arkusz = adres => dolacz(Object.assign(document.createElement('link'), { rel: 'stylesheet' }), adres);
  let A = null, wToku = null, otwarty = false, czas = 0;
  /** wersja.js jest pytana za każdym razem na świeżo, a jej numer pilnuje reszty plików – po podmianie atlasu nie trzeba ruszać tej strony */
  let pliki = null;
  const silnik = () => (pliki ||= (async () => {
    await skrypt('atlas/wersja.js?t=' + Date.now()); const wersja = self.WERSJA_ATLASU;
    await Promise.all([arkusz('atlas/atlas.css?v=' + wersja), skrypt('atlas/atlas.js?v=' + wersja)]); return wersja;
  })().catch(e => { pliki = null; throw e; }));
  const wczytaj = () => (wToku ||= (async () => {
    const wersja = await silnik();
    const scena = Object.assign(document.createElement('div'), { className: 'atlas-scena' }); okno.replaceChildren(scena); return (A = await self.AtlasNerwowy.otworz(scena, { baza: 'atlas/paczki/', wersja, powloka: true, na: { wyjscie: wyjdz } }));
  })().catch(e => { wToku = null; okno.replaceChildren(); throw e; }));
  async function otworz(cel) {
    if (!otwarty) {
      otwarty = true; uwaga.hidden = true; clearTimeout(czas); okno.hidden = false; if (!A) okno.innerHTML = '<svg class="atlas-czeka" viewBox="0 0 240 60" role="img" aria-label="Wczytuję"><path pathLength="1" d="M4 44C60 44 70 16 120 16S180 44 236 44"/></svg>';
      html.classList.add('atlas-otwarty'); requestAnimationFrame(() => okno.classList.add('widac')); czas = setTimeout(() => html.classList.add('atlas-pelny'), 320); historia('push'); okno.focus({ preventScroll: true });
    }
    try { const a = await wczytaj(); if (cel && otwarty) { if (cel.okolica) a.lec(cel.okolica); else if (cel.struktura) a.powloka.pokazNaPostaci(cel.struktura); } }
    catch (e) { console.error(e); if (otwarty) wyjdz(); uwaga.textContent = e.kod === 'brak-webgl' ? 'Ta przeglądarka nie pokaże atlasu, bo nie obsługuje grafiki trójwymiarowej.' : 'Nie udało się pobrać atlasu. Sprawdź połączenie i spróbuj jeszcze raz.'; uwaga.hidden = false; }
  }
  function zamknij() {
    if (!otwarty) return; otwarty = false; clearTimeout(czas); html.classList.remove('atlas-otwarty', 'atlas-pelny'); okno.classList.remove('widac'); czas = setTimeout(() => (okno.hidden = true), 260); zakladka.focus({ preventScroll: true });
  }
  /** strzałka albo Escape na całej postaci: zdejmij też swój wpis z historii */
  function wyjdz() { zamknij(); if (history.state && history.state.atlas) history.back(); }
  addEventListener('popstate', () => { if (!otwarty) return; if (A && A.powloka && A.powloka.cofnij(true)) historia('push'); else zamknij(); });
  zakladka.addEventListener('click', () => otworz()); $('[data-atlas]').addEventListener('click', () => otworz());
  self.AtlasDzialu = { otworz, silnik, skrypt, arkusz };            // np. AtlasDzialu.otworz({ okolica: 'o-splot-ramienny' }) albo { struktura: 'nerw-promieniowy' }
})();
