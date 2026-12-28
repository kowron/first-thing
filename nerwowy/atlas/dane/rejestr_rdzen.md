# Rejestr struktur: rdzeń kręgowy i pojęcia ogólne

139 struktur z pełnym wpisem – to samo co w `rejestr_rdzen.json`, w postaci drzewa. Podział na okolice 3D i schematy: `sceny_rdzen.json`. Na końcu odsyłacze (107): struktury z innych części atlasu, które pojawiają się w tych scenach. Plik tworzy `narzedzia/kontrola_rejestrow.py --popraw` – nie poprawiać ręcznie.

Jak czytać wiersz: nazwa polska – *łacińska* · strona (tom IV Bochenka, jeśli nie podano innego) · p1–p4: poziom · gdzie (3D, S – schemat) · numer warstwy, włókna, segmenty rdzenia, liczba członów – jeśli są · stan bryły 3D („miejsce” – do zaznaczenia na istniejącej bryle; „nazwa zbiorcza” – podświetla swoje części, spis w polu `czesci`) · `identyfikator`. Kolejność jak w opisie.

Poziom: 1 – na całej postaci, 2 – po wejściu w okolicę, 3 – przy zbliżeniu, 4 – w największym zbliżeniu albo tylko na schemacie.

| Część | struktur |
|---|---|
| rdzeń kręgowy | 99 |
| układ własny rdzenia kręgowego | 1 |
| łuk odruchowy | 10 |
| układ nerwowy ośrodkowy | 1 |
| mózgowie | 1 |
| układ nerwowy obwodowy | 3 |
| cewa nerwowa | 7 |
| komórka nerwowa | 10 |
| jądro | 1 |
| pole | 1 |
| blaszki | 1 |
| ośrodki nerwowe | 1 |
| pęczki | 1 |
| droga nerwowa | 1 |
| skrzyżowanie drogi nerwowej | 1 |

## rdzeń kręgowy

