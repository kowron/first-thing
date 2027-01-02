# -*- coding: utf-8 -*-
# Sprawdzian po FLAGI3-CD: ciągi 6 słów z książki, słowa o książce i o grze, odsyłacze, fakty, budowa pytań.
import json, re
from pathlib import Path
from collections import Counter
TR = Path(__file__).resolve().parent.parent / 'tresc2'; S = TR.parent.parent.parent
KSI = (S / 'zrodla_dod' / 'junqueira.txt').read_text(encoding='utf-8', errors='replace').split('\f')
def szesc(t, n=6):
    w = re.findall(r'[0-9a-ząćęłńóśźż]+', re.sub(r'(\w)-\s*\n\s*(\w)', r'\1\2', t).lower()); return {' '.join(w[i:i + n]) for i in range(len(w) - n + 1)}
KS = set().union(*(szesc(KSI[s + 10]) for s in range(314, 373)))
j = lambda n: json.loads((TR / n).read_text(encoding='utf-8'))
K = [c for x in 'CD' for c in j(f'karty_{x}.json')]; P, F, M = j('pytania_CD.json'), j('fakty_CD.json'), j('pominiete_CD.json')
wszystkie = {c['id'] for x in 'ABCD' for c in j(f'karty_{x}.json')} | {c['id'] for x in 'EFGH' for c in j(f'karty_{x}.json')}
J = [c for c in K if c['zr'] == 'J']
tek = lambda c: [c['t'], c['kr'], c['wi']] + c['punkty'] + [y for w in c.get('tab') or [] for y in w]
SL = r'(?i)podręcznik|książk|podpis|rycin|w tabeli|tłumacz|osobn\w+ kart|sąsiedni\w* kart'
for c in J:
    for t in tek(c):
        for x in szesc(t) & KS: print('6 słów', c['id'], x)
        for x in re.findall(SL, t): print('słowo', c['id'], x)
    for x in c['polacz']:
        if x not in wszystkie: print('polacz do nieistniejącej', c['id'], x)
fid = {x['id'] for x in F}; kid = {c['id'] for c in J}
for q in P:
    for t in [q['p']] + q['odp'] + q['dlaczego']:
        for x in szesc(t) & KS: print('6 słów', q['id'], x)
        for x in re.findall(SL, t): print('słowo', q['id'], x)
    if q['karta'] not in kid: print('karta pytania?', q['id'])
    if not set(q['fakty']) <= fid: print('fakty?', q['id'])
    n = len(q['odp']); d = len(q['dlaczego'])
    if q['typ'] == 'kolokwium' and (n != 4 or d != 6 or len(q['ef']) != 2 or not 0 <= q['ok'] < 6): print('budowa', q['id'])
    if q['typ'] in ('ocen', 'roznica') and not n == d == len(q['ok']): print('budowa', q['id'])
    if q['typ'] == 'kolokwium' and q['ok'] < 4 and [x[:3] == 'Pra' for x in q['dlaczego']] != [i == q['ok'] for i in range(6)]: print('klucz', q['id'])
    if q['typ'] == 'ocen' and [x[:3] == 'Pra' for x in q['dlaczego']] != q['ok']: print('klucz', q['id'])
print('powtórzone pytania', [x for x, n in Counter(q['id'] for q in P).items() if n > 1], 'pytań na kartę', sorted(Counter(q['karta'] for q in P).values()), 'kart', len(J))
print('fakty bez karty', [x['id'] for x in F if x['karta'] not in kid | {'pominięte', 'inna część'}])
pom = {x for m in M for x in m['fakty']}; print('pominięte niezgodne', sorted(pom ^ {x['id'] for x in F if x['karta'] == 'pominięte'}))
print('zast podwójne', [x for x, n in Counter(z for c in J for z in c['zast']).items() if n > 1])
print('długość wi', sorted((len(c['wi']), c['id']) for c in J))
print('pozycje dobrych A–F', Counter(q['ok'] for q in P if q['typ'] == 'kolokwium'))
