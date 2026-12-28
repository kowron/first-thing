# Dziennik atlasu układu nerwowego i zmysłów

- 28.12, 11:20 – SILNIK (podstawa techniczna i cała postać): start. Pliki: `silnik/`, `dane/nerwy/`, `narzedzia/`, `BRIEF_OKOLICA.md`, `OPIS_TECHNICZNY.md`; próbna strona powstaje w katalogu roboczym `nerw/atlas/proba/`.
- 28.12, 11:17 – WIZJA (wygląd i obsługa, wzorce, warianty): start. Pliki: `WIZJA.md`, `wizja/` (działające wzorce i pliki stylu); robocze w `S/nerw/atlas/wizja/`.
- 28.12, 11:20 – REJESTR-OBWODOWY (co z obwodowego układu nerwowego wchodzi do atlasu; podział na okolice i schematy): start. Pliki: `dane/rejestr_obwodowy.json`, `dane/rejestr_obwodowy.md`, `dane/sceny_obwodowy.json`.
- 28.12, 12:06 – REJESTR-OBWODOWY: gotowe. `dane/rejestr_obwodowy.json` (761 struktur; opis pól na początku pliku) i to samo jako drzewo w `dane/rejestr_obwodowy.md`; `dane/sceny_obwodowy.json`: 21 okolic 3D i 96 schematów, każdy z listą struktur, kolejnością budowy, wielkością pracy i numerami rycin do porównania układu.
  - Identyfikator to nazwa polska według tej samej reguły co `slug()` w `narzedzia/nerwy.py`; struktury wspólne z częścią ośrodkową i ze Zmysłami mają pole `wspolne` – tam powinny dostać ten sam identyfikator.
  - Nazwy zbiorcze (np. „nerwy krótkie splotu ramiennego”) mają pole `grupa` i spis `czesci` – co podświetlić po dotknięciu.
  - Pole `model` mówi, co ma gotową bryłę w pobranych modelach. Bez nazw zbiorczych: 219 struktur ma ją gotową, 76 częściową, 235 trzeba zbudować, 66 to miejsca (otwory, kanały, szczeliny). Wpisy porównane z mapą nazw z `zrodla_modeli/mapa_nazw/`. Najwięcej do zbudowania: szyja głęboka, miednica i krocze, jama brzuszna, klatka piersiowa, twarz głęboka i kość skroniowa.
  - `podpisy` w okolicach: kolejność od najważniejszego (telefon bierze pierwsze 8, tablet 12, komputer najwyżej 16).
- 28.12, 12:25 – REJESTR-PIEŃ (pień mózgu: rdzeń przedłużony, most, śródmózgowie – co wchodzi do atlasu, podział na okolice i schematy): start. Pliki: `dane/rejestr_pien.json`, `dane/rejestr_pien.md`, `dane/sceny_pien.json`.
- 28.12, 12:41 – REJESTR-KRESOMÓZGOWIE (półkule mózgu: powierzchnie, płaty, bruzdy i zakręty, kora i ośrodki, węchomózgowie i układ limbiczny, jądra podstawne, istota biała, komora boczna – co wchodzi do atlasu, podział na okolice i schematy): start. Pliki: `dane/rejestr_kresomozgowie.json`, `dane/rejestr_kresomozgowie.md`, `dane/sceny_kresomozgowie.json`.
