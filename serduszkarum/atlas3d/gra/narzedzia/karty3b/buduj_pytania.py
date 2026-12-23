# -*- coding: utf-8 -*-
import json, re
BAZA = '/tmp/claude-0/s/560123589124/scratchpad/t3d/gra/'
NARZ = BAZA + 'narzedzia/karty3b/'
exec(open(NARZ + 'pytania_tresc.py', encoding='utf-8').read())
exec(open(NARZ + 'pytania_popr.py', encoding='utf-8').read())
karty = json.load(open(BAZA + 'tresc2/karty_B.json', encoding='utf-8'))
byid = {k['id']: k for k in karty}
F = json.load(open(BAZA + 'tresc2/fakty_B.json', encoding='utf-8'))
fid = {int(x['id'][5:]): x for x in F}
# porządek wg kart
kol = {k['id']: i for i, k in enumerate(karty)}
Q.sort(key=lambda q: kol[q['karta']])
# rozkład poprawnych odpowiedzi: przetasowanie tam, gdzie to nie zmienia sensu
def przestaw(q, cel):
    i = q['ok']; n = len(q['odp']); kol_ = list(range(n))
    kol_.remove(i); kol_.insert(cel, i)
    q['odp'] = [q['odp'][j] for j in kol_]; q['dlaczego'] = [q['dlaczego'][j] for j in kol_]; q['ok'] = cel
for typ in ('wyjatek', 'liczba', 'kolokwium'):
    lst = [q for q in Q if q['typ'] == typ and q['ok'] < 4]
    for n_, q in enumerate(lst): przestaw(q, (n_ * 3 + (n_ // 4)) % 4)
out = []; licz = {}
for q in Q:
    k = byid[q['karta']]
    licz[q['karta']] = licz.get(q['karta'], 0) + 1
    d = dict(id='p-B-%s-%d' % (q['karta'][2:], licz[q['karta']]), karta=q['karta'], typ=q['typ'], p=q['p'], odp=q['odp'])
    for x in ('ef', 'z'):
        if x in q: d[x] = q[x]
    d['ok'] = q['ok']; d['dlaczego'] = q['dlaczego']
    d['str'] = k['str']; d['trud'] = q['trud']
    d['fakty'] = ['J15-B%03d' % n for n in q['f']]
    out.append(d)
json.dump(out, open(BAZA + 'tresc2/pytania_B.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print('pytan', len(out))
