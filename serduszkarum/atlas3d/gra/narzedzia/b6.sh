#!/bin/bash
# b3.sh buduj | b3.sh zdj tel|tab nazwa kolumny szer "js@@js"
cd /tmp/claude-0/s/560123589124/scratchpad/t3d/gra_b6; if [ "$1" = buduj ]; then O=$PWD/../cache/pt/b6; mkdir -p $O; W2O=$O node narzedzia/buduj_gre2.mjs; else shift; mkdir -p podglad/pt; CZAS=${CZAS:-56} bash narzedzia/pt_zdj.sh b6 "$@"; fi