- rdzeń kręgowy – *medulla spinalis* · s. 58 · p1 · 3D+S · bryła jest · `rdzen-kregowy`
  - zgrubienie szyjne – *intumescentia cervicalis* · s. 59 · p2 · 3D+S · dolne szyjne i Th1 · bryła częściowa · `zgrubienie-szyjne`
  - zgrubienie lędźwiowe – *intumescentia lumbalis* · s. 59 · p2 · 3D+S · L1–S3 · bryła częściowa · `zgrubienie-ledzwiowe`
  - stożek rdzeniowy – *conus medullaris* · s. 58 · p2 · 3D+S · S4, S5, Co · bryła częściowa · `stozek-rdzeniowy`
  - nić końcowa – *filum terminale* · s. 58 · p2 · 3D+S · bryły brak · `nic-koncowa`
  - krzywizna szyjna rdzenia kręgowego – *flexura cervicalis medullae spinalis* · s. 61 · p4 · 3D+S · miejsce · `krzywizna-szyjna-rdzenia-kregowego`
  - krzywizna piersiowa rdzenia kręgowego – *flexura thoracica medullae spinalis* · s. 61 · p4 · 3D+S · miejsce · `krzywizna-piersiowa-rdzenia-kregowego`
  - część szyjna rdzenia kręgowego – *pars cervicalis medullae spinalis* · s. 66 · p2 · 3D+S · C1–C8 · bryła częściowa · `czesc-szyjna-rdzenia-kregowego`
  - część piersiowa rdzenia kręgowego – *pars thoracica medullae spinalis* · s. 66 · p2 · 3D+S · Th1–Th12 · bryła częściowa · `czesc-piersiowa-rdzenia-kregowego`
  - część lędźwiowa rdzenia kręgowego – *pars lumbalis medullae spinalis* · s. 66 · p2 · 3D+S · L1–L5 · bryła częściowa · `czesc-ledzwiowa-rdzenia-kregowego`
  - część krzyżowa rdzenia kręgowego – *pars sacralis medullae spinalis* · s. 66 · p2 · 3D+S · S1–S5 i Co · bryła częściowa · `czesc-krzyzowa-rdzenia-kregowego`
  - neuromery · s. 66 · p3 · 3D+S · ×31 · bryła częściowa · `neuromery`
  - szczelina pośrodkowa przednia rdzenia kręgowego – *fissura mediana anterior medullae spinalis* · s. 62 · p3 · 3D+S · miejsce · `szczelina-posrodkowa-przednia-rdzenia-kregowego`
  - bruzda pośrodkowa tylna rdzenia kręgowego – *sulcus medianus posterior medullae spinalis* · s. 64 · p3 · 3D+S · miejsce · `bruzda-posrodkowa-tylna-rdzenia-kregowego`
  - pole korzeniowe przednie – *area radicularis anterior* · s. 63 · p4 · 3D+S · miejsce · `pole-korzeniowe-przednie`
  - pole korzeniowe tylne – *area radicularis posterior* · s. 64 · p4 · 3D+S · miejsce · `pole-korzeniowe-tylne`
  - istota biała – *substantia alba* · s. 20 · p2 · 3D+S · nazwa zbiorcza · `istota-biala`
    - sznur przedni – *funiculus anterior* · s. 63 · p3 · 3D+S · bryła częściowa · `sznur-przedni`
    - sznur tylny – *funiculus posterior* · s. 64 · p3 · 3D+S · czuciowe · bryła częściowa · `sznur-tylny`
    - spoidło białe – *commissura alba* · s. 71 · p4 · 3D+S · bryły brak · `spoidlo-biale`
    - przegroda pośrodkowa tylna – *septum medianum posterius* · s. 64 · p4 · 3D+S · bryły brak · `przegroda-posrodkowa-tylna`
    - drogi własne rdzenia kręgowego · s. 89 · p3 · 3D+S · nazwa zbiorcza · `drogi-wlasne-rdzenia-kregowego`
      - pęczki własne – *fasciculi proprii* · s. 90 · p3 · 3D+S · nazwa zbiorcza · `peczki-wlasne`
        - pęczek własny sznura przedniego – *fasciculus proprius funiculi anterioris* · s. 113 · p4 · 3D+S · bryła jest · `peczek-wlasny-sznura-przedniego`
        - pęczek własny sznura bocznego – *fasciculus proprius funiculi lateralis* · s. 113 · p4 · 3D+S · bryła jest · `peczek-wlasny-sznura-bocznego`
        - pęczek własny sznura tylnego – *fasciculus proprius funiculi posterioris* · s. 113 · p4 · 3D+S · bryła jest · `peczek-wlasny-sznura-tylnego`
      - pęczek międzypęczkowy – *fasciculus interfascicularis* · s. 87 · p4 · 3D+S · czuciowe · część szyjna i górne piersiowe; włókna schodzą do Th10 · bryły brak · `peczek-miedzypeczkowy`
      - pęczek przegrodowo-brzeżny – *fasciculus septomarginalis* · s. 87 · p4 · 3D+S · czuciowe · dolne piersiowe, lędźwiowe i krzyżowe · nazwa zbiorcza · `peczek-przegrodowo-brzezny`
        - pasmo obwodowe grzbietowe · s. 101 · p4 · S · dolne piersiowe · `pasmo-obwodowe-grzbietowe`
        - pole owalne · s. 101 · p4 · S · część lędźwiowa · `pole-owalne`
        - pęczek trójkątny · s. 101 · p4 · S · część krzyżowa · `peczek-trojkatny`
      - droga grzbietowo-boczna – *tractus dorsolateralis* · s. 71 · p4 · 3D+S · czuciowe · bryła jest · `droga-grzbietowo-boczna`
  - istota szara – *substantia grisea* · s. 69 · p2 · 3D+S · nazwa zbiorcza · `istota-szara`
    - róg przedni rdzenia kręgowego – *cornu anterius medullae spinalis* · s. 69 · p2 · 3D+S · ruchowe · bryła jest · `rog-przedni-rdzenia-kregowego`
      - jądra ruchowe – *nuclei motorii* · s. 76 · p3 · 3D+S · ruchowe · nazwa zbiorcza · `jadra-ruchowe`
        - grupa przyśrodkowa jąder ruchowych · s. 77 · p4 · 3D+S · ruchowe · prawie cały rdzeń bez niektórych segmentów lędźwiowych i krzyżowych · nazwa zbiorcza · `grupa-przysrodkowa-jader-ruchowych`
          - jądro przednio-przyśrodkowe rdzenia kręgowego – *nucleus anteromedialis medullae spinalis* · s. 77 · p4 · 3D+S · ruchowe · bryły brak · `jadro-przednio-przysrodkowe-rdzenia-kregowego`
          - jądro tylno-przyśrodkowe rdzenia kręgowego – *nucleus posteromedialis medullae spinalis* · s. 77 · p4 · 3D+S · ruchowe · bryły brak · `jadro-tylno-przysrodkowe-rdzenia-kregowego`
        - grupa boczna jąder ruchowych · s. 77 · p4 · 3D+S · ruchowe · oba zgrubienia; w części piersiowej właściwie jej brak · nazwa zbiorcza · `grupa-boczna-jader-ruchowych`
          - jądro przednio-boczne rdzenia kręgowego – *nucleus anterolateralis medullae spinalis* · s. 77 · p4 · 3D+S · ruchowe · bryły brak · `jadro-przednio-boczne-rdzenia-kregowego`
          - jądro tylno-boczne rdzenia kręgowego – *nucleus posterolateralis medullae spinalis* · s. 77 · p4 · 3D+S · ruchowe · bryły brak · `jadro-tylno-boczne-rdzenia-kregowego`
          - jądro zatylno-boczne – *nucleus retroposterolateralis* · s. 77 · p4 · 3D+S · ruchowe · bryły brak · `jadro-zatylno-boczne`
        - jądro środkowe rogu przedniego – *nucleus centralis cornus anterioris* · s. 78 · p4 · 3D+S · ruchowe · część szyjna i zgrubienie lędźwiowe · bryły brak · `jadro-srodkowe-rogu-przedniego`
        - jądro części rdzeniowej nerwu dodatkowego · s. 76 · p4 · 3D+S · ruchowe · część szyjna, do C5–C7 · bryła częściowa · `jadro-czesci-rdzeniowej-nerwu-dodatkowego`
        - komórki ruchowe alfa · s. 76 · p4 · S · ruchowe · `komorki-ruchowe-alfa`
        - komórki ruchowe gamma · s. 76 · p4 · S · ruchowe · `komorki-ruchowe-gamma`
    - róg tylny rdzenia kręgowego – *cornu posterius medullae spinalis* · s. 69 · p2 · 3D+S · czuciowe · bryła jest · `rog-tylny-rdzenia-kregowego`
      - szczyt rogu tylnego – *apex cornus posterioris* · s. 70 · p4 · S · `szczyt-rogu-tylnego`
      - głowa rogu tylnego – *caput cornus posterioris* · s. 70 · p4 · S · `glowa-rogu-tylnego`
      - szyjka rogu tylnego – *cervix cornus posterioris* · s. 70 · p4 · S · `szyjka-rogu-tylnego`
      - podstawa rogu tylnego – *basis cornus posterioris* · s. 70 · p4 · S · `podstawa-rogu-tylnego`
      - twór siatkowaty rdzenia kręgowego – *formatio reticularis* · s. 71 · p4 · 3D+S · najwyraźniej w części szyjnej · bryła jest · `twor-siatkowaty-rdzenia-kregowego`
      - warstwa brzeżna – *zona marginalis* · s. 79 · p4 · S · czuciowe · `warstwa-brzezna`
      - istota galaretowata – *substantia gelatinosa* · s. 70 · p4 · S · czuciowe · `istota-galaretowata`
      - jądro własne rogu tylnego – *nucleus proprius cornus posterioris* · s. 79 · p4 · 3D+S · czuciowe · cały rdzeń, największe w części krzyżowej i lędźwiowej · bryła jest · `jadro-wlasne-rogu-tylnego`
      - jądro piersiowe – *nucleus thoracicus* · s. 79 · p4 · 3D+S · czuciowe · C8–L2 (L3) · bryły brak · `jadro-piersiowe`
    - istota szara pośrednia – *substantia grisea intermedia* · s. 69 · p3 · 3D+S · nazwa zbiorcza · `istota-szara-posrednia`
      - istota pośrednia środkowa – *substantia intermedia centralis* · s. 69 · p4 · 3D+S · bryły brak · `istota-posrednia-srodkowa`
        - spoidło szare przednie – *commissura grisea anterior* · s. 71 · p4 · S · `spoidlo-szare-przednie`
        - spoidło szare tylne – *commissura grisea posterior* · s. 71 · p4 · S · `spoidlo-szare-tylne`
        - istota galaretowata środkowa – *substantia gelatinosa centralis* · s. 75 · p4 · S · `istota-galaretowata-srodkowa`
        - jądro pośrednio-przyśrodkowe – *nucleus intermediomedialis* · s. 80 · p4 · 3D+S · bryła jest · `jadro-posrednio-przysrodkowe`
      - istota pośrednia boczna – *substantia intermedia lateralis* · s. 69 · p3 · 3D+S · współczulne, przywspółczulne · bryła jest · `istota-posrednia-boczna`
        - róg boczny rdzenia kręgowego – *cornu laterale medullae spinalis* · s. 69 · p3 · 3D+S · współczulne · część piersiowa · bryła częściowa · `rog-boczny-rdzenia-kregowego`
        - ośrodki współczulne rdzenia kręgowego · s. 117 · p4 · S · współczulne · C8–L2 (L3) · nazwa zbiorcza · `osrodki-wspolczulne-rdzenia-kregowego`
          - ośrodki naczynioruchowe · s. 118 · p4 · S · współczulne · (C8) Th1–L2 · `osrodki-naczynioruchowe`
          - ośrodki włosoruchowe · s. 119 · p4 · S · współczulne · jak naczynioruchowe · `osrodki-wlosoruchowe`
          - ośrodki wydzielnicze potu · s. 119 · p4 · S · współczulne · jak naczynioruchowe · `osrodki-wydzielnicze-potu`
          - ośrodki współczulne narządów wewnętrznych · s. 119 · p4 · S · współczulne · Th1–L3 · `osrodki-wspolczulne-narzadow-wewnetrznych`
      - ośrodki przywspółczulne rdzenia kręgowego · s. 119 · p4 · S · przywspółczulne · S2–S4 · nazwa zbiorcza · `osrodki-przywspolczulne-rdzenia-kregowego`
        - ośrodek oddawania kału · s. 120 · p4 · S · przywspółczulne · część krzyżowa · `osrodek-oddawania-kalu`
        - ośrodek wzwodu · s. 120 · p4 · S · przywspółczulne · część krzyżowa · `osrodek-wzwodu`
        - ośrodek wytrysku nasienia · s. 120 · p4 · S · część krzyżowa albo – raczej – lędźwiowa · `osrodek-wytrysku-nasienia`
    - słupy istoty szarej – *columnae* · s. 69 · p3 · 3D+S · nazwa zbiorcza · `slupy-istoty-szarej`
      - słupy przednie – *columnae anteriores* · s. 69 · p3 · 3D+S · ruchowe · nazwa zbiorcza · `slupy-przednie`
      - słupy tylne – *columnae posteriores* · s. 69 · p3 · 3D+S · czuciowe · nazwa zbiorcza · `slupy-tylne`
      - słupy boczne – *columnae laterales* · s. 69 · p3 · 3D+S · współczulne · nazwa zbiorcza · `slupy-boczne`
    - blaszki istoty szarej · s. 80 · p4 · S · nazwa zbiorcza · `blaszki-istoty-szarej`
      - blaszka I istoty szarej · s. 80 · p4 · S · `blaszka-i-istoty-szarej`
      - blaszka II istoty szarej · s. 80 · p4 · S · `blaszka-ii-istoty-szarej`
      - blaszka III istoty szarej · s. 80 · p4 · S · `blaszka-iii-istoty-szarej`
      - blaszka IV istoty szarej · s. 80 · p4 · S · `blaszka-iv-istoty-szarej`
      - blaszka V istoty szarej · s. 80 · p4 · S · `blaszka-v-istoty-szarej`
      - blaszka VI istoty szarej · s. 80 · p4 · S · `blaszka-vi-istoty-szarej`
      - blaszka VII istoty szarej · s. 80 · p4 · S · `blaszka-vii-istoty-szarej`
      - blaszka VIII istoty szarej · s. 80 · p4 · S · `blaszka-viii-istoty-szarej`
      - blaszka IX istoty szarej · s. 81 · p4 · S · `blaszka-ix-istoty-szarej`
      - blaszka X istoty szarej · s. 81 · p4 · S · `blaszka-x-istoty-szarej`
    - komórki nerwowe rdzenia kręgowego · s. 75 · p4 · S · nazwa zbiorcza · `komorki-nerwowe-rdzenia-kregowego`
      - komórki korzeniowe – *neurocyti radiculares* · s. 75 · p4 · S · ruchowe, współczulne, przywspółczulne · `komorki-korzeniowe`
      - komórki sznurowe – *neurocyti funiculares* · s. 75 · p4 · S · `komorki-sznurowe`
        - komórki spoidłowe · s. 75 · p4 · S · `komorki-spoidlowe`
      - komórki wewnętrzne – *neurocyti interni* · s. 76 · p4 · S · `komorki-wewnetrzne`
  - kanał środkowy rdzenia kręgowego – *canalis centralis medullae spinalis* · s. 68 · p3 · 3D+S · bryła jest · `kanal-srodkowy-rdzenia-kregowego`
    - komora końcowa – *ventriculus terminalis* · s. 75 · p4 · 3D+S · bryły brak · `komora-koncowa`
    - wyściółka – *ependyma* · s. 75 · p4 · S · `wysciolka`
  - jądro szyjne boczne – *nucleus cervicalis lateralis* · s. 95 · p4 · S · czuciowe · C1, C2 · `jadro-szyjne-boczne`
  - wiązka przyśrodkowa korzenia grzbietowego · s. 86 · p4 · S · czuciowe · `wiazka-przysrodkowa-korzenia-grzbietowego`
  - wiązka boczna korzenia grzbietowego · s. 86 · p4 · S · czuciowe · `wiazka-boczna-korzenia-grzbietowego`

