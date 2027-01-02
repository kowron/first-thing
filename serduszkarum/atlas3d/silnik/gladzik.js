/* GŁADZIK W ATLASACH 3D: Brzuszek i Serduszkarum (laptop bez myszki, przede wszystkim Apple): window.GladzikAtlasu(ap) → ap (ten sam panel Atlas3App, z dołożoną obsługą).
   Wstawiają go osadzenie_pok.js i osadzenie3d.js (znacznik GLADZIK; próba: panel_pok.html, panel.html), style: gladzik.css. Silnik i panel (atlas3d_src, app3d.js) nic o nim nie wiedzą. zloz3d.py podmienia klucz zapisu KH na klucz Serduszkarum.
   - dwa palce przesunięte: przesuwają ciało (kółko myszy: przybliża, jak dotąd – obsługuje je kamera.js, zdarzenie przechodzi nietknięte),
   - dwa palce rozsunięte albo zsunięte: przybliżenie w miejscu kursora. Safari zgłasza to jako gesturestart / gesturechange / gestureend, a Chrome, Edge i Firefox jako kółko ze zmyślonym Ctrl (deltaY = −100·ln skali),
   - na powiększonej planszy to samo; nad przyciskami i kartami przeglądarka nie przybliża strony ani nie cofa się do poprzedniej,
   - przyciski „+” i „−” przy dolnym pasku (tylko komputer; „Całość” i klawisze +, −, 0, strzałki były wcześniej), jednorazowa podpowiedź.
   Przeciąganie nadal obraca, a z klawiszem Shift albo prawym przyciskiem przesuwa. Dotyk na ekranie idzie dawną drogą: gdy na szkle jest palec, ten plik nic nie robi. */
