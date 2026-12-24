#!/bin/bash
# pn_graj.sh urządzenie odcinek [budowa] – cały odcinek oczami gracza → cache/pn/<budowa>_<urz>_<odc>/*.png i .txt
T3=/tmp/claude-0/s/560123589124/scratchpad/t3d; cd $T3; export NODE_PATH=/opt/node22/lib/node_modules ROZ=$T3/cache/pn/x/gra/tresc/rozmieszczenie_tematy2.json W2R=$T3/cache/pt/${3:-n2_15} ODC=$2 MAX=${MAX:-400}
O=cache/pn/${3:-n2_15}_$1_$2; rm -rf $O; timeout 900 node gra_pn/narzedzia/pn_proba.js $1 $O gra_pn/narzedzia/pn_odc.js > $O.txt 2>&1
