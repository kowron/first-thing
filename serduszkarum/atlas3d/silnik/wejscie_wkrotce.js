/* ZAPOWIEDŹ GRY w atlasie (użytkownik 23.12, 22:14): maskotka stoi w rogu, ale nie da się jej wrzucić do środka – „Gra w trakcie robienia”.
   Ten sam interfejs co wejscie_gry.js (window.WejscieGry), bez pliku gry. Składa: gra/wejscie/zloz_gre.py --wkrotce → brzuszek/gra/wejscie.js */
(function () {
'use strict';
const el = (t, k, tx) => { const e = document.createElement(t); if (k) e.className = k; if (tx != null) e.textContent = tx; return e; };
window.WejscieGry = function (u) {
  const {root, C} = u; document.documentElement.style.setProperty('--wg-lud', 'url("' + new URL((u.baza || 'gra/') + 'ludzik.webp', document.baseURI).href + '")');
  const rog = el('button', 'wg-rog wg-wkr'), lud = el('span', 'wg-lud'), dym = el('span', 'wg-chm'); lud.append(el('i')); rog.type = 'button'; rog.hidden = true; rog.append(lud, el('span', 'wg-pod', 'Gra w\u00a0trakcie robienia'), dym);
  rog.setAttribute('aria-label', 'Gra „Połącz anatomię z histologią” jest w trakcie robienia, jeszcze nie można wejść'); dym.setAttribute('role', 'status'); root.append(rog);
  const mozna = () => { const s = u.stan(), a = u.a(); return !!a && s.otw && s.U === 'p' && !s.org && !s.quiz && !s.rozl && !s.plansze && !s.bez3 && a.ukl === 'p'; };
  function stojak(uk) { const r = root.getBoundingClientRect(), nad = [uk === 'pc' || uk === 'poz' ? C.zr : C.wstep, C.zr, uk === 'tel' || uk === 'tab' ? root.querySelector('.a3-wn2.nad') : null].filter(e => e).filter(e => e.offsetParent && e.offsetHeight).map(e => r.bottom - e.getBoundingClientRect().top); rog.style.bottom = Math.max(uk === 'poz' ? 12 : 60, ...nad.map(x => x + 8)) + 'px'; }
  if (typeof ResizeObserver === 'function') { const ro = new ResizeObserver(() => { if (!rog.hidden) stojak(u.stan().uk); }); for (const e of [root, C.wstep, C.zr]) if (e) ro.observe(e); }
  if (typeof MutationObserver === 'function') new MutationObserver(() => { if (!rog.hidden) stojak(u.stan().uk); }).observe(root, {childList: true});       // rząd widoków okolicy pojawia się i znika
  let raz = 0; const machaj = () => { if (rog.hidden || document.hidden || u.spokojnie()) return; lud.classList.remove('macha'); void lud.offsetWidth; lud.classList.add('macha'); }; lud.addEventListener('animationend', () => lud.classList.remove('macha'));
  function zmiana() { const s = u.stan(); let w = mozna(); if (w && s.sel) { w = s.uk === 'pc'; if (w) { rog.hidden = false; const b = rog.getBoundingClientRect(), k = C.lewa.hidden ? null : C.lewa.getBoundingClientRect(); if (k && k.height && k.bottom > b.top - 10) w = false; } } rog.hidden = !w; if (w) { stojak(s.uk); if (!raz) { raz = 1; setTimeout(machaj, 1600); } } else schowaj(); }
  /* stuknięcie albo próba przeciągnięcia: podskok i jedno zdanie */
  let cz = 0, ost = -1e4; const schowaj = () => { clearTimeout(cz); dym.classList.remove('w'); };
  function powiedz() { const t = performance.now(); if (t - ost < 350) return; ost = t; dym.textContent = 'Jeszcze nie możesz mnie wrzucić do środka. Gra jest w\u00a0trakcie robienia!'; dym.classList.add('w'); machaj(); if (!u.spokojnie() && lud.animate) lud.animate([{transform: 'none'}, {transform: 'translateY(-16px)'}, {transform: 'none'}], {duration: 420, easing: 'cubic-bezier(.3,.7,.4,1)'}); clearTimeout(cz); cz = setTimeout(schowaj, 4200); }
  rog.addEventListener('pointerdown', e => { if (e.isPrimary) try { rog.setPointerCapture(e.pointerId); } catch (_) { /* zdarzenie z testu */ } });
  rog.addEventListener('pointerup', e => { if (e.isPrimary && !e.button) powiedz(); }); rog.addEventListener('click', powiedz); rog.addEventListener('contextmenu', e => e.preventDefault()); rog.addEventListener('dragstart', e => e.preventDefault());
  rog.addEventListener('pointerenter', e => e.pointerType === 'mouse' && machaj()); window.addEventListener('resize', () => setTimeout(zmiana, 250));
  const api = {el: rog, zmiana, karta() {}, klik: () => false, zamkniete() { schowaj(); rog.hidden = true; }, wstecz: () => false, zajete: () => false, _t: {stan: () => 'wkrotce', mowi: () => dym.classList.contains('w')}}; rog._wg = api; return api;
};
})();
