#!/bin/bash
# Oglądanie regionu w prawdziwym silniku (jedno polecenie): skleja dane i robi zrzuty do T3/podglad/<katalog>/
#   bash pok_src/podglad.sh zoladek [--ekran pc,tab,tel] [--m dzien] calosc="lot('calosc')" zol="pick('p-zoladek')" bliżej="pick('p-odzwiernik')" kadr="zoom([34,-128,1098],4,20,5)"
# okolice do lot(): calosc usta gardlo przelyk zoladek jelita watroba otrzewna odbytnica
T3="$(cd "$(dirname "$0")/.." && pwd)"; cd "$T3"; python3 lib/pok.py sklej; exec node silnik/podglad_pok.js "$@"
