#!/bin/bash
# strona próbna wersji 2 gry w atlasie: kopia proba_gra z grą i wejściem wersji 2 → T3/proba_gra2 (nie rusza proba_gra); bash gra/wejscie/strona2.sh [--gra PLIK.js]; próby: PROBA=proba_gra2 node gra/wejscie/zrzut.js …
set -e; T3="$(cd "$(dirname "$0")/../.." && pwd)"; cd "$T3"; [ -d proba_gra2 ] || cp -r proba_gra proba_gra2; export WYJSCIE_POK="$T3/cache/w2/wyjscie_pok"; mkdir -p "$WYJSCIE_POK"
python3 gra/wejscie/zloz_gre.py --wersja2 "$@"; rm -rf proba_gra2/brzuszek/gra; cp -r "$WYJSCIE_POK/gra" proba_gra2/brzuszek/gra; echo gotowe
[ -f cache/w2/atlas3d_w2.js ] && cp cache/w2/atlas3d_w2.js proba_gra2/serduszkarum/atlas/3d/atlas3d.js
