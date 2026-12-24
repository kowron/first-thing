# OCZAMI-TRZUSTKA – start 04:10
- 04:19 partia 1 (gruczol-tkanka, trzustka, slinianki, gruczol-zoladkowy, kubek-smakowy, sciana-przelyku): styk krain w pęcherzykach i przewodach trzustki i trzech ślinianek nie jest już poszarpanym grzebieniem (dwie siatki przebijały się nawzajem), tylko miękką granicą komórek; ziarna wydzielnicze są całe, a nie ucięte jak nożyczkami; dno gruczołu żołądkowego ma zwykłe komórki zamiast promienistego „kwiatu” zbiegającego się w punkt; aksony kubka smakowego wchodzą oboma końcami w tkankę; włókna tkanki łącznej w ścianie przełyku gięte łagodnie, ku końcom cienkie; komórki tłuszczowe okrągłe.
- 04:22 partia 2 (gruczol-tkanka, trzustka, slinianki, komorka-prazkowana, komorka-trzustkowa): połysk na ścianach przewodów leży na gładkiej powłoce soku (zniknęły białe łuski), z bliska widać drobną mozaikę komórek zamiast rozmytej plamy; ujścia bocznych dopływów mniejsze i płytsze (wielkie czarne dziury wyglądały na drogę, a nie dało się nimi iść); krople soku znikają tuż przy oku (kanciaste, półprzezroczyste tafle); włókna szkieletu w komórce prążkowanej mają oba końce w tkance; patrząc wstecz przy aparacie Golgiego widać dalszą siateczkę zamiast owalnej dziury z mgłą.
- 04:26 partia 3 (gruczol-zoladkowy, kubek-smakowy, komorka-glowna-wnetrze, komorka-trzustkowa, slinianka-przyuszna): podstawa kubka smakowego ma włókienka i jądra blaszki zamiast mdłej beżowej tarczy; rybosomy i ziarna na ścianach komórki głównej i trzustkowej nie są ucięte w pół; miękka granica czaszy na dnie gruczołu żołądkowego.
- 04:27 partia 4 (slinianki): przejście z przewodu międzypłacikowego do głównego przewodu ślinianki (we wszystkich trzech, w obie strony) szło na skróty pod podłogą i maskotka leciała nad czerwoną pustką; teraz droga biegnie tuż nad podłogą lejka.
- 04:30 partia 5 (trzustka, komorka-trzustkowa): fioletowy sierp przebijający się do światła pęcherzyka przy wejściu do komórki zniknął; mikrokosmki wyrastają spod błony.
- 04:31 partia 6 (slinianka-przyuszna, sciana-przelyku): włókna wokół pęcherzyków ślinianek bez załamań, końce i gałązki nerwu w tkance; mniej trójkątów na komórki gruczołowe w ścianie przełyku.
- 04:33 partia 7 (kubek-smakowy, sciana-przelyku): dwa miejsca, w których nie dało się iść dalej: włośniczka w blaszce właściwej przełyku zagradzała drogę (s 36), a mikrokosmki w otworze smakowym zatrzymywały maskotkę (s 304); teraz obie drogi przechodzi się do końca.
- 04:35 partia 8 (sciana-przelyku): pierścienie nerwowe splotu domknięte (na drodze stykały się dwoma czubkami).

Sprawdzone na budowie z T3/gra (cache/pt/ot_spr): marsz na wprost przez pęcherzyk, wstawkę i przewody trzustki, trzy ślinianki od części wydzielniczej do przewodu głównego, gruczoł żołądkowy, ścianę przełyku i kubek smakowy, zero błędów strony; tablet 1180×820 i telefon 844×390 (jakość 0,55). Telefon: najwięcej 128 tys. trójkątów (komórka pęcherzykowa). Tablet: ściana przełyku w tkance podśluzowej 169 tys. (było 148).

Dla następnych: `szwy(sw)` z gruczol-tkanka.js ustawia miękki styk krain; działa dla materiałów materialGruczolu i materialPrzewodu, wymaga zak .45 (skladanie.js). Ziarna w materialGruczolu liczą głębokość od błony (dzg), nie od piksela.

Nie zrobione / uwagi:
1. komorka-trzustkowa s 210: jazda środkiem staje na wakuoli zagęszczającej; droga wije się obok (xc), człowiek ją widzi, nie sprawdzałem ręką.
2. Wejście do przewodu przyuszniczego z góry języka: kamera na chwilę wchodzi w ząb (sprawdzone z miejsca, w którym gracz zwykle nie stoi). Reżyserię robi gra.js.
3. Pęcherzyki: przy ślepym końcu (s < 4) kamera nie mieści się za maskotką i maskotka znika (gra.js, zasada odległości).
4. Bąbelki maskotki tuż przy kamerze dalej wielkie (gra.js, już zgłoszone).
5. Podłoga cytoplazmy w komórce głównej i trzustkowej ma z bliska duże, miejscami kanciaste plamy (rozmyte ziarna w głębi) – zostawione.
6. Komórka śluzowa podjęzykowej: pojedyncze kuleczki śluzu na granicy komórek nadal bywają przycięte.

OCZAMI-TRZUSTKA GOTOWE
