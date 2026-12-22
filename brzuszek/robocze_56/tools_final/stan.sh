#!/bin/bash
# stan przebiegów: ile agentów zaczęło/skończyło
B=/root/.claude/projects/-home-user-first-thing/f9c369d3-832e-5dc9-8ce4-bfd3ababbba8/subagents/workflows
for w in "$@"; do python3 - "$B/$w/journal.jsonl" "$w" <<'P'
import json,sys
S={};R={}
for l in open(sys.argv[1]):
    d=json.loads(l)
    if d['type']=='started': S[d['agentId']]=d.get('label')
    elif d['type']=='result': R[d['agentId']]=d
    elif d['type'] not in('launched',): R.setdefault(d.get('agentId'),d)
print(sys.argv[2],'| zaczęte',len(S),'| skończone',len(R))
print('   gotowe:',', '.join(str(S.get(a)) for a in R)[:900])
print('   w toku:',', '.join(str(S[a]) for a in S if a not in R)[:900])
P
done
