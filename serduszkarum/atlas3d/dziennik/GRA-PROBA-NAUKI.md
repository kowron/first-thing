02:00 start: czytam PROJEKT i GRA.md
02:03 gram próbę 10 (telefon wątroba, tablet żołądek, komputer usta); karta i pytania P/F czytelne; na telefonie przycisk wejścia leży na nogach maskotki
02:05 obejrzane karty i wszystkie rodzaje pytań na telefonie; do poprawy: nie widać, że niżej są kolejne odpowiedzi, po odpowiedzi znika litera poprawnej, licznik rośnie po pomyłce, przycisk wejścia na maskotce
02:06 wątroba na telefonie przejdzona do końca kolokwium; znaleziony błąd: następne pytanie otwiera się przewinięte w dół (widać D–F zamiast A–C)
02:09 pierwsza paczka poprawek w gra_pn (skrypt pn_wpnij.py), budowa pn1; sprawdzam na telefonie
02:10 trzy odcinki próby 10 przejdzone (telefon wątroba, tablet żołądek, komputer usta); poprawki 1–8 w budowie pn2, sprawdzam drugie włączenie i odejście w biegu
02:15 poprawione też: podsumowanie, karta oglądana z pytania, dziennik (kuleczki i tabliczki osobno); budowa pn6, sprawdzam kolokwium na trzech ekranach
02:18 wpięte do gra/ (pn_wpnij.py, 42 zmiany, drugi raz bez zmian; kopia sprzed: cache/pn/gra_przed); próbna budowa z gra/ do cache/pt/pn_gra
02:22 kolokwium po odejściu w biegu sprawdzone (czeka na zatrzymanie); w gra/ jest ostateczna wersja, skrypt puszczony dwa razy
PRÓBA-NAUKI GOTOWA

RAPORT
Zmienione w gra/: nauka.js, nauka.css, panel/karta.js, panel/tematy.js, panel/dziennik.js (43 zmiany, gra/narzedzia/pn_wpnij.py gra; kopia sprzed: cache/pn/gra_przed). Budowa próbna z gra/: cache/pt/pn_gra (sha1 718c6759fb44).
PRZESZEDŁEM w próbie 10: wątrobę (telefon), żołądek (tablet), jamę ustną (komputer), od pierwszej kuleczki do końca kolokwium. Po poprawkach w budowach roboczych: jama ustna i żołądek w całości na telefonie, wątroba na komputerze tylko do 21 z 31 kart (limit czasu próby), samo kolokwium z żołądka na trzech ekranach.
POPRAWIONE
- Błąd: następne pytanie otwierało się przewinięte jak poprzednie (widać było D–F zamiast A–C).
- Nie było widać, że niżej są kolejne odpowiedzi: przycisk „jeszcze 3” obok „Sprawdź”; na karcie mała strzałka.
- Po odpowiedzi zostają litery i od razu widać „Poprawna: D”.
- Licznik „1 z 8” nie rośnie po pomyłce; pytanie, które wraca, ma napis „poprawka”.
- Odejście od kuleczki w biegu nie otwiera pytania: pytanie czeka do następnej kuleczki, kolokwium do zatrzymania się maskotki.
- Podsumowanie: „Umiesz 6 z 18 kart”, wynik kolokwium, ile kart jeszcze bez pytania i gdzie jest powtórka; karta otwarta stamtąd ma przycisk „Wróć”. Zapowiedź kolokwium mówi, że można je zrobić później.
- Przycisk wejścia nie leży na maskotce (telefon: obok „Skok”); przy otwartej karcie go nie ma.
- Napis „Temat zaliczony” znika przy pytaniu; na dzienniku kropka zamiast liczby; w dzienniku kuleczki i tabliczki osobno (było „temat zaliczony” obok 15 / 18); strzałka do struktury nie wchodzi na małą mapę.
- Komputer: karta miała 24% ekranu, ma ok. 29%. Telefon: ciaśniejsze odpowiedzi.
SPRAWDZONE: przewijanie prawdziwym dotykiem w przeglądarce (telefon, obraz stoi), tabela, zdjęcie, rozgrzewka, powtórka, wyłączone pytania, „Pokaż w świecie”, największe litery (telefon).
NIE SPRAWDZONE: prawdziwy telefon i tablet; przycisk wejścia podczas pływania; nowe miejsca drugiej fali z pytaniami.
TREŚĆ (nic nie zmieniane; nie robiłem pełnej kontroli): 30 pytań p-B-… typu kolokwium nie ma wyjaśnień przy E i F; bardzo krótkie polecenia: p-16-placik-wrotny-2 „Który płacik?”, p-16-cholangiocyty-3 „Jaka komórka?”; p-B-przelyk-gruczoly-1 odsyła w wyjaśnieniu do ryciny 15-14. Złej odpowiedzi w obejrzanych pytaniach nie znalazłem.
DLA INNYCH: podpis struktury bywa przez chwilę ucięty przez okienko karty (podpisy.js).
