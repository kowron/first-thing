# FLAGI3-GH: sprawdzian kart G/H i pytań GH. Uruchom: python3 -I flagi3_GH_spr.py
import json, re, collections
from pathlib import Path
N = Path(__file__).resolve().parent; TR = N.parent / 'tresc2'
cz = lambda x: json.loads((TR / f'{x}.json').read_text(encoding='utf-8'))
G, HH, P, F, M = (cz(x) for x in ('karty_G', 'karty_H', 'pytania_GH', 'fakty_GH', 'pominiete_GH'))
bl = []; b = lambda *a: bl.append(a)
sl = lambda s: len(re.findall(r'\S+', s))
wszystkie = {c['id'] for l in 'ABCDEFGH' for c in cz(f'karty_{l}')}
J = [c for c in G + HH if c['zr'] != 'B']; JI = {c['id'] for c in J}; f = {x['id']: x for x in F}
for c in J:
    i = c['id']; ak = c['wi'].split('\n\n'); w = sl(re.sub(r'^## .*$', '', c['wi'], flags=re.M)); kr = sl(c['kr'])
    if not 25 <= kr <= 45: b(i, 'kr', kr)
    if not 150 <= w <= 380: b(i, 'wi', w)
    if not 2 <= len(ak) <= 5 or any(not a.startswith('## ') or '\n' not in a for a in ak) or not ak[-1].startswith('## Szczegóły na kolokwium'): b(i, 'akapity', len(ak))
    if not 3 <= len(c['punkty']) <= 6: b(i, 'punkty', len(c['punkty']))
    if c.get('tab') and len({len(x) for x in c['tab']}) != 1: b(i, 'tab')
    for q in c['polacz']:
        if q not in wszystkie or q == i: b(i, 'polacz', q)
    if re.search('ze szkoły|w szkole|spoza J|  ', json.dumps(c, ensure_ascii=False)): b(i, 'szkoła/spacje')
    if len(set(c['zast'])) != len(c['zast']): b(i, 'zast powtórzone')
stare = {z for g in 'GH' for c in json.loads((N / f'karty_{g}.przed_flagi3.json').read_text()) for z in [c['id'], *c.get('zast', [])]}
nowe = {z for c in G + HH for z in [c['id'], *c.get('zast', [])]}
if stare - nowe: b('zast gubi', stare - nowe)
na = collections.defaultdict(list)
for q in P:
    i, o, ok, d, t = q['id'], q['odp'], q['ok'], q['dlaczego'], q['typ']; na[q['karta']].append(q)
    if q['karta'] not in JI: b(i, 'karta')
    if t == 'kolokwium':
        pr = {j for j in range(4) if d[j].startswith('Prawda')}
        def zb(e): return set() if 'niepopr' in e else {0, 1, 2, 3} if e.startswith('wszys') else {'ABCD'.index(e[0]), 'ABCD'.index(e[4])}
        tr = [4 + j for j, e in enumerate(q['ef']) if zb(e) == pr] or list(pr)
        if len(o) != 4 or len(d) != 6 or tr != [ok] or not d[ok].startswith('Prawda'): b(i, 'kolokwium', tr, ok)
    elif t == 'ocen':
        if not len(o) == len(ok) == len(d) == 4 or any(x.startswith('Prawda') != y for x, y in zip(d, ok)): b(i, 'ocen')
    elif t == 'roznica':
        if not 4 <= len(o) <= 6 or not len(o) == len(ok) == len(d) or not {0, 1} <= set(ok) <= {0, 1, 2} or any(len(z) > 25 for z in q['z']): b(i, 'roznica')
    elif t in ('wyjatek', 'liczba'):
        if not len(o) == len(d) == 4 or not 0 <= ok < 4: b(i, t)
    elif t == 'kolejnosc':
        if ok != list(range(len(o))) or len(d) != 1: b(i, 'kolejnosc')
    for x in [q['p'], *o, *d]:
        if sl(x) > 16: b(i, 'ponad 16 słów', x)
    for x in q['fakty']:
        if f[x]['karta'] in ('pominięte', 'inna część'): b(i, 'fakt', x)
if len({q['id'] for q in P}) != len(P): b('id powtórzone')
for c in J:
    if not 3 <= len(na[c['id']]) <= 4 or not any(q['typ'] == 'kolokwium' for q in na[c['id']]): b(c['id'], 'pytań', len(na[c['id']]))
kr = {x for q in P for x in q['fakty']}
for x in F:
    if x['karta'].startswith('k-') and x['karta'] not in JI: b(x['id'], 'karta faktu')
    if x['waga'] == 1 and x['karta'].startswith('k-') and x['id'] not in kr: b(x['id'], 'bez pytania', x['karta'], x['fakt'])
if sorted(x for m in M for x in m['fakty']) != sorted(x['id'] for x in F if x['karta'] == 'pominięte'): b('pominiete')
kol = [q for q in P if q['typ'] == 'kolokwium']; d2 = [q for q in kol if not any('wszystkie' in e for e in q['ef'])]
print('kart', len(J), 'pytań', len(P), dict(collections.Counter(q['typ'] for q in P)), 'kolokwium', dict(sorted(collections.Counter('ABCDEF'[q['ok']] for q in kol).items())))
print('E i F obie pary:', collections.Counter('EF' if q['ok'] > 3 else 'A–D' for q in d2), '| para popr./niepopr.:', [q['id'] for q in kol if q['ef'][0].startswith('wszys')])
print('wi', {c['id'][5:]: sl(re.sub(r'^## .*$', '', c['wi'], flags=re.M)) for c in J})
print('BŁĘDY', len(bl)); [print('  ', *x) for x in bl]
