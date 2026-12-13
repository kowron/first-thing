#!/usr/bin/env python3
"""Brzuszek, paleta 3 (zielona): kość słoniowa, zieleń sosnowa jako akcent, światy stonowane. Zamienia wartości palety 2 (petrol)
   w tools/template.html. Jednorazowe: python3 -I work/retheme3.py (kopia sprzed zmiany: work/template.pre_theme3.html)."""
import re, os, sys, shutil
B = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
p = os.path.join(B, 'tools', 'template.html'); bak = os.path.join(B, 'work', 'template.pre_theme3.html')
if os.path.exists(bak): sys.exit('już wykonane (jest kopia template.pre_theme3.html)')
shutil.copy(p, bak)
t = open(p, encoding='utf-8').read()
HEX = {
 # m: petrol -> sosnowa zieleń
 '#1e6377': '#2c6a55', '#86b4c1': '#8fb8a4', '#e0edf0': '#e1ede3', '#144858': '#1a4537', '#2b7b91': '#2f705a',
 # s: stalowy błękit -> morska szałwia
 '#4a6a94': '#3d7a80', '#95acca': '#8fbcc0', '#e3eaf3': '#dfeeed', '#2f4868': '#26565b', '#42608a': '#357077', '#53719b': '#44848b',
 # podstawa
 '#f4efe3': '#f2efe1', '#fffcf5': '#fdfbf2', '#20282c': '#1b2520', '#59605f': '#55605a', '#666c6a': '#636d66',
 '#e8dfcf': '#e2dfcc', '#d9cdb8': '#d0ccb4', '#1b566b': '#1e5a45', '#2f7f95': '#3a7d66',
 # „umiem”: zieleń liścia (żółtsza i jaśniejsza od sosnowej marki)
 '#257a4e': '#2f7d32', '#dcf1e3': '#e2f0d6', '#62b184': '#74b868', '#2f8a5a': '#3a8f3c', '#74c493': '#86c57a',
}
RGB = {'36,44,46': '28,42,34', '255,252,245': '253,251,242', '217,205,184': '208,204,180', '244,239,227': '242,239,225',
       '250,246,237': '249,247,238', '232,223,207': '226,223,204', '20,72,88': '26,69,55'}
BG = {'m': ('#d2e4d3', '#efe3bd', '#e2e6d2'), 's': ('#cfe4e1', '#f0e2c4', '#dde6d8')}
figline = re.search(r'^.*--fig-art:.*$', t, re.M).group(0); t = t.replace(figline, '\x00FIG\x00')
miss = [o for o in HEX if not re.search(re.escape(o) + r'\b', t, re.I)]
for o, n in HEX.items(): t = re.sub(re.escape(o) + r'\b', '\x01' + n[1:], t, flags=re.I)
t = t.replace('\x01', '#')
# przycisk marki: osobny, ciemniejszy od --tis
t = t.replace('--btn:#2c6a55; --btn2:#2f705a;', '--btn:#235a47; --btn2:#2f705a;')
for k, (a, b, c) in BG.items():
    pat = re.compile(r'(<div class="w w-%s"><i class="b b1" style="--c:)#[0-9a-f]{6}("></i><i class="b b2" style="--c:)#[0-9a-f]{6}("></i><i class="b b3" style="--c:)#[0-9a-f]{6}' % k)
    if not pat.search(t): sys.exit('bg %s' % k)
    t = pat.sub(lambda m: m.group(1) + a + m.group(2) + b + m.group(3) + c, t)
for o, n in RGB.items(): t = re.sub(r'(rgba?\()' + re.escape(o) + r'\b', lambda m: m.group(1) + n, t)
t = t.replace('\x00FIG\x00', figline)
t = t.replace('Ciepły krem, „morski atrament” jako akcent;', 'Kość słoniowa, zieleń sosnowa jako akcent, mosiądz w ornamentach;')
t = t.replace('(m morski, t terakota, k ochra, p oliwka, s stalowy błękit, w wino). Łacina kursywą Fraunces w kolorze atramentu.', '(m sosnowy, t terakota, k ochra, p oliwka, s morska szałwia, w wino). Łacina kursywą Fraunces w kolorze ciemnej zieleni.')
open(p, 'w', encoding='utf-8').write(t)
print('ok; not found:', miss, '| btn:', '--btn:#235a47' in t)
