#!/bin/bash
# podgląd regionu: bash zyly_src/_kg_pod.sh reka|lokiec|bark|calosc
cd "$(dirname "$0")/.."; export OPENBLAS_NUM_THREADS=1 OMP_NUM_THREADS=1; KO="re:^Left (humerus|radius|ulna|scapula|clavicle|scaphoid|lunate|triquetral|pisiform|trapezium|trapezoid|capitate|hamate)( bone)?$;re:^Left (first|second|third|fourth|fifth) metacarpal bone;re:phalanx.*left (thumb|index|middle|ring|little).*"
T="python3 lib/pokaz.py --tetnice zyly/kg.json"
case $1 in
reka) $T -o podglad/zkg_reka.png --kosci "$KO" "-w=0,0,268,-140,738,190" "-w=180,0,268,-140,738,190" "-w=60,10,268,-140,745,180" "-w=-70,10,262,-140,745,180" --bok 1000;;
lokiec) $T -o podglad/zkg_lokiec.png --lustro --kosci "$KO;Right humerus;Right radius;Right ulna" "-w=0,0,215,-75,1010,300" "-w=0,0,-215,-75,1010,300" "-w=180,0,225,-75,930,330" "-w=-80,0,215,-75,1000,300" --bok 1000;;
bark) $T -o podglad/zkg_bark.png --kosci "$KO;re:^Left (first|second|third|fourth|fifth|sixth|seventh|eighth) rib$" "-w=0,0,115,-100,1240,260" "-w=65,5,130,-90,1230,300" "-w=20,25,100,-100,1320,190" "-w=30,0,100,-90,980,420" --bok 1000;;
glebokie) python3 lib/pokaz.py --tetnice zyly/kg.json tetnice/kg.json --wyroznij t-ramienna,t-promieniowa,t-lokciowa,t-pachowa,t-podobojczykowa,luk-dloniowy-gleboki,luk-dloniowy-powierzchowny,t-miedzykostna-przednia,t-miedzykostna-tylna,t-gleboka-ramienia -o podglad/zkg_gl.png --kosci "$KO;Left first rib" "-w=0,0,120,-90,1300,190" "-w=-20,0,205,-80,1040,150" "-w=0,0,262,-135,775,110" "-w=170,0,180,-65,1150,260" --bok 1000;;
esac
