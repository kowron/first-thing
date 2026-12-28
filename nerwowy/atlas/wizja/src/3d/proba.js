import { Scena, tekstura, MOTYWY } from './scena.js'; import { siatki, osie } from './paczki.js';
const q = new URLSearchParams(location.search), m = q.get('m') || 'dzien', s = m[0], D = 'dane/';
const j = u => fetch(u).then(r => r.json());
(async () => {
  const [porcelana, zloto, ametyst, miesien] = await Promise.all(['porcelana', 'zloto', 'ametyst', 'miesien'].map(n => tekstura(`${D}matcap/${n}-${s}.png`)));
  const S = window.S = new Scena(document.getElementById('s'), { motyw: m, mc: { porcelana, zloto, ametyst, miesien } });
  const [k, n, mz, sk] = await Promise.all([j(D + 'kosci.json').then(siatki), j(D + 'nerwy.json').then(osie), j(D + 'mozgowie.json').then(siatki), j(D + 'skora.json').then(siatki)]);
  S.bryly('kosci', k); S.bryly('mozg', mz, { mcap: 'ametyst' }); S.nerwy(n); if (!q.get('bezskory')) S.bryly('skora', sk, { skora: true });
  document.body.dataset.m = m;
  const CZ = /^(Frontal|Parietal|Occipital|Temporal|Sphenoid|Ethmoid|Vomer|Palatine|Lacrimal|Inferior nasal)/, TW = /^(Maxilla|Mandible|Zygomatic|Nasal|Upper|Lower|Major alar|Lateral process)/, KL = /(rib|sternum|Xiphoid|Clavicle)/, KR = /^(Vertebra|Atlas|Axis|Sacrum|Coccyx)/;
  window.widok = (cz, tw, kl, kr) => S.krycie('kosci', o => CZ.test(o.id) ? cz : TW.test(o.id) ? tw : KL.test(o.id) ? kl : KR.test(o.id) ? kr : 1); window.gotowe = 1;
})();
