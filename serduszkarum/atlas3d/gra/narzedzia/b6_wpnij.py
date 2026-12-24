#!/usr/bin/env python3
# b6_wpnij.py [katalog gry] – wpina miejsca BUDOWY-6 (naczynie-mleczowe, polip-i-uchylek, sploty-odbytu). Każda zmiana to para „stary tekst → nowy”; gdy starego tekstu nie ma, wypisuje, co wpiąć ręcznie. Drugie uruchomienie niczego nie psuje.
# Nowe pliki (swiat/nowe-6*.js, trzy moduły, tresc/podpisy_B6.json) muszą już leżeć w katalogu gry. Potem: trasa_licz2.mjs → n1_domy.py → tematy_licz.mjs --2 → budowa.
import sys, os, json, subprocess
G = os.path.abspath(sys.argv[1] if len(sys.argv) > 1 else os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
Z = [
 ('swiat/mikro.js', "import usta from './usta-mikro.js';", "import usta from './usta-mikro.js'; import nowe6 from './nowe-6.js';"),
 ('swiat/mikro.js', "export default { ...usta,", "export default { ...usta, ...nowe6,"),
 ('swiat/kosmek-wnetrze.js', "powrot: 'Wypłyń na szczyt kosmka',", "powrot: 'Wypłyń na szczyt kosmka', wroc: 'Wróć do wnętrza kosmka',"),
 ('swiat/kosmek-wnetrze.js', "wejscia: [], zapis: [{ s: 14, th: 0 }]", "wejscia: [{ id: 'lakteal', n: 'naczynie mleczowe kosmka', s: 66, th: Math.PI, R: .10, cel: 'naczynie-mleczowe', przycisk: 'Wciśnij się do naczynia mleczowego', zasieg: 13 }], zapis: [{ s: 14, th: 0 }]"),
 ('swiat/kosmek-wnetrze.js', "return { ru, g, kraina: s => ({ n: s < 13 ? 'Szczyt kosmka'", "return { ru, g, mat, kraina: s => ({ n: s < 13 ? 'Szczyt kosmka'"),
 ('swiat/okreznica.js', "przycisk: 'Wciśnij się z wodą między komórki', zasieg: 2.9 }", "przycisk: 'Wciśnij się z wodą między komórki', zasieg: 2.9 }, { id: 'chora', n: 'okrężnica chora', u: .655, th: -.10, cel: 'polip-i-uchylek', przycisk: 'Wejdź do okrężnicy chorej', zasieg: 2.9 }"),
 ('swiat/kanal-odbytu.js', "wejscia: [], zapis: [{ mm: 3, th: 0 }]", "wejscia: [{ id: 'pod-slup', n: 'zatoka odbytu między słupami', mm: 8.2, th: .02, cel: 'sploty-odbytu', przycisk: 'Wciśnij się pod słup odbytu', zasieg: 2.9 }], zapis: [{ mm: 3, th: 0 }]"),
 # skok z mapy: miejsce 2. stopnia w kosmku
 ('gra.js', "const e = { gruczol: 'sciana',", "const e = { gruczol: 'sciana', 'kosmek-wnetrze': 'naczynie-mleczowe',"),
 # wejście do miejsca 2. stopnia może leżeć nie na ścianie, tylko na strukturze w środku: w.R = odległość od osi (lakteal w osi kosmka)
 ('gra.js', "p = r.punkt(w.s, w.th, r.R0(w.s, w.th)), n = r.v3(r.C, w.s)", "p = r.punkt(w.s, w.th, w.R ?? r.R0(w.s, w.th)), n = r.v3(r.C, w.s)"),
 ('gra.js', "r.L - 2), R = r.R0(e.s, e.th);", "r.L - 2), R = e.R ?? r.R0(e.s, e.th);"),
 ('gra.js', "d = q.ru, R = r.R0(w.s, w.th);", "d = q.ru, R = w.R ?? r.R0(w.s, w.th);"),
 ('gra.js', "g.ru.punkt(q.s, q.th, g.ru.R0(q.s, q.th))", "g.ru.punkt(q.s, q.th, q.R ?? g.ru.R0(q.s, q.th))"),
 # w miejscach do grania nie ma prądu z pustych odcinków (świat ma znak bezPradu)
 ('nauka.js', "S.spokoj > .1 || w < .75 ? 0 : prad(", "S.spokoj > .1 || w < .75 || g.sw.bezPradu ? 0 : prad("),
 # dziennik: nazwa nowego miejsca → kraina
 ('panel/dane.js', "'miedzy-kolonocytami': 'okreznica',", "'miedzy-kolonocytami': 'okreznica', 'naczynie-mleczowe': 'czcze', 'polip-i-uchylek': 'okreznica', 'sploty-odbytu': 'kanal',"),
 # domy kart
 ('narzedzia/n1_domy.py', "'kosmek-wnetrze|kosmek|':{'k-jc-kosmek-naczynia':30,'k-jc-blaszka':83},", "'naczynie-mleczowe|lakteal|':{'k-jc-kosmek-naczynia':64,'k-jc-blaszka':253},\n'polip-i-uchylek|chora|':{'k-d-rak':177,'k-d-uchylki':334},\n'sploty-odbytu|pod-slup|':{'k-d-slupy':117,'k-d-odbytnica':182},"),
 ('narzedzia/n1_domy.py', "'k-d-tasmy':101,'k-d-rak':474.9,'k-d-uchylki':581.5,'k-d-odbytnica':765.2,'k-d-slupy':843}", "'k-d-tasmy':101}"),
]
ok = 0; zle = 0
for f, a, b in Z:
    p = os.path.join(G, f); s = open(p, encoding='utf8').read()
    if b in s: ok += 1; continue
    if s.count(a) != 1: print('RĘCZNIE', f, '(' + str(s.count(a)) + ' trafień):', a[:110]); zle += 1; continue
    open(p, 'w', encoding='utf8').write(s.replace(a, b)); ok += 1
print('wpięte', ok, 'z', len(Z))
# podpisy: nowe struktury i ich miejsca (tresc/podpisy_B6.json → tresc/podpisy.json)
q = json.load(open(G + '/tresc/podpisy_B6.json', encoding='utf8')); p = G + '/tresc/podpisy.json'; tx = open(p, encoding='utf8').read(); d = json.loads(tx); d['st'].update(q['st']); ID = {k: i for i, k in enumerate(d['st'])}
for t in ('m', 'z'):
    for s, L in q[t].items(): d.setdefault(t, {})[s] = [[ID[r[0]]] + r[1:] for r in L]
n = json.dumps(d, ensure_ascii=False)
if json.loads(tx) != d: open(p, 'w', encoding='utf8').write(n); print('podpisy: wstawione', len(q['st']), 'struktur')
else: print('podpisy: już są')
# karta → świecąca struktura
S = { 'k-jc-kosmek-naczynia': ['b6-sciana', 'b6-wlosniczki'], 'k-jc-blaszka': ['b6-miocyty', 'b6-blaszka-mm'], 'k-d-rak': ['b6-polip'], 'k-d-uchylki': ['b6-uchylek', 'b6-kal'], 'k-d-slupy': ['b6-zyly', 'b6-zw-wewn'], 'k-d-odbytnica': ['b6-granica', 'b6-plaski'] }
p = G + '/tresc2/struktury_kart.json'; tx = open(p, encoding='utf8').read(); d = json.loads(tx); z = { **d, **S }
if z != d: open(p, 'w', encoding='utf8').write('{\n' + ',\n'.join(json.dumps(k, ensure_ascii=False) + ': ' + json.dumps(v, ensure_ascii=False) for k, v in z.items()) + '\n}\n'); print('struktury kart: zmienione')
else: print('struktury kart: już są')
sys.exit(1 if zle else 0)
