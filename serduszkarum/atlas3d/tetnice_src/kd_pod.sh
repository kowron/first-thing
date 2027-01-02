#!/bin/bash
# podgląd regionu kd: bash tetnice_src/kd_pod.sh <calosc|pachwina|udo|udom|kolano|golen|golenm|stopa|podeszwa> [dodatkowe opcje pokaz.py]
cd "$(dirname "$0")/.."; export OPENBLAS_NUM_THREADS=1
KO="re:^Left (hip bone|femur|tibia|fibula|patella|talus|calcaneus|medial cuneiform bone|intermediate cuneiform bone|lateral cuneiform bone|cuboid bone|(first|second|third|fourth|fifth) metatarsal bone)$;Navicular bone of left foot;re:phalanx of left .*toe"
T="python3 lib/pokaz.py --tetnice tetnice/kd.json"; k=$1; shift
case $k in
calosc) $T -o podglad/kd_calosc.png --kosci "$KO" "-w=0,0,85,-90,440,1060" "-w=180,0,85,-90,440,1060" "-w=90,0,85,-90,440,1060" "-w=-90,0,85,-90,440,1060" --bok 1000 "$@";;
pachwina) $T -o podglad/kd_pachwina.png --kosci "$KO" "-w=0,0,75,-130,830,330" "-w=30,10,75,-130,790,230" "-w=180,0,90,-70,770,200" "-w=-40,30,60,-120,830,260" --bok 900 "$@";;
udom) $T -o podglad/kd_udom.png --kosci "$KO" --miesnie "re:^Left (adductor longus|adductor brevis|adductor magnus|pectineus|vastus intermedius|iliacus|gluteus minimus)$" "-w=0,0,80,-90,640,420" "-w=180,0,80,-90,640,420" "-w=-60,0,60,-90,560,320" "-w=180,10,70,-80,480,160" --bok 900 "$@";;
kolano) $T -o podglad/kd_kolano.png --kosci "$KO" "-w=0,0,80,-90,375,170" "-w=180,0,80,-90,375,170" "-w=90,0,80,-90,375,170" "-w=-90,0,80,-90,375,170" --bok 900 "$@";;
golen) $T -o podglad/kd_golen.png --kosci "$KO;Interosseous membrane of left leg" "-w=0,0,85,-75,170,370" "-w=180,0,85,-75,170,370" "-w=50,0,85,-75,170,370" "-w=-90,0,85,-75,170,370" --bok 950 "$@";;
golenm) $T -o podglad/kd_golenm.png --kosci "$KO;Interosseous membrane of left leg" --miesnie "re:^Left (tibialis posterior|flexor hallucis longus|flexor digitorum longus|popliteus|extensor hallucis longus)$" "-w=180,0,85,-75,190,390" "-w=200,0,85,-75,300,130" "-w=30,0,95,-75,170,370" --bok 950 "$@";;
stopa) $T -o podglad/kd_stopa.png --kosci "$KO" "-w=18,75,110,-135,-40,260" "-w=18,30,105,-120,-35,230" "-w=108,8,100,-120,-30,240" "-w=-72,8,100,-120,-30,240" --bok 1000 "$@";;
podeszwa) $T -o podglad/kd_podeszwa.png --kosci "$KO" "-w=198,-85,110,-135,-40,250" "-w=198,-85,135,-195,-60,120" "-w=198,-85,95,-90,-50,140" "-w=18,80,140,-195,-60,110" --bok 1000 "$@";;
esac
python3 - "podglad/kd_$k.png" <<'P'
import sys; from PIL import Image
i = Image.open(sys.argv[1]).convert('RGB'); b = i.height; n = i.width//b
if n > 2: k = 2 if n == 4 else 3; o = Image.new('RGB', (b*k, b*((n+k-1)//k))); [o.paste(i.crop((j*b, 0, j*b+b, b)), (j % k*b, j//k*b)) for j in range(n)]; o.save(sys.argv[1])
P
