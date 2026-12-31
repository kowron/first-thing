# Spacer po uchu – stan

Zlecenie: `../BRIEF_SPACER_UCHO.md`. Opis techniczny gotowej całości: `../OPIS_TECHNICZNY.md`, rozdział 12. Ten plik wystarcza, żeby podjąć pracę bez historii.

## Gotowe i sprawdzone

- **Trasa.** Przewód → błona → jama bębenkowa → jama sutkowa → jama → przedsionek → kanały i ślimak (oglądane z zewnątrz) → powrót. Przechodzi bez potknięć na tablecie w poziomie i w pionie, na telefonie (prawdziwy dotyk) i na komputerze (klawisze). Maskotka nigdzie nie wypada.
- **Dotykanie.** 189 struktur okolicy `o-jama-bebenkowa`; na każdym z czterech ekranów wszystkie da się dotknąć i każda pokazuje właściwą kartę: 134–136 wprost, 53–55 przez odsyłacz w karcie (nazwy zbiorcze i to, co leży za ścianą albo w kości).
- **Wycofane sceny.** `python3 proby/pokrycie.py`: z 196 różnych struktur 16 scen żadna nie zginęła. 180 jest w spacerze, 16 ma inne sceny (błędnik błoniasty, naczynia, fałdy, gruczoły).
- **Błędnik z zewnątrz jest z kości.** `model/kapsulka.py` liczy prawdziwą ścianę kostną (ok. 0,4 mm od światła) z otwartymi okienkami. W miejscu „Ślimak” ściana jest zdjęta od strony patrzącego: widać wrzecionko, blaszkę spiralną, oboje schodów, szparę osklepka i błoniasty przewód ślimakowy. Nic nie jest szklane; prześwit zostaje tylko przy „Za ścianą” i przy strukturach ukrytych w kości.
- **Karty** tylko z rejestrów: 216 kart, 239 miejsc nazw. 172 ze 176 nazw w pokojach widać na ekranie po „Pokaż mi to”; cztery drobne pokazują się prześwitem (kolec bębenkowy mniejszy, półkanał napinacza, więzadło pierścieniowate strzemiączka, mięsień gładki strzemiączka).
- **Gotowa strona działu** (`zbuduj.py wydanie`, próba `proby/wydanie.mjs` na czterech ekranach): wejście z trybu Zmysły w 1–2,5 s, powrót strzałką, szukanie prosto do struktury, systemowe „wstecz”, dzień i noc, źródła modeli. Konsola czysta, zero żądań na zewnątrz.
- **Waga i rysowanie.** 3 pliki, 1,42 MB (0,7 MB po spakowaniu). 22–146 tys. trójkątów na widok, 2–33 polecenia rysowania.
- **Bryły dla autorów okolic:** `wczytaj_bryly('ucho')`, 41 brył bez dziur, strona lewa.

- **Ucho z zewnątrz (mapka).** Przełącznik „w środku / z zewnątrz” nad mapką miejsc (`src/mapa.js`): to samo ucho co w okolicy `o-ucho` (`model/mapa.py` → `dane/ucho-mapa.json`, 39 tys. trójkątów), na nim ikonka maskotki w miejscu, w którym stoi, sześć stacji i przebyta droga. Skóra jest przejrzysta, wnętrze z tkanki. Obracanie to zwykła orbita pętli; ikonka, stacje i ślad są zawsze na wierzchu. „W środku” wraca dokładnie w to samo miejsce, stuknięcie w stację (na modelu albo w pasku) przenosi maskotkę, a „Wejdź tutaj” wchodzi do niej. Pierwsze wejście w sesji pokazuje ucho z zewnątrz przez ok. 2 s i wlatuje do przewodu. Próba prawdziwym dotykiem: `node proby/mapa.mjs tablet|pion|telefon` – po 18 sprawdzeń, bez uwag.

## Niesprawdzone

- Prawdziwy tablet i Safari. Tu obraz liczy procesor, więc płynności nie da się zmierzyć.

## Do zrobienia przez innych

