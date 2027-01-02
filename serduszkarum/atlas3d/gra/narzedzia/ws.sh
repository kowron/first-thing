#!/bin/bash
# ws.sh tel|tab|pc nazwa kolumny szer "js@@js" – buduje stronę próbną wątroby, robi zrzuty i arkusz podglad/wt/<nazwa>.jpg (BEZ=1: bez budowania)
cd "$(dirname "$0")/.." && mkdir -p podglad/wt && export NODE_PATH=$(npm root -g); [ -z "$BEZ" ] && { python3 narzedzia/watroba_silnik.py; node narzedzia/watroba_buduj.mjs --czytelny >/dev/null || exit 1; }; rm -f podglad/wt/$2_*.png; timeout ${CZAS:-55} node narzedzia/watroba_pokaz.js "$1" "podglad/wt/$2" "$5" "$6" 2>&1 | cut -c1-${SZ:-420}; python3 narzedzia/jark.py podglad/wt/$2.jpg $4 $3 $(ls podglad/wt/$2_*.png | sort -V)
