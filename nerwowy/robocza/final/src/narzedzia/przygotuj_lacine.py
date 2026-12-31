#!/usr/bin/env python3
"""Robi src/lacina_dane.js z pliku w formacie lacina.json (światy → saszetki → nazwy).
   Każdy świat musi mieć pole "czesc": osrodkowy, obwodowy albo zmysly. Nazwy angielskie i pola robocze są pomijane.
   python3 src/narzedzia/przygotuj_lacine.py <lacina.json>      (potem python3 zbuduj.py)"""
import json, re, sys
from pathlib import Path
CZESCI = ('osrodkowy', 'obwodowy', 'zmysly')
POLA = ('pl', 'la', 'sla', 'spl', 'm', 'n', 'ctx', 'tom', 's')       # tyle czyta lacina.js; puste się nie zapisują
CEL = Path(__file__).resolve().parents[1]/'lacina_dane.js'

dane = json.loads(Path(sys.argv[1]).read_text(encoding='utf-8'))
bledy, uwagi, sekcje, razem, swiaty = [], [], set(), 0, []
for w in dane['worlds']:
    if w.get('czesc') not in CZESCI: bledy.append(f'świat {w.get("id")}: "czesc" musi być jedną z {CZESCI}')
    nowy = {'id': w['id'], 'czesc': w.get('czesc'), 'name': w['name'], 'sections': []}
    for s in w['sections']:
        if s['id'] in sekcje: bledy.append(f'saszetka {s["id"]}: id się powtarza')
        sekcje.add(s['id'])
        for i in s['items']:
            razem += 1
            if not i.get('pl') or not i.get('la'): bledy.append(f'saszetka {s["id"]}: nazwa bez "pl" albo "la": {i}')
        if not 25 <= len(s['items']) <= 65: uwagi.append(f'saszetka {s["id"]}: {len(s["items"])} nazw (zasada: 25–65)')
        nowy['sections'].append({'id': s['id'], 'name': s['name'], 'src': re.sub(r'^Bochenek,\s*', '', s.get('src', '')),
                                 'items': [{p: i[p] for p in POLA if i.get(p)} for i in s['items']]})
    swiaty.append(nowy)
if bledy: sys.exit('\n'.join(bledy))
wynik = {'przyklad': True, 'worlds': swiaty} if dane.get('przyklad') else {'worlds': swiaty}
CEL.write_text('/* Dane Łaciny (format jak lacina.json + "czesc"). Plik robi src/narzedzia/przygotuj_lacine.py. */\n'
               'window.NERWOWY_LACINA = ' + json.dumps(wynik, ensure_ascii=False, separators=(',', ':')) + ';\n', encoding='utf-8')
for u in uwagi: print('uwaga:', u)
print(f'{CEL.name}: {len(swiaty)} światów, {len(sekcje)} saszetek, {razem} nazw')
