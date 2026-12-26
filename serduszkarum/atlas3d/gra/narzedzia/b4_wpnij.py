#!/usr/bin/env python3
# b4_wpnij.py [katalog gry] – wpina miejsca BUDOWY-4 (pryzmaty-szkliwa, kanalik-zebiny, przelyk-barretta). Każda zmiana: (plik, znak „już wpięte”, stary tekst, nowy tekst). Najpierw sprawdza wszystkie, dopiero potem zapisuje; drugie uruchomienie nic nie robi.
# Potem: trasa_licz2.mjs → n1_domy.py → tematy_licz.mjs --2 → buduj_gre2.mjs. Miejsce można odłączyć: --bez=przelyk-barretta (przecinki)
import sys, os, json, re
A = [a for a in sys.argv[1:] if not a.startswith('--')]; G = A[0] if A else os.path.dirname(os.path.dirname(os.path.abspath(__file__))); BEZ = [x for a in sys.argv if a.startswith('--bez=') for x in a[6:].split(',')]
Z = [
 ('', 'swiat/mikro.js', "from './nowe-4.js'", "import nowe1 from './nowe-1.js';", "import nowe1 from './nowe-1.js'; import nowe4 from './nowe-4.js';"),
 ('', 'swiat/mikro.js', "...nowe4", "...nowe1", "...nowe1, ...nowe4"),
 # wejścia: szkliwo i zębina we wnętrzu zęba (zawiazek stoi na 139), chory przełyk w dolnym przełyku
 ('pryzmaty-szkliwa', 'swiat/wnetrze-zeba.js', "id: 'szkliwo-w'", "przycisk: 'Zobacz ten ząb w zawiązku', zasieg: 3.0, blask: .8 }", "przycisk: 'Zobacz ten ząb w zawiązku', zasieg: 3.0, blask: .8 }, { id: 'szkliwo-w', n: 'szczelina między pryzmatami szkliwa', s: 188, th: -.70, cel: 'pryzmaty-szkliwa', przycisk: 'Wciśnij się między pryzmaty', zasieg: 3.0, blask: .8 }"),
 ('kanalik-zebiny', 'swiat/wnetrze-zeba.js', "id: 'kanalik-w'", "przycisk: 'Zobacz ten ząb w zawiązku', zasieg: 3.0, blask: .8 }", "przycisk: 'Zobacz ten ząb w zawiązku', zasieg: 3.0, blask: .8 }, { id: 'kanalik-w', n: 'wylot kanalika zębinowego', s: 162, th: -.75, cel: 'kanalik-zebiny', przycisk: 'Wejdź do kanalika zębinowego', zasieg: 3.0, blask: .8 }"),
 ('przelyk-barretta', 'swiat/przelyk.js', "id: 'refluks'", "wejscia: [{ id: 'gruczol-przelyku-gora'", "wejscia: [{ id: 'refluks', n: 'przełyk, do którego wraca kwas', u: .905, th: -.45, cel: 'przelyk-barretta', przycisk: 'Zobacz przełyk z refluksem' }, { id: 'gruczol-przelyku-gora'"),
 # przy wchodzeniu i wychodzeniu daleko od początku ściany zęba znikały (rysowany był tylko odcinek przy wejściu); przycisk powrotu dostaje pełną nazwę
 ('', 'swiat/wnetrze-zeba.js', "S.przej.s ?? 3", "const tu = G_.sw.id == MOD.id && !S.przej ? G_.s : 3;", "const tu = G_.sw.id == MOD.id ? G_.s : S.przej && !G_.sw.glowny ? S.przej.s ?? 3 : 3;"),
 ('', 'swiat/wnetrze-zeba.js', "wroc: 'Wróć do wnętrza zęba'", "powrot: 'Wyjdź z zęba',", "powrot: 'Wyjdź z zęba', wroc: 'Wróć do wnętrza zęba',"),
 # skok z mapy do miejsca drugiego stopnia
 ('', 'gra.js', "/^(pryzmaty|kanalik-z)/", "'wnetrze-zeba': 'zawiazek-zeba' }", "'wnetrze-zeba': /^(pryzmaty|kanalik-z)/.test(id) ? id : 'zawiazek-zeba' }"),
 # w miejscach do grania (graj: true) nie działa przyspieszanie na odcinkach bez kuleczek: psułoby skoki
 ('', 'nauka.js', "g.sw.graj", "pus = R || S.przej ||", "pus = R || g.sw.graj || S.przej ||"),
 # dział dziennika i mapy
 ('', 'panel/dane.js', "'pryzmaty-szkliwa': 'usta'", "'zawiazek-zeba': 'usta',", "'zawiazek-zeba': 'usta', 'pryzmaty-szkliwa': 'usta', 'kanalik-zebiny': 'usta', 'przelyk-barretta': 'przelyk',"),
]
D = {'pryzmaty-szkliwa': ('szkliwo-w', {'k-zab-slupki': 0, 'k-zab-szkliwo': 1}), 'kanalik-zebiny': ('kanalik-w', {'k-zab-wypustki': 0, 'k-zab-czucie': 1}), 'przelyk-barretta': ('refluks', {'k-przelyk-refluks': 0})}
T, zle, ile = {}, [], 0
def tekst(f):
    if f not in T: T[f] = open(os.path.join(G, f), encoding='utf8').read()
    return T[f]
