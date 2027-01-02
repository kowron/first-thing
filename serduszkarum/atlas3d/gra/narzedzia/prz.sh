#!/bin/bash
# prz.sh budowa urządzenie nazwa co ile kolumny "js startu" ["js klatki"] → podglad/prz/<nazwa>.jpg
cd "$(dirname "$0")/.." && export NODE_PATH=$(npm root -g); mkdir -p podglad/prz; rm -f podglad/prz/$3_*.png; timeout ${CZAS:-58} node narzedzia/prz_klatki.js $1 $2 podglad/prz/$3 $4 $5 "$7" "$8" 2>&1 | cut -c1-${SZ:-230}; python3 narzedzia/jark.py podglad/prz/$3.jpg ${W:-400} $6 $(ls podglad/prz/$3_*.png | sort -V)
