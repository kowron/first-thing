#!/bin/bash
# Zrzuty wybranych widoków okolicy w jednym arkuszu; widok przełącza się tak jak dotknięciem (ustWidok).
# przykład: zrzuty_widokow.sh wzgorze /tmp/a.png tablet dzien calosc s-wzgorze-jadra "/*:*/a.K.lec({az:85,el:20})"
# shot.sh okolica out ekran motyw widok|/*:*/js ...
cd "$(dirname "$0")/../../.."; ok=$1; out=$2; ek=$3; mo=$4; shift 4; K=(); id="o-${ok//_/-}"
for w in "$@"; do if [[ $w == *:* ]]; then K+=("$w"); else K+=("await a.wybierz(null);if(a.okol!='$id'){a.lec('$id');await cisza()}a.ustWidok('$w')"); fi; done
[[ $ek == telefon ]] && kol=6 || kol=2; [[ $ek == pion ]] && kol=4
node narzedzia/zrzuty.mjs $out --strona ${ST:-/tmp/claude-0/s/560123589124/scratchpad/nerw/atlas/okolice/$ok} --ekran $ek --motyw $mo --kol $kol --skala ${SK:-.78} "${K[@]}" | cut -c1-160
