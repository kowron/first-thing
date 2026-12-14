"""Skleja data/bazum_src.md z nagłówka (work/bazum_head.md) i MOICH odpowiedzi work/moje/*.md; doczepia żarty z work/zarty.json."""
import json, os, re, sys, glob
out = open('work/bazum_head.md', encoding='utf-8').read().rstrip('\n') + '\n'
L = []
for p in sorted(glob.glob('work/moje/*.md')):
    t = open(p, encoding='utf-8').read().strip('\n').split('\n')
    t = t[next(i for i, l in enumerate(t) if l.startswith('=== ')):]
    bad = [l for l in t if l.startswith('=== ') and not re.match(r'^=== [a-z0-9-]+$', l)]
    if bad: sys.exit('zły nagłówek pytania w %s: %s' % (p, bad[:2]))
    L += ['', '# --- %s' % os.path.basename(p)] + t
# pytania jeszcze nienapisane przeze mnie: wersje robocze (pisane przez agenta) z wyraźną adnotacją; zastępowane po tytule
def blocks(lines):
    B = []; cur = None
    for l in lines:
        if l.startswith('=== '): cur = [l]; B.append(cur)
        elif cur is not None: cur.append(l)
    return B
def title(b): return next(l[3:].strip() for l in b if l.startswith('t: '))
mine = blocks(L); mt = {title(b) for b in mine}; mi = {b[0] for b in mine}
ROB = 'Wersja robocza – ta odpowiedź będzie zastąpiona nową.'
nrob = 0
for src in ('work/bazum_pok.md', 'work/bazum_mp.md'):
    if not os.path.exists(src) or '--bez-roboczych' in sys.argv: continue
    for b in blocks(open(src, encoding='utf-8').read().strip('\n').split('\n')):
        if title(b) in mt: continue
        if b[0] in mi: b[0] = b[0] + '-rob'
        k = next((i for i, l in enumerate(b) if l.startswith('note: ')), None)
        if k is None:
            j = max(i for i, l in enumerate(b) if re.match(r'^(t|cat|pri|grp|read|en): ', l)); b.insert(j + 1, 'note: ' + ROB)
        else: b[k] = b[k] + ' ' + ROB
        L += [''] + b; nrob += 1
ids = [l[4:] for l in L if l.startswith('=== ')]
dup = {i for i in ids if ids.count(i) > 1}
if dup: sys.exit('powtórzone id: %s' % sorted(dup))
Z = json.load(open('work/zarty.json', encoding='utf-8')) if os.path.exists('work/zarty.json') else []
cur = None; done = set(); N = []
for l in L:
    N.append(l)
    if l.startswith('=== '): cur = l[4:]
    for k, z in enumerate(Z):
        if k not in done and z['q'] == cur and l.startswith(z['after']): N.append(z['line']); done.add(k)
miss = [z['q'] for k, z in enumerate(Z) if k not in done and z['q'] in ids]
open('data/bazum_src.md', 'w', encoding='utf-8').write(out + '\n'.join(N) + '\n')
print('moje:', len(mine), '| robocze:', nrob, '| pytań:', len(ids), '| żarty wstawione:', len(done), '| żarty bez kotwicy (pytanie jest, tekst inny):', miss)
