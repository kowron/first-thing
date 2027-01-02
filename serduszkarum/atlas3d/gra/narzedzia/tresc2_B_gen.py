# -*- coding: utf-8 -*-
"""KARTY2-B: buduje gra/tresc2/karty_B.json i lista_B.json oraz robi sprawdzian.
Uruchomienie: python3 -B tresc2_B_gen.py   (z dowolnego katalogu)"""
import json, re, sys, itertools, collections, pathlib

TU = pathlib.Path(__file__).resolve().parent
GRA = TU.parent
S = GRA.parent.parent                                   # scratchpad
sys.path.insert(0, str(TU))
from tresc2_B_karty import KARTY                        # noqa: E402

stare = json.load(open(GRA / 'tresc/karty15_B.json', encoding='utf-8'))
lista = json.load(open(GRA / 'tresc/lista15_B.json', encoding='utf-8'))
po_id = {c['id']: c for c in stare}
kolej = {c['id']: i for i, c in enumerate(stare)}
stare_J = [c['id'] for c in stare if c['zr'] == 'J']
mapa = {}                                               # stare id -> nowe id
licznik = collections.Counter()
for n in KARTY:
    for s in n['zast']:
        mapa[s] = n['id']
        licznik[s] += 1

bledy = []


def blad(t):
    bledy.append(t)


for s in stare_J:
    if licznik[s] != 1:
        blad(f'{s}: w zast {licznik[s]} razy')
for s in licznik:
    if s not in stare_J:
        blad(f'{s}: w zast, a nie jest starą kartą J')

nowe_J = []
for n in KARTY:
    w = po_id[n['id']]
    if n['id'] not in n['zast']:
        blad(f"{n['id']}: id spoza własnego zast")
    if len({po_id[s]['kraina'] for s in n['zast']}) != 1:
        blad(f"{n['id']}: łączy różne krainy")
    pol = []
    for s in n['zast']:
        for p in po_id[s].get('polacz', []):
            q = mapa.get(p, p)
            if q != n['id'] and q not in pol:
                pol.append(q)
    c = dict(id=n['id'], zr='J', kraina=w['kraina'], miejsce=w['miejsce'], t=n['t'], la=n['la'], en=n['en'],
             kr=n['kr'], wi=n['wi'], punkty=n['punkty'])
    if n['tab']:
        c['tab'] = n['tab']
    if n['klin']:
        c['klin'] = n['klin']
    c['str'] = n['str']
    if w.get('preparat'):
        c['preparat'] = w['preparat']
    if pol:
        c['polacz'] = pol
    c['swiat'] = n['swiat']
    c['zast'] = n['zast']
    nowe_J.append(c)

# kolejność: jak w starym pliku (według pozycji karty głównej), karty Bochenka bez zmian
wynik = sorted([c for c in stare if c['zr'] == 'B'] + nowe_J, key=lambda c: kolej[c['id']])

nowa_lista = []
for f in lista:
    g = dict(f)
    if g.get('karta'):
        g['karta'] = mapa[g['karta']]
    nowa_lista.append(g)

