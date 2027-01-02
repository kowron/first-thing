#!/bin/bash
# p.sh tel|tab|pc nazwa "sceny" [parametry] – buduje i robi zrzuty
cd "$(dirname "$0")/.." && export NODE_PATH=$(npm root -g) && node narzedzia/buduj_gre.mjs >/dev/null && timeout 170 node narzedzia/pokaz.js "$1" "podglad/r/$2" "$3" "$4" 2>&1 | cut -c1-2500
