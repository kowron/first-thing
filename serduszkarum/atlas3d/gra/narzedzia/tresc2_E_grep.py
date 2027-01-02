# -*- coding: utf-8 -*-
"""Szukanie fragmentow w junqueira.txt (strona ksiazki = pdf - 11). Uzycie: python3 -I tresc2_E_grep.py regex [maks] [szer]"""
import re, sys
t = open('/tmp/claude-0/s/560123589124/scratchpad/zrodla_dod/junqueira.txt', encoding='utf-8', errors='replace').read().split('\f')
key = sys.argv[1]; maxn = int(sys.argv[2]) if len(sys.argv) > 2 else 8; w = int(sys.argv[3]) if len(sys.argv) > 3 else 350
n = 0
for i, p in enumerate(t):
    s = re.sub(r'\s+', ' ', re.sub(r'[-\u00ad]\n\s*', '', p))
    last = -1
    for m in re.finditer(key, s, re.I):
        a = max(0, m.start() - w // 3)
        if a < last: continue
        print('[s.%d] %s' % (i + 1 - 11, s[a:m.start() + w])); last = m.start() + w; n += 1
        if n >= maxn: sys.exit()