- Poprawione 30.12: `przewod-sluchowy-wewnetrzny` należy w `dane/rejestr_obwodowy.json` do `ucho-wewnetrzne` (t. V, s. 385 i 447), nie do nerwu przedsionkowo-ślimakowego; karta w spacerze pokazuje to powiązanie.
- Gdy powstanie okolica ucha, kamea „Ucho” otworzy ją sama, a spacer dostanie w niej przycisk „Wejdź do ucha”.

## Jak uruchomić

Wszystko z `nerwowy/atlas/spacer`. Katalog roboczy: `ATLAS_SCRATCH` (dalej `S`), próby zapisują do `S/nerw/atlas/spacer/`.

```
node ../silnik/zbuduj.mjs --do ../silnik/wyjscie     # atlas.css potrzebny próbnej stronie (robi to też zbuduj.py strona)
node buduj.mjs && python3 proby/strona.py            # składa spacer i próbną stronę S/nerw/atlas/spacer/proba/index.html
node proby/kadry.mjs telefon a.png idz:jama pokaz:okienko-slimaka wyb:sciana-blednikowa la:      # arkusz ujęć → S/…/zrzuty/a.png
python3 model/karty.py                               # nazwy i karty po zmianie rejestrów; model bierze z model/posrednie/
model/zrob.sh                                        # przeliczenie całego modelu, ok. 3 min; siatki źródłowe są w model/zrodlo/
python3 model/mapa.py                                # ucho z zewnątrz do mapki, po zmianie brył okolicy o-ucho (20 s)
model/zrob.sh pak                                    # tylko błędnik z zewnątrz, pakowanie i karty, ok. minuty
```

## Co warto wiedzieć o silniku

- Silnik gry chodzi po osi rury. Tutaj oś jest jedną długą prostą wzdłuż −Z, więc współrzędne są zwykłe: `s = 70 − z`. X = przód, Y = góra, −Z = ku środkowi głowy, ucho prawe, zero w środku błony. Obrót kamery: 0 – przyśrodkowo, π/2 – do przodu, −π/2 – do tyłu.
- `SKALA` to milimetry ucha na wzrost maskotki: 1 wszędzie, 0,5 w przedsionku (tam cały pokój jest powiększony).
- Ściany zderzeń muszą być zwrócone przodem do powietrza. Ujścia kanałów w przedsionku są dla maskotki zatkane, dlatego napisy w głębi mają większy zapas (`zapas` w `src/napisy.js`).
- Dotyk rysuje numery etykiet w okienku 21×21 pikseli; drobne rzeczy (nerwy, więzadła, kosteczki) mają pierwszeństwo.
- Napisy nie zabierają dotyku: krótkie dotknięcie sprawdza najpierw nazwy (`pod` w `src/napisy.js`), a ruch zaczęty na nazwie chodzi normalnie.
- Na telefonie środek obrazu jest zsunięty pod kartę (`zsun` w `src/spacer.js`).
- Próby liczą klatki ręką i rysują w małej rozdzielczości, bo grafikę liczy procesor. Zrzut ma pełną.

## Czego nie próbować drugi raz

- Sprawdzania widoczności nazw samym promieniem: mięsień leżący tuż pod ścianą wychodził jako widoczny. Trzeba patrzeć przez `wskaz`, jak robi to `ujecia.mjs`.
- Dotykania nazwy zaraz po zdjęciu wyboru: napis znika w tej samej klatce i dotyk trafia w ścianę. Najpierw kilka klatek (tak robi teraz `struktury.mjs`).
- Klawiatury w próbie bez kliknięcia w ramkę: strona w ramce nie ma wtedy skupienia i klawisze nie działają.
- Dzielenia siatek po całych trójkątach: brzeg wychodzi poszarpany. `przytnij` w `model/kapsulka.py` tnie równo.
- Próby telefonu bez `<meta viewport>` w ramce: strona liczy się wtedy jako szeroka na 980 px.
- Wejścia z jamy sutkowej do wejścia (aditus) po stromym progu: maskotka się tam zatrzymywała. Dno jest obniżone, a do jamy schodzi się przyciskiem „Zeskocz na dno jamy bębenkowej”.
- Ucho z Z-Anatomy jest niedozwolone (licencja niekomercyjna).
