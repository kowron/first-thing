#!/bin/bash
# Wstawia atlas 3D układu pokarmowego do repozytorium (robi to osoba składająca stronę; skrypt nie rusza gita i niczego nie publikuje):
#   bash T3/silnik/wstaw_pok_do_B.sh [katalog repozytorium]
# Kolejność: 1) bash T3/silnik/wstaw3d_do_R.sh (silnik i panel w Serduszkarum muszą być z tej samej wersji – Brzuszek bierze je stamtąd), 2) ten skrypt, 3) python3 -I anatomium/build_hub.py, 4) publikacja (lista plików do usunięcia z serwera: T3/wyjscie/usun_z_serwera.json).
# Gra (ludzik „Połącz anatomię z histologią” + brzuszek/gra/) jest osobnym krokiem i DOMYŚLNIE WYŁĄCZONA: Z_GRA=1 bash T3/silnik/wstaw_pok_do_B.sh (najpierw node gra/narzedzia/buduj_gre.mjs albo Z_GRA=buduj)
set -e
GRA=""; [ "${Z_GRA:-0}" = 1 ] && GRA="--gra"; [ "${Z_GRA:-0}" = buduj ] && GRA="--gra --buduj"
TU="$(cd "$(dirname "$0")" && pwd)"; T3="$(dirname "$TU")"; REPO="${1:-/home/user/first-thing}"; B="$REPO/brzuszek"
python3 "$TU/zloz_pok.py" ${ZLOZ_OPCJE_POK:-} $GRA
python3 "$TU/latki_brz.py" "$REPO"
cp "$T3/wyjscie_pok/app_atlas_pok.js" "$T3/wyjscie_pok/app_atlas_pok.css" "$B/tools/"
(cd "$B" && python3 -I tools/build_site.py --data data --out site | tail -1)
rm -rf "$B/site/atlas" && cp -r "$T3/wyjscie_pok/atlas" "$B/site/atlas"
rm -rf "$B/site/gra"; if [ -n "$GRA" ]; then cp -r "$T3/wyjscie_pok/gra" "$B/site/gra"; echo "gra: $(find "$B/site/gra" -type f | wc -l) plików w brzuszek/site/gra"; fi
[ -f "$REPO/serduszkarum/site/atlas/3d/atlas3d.js" ] && cmp -s "$T3/wyjscie/atlas3d/atlas3d.js" "$REPO/serduszkarum/site/atlas/3d/atlas3d.js" || echo "UWAGA: serduszkarum/site/atlas/3d ma inną wersję silnika niż T3/wyjscie – najpierw wstaw3d_do_R.sh"
echo "gotowe: $(find "$B/site/atlas" -type f | wc -l) plików w brzuszek/site/atlas ($(du -sh "$B/site/atlas" | cut -f1)); dalej: python3 -I anatomium/build_hub.py i publikacja"
