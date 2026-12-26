#!/usr/bin/env python3
# b5_wpnij.py [katalog gry] – wpina miejsca BUDOWY-5 (komorka-glowna-wnetrze, kamienie-zolciowe, zyla-wrotna). Każda zmiana to para „stary tekst → nowy”; gdy starego tekstu nie ma, wypisuje, co wpiąć ręcznie. Drugie uruchomienie niczego nie psuje.
import sys, os, json
G = sys.argv[1] if len(sys.argv) > 1 else os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
Z = [
 # 1. mikroświat komórki głównej
 ('swiat/mikro.js', "import nowe3 from './nowe-3.js';", "import nowe3 from './nowe-3.js'; import nowe5 from './nowe-5.js';"),
 ('swiat/mikro.js', "gruczol, sciana, ", "gruczol, sciana, ...nowe5, "),
 ('swiat/gruczol-zoladkowy.js', "przycisk: 'Wejdź do kanalika komórki okładzinowej', zasieg: 2.6 }", "przycisk: 'Wejdź do kanalika komórki okładzinowej', zasieg: 2.6 }, { id: 'do-glownej', n: 'komórka główna', s: 45.5, th: -1.34, cel: 'komorka-glowna-wnetrze', przycisk: 'Wejdź do komórki głównej', zasieg: 2.6 }"),
 ('panel/dane.js', "'komorka-okladzinowa': 'dno-trzon',", "'komorka-okladzinowa': 'dno-trzon', 'komorka-glowna-wnetrze': 'dno-trzon',"),
 # 2. rozdział 16: dwa duże światy
 ('panel/rozdzial16.js', "'przewod-pecherzykowy', 'nablonek-pecherzyka']", "'przewod-pecherzykowy', 'nablonek-pecherzyka', 'kamienie-zolciowe']"),
 ('panel/rozdzial16.js', "odc: ['zrazik', 'przestrzen-wrotna',", "odc: ['zrazik', 'przestrzen-wrotna', 'zyla-wrotna',"),
 ('swiat/watroba.js', "import { zeSzczelina } from './szczelina.js';", "import { zeSzczelina } from './szczelina.js'; import { kamienieSwiat, wrotnaSwiat } from './nowe-5.js';"),
 ('swiat/watroba.js', "  // przy przejściu przez błonę świat docelowy pojawia się dopiero, gdy maskotka jest już w ścianie", """  { // BUDOWA-5: pęcherzyk chory, z kamieniami. Osobne miejsce za fałdem zdrowego pęcherzyka; oba końce wracają tam, skąd się weszło
    const kz = dod(kamienieSwiat({ jakosc, telefon })), wK = { s: 24, th: -.98 }, ust5 = kon => { const a = naSc(pech, wK.s, wK.th), r5 = kz.ru; zestaw(kz, r5.v3(r5.C, kon ? r5.L - .6 : .6), kon ? kierA(kz, r5.L - .6).negate() : kierA(kz, .6), a.p, a.n); return a };
    pech.wejscia.push({ id: 'do-kamieni', n: 'pęcherzyk z kamieniami', s: wK.s, th: wK.th, kr: 0, rura: 'kamienie', przycisk: 'Zobacz pęcherzyk chory: z kamieniami', zasieg: 3.4, blask: .9 });
    kz.wejscia.push({ id: 'kz-powrot', n: 'zdrowy pęcherzyk', s: 4.6, th: 0, kr: 0, rura: 'pecherzyk5', przycisk: 'Wróć do zdrowego pęcherzyka', zasieg: 3.4, blask: .8 }, { id: 'kz-koniec', n: 'zdrowy pęcherzyk', s: kz.ru.L - 7.5, th: 0, kr: 0, rura: 'pecherzyk6', przycisk: 'Wróć do zdrowego pęcherzyka', zasieg: 4.2, blask: .8 });
    przejscia.kamienie = () => { const a = ust5(0), k = pr.skala(wK.s); return { z: 'pecherzyk', do: 'kamienie-zolciowe', brama: 'blona', T: 3.0, przez: [a.p.clone().addScaledVector(a.n, -.9 * k), a.p.clone().addScaledVector(a.n, .2), mm(kz, 3)], s: 8.5, x: 0, yB: 0, zGory: .3, ciasno: 1, dip: .1 } };
    for (const [id, kon] of [['pecherzyk5', 0], ['pecherzyk6', 1]]) przejscia[id] = () => { const a = ust5(kon), k = pr.skala(wK.s); return { z: 'kamienie-zolciowe', do: 'pecherzyk', brama: 'blona', T: 2.8, przez: [mm(kz, kon ? kz.ru.L - 2 : 2), a.p.clone().addScaledVector(a.n, -.05), a.p.clone().addScaledVector(a.n, -1.1 * k)], s: wK.s + 1.5 * k, x: -pr.promien(wK.s) * .5, yB: 0, zGory: .3, ciasno: 1, dip: .1 } };
    zeSzczelina(kz, [.86, .42, .30]);
    // żyła wrotna: wejście z przewodu wątrobowego we wrotach wątroby (obok niego biegnie żyła wrotna), koniec w zatokach płacika
    const zw = dod(wrotnaSwiat({ jakosc, telefon })), kW = zolc.K[1], wW = { s: lerp(kW.s0, kW.s1, .5), th: -1.0 }, ustW = () => { const a = naSc(zolc, wW.s, wW.th); zestaw(zw, zw.ru.v3(zw.ru.C, .6), kierA(zw, .6), a.p, a.n); return a }, kZ = () => zr.skala(wW.s);
    zolc.wejscia.push({ id: 'do-zyly-wrotnej', n: 'żyła wrotna', s: wW.s, th: wW.th, kr: 1, rura: 'zyla-wrotna', przycisk: 'Przejdź do żyły wrotnej', zasieg: 3.0, blask: .8 });
    zw.wejscia.push({ id: 'zw-powrot', n: 'przewód wątrobowy wspólny', s: 4.6, th: 0, kr: 0, rura: 'zolc5', przycisk: 'Wróć do przewodu wątrobowego', zasieg: 3.4, blask: .7 }, { id: 'zw-koniec', n: 'zatoki płacika', s: zw.ru.L - 4.6, th: 0, kr: 0, rura: 'zrazik5', przycisk: 'Wpłyń do zatok płacika', zasieg: 3.6, blask: 1 });
    przejscia['zyla-wrotna'] = () => { const a = ustW(); return { z: 'zolc', do: 'zyla-wrotna', brama: 'blona', T: 3.0, przez: [a.p.clone().addScaledVector(a.n, -.9 * kZ()), a.p.clone().addScaledVector(a.n, .005), mm(zw, 3)], s: 8.5, x: 0, yB: 0, zGory: .3, ciasno: 1, dip: .1 } };
    przejscia.zolc5 = () => { const a = ustW(); return { z: 'zyla-wrotna', do: 'zolc', brama: 'blona', T: 2.8, przez: [mm(zw, 2), a.p.clone().addScaledVector(a.n, -.004), a.p.clone().addScaledVector(a.n, -1.0 * kZ())], s: wW.s + 3 * kZ(), x: 0, yB: 0, zGory: .3, ciasno: 1, dip: .1 } };
    przejscia.zrazik5 = () => { const p5 = mm(zw, zw.ru.L - .6), d5 = kierA(zw, zw.ru.L - .6).applyQuaternion(zw.korzen.q); zestaw(zra, wejZ.w ? V(wejZ.w.x, wejZ.w.y, -wejZ.w.s) : V(), null, p5.clone().addScaledVector(d5, .008), null, 1); return { z: 'zyla-wrotna', do: 'zrazik', brama: 'blona', T: 2.8, przez: [mm(zw, zw.ru.L - 2), p5.clone().addScaledVector(d5, .004), mm(zra, wejZ.w.s + 3, 0, zra.ru.y(wejZ.w.s + 3, 0) + 1.5)], s: 14.5, x: 0, yB: 0, zGory: .4, ciasno: .8, dip: .2 } };
    zeSzczelina(zw, [.62, .30, .72]); zeSzczelina(zolc, [.95, .62, .44]) }
  // przy przejściu przez błonę świat docelowy pojawia się dopiero, gdy maskotka jest już w ścianie"""),
 # bez prądu „na pustych odcinkach”: w tych miejscach się gra, a przyspieszenie psułoby skoki
 ('nauka.js', "|| sw.ru.trzymaj) return 0;", "|| sw.ru.trzymaj || sw.ru.bezPradu) return 0;"),
 ('narzedzia/trasa_licz2.mjs', "const SK = { 'pecherzyk-surowiczy': 9,", "const SK = { 'kamienie-zolciowe': 9, 'zyla-wrotna': 9, 'pecherzyk-surowiczy': 9,"),
 # 3. nowe domy kart (potem: python3 narzedzia/n1_domy.py)
 ('narzedzia/n1_domy.py', "'gruczol|dolek|':{'k-gruczoly-dna':22,'k-glowna':48},\n", "'komorka-glowna-wnetrze|do-glownej|':{'k-gruczoly-dna':105,'k-glowna':246},\n'kamienie-zolciowe':{'k-16-pecherzyk-sciana':[219,0],'k-16-zageszczanie':[345,0]},\n'zyla-wrotna':{'k-16-triada':[272,0],'k-16-krew-watroby':[367,0]},\n"),
 ('narzedzia/n1_domy.py', "'zrazik':{'k-16-krew-watroby':[20,3],'k-16-zatoki'", "'zrazik':{'k-16-zatoki'"),
]
# znak rozpoznawczy zmiany już wprowadzonej (gdy ktoś inny dopisał coś obok i cały nowy tekst nie pasuje co do litery)
ZN = {k[:60]: v for k, v in {
 "import nowe3 from './nowe-3.js';": ["from './nowe-5.js'"], "gruczol, sciana, ": ['...nowe5'], "przycisk: 'Wejdź do kanalika komórki okładzinowej', zasieg: 2.6 }": ["id: 'do-glownej'"], "'komorka-okladzinowa': 'dno-trzon',": ['komorka-glowna-wnetrze'],
 "'przewod-pecherzykowy', 'nablonek-pecherzyka']": ['kamienie-zolciowe'], "odc: ['zrazik', 'przestrzen-wrotna',": ["'zyla-wrotna'"], "import { zeSzczelina } from './szczelina.js';": ["from './nowe-5.js'"], "  // przy przejściu przez błonę świat docelowy pojawia się dopiero, gdy maskotka jest już w ścianie": ['// BUDOWA-5:'],
 "|| sw.ru.trzymaj) return 0;": ['bezPradu'], "const SK = { 'pecherzyk-surowiczy': 9,": ['kamienie-zolciowe'], "'gruczol|dolek|':{'k-gruczoly-dna':22,'k-glowna':48},\n": ['komorka-glowna-wnetrze|'], "'zrazik':{'k-16-krew-watroby':[20,3],'k-16-zatoki'": ["'zrazik':{'k-16-zatoki'"] }.items()}
ok = 0
for f, a, b in Z:
    p = os.path.join(G, f); s = open(p, encoding='utf8').read()
    if b in s or any(z in s for z in ZN.get(a[:60], [])): ok += 1; continue
    if s.count(a) != 1: print('RĘCZNIE', f, '(' + str(s.count(a)) + ' trafień):', a[:110]); continue
    open(p, 'w', encoding='utf8').write(s.replace(a, b)); ok += 1
# usunięcie wpisu ze starego domu poznaje się po braku starego tekstu
print('wpięte', ok, 'z', len(Z))
