#!/bin/bash
# szablon -> strona; ./buduj.sh
cd /tmp/claude-0/s/560123589124/scratchpad/brz56/wystroj/C && python3 zloz.py && cd ../.. && python3 -I tools/build_site.py --data przed/data --template wystroj/C/template.html --out wystroj/C/site 2>&1 | grep -iv "^$" | tail -4
