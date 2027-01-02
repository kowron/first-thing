#!/bin/bash
# pt_buduj.sh nazwa – buduje wersję 2 z gra/ do cache/pt/<nazwa> (zamrożona budowa; próby: W2R=…/cache/pt/<nazwa>)
cd "$(dirname "$0")/.."; O=$(cd ..; pwd)/cache/pt/$1; mkdir -p $O; W2O=$O node narzedzia/buduj_gre2.mjs && sha1sum $O/calosc2.out.js
