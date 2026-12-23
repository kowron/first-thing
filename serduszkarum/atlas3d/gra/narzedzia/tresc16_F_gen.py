# -*- coding: utf-8 -*-
"""Buduje gra/tresc/lista16_F.json i karty16_F.json oraz sprawdza pokrycie, limity słów, przepisywanie z książki,
zderzenia id z innymi częściami i zgodność z miejscami trzustki w krainach (gra/swiat).
python3 -I gra/narzedzia/tresc16_F_gen.py"""
import glob
import json
import os
import re

TU = os.path.dirname(os.path.abspath(__file__))
GRA = os.path.dirname(TU)
ksiazka = os.path.join(os.path.dirname(os.path.dirname(GRA)), 'zrodla_dod', 'junqueira.txt')


def wczytaj(nazwa):
    g = {}
    with open(os.path.join(TU, nazwa), encoding='utf-8') as fh:
        exec(compile(fh.read(), nazwa, 'exec'), g)
    return g


F = wczytaj('tresc16_F_fakty.py')['F']
K = wczytaj('tresc16_F_karty.py')['K']

lista = []
for i, (strona, waga, karta, gdzie, fakt, dlaczego) in enumerate(F, 1):
    r = dict(id='J16-F%03d' % i, str=strona, fakt=fakt, waga=waga, karta=karta, gdzie=gdzie)
    if karta is None:
        r['dlaczego'] = dlaczego or ''
    lista.append(r)

bledy = []
ids = [k['id'] for k in K]
if len(ids) != len(set(ids)):
    bledy.append('powtórzone id kart')
obce = set()
# karty innej części, na które wskazują fakty F (wyspy: szkice usunięte, zostały pełne karty z karty16_W.json)
W_INNEJ = {'k-20-wyspy-gdzie', 'k-20-wyspa'}
for p in glob.glob(os.path.join(GRA, 'tresc', 'karty*.json')):
    if os.path.basename(p) == 'karty16_F.json':
        continue
    for k in json.load(open(p, encoding='utf-8')):
        obce.add(k['id'])
for i in ids:
    if i in obce:
        bledy.append('zderzenie id z inną częścią: ' + i)
for r in lista:
    if r['karta'] and r['karta'] not in ids and not (r['karta'] in W_INNEJ and r['karta'] in obce):
        bledy.append('fakt %s -> brak karty %s' % (r['id'], r['karta']))
    if r['karta'] is None and (r['waga'] < 3 or not r['dlaczego']):
        bledy.append('fakt %s bez karty: waga %d' % (r['id'], r['waga']))


def slowa(t):
    return len([w for w in t.split() if re.search(r'\w', w)])


TYPY = {'sciana', 'gruczol', 'warstwa', 'komorka', 'zachylek', 'zwieracz', 'wejscie'}
for k in K:
    if k['miejsce']['typ'] not in TYPY:
        bledy.append('%s: zły typ miejsca %s' % (k['id'], k['miejsce']['typ']))
    n = slowa(k['kr'])
    if n > 35:
        bledy.append('%s kr %d słów' % (k['id'], n))
    if k['zr'] == 'J':
        n = slowa(k['wi'])
        if not 60 <= n <= 180:
            bledy.append('%s wi %d słów' % (k['id'], n))
        if not any(r['karta'] == k['id'] for r in lista):
            bledy.append('%s: karta J bez żadnego faktu z listy' % k['id'])
    for p in k.get('polacz', []):
        if p not in ids and p not in obce:
            bledy.append('%s polacz -> %s brak' % (k['id'], p))

