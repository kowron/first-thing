#!/bin/bash
# Wstawia atlas 3D do repozytorium (robi to osoba składająca stronę; skrypt nie rusza gita i niczego nie publikuje):
#   bash T3/silnik/wstaw3d_do_R.sh [katalog repozytorium]
# 1) python3 silnik/zloz3d.py  → T3/wyjscie; 2) app_atlas2.js/.css (atlas 2D + osadzenie 3D) → serduszkarum/tools; 3) build_site.py → site/index.html;
# 4) pliki doczytywane na żądanie → site/atlas/3d/ (tablice 2D w site/atlas/ zostają); 5) dalej: python3 -I anatomium/build_hub.py i publikacja: index.html, fonts.css, wszystkie pliki atlas/* RAZEM z atlas/3d/** (także atlas/3d/cialo/ i atlas/3d/plansze/)
set -e
TU="$(cd "$(dirname "$0")" && pwd)"; T3="$(dirname "$TU")"; REPO="${1:-/home/user/first-thing}"; R="$REPO/serduszkarum"
python3 "$TU/zloz3d.py" ${ZLOZ_OPCJE:-}
grep -q "app_atlas2.js" "$R/tools/build_site.py" || { echo "BŁĄD: w repozytorium nie ma jeszcze atlasu 2D (najpierw A/silnik/wstaw_do_R.sh)"; exit 1; }
cp "$T3/wyjscie/app_atlas2.js" "$T3/wyjscie/app_atlas2.css" "$R/tools/"
(cd "$R" && python3 -I tools/build_site.py --data data --out site | tail -1)
rm -rf "$R/site/atlas/3d" && cp -r "$T3/wyjscie/atlas3d" "$R/site/atlas/3d"
rm -f "$R"/site/atlas/*.tlo-1000.webp      # limit 512 plików: tła tablic 2D tylko w rozmiarze 2000
echo "gotowe: $(find "$R/site/atlas/3d" -type f | wc -l) plików w site/atlas/3d ($(du -sh "$R/site/atlas/3d" | cut -f1)); dalej: python3 -I anatomium/build_hub.py i publikacja"
