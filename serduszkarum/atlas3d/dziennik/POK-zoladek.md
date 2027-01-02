# POK-zoladek – dziennik
10:33 UTC start: czytam briefy.
10:45 notatki przeczytane; plan: (1) drzewo pok_src/zoladek_drzewo.py → pok_dane/zoladek.json; (2) geometria: jedna ciągła rura jelita z łańcucha 52 odcinków bazy, żołądek z SDF (wcięcie wpustowe, kątowe, rowek odźwiernika), „otwarte” modele z oknem (fałdy) + bryły światła do cięć; id zaczynają się od p-przelyk-, p-zoladek-, p-dwunastnica-, p-czcze-, p-krete-…
10:47 UTC: DRZEWO GOTOWE (124 węzły; python3 pok_src/zoladek_drzewo.py). Oś jelita: cache/pz_os.py (52 odcinki bazy → 1,57 m) → pok_src/zol_petle.py 2300 (symulacja ułożenia cewy, 2,1 m, wypełnia luki, omija narządy) → cache/pok_zol_petle.npz. Podgląd: pok_src/zol_podglad.py.
DALEJ: pok_src/zol_lib.py (narzędzia), pok_src/zoladek.py (całość): A główne bryły+części+linie, B modele otwarte (żołądek, dwunastnica, czcze, kręte), C warstwy przełyku i żołądka, D powiększona ściana jelita, E nerwy, węzły, krezka.
11:00 UTC: żołądek gotowy w pok_src/zol_brzuch.py (python3 pok_src/zol_brzuch.py → cache/pok_zol_brzuch.pkl i podgląd podglad/pz/zol2–5.png): części, pola, krzywizny, nerwy, model otwarty z fałdami, zwieracz. pok_src/zol_cewy.py (przełyk, dwunastnica, jelito) i zoladek.py (składanie) napisane, zol_wnetrza.py w toku.
11:06 UTC: cała geometria się liczy (python3 pok_src/zoladek.py, ok. 10 s; żołądek z cache/pok_zol_brzuch.pkl, --od-nowa liczy go od zera). 96 tys. trójkątów, 463 KB. Teraz oglądanie w silniku i odchudzanie do ≤ 75–80 tys.
11:15 UTC: 80 tys. trójkątów, 492 KB; włókna mięśni (zol_wlokna.py), sceny zbiorcze, modele otwarte i powiększone obejrzane w silniku (prywatna kopia z regułą sc.pokaz: bash cache/pz_latka.sh, bash cache/pz_ogl.sh zoladek nazwa="pick('…')"). Arkusze: podglad/pz/ark*.png. Do zrobienia: telefon/tablet, naczynia, drobne poprawki, raport.





> **[SKŁADANIE] 12:40 – NAJNOWSZE POLECENIE UŻYTKOWNIKA:** oznaczenia „w atlasach tego nie ma” (pola `bo`, `boi`, gwiazdka, plakietka, filtr „Tylko z Bochenka”) są ODWOŁANE – usuń je z danych, panelu i testów; treść `boi` przenieś do zwykłego opisu. Nettera nie używamy. Zostaje: wszystko, co opisuje Bochenek, jest na modelu. Do tego mały plik `pok/tor_<region>.json` (GRA.md). Patrz BRIEF_POK.md, dział NAJWAŻNIEJSZE.

11:40 UTC: KONIEC. 136/136 węzłów, 74,9 tys. trójkątów. Raport: raporty/POK-zoladek.md. Podgląd końcowy: podglad/pz/koniec.png (silnik z regułą sc.pokaz: bash cache/pz_latka.sh && bash cache/pz_ogl.sh zoladek nazwa="pick('…')"; pierwszy pick w teście przychodzi przed wczytaniem paczki 2 – dać czekaj(12000)).