# miejsca trzustki z krain: id i położenie (u albo s) muszą się zgadzać z kartami
PLIKI = ['przewod-trzustkowy.js', 'pecherzyk-trzustkowy.js', 'wyspa.js']
krainy = {}
for p in PLIKI:
    t = open(os.path.join(GRA, 'swiat', p), encoding='utf-8').read()
    stale = {}
    m = re.search(r'export const L1 = (\d+), L2 = (\d+), L3 = (\d+)', t)
    if m:
        stale = dict(L1=int(m.group(1)), L2=int(m.group(2)), L3=int(m.group(3)))
    for m in re.finditer(r"karta: '((?:k-16|k-20|b)-[a-z0-9-]+)', ([us]): ([^,}]+)", t):
        krainy[m.group(1)] = (m.group(2), float(eval(m.group(3), {'__builtins__': {}}, stale)))
BRAK_CELOWO = []
for i, (os_, v) in sorted(krainy.items()):
    if i not in ids:
        if i.startswith('k-20-'):
            BRAK_CELOWO.append(i)
            continue
        bledy.append('miejsce z krain bez karty: ' + i)
        continue
    k = next(x for x in K if x['id'] == i)
    got = k['miejsce'].get(os_)
    if got != v:
        bledy.append('%s: położenie %s=%s, w krainie %s' % (i, os_, got, v))
nowe = sorted(set(ids) - set(krainy))


# przepisywanie: ciągi >= 6 słów wspólne z tekstem stron pdf 366–370
def norm(t):
    t = t.lower().replace('-\n', '')
    return re.findall(r'[a-ząćęłńóśźż0-9]+', t)


strony = open(ksiazka, encoding='utf-8', errors='replace').read().split('\f')[365:370]
ks = norm('\n'.join(strony))
N = 6
grams = {tuple(ks[i:i + N]) for i in range(len(ks) - N + 1)}
kopie = []
teksty = [(k['id'], pole, k.get(pole, '')) for k in K for pole in ('t', 'kr', 'wi', 'swiat', 'klin')]
teksty += [(k['id'], 'tab', ' | '.join(' '.join(w) for w in k.get('tab', []))) for k in K]
teksty += [(r['id'], 'fakt', r['fakt']) for r in lista]
for i_, pole, t in teksty:
    w = norm(t)
    i = 0
    while i <= len(w) - N:
        if tuple(w[i:i + N]) in grams:
            j = i + N
            while j < len(w) and tuple(w[j - N + 1:j + 1]) in grams:
                j += 1
            kopie.append((i_, pole, ' '.join(w[i:j])))
            i = j
        else:
            i += 1

os.makedirs(os.path.join(GRA, 'tresc'), exist_ok=True)
for nazwa, dane in (('lista16_F.json', lista), ('karty16_F.json', K)):
    with open(os.path.join(GRA, 'tresc', nazwa), 'w', encoding='utf-8') as fh:
        json.dump(dane, fh, ensure_ascii=False, indent=1)

n = len(lista)
pokryte = sum(1 for r in lista if r['karta'])
w = {x: (sum(1 for r in lista if r['waga'] == x), sum(1 for r in lista if r['waga'] == x and r['karta'])) for x in (1, 2, 3)}
J_ = [k for k in K if k['zr'] == 'J']
print('fakty %d, przypisane do kart %d (%.1f%%)' % (n, pokryte, 100 * pokryte / n))
print('waga: (wszystkie, z kartą)', w)
print('karty: %d (J %d, B %d)' % (len(K), len(J_), len(K) - len(J_)))
print('karty z polem swiat:', sum('swiat' in k for k in K))
print('nowe id spoza krain (trzeba dodać znaczniki):', nowe)
print('miejsca z krain bez karty (rozdz. 20):', len(BRAK_CELOWO), BRAK_CELOWO)
print('słowa kr max:', max(slowa(k['kr']) for k in K), '| wi (min, śr, max):', min(slowa(k['wi']) for k in J_),
      round(sum(slowa(k['wi']) for k in J_) / len(J_)), max(slowa(k['wi']) for k in J_))
print('BŁĘDY:', len(bledy))
for b in bledy:
    print('  ', b)
print('PODEJRZANE O PRZEPISANIE (>=%d słów; karty i fakty):' % N, len(kopie))
for x in kopie:
    print('  ', x)