for m, f, znak, a, b in Z:
    if m in BEZ: continue
    s = tekst(f)
    if znak in s: ile += 1; continue
    if s.count(a) != 1: zle.append((f, s.count(a), a[:120])); continue
    T[f] = s.replace(a, b); ile += 1
# nowe domy kart: stary wpis karty w n1_domy.py znika, dochodzą wiersze nowych miejsc
P = json.load(open(os.path.join(G, 'tresc/podpisy_b4.json'), encoding='utf8')); f = 'narzedzia/n1_domy.py'; s = tekst(f)
for m, (we, K) in D.items():
    if m in BEZ: continue
    w = f"'{m}|{we}|':{{" + ','.join(f"'{k}':{json.dumps(P['domy'][k])}" for k in K) + '},\n'
    if f"'{m}|{we}|'" in s: s = re.sub(r"'%s'.*\n" % re.escape(f'{m}|{we}|'), lambda _: w, s); continue
    for k in K: 
        s, n = re.subn(r"'%s':(\[[^\]]*\]|[\d.]+),?" % re.escape(k), '', s)
        if n != 1: zle.append((f, n, k))
    s = s.replace(',}', '}')
    if s.count("\n'kubek-smakowy|rowek|'") != 1: zle.append((f, 0, 'kubek-smakowy')); continue
    s = s.replace("\n'kubek-smakowy|rowek|'", '\n' + w + "'kubek-smakowy|rowek|'")
T[f] = s
if zle:
    print('NIC NIE ZAPISANE, nie pasuje:'); [print('  ', z) for z in zle]; sys.exit(1)
for f, s in T.items(): open(os.path.join(G, f), 'w', encoding='utf8').write(s)
# podpisy i świecące struktury
f = os.path.join(G, 'tresc/podpisy.json'); d = json.load(open(f, encoding='utf8')); d['st'].update(P['st']); ix = {k: i for i, k in enumerate(d['st'])}
for t in ('m', 'z'):
    for sw, L in P[t].items(): d[t][sw] = [[ix[r[0]]] + r[1:] for r in L]
J = lambda x: json.dumps(x, ensure_ascii=False, separators=(',', ':')); linie = lambda o: '{\n' + ',\n'.join(J(k) + ': ' + J(v) for k, v in o.items()) + '\n}'
open(f, 'w', encoding='utf8').write('{\n"v": ' + J(d['v']) + ',\n"zr": ' + J(d['zr']) + ',\n"st": ' + linie(d['st']) + ',\n"m": ' + linie(d['m']) + ',\n"z": ' + linie(d['z']) + '\n}\n')
f = os.path.join(G, 'tresc2/struktury_kart.json'); S = json.load(open(f, encoding='utf8')); S.update({k: v for k, v in P['karty'].items() if not any(k in D[m][1] for m in BEZ if m in D)}); open(f, 'w', encoding='utf8').write('{\n' + ',\n'.join(json.dumps(k) + ': ' + json.dumps(v) for k, v in S.items()) + '\n}\n')
print('wpięte', ile, 'z', sum(1 for z in Z if z[0] not in BEZ), '| podpisy:', len(P['st']), '| domy kart:', {k: v for k, v in P['domy'].items()})