## układ własny rdzenia kręgowego

- układ własny rdzenia kręgowego · s. 90 · p4 · S · nazwa zbiorcza · `uklad-wlasny-rdzenia-kregowego`

## łuk odruchowy

- łuk odruchowy · s. 2 · p4 · S · nazwa zbiorcza · `luk-odruchowy`
  - receptor · s. 1 · p4 · S · czuciowe · ×3 · `receptor`
  - neuron dośrodkowy · s. 2 · p4 · S · czuciowe · `neuron-dosrodkowy`
  - neuron odśrodkowy · s. 2 · p4 · S · ruchowe · `neuron-odsrodkowy`
    - jednostka motoryczna · s. 84 · p4 · S · ruchowe · `jednostka-motoryczna`
  - narząd wykonawczy · s. 2 · p4 · S · ×4 · `narzad-wykonawczy`
  - synapsa · s. 13 · p4 · S · `synapsa`
  - odruch własny mięśnia · s. 90 · p4 · S · ×6 · `odruch-wlasny-miesnia`
  - odruch zgięcia · s. 92 · p4 · S · `odruch-zgiecia`
  - pętla gamma · s. 84 · p4 · S · ruchowe, czuciowe · `petla-gamma`

## układ nerwowy ośrodkowy

- układ nerwowy ośrodkowy – *systema nervosum centrale* · s. 3 · p4 · S · nazwa zbiorcza · `uklad-nerwowy-osrodkowy`

