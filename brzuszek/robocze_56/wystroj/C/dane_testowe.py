# identyfikatory pytań i podrozdziałów z gotowej strony -> f/ids.json (do wypełnienia postępu w zrzutach)
import json
s=open('/tmp/claude-0/s/560123589124/scratchpad/brz56/wystroj/C/site/index.html',encoding='utf8').read()
def grab(n):
    i=s.index('var '+n+'=') if ('var '+n+'=') in s else s.index(n+'=');j=s.index('=',i)+1
    return json.JSONDecoder().raw_decode(s[j:].lstrip())[0]
N=grab('NTD');B=grab('BZD');sys_={c['id']:c.get('sys') for c in B['cats']}
json.dump({'q':[[q['id'],q.get('sys') or sys_.get(q['cat'])] for q in B['q']],'ch':[[c['id'],[x['id'] for x in c['secs']]] for c in N['ch']]},open('f/ids.json','w'))
print(len(B['q']),len(N['ch']), B.get('sys'))
