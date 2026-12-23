export const meta = {
  name: 'gra-narzady',
  description: 'Gra, wersja 2: narządy związane z przewodem pokarmowym – wątroba z drogami żółciowymi oraz trzustka ze śliniankami (po jednym Opusie)',
  phases: [{ title: 'Długie krainy (Opus, po jednym agencie)' }],
}
const T3 = '/tmp/claude-0/s/560123589124/scratchpad/t3d', S = '/tmp/claude-0/s/560123589124/scratchpad'
const WSP = `Pisz po polsku. T3 = ${T3}, S = ${S}. PIERWSZA CZYNNOŚĆ: jeśli istnieje plik T3/STOP_NOWYCH, nie zaczynaj i zakończ z uwagą „nie zaczęte – STOP_NOWYCH” (kto zaczął wcześniej, pracuje normalnie do końca). Jeśli istnieje T3/dziennik/GRA-<TWOJE ZLECENIE>.md, przejmij od miejsca przerwania. Przeczytaj w całości T3/GRA.md (słowa użytkownika), T3/BRIEF_GRA.md (kontrakt) i T3/USTALENIA.md, dział GRA.
To jest DŁUGA ROBOTA DLA JEDNEJ OSOBY: masz ją zrobić sam od początku do końca, żeby całość miała jedną rękę. OSZCZĘDZAJ LIMIT: z GRA.md i USTALENIA.md czytaj tylko działy, których potrzebujesz; obrazy oglądaj na arkuszach. Wzór wersji 2, który już działa w całej grze: dziennik/GRA-SWIAT-WATROBA.md i gra/swiat/calosc-watroba.js (nakładka na calosc.js, brodawka z rozwidleniem) – podłącz się tak samo. Równolegle pracują inni i nie wolno wejść im w drogę:
- GRA-WYKONCZENIE1 (Opus; SCALENIE skończone) jest właścicielem gra/gra.js, gra/panel*, gra/trasa.json, gra/silnik/* i wszystkich krain rozdziału 15 (usta, żołądek, jelita). Tych plików NIE zmieniasz. Czytasz je na bieżąco: gra/swiat to wzór zapisu i jakości (jelita: ciag.js, jelita-mikro.js, krypta-jelitowa.js, sciana-jelita.js; usta: gora.js, wnetrze-zeba.js), opis kontraktu: gra/PROJEKT.md i dzienniki GRA-SWIAT-*.md. Gdy brakuje czegoś w silniku, robisz to we własnym pliku i opisujesz potrzebę w USTALENIA.md, dział GRA.
- MASKOTKA robi gra/maskotki/. Treść kart (gra/tresc) piszą Sonnety: używaj gotowych, a gdzie jeszcze ich nie ma, zostaw miejsce z polem karta i roboczym id.
- Własna strona próbna w gra/podglad/<twoja>.html, na kopii silnika tylko do czytania; port własny. Zapisujesz tylko swoje pliki i dziennik, nic nie publikujesz, gita nie ruszasz, zatrzymujesz tylko własne procesy, polecenia do minuty.
ZASADY WYGLĄDU: zawsze otoczeni narządem z każdej strony, także za plecami kamery; żadnych przekrojów, okienek ani pustki. Kształty i wymiary z atlasu (pok/*.json, pok/tor_*.json) i z książek, histologia wyłącznie z Junqueiry (S/zrodla_dod/junqueira.txt i skany junqueira.pdf, rozdział 16, strony książki 351–372 = pdf 362–383). Ciepło, wilgotno, świetliście, ładnie, nigdy obrzydliwie. Limity: 250 tys. trójkątów i 60 rysowań w kadrze, płynnie na telefonie.
Co 20–30 minut wpis w dzienniku ze stanem, tak żeby po przerwaniu następna osoba mogła przejąć. Oglądaj własne zrzuty (telefon 390×780 i komputer) po każdym większym kroku i poprawiaj, aż będzie robić wrażenie.`
const RAP = { type: 'object', additionalProperties: false, required: ['gotowe', 'niegotowe', 'watpliwosci', 'uwagi'], properties: { gotowe: { type: 'array', items: { type: 'string' } }, niegotowe: { type: 'array', items: { type: 'string' } }, watpliwosci: { type: 'array', items: { type: 'string' } }, uwagi: { type: 'string' } } }
const Z = {
  watroba: ['SWIAT-WATROBA', `WERSJA 2 GRY, część pierwsza: wejście przez brodawkę większą dwunastnicy do dróg żółciowych, pęcherzyka i w głąb wątroby. Ma być w 100% scalone z resztą: ten sam styl, żadnych granic ani ekranów ładowania. Pliki: gra/swiat/{brodawka,przewod-zolciowy,pecherzyk,przewod-watrobowy,zrazik,zatoka,kanalik-zolciowy,przestrzen-wrotna,komora-hepatocytu}.js i gra/tory/tor_watroba.json (z pok/tor_watroba.json i siatek regionu watroba).
(1) Brodawka ze zwieraczem, który otwiera się po posiłku: trzeba trafić w moment; pod prąd żółci do przewodu żółciowego wspólnego; rozwidlenie do przewodu trzustkowego (zostaw czyste, zamykane wejście dla innej osoby).
(2) Przewód pęcherzykowy z zastawką spiralną jako kręty tunel; pęcherzyk: jezioro gęstej, złotej żółci, wysoki nabłonek z fałdami, zagęszczanie (woda ucieka przez ścianę), skurcz po sygnale z jelita wyrzuca maskotkę z żółcią.
(3) Przewody wątrobowe coraz węższe aż do przestrzeni wrotnej (triada: tętniczka, żyłka, przewodzik), a stamtąd do zrazika.
(4) Zrazik od środka: korytarze zatok między beleczkami hepatocytów, krew płynie ku żyle środkowej, śródbłonek z okienkami, makrofagi wątrobowe, przestrzeń okołozatokowa z komórkami gwiaździstymi, kanaliki żółciowe między hepatocytami jako wąskie szczeliny płynące w przeciwną stronę; strefy zrazika i zraziki klasyczny, wrotny, wątrobowy pokazane w świecie (barwą, znakami), nie przekrojem.
(5) Wnętrze hepatocytu jako wielka hala: jądro (często dwa), mitochondria, siateczka gładka i szorstka, glikogen, krople tłuszczu.
Powroty: z prądem żółci do dwunastnicy. Pola karta, groza i zapis jak w innych krainach.
CZAS: ok. 2 godzin.`],
  trzustka: ['SWIAT-TRZUSTKA', `WERSJA 2 GRY, część druga: trzustka i wielkie ślinianki, w 100% scalone z resztą. Pliki: gra/swiat/{przewod-trzustkowy,pecherzyk-trzustkowy,wyspa,slinianka-przyuszna,slinianka-podszczekowa,slinianka-podjezykowa,przewod-slinowy}.js oraz gra/tory/{tor_trzustka,tor_slinianki}.json (z pok/tor_watroba.json, pok/tor_zeby.json i siatek regionów).
(1) Od rozwidlenia przy brodawce pod prąd soku trzustkowego: przewód główny, międzyzrazikowe, wstawki z komórkami śródpęcherzykowymi, światło pęcherzyka z komórkami pełnymi ziaren zymogenu; wydzielanie falami po sygnale z jelita (sekretyna: wodnisty, zasadowy sok; cholecystokinina: enzymy).
(2) Wyspa Langerhansa: przeciśnięcie się między pęcherzykami do jasnej kuli komórek oplecionej naczyniami o ścianie z okienkami; komórki A, B, D i PP rozpoznawalne barwą, położeniem i ziarnami.
(3) Ślinianki z ust: wejście ujściem przewodu na brodawce przyuszniczej i podjęzykowej (wejścia są w jamie ustnej; styk opisz dla SCALENIE); przewody prążkowane z prążkami i jonami, wstawki, pęcherzyki surowicze (przyuszna), mieszane z półksiężycami surowiczymi (podszczękowa), głównie śluzowe (podjęzykowa), komórki mioepitelialne ściskające pęcherzyk (wyrzut ze śliną).
Powroty: z prądem wydzieliny. Pola karta, groza i zapis jak w innych krainach.
CZAS: ok. 2 godzin.`],
}
const co = (args && args.co) || ['watroba'], w = {}
await Promise.all(co.map(async k => { w[k] = await agent(`Jesteś „diamentowy generał”. TWOJE ZLECENIE: ${Z[k][0]}.\n${WSP}\n\n${Z[k][1]}`, { label: Z[k][0], phase: 'Długie krainy (Opus, po jednym agencie)', model: 'opus', effort: 'xhigh', schema: RAP }) }))
return w
