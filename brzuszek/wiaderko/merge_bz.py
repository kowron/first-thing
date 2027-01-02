"""Skleja data/bazum_src.md z nagłówka (work/bazum_head.md) i gotowych części work/bazum_pok.md, work/bazum_mp.md; dopisuje work/en_add_*.json do data/en_terms.json."""
import json, os, re, sys
head = open('work/bazum_head.md', encoding='utf-8').read().rstrip('\n') + '\n'
out = head
for ID, title in (('pok', 'UKŁAD POKARMOWY'), ('mp', 'UKŁAD MOCZOWO-PŁCIOWY')):
    p = 'work/bazum_%s.md' % ID
    if not os.path.exists(p): continue
    t = open(p, encoding='utf-8').read().strip('\n')
    L = t.split('\n'); L = L[next(i for i, l in enumerate(L) if l.startswith('=== ')):]
    assert not any(l.startswith('=== ') and not __import__('re').match(r'^=== [a-z0-9-]+$', l) for l in L), 'zły nagłówek pytania w ' + p
    if ID == 'mp' and os.path.exists('work/zarty.json'):      # żarty użytkownika (max 10): osobna lista, łatwo usunąć
        cur = None; done = set(); Z = json.load(open('work/zarty.json', encoding='utf-8')); N = []
        for l in L:
            N.append(l)
            if l.startswith('=== '): cur = l[4:]
            for k, z in enumerate(Z):
                if k not in done and z['q'] == cur and l.startswith(z['after']):
                    N.append(z['line']); done.add(k)
        if len(done) != len(Z): sys.exit('żarty bez miejsca: %s' % [z['q'] for k, z in enumerate(Z) if k not in done])
        L = N; print('żarty:', len(done))
    t = '\n'.join(L)
    out += '\n# ===================== %s =====================\n' % title + t + '\n'
open('data/bazum_src.md', 'w', encoding='utf-8').write(out)
ep = 'data/en_terms.json'; raw = open(ep, encoding='utf-8').read(); E = json.loads(raw); n0 = len(E); add = 0; diff = []
for ID in ('pok', 'mp'):
    p = 'work/en_add_%s.json' % ID
    if not os.path.exists(p): continue
    for k, v in json.load(open(p, encoding='utf-8')).items():
        if k in E:
            if E[k] != v: diff.append((k, E[k], v))
        else: E[k] = v; add += 1
new = json.dumps(E, ensure_ascii=False)
assert new.startswith(raw.rstrip('\n').rstrip('}')[:2000]), 'format en_terms się zmienił'
open(ep, 'w', encoding='utf-8').write(new + ('\n' if raw.endswith('\n') else ''))
print('pytań:', out.count('\n=== '), '| en_terms:', n0, '+', add, '| konflikty (zostaje stare):', diff[:12])
