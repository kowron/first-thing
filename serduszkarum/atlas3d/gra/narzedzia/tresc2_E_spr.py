# -*- coding: utf-8 -*-
"""Sprawdzian KARTY2-E. Uruchom: python3 tresc2_E_spr.py"""
import itertools
import json
import os
import re

GRA = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
KSIAZKA = os.path.join(GRA, '..', '..', 'zrodla_dod', 'junqueira.txt')


def wczytaj(*p):
    return json.load(open(os.path.join(GRA, *p), encoding='utf-8'))


stare = wczytaj('tresc', 'karty16_E.json')
nowe = wczytaj('tresc2', 'karty_E.json')
lista = wczytaj('tresc2', 'lista_E.json')
lista0 = wczytaj('tresc', 'lista16_E.json')
sJ = [c for c in stare if c['zr'] == 'J']
nJ = [c for c in nowe if c['zr'] == 'J']
bledy = []

# 1. kazda stara karta J w dokladnie jednym zast; B bez zmian
licz = {c['id']: 0 for c in sJ}
for c in nJ:
    for z in c['zast']:
        licz[z] = licz.get(z, 0) + 1
    if c['id'] not in c['zast']:
        bledy.append('id spoza zast: ' + c['id'])
bledy += ['zast %s x%d' % (k, v) for k, v in licz.items() if v != 1]
if [c for c in stare if c['zr'] == 'B'] != [c for c in nowe if c['zr'] == 'B']:
    bledy.append('karty B zmienione')

# 2. fakty
idn = {c['id'] for c in nJ}
w12 = [f for f in lista if f['waga'] in (1, 2)]
ok12 = [f for f in w12 if f.get('karta') in idn]
bledy += ['fakt bez karty ' + f['id'] for f in w12 if f.get('karta') not in idn]
bledy += ['fakt zgubiony ' + f['id'] for f in lista0 if f['id'] not in {x['id'] for x in lista}]


# 3. dlugosci
def slowa(s):
    return [w for w in s.split() if re.search(r'\w', w)]


kr_l, wi_l = [], []
for c in nJ:
    a, b = len(slowa(c['kr'])), len(slowa(c['wi']))
    ak = len(c['wi'].split('\n\n'))
    kr_l.append(a)
    wi_l.append(b)
    if not 25 <= a <= 45:
        bledy.append('kr %s: %d' % (c['id'], a))
    if not 130 <= b <= 260:
        bledy.append('wi %s: %d' % (c['id'], b))
    if not 2 <= ak <= 4:
        bledy.append('akapity %s: %d' % (c['id'], ak))
    if not 3 <= len(c['punkty']) <= 6:
        bledy.append('punkty %s: %d' % (c['id'], len(c['punkty'])))


# 4. ciagi 6 slow wspolne z ksiazka
def tokeny(s):
    return re.findall(r'[^\W_]+', s.lower())


surowy = open(KSIAZKA, encoding='utf-8', errors='replace').read()
wersje = [surowy, re.sub(r'(\w)[-­]\s*\n\s*', r'\1', surowy)]
szostki = set()
for w in wersje:
    t = tokeny(w)
    szostki.update(tuple(t[i:i + 6]) for i in range(len(t) - 5))


def teksty(c):
    for k in ('t', 'kr', 'wi', 'klin', 'swiat'):
        if c.get(k):
            yield k, c[k]
    for p in c.get('punkty') or []:
        yield 'punkty', p
    for r in c.get('tab') or []:
        yield 'tab', ' '.join(r)


wspolne = []
for c in nJ:
    for k, s in teksty(c):
        t = tokeny(s)
        for i in range(len(t) - 5):
            g = tuple(t[i:i + 6])
            if g in szostki:
                wspolne.append((c['id'], k, ' '.join(g)))
bledy += ['6 slow %s [%s]: %s' % w for w in wspolne]

# 5. podobienstwo par (Jaccard na rdzeniach: pierwsze 5 liter, bez slow krotszych niz 4)
STOP = set('jest oraz który która które tego tych jako przez przy więc czyli także albo tylko niej nich jego jeszcze'.split())


def rdzenie(c):
    s = ' '.join([c['t'], c['kr'], c['wi']] + c['punkty'])
    return {w[:5] for w in tokeny(s) if len(w) >= 4 and w not in STOP}


pary = []
for a, b in itertools.combinations(nJ, 2):
    x, y = rdzenie(a), rdzenie(b)
    pary.append((len(x & y) / len(x | y), a['id'], b['id']))
pary.sort(reverse=True)
bledy += ['podobne %.0f%% %s %s' % (100 * p, a, b) for p, a, b in pary if p > 0.40]
tyt = [c['t'] for c in nJ]
if len(set(tyt)) != len(tyt):
    bledy.append('powtorzone tytuly')

# 6. polacz
idw = {c['id'] for c in nowe}
obce = sorted({p for c in nJ for p in c['polacz'] or [] if p not in idw})
stare_id = {c['id'] for c in stare}
bledy += ['polacz na usunieta karte ' + p for p in obce if p in stare_id]

slow0 = sum(len(slowa(c['wi'])) + len(slowa(c['kr'])) for c in sJ)
slow1 = sum(kr_l) + sum(wi_l)
print('karty J: %d -> %d (-%.0f%%), B: %d' % (len(sJ), len(nJ), 100 * (1 - len(nJ) / len(sJ)), len(nowe) - len(nJ)))
print('fakty: %d (bylo %d); waga1+2 przypisane %d/%d' % (len(lista), len(lista0), len(ok12), len(w12)))
print('kr: %d-%d slow; wi: %d-%d slow; kr+wi razem %d -> %d (+%.0f%%)' % (
    min(kr_l), max(kr_l), min(wi_l), max(wi_l), slow0, slow1, 100 * (slow1 / slow0 - 1)))
print('wspolne ciagi 6 slow: %d; maks. podobienstwo pary: %.0f%% (%s / %s)' % (
    len(wspolne), 100 * pary[0][0], pary[0][1], pary[0][2]))
print('polacz poza czescia E:', obce)
print('BLEDY:', len(bledy))
for b in bledy:
    print(' ', b)
