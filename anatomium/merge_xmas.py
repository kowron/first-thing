# Scala części agentów MX w jedną stronę: final_base.html + parts/art-*.svg + parts/cards-motion.css + parts/motion.js
import re, sys, os
MX = os.path.dirname(os.path.abspath(__file__))
out = sys.argv[1] if len(sys.argv) > 1 else os.path.join(MX, 'merged.html')
s = open(os.path.join(MX, 'final_base.html'), encoding='utf-8').read()
for k in ['tulow', 'czaszka', 'serce', 'brzuszek']:
    p = os.path.join(MX, 'parts', 'art-%s.svg' % k)
    if not os.path.exists(p): print('brak', p); continue
    svg = open(p, encoding='utf-8').read().strip()
    m = re.search(r'(<template id="art-%s"[^>]*>)(.*?)(</template>)' % k, s, re.S)
    assert m, k
    s = s[:m.start(2)] + svg + s[m.end(2):]
css = os.path.join(MX, 'parts', 'cards-motion.css')
if os.path.exists(css):
    i = s.index('</style>')
    s = s[:i] + '\n/* --- karty i ruch (agent 6) --- */\n' + open(css, encoding='utf-8').read() + '\n' + s[i:]
js = os.path.join(MX, 'parts', 'motion.js')
if os.path.exists(js):
    s = s.rstrip() + '\n<script>\n' + open(js, encoding='utf-8').read() + '\n</script>\n'
open(out, 'w', encoding='utf-8').write(s)
print('zapisano', out, len(s))
