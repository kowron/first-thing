# Składa index.html: szablon + styl + skrypty + narysowane części (czesci/). Uruchamiać w src/: ./venv/bin/python zloz.py
import re, os, base64, urllib.parse
R = lambda p: open(p, encoding='utf-8').read()
OLD = R('../index_przed.html').split('\n')
def jest(p, alt=''): return R(p) if os.path.exists(p) else alt
mini = lambda s: re.sub(r'\s*\n\s*', '\n', re.sub(r'/\*.*?\*/', '', s, flags=re.S)).strip()

# --- nagłówek dokumentu: wiersze bez zmian, prócz opisu do wyszukiwarki
head = '\n'.join(OLD[:7]); OPIS = R('opis_meta.txt').strip()
head, n = re.subn(r'(<meta name="claude:search" content=")[^"]*(">)', lambda m: m.group(1)+OPIS+m.group(2), head); assert n == 1

# --- skrypt: tablica działów, język nazw i trasy przepisane z obecnej strony co do znaku
src = '\n'.join(OLD); cut = lambda a, b: src[src.index(a):src.index(b)]
JS = R('skrypt.js').replace('@@DZIALY@@', cut("const D=[", "const HOME=").rstrip()).replace('@@JEZYK_I_TRASY@@', cut("// Język nazw: jeden dla całego Ciałka", "\n}\n</script>\n<script>").rstrip())

# --- motywy
kol = {}
for l in R('kolory.txt').splitlines():
    l = l.split('//')[0].strip()
    if not l: continue
    k, a, b = [x.strip() for x in l.split('|')]; kol[k] = (a, b)
JASNY = ''.join(f'--{k}:{a};' for k, (a, b) in kol.items()); CIEMNY = ''.join(f'--{k}:{b};' for k, (a, b) in kol.items() if a != b)

# --- kafelek kropek do tła karty
import kropki
tile = f'<svg xmlns="http://www.w3.org/2000/svg" width="40" height="40">{kropki.dots(kropki.tile(40, 3.0, 2), "#050a26", 1.1, .5)}</svg>'
KCSS = 'data:image/svg+xml,'+urllib.parse.quote(tile, safe=" ='/:.-,()")
KCSS = KCSS.replace('"', "'")

# noc: te same obrazki w wersji nocnej (motyw systemu albo wymuszony)
def noc(q):
    s = lambda sel, im: f'{q}{sel}{{background-image:url(img/{im}-noc.webp)}}'
    sz = s('.gory', 'gory')+s('.tlo', 'tlo')+s('.sw', 'swierk'); t = s('.gory', 'gory-tel')+s('.tlo', 'tlo-tel')
    return sz, t
A, At = noc(':root:not([data-theme=light]) '); B_, Bt = noc(':root[data-theme=dark] ')
NOC = f'@media(prefers-color-scheme:dark){{{A}}}{B_}@media(prefers-color-scheme:dark) and (max-width:699.98px){{{At}}}@media(max-width:699.98px){{{Bt}}}'
# kafelki śniegu
import random
def snieg(W, H, n, a, b, seed):
    r = random.Random(seed); h = ''
    for i in range(n):
        x, y, s, o = r.uniform(8, W-8), r.uniform(8, H-8), r.uniform(a, b), r.uniform(.45, .85); h += f'<circle cx="{x:.0f}" cy="{y:.0f}" r="{s:.1f}" fill="url(#a)" opacity="{o:.2f}"/>'
    s = f'<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{H}"><radialGradient id="a"><stop offset=".4" stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>{h}</svg>'
    return 'data:image/svg+xml,'+urllib.parse.quote(s, safe=" ='/:.-,()").replace('"', "%27").replace('%22', "%27")
css = R('styl.css')
for k, v in {'JASNY': JASNY, 'CIEMNY': CIEMNY, 'KROPKI_CSS': KCSS.replace("'", '%27'), 'CSS_NIEBO': jest('niebo.css').replace('@@SNIEG1@@', snieg(620, 480, 15, 1.4, 2.6, 5)).replace('@@SNIEG2@@', snieg(760, 620, 12, 2.2, 3.8, 9)), 'CSS_PEJZAZ': jest('pejzaz.css').replace('@@ZORZA@@', jest('zorza.css')).replace('@@NOC@@', NOC), 'CSS_NIESPODZIANKI': jest('niespodzianki.css')}.items(): css = css.replace(f'@@{k}@@', v)