## mózgowie

- mózgowie – *encephalon* · s. 3 · p1 · 3D+S · nazwa zbiorcza · `mozgowie`

## układ nerwowy obwodowy

- układ nerwowy obwodowy – *systema nervosum periphericum* · s. 3 · p4 · S · nazwa zbiorcza · `uklad-nerwowy-obwodowy`
  - nerwy – *nervi* · s. 3 · p4 · S · nazwa zbiorcza · `nerwy`
  - zwoje – *ganglia* · s. 3 · p4 · S · nazwa zbiorcza · `zwoje`

## cewa nerwowa

- cewa nerwowa – *tubus neuralis* · s. 23 · p4 · S · `cewa-nerwowa`
  - pęcherzyki pierwotne mózgowia · s. 25 · p4 · S · nazwa zbiorcza · `pecherzyki-pierwotne-mozgowia`
    - przodomózgowie – *prosencephalon* · s. 25 · p4 · S · nazwa zbiorcza · `przodomozgowie`
    - tyłomózgowie – *rhombencephalon* · s. 25 · p4 · S · nazwa zbiorcza · `tylomozgowie`
      - tyłomózgowie wtórne – *metencephalon* · s. 25 · p4 · S · nazwa zbiorcza · `tylomozgowie-wtorne`
      - rdzeniomózgowie – *myelencephalon* · s. 25 · p4 · S · nazwa zbiorcza · `rdzeniomozgowie`
  - pęcherzyki wtórne mózgowia · s. 25 · p4 · S · nazwa zbiorcza · `pecherzyki-wtorne-mozgowia`

