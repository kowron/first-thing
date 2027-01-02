# Scala odp/*.md w jeden bazum_src.md (kolejność jak dotąd, nowe pytania analogiczne wstawione po wskazanych). Użycie: python3 -I tools/scal.py [plik_wyjściowy]
import re, os, json, sys
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE)
from paczki import P, N
W = os.path.dirname(HERE)
def bloki(fn):
    s = open(fn, encoding='utf-8').read()
    B = [b for b in re.split(r'^(?==== )', s, flags=re.M) if b.startswith('=== ')]
    return [(re.match(r'=== (\S+)', b).group(1), b.rstrip('\n') + '\n') for b in B]
def scal():
    order = json.load(open(W + '/odp/_kolejnosc.json'))
    D = {}
    for k in P:
        for i, b in bloki(W + '/odp/%s.md' % k):
            if i in D: sys.exit('powtórzone id pytania: %s (%s)' % (i, k))
            D[i] = b
    brak = [q for q in order if q not in D]
    if brak: sys.exit('brakuje pytań z bazy: %s' % brak)
    after = {}
    for k in N:
        for nid, *_, po in N[k]:
            if nid in D: after.setdefault(po, []).append(nid)
    out = []
    for q in order:
        out.append(q)
        out += after.pop(q, [])
    rest = [i for i in D if i not in out]
    if rest: sys.exit('pytania spoza planu (dopisz do paczki.py): %s' % rest)
    return open(W + '/odp/_head.md', encoding='utf-8').read() + '\n' + '\n'.join(D[q] for q in out), out
if __name__ == '__main__':
    t, out = scal()
    fn = sys.argv[1] if len(sys.argv) > 1 else W + '/data/bazum_src.md'
    open(fn, 'w', encoding='utf-8').write(t)
    print(len(out), 'pytań ->', fn, '| analogicznych:', sum(1 for i in out if i.startswith('a-')))
