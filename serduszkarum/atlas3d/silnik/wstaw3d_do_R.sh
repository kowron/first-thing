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
# limit hostingu 512 plików: zbędne pliki 2D (mniejsze tła; a gdy tętnice i żyły są w 3D z planszami – wszystko poza 17 tablicami układu oddechowego: .odd.json, tło 2000 i miniatura)
python3 - "$TU" "$R/site/atlas" "$T3/wyjscie/uklady2d.json" <<'PY'
import sys, os, json
sys.dont_write_bytecode = True; sys.path.insert(0, sys.argv[1]); from zloz3d import zbedne2d
Z = zbedne2d(sys.argv[2], json.load(open(sys.argv[3]))); [os.remove(sys.argv[2]+'/'+f) for f in Z]; print('usunięte zbędne pliki 2D:', len(Z))
# lista ścieżek do parametru „remove” przy publikacji (narasta między uruchomieniami; to, co znów jest na stronie, z niej wypada)
L = os.path.dirname(sys.argv[3])+'/usun_z_serwera.json'; s = set(json.load(open(L))) if os.path.exists(L) else set(); P = 'serduszkarum/atlas/'
# obrazy plansz są teraz w paczkach (p<nr>-<motyw>.json): dawne osobne .webp trzeba usunąć z serwera, inaczej liczą się do limitu
s |= {P+'3d/plansze/'+pod+u['id']+'-'+m+'.webp' for pod in ('', 'z/', 'o/') if os.path.exists(sys.argv[2]+'/3d/plansze/'+pod+'plansze.json') for p in json.load(open(sys.argv[2]+'/3d/plansze/'+pod+'plansze.json'))['pl'] for u in [*p['uj'], {'id': 'mini-%s' % p['nr']}] for m in ('noc', 'dzien')}
s = sorted(f for f in s | {P+f for f in Z} if not os.path.exists(sys.argv[2]+'/'+f[len(P):])); json.dump(s, open(L, 'w'), indent=0); print('do usunięcia z serwera:', len(s), '→', L)
PY
echo "gotowe: $(find "$R/site/atlas/3d" -type f | wc -l) plików w site/atlas/3d ($(du -sh "$R/site/atlas/3d" | cut -f1)); wszystkich plików atlasu: $(find "$R/site/atlas" -type f | wc -l); dalej: python3 -I anatomium/build_hub.py i publikacja"
