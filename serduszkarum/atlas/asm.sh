#!/bin/bash
# Składa tools/app_mapa_tetnic.js (+ .css) z rysunku tętnic (tools/app_mapa_tetnic_layout.js), opcjonalnie rysunku i danych żył
# (tools/app_mapa_zyl_layout.js + data/mapa_zyl.json, umowa: work_mapa/max/VEINS_CONTRACT.md) i silnika (work_mapa/max/src/*.js),
# (+ tabela linii orientacyjnych schematu: work_mapa/max/src/landmarks.js), sprawdza składnię i buduje stronę WYŁĄCZNIE do work_mapa/out3.  Bez plików żył aplikacja jest wyłącznie tętnicza.
#   ZYL=0 bash asm.sh   – złożenie bez żył mimo obecności plików (test „tylko tętnice”)
set -e
K="$(cd "$(dirname "$0")/../.." && pwd)"
S="$K/work_mapa/max/src"
OUT="$K/tools/app_mapa_tetnic.js"
LAY="$K/tools/app_mapa_tetnic_layout.js"
ZLAY="$K/tools/app_mapa_zyl_layout.js"
ZDAT="$K/data/mapa_zyl.json"
HASZ=0
if [ "${ZYL:-1}" != "0" ] && [ -f "$ZLAY" ] && [ -f "$ZDAT" ]; then HASZ=1
elif [ "${ZYL:-1}" != "0" ] && { [ -f "$ZLAY" ] || [ -f "$ZDAT" ]; }; then echo "UWAGA: jest tylko jeden z plików żył ($ZLAY, $ZDAT) – żyły pominięte"; fi
TMP="$(mktemp -d)"; trap 'rm -rf "$TMP"' EXIT
if [ $HASZ = 1 ]; then
  # dane żył: JSON (zwarty) jako zmienna DZ; rysunek żył: wewnątrz domknięcia rysunku tętnic, tuż przed jego „return {F:F,…}”,
  # jako drugie IIFE dostające MTL={sys:…} – ma dostęp do tych samych pomocników (v, org, ot, mir, sh, limb, arm, leg, rev, plate…) i ramek.
  python3 -I - "$ZDAT" "$LAY" "$ZLAY" "$TMP" <<'PY'
import json, re, sys
zdat, lay, zlay, tmp = sys.argv[1:5]
d = json.load(open(zdat, encoding='utf-8'))
if not isinstance(d, dict) or not isinstance(d.get('drzewo'), dict):
    sys.exit('mapa_zyl.json: oczekiwano {"regiony": [...], "drzewo": {...}}')
ids = set()
def walk(n):
    i = n.get('id')
    if not isinstance(i, str) or not i.startswith('z-'):
        sys.exit('mapa_zyl.json: id żyły musi zaczynać się od "z-": %r' % (i,))
    if i in ids:
        sys.exit('mapa_zyl.json: powtórzone id %s' % i)
    ids.add(i)
    for c in n.get('c', []) or []:
        walk(c)
walk(d['drzewo'])
open(tmp + '/dz.js', 'w', encoding='utf-8').write('var DZ=' + json.dumps(d, ensure_ascii=False, separators=(',', ':')) + ';\n')
L = open(lay, encoding='utf-8').read()
Z = open(zlay, encoding='utf-8').read()
m = list(re.finditer(r'^[ \t]*return[ \t]*\{[ \t]*F[ \t]*:', L, re.M))
if not m:
    sys.exit('app_mapa_tetnic_layout.js: nie znaleziono końcowego "return {F:F,...}" – nie da się wstawić rysunku żył')
p = m[-1].start()
shim = ('\n/* ===== żyły: tools/app_mapa_zyl_layout.js (wstawione przez asm.sh wewnątrz domknięcia rysunku tętnic) ===== */\n'
        'var __MTZ=(function(){var o0=-1;return {sys:function(s){if(s===\'v\'){o0=O.length}else if(o0>=0){for(var i=o0;i<O.length;i++)O[i].sys=\'v\';o0=-1}},F:F,V:V,O:O,R:R}})();\n'
        '(function(MTL){\n')
tail = '\n})(__MTZ);__MTZ.sys(\'a\');\n/* ===== koniec rysunku żył ===== */\n'
open(tmp + '/lay.js', 'w', encoding='utf-8').write(L[:p] + shim + Z + tail + L[p:])
PY
else
  echo 'var DZ=null;' > "$TMP/dz.js"
  cp "$LAY" "$TMP/lay.js"
fi
# ODD-BEGIN układ oddechowy (umowa: work_mapa/odd/ODD_CONTRACT.md): data/mapa_odd.json + tools/app_mapa_odd_layout.js; ODD=0 – bez nich
OLAY="$K/tools/app_mapa_odd_layout.js"; ODAT="$K/data/mapa_odd.json"; HASO=0
if [ "${ODD:-1}" != "0" ] && [ -f "$OLAY" ] && [ -f "$ODAT" ]; then HASO=1
  python3 -I - "$ODAT" "$OLAY" "$TMP" <<'PY'