window.GladzikAtlasu = ap => {
  'use strict';
  const T = ap._t, KH = 'brzuszek:atlas:gladzik', CZUL = 1.25 /* tyle samo co przy dwóch palcach na ekranie (kamera.js, palce) */, MAC = /Mac/.test(navigator.platform || ''), KOMP = matchMedia('(hover:hover) and (pointer:fine)');
  let root = null, ost = null, ostT = -1e9, ctrl = false, palcow = 0, dotyk = -1e9, gest = null, gestT = -1e9, seria = -1e9, martwa = false, wlasne = false;
  const teraz = () => performance.now(), silnik = () => { const a = ap.otwarty && T.a(); return a && a.K && !a.sen && !a.koniec ? a : null; }, stop = e => { if (e.cancelable) e.preventDefault(); e.stopPropagation(); }, naSzkle = () => palcow > 0 || teraz() - dotyk < 700;
  /** nad czym jest kursor: 'cialo' (także napisy leżące na ciele), powiększona plansza (jej element) albo null (karty, paski, okna) */
  const gdzie = e => { const c = e.target; if (!c || !c.closest) return null; return c.closest('.p3-lupa .p3-sc') || (c.closest('.a3-scena,.a3-wstep,.a3-zr,.wg-rog') ? 'cialo' : null); };

  // ——— mysz czy gładzik ———
  /* Przeglądarka tego nie mówi, trzeba zgadywać. Pewna mysz: kółko liczone w wierszach (Firefox); pełne ząbki, czyli wheelDelta = wielokrotność 120 (na Macu tylko, gdy to nie zwykłe 3·delta); na Macu ułamki, bo system
     zapisuje tam obrót kółka w 1/65536, a Chrome i Safari mnożą go przez 40 (najmniejszy ząbek: 4,000244 px). Pewny gładzik: ruch po skosie albo w bok bez klawisza Shift (kółko odchylane na boki liczy się w pełnych ząbkach); całe piksele z wheelDelta = 3·delta (Mac).
     Gdy znaków brak: to, co ostatnio było pewne; na samym początku na Macu gładzik (tam zwykła mysz zawsze się zdradza), gdzie indziej mysz, czyli dotychczasowe zachowanie. Zmiana zdania wymaga 150 ms
     przerwy, bo w jednym ruchu trafiają się pojedyncze zdarzenia podobne do tych drugich. Magic Mouse i mysz z płynnym przewijaniem wyglądają jak gładzik: przesuwają, a przybliża się przyciskami, dwuklikiem albo z ⌘. */
  const calk = x => Math.abs(x - Math.round(x)) < 1e-4, zabek = x => !calk(2 * x) && Math.abs(x * 1638.4 - Math.round(x * 1638.4)) < 1e-3;
  function pewny(e, dx, dy) {
    const pion = Math.abs(dy) >= Math.abs(dx), d = Math.abs(pion ? dy : dx), w = Math.abs((pion ? e.wheelDeltaY : e.wheelDeltaX) || 0); if (e.deltaMode) return 'mysz'; if (dx && dy && !e.shiftKey) return 'gladzik';
    const r = window.devicePixelRatio || 1, S = (MAC ? [1, r, r / 2] : [1]).map(z => d * z);       // powiększona strona dzieli delty przez swoje powiększenie
    if (w >= 120 && w % 120 === 0 && (!MAC || S.every(x => Math.abs(w - 3 * x) > 1.6))) return 'mysz';
    if (S.some(zabek)) return 'mysz';
    if (dx && !e.shiftKey) return 'gladzik'; return w && S.some(x => calk(x) && Math.abs(w - 3 * x) < 1.6) ? 'gladzik' : null;
  }
  function rodzaj(e, dx, dy) { const t = teraz(); let p = dx || dy ? pewny(e, dx, dy) : null; if (p && ost && p !== ost && t - ostT < 150) p = null; if (p) { ost = p; ostT = t; } return ost || (MAC ? 'gladzik' : 'mysz'); }

  // ——— ruch ———
  function przyblizO(m, ln, x, y) {
    if (!ln || !isFinite(ln)) return; podpowiedzZnika();
    if (m !== 'cialo') { wlasne = true; m.dispatchEvent(new WheelEvent('wheel', {cancelable: true, clientX: x, clientY: y, deltaY: -ln / .008, ctrlKey: true})); wlasne = false; return; }       // plansza przyjmuje przybliżanie jako kółko z Ctrl (plansze3d.js, gesty)
    const a = silnik(); if (!a || a.K.pal.size) return; a.koniecWejscia(); a.K.kolko({preventDefault() { /* zrobione */ }, clientX: x, clientY: y, deltaX: 0, deltaY: -ln / .0085, deltaMode: 0, ctrlKey: true});
  }
  function przesunO(m, dx, dy, e) {
    const t = e.timeStamp, nowa = t - seria > 250; seria = t; podpowiedzZnika(); if (m !== 'cialo') return planszaO(m, dx, dy, e); const a = silnik(); if (!a) return; const K = a.K; if (nowa) martwa = false; if (K.pal.size) return;
    if (K.lot) { if (nowa) K.przerwij(); else martwa = true; } if (martwa) return;       // lot kamery zaczął się w trakcie rozpędu gładzika: reszta rozpędu go nie przerywa, przerywa dopiero nowy ruch palców
    a.koniecWejscia(); if (nowa) K.hak.najazd(null); K.v = {az: 0, el: 0, x: 0, y: 0, s: 0}; K.mag = null; if (K.kot) K.lnC = K.kot = null; K.hak.wlasny(); K.przesun(dx, dy); K.skok = true; K.hak.zadanie();       // rozpęd daje sam system, a przy krańcach ciała kamera miękko wraca (kamera.js, krok)
  }
  /* powiększona plansza przesuwa się tylko przeciąganiem, więc gładzik przeciąga ją za studenta */
  let pl = null; const wsk = (n, q) => q.m.dispatchEvent(new PointerEvent(n, {pointerId: 7071, pointerType: 'mouse', cancelable: true, clientX: q.x, clientY: q.y})), plKon = () => { if (!pl) return; const q = pl; pl = null; clearTimeout(q.tim); wsk('pointerup', q); };
  function planszaO(m, dx, dy, e) { if (pl && pl.m !== m) plKon(); if (!pl) { pl = {m, x: e.clientX, y: e.clientY}; wsk('pointerdown', pl); } pl.x += dx; pl.y += dy; wsk('pointermove', pl); clearTimeout(pl.tim); pl.tim = setTimeout(plKon, 130); }

  // ——— zdarzenia ———
  function kolo(e) {
    if (wlasne) return; const dx = e.deltaX, dy = e.deltaY, m = gdzie(e), szczypta = e.ctrlKey && !ctrl;       // najpierw delty, potem deltaMode: w odwrotnej kolejności Firefox podaje wiersze zamiast pikseli i zmieniłby krok kółka myszy
    if (!m) return obok(e, dx, dy, szczypta); if (e.ctrlKey && !szczypta) return;       // prawdziwy Ctrl z kółkiem: jak dotąd
    if (szczypta) { stop(e); if (gest) return; plKon(); gestT = teraz(); return przyblizO(m, -dy / 100 * CZUL, e.clientX, e.clientY); }
    if (rodzaj(e, dx, dy) === 'mysz' || e.metaKey) return; stop(e); if (gest || teraz() - gestT < 160 || !(dx || dy)) return; przesunO(m, -dx, -dy, e); if (!MAC) podpowiedz();
  }
  /** kursor nad kartą, paskiem albo oknem: karta przewija się zwyczajnie, reszta nie może ruszyć strony, przybliżyć jej ani cofnąć przeglądarki */
  function obok(e, dx, dy, szczypta) {
    if (e.ctrlKey) { if (szczypta && e.cancelable) e.preventDefault(); return; } const bok = Math.abs(dx) > Math.abs(dy), d = bok ? dx : dy;
    for (let c = e.target; c && c !== root; c = c.parentElement) { const s = bok ? c.scrollWidth - c.clientWidth : c.scrollHeight - c.clientHeight; if (s > 1 && /auto|scroll/.test(getComputedStyle(c)[bok ? 'overflowX' : 'overflowY'])) { const p = bok ? c.scrollLeft : c.scrollTop; if (d > 0 ? p < s - 1 : p > 1) return; } }
    if (e.cancelable) e.preventDefault();
  }
  /* Safari: skala rośnie od początku gestu, liczy się jej przyrost. iPhone i iPad zgłaszają te same zdarzenia także dla palców na ekranie – te obsługuje już kamera, więc tu są pomijane */
  function gestS(e) { if (e.cancelable) e.preventDefault(); const m = gdzie(e); plKon(); gest = m && !naSzkle() ? {m, s: e.scale > 0 ? e.scale : 1} : null; }
  function gestZ(e) { if (e.cancelable) e.preventDefault(); if (!gest || naSzkle() || !(e.scale > 0)) return; const r = root.getBoundingClientRect(), ln = Math.log(e.scale / gest.s) * CZUL; gest.s = e.scale; przyblizO(gest.m, ln, isFinite(e.clientX) ? e.clientX : r.left + r.width / 2, isFinite(e.clientY) ? e.clientY : r.top + r.height / 2); }
  function gestK(e) { if (e.cancelable) e.preventDefault(); if (gest) gestT = teraz(); gest = null; }

  // ——— przyciski i podpowiedź ———
  const el = (n, k, t) => { const e = document.createElement(n); if (k) e.className = k; if (t) e.textContent = t; return e; }, ik = d => `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`;
  function przyciski() { const p = el('div', 'a3-zb'); p.setAttribute('role', 'group'); p.setAttribute('aria-label', 'Przybliżenie'); for (const [t, d, k] of [['Przybliż (klawisz +)', 'M12 5v14M5 12h14', 1.5], ['Oddal (klawisz −)', 'M5 12h14', 1 / 1.5]]) { const b = el('button', 'a3-ik'); b.type = 'button'; b.innerHTML = ik(d); b.title = t; b.setAttribute('aria-label', t); b.onclick = () => { const a = silnik(); if (a) a.przybliz(k); }; p.append(b); } T.C().dok.append(p); }
  const byla = () => { try { return !!localStorage.getItem(KH); } catch (_) { return true; } }, zapamietaj = () => { try { localStorage.setItem(KH, '1'); } catch (_) { /* tryb prywatny */ } };
  let tPod = 0; const schowaj = () => { const p = T.C().podp; clearTimeout(tPod); if (p.classList.contains('gl')) { p.classList.remove('w'); setTimeout(() => p.classList.remove('gl'), 250); } };
  /** raz na przeglądarkę: na Macu przy wejściu, gdzie indziej dopiero po rozpoznaniu gładzika; sama znika */
  function podpowiedz() { if (!KOMP.matches || !ap.otwarty || byla() || root.querySelector('.a3-gest')) return; zapamietaj(); const p = T.C().podp; p.textContent = 'Na gładziku: dwa palce przesuwają, rozsunięcie palców przybliża, przeciąganie obraca'; p.classList.add('w', 'gl'); clearTimeout(tPod); tPod = setTimeout(schowaj, 8000); }
  /* karta „Jak się poruszać” (pierwsze otwarcie i menu Więcej) dostaje wiersz o gładziku; jak przy kółku myszy znika po pierwszym ruchu */
  function kartaGestow(b) { if (!KOMP.matches || b.querySelector('.a3-gl')) return; const d = el('div', 'a3-gl'), s = el('span'); d.innerHTML = ik('M6 5h12a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2zM4 15h16M12 15v4'); s.append(el('b', '', 'Na gładziku'), 'dwa palce przesuwają, rozsunięcie palców przybliża'); d.append(s); const w = b.querySelectorAll(':scope > div')[1]; if (w) w.after(d); else b.prepend(d); zapamietaj(); schowaj(); }
  function podpowiedzZnika() { const g = root.querySelector('.a3-gest'); if (!g || g._z) return; g._z = 1; setTimeout(() => { const x = g.isConnected && g.querySelector('button'); if (x) x.click(); }, 700); }

  function podlacz(r) {
    if (!r || root) return; root = r; const on = (o, n, f, x) => o.addEventListener(n, f, x), cz = {capture: true, passive: false};
    on(r, 'wheel', kolo, cz); on(r, 'gesturestart', gestS, cz); on(r, 'gesturechange', gestZ, cz); on(r, 'gestureend', gestK, cz);       // przed silnikiem (capture) i z prawem do preventDefault
    for (const n of ['touchstart', 'touchend', 'touchcancel']) on(r, n, e => { palcow = e.touches.length; dotyk = teraz(); }, {capture: true, passive: true});
    on(r, 'pointerdown', e => { if (e.isTrusted) plKon(); }, true); for (const n of ['keydown', 'keyup']) on(window, n, e => { ctrl = e.ctrlKey; }, true); on(window, 'blur', () => { ctrl = false; });
    przyciski(); if (window.MutationObserver) new MutationObserver(L => { for (const m of L) for (const n of m.addedNodes) if (n.classList && n.classList.contains('a3-gest')) kartaGestow(n); }).observe(r, {childList: true});
  }
  const otworz = ap.otworz; ap.otworz = p => { const w = otworz(p); podlacz(ap.element); Promise.resolve(w).then(ok => { if (ok && MAC) setTimeout(() => { if (silnik()) podpowiedz(); }, 1500); }).catch(() => { /* błąd zgłasza panel */ }); return w; };
  ap._gladzik = {pewny, rodzaj: () => ost, zeruj: () => { ost = null; ostT = gestT = seria = -1e9; }}; return ap;       // tylko testy
};
