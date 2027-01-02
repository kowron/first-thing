#!/bin/bash
# model/zrob.sh [pak] – przelicza model (ok. 2 min; „pak” – tylko błędnik z zewnątrz, pakowanie i karty), potem bryły dla okolic i karty. Dzienniki: $ATLAS_SCRATCH/nerw/atlas/spacer/rob/model.log*
# Po zmianie kształtu ścian: zrob.sh → ../proby/stanowiska.mjs → karty.py --kandydaci → ../buduj.mjs, ../proby/strona.py → ../proby/ujecia.mjs → karty.py → ../buduj.mjs
cd "$(dirname "$0")"; export OPENBLAS_NUM_THREADS=1; R=${ATLAS_SCRATCH:-/tmp/claude-0/s/560123589124/scratchpad}/nerw/atlas/spacer/rob; mkdir -p $R; L=$R/model.log
[ "$1" = pak ] || { python3 buduj_model.py > $L 2>&1; } || { tail -15 $L; exit 1; }
python3 kapsulka.py > $L.kapsulka 2>&1 || { tail -15 $L.kapsulka; exit 1; }
cp $R/model.npz $R/model.json $R/bryly.npz posrednie/
python3 pakuj.py > $L.pak 2>&1 || { tail -15 $L.pak; exit 1; }
python3 do_okolic.py > $L.okolice 2>&1 || tail -5 $L.okolice
python3 karty.py || exit 1
tail -2 $L.pak
