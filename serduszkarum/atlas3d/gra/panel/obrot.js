// Gra zawsze w poziomie. Gdy telefon albo tablet trzymany jest pionowo, cała gra (obraz, przyciski, karty, okna) jest obrócona o 90°, więc wystarczy obrócić telefon – także z blokadą obracania i w aplikacjach, które same się nie obracają. Gdy ekran naprawdę się obróci, wraca zwykły układ.
import { e } from './pomoc.js'; import { czytaj, zapisz } from './magazyn.js';
export const dotykowe = () => matchMedia('(pointer:coarse)').matches || navigator.maxTouchPoints > 1 && Math.min(innerWidth, innerHeight) < 1100;
/** o ile stopni (jak w CSS rotate) gra obraca teraz obraz: 0 albo 90 */
export const obrot = (w = innerWidth, h = innerHeight) => dotykowe() && h > w ? 90 : 0;
/** o: {el (rodzic), G (gra), zmiana()} */
export function obracanie({ el, G, zmiana }) {
  let stan = null, wym = ''; const dot = dotykowe();
  function ustaw() { const w = el.clientWidth || innerWidth, h = el.clientHeight || innerHeight, o = dot && h > w ? 90 : 0; if (o == stan && wym == w + 'x' + h) return; stan = o; wym = w + 'x' + h; G.classList.toggle('gra-obr', !!o); G.style.width = o ? h + 'px' : ''; G.style.height = o ? w + 'px' : ''; zmiana?.() }
  const ob = new ResizeObserver(ustaw); ob.observe(el); ustaw();
  return { get stopnie() { return stan }, ustaw,
    /** punkt zdarzenia w układzie gry: x w prawo, y w dół, niezależnie od obrotu */
    punkt(ev) { const b = G.getBoundingClientRect(); return stan ? { x: ev.clientY - b.top, y: b.right - ev.clientX } : { x: ev.clientX - b.left, y: ev.clientY - b.top } },
    /** pełny ekran i blokada poziomu, jeśli przeglądarka pozwala; tylko po dotknięciu, po cichu */
    async pelny() { if (!dot || document.fullscreenElement) return; try { await (el.requestFullscreen || el.webkitRequestFullscreen)?.call(el, { navigationUI: 'hide' }); await screen.orientation?.lock?.('landscape') } catch { } },
    /** krótka podpowiedź „obróć telefon”: raz, tylko gdy obraz jest obrócony; stoi prosto dla kogoś, kto trzyma telefon pionowo */
    podpowiedz(potem = () => { }) { if (!stan || czytaj('obrot', 0) >= 2) return potem(); zapisz('obrot', czytaj('obrot', 0) + 1); const d = e('div', 'gra-obroc', '<div><svg viewBox="0 0 120 120" aria-hidden="true"><g class="tel"><rect x="38" y="14" width="44" height="92" rx="9" fill="#3b0f2a" stroke="#fff0e6" stroke-width="4"/><rect x="44" y="24" width="32" height="70" rx="3" fill="#ffb8a0"/><circle cx="60" cy="19" r="1.8" fill="#fff0e6"/></g><path d="M22 44A42 42 0 0 1 50 19" fill="none" stroke="#ffd45e" stroke-width="5" stroke-linecap="round"/><path d="M33 47L21 47 21 34" fill="none" stroke="#ffd45e" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg><b>Obróć telefon w lewo</b><span>Gra jest na poziomy ekran</span></div>'); d.setAttribute('role', 'status'); G.append(d); let bylo = false; const z = () => { if (bylo) return; bylo = true; potem(); d.classList.add('z'); setTimeout(() => d.remove(), 400) }; d.addEventListener('pointerdown', z, { once: true }); setTimeout(z, 3000) },
    zniszcz() { ob.disconnect(); try { screen.orientation?.unlock?.(); if (document.fullscreenElement == el) document.exitFullscreen?.() } catch { } } };
}
