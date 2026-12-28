# Spacer po uchu – stan na przerwę (28.12, wieczór)

Zlecenie: `../BRIEF_SPACER_UCHO.md`. Opis techniczny gotowej całości: `../OPIS_TECHNICZNY.md`, rozdział 12. Ten plik wystarcza, żeby podjąć pracę bez historii.

## Gotowe i sprawdzone

- **Trasa.** Przewód → błona → jama bębenkowa → jama sutkowa → jama → przedsionek → kanały i ślimak (oglądane z zewnątrz) → powrót. Tablet w poziomie, prawdziwy dotyk: 20 z 20 odcinków przechodzi, maskotka nigdzie nie wypada ani się nie klinuje.
- **Model** z siatek OpenEar (CC BY 4.0) z dobudowaną jamą bębenkową. Ściany porównane z rycinami Bochenka: wzgórek, okienka, obie wyniosłości, piramida, wyrostek ślimakowaty leżą jak w książce. Trójkąty na widok: 42–154 tys., polecenia rysowania: 2–33.
- **Karty** tylko z rejestrów. 216 kart, 223 miejsca nazw.
- **Dotykanie na tablecie w poziomie** (189 struktur okolicy `o-jama-bebenkowa`): wprost 130, przez odsyłacz w karcie 57, dwie nie dały się dotknąć: mięsień napinacz i odnoga wspólna. Obie są już poprawione i nazwę obu widać na ujęciach, ale po poprawce próba dotyku nie była powtórzona. Konsola czysta, zero żądań na zewnątrz.
- **Wejście z atlasu.** Zmysły → kamea „Ucho” → spacer (1–2 s). Strzałka: najpierw zamyka kartę, potem wraca do atlasu. Działa też szukanie (każda struktura spaceru), systemowe „wstecz” i trzy ponowne wejścia pod rząd. Sprawdzone na złożonej stronie atlasu, tablet w poziomie.
- **Sceny ucha.** 16 scen wycofanych, `o-jama-bebenkowa` jest teraz spacerem, kontrola rejestrów: 0 błędów.
- **Bryły dla autorów okolic:** `wczytaj_bryly('ucho')`, 41 brył bez dziur, strona lewa.
- **Wydanie:** `zbuduj.py strona` (sprawdzone) i `wydanie` (woła to samo, nieuruchamiane) dokładają `atlas/spacer/` (3 pliki, 1,28 MB, 0,6 MB po spakowaniu). Źródła modeli i licencje dopisane.

## W połowie

- **Dotykanie po ostatniej poprawce.** Miejsca, w których maskotka staje po „Pokaż mi to”, są wybrane przez patrzenie (`proby/ujecia.mjs` → `model/ujecia.json`): 173 ze 177 nazw widać na ekranie, 172 z nich zza pleców maskotki. Czterech nie widać z żadnego stanowiska: kolec bębenkowy mniejszy, półkanał napinacza, więzadło pierścieniowate strzemiączka, mięsień gładki strzemiączka – pokazują się przez kartę albo prześwitem. Pełna próba dotyku pokazuje stan sprzed tej zmiany.
- **Pozostałe ekrany.** Telefon (390×844) obejrzany na kilku ujęciach: karta, nazwy i przyciski się mieszczą. Pion (800×1280) i komputer trzeba dopiero obejrzeć. Trasa i dotykanie struktur przeszły tylko na tablecie w poziomie. Prawdziwego tabletu i Safari nie da się tu sprawdzić.

## Następne kroki, po kolei

