# Rozbija data/bazum_src.md na odp/CXX.md (jednorazowo) i zapisuje kolejność pytań
import re, os, json, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from paczki import P
W = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
s = open(W + '/data/bazum_src.md', encoding='utf-8').read()
i = s.index('\n=== ')
head, body = s[:i].rstrip('\n') + '\n', s[i+1:]
B = re.split(r'^(?==== )', body, flags=re.M)
B = [b for b in B if b.strip()]
D = {re.match(r'=== (\S+)', b).group(1): b.rstrip('\n') + '\n' for b in B}
order = [re.match(r'=== (\S+)', b).group(1) for b in B]
used = [q for p in P.values() for q in p['pytania']]
assert sorted(used) == sorted(order), (set(order) - set(used), set(used) - set(order), len(used), len(set(used)))
open(W + '/odp/_head.md', 'w', encoding='utf-8').write(head)
json.dump(order, open(W + '/odp/_kolejnosc.json', 'w'), ensure_ascii=False)
os.makedirs(W + '/przed/odp', exist_ok=True)
for k, p in P.items():
    t = '\n'.join(D[q] for q in p['pytania'])
    for d in ('/odp/', '/przed/odp/'):
        open(W + d + k + '.md', 'w', encoding='utf-8').write(t)
print(len(order), 'pytań w', len(P), 'paczkach')