cel = GRA / 'tresc2'
cel.mkdir(exist_ok=True)
json.dump(wynik, open(cel / 'karty_B.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
json.dump(nowa_lista, open(cel / 'lista_B.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)

# ── sprawdzian ──────────────────────────────────────────────
wynik = json.load(open(cel / 'karty_B.json', encoding='utf-8'))
J = [c for c in wynik if c['zr'] == 'J']
B = [c for c in wynik if c['zr'] == 'B']
if B != [c for c in stare if c['zr'] == 'B']:
    blad('karty Bochenka zmienione')
ids = {c['id'] for c in wynik}
if len(ids) != len(wynik):
    blad('powtórzone id')
for c in wynik:
    for p in c.get('polacz', []):
        if p not in ids:
            blad(f"{c['id']}: polacz do nieistniejącej {p}")

# fakty
for waga in (1, 2, 3):
    F = [f for f in nowa_lista if f['waga'] == waga]
    P = [f for f in F if f.get('karta') in ids]
    print(f'fakty waga {waga}: {len(P)}/{len(F)} przypisanych')
    if waga < 3 and len(P) != len(F):
        blad(f'nieprzypisane fakty wagi {waga}')


def slowa(t):
    return [x for x in t.split() if re.search(r'\w', x)]


def tekst(c):
    cz = [c['t'], c['kr'], c['wi'], ' . '.join(c['punkty']), c.get('klin', ''), c['swiat']]
    cz += [' . '.join(r) for r in c.get('tab', [])]
    return cz


dl_kr, dl_wi, dl_ak = [], [], []
for c in J:
    a, b = len(slowa(c['kr'])), len(slowa(c['wi']))
    ak = c['wi'].split('\n\n')
    dl_kr.append(a)
    dl_wi.append(b)
    dl_ak += [len(x) for x in ak]
    if not 25 <= a <= 45:
        blad(f"{c['id']}: kr {a} słów")
    if not 130 <= b <= 260:
        blad(f"{c['id']}: wi {b} słów")
    if not 2 <= len(ak) <= 4:
        blad(f"{c['id']}: {len(ak)} akapitów")
    if max(map(len, ak)) >= 420:
        blad(f"{c['id']}: akapit {max(map(len, ak))} znaków (gra go podzieli)")
    if not 3 <= len(c['punkty']) <= 6:
        blad(f"{c['id']}: {len(c['punkty'])} punktów")
    if 'tab' in c and len({len(r) for r in c['tab']}) != 1:
        blad(f"{c['id']}: nierówne wiersze tabeli")
tyt = [c['t'] for c in wynik]
if len(set(tyt)) != len(tyt):
    blad('powtórzone tytuły')


# 6 słów z książki (cały Junqueira)
def norm(t):
    t = re.sub(r'(\w)[-­]\s*\n\s*(\w)', r'\1\2', t)
    return re.findall(r'[^\W_]+', t.lower())


ks = norm((S / 'zrodla_dod/junqueira.txt').read_text(encoding='utf-8', errors='replace'))
six = {tuple(ks[i:i + 6]) for i in range(len(ks) - 5)}
wsp = []
for c in J:
    for cz in tekst(c):
        w = norm(cz)
        for i in range(len(w) - 5):
            if tuple(w[i:i + 6]) in six:
                wsp.append((c['id'], ' '.join(w[i:i + 6])))
print('ciągi 6 słów wspólne z książką:', len(wsp))
for x in wsp[:80]:
    print('   ', x)
if wsp:
    blad(f'{len(wsp)} ciągów z książki')

# podobieństwo par
STOP = set('''albo ani bez będzie bo być czy czyli dla do gdy gdzie go ich im jak jako jej jego jest już każdy która które który których
lub ma mają mi może mu na nad nie nich niż o od oraz pod po przez przy się są ta tak także tam te tego tej ten to tu tych tym
w we więc wraz z za ze że oba obie jeden jedna jedno nawet tylko też nim nią'''.split())


def worki(c):
    w = norm(' '.join([c['t'], c['kr'], c['wi'], ' '.join(c['punkty'])] + [' '.join(r) for r in c.get('tab', [])]))
    return {x[:5] for x in w if len(x) > 2 and x not in STOP}


W = {c['id']: worki(c) for c in J}
pary = []
for a, b in itertools.combinations(W, 2):
    i = len(W[a] & W[b])
    pary.append((i / len(W[a] | W[b]), i / min(len(W[a]), len(W[b])), a, b))
pary.sort(reverse=True)
print('największe podobieństwo par (Jaccard, udział w mniejszej):')
for p in pary[:5]:
    print(f'    {p[0]:.2f}  {p[1]:.2f}  {p[2]} / {p[3]}')
naj_udz = max(pary, key=lambda p: p[1])
print(f'    najwyższy udział w mniejszej: {naj_udz[1]:.2f} {naj_udz[2]} / {naj_udz[3]}')
if pary[0][0] > 0.40:
    blad('para o podobieństwie ponad 40%')


def sl(c):
    return len(slowa(c['kr'])) + len(slowa(c.get('wi', ''))) + len(slowa(' '.join(c.get('punkty', [])))) + \
        sum(len(slowa(' '.join(r))) for r in c.get('tab', []))


stare_sl = sum(sl(c) for c in stare if c['zr'] == 'J')
nowe_sl = sum(sl(c) for c in J)
print(f'karty J: {len(stare_J)} -> {len(J)} (-{100 * (1 - len(J) / len(stare_J)):.0f}%), karty B bez zmian: {len(B)}')
print('krainy J:', dict(collections.Counter(c['kraina'] for c in J)))
print(f'kr: {min(dl_kr)}-{max(dl_kr)} słów; wi: {min(dl_wi)}-{max(dl_wi)} (średnio {sum(dl_wi) / len(dl_wi):.0f}); '
      f'akapit maks. {max(dl_ak)} znaków')
print(f'słów w kartach J (kr+wi+punkty+tab): {stare_sl} -> {nowe_sl}; na kartę {stare_sl / len(stare_J):.0f} -> {nowe_sl / len(J):.0f}')
print(f'tabele: {sum("tab" in c for c in J)}, klin: {sum("klin" in c for c in J)}')
print('BŁĘDY:', len(bledy))
for b in bledy:
    print('   ', b)
sys.exit(1 if bledy else 0)