## komórka nerwowa

- komórka nerwowa – *neurocytus* · s. 5 · p4 · S · nazwa zbiorcza · `komorka-nerwowa`
  - ciało komórki nerwowej · s. 5 · p4 · S · `cialo-komorki-nerwowej`
  - dendryty – *dendritum* · s. 5 · p4 · S · `dendryty`
  - neuryt – *neuritum* · s. 5 · p4 · S · `neuryt`
  - komórki jednobiegunowe – *neurocyti unipolares* · s. 5 · p4 · S · `komorki-jednobiegunowe`
  - komórki dwubiegunowe – *neurocyti bipolares* · s. 5 · p4 · S · `komorki-dwubiegunowe`
  - komórki pozornie jednobiegunowe – *neurocyti pseudounipolares* · s. 5 · p4 · S · czuciowe · `komorki-pozornie-jednobiegunowe`
  - komórki wielobiegunowe – *neurocyti multipolares* · s. 5 · p4 · S · nazwa zbiorcza · `komorki-wielobiegunowe`
    - komórki wielobiegunowe z długim aksonem – *neurocytus multipolaris longiaxonicus* · s. 5 · p4 · S · `komorki-wielobiegunowe-z-dlugim-aksonem`
    - komórki wielobiegunowe z krótkim aksonem – *neurocyti multipolares breviaxonici* · s. 6 · p4 · S · `komorki-wielobiegunowe-z-krotkim-aksonem`

## jądro

- jądro – *nucleus* · s. 21 · p4 · S · `jadro`

## pole

- pole – *area* · s. 21 · p4 · S · `pole`

## blaszki

- blaszki – *laminae* · s. 21 · p4 · S · `blaszki`

## ośrodki nerwowe

- ośrodki nerwowe – *centra nervosa* · s. 21 · p4 · S · `osrodki-nerwowe`

## pęczki

- pęczki – *fasciculi* · s. 21 · p4 · S · `peczki`

## droga nerwowa

- droga nerwowa – *tractus nervosus* · s. 21 · p4 · S · `droga-nerwowa`

## skrzyżowanie drogi nerwowej

- skrzyżowanie drogi nerwowej – *decussatio* · s. 22 · p4 · S · `skrzyzowanie-drogi-nerwowej`

