#!/usr/bin/env python3
"""Mapa stron tomu III (układ trawienny): python3 -I pmap3.py  -> ocr_traw/pmap.json {plik: [lewa, prawa]}"""
import re, os, json
D = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'ocr_traw')
m = {}
for f in range(1, 193):
    p = os.path.join(D, '%d.txt' % f)
    if not os.path.exists(p): continue
    nums = []
    for line in open(p, encoding='utf-8', errors='replace'):
        s = line.strip()
        a = re.match(r'^(\d{1,3})\b.{0,12}Układ trawienny', s)
        if a: nums.append(('L', int(a.group(1))))
        b = re.match(r'^[A-ZĄĆĘŁŃÓŚŹŻ][A-Za-ząćęłńóśźżĄĆĘŁŃÓŚŹŻ ,]{3,60} (\d{2,3})$', s)
        if b: nums.append(('R', int(b.group(1))))
    m[f] = nums
json.dump(m, open(os.path.join(D, 'pmap_raw.json'), 'w'))
for f in sorted(m):
    print(f, m[f])
