# POK-zoladek – raport (23.12, 11:40 UTC)
**Gotowe: 136/136 węzłów z miejscem na modelu, 74,9 tys. trójkątów, 368 KB siatek + 104 KB danych; na całej postaci 12,0 tys.** Łacina Brzuszka: 71/76 – brakuje tylko 4 więzadeł żołądka (5 wpisów), które robi region otrzewna.
## Pliki
- Drzewo: `pok_dane/zoladek.json` (← `python3 pok_src/zoladek_drzewo.py`), braki naczyń `pok_dane/naczynia_braki.json` (6 pozycji).
- Geometria: `pok/zoladek.json`, `cialo/wyjscie/pok-zoladek.json` (narządy) i `pok-zoladek-2.json` (części, wnętrza, warstwy) ← `python3 pok_src/zoladek.py` (10 s; `--od-nowa` liczy żołądek od zera, ok. 40 s; osobno `python3 pok_src/zol_brzuch.py`). Moduły: zol_os (oś jelita z bazy), zol_petle (ułożenie pętli), zol_cewy, zol_brzuch, zol_wnetrza, zol_wlokna, zol_lib; podgląd PNG: zol_podglad.py.
- Potrzebne pliki pośrednie: `cache/pz_os.npz`, `cache/pok_zol_petle.npz`, `cache/pok_zol_dwun.npz`, `cache/pok_zol_brzuch.pkl` (wszystkie odtwarzalne; kopia.sh nie zabiera cache).
## Co jest
- **Przełyk**: 3 części, 3 zwężenia (środkowe razem z aortą i lewym oskrzelem), poszerzenie nad zwężeniem dolnym, rozwór przełykowy, ściana zdjęta sześcioma warstwami z gwiazdkowatym światłem, gruczoły, sploty żylne, pasma mięśniowe, nn. błędne, sąsiedzi (aorta, tchawica, ż. nieparzysta, przewód piersiowy, nn. wsteczne).
- **Żołądek**: krzywizny, wpust, oba wcięcia, dno, trzon, kolano, części, bieguny, 7 pól stycznych i siodło dna; model otwarty od przodu (fałdy, droga żołądkowa, fałd wpustowy, zastawka i zwieracz odźwiernika, bańka powietrzna, trzy pola gruczołów); trzy warstwy mięśni z włóknami; wycinek ściany (pólka, dołeczki, fałdy kosmkowate, gruczoły – jak ryc. 155); 4 grupy węzłów.
- **Dwunastnica**: części, zgięcia, mięsień wieszadłowy, wnętrze z fałdami, fałd podłużny, obie brodawki z ujściami, gruczoły.
- **Jelito czcze i kręte**: jedna ciągła cewa, granica 2/5–3/5, otwarte pętle obok siebie do porównania, kępy Peyera, uchyłek Meckela, krezka z nasadą, brzeg krezkowy i wolny, węzły, naczynia mleczowe, pień jelitowy; wycinek ściany z fałdem okrężnym i kosmkami (jak ryc. 168–169); ogólny plan ściany przewodu (`p-sciana-przewodu`).
- Pole `nacz` przy 16 narządach i częściach (tętnice, żyły, chłonne, nerwy, strony t. III i V).
## Różnice modelu względem Bochenka
- Jelito krezkowe ma w modelu 2,1 m (książka: 4–5 m u żywego, 6–8 m na zwłokach) – więcej nie mieści się w jamie brzusznej modelu przy naturalnej grubości. Uchyłek Meckela stoi ok. 36 cm od końca jelita, co odpowiada 50–100 cm.
- Dwunastnica ma w osi 19 cm (książka 25–30); odległości brodawek pomniejszone w tej samej proporcji.
- Żołądek ma kształt i położenie jak w ułożeniu na grzbiecie (wpust Th10/Th11, odźwiernik L1, dolny biegun L1/L2), nie hak z postawy stojącej; opis podaje oba.
- Ściany w modelach otwartych pogrubione ok. 1,5× dla czytelności; dwa wycinki ściany powiększone ok. 10×.
- Stron 232–233 t. III (warstwy mięśniówki żołądka) nie ma w źródłach: opis i rysunek trzech warstw oparte na s. 164, 224, 234 i streszczeniu na s. 245. Kierunek włókien na powierzchni jest więc poglądowy.
- Pola styczne żołądka: tylne z odległości od narządów modelu, przednie (wątrobowe, przeponowe, wolne) wyznaczone według opisu, bo wątroba bazy zachodzi na żołądek słabiej niż w książce.
## Czeka na innych
- SILNIK-P: nic – reguła `sc.pokaz` i zamiana barw jelita czczego i krętego są już w silniku (sprawdzone 11:38, podglad/pz/k.png).
- NACZYNIA: końcówki tt. jelita czczego i krętego dociągnąć do `p-brzeg-krezkowy`; otrzewna: więzadła żołądka pod uzgodnionymi id.
