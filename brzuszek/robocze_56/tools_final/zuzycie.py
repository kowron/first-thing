import json,sys,glob,os,re
B='/root/.claude/projects/-home-user-first-thing/f9c369d3-832e-5dc9-8ce4-bfd3ababbba8/subagents/workflows/'
W={'opus':(5,25),'sonnet':(3,15)}
tot=0
for wf in sys.argv[1:]:
    L={};R=set()
    for l in open(B+wf+'/journal.jsonl'):
        d=json.loads(l)
        if d['type']=='started': L[d['agentId']]=d.get('label')
        if d['type']=='result': R.add(d['agentId'])
    sub=0
    for f in sorted(glob.glob(B+wf+'/agent-*.jsonl')):
        a=re.search(r'agent-(\w+)\.jsonl',f).group(1); seen={}; m='opus'
        for l in open(f,encoding='utf-8'):
            try: d=json.loads(l)
            except: continue
            msg=d.get('message') if isinstance(d.get('message'),dict) else None
            if msg and msg.get('usage') and msg.get('id'): seen[msg['id']]=msg['usage']; m='sonnet' if 'sonnet' in str(msg.get('model')) else 'opus'
        i=sum(u.get('input_tokens',0) for u in seen.values()); cr=sum(u.get('cache_read_input_tokens',0) for u in seen.values()); cw=sum(u.get('cache_creation_input_tokens',0) for u in seen.values()); o=sum(u.get('output_tokens',0) for u in seen.values())
        pi,po=W[m]; c=(i*pi+cw*pi*1.25+cr*pi*.1+o*po)/1e6; sub+=c
        if c>.3: print('%-44s %s tury %3d | wyjście %6dk | zapis %5dk | odczyt %6dk | ~%.1f j.'%((L.get(a) or a)[:44],'✓' if a in R else '…',len(seen),o//1000,cw//1000,cr//1000,c))
    print('== %s razem ~%.0f j.'%(wf,sub)); tot+=sub
print('RAZEM ~%.0f jednostek (umownie)'%tot)
