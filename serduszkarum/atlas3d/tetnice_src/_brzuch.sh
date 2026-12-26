#!/bin/bash
# buduj + kontrola; dalej argumenty dla pokaz.py (opcjonalnie)
cd "$(dirname "$0")/.."; export OPENBLAS_NUM_THREADS=1 OMP_NUM_THREADS=1
python3 tetnice_src/brzuch.py || exit 1; python3 lib/tetnice.py sprawdz brzuch | grep -v "wewnątrz kości" | head -${N:-40}; python3 tetnice_src/_brzuch_kosci.py | head -${N:-40}
