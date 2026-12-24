#!/bin/bash
# wyg.sh budowa lista katalog kolumny szer – zrzuty w trzech oknach naraz i arkusz
cd "$(dirname "$0")/.."; export NODE_PATH=$(npm root -g); rm -rf podglad/wyg/$3; for i in 0 1 2; do timeout 100 node narzedzia/wyg_zdj.js $1 podglad/wyg/$3 podglad/wyg/$2.json $i/3 > podglad/wyg/$3_$i.log 2>&1 & done; wait; grep -h "BŁĄD\|błędy \[.\+\]" podglad/wyg/$3_*.log | cut -c1-600; python3 narzedzia/wyg_ark.py podglad/wyg/$3.jpg $5 $4 podglad/wyg/$3/*.jpg
