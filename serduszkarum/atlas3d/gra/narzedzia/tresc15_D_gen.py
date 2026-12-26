# -*- coding: utf-8 -*-
"""Składa lista15_D.json i karty15_D.json z tresc15_D_fakty.py i tresc15_D_karty.py; sprawdza kontrakt, liczy pokrycie.
Uruchom: python3 -I gra/narzedzia/tresc15_D_gen.py"""
import json, os, re
from collections import Counter

D = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(D, '..', 'tresc')
g = {}
for f in ('tresc15_D_fakty.py', 'tresc15_D_karty.py'):
    exec(open(os.path.join(D, f), encoding='utf-8').read(), g)
F, K = g['F'], g['K']

lista = []
for n, (strona, waga, karta, gdzie, fakt, dlaczego) in enumerate(F, 1):
    r = dict(id='J15-D%03d' % n, str=strona, fakt=fakt, waga=waga, karta=karta, gdzie=gdzie)
    if dlaczego:
        r['dlaczego'] = dlaczego
    lista.append(r)

slow = lambda s: len([w for w in re.split(r'\s+', s) if re.search(r'\w', w)])
err = []
obce = {}
for c in 'ABC':
    p = os.path.join(OUT, 'karty15_%s.json' % c)
    for k in json.load(open(p, encoding='utf-8')):
        obce[k['id']] = k
ids = [k['id'] for k in K]
if len(ids) != len(set(ids)):
    err.append('powtórzone id kart')
if set(ids) & set(obce):
    err.append('kolizje id z A–C: %s' % (set(ids) & set(obce)))
TYPY = {'sciana', 'gruczol', 'warstwa', 'komorka', 'zachylek', 'zwieracz', 'wejscie'}
KRAINY = 'usta gardlo przelyk wpust dno-trzon odzwiernik dwunastnica czcze krete katnica wyrostek okreznica odbytnica kanal'.split()
TORY = set()
pok = os.path.join(D, '..', '..', 'pok')
for f in os.listdir(pok):
    if f.startswith('tor_'):
        TORY |= {t['id'] for t in json.load(open(os.path.join(pok, f), encoding='utf-8'))['tory']}
TORY |= {'p-zoladek', 'p-przelyk', 'p-dwunastnica', 'p-jelito-czcze', 'p-jelito-krete'}
for k in K:
    i = k['id']
    if k['miejsce']['typ'] not in TYPY: err.append(i + ' typ')
    if k['kraina'] not in KRAINY: err.append(i + ' kraina')
    if k['miejsce']['tor'] not in TORY: err.append(i + ' tor ' + k['miejsce']['tor'])
    if not 0 <= k['miejsce']['s'] <= 1: err.append(i + ' s')
    if slow(k['kr']) > 35: err.append('%s kr %d słów' % (i, slow(k['kr'])))
    if k['zr'] == 'J':
        n = slow(k['wi'])
        if not 60 <= n <= 180: err.append('%s wi %d słów' % (i, n))
        if not k.get('swiat'): err.append(i + ' brak swiat')
    elif 'wi' in k:
        err.append(i + ' tabliczka B z wi')
    for p in k.get('polacz', []):
        if p not in ids and p not in obce: err.append(i + ' polacz→' + p)
    if 'tab' in k and len({len(w) for w in k['tab']}) != 1: err.append(i + ' tab nierówna')

uzyte = Counter(r['karta'] for r in lista if r['karta'])
for c in uzyte:
    if c not in ids and c not in obce: err.append('lista wskazuje brak karty ' + c)
for k in K:
    if k['zr'] == 'J' and not uzyte[k['id']]: err.append('karta J bez faktów ' + k['id'])
for r in lista:
    if not r['karta']:
        if r['waga'] < 3: err.append(r['id'] + ' waga %d bez karty' % r['waga'])
        if not r.get('dlaczego'): err.append(r['id'] + ' bez karty i bez powodu')

kar = sum(1 for r in lista if r['karta'])
W = Counter(r['waga'] for r in lista)
Wk = Counter(r['waga'] for r in lista if r['karta'])
wl = sum(1 for r in lista if r['karta'] in ids)
print('fakty: %d, z kartą: %d (%.1f%%); na kartach D %d, na kartach A–C %d' % (len(lista), kar, 100 * kar / len(lista), wl, kar - wl))
for w in (1, 2, 3):
    print('  waga %d: %d/%d' % (w, Wk[w], W[w]))
print('karty: %d (J %d, B %d), krainy %s' % (len(K), sum(k['zr'] == 'J' for k in K), sum(k['zr'] == 'B' for k in K), dict(Counter(k['kraina'] for k in K))))
print('karty z polem swiat: %d' % sum('swiat' in k for k in K))
print('słowa: kr %d, wi %d' % (sum(slow(k['kr']) for k in K), sum(slow(k.get('wi', '')) for k in K)))
print('BŁĘDY:', err if err else 'brak')
for nazwa, dane in (('lista15_D.json', lista), ('karty15_D.json', K)):
    p = os.path.join(OUT, nazwa)
    with open(p + '.tmp', 'w', encoding='utf-8') as f:
        json.dump(dane, f, ensure_ascii=False, indent=1)
    os.replace(p + '.tmp', p)
