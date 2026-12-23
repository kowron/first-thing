#!/bin/bash
# up.sh tel|tab|pc nazwa "sceny" [parametry] – buduje stronę próbną ust i robi zrzuty do podglad/u
cd "$(dirname "$0")/.." && mkdir -p podglad/u && export NODE_PATH=$(npm root -g) && node narzedzia/usta_buduj.mjs >/dev/null && timeout 110 node narzedzia/usta_pokaz.js "$1" "podglad/u/$2" "$3" "$4" 2>&1 | cut -c1-1800
