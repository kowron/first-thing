#!/bin/bash
# cs.sh tel|tab|pc nazwa kolumny szer "js@@js" [parametry] – buduje całość, robi zrzuty i arkusz podglad/c/<nazwa>.jpg
cd "$(dirname "$0")/.." && export NODE_PATH=$(npm root -g); [ -z "$BEZ" ] && { node narzedzia/buduj_calosc.mjs --czytelny ${GRA:+--gra=$GRA} >/dev/null || exit 1; }; rm -f podglad/c/$2_*.png; timeout 175 node narzedzia/calosc_pokaz.js "$1" "podglad/c/$2" "$5" "$6" 2>&1 | cut -c1-900; python3 narzedzia/jark.py podglad/c/$2.jpg $4 $3 $(ls podglad/c/$2_*.png | sort -V)
