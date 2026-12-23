#!/bin/bash
# w2.sh tel|tab|pc nazwa kolumny szer "js@@js" [parametry] – buduje wersję 2 (BEZ=1: nie buduje), robi zrzuty i arkusz podglad/w2/<nazwa>.jpg
cd "$(dirname "$0")/.." && export NODE_PATH=$(npm root -g); mkdir -p podglad/w2; [ -z "$BEZ" ] && { node narzedzia/buduj_gre2.mjs --czytelny | grep -v "gzip" ; }; rm -f podglad/w2/$2_*.png; timeout ${CZAS:-175} node narzedzia/w2_pokaz.js "$1" "podglad/w2/$2" "$5" "$6" 2>&1 | cut -c1-${SZ:-420}; python3 narzedzia/jark.py podglad/w2/$2.jpg $4 $3 $(ls podglad/w2/$2_*.png | sort -V)
