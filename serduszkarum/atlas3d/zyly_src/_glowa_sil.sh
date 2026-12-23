#!/bin/bash
# zrzuty z silnika: _glowa_sil.sh nazwa_arkusza id1 id2 … → podglad/zgl/<nazwa>.png (środek ekranu, bez kart)
cd /tmp/claude-0/s/560123589124/scratchpad/t3d; n=$1; shift; A=(); L=(); i=0
for x in "$@"; do k="${n}_$i"; if [[ $x == z-* ]]; then A+=("$k=pick('$x','L')"); else A+=("$k=$x"); fi; L+=("$k"); i=$((i+1)); done
timeout 170 node silnik/przeglad.js zgl --w 1300 --h 800 --q "z3=1&u=z" "${A[@]}" 2>&1 | grep -v ' ms$' | cut -c1-200
python3 - "$n" "${L[@]}" <<'P'
import sys; from PIL import Image
n, *L = sys.argv[1:]; d = 'podglad/zgl/'; I = [Image.open(d+k+'.jpg').crop((335, 85, 945, 735)) for k in L]; w, h = I[0].size; c = min(4, len(I)); C = Image.new('RGB', (w*c, h*((len(I)+c-1)//c)))
for i, x in enumerate(I): C.paste(x, ((i % c)*w, i//c*h))
C.thumbnail((2000, 1500)); C.save(d+n+'.png')
P
