#!/bin/bash
# składa styl (koronki) i stronę: dod/W/narz/bud.sh [litery, domyślnie W]
cd /tmp/claude-0/s/560123589124/scratchpad/brz56/wystroj/BF && python3 dod/W/narz/zrob.py >/dev/null && python3 zloz.py ${@:-W} 2>&1 | grep -v '^MISSING\|^wrote'
