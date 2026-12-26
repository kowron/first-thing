#!/bin/bash
# buduje dodatek i stronę: b.sh [litery, domyślnie N]
cd /tmp/claude-0/s/560123589124/scratchpad/brz56/wystroj/BF/dod/N/robocze || exit 1
python3 zbuduj.py || exit 1
python3 styl.py || exit 1
cd /tmp/claude-0/s/560123589124/scratchpad/brz56/wystroj/BF || exit 1
python3 zloz.py "${@:-N}" | grep -v MISSING
