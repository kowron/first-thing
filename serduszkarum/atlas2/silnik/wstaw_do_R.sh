#!/bin/bash
# Wstawia nowy atlas do repozytorium (robi to osoba składająca stronę, nie rysownik):  bash A/silnik/wstaw_do_R.sh [katalog repozytorium]
set -e
TU="$(cd "$(dirname "$0")" && pwd)"; REPO="${1:-/home/user/first-thing}"; R="$REPO/serduszkarum"
python3 "$TU/zloz_atlas.py"
REPO="$REPO" python3 "$TU/latki.py"
for p in "$TU"/latki/*.patch; do [ -s "$p" ] && (cd "$REPO" && git apply --check "$p" && git apply "$p" && echo "łatka: $(basename "$p")"); done
cp "$TU/wyjscie/app_atlas2.js" "$TU/wyjscie/app_atlas2.css" "$R/tools/"
(cd "$R" && python3 -I tools/build_site.py --data data --out site | tail -1)
rm -rf "$R/site/atlas" && cp -r "$TU/wyjscie/atlas" "$R/site/atlas"
echo "gotowe: $(ls "$R/site/atlas" | wc -l) plików w site/atlas; dalej: python3 -I anatomium/build_hub.py i publikacja index.html + fonts.css + atlas/*"
