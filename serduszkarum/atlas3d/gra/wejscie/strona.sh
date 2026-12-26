#!/bin/bash
# Strona próbna z maskotką: bash gra/wejscie/strona.sh [szybko] → T3/proba_gra (nie rusza proba_brz ani wyjscie_pok); szybko = tylko panel, silnik, wejście i gra (bez danych)
set -e; T3="$(cd "$(dirname "$0")/../.." && pwd)"; cd "$T3"; export WYJSCIE_POK="$T3/cache/wejscie/wyjscie_pok" PROBA_BRZ="$T3/proba_gra"; mkdir -p "$WYJSCIE_POK"
if [ "$1" != szybko ] || [ ! -d proba_gra ]; then python3 silnik/zloz_pok.py --bez-sklejania --gra --strona; fi
D=proba_gra/serduszkarum/atlas/3d; node silnik/buduj.mjs >/dev/null
Z="$(head -2 wyjscie/atlas3d/app3d.js)"; rm -f $D/app3d.js $D/atlas3d.js; { echo "$Z"; cat silnik/schemat3d.js silnik/app3d.js | node_modules/.bin/esbuild --minify --charset=utf8 --loader=js --target=es2020; } > $D/app3d.js; cp silnik/wyjscie/atlas3d.js $D/; rm -f $D/app3d.css; node_modules/.bin/esbuild --minify --charset=utf8 --loader=css --target=chrome100,safari15.4 < silnik/app3d.css > $D/app3d.css
python3 gra/wejscie/zloz_gre.py "${@:2}"; rm -rf proba_gra/brzuszek/gra; cp -r "$WYJSCIE_POK/gra" proba_gra/brzuszek/gra; echo gotowe
