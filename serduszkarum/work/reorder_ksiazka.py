"""Serduszkarum: pytania w rozdziałach wg kolejności w książce; analogiczne wplecione w rozdziały; 3 pytania usunięte."""
import re, sys
P = 'data/bazum_src.md'
s = open(P, encoding='utf-8').read()
lines = s.split('\n')
first = next(i for i, l in enumerate(lines) if l.startswith('=== '))
head = lines[:first]
blocks = []
cur = None
for l in lines[first:]:
    if l.startswith('=== '):
        cur = [l]; blocks.append(cur)
    else:
        cur.append(l)
def tidy(b):
    while b and (not b[-1].strip() or re.match(r'^# ', b[-1])): b.pop()
    return b
blocks = [tidy(b) for b in blocks]
DROP = {'a-chlonka-krtani', 'a-chlonka-pluc', 'a-blona-sluzowa-krtani'}
MOVE = {'a-prawa-komora': 'serce', 'a-lewa-komora': 'serce', 'a-serce-zewn': 'serce', 'a-zyla-wrotna': 'zyly',
        'a-t-biodrowa-wewn': 'aorta',
        'a-przegroda-nosa': 'nos', 'a-chrzastki-nosa': 'nos', 'a-blona-sluzowa-nosa': 'nos', 'a-nos-zewn': 'nos',
        'a-chrz-tarczowata': 'krtan', 'a-chrz-nalewkowata': 'krtan', 'a-polaczenia-krtani': 'krtan', 'a-rozwieracz': 'krtan',
        'a-naglosnia': 'krtan', 'a-tchawica': 'tchawica', 'a-drzewo-oskrzelowe': 'tchawica',
        'a-pluco-zewn': 'pluca', 'a-pluco-prawe-lewe': 'pluca', 'a-pecherzyk': 'pluca', 'a-opl-plucna': 'oplucna'}
out = []
for b in blocks:
    i = b[0][4:].strip()
    if i in DROP: continue
    if i in MOVE:
        k = next(j for j, l in enumerate(b) if l.startswith('cat: '))
        assert b[k].strip() in ('cat: analog-krw', 'cat: analog-odd'), (i, b[k])
        b[k] = 'cat: ' + MOVE[i]
    out.append(b)
left = [b[0] for b in out if any(l.strip() in ('cat: analog-krw', 'cat: analog-odd') for l in b)]
if left: sys.exit('analogiczne bez rozdziału: %s' % left)
H = [l for l in head if not re.match(r'^@cat analog-', l)]
H = [re.sub(r', analog-(krw|odd)', '', l) if l.startswith(('@sys', '@vol')) else l for l in H]
while H and not H[-1].strip(): H.pop()
if not any(l.startswith('@sort') for l in H):
    k = max(j for j, l in enumerate(H) if l.startswith('@'))
    H.insert(k + 1, '@sort file')
CATS = [re.match(r'^@cat (\S+)', l).group(1) for l in H if l.startswith('@cat ')]
SYS = {'krw': 'UKŁAD KRWIONOŚNY', 'odd': 'UKŁAD ODDECHOWY'}
def page(b):
    r = next((l for l in b if l.startswith('read: ')), '')
    m = re.search(r'\d+', r)
    return int(m.group()) if m else 99999
def cat(b): return next(l[5:].strip() for l in b if l.startswith('cat: '))
order = sorted(range(len(out)), key=lambda j: (CATS.index(cat(out[j])), page(out[j]), j))
N = H + ['']
prev = None
for j in order:
    c = cat(out[j])
    if c != prev:
        N += ['', '# ---- ' + c + ' ----']
        prev = c
    N += [''] + out[j]
open(P, 'w', encoding='utf-8').write('\n'.join(N) + '\n')
for c in CATS:
    print(c, ':', ' '.join('%s(%d)' % (out[j][0][4:], page(out[j])) for j in order if cat(out[j]) == c))
print('pytań:', len(out))
