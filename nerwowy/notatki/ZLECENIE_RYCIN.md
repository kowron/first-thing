# Zlecenie dla rysującego – paczka nowych rycin

Dostajesz numer paczki (R01–R12, `PLAN_NOTATEK.md`, rozdział 7). Wynik: pliki `nerwowy/notatki/ryciny/<id>.svg` albo `.webp`. Rysujesz dopiero po kontroli rozdziału – numery i nazwy muszą się zgadzać z tabelą w tekście.

**Źródło:** gotowy rozdział w `rozdzialy/` (nazwy, kolejność, numery), potem strony książki podane w nagłówku podrozdziału (`narzedzia/ksiazka.py czytaj`, obrazy stron – `ZLECENIE_PISARZA.md`, punkt 6). Z książki bierzesz fakty, nie obrazek: nie odrysowuj jej rycin ani rycin żadnego atlasu. Pokazuj tylko to, co jest w tekście.

**Dwa rodzaje** (w planie przy każdej pozycji):
- **Podkład z atlasu** – zdjęcie sceny naszego atlasu bez napisów, na nim numery w kółkach, odnośniki i legenda. Zdjęcie robi polecenie `zdjecie({okolica, az, el, cel, szer, px, tlo, punkty})` silnika atlasu (`../atlas/OPIS_TECHNICZNY.md`, rozdział 7; `../atlas/UMOWA_SCHEMATY.md`, punkt 4); oddaje też miejsce każdej struktury na obrazie, więc kropki stawiaj z `punkty`, a nie na oko. Ujęcie startowe = widok podany w planie. Wynik `.webp` do 300 KB, z polem `noc: jasna` w opisie ryciny. Pierwsza osoba, która to robi, zapisuje skrypt w `narzedzia/podklad.mjs`, żeby następne go użyły.
- **Rysunek** – własny SVG według `FORMAT.md`, punkt 5c: barwy ze zmiennych strony, napisy co najmniej 1/38 szerokości, proporcje między 4:3 a 1:1.

**Zasady obrazu**
1. Jedna myśl na rycinę – ta z planu. To, o co się pyta, jest największe i najmocniejsze.
2. Numery w kolejności tabeli z tekstu; legenda w tej samej kolejności, obok albo pod spodem, nazwa plus najwyżej kilka słów.
3. Te same barwy znaczą to samo we wszystkich rycinach: ruch, czucie, współczulne, przywspółczulne, tętnica, żyła, płyn, istota szara, biała – tylko zmienne z formatu. Gdzie odpowiednikiem jest plansza atlasu, barwy części jak w atlasie.
4. Kształt ma być naturalny i rozpoznawalny w sekundę; schemat może być uproszczony, ale proporcje i wzajemne położenie prawdziwe. Przy przekroju i widoku napis: skąd patrzymy, gdzie przód i tył, prawa i lewa.
5. Odnośniki się nie krzyżują i nie przechodzą przez napisy. Czytelne w panelu szerokości dłoni i na telefonie.
6. Żadnych twarzy, patrzących oczu, postaci ani stworków, także przypadkowych. Zwykły zarys głowy z profilu lub tułowia jest w porządku.
7. Bez nazwisk, lat, wymiarów.

**Praca:** najpierw sama bryła lub układ bez napisów i zrzut; gdy dobry – numery i legenda. Oglądaj każdą wersję w trzech szerokościach (panel ok. 380 px, telefon 360 px, cały ekran) i w nocy. Zwykle 2–4 rundy. Na końcu `sprawdz.py` rozdziału bez błędów i porównanie z tekstem pozycja po pozycji.

**Raport:** które ryciny gotowe, ewentualne niezgodności tekstu z planszą lub książką, co warto poprawić w podpisie.
