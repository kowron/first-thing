#!/bin/bash
# podgląd miednicy: bash tetnice_src/mie_pod.sh <kosci|posladki|m|k|krocze> [opcje pokaz.py]
cd "$(dirname "$0")/.."; export OPENBLAS_NUM_THREADS=1 OMP_NUM_THREADS=1; python3 tetnice_src/_mie_podzial.py; k=$1; shift
KO="Left hip bone;Sacrum;Fifth lumbar vertebra;Fourth lumbar vertebra"
case $k in
kosci) python3 lib/pokaz.py --tetnice podglad/mie_m.json tetnice/kd.json tetnice/brzuch.json -o podglad/mie_kosci.png --kosci "$KO" "-w=0,20,25,-70,860,230" "-w=-70,10,35,-70,850,200" "-w=180,5,50,-40,840,230" "-w=0,-60,20,-90,800,200" --bok 950 "$@";;
posladki) python3 lib/pokaz.py --tetnice podglad/mie_m.json -o podglad/mie_posladki.png --kosci "$KO;Left femur" --miesnie "Left piriformis;Left gluteus minimus;Left obturator internus;Left gemellus inferior;Left quadratus femoris;Left coccygeus;Left iliococcygeus" "-w=180,5,75,-40,850,210" "-w=140,10,80,-50,860,210" "-w=200,-10,50,-40,800,130" "-w=180,0,80,-50,700,330" --bok 950 "$@";;
m) python3 lib/pokaz.py --tetnice podglad/mie_m.json -o podglad/mie_m.png --kosci "$KO" --narzady "Urinary bladder;Prostate;Left seminal vesicle;Left deferent duct;Left ureter;Rectum" "-w=-75,8,25,-75,825,170" "-w=0,35,20,-80,830,150" "-w=150,10,25,-60,820,150" "-w=-40,30,30,-70,840,140" --bok 950 "$@";;
krocze) python3 lib/pokaz.py --tetnice podglad/mie_m.json -o podglad/mie_krocze.png --kosci "$KO" "-w=0,-70,20,-90,770,150" "-w=60,10,10,-130,760,170" "-w=150,-20,25,-50,790,110" "-w=-60,-10,20,-120,765,160" --bok 950 "$@";;
esac
python3 - "podglad/mie_$k.png" <<'P'
import sys; from PIL import Image
i = Image.open(sys.argv[1]).convert('RGB'); b = i.height; n = i.width//b; o = Image.new('RGB', (b*2, b*((n+1)//2))); [o.paste(i.crop((j*b, 0, j*b+b, b)), (j % 2*b, j//2*b)) for j in range(n)]; o.save(sys.argv[1])
P
