# -*- coding: utf-8 -*-
"""Składa lista15_A.json i karty15_A.json z tresc15_A_fakty.py i tresc15_A_karty.py; liczy pokrycie i sprawdza kontrakt.
Uruchom: python3 gra/narzedzia/tresc15_A.py"""
import json, os, re, sys
from collections import Counter

D = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(D, '..', 'tresc')
g = {}
exec(open(os.path.join(D, 'tresc15_A_fakty.py'), encoding='utf-8').read(), g)
exec(open(os.path.join(D, 'tresc15_A_karty.py'), encoding='utf-8').read(), g)
F, K = g['F'], g['K']

lista = []
for n, (strona, waga, karta, gdzie, fakt, dlaczego) in enumerate(F, 1):
    r = dict(id='J15-%03d' % n, str=strona, fakt=fakt, waga=waga, karta=karta, gdzie=gdzie)
    if dlaczego: r['dlaczego'] = dlaczego
    lista.append(r)

slow = lambda s: len([w for w in re.split(r'\s+', s) if re.search(r'\w', w)])
ids = [k['id'] for k in K]
try:
    obce = {k['id'] for k in json.load(open(os.path.join(OUT, 'karty15_B.json'), encoding='utf-8'))}
except OSError:
    obce = set()
assert not obce & set(ids), 'id kart zderzają się z częścią B'
err = []
assert len(ids) == len(set(ids)), 'powtórzone id kart'
TYPY = {'sciana', 'gruczol', 'warstwa', 'komorka', 'zachylek', 'zwieracz', 'wejscie'}
KRAINY = 'usta gardlo przelyk wpust dno-trzon odzwiernik dwunastnica czcze krete katnica wyrostek okreznica odbytnica kanal'.split()
for k in K:
    if k['miejsce']['typ'] not in TYPY: err.append(k['id'] + ' typ')
    if k['kraina'] not in KRAINY: err.append(k['id'] + ' kraina')
    if slow(k['kr']) > 35: err.append('%s kr %d słów' % (k['id'], slow(k['kr'])))
    if k['zr'] == 'J':
        n = slow(k['wi'])
        if not 60 <= n <= 180: err.append('%s wi %d słów' % (k['id'], n))
    for p in k.get('polacz', []):
        if p not in ids and p not in obce: err.append(k['id'] + ' polacz→' + p)
uzyte = Counter(r['karta'] for r in lista if r['karta'])
for c in uzyte:
    if c not in ids: err.append('lista wskazuje brak karty ' + c)
for k in K:
    if k['zr'] == 'J' and not uzyte[k['id']]: err.append('karta J bez faktów ' + k['id'])
for r in lista:
    if not r['karta']:
        if r['waga'] < 3: err.append(r['id'] + ' waga %d bez karty' % r['waga'])
        if not r.get('dlaczego'): err.append(r['id'] + ' bez karty i bez powodu')

kar = sum(1 for r in lista if r['karta'])
W = Counter(r['waga'] for r in lista)
Wk = Counter(r['waga'] for r in lista if r['karta'])
print('fakty: %d, z kartą: %d (%.1f%%)' % (len(lista), kar, 100 * kar / len(lista)))
for w in (1, 2, 3):
    print('  waga %d: %d/%d' % (w, Wk[w], W[w]))
print('karty: %d (J %d, B %d), krainy %s' % (len(K), sum(k['zr'] == 'J' for k in K), sum(k['zr'] == 'B' for k in K), dict(Counter(k['kraina'] for k in K))))
print('karty z polem swiat: %d' % sum('swiat' in k for k in K))
print('słowa: kr %d, wi %d' % (sum(slow(k['kr']) for k in K), sum(slow(k.get('wi', '')) for k in K)))
print('BŁĘDY:', err if err else 'brak')
os.makedirs(OUT, exist_ok=True)
for nazwa, dane in (('lista15_A.json', lista), ('karty15_A.json', K)):
    p = os.path.join(OUT, nazwa)
    with open(p + '.tmp', 'w', encoding='utf-8') as f:
        json.dump(dane, f, ensure_ascii=False, indent=1)
    os.replace(p + '.tmp', p)
