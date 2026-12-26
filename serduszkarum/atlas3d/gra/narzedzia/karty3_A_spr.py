# -*- coding: utf-8 -*-
# Sprawdzian końcowy KARTY3-A: ciągi 6 słów z książki, słowo „spoza”, strony, zast, karty w faktach.
import json, re
from pathlib import Path
from collections import Counter
T3 = Path(__file__).resolve().parent.parent.parent
TR = T3 / 'gra' / 'tresc2'
S = T3.parent
ksiazka = (S / 'zrodla_dod' / 'junqueira.txt').read_text(encoding='utf-8', errors='replace').split('\f')

def slowa(t):
    t = re.sub(r'(\w)-\s*\n\s*(\w)', r'\1\2', t)
    return re.findall(r'[0-9a-ząćęłńóśźż]+', t.lower())

def szesc(t, n=6):
    w = slowa(t)
    return {' '.join(w[i:i + n]) for i in range(len(w) - n + 1)}

KS = set()
for p in range(314, 373):
    KS |= szesc(ksiazka[p + 10])
j = lambda n: json.loads((TR / n).read_text(encoding='utf-8'))
karty, fakty, pytania, usun = j('karty_A.json'), j('fakty_A.json'), j('pytania_A.json'), j('usuniete_A.json')

def teksty_karty(c):
    for p in ('t', 'kr', 'wi', 'swiat'):
        if c.get(p): yield c[p]
    yield from c.get('punkty') or []
    for w in c.get('tab') or []:
        yield from w

zle = []
for c in karty:
    if c['zr'] != 'J': continue
    for t in teksty_karty(c):
        for x in szesc(t) & KS: zle.append((c['id'], x))
for o in pytania:
    for t in [o['p']] + o['odp'] + o['dlaczego']:
        for x in szesc(t) & KS: zle.append((o['id'], x))
for f in fakty:
    for x in szesc(f['fakt']) & KS: zle.append((f['id'], x))
print('ciągi 6 słów z książki:', len(zle))
for z in zle[:80]: print('  ', z)

caly = json.dumps([karty, pytania, fakty], ensure_ascii=False).lower()
print('słowo „spoza”:', caly.count('spoza'))
zs = []
for c in karty:
    if c['zr'] != 'J': continue
    for n in re.findall(r'\d+', c['str']):
        if not 314 <= int(n) <= 372: zs.append((c['id'], c['str']))
print('karty J ze stroną spoza 314–372:', zs)
stare = json.loads((T3 / 'gra' / 'tresc' / 'karty15_A.json').read_text(encoding='utf-8'))
wsz = set()
for c in stare: wsz.add(c['id'])
for c in json.loads((S / 'k3a' / 'karty_A.przed.json').read_text(encoding='utf-8')):
    if c['zr'] == 'J':
        wsz.add(c['id']); wsz.update(c.get('zast') or [])
w_zast = Counter()
for c in karty:
    if c['zr'] == 'J': w_zast.update(c.get('zast') or [])
brak = sorted(x for x in wsz if x not in w_zast and x not in usun and x not in {c['id'] for c in karty})
print('stare id bez zast i bez usuniete:', brak)
print('stare id w kilku zast:', [x for x, n in w_zast.items() if n > 1])
ids = {c['id'] for c in karty}
print('fakty z nieistniejącą kartą:', [f['id'] for f in fakty if f['karta'] not in ids | {'pominięte', 'inna część'}])
licz = Counter(f['karta'] for f in fakty)
print('karty J bez faktów:', [c['id'] for c in karty if c['zr'] == 'J' and not licz[c['id']]])
zle_polacz = [(c['id'], x) for c in karty for x in c.get('polacz') or [] if x in usun]
print('polacz do usuniętych w A:', zle_polacz)
print('powtórzone id kart:', [x for x, n in Counter(c['id'] for c in karty).items() if n > 1], 'pytań:', len(pytania) - len({o['id'] for o in pytania}))
