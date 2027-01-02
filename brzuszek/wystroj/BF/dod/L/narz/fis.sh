#!/bin/bash
# szybki przegląd fiszek: narz/fis.sh KATALOG [ile kart zrobionych]
cd "$(dirname "$0")/../../.."
K=dod/L/proby/$1
export SKIP=${2:-6}
node dod/L/narz/sesja.js $K tel przod,tyl,wpisz,ruch
node dod/L/narz/sesja.js $K kom przod,tyl
python3 gen/ark.py dod/L/ark/$1.png 1000 $K/tel_przod.png $K/tel_tyl.png $K/tel_wpisz.png
python3 gen/ark.py dod/L/ark/$1k.png 700 $K/kom_przod.png $K/kom_tyl.png
python3 gen/ark.py dod/L/ark/$1r.png 800 $K/tel_ruch1.png $K/tel_ruch2.png $K/tel_ruch3.png $K/tel_ruch4.png $K/tel_ruch5.png
