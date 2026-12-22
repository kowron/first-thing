#!/bin/bash
# dane -> szablon -> strona
cd /tmp/claude-0/s/560123589124/scratchpad/brz56/wystroj/B && python3 gen/dane.py | tail -1 && python3 gen/zloz.py && cd ../.. && python3 -I tools/build_site.py --data przed/data --template wystroj/B/template.html --out wystroj/B/site 2>&1 | grep -i "error\|wrote"
