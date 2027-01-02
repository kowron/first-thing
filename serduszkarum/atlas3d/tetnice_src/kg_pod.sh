#!/bin/bash
# podgląd regionu kg: bash tetnice_src/kg_pod.sh <bark|lokiec|przedramie|reka|…>
cd "$(dirname "$0")/.."; KO="re:^Left (humerus|radius|ulna|scapula|clavicle|scaphoid|lunate|triquetral|pisiform|trapezium|trapezoid|capitate|hamate)( bone)?$;re:^Left (first|second|third|fourth|fifth) metacarpal bone;re:phalanx.*left (thumb|index|middle|ring|little).*"
T="python3 lib/pokaz.py --tetnice tetnice/kg.json"
case $1 in
bark) $T -o podglad/kg_bark.png --kosci "$KO;re:^Left (first|second|third|fourth|fifth|sixth) rib$" "-w=0,0,125,-90,1255,260" "-w=180,0,125,-60,1265,240" "-w=70,0,125,-90,1255,260" "-w=20,35,110,-90,1320,170" --bok 900;;
barkm) $T -o podglad/kg_barkm.png --kosci "$KO" --miesnie "re:^Left (pectoralis minor|serratus anterior|subscapularis|coracobrachialis|teres major|teres minor|scalenus.*)$;Long head of left triceps brachii;Short head of left biceps brachii;Left first rib;Left second rib;Left third rib" "-w=0,0,125,-90,1255,260" "-w=180,0,125,-60,1265,240" "-w=70,0,125,-90,1255,260" "-w=-60,20,100,-90,1290,200" --bok 900;;
lokiec) $T -o podglad/kg_lokiec.png --kosci "$KO" "-w=0,0,215,-75,1060,200" "-w=180,0,215,-75,1060,200" "-w=-90,0,215,-75,1060,200" "-w=90,0,215,-75,1060,200" --bok 900;;
przedr) $T -o podglad/kg_przedr.png --kosci "$KO" "-w=0,0,235,-100,910,260" "-w=180,0,235,-100,910,260" "-w=90,0,235,-100,910,260" "-w=-90,0,235,-100,910,260" --bok 900;;
reka) $T -o podglad/kg_reka.png --kosci "$KO" "-w=0,0,268,-140,738,185" "-w=180,0,268,-140,738,185" "-w=50,10,268,-140,745,170" "-w=-60,10,262,-140,745,170" --bok 1000;;
esac
