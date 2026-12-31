// Element 3D, po którym jeździ palec: jedno miejsce z tym, czego potrzebuje prawdziwy ekran dotykowy, a czego nie widać w przeglądarce na komputerze.
// Kamera atlasu (kamera.js) od początku zatrzymuje „touchstart” – dlatego postać dawała się obracać także tam, gdzie samo touch-action nie wystarcza. Ekrany z własną sceną (oko, spacer po uchu) biorą to samo stąd:
// Oko miało touch-action: none tylko na pojemniku i na urządzeniu właściciela nie dawało się obrócić. W próbie (testy/obrot.mjs, „dotyk”) ten sam objaw daje pominięte touch-action: ruch w pionie zabiera przewijanie strony. Że robi tak iPad, to wniosek, nie pomiar.
const STYL = { touchAction: 'none', userSelect: 'none', webkitUserSelect: 'none', webkitTouchCallout: 'none', overscrollBehavior: 'none' };
/** el – to, co słucha palca; reszta – płótna i nakładki na nim, które mają dostać te same style. Przyciski i suwaki dalej klikają się zwyczajnie. Zwraca funkcję, która zdejmuje nasłuch */
export function naDotyk(el, ...reszta) {
  const Z = [], on = (t, f) => { el.addEventListener(t, f, { passive: false }); Z.push(() => el.removeEventListener(t, f, { passive: false })); }, guzik = e => !!(e.target.closest && e.target.closest('button, a, input')), stop = e => { if (e.cancelable) e.preventDefault(); };
  for (const x of [el, ...reszta]) Object.assign(x.style, STYL);
  on('touchstart', e => { if (!guzik(e)) stop(e); const f = document.activeElement; if (f && /^(INPUT|TEXTAREA)$/.test(f.tagName) && f.type !== 'range') f.blur(); });
  on('touchmove', stop); for (const t of ['gesturestart', 'gesturechange', 'contextmenu', 'dblclick']) on(t, stop);
  return () => { for (const f of Z) f(); };
}
