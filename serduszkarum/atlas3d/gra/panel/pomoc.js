// Drobne narzędzia wspólne dla panelu.
export const e = (t, k, h) => { const a = document.createElement(t); if (k) a.className = k; if (h != null) a.innerHTML = h; return a };
export const guzik = (k, h, opis) => { const b = e('button', k, h); b.type = 'button'; if (opis) b.setAttribute('aria-label', opis); return b };
export const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
// porównywanie bez polskich znaków i wielkości liter
export const bez = s => String(s ?? '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ł/g, 'l');

const sv = (d, extra = '') => `<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" ${extra}>${d}</svg>`, linia = 'fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"';
export const IKONY = {
  J: '<svg viewBox="0 0 20 20" aria-hidden="true" focusable="false"><circle cx="10" cy="10" r="8.4" fill="#ff9fc0"/><circle cx="11" cy="9.4" r="3.6" fill="#3a1466"/></svg>',
  B: '<svg viewBox="0 0 20 20" aria-hidden="true" focusable="false"><path d="M10 1.5c3.6 0 6 2.6 6 5.7 0 4.2-6 11.3-6 11.3S4 11.4 4 7.2c0-3.1 2.4-5.7 6-5.7z" fill="#12473a"/><circle cx="10" cy="7.2" r="2.3" fill="#cfe6b8"/></svg>',
  dziennik: sv('<path d="M5 4.5h11a3 3 0 0 1 3 3V20H8a3 3 0 0 1-3-3z"/><path d="M5 17a3 3 0 0 1 3-3h11M9 8.5h6"/>', linia),
  pauza: sv('<path d="M9 5.5v13M15 5.5v13"/>', 'fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"'),
  x: sv('<path d="M6.5 6.5l11 11M17.5 6.5l-11 11"/>', linia),
  lewo: sv('<path d="M14.5 6l-6 6 6 6"/>', linia), prawo: sv('<path d="M9.5 6l6 6-6 6"/>', linia), dol: sv('<path d="M6 9.5l6 6 6-6"/>', linia),
  graj: sv('<path d="M8 5.5v13l11-6.5z"/>', 'fill="currentColor"'),
  mapa: sv('<path d="M4 6.5l5-2 6 2 5-2v13l-5 2-6-2-5 2zM9 4.5v13M15 6.5v13"/>', linia),
  ust: sv('<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2.3"/><circle cx="9" cy="17" r="2.3"/>', linia),
  info: sv('<circle cx="12" cy="12" r="8.5"/><path d="M12 11v5M12 7.8v.2"/>', linia),
  wyjdz: sv('<path d="M10 5H6a1.5 1.5 0 0 0-1.5 1.5v11A1.5 1.5 0 0 0 6 19h4M14 8l4 4-4 4M18 12H9.5"/>', linia),
  lupa: sv('<circle cx="10.5" cy="10.5" r="6"/><path d="M15 15l4.5 4.5"/>', linia),
  idz: sv('<path d="M12 21s-6.5-6.2-6.5-10.8a6.5 6.5 0 0 1 13 0C18.500 14.800 12 21 12 21z"/><circle cx="12" cy="10" r="2.2"/>', linia),
};
