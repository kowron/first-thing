#!/bin/bash
# składa publikację 3 (z dodatkiem M): dane -> wystrój B (dodatki N L W) -> całe Ciałko w repo (anatomium/out); nic nie publikuje
set -e; S=/tmp/claude-0/s/560123589124/scratchpad; W=$S/brz56; T=$S/work/brz/pub2; R=/home/user/first-thing
rm -rf $T/data/notatka; cp -r $W/data/notatka $T/data/; cp $W/data/lacina.json $W/data/en_terms.json $T/data/; cd $W
python3 -I tools/scal.py $T/data/bazum_src.md | tail -1
python3 -I final/tools/dopiski_mapa.py ${STARE:-$T/stare_notatki} $T/data/notatka $T/data/dopiski_mapa.json ${STARA_MAPA:-$T/stara_mapa.json} | head -2
cd wystroj/BF && DANE=$T/data python3 dod/M/zloz_m.py ${@:-N L W M}
O=out/$(echo ${@:-N L W M} | tr -d ' '); rm -rf $R/brzuszek/site; cp -r $O/site $R/brzuszek/site; cp $W/wystroj/HUB/index.html $R/anatomium/index.html
cd $R && python3 -I anatomium/build_hub.py | grep brzuszek; cp $S/work/brz/cz_fonts.css anatomium/out/czaszka/fonts.css 2>/dev/null || cp anatomium/out/konczyny/fonts.css anatomium/out/czaszka/fonts.css; ls -la anatomium/out/brzuszek/index.html anatomium/out/index.html | awk '{print $5,$9}'