ART = ['konczyny', 'tulow', 'czaszka', 'serce', 'brzuszek']
fix = lambda s: s.replace('<svg viewBox', '<svg focusable="false" viewBox')
# nieruchoma część ilustracji to obrazek (img/art-*.webp, z obrazy.js); w SVG zostają tylko części ruchome
def ruchome(a):
    s = fix(R(f"czesci/art_{a}.svg")); cz = re.findall(r'<svg [^>]*class="[^"]+"[^>]*>.*?</svg>', s, re.S); ids = set(re.findall(r'(?:url\(#|href="#)([\w-]+)', ''.join(cz)))-set(re.findall(r'\bid="([^"]+)"', ''.join(cz)))
    d = ''; todo = list(ids); mam = set()
    while todo:
        i = todo.pop()
        if i in mam or i.startswith('k') and len(i) == 2: continue
        mam.add(i); m = re.search(r'<(\w+)\b[^>]*\bid="'+i+r'"[^>]*?(?:/>|>.*?</\1>)', s, re.S); assert m, (a, i); d += m.group(0); todo += re.findall(r'(?:url\(#|href="#)([\w-]+)', m.group(0))
    return (f'<svg width="0" height="0" focusable="false"><defs>{d}</defs></svg>' if d else '')+''.join(cz)
SZ = '\n'.join(f'<template id="art-{a}"><span class="rys"><img src="img/art-{a}.webp" width="720" height="1272" alt="" decoding="sync" draggable="false">{ruchome(a)}</span></template>' for a in ART)
# nieużywane definicje wypadają z pliku
def bez(s, *ids):
    for i in ids: s = re.sub(r'<(linearGradient|radialGradient|pattern|clipPath|g|path|mask)( [^>]*)?\bid="'+i+r'"[^>]*?(/>|>.*?</\1>)', '', s, count=1, flags=re.S)
    return s
tr = R('tresc.html')
for k, v in {'KROPKI': bez(R('czesci/kropki.svg'), 'kW', 'kA'), 'DEFS_WSPOLNE': jest('czesci/defs.svg'), 'NAPIS': R('czesci/napis.svg'), 'NIEBO': jest('czesci/niebo.html'), 'GWIAZDA': jest('czesci/gwiazda.html'),
             'PEJZAZ': jest('czesci/pejzaz.html'), 'NAKLADKI': jest('czesci/nakladki.html'), 'SZABLONY': SZ}.items(): tr = tr.replace(f'@@{k}@@', v)
import re as _re
KO = _re.search(r"KOSC = '([^']+)'", R('pejzaz.py')).group(1); SE = _re.search(r"SERCE = '([^']+)'", R('pejzaz.py')).group(1); sk = lambda s: _re.sub(r'(\.\d*?[1-9])0+(?=\D)', r'\1', s)
RJ = R('ruch.js')
for k, v in {'ULOZ': jest('uloz.txt').strip(), 'NIEBO_JS': jest('niebo.js').strip(), 'NIESPODZIANKI_JS': jest('niespodzianki.js').strip().replace('@@KOSC@@', sk(KO)).replace('@@SERCE@@', sk(SE))}.items(): RJ = RJ.replace(f'@@{k}@@', v)
html = f'{head}\n<style>\n{mini(css)}\n</style>\n\n{tr}\n<script>\n{JS.strip()}\n</script>\n<script>\n{RJ.strip()}\n</script>\n'
html += '\n</body></html>'
zost = re.findall(r'@@\w+@@', html); assert not zost, zost
open('../index.html', 'w', encoding='utf-8').write(html)
czesc = dict(ilustracje=len(SZ.encode()), css=len(mini(css).encode()), skrypty=len(JS.encode())+len(RJ.encode()), napis=len(R('czesci/napis.svg').encode()), pejzaz=len(jest('czesci/pejzaz.html').encode()), niebo=len(jest('czesci/niebo.html').encode()))
print('index.html', len(html.encode()), 'B', czesc)
