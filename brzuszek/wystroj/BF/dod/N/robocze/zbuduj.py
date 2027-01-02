"""składa ../kod.js i ../styl.css z części źródłowych: python3 zbuduj.py"""
import sys, os, json, importlib
H = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, H); import pak
A = {}
for m in ('n_motywy', 'n_motywy2', 'n_motywy3'):
    if os.path.exists(H + '/' + m + '.py'): A.update(importlib.import_module(m).ALL)
L = open(H + '/pakuj_lista.txt', encoding='utf8').read().split(); D = {}
C = H + '/_pak.json'; Z = json.load(open(C)) if os.path.exists(C) else {}
src = {m: os.path.getmtime(H + '/' + m + '.py') for m in ('n_motywy', 'n_motywy2', 'n_motywy3', 'n_wspolne', 'pak')}
for n in L:
    key = str(max(src.values()))
    if n in Z and Z[n][0] == key: D[n] = Z[n][1]; continue
    D[n] = pak.motyw(A[n]().data(5)); Z[n] = [key, D[n]]
json.dump(Z, open(C, 'w'))
q = lambda s: "'" + s + "'"
dane = '{' + ',\n    '.join('%s:%s' % (k, q(v)) for k, v in D.items()) + '}'
o = ''
for f in sorted(x for x in os.listdir(H) if x.startswith('kod_') and x.endswith('.js')): o += open(H + '/' + f, encoding='utf8').read() + '\n'
o = o.replace('@@ROZ@@', pak.JS).replace('/*@@DANE@@*/{}', dane)
assert '</' + 'script' not in o
open(H + '/../kod.js', 'w', encoding='utf8').write(o)
print('kod.js %.1f KB (motywy %.1f KB)' % (len(o.encode()) / 1024, sum(map(len, D.values())) / 1024))
