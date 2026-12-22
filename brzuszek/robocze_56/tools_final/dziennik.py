# Wyciąga z zapisu przerwanego agenta krótki dziennik: co mówił, jakie polecenia uruchamiał, jakie pliki pisał, co mu wychodziło.
#   python3 dziennik.py WF AGENT_ID WYJSCIE.md [maks. znaków wyniku]
import json, sys, re, glob
B = '/root/.claude/projects/-home-user-first-thing/f9c369d3-832e-5dc9-8ce4-bfd3ababbba8/subagents/workflows/'
wf, ag, out = sys.argv[1:4]; MR = int(sys.argv[4]) if len(sys.argv) > 4 else 260
o = []; n = 0; last = None
def cut(s, k): s = re.sub(r'\s+', ' ', str(s)).strip(); return s if len(s) <= k else s[:k] + ' …[+%d zn.]' % (len(s) - k)
for l in open(B + wf + '/agent-' + ag + '.jsonl', encoding='utf-8'):
    try: d = json.loads(l)
    except Exception: continue
    m = d.get('message') if isinstance(d.get('message'), dict) else None
    if not m: continue
    c = m.get('content'); t = (d.get('timestamp') or '')[11:16]
    if d.get('type') == 'assistant':
        if isinstance(c, str): c = [{'type': 'text', 'text': c}]
        for x in c or []:
            if x.get('type') == 'text' and x['text'].strip(): o.append('\n**[%s] %s**' % (t, x['text'].strip()[:1800]))
            elif x.get('type') == 'tool_use':
                n += 1; i = x.get('input') or {}; nm = x['name']
                if nm == 'Bash': o.append('- [%s] Bash (%s): `%s`' % (t, i.get('description', ''), cut(i.get('command', ''), 420)))
                elif nm in ('Write', 'Edit'): o.append('- [%s] %s %s (%d zn.)' % (t, nm, i.get('file_path', ''), len(i.get('content') or i.get('new_string') or '')))
                elif nm == 'Read': o.append('- [%s] Read %s%s' % (t, i.get('file_path', ''), (' od %s' % i['offset']) if i.get('offset') else ''))
                else: o.append('- [%s] %s %s' % (t, nm, cut(json.dumps(i, ensure_ascii=False), 300)))
    elif d.get('type') == 'user' and isinstance(c, list):
        for x in c:
            if x.get('type') == 'tool_result':
                r = x.get('content')
                if isinstance(r, list): r = ' '.join((y.get('text') or '[obraz]') if isinstance(y, dict) else str(y) for y in r)
                r = str(r or '')
                if r.strip() and MR: o.append('    → ' + cut(r, MR))
open(out, 'w', encoding='utf-8').write('\n'.join(o) + '\n')
print(ag, 'narzędzi', n, '| znaków', sum(map(len, o)), '→', out)
