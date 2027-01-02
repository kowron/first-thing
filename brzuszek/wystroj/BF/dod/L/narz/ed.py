"""python3 narz/ed.py plik_ze_zmianami.py – podmiany w źródłach; plik: lista Z=[('src/x.js',[(stare,nowe),…]),…]; każde stare musi wystąpić dokładnie raz"""
import sys, os, runpy
D = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
Z = runpy.run_path(sys.argv[1])['Z']
W = {}
for p, S in Z:
    s = W.get(p) or open(D + '/' + p, encoding='utf8').read()
    for a, b in S:
        if s.count(a) != 1: sys.exit('%s: %d razy: %s' % (p, s.count(a), a[:120]))
        s = s.replace(a, b)
    W[p] = s
for p, s in W.items(): open(D + '/' + p, 'w', encoding='utf8').write(s)
print('zmienione:', ', '.join(W))
