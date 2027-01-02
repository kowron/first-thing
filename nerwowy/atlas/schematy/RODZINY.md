# Rodziny schematów

Rodzinę schematu bierze się z kolejki (`dane/kolejka.json`), a gdy schematu tam nie ma – ze słowa „forma” w pliku sceny. Tabelę słów i liczb odświeża `node dane.mjs`. Każda rodzina ma krótką postać danych (`../BRIEF_SCHEMAT.md`) i szkic, który `zeszyt.mjs` układa z rejestru.

| rodzina | schematów | słowa w scenach | kod | klocek | wzór w `s/` |
|---|---|---|---|---|---|
| Przekrój | 88 | przekrój | `przekroj` | `przekroj({ podklad })` | `s-przekroj-rdzenia`, `s-przekroj-wzgorki-gorne`, kilka obok siebie `s-przekroje-konczyny-gornej` |
| Przekrój narządu | 73 | przekrój narządu | `narzad` | `narzad({ podklad })` albo własne pola z tkanek | `s-galka-przekroj`, `s-skora-warstwy`, `s-siatkowka-warstwy` |
| Droga | 51 | droga | `droga` | `droga()`; krótka droga, łuk, krąg: `polaczenia()` | w dół `s-droga-czerwienno-rdzeniowa`, w górę `s-drogi-rdzeniowo-opuszkowe` |
| Drzewko nerwu | 41 | drzewko nerwu | `drzewko` | `drzewko()` | `s-nerw-udowy` |
| Schemat połączeń | 40 | schemat połączeń | `polaczenia` | `polaczenia()`; na podkładzie anatomicznym: `plansza` (STAN_POLACZENIA.md) | `s-cialo-suteczkowate`; plansza: `s-pien-a-uklad-limbiczny` |
| Drzewko naczyń | 13 | drzewko naczyń | `naczynia` | `naczynia()` | `s-tetnica-oczna` |
| Mapa skóry | 9 | mapa skóry, narząd | `mapa-skory` | `narzad({ rodzina: 'mapa-skory', podklad, pola })`, kilka ujęć: `obok` | `s-jezyk`, `s-wlosy-rodzaje` |
| Splot | 8 | splot | `splot` | `splot()`; splot autonomiczny bez korzeni: `drzewko({ rodzina: 'splot' })` | `s-splot-ledzwiowy` |
| Obieg | 8 | obieg | `obieg` | `obieg()` | `s-droga-lez` |

Tablic nie ma: pokazuje się na postaci. Pięć schematów oznaczonych w scenach polem `wyjatek` robi się jak zwykłe schematy swoich rodzin.

Rysunek ręczny – `schemat({ …, rysuj(R) { … } })` – zostaje dla pojedynczych schematów, których nie da się zapisać krótko. Tak powstały trzy wzorcowe: `s-splot-ramienny`, `s-nerw-twarzowy` i `s-droga-korowo-rdzeniowa`. Taki schemat potrzebuje osobnego układu na wąski ekran: `...waskieDrzewko()` albo `...waskiSplot()` z danymi i pola `naWaskim` (co świeci zamiast struktur, których na nim nie ma).

Obrazy tkanek (podkłady) robi malarz: `malarz/malarz.py` z kształtów w `plytki/*.js` i `s/*.js`; półkule – `malarz/z_wolumenu.py` i `malarz/posrodkowy.py` (wolumen mózgowia), ciało i narządy – `malarz/z_modelu.py` (bryły) i `malarz/z_ciala.py` (przekroje kończyn i oczodołu razem z nerwami). Spis i wagi: `node podklady.mjs`. Który podkład do którego schematu: `malarz/propozycje.mjs`.
