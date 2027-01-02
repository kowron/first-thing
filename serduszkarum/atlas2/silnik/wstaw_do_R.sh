#!/bin/bash
# Wstawia nowy atlas (tętnice, żyły, układ oddechowy) do repozytorium i usuwa z budowy strony stary. Robi to osoba składająca stronę, nie rysownik:
#   bash A/silnik/wstaw_do_R.sh [katalog repozytorium]            – wstawia; pliki starego atlasu zostają w repozytorium, ale strona ich nie używa
#   USUN_STARY=1 bash A/silnik/wstaw_do_R.sh [katalog]            – dodatkowo kasuje źródła starego atlasu (lista: USUN w latki.py)
#   ATLAS_POMIN="reka.zyly nos" bash A/silnik/wstaw_do_R.sh       – bez wskazanych warstw (gdy jeszcze nie przeszły kontroli)
set -e
TU="$(cd "$(dirname "$0")" && pwd)"; REPO="${1:-/home/user/first-thing}"; R="$REPO/serduszkarum"
python3 "$TU/zloz_atlas.py"
REPO="$REPO" python3 "$TU/latki.py"
for p in "$TU"/latki/*.patch; do [ -s "$p" ] && (cd "$REPO" && git apply --check "$p" && git apply "$p" && echo "łatka: $(basename "$p")"); done
cp "$TU/wyjscie/app_atlas2.js" "$TU/wyjscie/app_atlas2.css" "$R/tools/"
if [ -n "$USUN_STARY" ]; then (cd "$REPO" && PYTHONPATH="$TU" python3 -c "import latki; print('\n'.join(latki.USUN))" | while read -r f; do [ -e "$f" ] && rm -rf "$f" && echo "usunięte: $f"; done); fi
(cd "$R" && python3 -I tools/build_site.py --data data --out site | tail -1)
rm -rf "$R/site/atlas" && cp -r "$TU/wyjscie/atlas" "$R/site/atlas"
echo "gotowe: $(ls "$R/site/atlas" | wc -l) plików w site/atlas; dalej: python3 -I anatomium/build_hub.py i publikacja index.html + fonts.css + atlas/*"
