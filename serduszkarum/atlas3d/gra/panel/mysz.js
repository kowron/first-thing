// Mysz na komputerze: kliknięcie w grę chwyta kursor i wystarczy ruszać myszą (jak w grach); Escape puszcza kursor i otwiera pauzę. Gdy przeglądarka nie pozwala (np. strona w ramce bez zgody), po cichu zostaje przeciąganie z wciśniętym przyciskiem.
/** o: {pl (płótno), we (sterowanie), ust() → {czulosc, odwrocX, odwrocY}, okien() → liczba otwartych okien, pauza() – otwórz pauzę, akcja() → bool, podpowiedz(tryb: 'chwyt'|'wolny'|'ciagniecie')} */
export function mysz({ pl, we, ust, okien, pauza, akcja, podpowiedz }) {
  let mozna = !!pl.requestPointerLock, sam = false, chcial = false, ostPuszcz = 0; const jest = () => document.pointerLockElement == pl;
  const nie = () => { if (!mozna || chcial) return; // raz się udało = przeglądarka pozwala, odmowa jest chwilowa (np. tuż po Escape)
    mozna = false; podpowiedz('ciagniecie') };
  /** próbuje chwycić kursor; działa tylko po kliknięciu albo klawiszu */
  function chwyc() { if (!mozna || jest() || okien()) return; try { const p = pl.requestPointerLock(); p?.catch?.(e => { if (e?.name == 'SecurityError' || e?.name == 'NotSupportedError' || performance.now() - ostPuszcz > 1600) nie() }) } catch { nie() } }
  function pusc() { if (jest()) { sam = true; document.exitPointerLock() } }
  const zmiana = () => { if (jest()) { sam = false; chcial = true; podpowiedz('chwyt') } else { ostPuszcz = performance.now(); podpowiedz('wolny'); if (!sam && !okien()) pauza(); sam = false } };
  const blad = () => { if (performance.now() - ostPuszcz > 1600) nie() };
  const ruch = ev => { if (!jest()) return; const u = ust(), x = Math.max(-160, Math.min(160, ev.movementX || 0)), y = Math.max(-160, Math.min(160, ev.movementY || 0)); we.dx += x * .62 * u.czulosc * (u.odwrocX ? -1 : 1); we.dy += y * .62 * u.czulosc * (u.odwrocY ? -1 : 1) };
  const dol = ev => { if (ev.pointerType != 'mouse' || ev.button) return; if (jest()) { if (akcja()) we.akcja = true } else chwyc() };
  document.addEventListener('pointerlockchange', zmiana); document.addEventListener('pointerlockerror', blad); document.addEventListener('mousemove', ruch); pl.addEventListener('pointerdown', dol);
  return { jest, pusc, /** okna się zamknęły: gra chwyta kursor znowu, jeśli wcześniej był chwycony */ wroc() { if (chcial) chwyc() }, chwyc() { chwyc() }, get mozna() { return mozna }, zniszcz() { pusc(); document.removeEventListener('pointerlockchange', zmiana); document.removeEventListener('pointerlockerror', blad); document.removeEventListener('mousemove', ruch) } };
}
