#!/bin/bash
# generator → szablon → strona → zrzuty wybranych ekranów
cd /tmp/claude-0/s/560123589124/scratchpad/brz56/wystroj/D/szkic && node dane.js >/dev/null && python3 zloz.py && cd ../../.. && python3 -I tools/build_site.py --data przed/data --template wystroj/D/template.html --out wystroj/D/site 2>&1 | grep -i "error\|wrote" ; [ -n "$1" ] && node tools/zrzuty.js wystroj/D/site wystroj/D/zrzuty $1 "$2"; exit 0
