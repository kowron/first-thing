/* Ustawienia panelu Atlas3App dla układu pokarmowego: x = brzuszek/atlas/atlas.json. Wspólne dla strony działu (osadzenie_pok.js) i próby (panel_pok.html). */
window.opcjePok = x => ({
  drzewa: x.drzewa, regiony: x.regiony, regionyU: x.regionyU, okolice: x.okolice, zrodlo: x.zrodlo, zrodla: x.zrodla, dane: x.dane, unacz: x.unacz, dodatki: x.dodatki,
  uklady: [['p', 'Pokarmowy'], ['a', 'Tętnice'], ['v', 'Żyły']], uklady3: () => ['p', 't', 'z'], uklady2: () => [], pamiec: 'brzuszek:atlas', skorka: 'brzuszek',
  /* osiem plansz działu: te same dla narządów i dla ich naczyń */
  planszeU: () => (window.ATLASPOK_PLANSZE === false ? [] : ['p', 't', 'z']), planszeZ: () => 'p',
  /* tło i światło sceny w barwach działu: głęboka zieleń nocą, papier w dzień */
  barwy: {noc: {tloA: '#1c3a2c', tloB: '#081510', podloga: '#cfe99a', podlogaMoc: .13}, dzien: {tloA: '#fbfdf4', tloB: '#d9e8cf', podloga: '#3f6b4c', podlogaMoc: .18}}
});
