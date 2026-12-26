#!/bin/bash
# jp.sh tel|tab|pc nazwa "sceny" [parametry] – buduje stronę próbną jelit i robi zrzuty do podglad/j
cd "$(dirname "$0")/.." && mkdir -p podglad/j && export NODE_PATH=$(npm root -g) && python3 narzedzia/jelita_silnik.py | grep BRAK; node narzedzia/jelita_buduj.mjs $CZYT >/dev/null && timeout ${CZAS:-110} node narzedzia/jelita_pokaz.js "$1" "podglad/j/$2" "$3" "$4" 2>&1 | cut -c1-${SZ:-900}
