# -*- coding: utf-8 -*-
"""Buduje gra/tresc/lista15_B.json i karty15_B.json oraz sprawdza pokrycie, limity słów i przepisywanie z książki.
python3 -I gra/narzedzia/tresc15_B_gen.py"""
import json
import os
import re
import sys

TU = os.path.dirname(os.path.abspath(__file__))
GRA = os.path.dirname(TU)
ksiazka = os.path.join(os.path.dirname(os.path.dirname(GRA)), 'zrodla_dod', 'junqueira.txt')


def wczytaj(nazwa):
    g = {}
    with open(os.path.join(TU, nazwa), encoding='utf-8') as fh:
        exec(compile(fh.read(), nazwa, 'exec'), g)
    return g


F = wczytaj('tresc15_B_fakty.py')['F']
K = wczytaj('tresc15_B_karty.py')['K']

lista = []
for i, (strona, waga, karta, gdzie, fakt, dlaczego) in enumerate(F, 1):
    r = dict(id='J15-B%03d' % i, str=strona, fakt=fakt, waga=waga, karta=karta, gdzie=gdzie)
    if karta is None:
        r['dlaczego'] = dlaczego or ''
    lista.append(r)

bledy = []
ids = [k['id'] for k in K]
if len(ids) != len(set(ids)):
    bledy.append('powtórzone id kart')
for r in lista:
    if r['karta'] and r['karta'] not in ids:
        bledy.append('fakt %s -> brak karty %s' % (r['id'], r['karta']))
    if r['karta'] is None and (r['waga'] < 3 or not r['dlaczego']):
        bledy.append('fakt %s bez karty: waga %d' % (r['id'], r['waga']))


def slowa(t):
    return len([w for w in t.split() if re.search(r'\w', w)])


for k in K:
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
        if p not in ids:
            bledy.append('%s polacz -> %s brak' % (k['id'], p))


# przepisywanie: ciągi >= 6 słów wspólne z tekstem stron pdf 335–346
def norm(t):
    t = t.lower().replace('-\n', '')
    return re.findall(r'[a-ząćęłńóśźż0-9]+', t)


strony = open(ksiazka, encoding='utf-8', errors='replace').read().split('\f')[334:346]
ks = norm('\n'.join(strony))
N = 6
grams = {tuple(ks[i:i + N]) for i in range(len(ks) - N + 1)}
kopie = []
for k in K:
    for pole in ('t', 'kr', 'wi', 'swiat', 'klin'):
        w = norm(k.get(pole, ''))
        i = 0
        while i <= len(w) - N:
            if tuple(w[i:i + N]) in grams:
                j = i + N
                while j < len(w) and tuple(w[j - N + 1:j + 1]) in grams:
                    j += 1
                kopie.append((k['id'], pole, ' '.join(w[i:j])))
                i = j
            else:
                i += 1

os.makedirs(os.path.join(GRA, 'tresc'), exist_ok=True)
for nazwa, dane in (('lista15_B.json', lista), ('karty15_B.json', K)):
    with open(os.path.join(GRA, 'tresc', nazwa), 'w', encoding='utf-8') as fh:
        json.dump(dane, fh, ensure_ascii=False, indent=1)

n = len(lista)
pokryte = sum(1 for r in lista if r['karta'])
w = {x: (sum(1 for r in lista if r['waga'] == x), sum(1 for r in lista if r['waga'] == x and r['karta'])) for x in (1, 2, 3)}
print('fakty %d, przypisane do kart %d (%.1f%%)' % (n, pokryte, 100 * pokryte / n))
print('waga: (wszystkie, z kartą)', w)
print('karty: J %d, B %d' % (sum(k['zr'] == 'J' for k in K), sum(k['zr'] == 'B' for k in K)))
print('karty z polem swiat:', sum('swiat' in k for k in K))
print('słowa wi (min, śr, max):', min(slowa(k['wi']) for k in K if k['zr'] == 'J'),
      round(sum(slowa(k['wi']) for k in K if k['zr'] == 'J') / sum(k['zr'] == 'J' for k in K)),
      max(slowa(k['wi']) for k in K if k['zr'] == 'J'))
print('BŁĘDY:', len(bledy))
for b in bledy:
    print('  ', b)
print('PODEJRZANE O PRZEPISANIE (>=%d słów):' % N, len(kopie))
for x in kopie:
    print('  ', x)
