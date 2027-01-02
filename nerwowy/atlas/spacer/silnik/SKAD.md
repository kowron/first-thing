# Skąd są te pliki

Kopie z gry „Spacer po przewodzie pokarmowym” (`serduszkarum/atlas3d/gra/`), bez zmian w działaniu:

| Plik | Skąd | Zmiana |
|---|---|---|
| `rura.js` | `silnik/rura.js` | – |
| `fizyka.js` | `silnik/fizyka.js` | tylko adres jednego importu (`bez_ust.js` zamiast ruchów jamy ustnej) |
| `kamera.js` | `silnik/kamera.js` | – |
| `maskotka.js` | `maskotki/maskotka.js` | – |
| `bez_ust.js` | nowy | dwie stałe, o które pyta fizyka |

Pętla spaceru (`src/petla.js`) ma przeniesione z `gra/gra.js` funkcje ruchu, kamery i rysowania – te same stałe, więc chodzi się i skacze tak samo jak w grze.