import json, re, sys
odat, olay, tmp = sys.argv[1:4]
d = json.load(open(odat, encoding='utf-8'))
ids = set()
def walk(n):
    i = n.get('id')
    if not isinstance(i, str) or not i.startswith('o-') or i in ids:
        sys.exit('mapa_odd.json: złe lub powtórzone id %r (musi zaczynać się od "o-")' % (i,))
    ids.add(i)
    for c in n.get('c', []) or []:
        walk(c)
walk(d['drzewo'])
open(tmp + '/do.js', 'w', encoding='utf-8').write('var DO=' + json.dumps(d, ensure_ascii=False, separators=(',', ':')) + ',MTLO=null;\n')
L = open(tmp + '/lay.js', encoding='utf-8').read()
m = list(re.finditer(r'^[ \t]*return[ \t]*\{[ \t]*F[ \t]*:', L, re.M))
if not m:
    sys.exit('app_mapa_tetnic_layout.js: brak końcowego "return {F:F,...}" – nie da się wstawić rysunku układu oddechowego')
p = m[-1].start()
shim = ('\n/* ===== układ oddechowy: tools/app_mapa_odd_layout.js (wstawione przez asm.sh) ===== */\n'
        'var __MTO=(function(){var o0=-1,X=[];function add(k){return function(id,f,P,a,b,o){X.push([k,id,f,k===\'M\'?P:mfx(f,P),a,b,o])}}\n'
        ' return {sys:function(s){if(s===\'o\'){o0=O.length}else if(o0>=0){for(var i=o0;i<O.length;i++)O[i].sys=\'o\';o0=-1}},\n'
        '  A:function(id,f,P,o){X.push([\'A\',id,f,mfx(f,P),0,0,o||{}])},T:function(id,f,P,r0,r1,o){X.push([\'T\',id,f,mfx(f,P),r0,r1,o||{}])},\n'
        '  L:function(id,f,P,o){X.push([\'L\',id,f,mfx(f,P),0,0,o||{}])},M:function(id,f,x,y,r,o){X.push([\'M\',id,f,mfx(f,[x,y]),r,0,o||{}])},X:X,F:F,O:O,R:R}})();\n'
        '(function(MTL){\n')
tail = '\n})(__MTO);__MTO.sys(\'a\');MTLO={X:__MTO.X};\n/* ===== koniec rysunku układu oddechowego ===== */\n'
Z = open(olay, encoding='utf-8').read()
open(tmp + '/lay.js', 'w', encoding='utf-8').write(L[:p] + shim + Z + tail + L[p:])
PY
else
  echo 'var DO=null,MTLO=null;' > "$TMP/do.js"
  if [ "${ODD:-1}" != "0" ] && { [ -f "$OLAY" ] || [ -f "$ODAT" ]; }; then echo "UWAGA: jest tylko jeden z plików układu oddechowego – pominięty"; fi
fi
# ODD-END
{
  echo '/* ===== Aplikacja „Mapa tętnic” – plik złożony (work_mapa/max/asm.sh): rysunek tools/app_mapa_tetnic_layout.js [+ tools/app_mapa_zyl_layout.js, data/mapa_zyl.json] + silnik work_mapa/max/src/*.js ===== */'
  echo '(function(){'
  cat "$TMP/dz.js"
  cat "$TMP/do.js"
  cat "$TMP/lay.js"
  [ -f "$S/landmarks.js" ] && { cat "$S/landmarks.js"; echo; }
  for f in "$S"/[0-9][0-9]_*.js; do cat "$f"; echo; done
  echo 'try{window.__mapaTetnic=NAPP["mapa-tetnic"]._t}catch(e){}'
  echo '})();'
} > "$OUT"
cp "$S/app.css" "$K/tools/app_mapa_tetnic.css"
cd "$K"
node -e "new Function('APPD','NAPP','\$','\$\$','esc','trI','I','RM',require('fs').readFileSync('tools/app_mapa_tetnic.js','utf8'))"
if grep -qi '</script\|</style' tools/app_mapa_tetnic.js tools/app_mapa_tetnic.css; then echo 'ERROR: forbidden closing tag'; exit 1; fi
python3 -I tools/build_site.py --out work_mapa/out3 2>&1 | grep -i "mapa\|error\|warn" | head -5
echo "żyły: $([ $HASZ = 1 ] && echo tak || echo nie)"
echo "układ oddechowy: $([ $HASO = 1 ] && echo tak || echo nie)"
ls -la tools/app_mapa_tetnic.js tools/app_mapa_tetnic.css | awk '{print $5, $9}'
