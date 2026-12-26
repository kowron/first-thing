#!/usr/bin/env python3
"""python3 -I gra/narzedzia/du_podpisy.py stary.json nowy.json wynik.json – przenosi z nowego przebiegu podpisy_licz.mjs TYLKO świat „gora” (usta, gardło, przełyk); reszta (nowe miejsca, których podpisy_licz nie zna) zostaje ze starego pliku (dział 0e projektu)"""
import json, sys, collections
a, b = [json.load(open(f)) for f in sys.argv[1:3]]; ia, ib = list(a['st']), list(b['st']); C = lambda d, i: collections.Counter(i[r[0]] for r in d['m']['gora'])
ca, cb = C(a, ia), C(b, ib); print('różnice liczby miejsc:', {k: (ca[k], cb[k]) for k in sorted(set(ca)|set(cb)) if ca[k] != cb[k]}); stare = [r for r in a['m']['gora'] if ia[r[0]] not in cb]; print('zostają stare:', sorted({ia[r[0]] for r in stare}))
for k in cb:
    if k not in a['st']: a['st'][k] = b['st'][k]; print('nowa struktura', k, a['st'][k][:3])
nr = {k: i for i, k in enumerate(a['st'])}; a['m']['gora'] = [[nr[ib[r[0]]], *r[1:]] for r in b['m']['gora']]+stare
w = lambda d: ',\n'.join(json.dumps(k, ensure_ascii=False)+':'+json.dumps(v, ensure_ascii=False, separators=(',', ':')) for k, v in d.items())
open(sys.argv[3], 'w').write('{'+f'"v":1,"zr":{json.dumps(a["zr"], ensure_ascii=False)},"st":{{\n'+w(a['st'])+'\n},"m":{\n'+w(a['m'])+'\n},"z":{\n'+w(a['z'])+'\n}}\n'); json.load(open(sys.argv[3]))
