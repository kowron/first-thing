"""Robi dane.js z bazy: zostają tylko część działu, numer, treść i liczba wystąpień. Lata celowo pomijamy.
  python przygotuj_dane.py <nerwowy.json>"""
import json, os, sys
NAZWY = {'08': 'Ośrodkowy', '09': 'Obwodowy', '10': 'Narządy zmysłów'}
baza = json.load(open(sys.argv[1], encoding='utf-8'))
czesci = [{'kod': d['kod'], 'nazwa': NAZWY[d['kod']],
           'pytania': [{'id': f"{d['kod']}-{p['numer']}", 'tresc': p['tresc'].strip(), 'ile': p['ile']}
                       for p in sorted(d['pytania'], key=lambda p: (-p['ile'], p['numer']))]} for d in baza['dzialy']]
wiersze = ['/* Baza pytań działu „Układ nerwowy”. Plik robi narzedzia/przygotuj_dane.py – nie poprawiaj ręcznie. */', 'window.NERWOWY = [']
for c in czesci:
    wiersze.append(f'  {{ kod: "{c["kod"]}", nazwa: "{c["nazwa"]}", pytania: [')
    wiersze += ['    ' + json.dumps(p, ensure_ascii=False) + ',' for p in c['pytania']] + ['  ] },']
wiersze.append('];')
open(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'dane.js'), 'w', encoding='utf-8').write('\n'.join(wiersze) + '\n')
print([(c['nazwa'], len(c['pytania'])) for c in czesci])
