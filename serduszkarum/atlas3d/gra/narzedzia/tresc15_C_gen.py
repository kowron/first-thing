# -*- coding: utf-8 -*-
"""Buduje gra/tresc/lista15_C.json i karty15_C.json oraz sprawdza pokrycie, limity słów, powiązania i przepisywanie z książki.
python3 -I gra/narzedzia/tresc15_C_gen.py"""
import json
import os
import re

TU = os.path.dirname(os.path.abspath(__file__))
GRA = os.path.dirname(TU)
T3 = os.path.dirname(GRA)
ksiazka = os.path.join(os.path.dirname(T3), 'zrodla_dod', 'junqueira.txt')


def wczytaj(nazwa):
    g = {}
    with open(os.path.join(TU, nazwa), encoding='utf-8') as fh:
        exec(compile(fh.read(), nazwa, 'exec'), g)
    return g


F = wczytaj('tresc15_C_fakty.py')['F']
K = wczytaj('tresc15_C_karty.py')['K']

lista = []
for i, (strona, waga, karta, gdzie, fakt, dlaczego) in enumerate(F, 1):
    r = dict(id='J15-C%03d' % i, str=strona, fakt=fakt, waga=waga, karta=karta, gdzie=gdzie)
    if karta is None:
        r['dlaczego'] = dlaczego
    lista.append(r)

bledy = []
ids = [k['id'] for k in K]
if len(ids) != len(set(ids)):
    bledy.append('powtórzone id kart')
obce = set()
for nazwa in os.listdir(os.path.join(GRA, 'tresc')):
    if re.match(r'karty15_[ABD]\.json$', nazwa):
        obce |= {k['id'] for k in json.load(open(os.path.join(GRA, 'tresc', nazwa), encoding='utf-8'))}
if set(ids) & obce:
    bledy.append('id zderza się z inną częścią: %s' % (set(ids) & obce))
for r in lista:
    if r['karta'] and r['karta'] not in ids:
        bledy.append('fakt %s -> brak karty %s' % (r['id'], r['karta']))
    if r['karta'] is None and (r['waga'] < 3 or not r['dlaczego']):
        bledy.append('fakt %s bez karty: waga %d' % (r['id'], r['waga']))


def slowa(t):
    return len([w for w in t.split() if re.search(r'\w', w)])


punkty_toru = {}
for t in json.load(open(os.path.join(GRA, 'tory', 'tor_zoladek.json'), encoding='utf-8'))['tory']:
    punkty_toru[t['id']] = t
for k in K:
    n = slowa(k['kr'])
    if n > 35:
        bledy.append('%s kr %d słów' % (k['id'], n))
    if k['miejsce']['tor'] not in punkty_toru or not 0 <= k['miejsce']['s'] <= 1:
        bledy.append('%s: złe miejsce' % k['id'])
    if k['zr'] == 'J':
        n = slowa(k['wi'])
        if not 60 <= n <= 180:
            bledy.append('%s wi %d słów' % (k['id'], n))
        if not any(r['karta'] == k['id'] for r in lista):
            bledy.append('%s: karta J bez żadnego faktu z listy' % k['id'])
    elif 'wi' in k or 'swiat' in k:
        bledy.append('%s: tabliczka B ma za dużo pól' % k['id'])
    for p in k.get('polacz', []):
        if p not in ids and p not in obce:
            bledy.append('%s polacz -> %s brak' % (k['id'], p))


# przepisywanie: ciągi >= 5 słów wspólne z tekstem stron pdf 345–354
def norm(t):
    t = t.lower().replace('-\n', '')
    return re.findall(r'[a-ząćęłńóśźż0-9]+', t)


strony = open(ksiazka, encoding='utf-8', errors='replace').read().split('\f')[344:354]
N = 5
grams = set()
for strona in strony:
    ks = norm(strona)
    grams |= {tuple(ks[i:i + N]) for i in range(len(ks) - N + 1)}
kopie = []
teksty = [(k['id'], pole, k[pole]) for k in K for pole in ('t', 'kr', 'wi', 'swiat', 'klin') if pole in k]
teksty += [(r['id'], 'fakt', r['fakt']) for r in lista]
for id_, pole, tekst in teksty:
    w = norm(tekst)
    i = 0
    while i <= len(w) - N:
        if tuple(w[i:i + N]) in grams:
            j = i + N
            while j < len(w) and tuple(w[j - N + 1:j + 1]) in grams:
                j += 1
            kopie.append((id_, pole, ' '.join(w[i:j])))
            i = j
        else:
            i += 1

os.makedirs(os.path.join(GRA, 'tresc'), exist_ok=True)
for nazwa, dane in (('lista15_C.json', lista), ('karty15_C.json', K)):
    with open(os.path.join(GRA, 'tresc', nazwa), 'w', encoding='utf-8') as fh:
        json.dump(dane, fh, ensure_ascii=False, indent=1)

n = len(lista)
pokryte = sum(1 for r in lista if r['karta'])
w = {x: (sum(1 for r in lista if r['waga'] == x), sum(1 for r in lista if r['waga'] == x and r['karta'])) for x in (1, 2, 3)}
J = [k for k in K if k['zr'] == 'J']
print('fakty %d, przypisane do kart %d (%.1f%%)' % (n, pokryte, 100 * pokryte / n))
print('waga: (wszystkie, z kartą)', w)
print('karty: J %d, B %d' % (len(J), len(K) - len(J)))
print('karty z polem swiat:', sum('swiat' in k for k in K), '| z tab:', sum('tab' in k for k in K), '| z klin:', sum('klin' in k for k in K))
print('słowa wi (min, śr, max):', min(slowa(k['wi']) for k in J), round(sum(slowa(k['wi']) for k in J) / len(J)), max(slowa(k['wi']) for k in J))
print('słowa kr (max):', max(slowa(k['kr']) for k in K))
print('faktów na kartę J (min, max):', min(sum(r['karta'] == k['id'] for r in lista) for k in J), max(sum(r['karta'] == k['id'] for r in lista) for k in J))
print('BŁĘDY:', len(bledy))
for b in bledy:
    print('  ', b)
print('PODEJRZANE O PRZEPISANIE (>=%d słów):' % N, len(kopie))
for x in kopie:
    print('  ', x)
