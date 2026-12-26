# KARTY3-GH: składa gra/tresc2/{karty_G,karty_H,fakty_GH,pominiete_GH,usuniete_GH,pytania_GH}.json i sprawdza. Uruchom: python3 -I buduj.py
import json, os, re, sys, collections
H = os.path.dirname(os.path.abspath(__file__)); T = os.path.join(H, '..', '..', 'tresc2')
def czytaj(p): return json.load(open(p, encoding='utf-8'))
def pisz(n, o):
    with open(os.path.join(T, n), 'w', encoding='utf-8') as f: json.dump(o, f, ensure_ascii=False, indent=1)
ns = {}; exec(open(os.path.join(H, 'fakty.py'), encoding='utf-8').read(), ns)
exec(open(os.path.join(H, 'cards.py'), encoding='utf-8').read(), ns)
C, TEMATY = ns['C'], ns['TEMATY']
stare = {g: czytaj(os.path.join(H, f'karty_{g}.przed.json')) for g in 'GH'}
st = {c['id']: c for g in 'GH' for c in stare[g]}

NOWE_MIEJSCA = {
 'zyla-sr': ('zyly-watrobowe', 'zatoczka między dwoma ujściami zatok'),
 'strefa3': ('zyly-watrobowe', 'zatoczka między dwoma ujściami zatok'),
 'placik': ('zyly-watrobowe', 'ostroga rozwidlenia dwóch żył'),
 'wrotny': ('zyly-watrobowe', 'ostroga rozwidlenia dwóch żył'),
 'gronko': ('zyly-watrobowe', 'ostroga rozwidlenia dwóch żył'),
 'regeneracja': ('zyly-watrobowe', 'kopuła na końcu żyły wątrobowej'),
 'ser': ('siateczka-gladka', 'rozdroże trzech rurek przed komorą odtruwania'),
 'bilirubina': ('siateczka-gladka', 'komora sprzęgania, przy ścianie'),
 'noworodek': ('siateczka-gladka', 'komora sprzęgania, przy ścianie'),
 'zoltaczka': ('siateczka-gladka', 'komora sprzęgania, przy ścianie'),
 'bili-droga': ('siateczka-gladka', 'wylot, z widokiem na kanalik'),
 'zolc-ser': ('siateczka-gladka', 'wylot, z widokiem na kanalik'),
}
OPISY = {'peroks': 'Wśród mitochondriów i ciemnych peroksysomów', 'tluszcz': 'Duże krople tłuszczu w cytoplazmie', 'zagesz': 'Kamyki na dnie, obok jeziora żółci', 'sklad': 'Strumień żółci płynący pod prąd krwi'}
# dawne id przechodzące do nowych kart (żeby odwołania z modułów światów trafiały we właściwą kartę)
ZAST_NOWE = {'wrotny': ['k-16-placik-czynnosciowy'], 'strefa3': ['k-16-strefa-3'], 'noworodek': ['k-16-zoltaczka'], 'zolc-ser': []}
USUNIETE = [
 {'id': 'k-16-watroba-funkcje', 'zast': ['k-16-watroba-funkcje'], 'powod': 'temat z poziomu szkoły (lista zadań wątroby: białka osocza, glukoneogeneza, mocznik, odtruwanie, zapasy); trudniejsze fakty przeniesione do sąsiednich kart', 'temat_zyje_w': 'k-16-rer'},
 {'id': 'k-16-zyla-miedzyplacikowa', 'zast': ['k-16-zyla-miedzyplacikowa', 'k-16-tetnica-miedzyplacikowa'], 'powod': 'temat „jak odróżnić żyłkę od tętniczki po budowie” nie pada w rozdz. 16; to, co rozdział mówi o ich krwi, jest w karcie o triadzie', 'temat_zyje_w': 'k-16-triada'},
]
usun = {u['id'] for u in USUNIETE}
POLA = ['id', 'zr', 'kraina', 'miejsce', 't', 'la', 'en', 'kr', 'wi', 'punkty', 'tab', 'str', 'polacz', 'swiat', 'zast', 'kraina_stara']
po_id = {v['id']: k for k, v in C.items()}
def zbuduj(key):
    n = C[key]; o = dict(st.get(n['id'], {'id': n['id'], 'zr': 'J'}))
    nowa = n['id'] not in st
    for k in ('t', 'la', 'en', 'kr', 'wi', 'punkty', 'str', 'polacz'):
        if k in n: o[k] = n[k]
    o.pop('klin', None)
    if 'tab' in n: o['tab'] = n['tab']
    else: o.pop('tab', None)
    if nowa: o['zast'] = ZAST_NOWE.get(key, [])
    else:
        odd = {z for k, v in ZAST_NOWE.items() for z in v}
        o['zast'] = [z for z in o.get('zast', []) if z not in odd]
    if key in NOWE_MIEJSCA:
        kr, opis = NOWE_MIEJSCA[key]
        if not nowa and o.get('kraina') != kr: o['kraina_stara'] = o['kraina']
        o['kraina'] = kr; o['miejsce'] = {'typ': 'spokojne', 'opis': opis}
    if key in OPISY: o['miejsce'] = dict(o['miejsce'], opis=OPISY[key])
    return {k: o[k] for k in POLA if k in o} | {k: v for k, v in o.items() if k not in POLA}
