#!/bin/bash
# js.sh urządzenie nazwa ile_kolumn szer "sceny" – zrzuty + arkusz podglad/j/<nazwa>.jpg
cd "$(dirname "$0")/.."; rm -f podglad/j/$2_*.png; CZYT=--czytelny SZ=${SZ:-420} bash narzedzia/jp.sh $1 $2 "$5" "$6"; python3 narzedzia/jark.py podglad/j/$2.jpg $4 $3 $(ls podglad/j/$2_*.png | sort -V)
