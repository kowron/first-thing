#!/usr/bin/env python3
"""python3 A/lib/sprawdz.py <tablica>[.zyly|.odd] [--bez-przegladarki] – kontrola tablicy (tętnice / żyły / oddechowy). Kod 0 = bez błędów.
Nowe tablice żył i oddechowe mają tylko plik .zyly.json / .odd.json – wystarczy sama nazwa (zatoki, nos)."""
import json, os, sys, subprocess, math
A = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); sys.path.insert(0, A+'/lib')
from atlaslib import drzewo
pl = sys.argv[1]; bl, uw = [], []
if '.' not in pl and not os.path.exists('%s/tablice/%s.json' % (A, pl)): pl = next((pl+k for k in ('.zyly', '.odd') if os.path.exists('%s/tablice/%s%s.json' % (A, pl, k))), pl)
t = pl.split('.')[0]; U = {'zyly': 'z', 'odd': 'o'}.get(pl.partition('.')[2], 't')
T = json.load(open('%s/tablice/%s.json' % (A, pl))); D = drzewo(); sp = json.load(open(A+'/tablice/spis.json'))
bl += json.load(open('%s/tablice/%s.bledy.json' % (A, pl)))
if T['id'] != t: bl.append('id w pliku: '+T['id'])
if t not in sp['tablice'] and t != 'wzor': bl.append('tablicy nie ma w spis.json')
KSZ = T.get('obsz', [])+T.get('lin', [])+T.get('pkt', []); ZE = T.get('zest', {})
jest = {n['id'] for n in T['nacz']+KSZ}; wlasne = {n['id'] for n in T['nacz']+KSZ if not n.get('t')}
for i in sorted(jest): i in D or bl.append('nieznane id: '+i)
if U == 'z':
    for i in sorted(wlasne):
        if i in D and D[i]['ukl'] == 't': bl.append(i+': tętnica w pliku żył musi mieć tlo=True (powtórzenie)')
def ma(i): return i in jest or any(ma(c) for c in ZE.get(i, [])) or (U == 'o' and any(ma(c) for c in D[i]['c']))      # rodzic narysowanych części = ich suma
jest = {i for i in D if ma(i)}
for i, b in sorted(sp['id'].items()):
    if b == t and D[i]['ukl'] == U and i not in jest and i not in sp.get('grupy', []): bl.append('przypisane tej tablicy, a nienarysowane: '+i)
pod = {p['id'] for p in T['podp']}
for i in sorted(wlasne-pod): uw.append('bez podpisu: '+i)
N = T['nacz']
def blisko(n, m):
    q = m['os']; d = 1e9
    for i in range(0, len(q)-3, 2):
        ax, ay, bx, by = q[i], q[i+1], q[i+2]-q[i], q[i+3]-q[i+1]; l = bx*bx+by*by or 1
        u = max(0, min(1, ((n[0]-ax)*bx+(n[1]-ay)*by)/l)); d = min(d, math.hypot(n[0]-ax-bx*u, n[1]-ay-by*u))
    return d
for n in N:
    o = n['os']; nm = n['id']
    if 'od' in n:
        if blisko(o[:2], N[n['od'][0]]) > 1.5: bl.append(nm+': początek nie leży na pniu '+N[n['od'][0]]['id'])
        r = N[n['od'][0]]
        if r['z'] != n['z'] and r['id'] != nm: uw.append('%s (z=%s) odchodzi od %s (z=%s): sprawdź na zrzucie, czy połączenie jest gładkie' % (nm, n['z'], r['id'], r['z']))
        x = r['id']; prz = set(D[nm].get('zesp', [])) if nm in D else set(); y = D.get(nm, {}).get('rodzic')
        while y: prz.add(y); y = D[y]['rodzic']
        if x != nm and x not in prz: uw.append('%s %s %s, w danych %s – zgodne z Bochenkiem?' % (nm, 'uchodzi na rysunku do' if n.get('u') == 'v' else 'odchodzi na rysunku od', x, D.get(nm, {}).get('rodzic')))
    for i in range(0, len(o), 2):
        if not (-3 <= o[i] <= 1003 and -3 <= o[i+1] <= T['h']+3):
            bl.append('%s wychodzi poza tablicę w (%d, %d) – zakończ przed brzegiem (koniec/poczatek=\'przeciety\') i dodaj przejście' % (nm, o[i], o[i+1])); break
for p in T['przej']:
    if p['t'] not in sp['tablice']: bl.append('przejście do nieznanej tablicy '+p['t'])
    if p['id'] not in D: bl.append('przejście: nieznane id '+p['id'])
kB = lambda f: os.path.getsize(A+'/tablice/'+f)/1024
for o in KSZ:
    if o.get('d') and o['a']*(1 if o.get('p', 1) < 3 else 9) < 30: uw.append('bardzo mały obszar (%d jedn.²): %s – poszerz (r=) albo daj znak()' % (o['a'], o['id']))
    if o.get('w') and o['w'] not in {w['id'] for w in T['widoki']}: bl.append('%s: nieznane ujęcie %s' % (o['id'], o['w']))
if len(T['widoki']) > 1:
    for o in KSZ:
        if not o.get('w'): uw.append(o['id']+': brak w= (ujęcie)'); break
for f, m in ((T['tlo'][1], 250), (T['tlo'][0], 115), (pl+'.json', 80)):
    if not os.path.exists(A+'/tablice/'+f): bl.append('brak pliku '+f); continue
    if kB(f) > m: bl.append('%s waży %.0f KB (limit %d)' % (f, kB(f), m))
if '--bez-przegladarki' not in sys.argv:
    r = subprocess.run(['node', A+'/lib/kontrola.js', pl], capture_output=True, text=True)
    try:
        for w in json.loads(r.stdout): (bl if w[0] == 'B' else uw).append(w[1])
    except Exception: bl.append('kontrola w przeglądarce: '+(r.stderr or r.stdout)[-400:])
print('%s: naczyń %d, obszarów/linii/punktów %d (id %d), podpisów %d, napisów tła %d, przejść %d; podkład %.0f KB, dane %.0f KB' % (pl, len(N), len(KSZ), len(wlasne), len(T['podp']), len(T['tlop']), len(T['przej']), kB(T['tlo'][1]) if os.path.exists(A+'/tablice/'+T['tlo'][1]) else 0, kB(pl+'.json')))
for x in uw: print('  uwaga:', x)
for x in bl: print('  BŁĄD:', x)
print('BŁĘDÓW: %d, uwag: %d' % (len(bl), len(uw))); sys.exit(bool(bl))
