#!/bin/bash
# wp.sh tel|tab|pc nazwa "js@@js" [parametry adresu] – zagrożenia: buduje stronę próbną i robi zrzuty do podglad/w/
cd "$(dirname "$0")/.." && export NODE_PATH=$(npm root -g) && node narzedzia/wyzwania_buduj.mjs >/dev/null && timeout 170 node narzedzia/wyz_pokaz.js "$1" "podglad/w/$2" "$3" "$4" 2>&1 | cut -c1-2500
