#!/bin/bash
# na_wepnij.sh <katalog gry> – wpina tryb nauki z tego katalogu (gra_n) do podanego: nowe pliki + małe edycje (na_wepnij.py; edycja, która nie pasuje, jest wypisana jako BRAK). Można puścić drugi raz.
# Potem: node <katalog>/narzedzia/tematy_licz.mjs --2 i node <katalog>/narzedzia/buduj_gre2.mjs
N="$(cd "$(dirname "$0")/.."; pwd)"; G="$(cd "$1"; pwd)" || exit 1
cp $N/nauka.js $N/nauka.css $G/ && cp $N/panel/nauka-stan.js $N/panel/nauka-widok.js $G/panel/ && cp $N/tresc2/struktury_kart.json $N/tresc2/pytania.json $G/tresc2/ && cp $N/narzedzia/na_*.* $G/narzedzia/ || exit 1
echo '["A","B","C","D","E","F","G","H"]' > $G/narzedzia/tresc2.json
# podpisy.js: scalenie trójstronne (wersja wyjściowa w na_podpisy_baza.txt), żeby nie zgubić cudzych zmian
git merge-file $G/podpisy.js $N/narzedzia/na_podpisy_baza.txt $N/podpisy.js && echo "podpisy.js scalone"
python3 $N/narzedzia/na_wepnij.py $G
