// Zapis w przeglądarce (klucze brzuszek:gra:*). Gdy pamięć jest niedostępna (tryb prywatny, zablokowana), gra działa dalej – wszystko trzyma się w pamięci tej sesji.
const KL = 'brzuszek:gra:', pamiec = new Map();
export function czytaj(k, domyslne) {
  if (pamiec.has(k)) return pamiec.get(k);
  let v = domyslne;
  try { const s = localStorage.getItem(KL + k); if (s != null) v = JSON.parse(s) } catch { }
  if (v == null || typeof v != typeof domyslne) v = domyslne;
  pamiec.set(k, v); return v;
}
export function zapisz(k, v) { pamiec.set(k, v); try { localStorage.setItem(KL + k, JSON.stringify(v)) } catch { } }

// język nazw: ten sam klucz co w całym Ciałku (cialko:lang = 'la' | 'en')
let lang = null;
export function jezyk(v) {
  if (v) { lang = v == 'en' ? 'en' : 'la'; try { localStorage.setItem('cialko:lang', lang) } catch { } }
  if (!lang) { try { lang = localStorage.getItem('cialko:lang') == 'en' ? 'en' : 'la' } catch { lang = 'la' } }
  return lang;
}

const mniejRuchu = () => { try { return matchMedia('(prefers-reduced-motion:reduce)').matches } catch { return false } };
export const DOMYSLNE = () => ({ czulosc: 1, odwrocX: false, odwrocY: false, jakosc: 'sama', spokoj: mniejRuchu(), litery: 1, podpowiedzi: true, podpisy: true, pytania: true });
export function ustawienia() { const d = DOMYSLNE(), u = czytaj('ust', d); for (const k in d) if (typeof u[k] != typeof d[k]) u[k] = d[k]; u.czulosc = Math.min(2, Math.max(.4, u.czulosc)); u.litery = [1, 1.15, 1.3].includes(u.litery) ? u.litery : 1; return u }

// odkryte miejsca: {id: czas}. nowe: ile odkryto od ostatniego zajrzenia do dziennika
export const odkryte = () => czytaj('odkryte', {});
export function odkryj(id) { const o = odkryte(); if (o[id]) return false; o[id] = Math.floor(Date.now() / 1000); zapisz('odkryte', o); zapisz('nowe', czytaj('nowe', 0) + 1); return true }
