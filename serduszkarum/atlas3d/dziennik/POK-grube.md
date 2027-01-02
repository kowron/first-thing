# POK-grube – dziennik
11:38 UTC start: czytam briefy, narzędzia, książkę s. 268–299.
11:46 UTC: książka s. 268–299 (t. III), t. IV 402–404, t. V 382–410, 535, 543 przeczytane. DRZEWO GOTOWE: 141 węzłów (python3 pok_src/grube_drzewo.py). Podgląd bez silnika: pok_src/gr_podglad.py. Osie bazy: cache/gr_os.py → cache/pok_gr_os.npz.
PLAN GEOMETRII: pok_src/gr_os.py (oś okrężnicy z bazy + własna esica z podwójną pętlą, omija pętle jelita z cache/pok_zol_petle.npz), gr_cewa.py (powierzchnia z taśmami, wypukleniami, fałdami; ta sama funkcja daje ścianę zewnętrzną i światło), grube.py (składanie): A całe części p1, taśmy, przyczepki; B łatki, linie, krezki; C modele otwarte (jelito ślepe, okrężnica wstępująca, odbytnica); D ściany powiększone; E odmiany, węzły, zwieracze, sploty.
11:49 UTC: część A i B (całe części p1, taśmy, przyczepki, łatki, linie, krezki) liczą się i są na dysku: python3 pok_src/grube.py (3 s). Oglądam w silniku: bash pok_src/podglad.sh gr nazwa="pick('p-…')".

> **[SKŁADANIE] 13:05 – ZAKRES, polecenie użytkownika:** bez histologii, cytologii, chłonki, unerwienia, rozwoju i zmienności, tak jak w notatkach Brzuszka (wyjątek: nazwa jest w Łacinie albo notatkach Brzuszka). To, co już zrobione z tych tematów – usuń (drzewo, geometria, pola `lt`/`nt`, część karty „Naczynia chłonne i nerwy”). BRIEF_POK.md, NAJWAŻNIEJSZE pkt 4.

11:51 UTC: wnętrze jelita ślepego i okrężnicy wstępującej, zastawka w całości i w przekroju (gr_wnetrza.py) – liczy się, oglądam. Dalej: gr_odbyt.py (odbytnica otwarta, warstwy, zwieracze, sploty), odmiany, wycinki ściany, węzły, sceny.
11:56 UTC: gr_odbyt.py liczy się (odbytnica otwarta, warstwy, 3 fałdy, słupy, zatoki, zwieracze, dźwigacz, przegrody, tłuszcz, sploty, węzły). 74 tys. trójkątów – potem odchudzić (wypuklenia, śluzówka). Oglądam.
12:00 UTC: 143/143 węzłów z miejscem; sceny, odmiany, wycinki ściany, tor_grube.json gotowe. Do zrobienia: ≤75 tys. trójkątów (jest 88,6), nowy pkt 4 briefu (bez chłonki i nerwów), obejrzeć wszystko, raport.
12:04 UTC: zakres przycięty do pkt 4 briefu (116 węzłów, bez chłonki, nerwów, odmian, mikroskopii); galeria: bash cache/gr_gal.sh KAT pc noc id…; arkusz: python3 cache/gr_ark.py KAT wynik.jpg kol szer id…
12:06 UTC: taśmy i przyczepki w 4 odcinkach (sceny pokazują tylko potrzebne), poprawki po pierwszej galerii (56 pozycji); leci druga połowa galerii: podglad/grg2.
12:15 UTC: po trzech galeriach poprawione sceny, zgięcia, sąsiedzi (pęcherz, sterczu, pochwa jako tło), ≤75 tys. trójkątów. Teraz telefon/tablet/dzień, unaczynienie, raport.
12:25 UTC: KONIEC. Raport raporty/POK-grube.md. Zostało dla innych: twory otrzewnej (region otrzewna), dociągnięcie tt. okrężnicy esowatej (NACZYNIA), punkt Lanza do sprawdzenia.
