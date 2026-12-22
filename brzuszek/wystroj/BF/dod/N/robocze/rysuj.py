"""python3 rysuj.py nazwa,nazwa|all -> robocze/proba.json (dopisuje) i wypisuje wagę"""
import sys, os, json, time, importlib
H = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, H)
mods = ['n_motywy', 'n_motywy2', 'n_motywy3']; A = {}
for m in mods:
    if os.path.exists(H + '/' + m + '.py'): A.update(importlib.import_module(m).ALL)
f = H + '/proba.json'; D = json.load(open(f)) if os.path.exists(f) else {}
for n in (list(A) if sys.argv[1] == 'all' else sys.argv[1].split(',')):
    t = time.time(); d = A[n]().data(10); d = {'b': d['b'], 'L': [[l[0], l[1], l[2]] + ([l[3]] if l[3] else []) for l in d['L']]}; D[n] = d
    print('%-14s %6d B  %2d warstw %s %.1fs' % (n, len(json.dumps(d, separators=(',', ':'))), len(d['L']), d['b'], time.time() - t))
json.dump(D, open(f, 'w'), separators=(',', ':'))
