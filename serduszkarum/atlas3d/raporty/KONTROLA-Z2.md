# KONTROLA-Z2: żyły 3D regionów zatoki, glowa, kg (133 id, 1429 naczyń) – porównane z Bochenkiem t. V, s. 463–504, 509–512
Wynik: przebiegi autorów zgodne z książką; poprawione poniższe. `sprawdz`: glowa 0, kg 0, zatoki 17 uwag uzasadnionych (niżej). `sklej` bez UWAG (4325 egzemplarzy). `spr_wym.py zyly`: 0 bez rysunku.
## Poprawione
- **ż. szyjna zewnętrzna** (s. 479): szła prawie pionowo i kończyła się przed m. pochyłym przednim; teraz skośnie, przy bocznym brzegu m. mostkowo-obojczykowo-sutkowego, ujście w (57, −109, 1343), bocznie od m. pochyłego przedniego. Za nią przesunięte ujścia: szyjna przednia, nadłopatkowa, poprzeczne szyi, zespolenie z odpromieniową.
- **ż. tarczowa dolna prawa**: nie sięgała splotu tarczowego (4 mm przerwy) – połączona.
- **ż. szyjna wewnętrzna**: dodane wypuklenie opuszki górnej w dole szyjnym (s. 483), obie strony.
- **zatoka skalista górna**: wchodziła w esowatą pod kątem prostym; teraz łagodnie do jej początku (s. 472).
- **ż. oczna górna, zatoka klinowo-ciemieniowa, ujście ż. kręgowej, ż. kręgowa przednia, splot podstawny** (przy zatokach skalistych i jamistych) – usunięte załamania 40–82°.
- **ż. odpromieniowa** w bruździe naramienno-piersiowej: zygzak wokół gałęzi naramiennej zastąpiony łukiem, który mija ją od przodu.
- **ż. piersiowa boczna**: wyprostowany esowaty zygzak, bez zderzeń z tętnicą; dwie gałęzie żż. piersiowo-nabrzusznych bez haczyków.
- **gg. mięśniowe ż. kręgowej**: gałązki boczne odsunięte od wyrostków poprzecznych (zostały dwie, do 1,9 mm).
- `spr_wym.py`: dopisana nazwa „żyły tarczowe dolne” = `z-tarczowa-dolna`.
## Sprawdzone liczbami (`zyly_src/_kz2_rel.py`) i na obrazach
Szyjna wewnętrzna bocznie od t. szyjnej wspólnej i tylno-bocznie od wewnętrznej; twarzowa za tętnicą; zażuchwowa bocznie od t. szyjnej zewnętrznej; językowa i tarczowe górne krzyżują tętnice od przodu; skroniowa powierzchowna za tętnicą; podobojczykowa przed m. pochyłym przednim, niżej i do przodu od tętnicy; pachowa do przodu i przyśrodkowo; ramienne po obu stronach tętnicy; odłokciowa pod powięź w połowie ramienia; prawa poprzeczna i esowata grubsze; oczna górna między n. wzrokowym a m. prostym górnym; łuk grzbietowy na górnej połowie śródręcza; typ M po lewej, N po prawej.
W silniku obejrzane z bliska 26 id (motyw noc, komputer), reszta w podglądzie roboczym grupami; motywu dzień i telefonu nie sprawdzałem.
## Zostaje (świadomie)
- zatoki, 17 uwag: oczka splotów „grubsze niż rodzic” (7), żyły kory mózgu do 1,7 mm „w kości”, bo kora bazy sama tam wchodzi (5), łzowa i oczna dolna do 0,9 mm w ścianie oczodołu, dwie gałązki mięśniowe, obejście stożka rdzenia przez żż. rdzeniowe tylne (60°).
- nakładanie na tętnice do 2,2 mm: splot podstawny z t. kręgową i podstawną, t. oponowa tylna w otworze szyjnym, żyły skroniowe na sklepieniu, sploty kręgowe z aortą, początek żż. międzykostnych, t. piersiowa najwyższa z ż. pachową. Układy włącza się osobno.
## Do decyzji składającego
1. Wymienianka ma „sieć żylną grzbietową ręki”, w mapa_zyl.json brak węzła `z-siec-grzbietowa-reki` (s. 494). Jest narysowana jako cz 1–7 łuku grzbietowego; po dodaniu węzła puścić `python3 zyly_src/kg.py` i `sklej`.
2. Karta żył łokcia: „Na modelu: kończyna lewa – typ M, prawa – typ N”.
3. Po tej kontroli trzeba przebudować plansze żył i `silnik/widoki.py dane3d_zyly.json` (zmienione osie szyi, barku, podstawy czaszki).
## Narzędzia
`_kz2_audyt.py region [wzór]` (co leży na obu końcach żyły), `_kz2_rel.py` (stosunki do tętnic), `_kz2_kanty.py [stopnie]` (załamania), `_kz2_pod.py` (podgląd wszystkich regionów z cięciem kości). Kolejność przebudowy: glowa.py → kg.py → zatoki.py. Kopie sprzed zmian: `cache/kz2_kopia/`.
