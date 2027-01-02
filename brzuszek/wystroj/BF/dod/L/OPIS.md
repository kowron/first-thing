# Dodatek L – Łacina i fiszki

Budowanie: `dod/L/narz/zloz.sh L` (motywy + źródła → `kod.js`, `styl.css`, potem strona do `out/L`). Całość z innymi: `python3 zloz.py N L W`.
`kod.js` i `styl.css` powstają ze `src/` – nie poprawiać ich ręcznie. Wspólna myśl: **gwiozda jest miarą nauki**, jeden płatek to jedna nazwa albo jedna karta: gładki – nowa, bursztynowy – do powtórki, ciemny i nacięty – umiem.

## Co jest i gdzie
| Miejsce | Co widać | Kod |
|---|---|---|
| Plakaty 6 światów | jama ustna: bukiet zębów na własnych nerwach w wazonie z gardła, liście to języki; przewód: żołądek na przełyku i pętle na krezce; gruczoły: wątroba, triada w więzadle, dwunastnica z trzustką; mocz: pęcherz jak przecięta cebulka (poziom moczu = postęp), nerka i nefron; płciowe: serce z papieru złożonego na pół, narządy homologiczne naprzeciw siebie; preparaty: słoje na półce z koronką | `src/a_plakaty.js`, `WY.S['sw-<id świata>']` (`t` telefon, `k` od 700 px; `lo:1` = gałązka, która bierze tylko wolne miejsce) |
| Kafelki światów | gwiozda z narządem przypięta w rogu, pasek jak rozwinięta gwiozda; 100% = limonkowa tarcza | `lKaf`, `.l-kaf` |
| Karta postępu | „brzuszek”: gwiozda z 48 płatkami, w tarczy podnosi się koronkowa fala; legenda z tych samych płatków | `bigRing`, `lSwiat`, `lTarcza`, `.l-br` |
| Działy | mała gwiozda: 0% – narząd działu, dalej procent, 100% – narząd na limonkowym papierze | `lRing`, `LMZ` (który narząd do którego działu) |
| Szufladka | malowany front z muszlowym uchwytem; pusta albo z wystającymi fiszkami | `zCard`, motywy `l_szuf0/1` |
| Fiszka | awers: kartka złożona na pół, zamknięta małą gwiozdą zestawu; dotknięcie otwiera dwa skrzydła (0,42 s); rewers: ta sama gwiozda w dużej skali, bieżąca karta to płatek na godzinie dwunastej; kartki pod spodem topnieją do końca zestawu; wstęgi „umiem / jeszcze raz” przy przesuwaniu | `src/c_fiszka.js`: `lPrzod`, `lTyl`, `lFit` (dopasowanie do tekstu), `flip`; `src/b.css` |
| Pasek nad kartą | jeden ząbek = jedna karta, kolor = wynik | `lZest`, `lPasek`, `.l-rz` |
| Wpisywanie, ABCD, „Naucz się” | gwiozda zestawu przypięta do koronki, po rundzie na karcie podsumowania | `lBro`, `checkpointView` |
| Wynik | płatek = nazwa; bursztynowe z linią cięcia trzeba jeszcze dociąć, te same płatki stoją przy nazwach na liście | `lWynik`, `.l-wy`, `.l-cia` |
| Między zestawami | koronka u góry, od dołu wschodzi gwiozda zestawu z narządem działu (tylko w wolnym miejscu pod tekstem) | `interlude`, `.l-in` |
| Cały dział opanowany | gwiozda nad komunikatem | `celebrate`, `.l-swi` |
| Lista nazw | gwiozda świata w nagłówku | `WY.S['sw-lista']` |

## Usterki naprawione przy okazji
Wielka litera w tle nachodziła na przypis i na pytanie (zastąpiona); przypis „s. Bochenek, t. III, s. 13” → „Bochenek, t. III, s. 13”, zakresy stron nie łamią się w połowie; plansza między zestawami przy 320 px ucinała długie słowa; próbka wpisywania „cor” (serce, z innej strony) → „ren”.

## Jak rozwinąć
- **Nowy motyw:** funkcja w `narz/m_*.py` albo nowy plik `narz/ml_<nazwa>.py` z `pieces()`; na stronie nazywa się `l_<id>`. Zapis zwarty robi `narz/pak.py`, rozwija go `lRoz` przy pierwszym użyciu. Podgląd na gwiazdach: `node narz/ikony.js WYJ.png`.
- **Nowy dział Łaciny:** dopisać `id: 'motyw zapasowy'` w `LMZ` (`src/b_gwiozda.js`); bez wpisu dostaje ząb.
- **Nowy świat:** `WY.S['sw-<id>']` i wpis w `LMZ`.
- `cienkie` i `trzustka` ma też dodatek N – `latki.py` wycina moją kopię, gdy N jest w zestawie (−14 KB). Z motywów N korzystam, gdy są na stronie: `usta`, `slinianki`, `podniebienie`, `siec`, `moczowody`, `jadro`, `przekroj`, `jajnik`, `srom`, `dno`.

## Sprawdzanie (`dod/L/narz/`)
`fis.sh NAZWA` fiszki · `sesja.js`, `stany.js`, `nast.js` stany i klatki · `dom.js`, `swiaty.js`, `lista.js` strony · `uklad.js` położenie tekstów względem bazy (wcześniej zbudować bazę do `proby/baza_site`) · `stres.js` wszystkie nazwy na karcie: zderzenia tekstu z ozdobą · `logika.js` te same dotknięcia, klawisze i przesunięcia na bazie i nowej stronie → ten sam zapis · `plyn.js` płynność · `safari.js` WebKit (`../C/pw/wk.sh dod/L/narz/safari.js KATALOG`). `WER=NLW` przełącza testy na złożoną stronę.

## Czego nie ruszałem
Danych, zapisu postępu, kolejności i nazw przycisków, przeciągania i skrótów klawiszowych, zasad powtórek, konfetti, kolorów stanów na listach.
