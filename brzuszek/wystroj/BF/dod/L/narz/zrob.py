"""python3 narz/zrob.py [moduły do przerysowania] – motywy (narz/m_*.py) i źródła z src/ -> ../kod.js, ../styl.css; potem: python3 zloz.py L
   motywy.json to pamięć podręczna w zwykłym zapisie strony (0,1 jednostki); na stronę trafiają w zapisie zwartym (pak.py)."""
import sys, os, json, importlib, re
H = os.path.dirname(os.path.abspath(__file__)); D = os.path.dirname(H); sys.path.insert(0, H); sys.path.insert(0, H + '/../../../gen')
import pak
C = H + '/motywy.json'; Z = json.load(open(C)) if os.path.exists(C) else {}
ALLM = ['m_ustna', 'm_mocz2', 'm_serce', 'm_sloje', 'm_triada'] + [x[:-3] for x in sorted(os.listdir(H)) if x.startswith('ml_') and x.endswith('.py')]
for m in ALLM:
    f = H + '/' + m + '.py'; t = os.path.getmtime(f)
    if m not in sys.argv[1:] and m in Z and Z[m]['t'] >= t: continue
    import stary
    M = importlib.import_module(m); Z[m] = {'t': t, 'P': {}}
    for p in M.pieces():
        d = p.data(10); d.pop('h', None); Z[m]['P'][p.id] = {'b': d['b'], 'L': d['L']}
    print('przerysowane', m, list(Z[m]['P']))
json.dump(Z, open(C, 'w'), separators=(',', ':'))
P = {k: v for m in ALLM for k, v in Z[m]['P'].items()}
W = json.load(open(H + '/../../../proby/wszystko.json'))
q = lambda s: "'" + s + "'"
wl = {'l_' + k: pak.motyw(v) for k, v in P.items()}; wsp = {k: pak.motyw(W[k]) for k in ('cienkie', 'trzustka')}
dane = '{' + ',\n'.join('%s:%s' % (k, q(v)) for k, v in wl.items()) + '}'
# motywy wspólne z dodatkiem N: latki.py wycina ten blok, gdy N też jest w zestawie
wspd = '/*@L-WSPOLNE*/' + ''.join(',%s:%s\n' % (k, q(v)) for k, v in wsp.items()) + '/*@*/'
o = ''.join(open(D + '/src/' + f, encoding='utf8').read().rstrip() + '\n' for f in sorted(os.listdir(D + '/src')) if f.endswith('.js'))
o = o.replace('@@ROZ@@', pak.JS); assert o.count('@@') == 2, 'zostały znaczniki'
o = o.replace('/*@@DANE@@*/{}', dane[:-1] + wspd + '}'); assert '</' + 'script' not in o
open(D + '/kod.js', 'w', encoding='utf8').write(o)
s = ''.join(open(D + '/src/' + f, encoding='utf8').read().rstrip() + '\n' for f in sorted(os.listdir(D + '/src')) if f.endswith('.css'))
if '/*@@KOR(' in s:
    from koronka import ramka
    def kor(m):
        S, w, svg = ramka(*[float(x) for x in m[1].split(',')]); print('koronka', m[1], 'wycinek %g' % S, len(svg)); return 'url("data:image/svg+xml,' + svg + '")'
    s = re.sub(r'/\*@@KOR\(([\d.,]+)\)\*/', kor, s)
open(D + '/styl.css', 'w', encoding='utf8').write(s)
if '-v' in sys.argv: print({k: len(v) for k, v in {**wl, **wsp}.items()})
print('kod.js %.1f KB (motywy %.1f + wspólne z N %.1f), styl.css %.1f KB' % (len(o.encode()) / 1024, sum(map(len, wl.values())) / 1024, sum(map(len, wsp.values())) / 1024, len(s.encode()) / 1024))
