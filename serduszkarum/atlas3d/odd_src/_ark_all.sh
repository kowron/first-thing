#!/bin/bash
# arkusze ze wszystkich zrzutów podglad/$1 (kolejność: cache/kgl/ids.txt)
cd /tmp/claude-0/s/560123589124/scratchpad/t3d; rm -f podglad/$1/A*.jpg; mapfile -t L < cache/kgl/ids.txt; for ((i=0;i<${#L[@]};i+=12)); do python3 odd_src/_ark_gl.py $1 $(printf A%02d $((i/12))) 4 ${2:-300,95,890,690} 430 "${L[@]:i:12}"; done