1. Obejrzeć `node proby/kadry.mjs tablet a.png pokaz:kolec-bebenkowy-mniejszy pokaz:wiezadlo-pierscieniowate-strzemiaczka pokaz:polkanal-miesnia-napinacza-blony-bebenkowej pokaz:miesien-gladki-strzemiaczka` i zdecydować, czy wystarczy prześwit. Punkty i stanowiska przelicza się tylko po zmianie modelu (kolejność w nagłówku `model/zrob.sh`).
2. `node proby/trasa.mjs` dla: pion, telefon, komputer (tablet przechodzi).
3. `node proby/struktury.mjs ROZMIAR 0 95` i `… 95 95` dla każdego rozmiaru (dwa naraz, ok. 5 minut). Cel: zero nieosiągalnych.
4. Krótkie zestawienie dla scen wycofanych: każda ich struktura jest dotykalna w spacerze albo jest w innej scenie. Przed ostatnimi napisami brakowało czterech (grupa ćwiartek, dołek skalisty, dwa prążki) i wszystkie zostały dopisane; trzeba to tylko potwierdzić skryptem.
5. `python3 ../narzedzia/zbuduj.py strona --do $ATLAS_SCRATCH/nerw/atlas/spacer/atlas_proba`, potem `node proby/wejscie.mjs 1280 800 tablet`, `800 1280 pion`, `390 844 telefon`.
6. Sześć–osiem zrzutów końcowych, wpis w `../STAN.md`, raport według ostatniego rozdziału zlecenia.

Wygląd: właściciel chce realizmu, a nie „szkła” ani kolorowanki. Wnętrza (przewód, jama, przedsionek) to spełniają. Najbardziej „szklane” są kanały i ślimak oglądane z zewnątrz – jeśli zostanie czas, tam warto dodać kość i światło (materiał `blednik` w `src/swiat.js`, krycie `szklo` w `MIEJSCA`).

## Jak uruchomić

Wszystko z `nerwowy/atlas/spacer`. Katalog roboczy: `ATLAS_SCRATCH` (dalej `S`), próby zapisują do `S/nerw/atlas/spacer/`.

```
node ../silnik/zbuduj.mjs --do ../silnik/wyjscie     # atlas.css potrzebny próbnej stronie (robi to też zbuduj.py strona)
node buduj.mjs && python3 proby/strona.py            # składa spacer i próbną stronę S/nerw/atlas/spacer/proba/index.html
node proby/kadry.mjs telefon a.png idz:jama pokaz:okienko-slimaka wyb:sciana-blednikowa la:      # arkusz ujęć → S/…/zrzuty/a.png
python3 model/karty.py                               # nazwy i karty po zmianie rejestrów; model bierze z model/posrednie/
model/zrob.sh                                        # przeliczenie całego modelu, ok. 2 min; siatki źródłowe są w model/zrodlo/
```

## Co warto wiedzieć o silniku

- Silnik gry chodzi po osi rury. Tutaj oś jest jedną długą prostą wzdłuż −Z, więc współrzędne są zwykłe: `s = 70 − z`. X = przód, Y = góra, −Z = ku środkowi głowy, ucho prawe, zero w środku błony. Obrót kamery: 0 – przyśrodkowo, π/2 – do przodu, −π/2 – do tyłu.
- `SKALA` to milimetry ucha na wzrost maskotki: 1 wszędzie, 0,5 w przedsionku (tam cały pokój jest powiększony).
- Ściany zderzeń muszą być zwrócone przodem do powietrza. Ujścia kanałów w przedsionku są dla maskotki zatkane, dlatego napisy w głębi mają większy zapas (`zapas` w `src/napisy.js`).
- Dotyk rysuje numery etykiet w okienku 21×21 pikseli; drobne rzeczy (nerwy, więzadła, kosteczki) mają pierwszeństwo.
- Na telefonie środek obrazu jest zsunięty pod kartę (`zsun` w `src/spacer.js`).
- Próby liczą klatki ręką i rysują w małej rozdzielczości, bo grafikę liczy procesor. Zrzut ma pełną.

## Czego nie próbować drugi raz

- Sprawdzania widoczności nazw samym promieniem: mięsień leżący tuż pod ścianą wychodził jako widoczny. Trzeba patrzeć przez `wskaz`, jak robi to `ujecia.mjs`.
- Dotykania nazwy zaraz po zdjęciu wyboru: napis znika w tej samej klatce i dotyk trafia w ścianę. Najpierw kilka klatek (tak robi teraz `struktury.mjs`).
- Próby telefonu bez `<meta viewport>` w ramce: strona liczy się wtedy jako szeroka na 980 px.
- Wejścia z jamy sutkowej do wejścia (aditus) po stromym progu: maskotka się tam zatrzymywała. Dno jest obniżone, a do jamy schodzi się przyciskiem „Zeskocz na dno jamy bębenkowej”.
- Ucho z Z-Anatomy jest niedozwolone (licencja niekomercyjna).
