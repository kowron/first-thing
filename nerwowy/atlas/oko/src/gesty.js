// Dotyk: jeden palec obraca (zawsze, w każdą stronę i przez bieguny), dwa przybliżają i przesuwają, skręcone przechylają; dwa szybkie dotknięcia przybliżają, w puste tło – przywracają widok.
// Mysz: przeciąganie obraca, prawy przycisk albo Shift przesuwa, z Ctrl przechyla, kółko przybliża. Reguły obrotu wspólne z atlasem: silnik/src/obrot.js.
import { zawin, odkrec, zwrot, przechyl, skret, PROSTUJ } from '../../silnik/src/obrot.js';

const RAD = Math.PI / 180;
export function gesty(S, el, { klik, ruch, pusto, dom, dMin = 90, dMax = 900 } = {}) {
  const P = new Map(); let t0 = 0, x0 = 0, y0 = 0, przes = 0, vx = 0, vy = 0, tp = 0, ost = null, pal2 = null, zn = 1, sk = {}, dwa = false;
  const obrot = (dx, dy) => { const c = 180 / Math.max(520, Math.min(S.w, S.h) * 1.15); [dx, dy] = odkrec(dx, dy, S.k.ro || 0); S.k.az = zawin(S.k.az - dx * c * zn); S.k.el = zawin(S.k.el + dy * c); S.odrysuj(); };
  /** przesunięcie środka w płaszczyźnie ekranu: px w prawo i py w górę, w mm, także przy przechylonym i odwróconym widoku */
  const srodek = (px, py) => { const a = S.k.az * RAD, e = S.k.el * RAD, [R, U] = przechyl([Math.cos(a), Math.sin(a), 0], [-Math.sin(a) * Math.sin(e), Math.cos(a) * Math.sin(e), Math.cos(e)], S.k.ro || 0); S.k.cx += px * R[0] + py * U[0]; S.k.cy += px * R[1] + py * U[1]; S.k.cz += px * R[2] + py * U[2]; };
  const suw = (dx, dy) => { const m = S.mmPx || 1; srodek(-dx * m, dy * m); S.odrysuj(); };
  const zoom = (f, x, y) => { const d = Math.max(dMin, Math.min(dMax, S.k.d * f)), g = d / S.k.d; const m = S.mmPx || 1, dx = (x - S.w * (.5 + S.prz.x)) * m * (1 - g), dy = (y - S.h * (.5 - S.prz.y)) * m * (1 - g); srodek(dx, -dy); S.k.d = d; S.odrysuj(); };
  const prostuj = () => { const r = S.k.ro || 0; if (Math.abs(r) > .05 && Math.abs(r) < PROSTUJ) S.aR = S.plynnie(280, q => { S.k.ro = r * (1 - q); }); };
  el.style.touchAction = 'none'; const stop = () => { S.anim.delete(S.aK); S.anim.delete(S.aR); S.anim.delete(bezw); };
  const bezw = t => { const dt = Math.min(40, t - (bezw.t || t)); bezw.t = t; const f = Math.exp(-dt / 260); vx *= f; vy *= f; obrot(vx * dt, vy * dt); return Math.hypot(vx, vy) > .012; };
  el.addEventListener('pointerdown', e => { el.setPointerCapture?.(e.pointerId); P.set(e.pointerId, [e.clientX, e.clientY]); stop(); if (P.size === 1) { t0 = e.timeStamp; x0 = e.clientX; y0 = e.clientY; przes = 0; vx = vy = 0; tp = performance.now(); zn = zwrot(S.k.el); dwa = false; } else { pal2 = null; sk = {}; dwa = true; } });
  el.addEventListener('pointermove', e => { if (!P.has(e.pointerId)) return; const a = P.get(e.pointerId), b = [e.clientX, e.clientY], dx = b[0] - a[0], dy = b[1] - a[1]; P.set(e.pointerId, b);
    if (P.size === 1) { przes = Math.max(przes, Math.hypot(b[0] - x0, b[1] - y0)); if (przes < 6) return; if (e.buttons === 2 || e.buttons === 4 || e.shiftKey) suw(dx, dy); else if (e.pointerType === 'mouse' && (e.ctrlKey || e.altKey)) { const r = el.getBoundingClientRect(), mx = r.left + r.width * (.5 + S.prz.x), my = r.top + r.height * (.5 - S.prz.y); S.k.ro = zawin((S.k.ro || 0) + zawin((Math.atan2(b[1] - my, b[0] - mx) - Math.atan2(a[1] - my, a[0] - mx)) / RAD)); dwa = true; vx = vy = 0; S.odrysuj(); } else { obrot(dx, dy); const t = performance.now(), dt = Math.max(4, t - tp); tp = t; vx = vx * .6 + dx / dt * .4; vy = vy * .6 + dy / dt * .4; } ruch && ruch(); }
    else if (P.size === 2) { przes = 99; const [p, q] = [...P.values()], d = Math.hypot(p[0] - q[0], p[1] - q[1]), m = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]; const dro = skret(sk, Math.atan2(q[1] - p[1], q[0] - p[0]), d); if (dro) S.k.ro = zawin((S.k.ro || 0) + dro);
      if (pal2) { zoom(pal2.d / d, m[0], m[1]); suw(m[0] - pal2.m[0], m[1] - pal2.m[1]); } pal2 = { d, m }; ruch && ruch(); } });
  const kon = e => { if (!P.delete(e.pointerId)) return; pal2 = null; const t = performance.now(); if (P.size === 0) { if (dwa) prostuj(); if (przes < 6 && e.timeStamp - t0 < 420) { if (ost && e.timeStamp - ost.t < 320 && Math.hypot(ost.x - e.clientX, ost.y - e.clientY) < 30) { const r = el.getBoundingClientRect(); if (pusto && dom && pusto(e.clientX - r.left, e.clientY - r.top)) dom(); else zoom(.62, e.clientX, e.clientY); ost = null; } else { ost = { t: e.timeStamp, x: e.clientX, y: e.clientY }; const r = el.getBoundingClientRect(); klik && klik(e.clientX - r.left, e.clientY - r.top); } } else if (t - tp < 60 && Math.hypot(vx, vy) > .05) { bezw.t = 0; S.anim.add(bezw); S.odrysuj(); } } };
  el.addEventListener('pointerup', kon); el.addEventListener('pointercancel', e => { P.delete(e.pointerId); pal2 = null; sk = {}; }); el.addEventListener('contextmenu', e => e.preventDefault());
  el.addEventListener('wheel', e => { e.preventDefault(); stop(); zoom(Math.exp(e.deltaY * .0012), e.clientX, e.clientY); ruch && ruch(); }, { passive: false });
  return { zoom, stop };
}
