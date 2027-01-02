#!/bin/bash
# cały region klatka (żyły): budowa + kontrola → logi/zkl.log (ok. 2,5 min; uruchamiać w tle)
cd "$(dirname "$0")"; export OPENBLAS_NUM_THREADS=1 OMP_NUM_THREADS=1; L=../logi/zkl.log
if python3 klatka.py > $L 2>&1; then python3 ../lib/zyly.py sprawdz klatka 2>&1 | grep '^!\|klatka :' >> $L; python3 _kkol.py ${1:-.8} | cut -c1-150 | head -70 >> $L; fi; echo KONIEC >> $L