## Odsyłacze

Pełny wpis jest w rejestrze podanym w nagłówku.

### obwodowy układ nerwowy: `rejestr_obwodowy.json` (36)

- korzeń brzuszny – *radix ventralis* · t. V, s. 10 · `korzen-brzuszny`
- korzeń grzbietowy – *radix dorsalis* · t. V, s. 10 · `korzen-grzbietowy`
- nerw guziczny – *nervus coccygeus* · t. V, s. 10 · `nerw-guziczny`
- nerwy krzyżowe – *nervi sacrales* · t. V, s. 10 · `nerwy-krzyzowe`
- nerwy lędźwiowe – *nervi lumbales* · t. V, s. 10 · `nerwy-ledzwiowe`
- nerwy piersiowe – *nervi thoracici* · t. V, s. 10 · `nerwy-piersiowe`
- nerwy rdzeniowe – *nervi spinales* · t. V, s. 10 · `nerwy-rdzeniowe`
- nerwy szyjne – *nervi cervicales* · t. V, s. 10 · `nerwy-szyjne`
- pień nerwu rdzeniowego – *truncus nervi spinalis* · t. V, s. 10 · `pien-nerwu-rdzeniowego`
- zwój rdzeniowy – *ganglion spinale* · t. V, s. 10 · `zwoj-rdzeniowy`
- nici korzeniowe – *fila radicularia* · t. V, s. 13 · `nici-korzeniowe`
- ogon koński – *cauda equina* · t. V, s. 14 · `ogon-konski`
- splot szyjny – *plexus cervicalis* · t. V, s. 23 · `splot-szyjny`
- nerw przeponowy – *nervus phrenicus* · t. V, s. 32 · `nerw-przeponowy`
- splot ramienny – *plexus brachialis* · t. V, s. 36 · `splot-ramienny`
- nerwy międzyżebrowe – *nervi intercostales* · t. V, s. 89 · `nerwy-miedzyzebrowe`
- splot krzyżowy – *plexus sacralis* · t. V, s. 97 · `splot-krzyzowy`
- splot lędźwiowy – *plexus lumbalis* · t. V, s. 97 · `splot-ledzwiowy`
- splot guziczny – *plexus coccygeus* · t. V, s. 117 · `splot-guziczny`
- nerwy czaszkowe – *nervi craniales* · t. V, s. 161 · `nerwy-czaszkowe`
- zwój troisty – *ganglion trigeminale* · t. V, s. 181 · `zwoj-troisty`
- korzenie rdzeniowe nerwu dodatkowego – *radices spinales nervi accessorii* · t. V, s. 238 · `korzenie-rdzeniowe-nerwu-dodatkowego`
- otwór wielki · t. V, s. 238 · `otwor-wielki`
- układ nerwowy autonomiczny – *systema nervosum autonomicum* · t. V, s. 248 · `uklad-nerwowy-autonomiczny`
- zwoje pnia współczulnego – *ganglia trunci sympathici* · t. V, s. 250 · `zwoje-pnia-wspolczulnego`
- włókna przedzwojowe – *fibrae preganglionares* · t. V, s. 251 · `wlokna-przedzwojowe`
- zwoje przywspółczulne nerwów czaszkowych – *ganglia autonomica nervorum cranialium* · t. V, s. 251 · `zwoje-przywspolczulne-nerwow-czaszkowych`
- jądro krzyżowe przywspółczulne – *nucleus sacralis parasympathicus* · t. V, s. 254 · `jadro-krzyzowe-przywspolczulne`
- jądro pośrednio-boczne – *nucleus intermediolateralis* · t. V, s. 254 · `jadro-posrednio-boczne`
- gałęzie łączące białe – *rami communicantes albi* · t. V, s. 256 · `galezie-laczace-biale`
- pień współczulny – *truncus sympathicus* · t. V, s. 256 · `pien-wspolczulny`
- sploty układu autonomicznego – *plexus autonomici* · t. V, s. 260 · `sploty-ukladu-autonomicznego`
- ośrodek rzęskowo-rdzeniowy – *centrum ciliospinale* · t. V, s. 273 · `osrodek-rzeskowo-rdzeniowy`
- nerwy trzewne miedniczne – *nervi splanchnici pelvini* · t. V, s. 292 · `nerwy-trzewne-miedniczne`
- ośrodek przywspółczulny pęcherza moczowego · t. V, s. 295 · `osrodek-przywspolczulny-pecherza-moczowego`
- ośrodek współczulny pęcherza moczowego · t. V, s. 296 · `osrodek-wspolczulny-pecherza-moczowego`

### pień mózgu: `rejestr_pien.json` (17)

