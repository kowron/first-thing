#!/bin/bash
# złożenie regionu „glowa” do danych próbnych cache/kgl/dane3d_odd.json (bez ruszania T3/dane3d_odd.json)
cd /tmp/claude-0/s/560123589124/scratchpad/t3d; python3 odd_src/glowa.py zloz-nic zloz | tail -8; python3 - <<'P'
import sys; T3='/tmp/claude-0/s/560123589124/scratchpad/t3d'; sys.path.insert(0,T3+'/lib'); import odd; odd.sklej(wyjscie=T3+'/cache/kgl/dane3d_odd.json')
P