# kolejność: dawna, nowe karty po pokrewnych
PO = {'wrotny': 'placik', 'strefa3': 'strefa1', 'zolc-ser': 'sklad', 'noworodek': 'bilirubina'}
G_keys = [po_id[c['id']] for c in stare['G'] if c['zr'] == 'J' and c['id'] not in usun]
for nk, po in PO.items(): G_keys.insert(G_keys.index(po) + 1, nk)
G = [c for c in stare['G'] if c['zr'] != 'J'] + [zbuduj(k) for k in G_keys]
Hh = [zbuduj(po_id[c['id']]) if c['zr'] == 'J' else c for c in stare['H']]
assert set(G_keys) | {po_id[c['id']] for c in stare['H'] if c['zr'] == 'J'} == set(C), 'karty bez miejsca w plikach'
pisz('karty_G.json', G); pisz('karty_H.json', Hh); pisz('usuniete_GH.json', USUNIETE)

# fakty
fakty = []; kod = {}; n = 0
for narzad, L in (('wątroba', ns['W']), ('drogi żółciowe i pęcherzyk', ns['B']), ('inny narząd', ns['I'])):
    for f in L:
        s, waga, poziom, karta, gdzie, tekst = f[:6]; temat = f[6] if len(f) > 6 else None
        n += 1
        k = 'pominięte' if karta == 'x' else 'inna część' if karta == 'i' else C[karta]['id']
        e = {'id': f'GH-{n:03d}', 'str': s, 'fakt': tekst, 'gdzie': gdzie, 'waga': waga, 'poziom': poziom, 'karta': k, 'narzad': narzad}
        fakty.append(e); kod[tekst] = e['id']
        if karta == 'x': e['temat'] = temat
pisz('fakty_GH.json', fakty)
pom = []
for key, (narzad, temat, powod) in TEMATY.items():
    ids = [e['id'] for e in fakty if e.get('temat') == key]
    if ids: pom.append({'narzad': narzad, 'temat': temat, 'powod': powod, 'fakty': ids})
pisz('pominiete_GH.json', pom)

# ---- sprawdziany kart ----
bl = []
J = [c for c in G + Hh if c['zr'] == 'J']
slowa = lambda s: len(re.findall(r'\S+', s))
for c in J:
    kr, wi = slowa(c['kr']), slowa(re.sub(r'^## .*$', '', c['wi'], flags=re.M))
    ak = c['wi'].split('\n\n')
    if not 25 <= kr <= 45: bl.append((c['id'], 'kr', kr))
    if not 160 <= wi <= 380: bl.append((c['id'], 'wi', wi))
    if not 2 <= len(ak) <= 5 or not all(a.startswith('## ') and '\n' in a for a in ak): bl.append((c['id'], 'akapity', len(ak)))
    if 'Szczegóły na kolokwium' not in ak[-1]: bl.append((c['id'], 'ostatni akapit'))
    if not 3 <= len(c['punkty']) <= 6: bl.append((c['id'], 'punkty', len(c['punkty'])))
    for num in re.findall(r'\d+', c['str']):
        if not 314 <= int(num) <= 372: bl.append((c['id'], 'str', c['str']))
    if re.search(r'(?i)\bspoza\b', json.dumps(c, ensure_ascii=False)): bl.append((c['id'], 'słowo spoza'))
# komplet zast
stare_id = {x for g in 'GH' for c in stare[g] if c['zr'] == 'J' for x in [c['id']] + c.get('zast', [])}
nowe_id = [x for c in J for x in set([c['id']] + c.get('zast', []))] + [x for u in USUNIETE for x in set([u['id']] + u['zast'])]
brak = stare_id - set(nowe_id); dubel = [k for k, v in collections.Counter(nowe_id).items() if v > 1]
if brak: bl.append(('brak w zast/usunięte', sorted(brak)))
if dubel: bl.append(('zdublowane id', dubel))
# polacz
wszystkie = set()
for x in 'ABCDEFGH':
    p = os.path.join(T, f'karty_{x}.json')
    for c in czytaj(p): wszystkie |= {c['id'], *c.get('zast', [])}
for c in J:
    for z in c.get('polacz', []):
        if z not in wszystkie: bl.append((c['id'], 'polacz do nieznanej', z))
# fakty P3-P4 bez karty w tematach, które zostają; każda karta ma fakty
for e in fakty:
    if e['poziom'] in ('P3', 'P4') and e['karta'] == 'pominięte' and not e.get('temat'): bl.append((e['id'], 'P3/P4 bez karty'))
for c in J:
    moje = [e for e in fakty if e['karta'] == c['id']]
    if not any(e['poziom'] in ('P3', 'P4') for e in moje): bl.append((c['id'], 'brak faktów P3/P4'))
for nar in ('wątroba', 'drogi żółciowe i pęcherzyk'):
    L = [e for e in fakty if e['narzad'] == nar]; x = [e for e in L if e['karta'] == 'pominięte']
    pc = 100 * len(x) / len(L); p02 = sum(e['poziom'] in ('P0', 'P1', 'P2') for e in x)
    print(f'{nar}: faktów {len(L)}, wyrzucone {len(x)} ({pc:.1f}%), w tym P0-P2 {p02}, tematy {len(x) - p02}')
    if not 20 <= pc <= 30: bl.append((nar, 'udział wyrzuconych', pc))
print('kart J: G', sum(c['zr'] == 'J' for c in G), 'H', sum(c['zr'] == 'J' for c in Hh), '| tabliczki', sum(c['zr'] != 'J' for c in G + Hh))
print('słów w wi: min', min(slowa(c['wi']) for c in J), 'śr', round(sum(slowa(c['wi']) for c in J) / len(J)), 'max', max(slowa(c['wi']) for c in J))
print('nowe karty:', collections.Counter(c['kraina'] for c in J if c['id'] not in st), '| przeniesione:', sum('kraina_stara' in c for c in J))
print('BŁĘDY KART:', len(bl)); [print('  ', b) for b in bl]
if os.path.exists(os.path.join(H, 'pyt.py')):
    exec(open(os.path.join(H, 'pytania_spr.py'), encoding='utf-8').read())