- pień mózgu – *truncus cerebri* · t. IV, s. 122 · `pien-mozgu`
- granica dolna rdzenia przedłużonego · t. IV, s. 137 · `granica-dolna-rdzenia-przedluzonego`
- most – *pons* · t. IV, s. 137 · `most`
- rdzeń przedłużony – *medulla oblongata* · t. IV, s. 137 · `rdzen-przedluzony`
- bruzda boczna przednia – *sulcus lateralis anterior* · t. IV, s. 138 · `bruzda-boczna-przednia`
- szczelina pośrodkowa przednia rdzenia przedłużonego – *fissura mediana anterior* · t. IV, s. 138 · `szczelina-posrodkowa-przednia-rdzenia-przedluzonego`
- sznur boczny – *funiculus lateralis* · t. IV, s. 139 · `sznur-boczny`
- bruzda boczna tylna – *sulcus lateralis posterior* · t. IV, s. 141 · `bruzda-boczna-tylna`
- bruzda pośrednia tylna – *sulcus intermedius posterior* · t. IV, s. 141 · `bruzda-posrednia-tylna`
- pęczek klinowaty – *fasciculus cuneatus* · t. IV, s. 141 · `peczek-klinowaty`
- pęczek smukły – *fasciculus gracilis* · t. IV, s. 141 · `peczek-smukly`
- kanał środkowy rdzenia przedłużonego – *canalis centralis medullae oblongatae* · t. IV, s. 143 · `kanal-srodkowy-rdzenia-przedluzonego`
- jądro pasma śródmózgowiowego nerwu trójdzielnego – *nucleus tractus mesencephalici nervi trigemini* · t. IV, s. 187 · `jadro-pasma-srodmozgowiowego-nerwu-trojdzielnego`
- konary mózgu – *pedunculi cerebri* · t. IV, s. 233 · `konary-mozgu`
- śródmózgowie – *mesencephalon* · t. IV, s. 233 · `srodmozgowie`
- wodociąg mózgu – *aqueductus cerebri* · t. IV, s. 237 · `wodociag-mozgu`
- pokrywa śródmózgowia – *tectum mesencephali* · t. IV, s. 250 · `pokrywa-srodmozgowia`

### kresomózgowie: `rejestr_kresomozgowie.json` (7)

- kresomózgowie – *telencephalon* · t. IV, s. 312 · `kresomozgowie`
- kresomózgowie środkowe – *telencephalon medium* · t. IV, s. 312 · `kresomozgowie-srodkowe`
- półkule mózgu – *hemispheria cerebri* · t. IV, s. 312 · `polkule-mozgu`
- komora boczna – *ventriculus lateralis* · t. IV, s. 332 · `komora-boczna`
- włókna rzutowe · t. IV, s. 390 · `wlokna-rzutowe`
- włókna spoidłowe · t. IV, s. 394 · `wlokna-spoidlowe`
- włókna kojarzeniowe · t. IV, s. 396 · `wlokna-kojarzeniowe`

### międzymózgowie: `rejestr_miedzymozgowie.json` (6)

- podwzgórze – *hypothalamus* · t. IV, s. 260 · `podwzgorze`
- wzgórze – *thalamus* · t. IV, s. 260 · `wzgorze`
- międzymózgowie – *diencephalon* · t. IV, s. 263 · `miedzymozgowie`
- wzgórzomózgowie – *thalamencephalon* · t. IV, s. 263 · `wzgorzomozgowie`
- komora trzecia – *ventriculus tertius* · t. IV, s. 268 · `komora-trzecia`
- otwór międzykomorowy – *foramen interventriculare* · t. IV, s. 268 · `otwor-miedzykomorowy`

### drogi nerwowe, naczynia, opony i płyn: `rejestr_drogi-opony.json` (34)

