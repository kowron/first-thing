#!/bin/bash
# próba w silniku: bash odd_src/_zr.sh nazwa=id[,strona] … → podglad/odd_gl/_ark.jpg (do 8 kadrów po 960x600)
cd /tmp/claude-0/s/560123589124/scratchpad/t3d; A=(); N=(); for x in "$@"; do n=${x%%=*}; v=${x#*=}; A+=("$n=pick('${v%%,*}','${v#*,}')"); N+=($n); done
timeout 110 node silnik/przeglad.js odd_gl --q "o3=1&z3=1&u=o" "${A[@]}" 2>&1 | grep -v " ms" | cut -c1-300
python3 - "${N[@]}" <<'P'
import sys; from PIL import Image
K='/tmp/claude-0/s/560123589124/scratchpad/t3d/podglad/odd_gl/'; n=sys.argv[1:]; im=Image.new('RGB',(1720,((len(n)+1)//2)*600))
for i,x in enumerate(n): im.paste(Image.open(K+x+'.jpg').convert('RGB').resize((1000,625)).crop((70,25,930,625)),((i%2)*860,(i//2)*600))
im.save(K+'_ark.jpg',quality=86)
P
