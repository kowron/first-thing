// node gra/narzedzia/n1_spis.mjs → która karta w którym świecie (po wtyczce wersji 2; paczka z tematy_licz.mjs --2)
import path from 'path'; import { fileURLToPath } from 'url'; const D = path.dirname(path.dirname(fileURLToPath(import.meta.url))), T3 = path.dirname(D);
const M_ = await import(T3 + `/cache/${path.basename(D)}/tematy2.cjs`), Q = M_.default || M_; const J = Q.calosc({ dane: { ...Q.tory, trasa: { ...Q.trasa, ...Q.licz } }, telefon: true, jakosc: .6 }); J.dolacz();
const PO = Object.fromEntries(Q.BAZA.karty.map(k => [k.id, k])), ZAST = {}; for (const k of Q.BAZA.karty) for (const id of k.zast || []) if (!PO[id]) ZAST[id] = k.id; const dzis = id => PO[id] ? id : ZAST[id];
const sw_ = [], add = (kl, sw) => sw_.push([kl, sw]); for (const sw of J.lista) add(sw.id, sw);
const wej = (sw, w, rodz) => { const m = Q.MIKRO[w.cel]; if (!m) return; const b = m.zbuduj(.4, w, rodz, true); add([w.cel, w.id, w.wariant || ''].join('|'), b); for (const e of b.wejscia || []) if (!rodz) wej(sw, e, { ...b, w }) };
for (const sw of J.lista) for (const e of sw.wejscia) if (Q.MIKRO[e.cel]) { sw.ramka(e); wej(sw, e) }
const g = {}; for (const [kl, sw] of sw_) { console.log('##', kl, 'L', sw.ru.L.toFixed(0), 'wejścia:', (sw.wejscia || []).map(w => w.id + '→' + (w.cel || w.rura)).join(' ')); for (const k of sw.karty) { const n = dzis(k.karta); console.log('   ', k.karta, n == k.karta ? '' : n ? '→ ' + n : 'NIE MA', k.s.toFixed(1), n && PO[n].zr == 'B' ? 'B' : ''); if (n) (g[n] ||= new Set()).add(kl) } }
console.log('==== karty'); for (const k of Q.BAZA.karty) console.log(k.zr, k.wnetrze || k.odc || k.kraina, k.id, g[k.id] ? [...g[k.id]].join(' ') : 'BRAK MIEJSCA');
