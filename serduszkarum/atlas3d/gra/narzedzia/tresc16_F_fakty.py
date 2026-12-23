# -*- coding: utf-8 -*-
"""Lista kontrolna rozdziału 16, część F: trzustka (Junqueira s. 355–359; pdf 366–370).
Kolejność jak w książce: akapit po akapicie, ramki kliniczne, podpisy rycin 16-7 … 16-10.
Pola: (strona, waga 1–3, id karty albo None, gdzie w książce, fakt własnymi słowami, dlaczego bez karty)."""

A1 = 'TRZUSTKA, akapit wstępny'
RAK = 'ramka kliniczna: rak trzustki'
A2 = 'akapit o części zewnątrzwydzielniczej'
A3 = 'akapit o wstawce'
A4 = 'akapit o przewodach'
A5 = 'akapit o soku trzustkowym i enzymach'
A6 = 'ochrona przed samotrawieniem (wyliczenie)'
A7 = 'regulacja wydzielania'
ZAP = 'ramka kliniczna: zapalenie trzustki'
R7 = 'ryc. 16-7 (schemat i mikrofotografie)'
R8 = 'ryc. 16-8 i podpis'
R9 = 'ryc. 16-9 i podpis'
R10 = 'ryc. 16-10 i podpis'

F = [
    # --- akapit wstępny (s. 355–356)
    ('355', 1, 'k-16-trzustka', A1, 'Trzustka jest gruczołem mieszanym: ma część zewnątrzwydzielniczą i wewnątrzwydzielniczą.', None),
    ('355', 1, 'k-16-trzustka', A1, 'Trzustka wytwarza i enzymy do trawienia, i hormony.', None),
    ('355', 3, 'k-16-trzustka-budowa', A1, 'Trzustka ma wydłużony kształt.', None),
    ('355', 2, 'k-16-trzustka-budowa', A1, 'Trzustka leży poza otrzewną (zaotrzewnowo).', None),
    ('355', 1, 'k-16-trzustka-budowa', A1, 'Duża głowa trzustki sąsiaduje z dwunastnicą.', None),
    ('355', 1, 'k-16-trzustka-budowa', A1, 'Na lewo od głowy ciągną się dużo węższe części: trzon i ogon.', None),
    ('355', 1, 'k-16-trzustka-torebka', A1, 'Trzustkę otacza cienka torebka łącznotkankowa.', None),
    ('355', 1, 'k-16-trzustka-torebka', A1, 'Od torebki w głąb narządu odchodzą przegrody z tkanki łącznej.', None),
    ('355', 2, 'k-16-trzustka-torebka', A1, 'Przegrody osłaniają większe naczynia i przewody.', None),
    ('355', 1, 'k-16-trzustka-torebka', A1, 'Przegrody dzielą miąższ trzustki na płaciki.', None),
    ('355', 1, 'k-16-blona-podstawna-trzustki', A1, 'Każdy pęcherzyk wydzielniczy otacza błona podstawna.', None),
    ('356', 1, 'k-16-blona-podstawna-trzustki', A1, 'Błonę podstawną pęcherzyka podpiera jedynie cienka osłonka z włókien siateczkowych.', None),
    ('356', 1, 'k-16-blona-podstawna-trzustki', A1, 'Wokół pęcherzyków biegnie gęsta sieć naczyń włosowatych.', None),
    ('356', 1, 'k-20-wyspa', A1, 'Funkcję dokrewną trzustki pełnią głównie mniejsze komórki, podobne do komórek enteroendokrynowych.', None),
    ('356', 1, 'k-20-wyspa', A1, 'Komórki dokrewne tworzą skupiska różnej wielkości: wyspy trzustkowe (Langerhansa).', None),
    ('356', 3, 'k-20-wyspa', A1, 'Wyspy są omówione razem z narządami dokrewnymi w rozdziale 20.', None),
    # --- ramka: rak trzustki
    ('356', 1, 'k-16-rak-trzustki', RAK, 'Rak trzustki zwykle wywodzi się z komórek przewodów.', None),
    ('356', 2, 'k-16-rak-trzustki', RAK, 'Guz może powstać w każdym miejscu gruczołu, najczęściej jednak w głowie, blisko dwunastnicy.', None),
    ('356', 2, 'k-16-rak-trzustki', RAK, 'Guz długo nie daje objawów – dopóki nie urośnie i nie da zaawansowanych przerzutów.', None),
    ('356', 2, 'k-16-rak-trzustki', RAK, 'Rzadko udaje się go wykryć wcześnie, dlatego śmiertelność jest duża.', None),
    ('356', 2, 'k-16-rak-trzustki', RAK, 'Skąpa tkanka łączna wokół przewodów i naczyń trzustki może ułatwiać przerzutowanie.', None),
    # --- część zewnątrzwydzielnicza
    ('356', 1, 'k-16-pecherzyk-trzustkowy', A2, 'Enzymy trawienne powstają w komórkach surowiczych pęcherzyków, w większej – zewnątrzwydzielniczej – części trzustki.', None),
    ('356', 1, 'k-16-trzustka-mieszana', A2, 'Pod mikroskopem część zewnątrzwydzielnicza przypomina śliniankę przyuszną.', None),
    ('356', 1, 'k-16-trzustka-mieszana', A2, 'W trzustce, inaczej niż w śliniance przyusznej, brak przewodów prążkowanych.', None),
    ('356', 1, 'k-16-trzustka-mieszana', A2, 'W śliniance przyusznej nie ma wysp dokrewnych, które są w trzustce.', None),
    ('356', 1, 'k-16-pecherzyk-trzustkowy', A2, 'Pęcherzyk trzustkowy to od kilku do kilkunastu komórek surowiczych wokół bardzo małego światła.', None),
    ('356', 1, 'k-16-pecherzyk-trzustkowy', A2, 'Pęcherzyki trzustki nie mają komórek mioepitelialnych.', None),
    ('356', 1, 'k-16-komorka-pecherzykowa', A2, 'Komórki surowicze pęcherzyka są spolaryzowane.', None),
    ('356', 1, 'k-16-komorka-pecherzykowa', A2, 'Jądra komórek surowiczych są okrągłe i leżą przy podstawie.', None),
    ('356', 1, 'k-16-ziarna-zymogenu', A2, 'Szczytowa część komórki pęcherzykowej jest wypełniona licznymi ziarnami zymogenu.', None),
    ('356', 2, 'k-16-ziarna-zymogenu', A2, 'Takie ziarna u szczytu są typowe dla komórek, które wydzielają białka.', None),
    # --- wstawka i komórki śródpęcherzykowe
    ('356', 1, 'k-16-wstawka-trzustki', A3, 'Z każdego pęcherzyka wydzielinę odprowadza krótki przewód – wstawka.', None),
    ('356', 1, 'k-16-wstawka-trzustki', A3, 'Wstawkę wyściela jedna warstwa komórek płaskich lub niskich sześciennych.', None),
    ('356', 1, 'k-16-komorki-srodpecherzykowe', A3, 'Pierwsze komórki wstawki sięgają do wnętrza pęcherzyka jako komórki śródpęcherzykowe.', None),
    ('356', 2, 'k-16-komorki-srodpecherzykowe', A3, 'Komórki śródpęcherzykowe są małe i słabo się barwią.', None),
    ('356', 1, 'k-16-komorki-srodpecherzykowe', A3, 'Komórki śródpęcherzykowe są cechą swoistą trzustki.', None),
    ('356', 1, 'k-16-wodoroweglany', A3, 'Komórki wstawek wydzielają dużo płynu z jonami wodorowęglanowymi (HCO3⁻).', None),
    ('356', 1, 'k-16-wodoroweglany', A3, 'Ten płyn alkalizuje i unosi enzymy hydrolityczne wytworzone w pęcherzykach.', None),
    # --- przewody
    ('356', 1, 'k-16-przewody-wewnatrzplacikowe', A4, 'Wstawki zbiegają się w przewody wewnątrzpłacikowe.', None),
    ('356', 1, 'k-16-przewody-miedzyplacikowe', A4, 'Dalej są większe przewody międzypłacikowe.', None),
    ('357', 2, 'k-16-przewody-miedzyplacikowe', A4, 'Walcowate komórki nabłonka przewodów są coraz wyższe w miarę zbliżania się do przewodu głównego.', None),
    ('357', 1, 'k-16-przewod-trzustkowy', A4, 'Przewody wyprowadzające uchodzą do głównego przewodu trzustkowego.', None),
    ('357', 1, 'k-16-przewod-trzustkowy', A4, 'Główny przewód trzustkowy ciągnie się przez całą długość gruczołu.', None),
    # --- sok i enzymy
    ('357', 1, 'k-16-sok-trzustkowy', A5, 'Trzustka wytwarza na dobę około 1,5 litra soku.', None),
    ('357', 1, 'k-16-sok-trzustkowy', A5, 'Sok trzustkowy ma odczyn zasadowy.', None),
    ('357', 1, 'k-16-sok-trzustkowy', A5, 'Sok płynie wprost do dwunastnicy.', None),
    ('357', 1, 'k-16-sok-trzustkowy', A5, 'Wodorowęglany z soku zobojętniają kwaśną treść, która przychodzi z żołądka.', None),
    ('357', 1, 'k-16-sok-trzustkowy', A5, 'Zasadowe pH w dwunastnicy zapewnia enzymom trzustki najlepsze warunki pracy.', None),
    ('357', 1, 'k-16-enzymy-trzustkowe', A5, 'Sok zawiera kilka różnych proteaz (enzymów trawiących białka).', None),
    ('357', 1, 'k-16-enzymy-trzustkowe', A5, 'Sok zawiera α-amylazę.', None),
    ('357', 1, 'k-16-enzymy-trzustkowe', A5, 'Sok zawiera lipazy.', None),
    ('357', 1, 'k-16-enzymy-trzustkowe', A5, 'Sok zawiera nukleazy: DNA-azę i RNA-azę.', None),
    ('357', 1, 'k-16-enzymy-trzustkowe', A5, 'Proteazy wychodzą z komórek jako nieczynne zymogeny.', None),
    ('357', 1, 'k-16-enzymy-trzustkowe', A5, 'Jednym z zymogenów jest trypsynogen.', None),
    ('357', 1, 'k-16-enzymy-trzustkowe', A5, 'Jednym z zymogenów jest chymotrypsynogen.', None),
    ('357', 2, 'k-16-enzymy-trzustkowe', A5, 'Jednym z zymogenów jest proelastaza.', None),
    ('357', 2, 'k-16-enzymy-trzustkowe', A5, 'Jednym z zymogenów jest kalikreinogen.', None),
    ('357', 2, 'k-16-enzymy-trzustkowe', A5, 'Należą do nich także prokarboksypeptydazy.', None),
    ('357', 1, 'k-16-enzymy-trzustkowe', A5, 'Enteropeptydaza w dwunastnicy rozcina trypsynogen i powstaje czynna trypsyna.', None),
    ('357', 1, 'k-16-enzymy-trzustkowe', A5, 'Trypsyna uruchamia kaskadowo pozostałe proteazy.', None),
    ('357', 1, 'k-16-ochrona-samotrawienie', A6, 'Przed samotrawieniem chroni to, że proteazy aktywują się dopiero w dwunastnicy.', None),
    ('357', 1, 'k-16-ochrona-samotrawienie', A6, 'Do tych samych ziarnistości co trypsynogen trafia inhibitor trypsyny.', None),
    ('357', 1, 'k-16-ochrona-samotrawienie', A6, 'Wodorowęglany z komórek śródpęcherzykowych i wstawek podnoszą pH w pęcherzykach i przewodach, przez co enzymy pozostają nieczynne.', None),
    # --- regulacja (s. 359)
    ('359', 1, 'k-16-trzustka-regulacja', A7, 'Pracą części zewnątrzwydzielniczej sterują przede wszystkim dwa hormony polipeptydowe.', None),
    ('359', 1, 'k-16-trzustka-regulacja', A7, 'Oba hormony powstają w komórkach enteroendokrynowych jelita cienkiego.', None),
    ('359', 1, 'k-16-cck-trzustka', A7, 'Cholecystokinina (CCK) pobudza komórki pęcherzykowe do wydzielania enzymów.', None),
    ('359', 1, 'k-16-sekretyna', A7, 'Sekretyna pobudza komórki przewodów do wydzielania wody i HCO3⁻.', None),
    ('359', 1, 'k-16-trzustka-regulacja', A7, 'Autonomiczne włókna przywspółczulne także pobudzają komórki pęcherzyków.', None),
    ('359', 2, 'k-16-trzustka-regulacja', A7, 'Te same włókna przywspółczulne pobudzają również komórki przewodów wyprowadzających.', None),
    # --- ramka: zapalenie trzustki
    ('359', 1, 'k-16-ochrona-samotrawienie', ZAP, 'W ostrym zapaleniu proenzymy mogą się uczynnić już w trzustce i trawić jej tkankę.', None),
    ('359', 2, 'k-16-ochrona-samotrawienie', ZAP, 'Ostre zapalenie może dać bardzo groźne powikłania.', None),
    ('359', 2, 'k-16-ochrona-samotrawienie', ZAP, 'Możliwe przyczyny: zakażenie, kamienie żółciowe, alkoholizm, narkotyki, uraz.', None),
    ('359', 2, 'k-16-ochrona-samotrawienie', ZAP, 'Przewlekłe zapalenie może prowadzić do postępującego włóknienia i utraty czynności trzustki.', None),
    # --- ryc. 16-7
    ('357', 2, 'k-16-przewod-trzustkowy', R7, 'Trzustka ma dwa przewody: główny i dodatkowy.', None),
    ('357', 2, 'k-16-przewod-trzustkowy', R7, 'Przewód żółciowy wspólny i trzustkowy spotykają się w bańce wątrobowo-trzustkowej na brodawce większej dwunastnicy.', None),
    ('357', 2, 'k-16-trzustka-budowa', R7, 'Dwunastnica zatacza pętlę wokół głowy trzustki.', None),
    ('357', 3, 'k-16-trzustka-budowa', R7, 'Pod trzonem trzustki leży zgięcie dwunastniczo-czcze, od którego zaczyna się jelito czcze.', None),
    ('357', 3, 'k-20-wyspy-gdzie', R7, 'Mikrofotografie (HE) pokazują obok siebie wyspę trzustkową, pęcherzyki i pojedyncze komórki pęcherzykowe.', None),
    # --- ryc. 16-8
    ('358', 1, 'k-20-wyspy-gdzie', R8, 'Wyspy leżą rozsiane wśród wielu pęcherzyków surowiczych.', None),
    ('358', 1, 'k-16-przewody-wewnatrzplacikowe', R8, 'Większe przewody wewnątrzpłacikowe mają jednowarstwowy nabłonek walcowaty.', None),
    ('358', 1, 'k-16-trzustka-torebka', R8, 'Przewody i naczynia leżą w tkance łącznej, z której są też torebka i przegrody między płacikami.', None),
    ('358', 3, None, R8, 'Ryc. 16-8 to preparat barwiony HE w powiększeniu 20×.', 'dane techniczne zdjęcia'),
    # --- ryc. 16-9
    ('358', 2, 'k-16-blona-podstawna-trzustki', R9, 'Między pęcherzykami jest bardzo mało tkanki łącznej; widać w niej fibroblasty.', None),
    ('358', 1, 'k-16-sekretyna', R9, 'Sekretyna sprawia, że komórki śródpęcherzykowe i wstawek leją obfity płyn z HCO3⁻, który nawadnia, przepłukuje i alkalizuje wydzielinę pęcherzyków.', None),
    ('358', 3, None, R9, 'Ryc. 16-9a to preparat barwiony HE w powiększeniu 200×.', 'dane techniczne zdjęcia'),
    # --- ryc. 16-10
    ('359', 1, 'k-16-komorka-pecherzykowa', R10, 'Komórka pęcherzykowa ma kształt piramidy.', None),
    ('359', 1, 'k-16-komorka-pecherzykowa', R10, 'Okrągłe jądro przy podstawie otacza cytoplazma pełna cystern szorstkiej siateczki.', None),
    ('359', 1, 'k-16-ziarna-zymogenu', R10, 'Aparat Golgiego leży po szczytowej stronie jądra.', None),
    ('359', 1, 'k-16-ziarna-zymogenu', R10, 'Przy aparacie Golgiego są wakuole zagęszczające i liczne ziarna wydzielnicze z zymogenem.', None),
    ('359', 2, 'k-16-cck-trzustka', R10, 'W maleńkim świetle pęcherzyka leżą białka dopiero co wypuszczone z komórek przez egzocytozę.', None),
    ('359', 1, 'k-16-cck-trzustka', R10, 'Egzocytozę enzymów wyzwala CCK z dwunastnicy, gdy trafia tam pokarm z żołądka.', None),
    ('359', 3, None, R10, 'Ryc. 16-10 to obraz z transmisyjnego mikroskopu elektronowego w powiększeniu 8000×.', 'dane techniczne zdjęcia'),
]
