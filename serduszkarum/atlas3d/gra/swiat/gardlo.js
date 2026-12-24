// Gardło: cieśń z migdałkami, skrzyżowanie dróg, dołki nagłośniowe i zachyłki gruszkowate, wejście do krtani. Połknięcie: podniebienie w górę, nagłośnia w dół, fala, zwieracz górny przełyku otwiera się na chwilę.
import { cl, gl, lerp } from '../silnik/rura.js'; import { RUCH } from './usta-material.js';
export default {
  id: 'gardlo', n: 'Gardło', margines: .36,
  nastroj: { uMgla: '#8c2840', uGlow: '#ffb078', uGest: .040, uNieboG: '#ffd6cc', uNieboD: '#5e163c', uKolKlucz: '#ffeedc', uKolLat: '#ffd6a8', uWodaK: '#ffe6dc' },
  // ułamki okresu [s]: kiedy podniebienie i nagłośnia ruszają, kiedy stoi otwarty zwieracz górny
  ruch: { okres: 10, podn: [.40, .47, .74, .84], nagl: [.46, .53, .72, .81], fala: [.50, .74], zwieracz: [.56, .62, .76, .82] },
  stan(t) { const R = this.ruch, p = (t % R.okres) / R.okres, o = a => gl(a[0], a[1], p) * gl(a[3], a[2], p); return { p, podn: o(R.podn), nagl: o(R.nagl), fala: cl((p - R.fala[0]) / (R.fala[1] - R.fala[0])), otw: o(R.zwieracz) } },
  zastosuj(st, dt) { const u = RUCH.uPodn, v = RUCH.uNagl; u.value = lerp(u.value, st.podn, Math.min(1, dt * 14)); v.value = lerp(v.value, st.nagl, Math.min(1, dt * 14)) },
  karty: [{ karta: 'k-gardlo-tab-ciesn', s: 80, x: 3 }, { karta: 'k-gardlo-migdalek-jezykowy', s: 85, x: -5 }, { karta: 'k-gardlo-zapalenie', s: 84, x: 8 }, { karta: 'k-gardlo-tab', s: 93, x: 0 }, { karta: 'k-gardlo-sluzowka', s: 95, x: -11 }],
};
