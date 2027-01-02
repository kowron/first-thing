#!/bin/bash
# pt_zdj.sh budowa tel|tab|pc nazwa kolumny szer "js@@js" – zrzuty z zamrożonej budowy cache/pt/<budowa> i arkusz podglad/pt/<nazwa>.jpg
cd "$(dirname "$0")/.." && export NODE_PATH=$(npm root -g) W2R=$PWD/../cache/pt/$1; rm -f podglad/pt/$3_*.png; timeout ${CZAS:-56} node narzedzia/w2_pokaz.js "$2" "podglad/pt/$3" "$6" 2>&1 | cut -c1-${SZ:-200}; python3 narzedzia/jark.py podglad/pt/$3.jpg $5 $4 $(ls podglad/pt/$3_*.png | sort -V)
