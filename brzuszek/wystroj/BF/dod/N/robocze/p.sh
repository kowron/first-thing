#!/bin/bash
# podgląd motywów: p.sh WYJ.png '{"W":..,"w":..,"h":..,"items":[...]}' (źródła: biblioteka + proba.json)
cd /tmp/claude-0/s/560123589124/scratchpad/brz56/wystroj/BF && node dod/N/robocze/kart.js "$1" "$(python3 -c "
import sys,json
c=json.loads(sys.argv[1]);c['src']=['proby/wszystko.json','proby/strona.json','dod/N/robocze/proba.json'];print(json.dumps(c))" "$2")"
