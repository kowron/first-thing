// Dotyk: jeden palec obraca (zawsze), dwa przybliżają i przesuwają, dwa szybkie dotknięcia przybliżają. Mysz: przeciąganie obraca, prawy przycisk przesuwa, kółko przybliża.
export function gesty(S, el, { klik, ruch, dMin = 260, dMax = 5600 } = {}) {
  const P = new Map(); let t0 = 0, x0 = 0, y0 = 0, przes = 0, vx = 0, vy = 0, tp = 0, ost = null, pal2 = null, dwa = 0;
  const obrot = (dx, dy) => { const c = 180 / Math.max(520, Math.min(S.w, S.h) * 1.15); S.k.az -= dx * c; S.k.el = Math.max(-75, Math.min(80, S.k.el + dy * c)); S.odrysuj(); };
  const suw = (dx, dy) => { const m = S.mmPx || 1, a = S.k.az * Math.PI / 180, e = S.k.el * Math.PI / 180; S.k.cx -= dx * m * Math.cos(a); S.k.cy -= dx * m * Math.sin(a) ; S.k.cz += dy * m * Math.cos(e); S.odrysuj(); };
  const zoom = (f, x, y) => { const d = Math.max(dMin, Math.min(dMax, S.k.d * f)), g = d / S.k.d; const m = S.mmPx || 1, a = S.k.az * Math.PI / 180, dx = (x - S.w * (.5 + S.prz.x)) * m * (1 - g), dy = (y - S.h * (.5 - S.prz.y)) * m * (1 - g); S.k.cx += dx * Math.cos(a); S.k.cy += dx * Math.sin(a); S.k.cz -= dy; S.k.d = d; S.odrysuj(); };
  el.style.touchAction = 'none'; const stop = () => { S.anim.delete(S.aK); S.anim.delete(bezw); };
  const bezw = t => { const dt = Math.min(40, t - (bezw.t || t)); bezw.t = t; const f = Math.exp(-dt / 260); vx *= f; vy *= f; obrot(vx * dt, vy * dt); return Math.hypot(vx, vy) > .012; };
  el.addEventListener('pointerdown', e => { el.setPointerCapture?.(e.pointerId); P.set(e.pointerId, [e.clientX, e.clientY]); stop(); if (P.size === 1) { t0 = performance.now(); x0 = e.clientX; y0 = e.clientY; przes = 0; vx = vy = 0; tp = t0; } else pal2 = null; });
  el.addEventListener('pointermove', e => { if (!P.has(e.pointerId)) return; const a = P.get(e.pointerId), b = [e.clientX, e.clientY], dx = b[0] - a[0], dy = b[1] - a[1]; P.set(e.pointerId, b);
    if (P.size === 1) { przes = Math.max(przes, Math.hypot(b[0] - x0, b[1] - y0)); if (przes < 6) return; if (e.buttons === 2 || e.shiftKey) suw(dx, dy); else { obrot(dx, dy); const t = performance.now(), dt = Math.max(4, t - tp); tp = t; vx = vx * .6 + dx / dt * .4; vy = vy * .6 + dy / dt * .4; } ruch && ruch(); }
    else if (P.size === 2) { przes = 99; const [p, q] = [...P.values()], d = Math.hypot(p[0] - q[0], p[1] - q[1]), m = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]; if (pal2) { zoom(pal2.d / d, m[0], m[1]); suw(m[0] - pal2.m[0], m[1] - pal2.m[1]); } pal2 = { d, m }; ruch && ruch(); } });
  const kon = e => { if (!P.delete(e.pointerId)) return; pal2 = null; const t = performance.now(); if (P.size === 0) { if (przes < 6 && t - t0 < 420) { if (ost && t - ost.t < 300 && Math.hypot(ost.x - e.clientX, ost.y - e.clientY) < 30) { zoom(.62, e.clientX, e.clientY); ost = null; } else { ost = { t, x: e.clientX, y: e.clientY }; const r = el.getBoundingClientRect(); klik && klik(e.clientX - r.left, e.clientY - r.top); } } else if (t - tp < 60 && Math.hypot(vx, vy) > .05) { bezw.t = 0; S.anim.add(bezw); S.odrysuj(); } } };
  el.addEventListener('pointerup', kon); el.addEventListener('pointercancel', e => { P.delete(e.pointerId); pal2 = null; }); el.addEventListener('contextmenu', e => e.preventDefault());
  el.addEventListener('wheel', e => { e.preventDefault(); stop(); zoom(Math.exp(e.deltaY * .0012), e.clientX, e.clientY); ruch && ruch(); }, { passive: false });
  return { zoom, stop };
}