- wspólna droga końcowa · t. IV, s. 78 · `wspolna-droga-koncowa`
- drogi rdzeniowo-mózgowe · t. IV, s. 92 · `drogi-rdzeniowo-mozgowe`
- drogi rdzeniowo-wzgórzowe · t. IV, s. 93 · `drogi-rdzeniowo-wzgorzowe`
- droga rdzeniowo-wzgórzowa boczna – *tractus spinothalamicus lateralis* · t. IV, s. 94 · `droga-rdzeniowo-wzgorzowa-boczna`
- droga rdzeniowo-szyjna – *tractus spinocervicalis* · t. IV, s. 95 · `droga-rdzeniowo-szyjna`
- droga rdzeniowo-pokrywowa – *tractus spinotectalis* · t. IV, s. 96 · `droga-rdzeniowo-pokrywowa`
- droga rdzeniowo-wzgórzowa przednia – *tractus spinothalamicus anterior* · t. IV, s. 97 · `droga-rdzeniowo-wzgorzowa-przednia`
- drogi rdzeniowo-opuszkowe – *tractus spinobulbares* · t. IV, s. 98 · `drogi-rdzeniowo-opuszkowe`
- droga rdzeniowo-móżdżkowa tylna – *tractus spinocerebellaris posterior* · t. IV, s. 101 · `droga-rdzeniowo-mozdzkowa-tylna`
- droga rdzeniowo-móżdżkowa przednia – *tractus spinocerebellaris anterior* · t. IV, s. 103 · `droga-rdzeniowo-mozdzkowa-przednia`
- droga rdzeniowo-oliwkowa – *tractus spinoolivaris* · t. IV, s. 104 · `droga-rdzeniowo-oliwkowa`
- drogi korowo-rdzeniowe – *tractus corticospinales* · t. IV, s. 104 · `drogi-korowo-rdzeniowe`
- drogi mózgowo-rdzeniowe · t. IV, s. 104 · `drogi-mozgowo-rdzeniowe`
- droga korowo-rdzeniowa boczna – *tractus corticospinalis lateralis* · t. IV, s. 106 · `droga-korowo-rdzeniowa-boczna`
- droga korowo-rdzeniowa przednia – *tractus corticospinalis anterior* · t. IV, s. 107 · `droga-korowo-rdzeniowa-przednia`
- neurony pośredniczące · t. IV, s. 108 · `neurony-posredniczace`
- drogi pozapiramidowe · t. IV, s. 109 · `drogi-pozapiramidowe`
- droga czerwienno-rdzeniowa – *tractus rubrospinalis* · t. IV, s. 110 · `droga-czerwienno-rdzeniowa`
- droga pokrywowo-rdzeniowa – *tractus tectospinalis* · t. IV, s. 111 · `droga-pokrywowo-rdzeniowa`
- droga przedsionkowo-rdzeniowa – *tractus vestibulospinalis* · t. IV, s. 111 · `droga-przedsionkowo-rdzeniowa`
- droga siatkowo-rdzeniowa boczna – *tractus reticulospinalis lateralis* · t. IV, s. 111 · `droga-siatkowo-rdzeniowa-boczna`
- droga siatkowo-rdzeniowa przyśrodkowa – *tractus reticulospinalis medialis* · t. IV, s. 111 · `droga-siatkowo-rdzeniowa-przysrodkowa`
- drogi siatkowo-rdzeniowe – *tractus reticulospinales* · t. IV, s. 111 · `drogi-siatkowo-rdzeniowe`
- droga oliwkowo-rdzeniowa – *tractus olivospinalis* · t. IV, s. 112 · `droga-oliwkowo-rdzeniowa`
- droga rdzeniowo-siatkowa – *tractus spinoreticularis* · t. IV, s. 113 · `droga-rdzeniowo-siatkowa`
- drogi układu autonomicznego · t. IV, s. 120 · `drogi-ukladu-autonomicznego`
- drogi rdzeniowo-móżdżkowe – *tractus spinocerebellares* · t. IV, s. 220 · `drogi-rdzeniowo-mozdzkowe`
- tętnica rdzeniowa przednia – *arteria spinalis anterior* · t. IV, s. 417 · `tetnica-rdzeniowa-przednia`
- tętnica rdzeniowa tylna – *arteria spinalis posterior* · t. IV, s. 417 · `tetnica-rdzeniowa-tylna`
- opony – *meninges* · t. IV, s. 445 · `opony`
- płyn mózgowo-rdzeniowy – *liquor cerebrospinalis* · t. IV, s. 445 · `plyn-mozgowo-rdzeniowy`
- worek opony twardej · t. IV, s. 450 · `worek-opony-twardej`
- nić opony twardej – *filum durae matris* · t. IV, s. 451 · `nic-opony-twardej`
- przegroda szyjna pośrednia – *septum cervicale intermedium* · t. IV, s. 471 · `przegroda-szyjna-posrednia`

### móżdżek i komora czwarta: `rejestr_mozdzek.json` (2)

- móżdżek – *cerebellum* · t. IV, s. 195 · `mozdzek`
- komora czwarta – *ventriculus quartus* · t. IV, s. 225 · `komora-czwarta`

### czucie, smak i węch: `rejestr_smak-wech.json` (5)

- wrzeciona mięśniowe – *corpuscula musculonervosa* · t. V, s. 371 · `wrzeciona-miesniowe`
- włókna mięśniowe wrzeciona · t. V, s. 371 · `wlokna-miesniowe-wrzeciona`
- zakończenia ruchowe wrzeciona · t. V, s. 371 · `zakonczenia-ruchowe-wrzeciona`
- zakończenia czuciowe wrzeciona · t. V, s. 371 · `zakonczenia-czuciowe-wrzeciona`
- pochewka wrzeciona mięśniowego · t. V, s. 371 · `pochewka-wrzeciona-miesniowego`
