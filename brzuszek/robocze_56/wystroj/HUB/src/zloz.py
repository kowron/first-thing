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

css = R('styl.css')
for k, v in {'JASNY': JASNY, 'CIEMNY': CIEMNY, 'KROPKI_CSS': KCSS.replace("'", '%27'), 'CSS_NIEBO': jest('niebo.css'), 'CSS_PEJZAZ': jest('pejzaz.css').replace('@@ZORZA@@', jest('zorza.css')), 'CSS_NIESPODZIANKI': jest('niespodzianki.css')}.items(): css = css.replace(f'@@{k}@@', v)

ART = ['konczyny', 'tulow', 'czaszka', 'serce', 'brzuszek']
fix = lambda s: s.replace('<svg viewBox', '<svg focusable="false" viewBox')
SZ = '\n'.join(f'<template id="art-{a}"><span class="rys">{fix(R(f"czesci/art_{a}.svg"))}</span></template>' for a in ART)
# nieużywane definicje wypadają z pliku
def bez(s, *ids):
    for i in ids: s = re.sub(r'<(linearGradient|radialGradient|pattern|clipPath|g|path|mask)( [^>]*)?\bid="'+i+r'"[^>]*?(/>|>.*?</\1>)', '', s, count=1, flags=re.S)
    return s
SZ = bez(SZ, 'koF', 'czT', 'czuc', 'seTr')
tr = R('tresc.html')
for k, v in {'KROPKI': bez(R('czesci/kropki.svg'), 'kW'), 'DEFS_WSPOLNE': jest('czesci/defs.svg'), 'NAPIS': R('czesci/napis.svg'), 'NIEBO': jest('czesci/niebo.html'), 'GWIAZDA': jest('czesci/gwiazda.html'),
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
