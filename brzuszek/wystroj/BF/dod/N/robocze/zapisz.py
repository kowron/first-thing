"""python3 zapisz.py [nazwa,…]  -> ../motywy.json: motywy z listy (bez argumentu: lista z motywy_lista.txt), prosto z generatora"""
import sys, os, json, importlib
H = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, H); A = {}
for m in ('n_motywy', 'n_motywy2', 'n_motywy3'):
    if os.path.exists(H + '/' + m + '.py'): A.update(importlib.import_module(m).ALL)
L = sys.argv[1].split(',') if len(sys.argv) > 1 else open(H + '/motywy_lista.txt', encoding='utf8').read().split()
out = {}
for n in L:
    d = A[n]().data(10); out[n] = {'b': d['b'], 'L': [[l[0], l[1], l[2]] + ([l[3]] if l[3] else []) for l in d['L']]}
f = H + '/../motywy.json'; json.dump(out, open(f, 'w'), separators=(',', ':')); print(len(out), 'motywów,', os.path.getsize(f) // 1024, 'KB:', ' '.join('%s %.1f' % (k, len(json.dumps(v, separators=(',', ':'))) / 1024) for k, v in out.items()))
