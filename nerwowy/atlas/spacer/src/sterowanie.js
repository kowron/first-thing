// STEROWANIE (z gry: gra/panel.js): lewa połowa ekranu – gałka pod kciukiem, reszta – rozglądanie; mysz przeciąga widok; klawisze WSAD i strzałki, spacja, Shift.
// Krótkie dotknięcie obrazu (mniej niż 11 px i pół sekundy) to nie ruch, tylko wskazanie struktury: na.stuk(x, y).
const KLAW = { KeyW: 'g', ArrowUp: 'g', KeyS: 'd', ArrowDown: 'd', KeyA: 'l', ArrowLeft: 'l', KeyD: 'p', ArrowRight: 'p' }, R = 46;
export function sterowanie(plotno, galka, skok, na) {
  const we = { x: 0, y: 0, bieg: false, biegG: false, skok: false, skokN: false, dx: 0, dy: 0, zoom: 0 }, K = {}, st = new Map(); let gal = null, kam = null, d2 = 0;
  const lok = e => { const b = plotno.getBoundingClientRect(); return { x: e.clientX - b.left, y: e.clientY - b.top }; }, os = () => { if (gal) return; const x = (K.p ? 1 : 0) - (K.l ? 1 : 0), y = (K.g ? 1 : 0) - (K.d ? 1 : 0), l = Math.max(1, Math.hypot(x, y)); we.x = x / l; we.y = y / l; };
  const puscG = () => { gal = null; we.x = we.y = 0; we.biegG = false; galka.firstChild.style.transform = ''; galka.classList.remove('w'); galka.style.left = galka.style.top = ''; os(); };
  const zer = () => { for (const k in K) K[k] = 0; we.bieg = we.skok = we.skokN = false; we.dx = we.dy = 0; st.clear(); kam = null; puscG(); };
  const dol = e => { if (e.button > 0) return; plotno.focus({ preventScroll: true }); try { plotno.setPointerCapture(e.pointerId); } catch { /* wskaźnik już puszczony */ } const q = lok(e); st.set(e.pointerId, { x: q.x, y: q.y, t: performance.now(), r: 0 }); na.dotyk?.();
    if (e.pointerType !== 'mouse' && !gal && q.x < plotno.clientWidth * .46) { gal = { id: e.pointerId, x: q.x, y: q.y }; } else if (!kam) kam = { id: e.pointerId, x: q.x, y: q.y }; };
  const ruch = e => { const s = st.get(e.pointerId), p = lok(e); if (!s) return; s.r = Math.max(s.r, Math.hypot(p.x - s.x, p.y - s.y));
    if (gal && e.pointerId === gal.id) { let x = (p.x - gal.x) / R, y = (p.y - gal.y) / R; const l = Math.hypot(x, y); if (s.r > 8 && !galka.classList.contains('w')) { galka.style.left = gal.x + 'px'; galka.style.top = gal.y + 'px'; galka.classList.add('w'); } if (l > 1) { x /= l; y /= l; } galka.firstChild.style.transform = `translate(${x * R}px,${y * R}px)`; const m = Math.max(0, Math.min(1, (Math.min(l, 1) - .12) / .8)); we.x = l ? x / Math.min(1, l) * m : 0; we.y = l ? -y / Math.min(1, l) * m : 0; we.biegG = l > 1.35; }
    else if (kam && e.pointerId === kam.id) { const q = e.pointerType === 'mouse' ? 1 : 1.5; we.dx += (p.x - kam.x) * q; we.dy += (p.y - kam.y) * q; kam.x = p.x; kam.y = p.y; } };
  const gora = e => { const s = st.get(e.pointerId); st.delete(e.pointerId); if (gal && e.pointerId === gal.id) puscG(); if (kam && e.pointerId === kam.id) kam = null; if (s && e.type === 'pointerup' && s.r < 11 && performance.now() - s.t < 500) na.stuk?.(s.x, s.y, e.pointerType); };
  plotno.addEventListener('pointerdown', dol); plotno.addEventListener('pointermove', ruch); for (const t of ['pointerup', 'pointercancel', 'lostpointercapture']) plotno.addEventListener(t, gora);
  plotno.addEventListener('wheel', e => { we.zoom += Math.sign(e.deltaY); e.preventDefault(); }, { passive: false }); plotno.addEventListener('contextmenu', e => e.preventDefault());
  skok.addEventListener('pointerdown', e => { e.preventDefault(); try { skok.setPointerCapture(e.pointerId); } catch { /* jw. */ } we.skok = we.skokN = true; skok.classList.add('w'); na.dotyk?.(); }); for (const t of ['pointerup', 'pointercancel', 'lostpointercapture']) skok.addEventListener(t, () => { we.skok = false; skok.classList.remove('w'); });
  const klaw = v => e => { if (e.ctrlKey || e.metaKey || e.altKey || !na.zywy()) return; const t = e.target; if (t.closest?.('input,textarea,select')) return; if (t !== plotno && t.closest?.('button,a,[tabindex]') && (e.code === 'Space' || e.key === 'Enter')) return;
    if (KLAW[e.code]) { K[KLAW[e.code]] = v; os(); } else if (e.code === 'Space') { we.skok = v; if (v && !e.repeat) we.skokN = true; } else if (e.key === 'Shift') { we.bieg = v; return; } else return; e.preventDefault(); };
  const a = klaw(true), b = klaw(false); addEventListener('keydown', a); addEventListener('keyup', b); addEventListener('blur', zer);
  return { we, zer, zwolnij() { removeEventListener('keydown', a); removeEventListener('keyup', b); removeEventListener('blur', zer); } };
}
