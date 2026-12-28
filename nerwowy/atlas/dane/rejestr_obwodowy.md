# Rejestr struktur: obwodowy układ nerwowy

761 struktur – to samo co w `rejestr_obwodowy.json`, w postaci drzewa. Podział na okolice 3D i schematy: `sceny_obwodowy.json`.

Jak czytać wiersz: nazwa polska – *łacińska* · strona (bez oznaczenia: tom V Bochenka) · p1–p4: poziom · gdzie (3D, S – schemat) · włókna · segmenty rdzenia · czy jest gotowa bryła 3D (przy nazwach zbiorczych: „nazwa zbiorcza” – podświetla swoje części, spis w polu `czesci`) · `identyfikator`. Kolejność gałęzi = kolejność odchodzenia lub opisu.

Poziom: 1 – na całej postaci, 2 – po wejściu w okolicę, 3 – przy zbliżeniu, 4 – w największym zbliżeniu albo tylko na schemacie.

| Część | struktur |
|---|---|
| nerwy rdzeniowe | 50 |
| splot szyjny | 29 |
| splot ramienny | 105 |
| splot lędźwiowo-krzyżowy | 130 |
| dermatomy | 3 |
| nerwy czaszkowe | 305 |
| splot gardłowy | 1 |
| układ nerwowy autonomiczny | 138 |

## nerwy rdzeniowe

- nerwy rdzeniowe – *nervi spinales* · s. 10 · p1 · 3D+S · mieszane · nazwa zbiorcza · `nerwy-rdzeniowe`
  - nerwy szyjne – *nervi cervicales* · s. 10 · p2 · 3D+S · mieszane · ×8 · bryła jest · `nerwy-szyjne`
  - nerwy piersiowe – *nervi thoracici* · s. 10 · p2 · 3D+S · mieszane · ×12 · bryła częściowa · `nerwy-piersiowe`
  - nerwy lędźwiowe – *nervi lumbales* · s. 10 · p2 · 3D+S · mieszane · ×5 · bryła częściowa · `nerwy-ledzwiowe`
  - nerwy krzyżowe – *nervi sacrales* · s. 10 · p2 · 3D+S · mieszane · ×5 · bryła częściowa · `nerwy-krzyzowe`
  - nerw guziczny – *nervus coccygeus* · s. 10 · p2 · 3D+S · mieszane · bryła jest · `nerw-guziczny`
  - nerw rdzeniowy – *nervus spinalis* · s. 10 · p4 · S · mieszane · nazwa zbiorcza · `nerw-rdzeniowy`
    - nanerwie – *epineurium* · s. 4 · p4 · S · `nanerwie`
      - onerwie – *perineurium* · s. 3 · p4 · S · `onerwie`
        - śródnerwie – *endoneurium* · s. 4 · p4 · S · `srodnerwie`
      - pęczek włókien nerwowych · s. 3 · p4 · S · `peczek-wlokien-nerwowych`
    - korzeń brzuszny – *radix ventralis* · s. 10 · p2 · 3D+S · ruchowe · bryła jest · `korzen-brzuszny`
    - korzeń grzbietowy – *radix dorsalis* · s. 10 · p2 · 3D+S · czuciowe · bryła jest · `korzen-grzbietowy`
      - zwój rdzeniowy – *ganglion spinale* · s. 10 · p2 · 3D+S · czuciowe · bryła częściowa · `zwoj-rdzeniowy`
    - nici korzeniowe – *fila radicularia* · s. 13 · p3 · 3D+S · bryły brak · `nici-korzeniowe`
    - pień nerwu rdzeniowego – *truncus nervi spinalis* · s. 10 · p2 · 3D+S · mieszane · bryła częściowa · `pien-nerwu-rdzeniowego`
      - gałąź oponowa nerwu rdzeniowego – *ramus meningeus nervi spinalis* · s. 10 · p3 · 3D+S · czuciowe, współczulne · bryły brak · `galaz-oponowa-nerwu-rdzeniowego`
      - gałąź łącząca nerwu rdzeniowego – *ramus communicans nervi spinalis* · s. 10 · p3 · 3D+S · współczulne · bryła częściowa · `galaz-laczaca-nerwu-rdzeniowego`
      - gałąź brzuszna nerwu rdzeniowego – *ramus ventralis nervi spinalis* · s. 10 · p2 · 3D+S · mieszane · bryła częściowa · `galaz-brzuszna-nerwu-rdzeniowego`
      - gałąź grzbietowa nerwu rdzeniowego – *ramus dorsalis nervi spinalis* · s. 10 · p2 · 3D+S · mieszane · bryły brak · `galaz-grzbietowa-nerwu-rdzeniowego`
        - gałąź przyśrodkowa gałęzi grzbietowej – *ramus medialis rami dorsalis* · s. 18 · p3 · 3D+S · mieszane · bryły brak · `galaz-przysrodkowa-galezi-grzbietowej`
        - gałąź boczna gałęzi grzbietowej – *ramus lateralis rami dorsalis* · s. 18 · p3 · 3D+S · mieszane · bryły brak · `galaz-boczna-galezi-grzbietowej`
    - pochewka korzeniowa – *vagina radicularis* · s. 14 · p4 · S · `pochewka-korzeniowa`
  - ogon koński – *cauda equina* · s. 14 · p2 · 3D+S · mieszane · bryła jest · `ogon-konski`
  - gałęzie grzbietowe nerwów rdzeniowych – *rami dorsales nervorum spinalium* · s. 18 · p2 · 3D+S · mieszane · nazwa zbiorcza · `galezie-grzbietowe-nerwow-rdzeniowych`
    - nerw podpotyliczny – *nervus suboccipitalis* · s. 20 · p3 · 3D+S · ruchowe · C1 · bryły brak · `nerw-podpotyliczny`
      - trójkąt podpotyliczny · s. 21 · p4 · 3D+S · miejsce · `trojkat-podpotyliczny`
    - nerw potyliczny większy – *nervus occipitalis major* · s. 21 · p2 · 3D+S · mieszane · C2 · bryły brak · `nerw-potyliczny-wiekszy`
    - nerw potyliczny trzeci – *nervus occipitalis tertius* · s. 21 · p3 · 3D+S · mieszane · C3 · bryły brak · `nerw-potyliczny-trzeci`
    - splot szyjny tylny – *plexus cervicalis posterior* · s. 21 · p4 · S · mieszane · C1–C3 · `splot-szyjny-tylny`
    - gałęzie skórne przyśrodkowe gałęzi grzbietowych – *rami cutanei mediales ramorum dorsalium* · s. 22 · p3 · 3D+S · czuciowe · bryły brak · `galezie-skorne-przysrodkowe-galezi-grzbietowych`
    - gałęzie skórne boczne gałęzi grzbietowych – *rami cutanei laterales ramorum dorsalium* · s. 22 · p3 · 3D+S · czuciowe · bryły brak · `galezie-skorne-boczne-galezi-grzbietowych`
    - nerwy skórne górne pośladków – *nervi clunium superiores* · s. 22 · p3 · 3D+S · czuciowe · L1–L3 · bryła jest · `nerwy-skorne-gorne-posladkow`
    - splot krzyżowy tylny – *plexus sacralis posterior* · s. 23 · p4 · 3D+S · mieszane · bryły brak · `splot-krzyzowy-tylny`
      - nerwy skórne środkowe pośladków – *nervi clunium medii* · s. 23 · p3 · 3D+S · czuciowe · S1–S3 · bryły brak · `nerwy-skorne-srodkowe-posladkow`
    - obszar skórny gałęzi grzbietowych · s. 20 · p4 · S · czuciowe · `obszar-skorny-galezi-grzbietowych`
  - gałęzie brzuszne nerwów rdzeniowych – *rami ventrales nervorum spinalium* · s. 23 · p2 · 3D+S · mieszane · nazwa zbiorcza · `galezie-brzuszne-nerwow-rdzeniowych`
    - nerwy międzyżebrowe – *nervi intercostales* · s. 89 · p1 · 3D+S · mieszane · Th1–Th11 · ×11 · bryła jest · `nerwy-miedzyzebrowe`
      - gałęzie mięśniowe nerwów międzyżebrowych – *rami musculares nervorum intercostalium* · s. 92 · p3 · 3D+S · ruchowe · bryły brak · `galezie-miesniowe-nerwow-miedzyzebrowych`
      - gałęzie skórne boczne piersiowe – *rami cutanei laterales pectorales* · s. 92 · p3 · 3D+S · czuciowe · bryła częściowa · `galezie-skorne-boczne-piersiowe`
        - gałęzie sutkowe boczne – *rami mammarii laterales* · s. 93 · p4 · 3D+S · czuciowe · bryły brak · `galezie-sutkowe-boczne`
      - gałęzie skórne boczne brzuszne – *rami cutanei laterales abdominales* · s. 92 · p3 · 3D+S · czuciowe · bryły brak · `galezie-skorne-boczne-brzuszne`
      - gałąź przednia gałęzi skórnej bocznej – *ramus anterior rami cutanei lateralis* · s. 92 · p4 · S · czuciowe · `galaz-przednia-galezi-skornej-bocznej`
      - gałąź tylna gałęzi skórnej bocznej – *ramus posterior rami cutanei lateralis* · s. 92 · p4 · S · czuciowe · `galaz-tylna-galezi-skornej-bocznej`
      - gałęzie skórne przednie nerwów międzyżebrowych – *rami cutanei anteriores nervorum intercostalium* · s. 94 · p3 · 3D+S · czuciowe · bryła częściowa · `galezie-skorne-przednie-nerwow-miedzyzebrowych`
        - gałęzie sutkowe przyśrodkowe – *rami mammarii mediales* · s. 94 · p4 · 3D+S · czuciowe · bryły brak · `galezie-sutkowe-przysrodkowe`
      - gałęzie opłucnowe nerwów międzyżebrowych – *rami pleurales nervorum intercostalium* · s. 94 · p4 · S · czuciowe · `galezie-oplucnowe-nerwow-miedzyzebrowych`
      - gałęzie otrzewnowe – *rami peritoneales* · s. 94 · p4 · S · czuciowe · `galezie-otrzewnowe`
      - nerw międzyżebrowo-ramienny – *nervus intercostobrachialis* · s. 95 · p2 · 3D+S · czuciowe · Th2 (Th3) · bryła jest · `nerw-miedzyzebrowo-ramienny`
    - nerw podżebrowy – *nervus subcostalis* · s. 90 · p2 · 3D+S · mieszane · Th12 · bryły brak · `nerw-podzebrowy`

## splot szyjny

- splot szyjny – *plexus cervicalis* · s. 23 · p1 · 3D+S · mieszane · C1–C4 · bryła częściowa · `splot-szyjny`
  - pętle splotu szyjnego · s. 26 · p2 · 3D+S · mieszane · ×3 · bryły brak · `petle-splotu-szyjnego`
  - punkt nerwowy – *punctum nervosum* · s. 26 · p3 · 3D+S · miejsce · `punkt-nerwowy`
  - nerw potyliczny mniejszy – *nervus occipitalis minor* · s. 28 · p2 · 3D+S · czuciowe · C2, C3 · bryła jest · `nerw-potyliczny-mniejszy`
  - nerw uszny wielki – *nervus auricularis magnus* · s. 28 · p2 · 3D+S · czuciowe · C3 (C2) · bryła jest · `nerw-uszny-wielki`
    - gałąź przednia nerwu usznego wielkiego – *ramus anterior nervi auricularis magni* · s. 28 · p3 · 3D+S · czuciowe · bryły brak · `galaz-przednia-nerwu-usznego-wielkiego`
    - gałąź tylna nerwu usznego wielkiego – *ramus posterior nervi auricularis magni* · s. 28 · p3 · 3D+S · czuciowe · bryły brak · `galaz-tylna-nerwu-usznego-wielkiego`
  - nerw poprzeczny szyi – *nervus transversus colli* · s. 28 · p2 · 3D+S · czuciowe · C3 (C2, C4) · bryła jest · `nerw-poprzeczny-szyi`
    - gałęzie górne nerwu poprzecznego szyi – *rami superiores nervi transversi colli* · s. 29 · p3 · 3D+S · czuciowe · bryły brak · `galezie-gorne-nerwu-poprzecznego-szyi`
    - gałęzie dolne nerwu poprzecznego szyi – *rami inferiores nervi transversi colli* · s. 29 · p3 · 3D+S · czuciowe · bryły brak · `galezie-dolne-nerwu-poprzecznego-szyi`
    - pętla szyjna powierzchowna – *ansa cervicalis superficialis* · s. 29 · p3 · 3D+S · ruchowe, czuciowe · bryły brak · `petla-szyjna-powierzchowna`
  - nerwy nadobojczykowe – *nervi supraclaviculares* · s. 29 · p2 · 3D+S · czuciowe · C3, C4 · bryła jest · `nerwy-nadobojczykowe`
    - nerwy nadobojczykowe przyśrodkowe – *nervi supraclaviculares mediales* · s. 29 · p3 · 3D+S · czuciowe · bryła częściowa · `nerwy-nadobojczykowe-przysrodkowe`
    - nerwy nadobojczykowe pośrednie – *nervi supraclaviculares intermedii* · s. 29 · p3 · 3D+S · czuciowe · bryła częściowa · `nerwy-nadobojczykowe-posrednie`
    - nerwy nadobojczykowe tylne – *nervi supraclaviculares posteriores* · s. 29 · p3 · 3D+S · czuciowe · bryła częściowa · `nerwy-nadobojczykowe-tylne`
  - gałęzie krótkie splotu szyjnego · s. 30 · p4 · S · ruchowe · `galezie-krotkie-splotu-szyjnego`
  - gałąź do mięśnia mostkowo-obojczykowo-sutkowego – *ramus sternocleidomastoideus* · s. 30 · p3 · 3D+S · czuciowe · C2, C3 · bryły brak · `galaz-do-miesnia-mostkowo-obojczykowo-sutkowego`
  - gałąź do mięśnia czworobocznego – *ramus trapezius* · s. 30 · p3 · 3D+S · ruchowe · C3, C4 · bryły brak · `galaz-do-miesnia-czworobocznego`
  - pętla szyjna – *ansa cervicalis* · s. 30 · p2 · 3D+S · ruchowe · C1–C3 · bryły brak · `petla-szyjna`
    - gałąź górna pętli szyjnej – *ramus superior ansae cervicalis* · s. 30 · p2 · 3D+S · ruchowe · C1, C2 · bryły brak · `galaz-gorna-petli-szyjnej`
    - gałąź dolna pętli szyjnej – *ramus inferior ansae cervicalis* · s. 31 · p2 · 3D+S · ruchowe · C2, C3 · bryły brak · `galaz-dolna-petli-szyjnej`
    - gałęzie mięśniowe pętli szyjnej – *rami musculares ansae cervicalis* · s. 32 · p3 · 3D+S · ruchowe · bryły brak · `galezie-miesniowe-petli-szyjnej`
  - nerw przeponowy – *nervus phrenicus* · s. 32 · p1 · 3D+S · mieszane, współczulne · C4 (C3, C5) · bryła częściowa · `nerw-przeponowy`
    - gałęzie opłucnowe – *rami pleurales* · s. 33 · p3 · 3D+S · czuciowe · bryły brak · `galezie-oplucnowe`
    - gałęzie osierdziowe nerwu przeponowego – *rami pericardiaci nervi phrenici* · s. 34 · p3 · 3D+S · czuciowe · bryła jest · `galezie-osierdziowe-nerwu-przeponowego`
    - gałęzie przeponowo-brzuszne – *rami phrenicoabdominales* · s. 34 · p3 · 3D+S · ruchowe, czuciowe · bryła jest · `galezie-przeponowo-brzuszne`
      - gałąź przednia przeponowo-brzuszna · s. 34 · p4 · S · ruchowe, czuciowe · `galaz-przednia-przeponowo-brzuszna`
      - gałąź boczna przeponowo-brzuszna · s. 34 · p4 · S · ruchowe · `galaz-boczna-przeponowo-brzuszna`
      - gałąź tylna przeponowo-brzuszna · s. 34 · p4 · S · ruchowe, współczulne · `galaz-tylna-przeponowo-brzuszna`

## splot ramienny

- splot ramienny – *plexus brachialis* · s. 36 · p1 · 3D+S · mieszane · C5–Th1 · bryła jest · `splot-ramienny`

- korzenie splotu ramiennego – *radices plexus brachialis* · s. 40 · p2 · 3D+S · mieszane · C5–Th1 · ×5 · bryła jest · `korzenie-splotu-ramiennego`

- pnie splotu ramiennego – *trunci plexus brachialis* · s. 36 · p2 · 3D+S · mieszane · nazwa zbiorcza · `pnie-splotu-ramiennego`
  - pień górny splotu ramiennego – *truncus superior plexus brachialis* · s. 36 · p2 · 3D+S · mieszane · C5, C6 · bryła jest · `pien-gorny-splotu-ramiennego`
  - pień środkowy splotu ramiennego – *truncus medius plexus brachialis* · s. 36 · p2 · 3D+S · mieszane · C7 · bryła jest · `pien-srodkowy-splotu-ramiennego`
  - pień dolny splotu ramiennego – *truncus inferior plexus brachialis* · s. 36 · p2 · 3D+S · mieszane · C8, Th1 · bryła jest · `pien-dolny-splotu-ramiennego`
  - część tylna pni splotu ramiennego – *divisio posterior truncorum plexus brachialis* · s. 36 · p3 · 3D+S · mieszane · ×3 · bryła jest · `czesc-tylna-pni-splotu-ramiennego`
  - część przednia pni splotu ramiennego – *divisio anterior truncorum plexus brachialis* · s. 36 · p3 · 3D+S · mieszane · ×3 · bryła jest · `czesc-przednia-pni-splotu-ramiennego`

- pęczek tylny splotu ramiennego – *fasciculus posterior plexus brachialis* · s. 36 · p2 · 3D+S · mieszane · C5–Th1 · bryła jest · `peczek-tylny-splotu-ramiennego`

- pęczek boczny splotu ramiennego – *fasciculus lateralis plexus brachialis* · s. 36 · p2 · 3D+S · mieszane · C5–C7 · bryła jest · `peczek-boczny-splotu-ramiennego`

- pęczek przyśrodkowy splotu ramiennego – *fasciculus medialis plexus brachialis* · s. 38 · p2 · 3D+S · mieszane · C8, Th1 · bryła jest · `peczek-przysrodkowy-splotu-ramiennego`

- część nadobojczykowa splotu ramiennego – *pars supraclavicularis plexus brachialis* · s. 38 · p2 · 3D+S · mieszane · nazwa zbiorcza · `czesc-nadobojczykowa-splotu-ramiennego`

- część podobojczykowa splotu ramiennego – *pars infraclavicularis plexus brachialis* · s. 38 · p2 · 3D+S · mieszane · nazwa zbiorcza · `czesc-podobojczykowa-splotu-ramiennego`

- szczelina tylna mięśni pochyłych · s. 38 · p3 · 3D+S · miejsce · `szczelina-tylna-miesni-pochylych`

### nerwy krótkie splotu ramiennego

- nerwy krótkie splotu ramiennego · s. 40 · p4 · S · mieszane · nazwa zbiorcza · `nerwy-krotkie-splotu-ramiennego`
  - gałęzie splotu ramiennego do głębokich mięśni szyi · s. 42 · p4 · S · ruchowe · `galezie-splotu-ramiennego-do-glebokich-miesni-szyi`
  - nerw grzbietowy łopatki – *nervus dorsalis scapulae* · s. 42 · p2 · 3D+S · ruchowe · C5 (C4, C6) · bryła jest · `nerw-grzbietowy-lopatki`
  - nerw piersiowy długi – *nervus thoracicus longus* · s. 42 · p2 · 3D+S · ruchowe · C5–C7 · bryła jest · `nerw-piersiowy-dlugi`
  - nerw podobojczykowy – *nervus subclavius* · s. 42 · p3 · 3D+S · ruchowe · C5 (C4, C6) · bryła jest · `nerw-podobojczykowy`
  - nerw nadłopatkowy – *nervus suprascapularis* · s. 43 · p2 · 3D+S · mieszane · C5, C6 (C4) · bryła jest · `nerw-nadlopatkowy`
    - wcięcie łopatki · s. 43 · p3 · 3D+S · miejsce · `wciecie-lopatki`
  - nerwy piersiowe przednie · s. 44 · p4 · S · ruchowe · nazwa zbiorcza · `nerwy-piersiowe-przednie`
    - nerw piersiowy przyśrodkowy – *nervus pectoralis medialis* · s. 44 · p2 · 3D+S · ruchowe · C8, Th1 · bryła jest · `nerw-piersiowy-przysrodkowy`
    - nerw piersiowy boczny – *nervus pectoralis lateralis* · s. 44 · p2 · 3D+S · ruchowe · C5–C7 · bryła jest · `nerw-piersiowy-boczny`
  - nerwy podłopatkowe – *nervi subscapulares* · s. 44 · p2 · 3D+S · ruchowe · C5–C7 · bryła jest · `nerwy-podlopatkowe`
    - nerw podłopatkowy górny – *nervus subscapularis superior* · s. 44 · p3 · 3D+S · ruchowe · bryła jest · `nerw-podlopatkowy-gorny`
    - nerw podłopatkowy dolny – *nervus subscapularis inferior* · s. 44 · p3 · 3D+S · ruchowe · bryła jest · `nerw-podlopatkowy-dolny`
  - nerw piersiowo-grzbietowy – *nervus thoracodorsalis* · s. 44 · p2 · 3D+S · ruchowe · C6–C8 · bryła jest · `nerw-piersiowo-grzbietowy`
  - nerw pachowy – *nervus axillaris* · s. 45 · p2 · 3D+S · mieszane · C5, C6 · bryła jest · `nerw-pachowy`
    - otwór czworoboczny · s. 45 · p3 · 3D+S · miejsce · `otwor-czworoboczny`
    - gałęzie mięśniowe nerwu pachowego – *rami musculares nervi axillaris* · s. 45 · p3 · 3D+S · ruchowe · bryła jest · `galezie-miesniowe-nerwu-pachowego`
    - gałęzie stawowe nerwu pachowego – *rami articulares nervi axillaris* · s. 45 · p4 · S · czuciowe · `galezie-stawowe-nerwu-pachowego`
    - gałąź międzyguzkowa – *ramus intertubercularis* · s. 46 · p4 · S · czuciowe · `galaz-miedzyguzkowa`
    - nerw skórny boczny ramienia – *nervus cutaneus brachii lateralis* · s. 46 · p3 · 3D+S · czuciowe · bryła jest · `nerw-skorny-boczny-ramienia`

### nerwy długie splotu ramiennego

- nerwy długie splotu ramiennego · s. 46 · p4 · S · mieszane · nazwa zbiorcza · `nerwy-dlugie-splotu-ramiennego`
  - nerw mięśniowo-skórny – *nervus musculocutaneus* · s. 47 · p1 · 3D+S · mieszane · C5–C7 · bryła jest · `nerw-miesniowo-skorny`
    - gałęzie mięśniowe nerwu mięśniowo-skórnego · s. 47 · p3 · 3D+S · ruchowe · bryła częściowa · `galezie-miesniowe-nerwu-miesniowo-skornego`
    - gałąź nerwu mięśniowo-skórnego do stawu łokciowego · s. 49 · p4 · S · czuciowe · `galaz-nerwu-miesniowo-skornego-do-stawu-lokciowego`
    - nerw skórny boczny przedramienia – *nervus cutaneus antebrachii lateralis* · s. 47 · p2 · 3D+S · czuciowe · bryła jest · `nerw-skorny-boczny-przedramienia`
      - gałąź przednia nerwu skórnego bocznego przedramienia – *ramus anterior nervi cutanei antebrachii lateralis* · s. 49 · p3 · 3D+S · czuciowe · bryła częściowa · `galaz-przednia-nerwu-skornego-bocznego-przedramienia`
      - gałąź tylna nerwu skórnego bocznego przedramienia – *ramus posterior nervi cutanei antebrachii lateralis* · s. 49 · p3 · 3D+S · czuciowe · bryła częściowa · `galaz-tylna-nerwu-skornego-bocznego-przedramienia`
  - nerw pośrodkowy – *nervus medianus* · s. 51 · p1 · 3D+S · mieszane · C5–Th1 · bryła jest · `nerw-posrodkowy`
    - korzeń boczny nerwu pośrodkowego – *radix lateralis nervi mediani* · s. 51 · p2 · 3D+S · mieszane · C5–C7 · bryła jest · `korzen-boczny-nerwu-posrodkowego`
    - korzeń przyśrodkowy nerwu pośrodkowego – *radix medialis nervi mediani* · s. 51 · p2 · 3D+S · mieszane · C8, Th1 · bryła jest · `korzen-przysrodkowy-nerwu-posrodkowego`
    - gałąź nerwu pośrodkowego do stawu łokciowego · s. 55 · p4 · S · czuciowe · `galaz-nerwu-posrodkowego-do-stawu-lokciowego`
    - gałęzie nerwu pośrodkowego do powierzchownej warstwy mięśni przedramienia · s. 56 · p3 · 3D+S · ruchowe · bryła częściowa · `galezie-nerwu-posrodkowego-do-powierzchownej-warstwy-miesni-przedramienia`
    - nerw międzykostny przedni przedramienia – *nervus interosseus antebrachii anterior* · s. 56 · p2 · 3D+S · mieszane · bryła jest · `nerw-miedzykostny-przedni-przedramienia`
      - gałęzie nerwu pośrodkowego do głębokiej warstwy mięśni przedramienia · s. 56 · p3 · 3D+S · ruchowe · bryły brak · `galezie-nerwu-posrodkowego-do-glebokiej-warstwy-miesni-przedramienia`
    - gałąź dłoniowa nerwu pośrodkowego – *ramus palmaris nervi mediani* · s. 56 · p3 · 3D+S · czuciowe · bryła jest · `galaz-dloniowa-nerwu-posrodkowego`
    - kanał nadgarstka – *canalis carpi* · s. 55 · p2 · 3D+S · miejsce · `kanal-nadgarstka`
    - gałęzie do mięśni kłębu kciuka od nerwu pośrodkowego · s. 56 · p3 · 3D+S · ruchowe · bryła jest · `galezie-do-miesni-klebu-kciuka-od-nerwu-posrodkowego`
    - nerwy dłoniowe wspólne palców – *nervi digitales palmares communes* · s. 57 · p2 · 3D+S · mieszane · nazwa zbiorcza · `nerwy-dloniowe-wspolne-palcow`
      - nerw dłoniowy wspólny palca pierwszego – *nervus digitalis palmaris communis I* · s. 58 · p3 · 3D+S · mieszane · bryła jest · `nerw-dloniowy-wspolny-palca-pierwszego`
      - nerw dłoniowy wspólny palca drugiego – *nervus digitalis palmaris communis II* · s. 58 · p3 · 3D+S · mieszane · bryła jest · `nerw-dloniowy-wspolny-palca-drugiego`
      - nerw dłoniowy wspólny palca trzeciego – *nervus digitalis palmaris communis III* · s. 58 · p3 · 3D+S · mieszane · bryła jest · `nerw-dloniowy-wspolny-palca-trzeciego`
        - gałąź łącząca z nerwem łokciowym – *ramus communicans cum nervo ulnari* · s. 61 · p4 · 3D+S · czuciowe · bryła jest · `galaz-laczaca-z-nerwem-lokciowym`
      - gałęzie do mięśni glistowatych od nerwu pośrodkowego · s. 58 · p4 · 3D+S · ruchowe · bryły brak · `galezie-do-miesni-glistowatych-od-nerwu-posrodkowego`
      - nerwy dłoniowe właściwe palców – *nervi digitales palmares proprii* · s. 57 · p3 · 3D+S · czuciowe · ×7 · bryła jest · `nerwy-dloniowe-wlasciwe-palcow`
  - nerw łokciowy – *nervus ulnaris* · s. 62 · p1 · 3D+S · mieszane · C8, Th1 · bryła jest · `nerw-lokciowy`
    - bruzda nerwu łokciowego · s. 62 · p2 · 3D+S · miejsce · `bruzda-nerwu-lokciowego`
    - gałąź nerwu łokciowego do stawu łokciowego · s. 63 · p4 · S · czuciowe · `galaz-nerwu-lokciowego-do-stawu-lokciowego`
    - gałęzie mięśniowe nerwu łokciowego na przedramieniu · s. 63 · p3 · 3D+S · ruchowe · bryła jest · `galezie-miesniowe-nerwu-lokciowego-na-przedramieniu`
    - gałąź naczyniowa do tętnicy łokciowej · s. 63 · p4 · S · współczulne · `galaz-naczyniowa-do-tetnicy-lokciowej`
    - gałąź grzbietowa ręki – *ramus dorsalis manus* · s. 62 · p2 · 3D+S · czuciowe · bryła jest · `galaz-grzbietowa-reki`
      - nerwy grzbietowe palców – *nervi digitales dorsales* · s. 64 · p3 · 3D+S · czuciowe · nazwa zbiorcza · `nerwy-grzbietowe-palcow`
        - nerw grzbietowy przyśrodkowy palca małego – *nervus dorsalis digiti minimi medialis* · s. 64 · p4 · 3D+S · czuciowe · bryła jest · `nerw-grzbietowy-przysrodkowy-palca-malego`
        - nerw grzbietowy boczny palca małego – *nervus dorsalis digiti minimi lateralis* · s. 64 · p4 · 3D+S · czuciowe · bryła jest · `nerw-grzbietowy-boczny-palca-malego`
        - nerw grzbietowy przyśrodkowy palca obrączkowego – *nervus dorsalis digiti anularis medialis* · s. 64 · p4 · 3D+S · czuciowe · bryła jest · `nerw-grzbietowy-przysrodkowy-palca-obraczkowego`
        - nerw grzbietowy boczny palca obrączkowego – *nervus dorsalis digiti anularis lateralis* · s. 64 · p4 · 3D+S · czuciowe · bryła jest · `nerw-grzbietowy-boczny-palca-obraczkowego`
        - nerw grzbietowy przyśrodkowy palca środkowego – *nervus dorsalis digiti medii medialis* · s. 64 · p4 · 3D+S · czuciowe · bryła jest · `nerw-grzbietowy-przysrodkowy-palca-srodkowego`
    - gałąź dłoniowa ręki – *ramus palmaris manus* · s. 62 · p2 · 3D+S · mieszane · bryła częściowa · `galaz-dloniowa-reki`
      - gałąź głęboka nerwu łokciowego – *ramus profundus nervi ulnaris* · s. 64 · p2 · 3D+S · ruchowe · bryła jest · `galaz-gleboka-nerwu-lokciowego`
        - gałęzie do mięśni kłębu palca małego · s. 64 · p3 · 3D+S · ruchowe · bryły brak · `galezie-do-miesni-klebu-palca-malego`
        - gałęzie do mięśni międzykostnych i glistowatych · s. 65 · p3 · 3D+S · ruchowe · bryła częściowa · `galezie-do-miesni-miedzykostnych-i-glistowatych`
        - gałęzie do mięśni kłębu kciuka od nerwu łokciowego · s. 65 · p3 · 3D+S · ruchowe · bryły brak · `galezie-do-miesni-klebu-kciuka-od-nerwu-lokciowego`
      - gałąź powierzchowna nerwu łokciowego – *ramus superficialis nervi ulnaris* · s. 65 · p2 · 3D+S · czuciowe, ruchowe · bryła jest · `galaz-powierzchowna-nerwu-lokciowego`
        - gałąź do mięśnia dłoniowego krótkiego · s. 65 · p4 · 3D+S · ruchowe · bryły brak · `galaz-do-miesnia-dloniowego-krotkiego`
        - nerw dłoniowy wspólny palca czwartego · s. 65 · p3 · 3D+S · czuciowe · bryła jest · `nerw-dloniowy-wspolny-palca-czwartego`
        - nerwy dłoniowe właściwe palców od nerwu łokciowego · s. 65 · p3 · 3D+S · czuciowe · ×3 · bryła jest · `nerwy-dloniowe-wlasciwe-palcow-od-nerwu-lokciowego`
    - gałąź skórna dłoniowa – *ramus cutaneus palmaris* · s. 64 · p4 · 3D+S · czuciowe · bryła jest · `galaz-skorna-dloniowa`
  - nerw skórny przyśrodkowy ramienia – *nervus cutaneus brachii medialis* · s. 68 · p2 · 3D+S · czuciowe · C8, Th1 · bryła jest · `nerw-skorny-przysrodkowy-ramienia`
  - nerw skórny przyśrodkowy przedramienia – *nervus cutaneus antebrachii medialis* · s. 70 · p2 · 3D+S · czuciowe · C8, Th1 · bryła jest · `nerw-skorny-przysrodkowy-przedramienia`
    - gałęzie skórne ramienia – *rami cutanei brachii* · s. 70 · p4 · 3D+S · czuciowe · bryły brak · `galezie-skorne-ramienia`
    - gałąź przednia nerwu skórnego przyśrodkowego przedramienia – *ramus anterior nervi cutanei antebrachii medialis* · s. 70 · p3 · 3D+S · czuciowe · bryła jest · `galaz-przednia-nerwu-skornego-przysrodkowego-przedramienia`
    - gałąź łokciowa nerwu skórnego przyśrodkowego przedramienia – *ramus ulnaris nervi cutanei antebrachii medialis* · s. 70 · p3 · 3D+S · czuciowe · bryła jest · `galaz-lokciowa-nerwu-skornego-przysrodkowego-przedramienia`
  - nerw promieniowy – *nervus radialis* · s. 70 · p1 · 3D+S · mieszane · C5–Th1 · bryła jest · `nerw-promieniowy`
    - bruzda nerwu promieniowego · s. 73 · p2 · 3D+S · miejsce · `bruzda-nerwu-promieniowego`
    - nerw skórny tylny ramienia – *nervus cutaneus brachii posterior* · s. 75 · p2 · 3D+S · czuciowe · bryła jest · `nerw-skorny-tylny-ramienia`
    - nerw skórny boczny dolny ramienia – *nervus cutaneus lateralis inferior brachii* · s. 75 · p4 · S · czuciowe · `nerw-skorny-boczny-dolny-ramienia`
    - gałęzie do tylnej grupy mięśni ramienia · s. 75 · p3 · 3D+S · ruchowe · bryła częściowa · `galezie-do-tylnej-grupy-miesni-ramienia`
      - gałąź poboczna łokciowa nerwu promieniowego – *ramus collateralis ulnaris nervi radialis* · s. 75 · p4 · 3D+S · ruchowe · bryły brak · `galaz-poboczna-lokciowa-nerwu-promieniowego`
    - nerw skórny tylny przedramienia – *nervus cutaneus antebrachii posterior* · s. 75 · p2 · 3D+S · czuciowe · bryła jest · `nerw-skorny-tylny-przedramienia`
    - gałęzie do bocznej grupy mięśni przedramienia · s. 78 · p3 · 3D+S · ruchowe · bryła jest · `galezie-do-bocznej-grupy-miesni-przedramienia`
    - gałęzie nerwu promieniowego do stawu łokciowego · s. 78 · p4 · S · czuciowe · `galezie-nerwu-promieniowego-do-stawu-lokciowego`
    - gałąź głęboka nerwu promieniowego – *ramus profundus nervi radialis* · s. 78 · p2 · 3D+S · ruchowe, czuciowe · bryła jest · `galaz-gleboka-nerwu-promieniowego`
      - gałęzie do powierzchownej warstwy tylnej grupy mięśni przedramienia · s. 78 · p3 · 3D+S · ruchowe · bryły brak · `galezie-do-powierzchownej-warstwy-tylnej-grupy-miesni-przedramienia`
      - nerw międzykostny tylny przedramienia – *nervus interosseus antebrachii posterior* · s. 79 · p2 · 3D+S · mieszane · bryła jest · `nerw-miedzykostny-tylny-przedramienia`
        - gałęzie do głębokiej warstwy tylnej grupy mięśni przedramienia · s. 79 · p3 · 3D+S · ruchowe · bryła częściowa · `galezie-do-glebokiej-warstwy-tylnej-grupy-miesni-przedramienia`
    - gałąź powierzchowna nerwu promieniowego – *ramus superficialis nervi radialis* · s. 79 · p2 · 3D+S · czuciowe · bryła jest · `galaz-powierzchowna-nerwu-promieniowego`
      - nerwy grzbietowe palców od nerwu promieniowego – *nervi digitales dorsales* · s. 79 · p3 · 3D+S · czuciowe · nazwa zbiorcza · `nerwy-grzbietowe-palcow-od-nerwu-promieniowego`
        - nerw grzbietowy boczny kciuka – *nervus dorsalis pollicis lateralis* · s. 80 · p4 · 3D+S · czuciowe · bryła jest · `nerw-grzbietowy-boczny-kciuka`
        - nerw grzbietowy przyśrodkowy kciuka – *nervus dorsalis pollicis medialis* · s. 80 · p4 · 3D+S · czuciowe · bryła jest · `nerw-grzbietowy-przysrodkowy-kciuka`
        - nerw grzbietowy boczny wskaziciela – *nervus dorsalis indicis lateralis* · s. 80 · p4 · 3D+S · czuciowe · bryła jest · `nerw-grzbietowy-boczny-wskaziciela`
        - nerw grzbietowy przyśrodkowy wskaziciela – *nervus dorsalis indicis medialis* · s. 80 · p4 · 3D+S · czuciowe · bryła jest · `nerw-grzbietowy-przysrodkowy-wskaziciela`
        - nerw grzbietowy boczny palca środkowego – *nervus dorsalis digiti medii lateralis* · s. 80 · p4 · 3D+S · czuciowe · bryła jest · `nerw-grzbietowy-boczny-palca-srodkowego`

## splot lędźwiowo-krzyżowy

- splot lędźwiowo-krzyżowy – *plexus lumbosacralis* · s. 95 · p1 · 3D+S · mieszane · L1–Co1 · nazwa zbiorcza · `splot-ledzwiowo-krzyzowy`

### splot lędźwiowy

- splot lędźwiowy – *plexus lumbalis* · s. 97 · p2 · 3D+S · mieszane · (Th12) L1–L4 · bryła jest · `splot-ledzwiowy`
  - pętle splotu lędźwiowego – *ansae plexus lumbalis* · s. 98 · p3 · 3D+S · mieszane · bryła częściowa · `petle-splotu-ledzwiowego`
  - gałęzie krótkie splotu lędźwiowego · s. 99 · p4 · S · ruchowe · `galezie-krotkie-splotu-ledzwiowego`
  - nerw biodrowo-podbrzuszny – *nervus iliohypogastricus* · s. 99 · p2 · 3D+S · mieszane · Th12, L1 · bryła jest · `nerw-biodrowo-podbrzuszny`
    - gałęzie mięśniowe nerwu biodrowo-podbrzusznego · s. 100 · p4 · S · ruchowe · `galezie-miesniowe-nerwu-biodrowo-podbrzusznego`
    - gałąź skórna boczna nerwu biodrowo-podbrzusznego – *ramus cutaneus lateralis nervi iliohypogastrici* · s. 100 · p3 · 3D+S · czuciowe · bryła jest · `galaz-skorna-boczna-nerwu-biodrowo-podbrzusznego`
    - gałąź skórna przednia nerwu biodrowo-podbrzusznego – *ramus cutaneus anterior nervi iliohypogastrici* · s. 100 · p3 · 3D+S · czuciowe · bryła jest · `galaz-skorna-przednia-nerwu-biodrowo-podbrzusznego`
  - nerw biodrowo-pachwinowy – *nervus ilioinguinalis* · s. 100 · p2 · 3D+S · mieszane · L1 · bryła jest · `nerw-biodrowo-pachwinowy`
    - gałęzie mięśniowe nerwu biodrowo-pachwinowego · s. 101 · p4 · S · ruchowe · `galezie-miesniowe-nerwu-biodrowo-pachwinowego`
    - gałęzie skórne nerwu biodrowo-pachwinowego do uda · s. 101 · p4 · 3D+S · czuciowe · bryła częściowa · `galezie-skorne-nerwu-biodrowo-pachwinowego-do-uda`
    - nerwy mosznowe przednie – *nervi scrotales anteriores* · s. 101 · p3 · 3D+S · czuciowe · tylko mężczyźni · bryły brak · `nerwy-mosznowe-przednie`
    - nerwy wargowe przednie – *nervi labiales anteriores* · s. 101 · p3 · 3D+S · czuciowe · tylko kobiety · bryły brak · `nerwy-wargowe-przednie`
    - kanał pachwinowy · s. 101 · p3 · 3D+S · miejsce · `kanal-pachwinowy`
  - nerw płciowo-udowy – *nervus genitofemoralis* · s. 101 · p2 · 3D+S · mieszane · L1, L2 · bryła jest · `nerw-plciowo-udowy`
    - gałąź płciowa nerwu płciowo-udowego – *ramus genitalis nervi genitofemoralis* · s. 102 · p3 · 3D+S · mieszane · L1 · bryła jest · `galaz-plciowa-nerwu-plciowo-udowego`
    - gałąź udowa nerwu płciowo-udowego – *ramus femoralis nervi genitofemoralis* · s. 102 · p3 · 3D+S · czuciowe · L1, L2 · bryła jest · `galaz-udowa-nerwu-plciowo-udowego`
      - rozstęp naczyń · s. 102 · p4 · 3D+S · miejsce · `rozstep-naczyn`
  - nerw skórny boczny uda – *nervus cutaneus femoris lateralis* · s. 103 · p2 · 3D+S · czuciowe · L2, L3 · bryła jest · `nerw-skorny-boczny-uda`
    - gałąź przednia nerwu skórnego bocznego uda · s. 103 · p4 · 3D+S · czuciowe · bryła częściowa · `galaz-przednia-nerwu-skornego-bocznego-uda`
    - gałąź tylna nerwu skórnego bocznego uda · s. 103 · p4 · 3D+S · czuciowe · bryły brak · `galaz-tylna-nerwu-skornego-bocznego-uda`
  - nerw udowy – *nervus femoralis* · s. 105 · p1 · 3D+S · mieszane · L2–L4 · bryła jest · `nerw-udowy`
    - rozstęp mięśni · s. 108 · p3 · 3D+S · miejsce · `rozstep-miesni`
    - gałęzie mięśniowe bliższe nerwu udowego – *rami musculares proximales nervi femoralis* · s. 108 · p3 · 3D+S · ruchowe · bryła częściowa · `galezie-miesniowe-blizsze-nerwu-udowego`
    - gałęzie stawowe nerwu udowego – *rami articulares nervi femoralis* · s. 109 · p4 · S · czuciowe · `galezie-stawowe-nerwu-udowego`
    - gałąź do mięśnia grzebieniowego – *ramus pectineus* · s. 109 · p3 · 3D+S · mieszane · bryła częściowa · `galaz-do-miesnia-grzebieniowego`
    - gałęzie naczyniowe nerwu udowego – *rami vasculares nervi femoralis* · s. 109 · p4 · S · współczulne · `galezie-naczyniowe-nerwu-udowego`
    - gałęzie skórne przednie nerwu udowego – *rami cutanei anteriores nervi femoralis* · s. 109 · p2 · 3D+S · czuciowe · bryła jest · `galezie-skorne-przednie-nerwu-udowego`
    - gałęzie do mięśnia krawieckiego – *rami sartorii* · s. 110 · p3 · 3D+S · ruchowe · bryła częściowa · `galezie-do-miesnia-krawieckiego`
    - gałęzie mięśniowe dalsze nerwu udowego – *rami musculares distales nervi femoralis* · s. 110 · p3 · 3D+S · ruchowe · bryła częściowa · `galezie-miesniowe-dalsze-nerwu-udowego`
    - nerw udowo-goleniowy – *nervus saphenus* · s. 110 · p1 · 3D+S · czuciowe · bryła jest · `nerw-udowo-goleniowy`
      - kanał przywodzicieli · s. 110 · p3 · 3D+S · miejsce · `kanal-przywodzicieli`
        - błona przywodzicielowo-obszerna – *membrana vastoadductoria* · s. 110 · p4 · 3D+S · bryły brak · `blona-przywodzicielowo-obszerna`
      - gałąź skórna uda nerwu udowo-goleniowego · s. 111 · p4 · S · czuciowe · `galaz-skorna-uda-nerwu-udowo-goleniowego`
      - gałąź stawowa nerwu udowo-goleniowego do stawu kolanowego · s. 111 · p4 · S · czuciowe · `galaz-stawowa-nerwu-udowo-goleniowego-do-stawu-kolanowego`
      - gałąź podrzepkowa – *ramus infrapatellaris* · s. 111 · p3 · 3D+S · czuciowe · bryła jest · `galaz-podrzepkowa`
      - gałęzie skórne przyśrodkowe goleni – *rami cutanei cruris mediales* · s. 111 · p3 · 3D+S · czuciowe · bryła jest · `galezie-skorne-przysrodkowe-goleni`
  - nerw zasłonowy – *nervus obturatorius* · s. 113 · p1 · 3D+S · mieszane · L2–L4 · bryła jest · `nerw-zaslonowy`
    - kanał zasłonowy · s. 113 · p3 · 3D+S · miejsce · `kanal-zaslonowy`
    - gałąź do mięśnia zasłaniacza zewnętrznego · s. 114 · p4 · 3D+S · ruchowe · bryły brak · `galaz-do-miesnia-zaslaniacza-zewnetrznego`
    - gałąź stawowa nerwu zasłonowego do stawu biodrowego · s. 114 · p4 · S · czuciowe · `galaz-stawowa-nerwu-zaslonowego-do-stawu-biodrowego`
    - gałąź przednia nerwu zasłonowego – *ramus anterior nervi obturatorii* · s. 114 · p2 · 3D+S · mieszane · bryła jest · `galaz-przednia-nerwu-zaslonowego`
      - gałęzie mięśniowe gałęzi przedniej nerwu zasłonowego · s. 114 · p3 · 3D+S · ruchowe · bryła częściowa · `galezie-miesniowe-galezi-przedniej-nerwu-zaslonowego`
      - gałąź skórna nerwu zasłonowego – *ramus cutaneus nervi obturatorii* · s. 114 · p3 · 3D+S · czuciowe · bryła jest · `galaz-skorna-nerwu-zaslonowego`
    - gałąź tylna nerwu zasłonowego – *ramus posterior nervi obturatorii* · s. 114 · p2 · 3D+S · mieszane · bryła jest · `galaz-tylna-nerwu-zaslonowego`
      - gałęzie mięśniowe gałęzi tylnej nerwu zasłonowego · s. 114 · p3 · 3D+S · ruchowe · bryła częściowa · `galezie-miesniowe-galezi-tylnej-nerwu-zaslonowego`
      - gałąź stawowa nerwu zasłonowego do stawu kolanowego · s. 115 · p4 · S · czuciowe · `galaz-stawowa-nerwu-zaslonowego-do-stawu-kolanowego`

- nerw widełkowy – *nervus furcalis* · s. 97 · p3 · 3D+S · mieszane · L4 · bryła częściowa · `nerw-widelkowy`

### splot krzyżowy

- splot krzyżowy – *plexus sacralis* · s. 97 · p2 · 3D+S · mieszane, przywspółczulne · L4–Co1 · bryła jest · `splot-krzyzowy`
  - pień lędźwiowo-krzyżowy – *truncus lumbosacralis* · s. 97 · p2 · 3D+S · mieszane · L4, L5 · bryła jest · `pien-ledzwiowo-krzyzowy`
  - splot kulszowy – *plexus ischiadicus* · s. 117 · p4 · S · mieszane · L4–S3 · nazwa zbiorcza · `splot-kulszowy`
  - splot sromowy – *plexus pudendus* · s. 117 · p4 · S · mieszane · S4, S5 · nazwa zbiorcza · `splot-sromowy`
  - splot guziczny – *plexus coccygeus* · s. 117 · p3 · 3D+S · mieszane · S4, S5, Co1 · bryła częściowa · `splot-guziczny`
    - nerwy odbytowo-guziczne – *nervi anococcygei* · s. 146 · p4 · 3D+S · czuciowe · bryły brak · `nerwy-odbytowo-guziczne`
    - gałęzie mięśniowe splotu guzicznego · s. 146 · p4 · S · ruchowe · `galezie-miesniowe-splotu-guzicznego`
  - gałęzie krótkie splotu krzyżowego · s. 117 · p4 · S · ruchowe · nazwa zbiorcza · `galezie-krotkie-splotu-krzyzowego`
    - gałąź do mięśnia gruszkowatego · s. 117 · p4 · 3D+S · ruchowe · S1, S2 · bryła jest · `galaz-do-miesnia-gruszkowatego`
    - gałąź do mięśnia zasłaniacza wewnętrznego i bliźniaczego górnego · s. 117 · p4 · 3D+S · ruchowe · L5, S1, S2 · bryła jest · `galaz-do-miesnia-zaslaniacza-wewnetrznego-i-blizniaczego-gornego`
    - gałąź do mięśnia czworobocznego uda i bliźniaczego dolnego · s. 117 · p4 · 3D+S · ruchowe · L4, L5, S1 · bryła jest · `galaz-do-miesnia-czworobocznego-uda-i-blizniaczego-dolnego`
  - gałęzie długie splotu krzyżowego · s. 117 · p4 · S · mieszane · nazwa zbiorcza · `galezie-dlugie-splotu-krzyzowego`
    - nerw pośladkowy górny – *nervus gluteus superior* · s. 118 · p2 · 3D+S · ruchowe · L4, L5, S1 · bryła jest · `nerw-posladkowy-gorny`
    - nerw pośladkowy dolny – *nervus gluteus inferior* · s. 118 · p2 · 3D+S · ruchowe · L5, S1, S2 · bryła jest · `nerw-posladkowy-dolny`
    - nerw skórny tylny uda – *nervus cutaneus femoris posterior* · s. 120 · p2 · 3D+S · czuciowe · S1–S3 · bryła jest · `nerw-skorny-tylny-uda`
      - nerwy skórne dolne pośladków – *nervi clunium inferiores* · s. 120 · p3 · 3D+S · czuciowe · bryła jest · `nerwy-skorne-dolne-posladkow`
      - gałęzie kroczowe – *rami perineales* · s. 120 · p3 · 3D+S · czuciowe · bryły brak · `galezie-kroczowe`
      - gałęzie skórne tylne uda – *rami cutanei femoris posteriores* · s. 120 · p3 · 3D+S · czuciowe · bryła częściowa · `galezie-skorne-tylne-uda`
    - nerw kulszowy – *nervus ischiadicus* · s. 121 · p1 · 3D+S · mieszane · L4–S3 · bryła jest · `nerw-kulszowy`
      - składnik piszczelowy nerwu kulszowego · s. 124 · p3 · 3D+S · mieszane · bryły brak · `skladnik-piszczelowy-nerwu-kulszowego`
        - gałęzie nerwu kulszowego do mięśni zginaczy uda · s. 124 · p3 · 3D+S · ruchowe · bryła częściowa · `galezie-nerwu-kulszowego-do-miesni-zginaczy-uda`
      - składnik strzałkowy nerwu kulszowego · s. 124 · p3 · 3D+S · mieszane · bryły brak · `skladnik-strzalkowy-nerwu-kulszowego`
        - gałąź do głowy krótkiej mięśnia dwugłowego uda · s. 124 · p3 · 3D+S · ruchowe · bryła częściowa · `galaz-do-glowy-krotkiej-miesnia-dwuglowego-uda`
      - gałęzie stawowe nerwu kulszowego · s. 124 · p4 · S · czuciowe · `galezie-stawowe-nerwu-kulszowego`
      - nerw piszczelowy – *nervus tibialis* · s. 126 · p1 · 3D+S · mieszane · L4–S3 · bryła jest · `nerw-piszczelowy`
        - nerw skórny przyśrodkowy łydki – *nervus cutaneus surae medialis* · s. 126 · p2 · 3D+S · czuciowe · bryła jest · `nerw-skorny-przysrodkowy-lydki`
          - nerw łydkowy – *nervus suralis* · s. 128 · p2 · 3D+S · czuciowe · bryła jest · `nerw-lydkowy`
            - gałęzie piętowe boczne – *rami calcanei laterales* · s. 128 · p3 · 3D+S · czuciowe · bryła jest · `galezie-pietowe-boczne`
            - nerw skórny grzbietowy boczny – *nervus cutaneus dorsalis lateralis* · s. 128 · p3 · 3D+S · czuciowe · bryła jest · `nerw-skorny-grzbietowy-boczny`
        - gałęzie mięśniowe bliższe nerwu piszczelowego – *rami musculares proximales nervi tibialis* · s. 128 · p3 · 3D+S · ruchowe · bryła częściowa · `galezie-miesniowe-blizsze-nerwu-piszczelowego`
        - gałąź podkolanowa – *ramus popliteus* · s. 128 · p4 · 3D+S · mieszane · bryły brak · `galaz-podkolanowa`
          - nerw międzykostny goleni – *nervus interosseus cruris* · s. 128 · p3 · 3D+S · czuciowe · bryły brak · `nerw-miedzykostny-goleni`
        - gałęzie stawowe bliższe nerwu piszczelowego – *rami articulares proximales nervi tibialis* · s. 128 · p4 · S · czuciowe · `galezie-stawowe-blizsze-nerwu-piszczelowego`
        - gałęzie mięśniowe dalsze nerwu piszczelowego – *rami musculares distales nervi tibialis* · s. 128 · p3 · 3D+S · ruchowe · bryła częściowa · `galezie-miesniowe-dalsze-nerwu-piszczelowego`
        - gałęzie stawowe dalsze nerwu piszczelowego – *rami articulares distales nervi tibialis* · s. 129 · p4 · S · czuciowe · `galezie-stawowe-dalsze-nerwu-piszczelowego`
        - gałęzie piętowe przyśrodkowe – *rami calcanei mediales* · s. 129 · p3 · 3D+S · czuciowe · bryła jest · `galezie-pietowe-przysrodkowe`
        - kanał kostki przyśrodkowej · s. 126 · p2 · 3D+S · miejsce · `kanal-kostki-przysrodkowej`
        - nerw podeszwowy przyśrodkowy – *nervus plantaris medialis* · s. 130 · p2 · 3D+S · mieszane · bryła jest · `nerw-podeszwowy-przysrodkowy`
          - gałąź skórna nerwu podeszwowego przyśrodkowego · s. 131 · p4 · 3D+S · czuciowe · bryły brak · `galaz-skorna-nerwu-podeszwowego-przysrodkowego`
          - gałęzie mięśniowe nerwu podeszwowego przyśrodkowego · s. 131 · p3 · 3D+S · ruchowe · bryła częściowa · `galezie-miesniowe-nerwu-podeszwowego-przysrodkowego`
          - nerw podeszwowy właściwy palca pierwszego – *nervus digitalis plantaris proprius I* · s. 131 · p4 · 3D+S · czuciowe · bryła jest · `nerw-podeszwowy-wlasciwy-palca-pierwszego`
          - nerwy podeszwowe wspólne palców – *nervi digitales plantares communes* · s. 131 · p3 · 3D+S · mieszane · ×3 · bryła jest · `nerwy-podeszwowe-wspolne-palcow`
            - nerwy podeszwowe właściwe palców – *nervi digitales plantares proprii* · s. 131 · p3 · 3D+S · czuciowe · ×6 · bryła jest · `nerwy-podeszwowe-wlasciwe-palcow`
        - nerw podeszwowy boczny – *nervus plantaris lateralis* · s. 131 · p2 · 3D+S · mieszane · bryła jest · `nerw-podeszwowy-boczny`
          - gałęzie mięśniowe nerwu podeszwowego bocznego · s. 131 · p3 · 3D+S · ruchowe · bryła częściowa · `galezie-miesniowe-nerwu-podeszwowego-bocznego`
          - gałąź powierzchowna nerwu podeszwowego bocznego – *ramus superficialis nervi plantaris lateralis* · s. 131 · p3 · 3D+S · mieszane · bryła jest · `galaz-powierzchowna-nerwu-podeszwowego-bocznego`
            - nerw podeszwowy wspólny palca czwartego – *nervus digitalis plantaris communis IV* · s. 131 · p4 · 3D+S · czuciowe · bryła jest · `nerw-podeszwowy-wspolny-palca-czwartego`
              - gałąź łącząca między nerwami podeszwowymi · s. 131 · p4 · 3D+S · czuciowe · bryły brak · `galaz-laczaca-miedzy-nerwami-podeszwowymi`
            - nerwy podeszwowe właściwe palców od nerwu podeszwowego bocznego · s. 131 · p4 · 3D+S · czuciowe · ×3 · bryła jest · `nerwy-podeszwowe-wlasciwe-palcow-od-nerwu-podeszwowego-bocznego`
          - gałąź głęboka nerwu podeszwowego bocznego – *ramus profundus nervi plantaris lateralis* · s. 131 · p3 · 3D+S · ruchowe · bryła jest · `galaz-gleboka-nerwu-podeszwowego-bocznego`
      - nerw strzałkowy wspólny – *nervus peroneus communis* · s. 134 · p1 · 3D+S · mieszane · L4–S2 · bryła jest · `nerw-strzalkowy-wspolny`
        - szyjka strzałki · s. 134 · p3 · 3D+S · miejsce · `szyjka-strzalki`
        - gałęzie stawowe nerwu strzałkowego wspólnego – *rami articulares nervi peronei communis* · s. 135 · p4 · S · czuciowe · `galezie-stawowe-nerwu-strzalkowego-wspolnego`
        - nerw skórny boczny łydki – *nervus cutaneus surae lateralis* · s. 135 · p2 · 3D+S · czuciowe · bryła jest · `nerw-skorny-boczny-lydki`
          - gałąź przednia nerwu skórnego bocznego łydki · s. 135 · p4 · 3D+S · czuciowe · bryła częściowa · `galaz-przednia-nerwu-skornego-bocznego-lydki`
          - gałąź łącząca strzałkowa – *ramus communicans peroneus* · s. 126 · p3 · 3D+S · czuciowe · bryła jest · `galaz-laczaca-strzalkowa`
        - nerw strzałkowy powierzchowny – *nervus peroneus superficialis* · s. 135 · p2 · 3D+S · mieszane · bryła jest · `nerw-strzalkowy-powierzchowny`
          - gałęzie mięśniowe nerwu strzałkowego powierzchownego – *rami musculares nervi peronei superficialis* · s. 135 · p3 · 3D+S · ruchowe · bryła częściowa · `galezie-miesniowe-nerwu-strzalkowego-powierzchownego`
          - nerw skórny grzbietowy przyśrodkowy – *nervus cutaneus dorsalis medialis* · s. 135 · p2 · 3D+S · czuciowe · bryła jest · `nerw-skorny-grzbietowy-przysrodkowy`
          - nerw skórny grzbietowy pośredni – *nervus cutaneus dorsalis intermedius* · s. 135 · p2 · 3D+S · czuciowe · bryła jest · `nerw-skorny-grzbietowy-posredni`
          - nerwy grzbietowe palców stopy – *nervi digitales dorsales pedis* · s. 135 · p3 · 3D+S · czuciowe · ×7 · bryła jest · `nerwy-grzbietowe-palcow-stopy`
        - nerw strzałkowy głęboki – *nervus peroneus profundus* · s. 137 · p2 · 3D+S · mieszane · bryła jest · `nerw-strzalkowy-gleboki`
          - gałęzie mięśniowe nerwu strzałkowego głębokiego na podudziu · s. 137 · p3 · 3D+S · ruchowe · bryła częściowa · `galezie-miesniowe-nerwu-strzalkowego-glebokiego-na-podudziu`
          - gałęzie stawowe nerwu strzałkowego głębokiego – *rami articulares nervi peronei profundi* · s. 137 · p4 · S · czuciowe · `galezie-stawowe-nerwu-strzalkowego-glebokiego`
          - gałęzie mięśniowe nerwu strzałkowego głębokiego na stopie · s. 137 · p3 · 3D+S · ruchowe · bryła jest · `galezie-miesniowe-nerwu-strzalkowego-glebokiego-na-stopie`
          - nerw grzbietowy boczny palucha – *nervus digitalis dorsalis hallucis lateralis* · s. 138 · p3 · 3D+S · czuciowe · bryła jest · `nerw-grzbietowy-boczny-palucha`
          - nerw grzbietowy przyśrodkowy palca drugiego – *nervus digitalis dorsalis digiti secundi medialis* · s. 138 · p3 · 3D+S · czuciowe · bryła jest · `nerw-grzbietowy-przysrodkowy-palca-drugiego`
    - nerw sromowy – *nervus pudendus* · s. 142 · p2 · 3D+S · mieszane, przywspółczulne · S2–S4 · bryła jest · `nerw-sromowy`
      - otwór kulszowy mniejszy · s. 142 · p3 · 3D+S · miejsce · `otwor-kulszowy-mniejszy`
      - kanał sromowy · s. 142 · p3 · 3D+S · miejsce · `kanal-sromowy`
      - gałęzie mięśniowe nerwu sromowego · s. 142 · p4 · 3D+S · ruchowe · bryła jest · `galezie-miesniowe-nerwu-sromowego`
      - nerw przeszywający więzadło krzyżowo-guzowe – *nervus perforans ligamentum sacrotuberosum* · s. 142 · p4 · S · czuciowe · `nerw-przeszywajacy-wiezadlo-krzyzowo-guzowe`
      - nerwy odbytnicze dolne – *nervi rectales inferiores* · s. 145 · p3 · 3D+S · mieszane · bryły brak · `nerwy-odbytnicze-dolne`
      - nerwy kroczowe – *nervi perineales* · s. 145 · p3 · 3D+S · mieszane · bryły brak · `nerwy-kroczowe`
        - nerwy mosznowe tylne – *nervi scrotales posteriores* · s. 145 · p3 · 3D+S · czuciowe · tylko mężczyźni · bryły brak · `nerwy-mosznowe-tylne`
        - nerwy wargowe tylne – *nervi labiales posteriores* · s. 145 · p3 · 3D+S · czuciowe · tylko kobiety · bryły brak · `nerwy-wargowe-tylne`
        - gałęzie mięśniowe nerwów kroczowych · s. 145 · p4 · 3D+S · ruchowe · bryły brak · `galezie-miesniowe-nerwow-kroczowych`
      - nerw grzbietowy prącia – *nervus dorsalis penis* · s. 145 · p3 · 3D+S · mieszane · tylko mężczyźni · bryła częściowa · `nerw-grzbietowy-pracia`
      - nerw grzbietowy łechtaczki – *nervus dorsalis clitoridis* · s. 145 · p3 · 3D+S · mieszane · tylko kobiety · bryły brak · `nerw-grzbietowy-lechtaczki`
  - otwór kulszowy większy · s. 118 · p3 · 3D+S · miejsce · `otwor-kulszowy-wiekszy`
    - otwór nadgruszkowy – *foramen suprapiriforme* · s. 118 · p2 · 3D+S · miejsce · `otwor-nadgruszkowy`
    - otwór podgruszkowy – *foramen infrapiriforme* · s. 118 · p2 · 3D+S · miejsce · `otwor-podgruszkowy`

## dermatomy

- dermatomy · s. 155 · p4 · S · czuciowe · ×29 · `dermatomy`
  - linia graniczna dermatomów · s. 155 · p4 · S · `linia-graniczna-dermatomow`
  - linia szczytowo-uszno-bródkowa · s. 158 · p4 · S · `linia-szczytowo-uszno-brodkowa`

## nerwy czaszkowe

- nerwy czaszkowe – *nervi craniales* · s. 161 · p1 · 3D+S · nazwa zbiorcza · `nerwy-czaszkowe`

- nerwy węchowe – *nervi olfactorii* · s. 161 · p2 · 3D+S · czuciowe · bryła jest · `nerwy-wechowe`
  - okolica węchowa błony śluzowej nosa · s. 166 · p3 · 3D+S · czuciowe · miejsce · `okolica-wechowa-blony-sluzowej-nosa`
  - blaszka sitowa – *lamina cribrosa* · s. 166 · p3 · 3D+S · miejsce · `blaszka-sitowa`
  - opuszka węchowa – *bulbus olfactorius* · s. 166 · p2 · 3D+S · czuciowe · bryła częściowa · `opuszka-wechowa`
    - pasmo węchowe – *tractus olfactorius* · s. 167 · p3 · 3D+S · czuciowe · bryła jest · `pasmo-wechowe`

- nerw wzrokowy – *nervus opticus* · s. 161 · p2 · 3D+S · czuciowe · bryła jest · `nerw-wzrokowy`
  - kanał wzrokowy · s. 168 · p3 · 3D+S · miejsce · `kanal-wzrokowy`
  - skrzyżowanie wzrokowe – *chiasma opticum* · s. 169 · p2 · 3D+S · czuciowe · bryła jest · `skrzyzowanie-wzrokowe`
    - pasmo wzrokowe – *tractus opticus* · s. 169 · p3 · 3D+S · czuciowe · bryła jest · `pasmo-wzrokowe`

- nerw końcowy – *nervus terminalis* · s. 161 · p4 · S · `nerw-koncowy`

### nerw przedsionkowo-ślimakowy

- nerw przedsionkowo-ślimakowy – *nervus vestibulocochlearis* · s. 161 · p2 · 3D+S · czuciowe · bryła jest · `nerw-przedsionkowo-slimakowy`
  - korzeń górny nerwu przedsionkowo-ślimakowego – *radix superior nervi vestibulocochlearis* · s. 172 · p4 · S · czuciowe · `korzen-gorny-nerwu-przedsionkowo-slimakowego`
  - korzeń dolny nerwu przedsionkowo-ślimakowego – *radix inferior nervi vestibulocochlearis* · s. 172 · p4 · S · czuciowe · `korzen-dolny-nerwu-przedsionkowo-slimakowego`
  - część przedsionkowa nerwu przedsionkowo-ślimakowego – *pars vestibularis nervi vestibulocochlearis* · s. 170 · p2 · 3D+S · czuciowe · bryła jest · `czesc-przedsionkowa-nerwu-przedsionkowo-slimakowego`
    - zwój przedsionkowy – *ganglion vestibulare* · s. 170 · p2 · 3D+S · czuciowe · bryły brak · `zwoj-przedsionkowy`
      - gałąź górna nerwu przedsionka – *ramus superior nervi vestibuli* · s. 171 · p3 · 3D+S · czuciowe · bryły brak · `galaz-gorna-nerwu-przedsionka`
        - nerw bańkowy przedni – *nervus ampullaris anterior* · s. 170 · p4 · 3D+S · czuciowe · bryły brak · `nerw-bankowy-przedni`
        - nerw bańkowy boczny – *nervus ampullaris lateralis* · s. 170 · p4 · 3D+S · czuciowe · bryły brak · `nerw-bankowy-boczny`
        - nerw łagiewkowy – *nervus utricularis* · s. 170 · p4 · 3D+S · czuciowe · bryły brak · `nerw-lagiewkowy`
      - gałąź dolna nerwu przedsionka – *ramus inferior nervi vestibuli* · s. 171 · p3 · 3D+S · czuciowe · bryły brak · `galaz-dolna-nerwu-przedsionka`
        - nerw woreczkowy – *nervus saccularis* · s. 170 · p4 · 3D+S · czuciowe · bryły brak · `nerw-woreczkowy`
        - nerw bańkowy tylny – *nervus ampullaris posterior* · s. 171 · p4 · 3D+S · czuciowe · bryły brak · `nerw-bankowy-tylny`
    - jądra przedsionkowe – *nuclei vestibulares* · s. 172 · p4 · S · czuciowe · `jadra-przedsionkowe`
  - część ślimakowa nerwu przedsionkowo-ślimakowego – *pars cochlearis nervi vestibulocochlearis* · s. 170 · p2 · 3D+S · czuciowe · bryła częściowa · `czesc-slimakowa-nerwu-przedsionkowo-slimakowego`
    - zwój spiralny – *ganglion spirale* · s. 170 · p2 · 3D+S · czuciowe · bryły brak · `zwoj-spiralny`
    - jądra ślimakowe – *nuclei cochleares* · s. 172 · p4 · S · czuciowe · `jadra-slimakowe`
  - przewód słuchowy wewnętrzny – *meatus acusticus internus* · s. 170 · p2 · 3D+S · miejsce · `przewod-sluchowy-wewnetrzny`
    - pole nerwu twarzowego – *area nervi facialis* · s. 215 · p4 · 3D+S · miejsce · `pole-nerwu-twarzowego`
  - kąt móżdżkowo-mostowy · s. 172 · p3 · 3D+S · miejsce · `kat-mozdzkowo-mostowy`

- nerw okoruchowy – *nervus oculomotorius* · s. 161 · p2 · 3D+S · ruchowe, czuciowe, przywspółczulne · bryła jest · `nerw-okoruchowy`
  - jądra nerwu okoruchowego – *nuclei nervi oculomotorii* · s. 174 · p4 · S · ruchowe, przywspółczulne · `jadra-nerwu-okoruchowego`
    - jądro dodatkowe nerwu okoruchowego – *nucleus accessorius nervi oculomotorii* · s. 174 · p4 · S · przywspółczulne · `jadro-dodatkowe-nerwu-okoruchowego`
  - dół międzykonarowy – *fossa interpeduncularis* · s. 175 · p3 · 3D+S · miejsce · `dol-miedzykonarowy`
  - gałąź górna nerwu okoruchowego – *ramus superior nervi oculomotorii* · s. 175 · p2 · 3D+S · ruchowe · bryła jest · `galaz-gorna-nerwu-okoruchowego`
  - gałąź dolna nerwu okoruchowego – *ramus inferior nervi oculomotorii* · s. 175 · p2 · 3D+S · ruchowe, przywspółczulne · bryła jest · `galaz-dolna-nerwu-okoruchowego`
    - korzeń okoruchowy zwoju rzęskowego – *radix oculomotoria ganglii ciliaris* · s. 176 · p3 · 3D+S · przywspółczulne · bryła jest · `korzen-okoruchowy-zwoju-rzeskowego`

- nerw bloczkowy – *nervus trochlearis* · s. 161 · p2 · 3D+S · ruchowe, czuciowe · bryła jest · `nerw-bloczkowy`
  - jądro nerwu bloczkowego – *nucleus nervi trochlearis* · s. 178 · p4 · S · ruchowe · `jadro-nerwu-bloczkowego`
  - skrzyżowanie nerwów bloczkowych – *decussatio nervorum trochlearium* · s. 178 · p4 · S · ruchowe · `skrzyzowanie-nerwow-bloczkowych`
  - otwór nerwu bloczkowego – *porus nervi trochlearis* · s. 178 · p4 · 3D+S · miejsce · `otwor-nerwu-bloczkowego`
  - wędzidełko zasłony rdzeniowej górnej – *frenulum veli medullaris superioris* · s. 178 · p4 · S · `wedzidelko-zaslony-rdzeniowej-gornej`

- nerw odwodzący – *nervus abducens* · s. 161 · p2 · 3D+S · ruchowe, czuciowe · bryła jest · `nerw-odwodzacy`
  - jądro nerwu odwodzącego – *nucleus nervi abducentis* · s. 179 · p4 · S · ruchowe · `jadro-nerwu-odwodzacego`
  - wzgórek nerwu twarzowego – *colliculus facialis* · s. 179 · p4 · S · `wzgorek-nerwu-twarzowego`

- zatoka jamista – *sinus cavernosus* · s. 175 · p2 · 3D+S · bryła jest · `zatoka-jamista`

- szczelina oczodołowa górna – *fissura orbitalis superior* · s. 175 · p2 · 3D+S · miejsce · `szczelina-oczodolowa-gorna`
  - pierścień ścięgnisty wspólny – *anulus tendineus communis* · s. 175 · p3 · 3D+S · miejsce · `pierscien-sciegnisty-wspolny`

### nerw trójdzielny

- nerw trójdzielny – *nervus trigeminus* · s. 161 · p1 · 3D+S · ruchowe, czuciowe · bryła jest · `nerw-trojdzielny`
  - nerw oczny – *nervus ophthalmicus* · s. 185 · p2 · 3D+S · czuciowe · bryła jest · `nerw-oczny`
    - gałąź namiotu – *ramus tentorii* · s. 186 · p3 · 3D+S · czuciowe · bryły brak · `galaz-namiotu`
    - nerw łzowy – *nervus lacrimalis* · s. 186 · p2 · 3D+S · czuciowe · bryła jest · `nerw-lzowy`
      - gałąź górna nerwu łzowego – *ramus superior nervi lacrimalis* · s. 186 · p3 · 3D+S · czuciowe · bryły brak · `galaz-gorna-nerwu-lzowego`
      - gałąź dolna nerwu łzowego – *ramus inferior nervi lacrimalis* · s. 186 · p3 · 3D+S · czuciowe, przywspółczulne · bryły brak · `galaz-dolna-nerwu-lzowego`
      - gałąź łącząca nerwu łzowego z nerwem jarzmowym – *ramus communicans cum nervo zygomatico* · s. 186 · p3 · 3D+S · przywspółczulne · bryły brak · `galaz-laczaca-nerwu-lzowego-z-nerwem-jarzmowym`
    - nerw czołowy – *nervus frontalis* · s. 187 · p2 · 3D+S · czuciowe · bryła jest · `nerw-czolowy`
      - nerw nadbloczkowy – *nervus supratrochlearis* · s. 187 · p2 · 3D+S · czuciowe · bryła jest · `nerw-nadbloczkowy`
        - gałąź górna nerwu nadbloczkowego – *ramus superior nervi supratrochlearis* · s. 187 · p4 · S · czuciowe · `galaz-gorna-nerwu-nadbloczkowego`
        - gałąź dolna nerwu nadbloczkowego – *ramus inferior nervi supratrochlearis* · s. 187 · p4 · S · czuciowe · `galaz-dolna-nerwu-nadbloczkowego`
      - nerw nadoczodołowy – *nervus supraorbitalis* · s. 187 · p2 · 3D+S · czuciowe · bryła jest · `nerw-nadoczodolowy`
        - gałąź przyśrodkowa nerwu nadoczodołowego – *ramus medialis nervi supraorbitalis* · s. 187 · p3 · 3D+S · czuciowe · bryły brak · `galaz-przysrodkowa-nerwu-nadoczodolowego`
        - gałąź boczna nerwu nadoczodołowego – *ramus lateralis nervi supraorbitalis* · s. 187 · p3 · 3D+S · czuciowe · bryły brak · `galaz-boczna-nerwu-nadoczodolowego`
        - wcięcie nadoczodołowe · s. 187 · p3 · 3D+S · miejsce · `wciecie-nadoczodolowe`
    - nerw nosowo-rzęskowy – *nervus nasociliaris* · s. 187 · p2 · 3D+S · czuciowe · bryła jest · `nerw-nosowo-rzeskowy`
      - część rzęskowa nerwu nosowo-rzęskowego – *pars ciliaris nervi nasociliaris* · s. 188 · p4 · S · czuciowe · `czesc-rzeskowa-nerwu-nosowo-rzeskowego`
        - korzeń czuciowy zwoju rzęskowego – *radix sensitiva ganglii ciliaris* · s. 189 · p3 · 3D+S · czuciowe · bryła jest · `korzen-czuciowy-zwoju-rzeskowego`
        - nerwy rzęskowe długie – *nervi ciliares longi* · s. 188 · p3 · 3D+S · czuciowe · bryła jest · `nerwy-rzeskowe-dlugie`
      - część nosowa nerwu nosowo-rzęskowego – *pars nasalis nervi nasociliaris* · s. 188 · p4 · S · czuciowe · `czesc-nosowa-nerwu-nosowo-rzeskowego`
        - nerw sitowy tylny – *nervus ethmoidalis posterior* · s. 188 · p3 · 3D+S · czuciowe · bryła jest · `nerw-sitowy-tylny`
        - nerw sitowy przedni – *nervus ethmoidalis anterior* · s. 188 · p2 · 3D+S · czuciowe · bryła jest · `nerw-sitowy-przedni`
          - gałęzie nosowe wewnętrzne nerwu sitowego przedniego – *rami nasales interni nervi ethmoidalis anterioris* · s. 188 · p3 · 3D+S · czuciowe · bryła jest · `galezie-nosowe-wewnetrzne-nerwu-sitowego-przedniego`
            - gałęzie nosowe przednie boczne – *rami nasales anteriores laterales* · s. 188 · p4 · 3D+S · czuciowe · bryła jest · `galezie-nosowe-przednie-boczne`
            - gałęzie nosowe przednie przyśrodkowe – *rami nasales anteriores mediales* · s. 188 · p4 · 3D+S · czuciowe · bryła jest · `galezie-nosowe-przednie-przysrodkowe`
          - gałąź nosowa zewnętrzna – *ramus nasalis externus* · s. 188 · p3 · 3D+S · czuciowe · bryła jest · `galaz-nosowa-zewnetrzna`
          - otwory sitowe · s. 188 · p4 · 3D+S · miejsce · `otwory-sitowe`
        - nerw podbloczkowy – *nervus infratrochlearis* · s. 188 · p3 · 3D+S · czuciowe · bryła jest · `nerw-podbloczkowy`
          - gałąź powiekowa górna – *ramus palpebralis superior* · s. 188 · p4 · 3D+S · czuciowe · bryła częściowa · `galaz-powiekowa-gorna`
          - gałąź powiekowa dolna – *ramus palpebralis inferior* · s. 189 · p4 · 3D+S · czuciowe · bryła częściowa · `galaz-powiekowa-dolna`
    - zwój rzęskowy – *ganglion ciliare* · s. 189 · p2 · 3D+S · przywspółczulne · bryła jest · `zwoj-rzeskowy`
      - korzeń współczulny zwoju rzęskowego – *radix sympathica ganglii ciliaris* · s. 189 · p3 · 3D+S · współczulne · bryły brak · `korzen-wspolczulny-zwoju-rzeskowego`
      - nerwy rzęskowe krótkie – *nervi ciliares breves* · s. 189 · p3 · 3D+S · czuciowe, przywspółczulne, współczulne · bryła jest · `nerwy-rzeskowe-krotkie`
    - pole skóry nerwu ocznego · s. 209 · p4 · S · czuciowe · `pole-skory-nerwu-ocznego`
  - część większa nerwu trójdzielnego – *portio major nervi trigemini* · s. 181 · p2 · 3D+S · czuciowe · bryła częściowa · `czesc-wieksza-nerwu-trojdzielnego`
    - jądro czuciowe główne nerwu trójdzielnego – *nucleus sensorius principalis nervi trigemini* · s. 182 · p4 · S · czuciowe · `jadro-czuciowe-glowne-nerwu-trojdzielnego`
    - jądro pasma rdzeniowego nerwu trójdzielnego – *nucleus tractus spinalis nervi trigemini* · s. 182 · p4 · S · czuciowe · `jadro-pasma-rdzeniowego-nerwu-trojdzielnego`
    - jądro pasma śródmózgowiowego nerwu trójdzielnego – *nucleus tractus mesencephalici nervi trigemini* · s. 182 · p4 · S · czuciowe · `jadro-pasma-srodmozgowiowego-nerwu-trojdzielnego`
  - część mniejsza nerwu trójdzielnego – *portio minor nervi trigemini* · s. 181 · p2 · 3D+S · ruchowe · bryła jest · `czesc-mniejsza-nerwu-trojdzielnego`
    - jądro ruchowe nerwu trójdzielnego – *nucleus motorius nervi trigemini* · s. 182 · p4 · S · ruchowe · `jadro-ruchowe-nerwu-trojdzielnego`
  - zwój troisty – *ganglion trigeminale* · s. 181 · p2 · 3D+S · czuciowe · bryły brak · `zwoj-troisty`
    - jama zwoju troistego – *cavum trigeminale* · s. 182 · p3 · 3D+S · miejsce · `jama-zwoju-troistego`
    - wycisk nerwu trójdzielnego · s. 181 · p4 · 3D+S · miejsce · `wycisk-nerwu-trojdzielnego`
  - nerw szczękowy – *nervus maxillaris* · s. 190 · p2 · 3D+S · czuciowe · bryła jest · `nerw-szczekowy`
    - otwór okrągły – *foramen rotundum* · s. 190 · p2 · 3D+S · miejsce · `otwor-okragly`
    - dół skrzydłowo-podniebienny · s. 190 · p2 · 3D+S · miejsce · `dol-skrzydlowo-podniebienny`
    - gałąź oponowa środkowa – *ramus meningeus medius* · s. 190 · p3 · 3D+S · czuciowe · bryła jest · `galaz-oponowa-srodkowa`
    - nerw jarzmowy – *nervus zygomaticus* · s. 190 · p2 · 3D+S · czuciowe, przywspółczulne · bryła jest · `nerw-jarzmowy`
      - gałąź jarzmowo-skroniowa – *ramus zygomaticotemporalis* · s. 191 · p3 · 3D+S · czuciowe · bryła częściowa · `galaz-jarzmowo-skroniowa`
      - gałąź jarzmowo-twarzowa – *ramus zygomaticofacialis* · s. 191 · p3 · 3D+S · czuciowe · bryła częściowa · `galaz-jarzmowo-twarzowa`
    - szczelina oczodołowa dolna – *fissura orbitalis inferior* · s. 190 · p3 · 3D+S · miejsce · `szczelina-oczodolowa-dolna`
    - nerw podoczodołowy – *nervus infraorbitalis* · s. 191 · p2 · 3D+S · czuciowe · bryła częściowa · `nerw-podoczodolowy`
      - kanał podoczodołowy · s. 191 · p3 · 3D+S · miejsce · `kanal-podoczodolowy`
      - otwór podoczodołowy – *foramen infraorbitale* · s. 191 · p3 · 3D+S · miejsce · `otwor-podoczodolowy`
      - nerwy zębodołowe górne – *nervi alveolares superiores* · s. 192 · p2 · 3D+S · czuciowe · bryła jest · `nerwy-zebodolowe-gorne`
        - gałęzie zębodołowe górne tylne – *rami alveolares superiores posteriores* · s. 192 · p3 · 3D+S · czuciowe · bryła jest · `galezie-zebodolowe-gorne-tylne`
        - gałąź zębodołowa górna środkowa – *ramus alveolaris superior medius* · s. 192 · p3 · 3D+S · czuciowe · bryła jest · `galaz-zebodolowa-gorna-srodkowa`
        - gałęzie zębodołowe górne przednie – *rami alveolares superiores anteriores* · s. 193 · p3 · 3D+S · czuciowe · bryła jest · `galezie-zebodolowe-gorne-przednie`
        - splot zębowy górny – *plexus dentalis superior* · s. 192 · p3 · 3D+S · czuciowe · bryły brak · `splot-zebowy-gorny`
          - gałęzie zębowe górne – *rami dentales superiores* · s. 193 · p4 · 3D+S · czuciowe · bryły brak · `galezie-zebowe-gorne`
          - gałęzie dziąsłowe górne – *rami gingivales superiores* · s. 193 · p4 · 3D+S · czuciowe · bryły brak · `galezie-dziaslowe-gorne`
      - gęsia stopka mniejsza – *pes anserinus minor* · s. 193 · p4 · S · czuciowe · nazwa zbiorcza · `gesia-stopka-mniejsza`
      - gałęzie powiekowe dolne – *rami palpebrales inferiores* · s. 193 · p3 · 3D+S · czuciowe · bryła jest · `galezie-powiekowe-dolne`
      - gałęzie nosowe zewnętrzne nerwu podoczodołowego – *rami nasales externi nervi infraorbitalis* · s. 193 · p3 · 3D+S · czuciowe · bryła jest · `galezie-nosowe-zewnetrzne-nerwu-podoczodolowego`
      - gałęzie nosowe wewnętrzne nerwu podoczodołowego – *rami nasales interni nervi infraorbitalis* · s. 193 · p4 · 3D+S · czuciowe · bryła jest · `galezie-nosowe-wewnetrzne-nerwu-podoczodolowego`
      - gałęzie wargowe górne – *rami labiales superiores* · s. 193 · p3 · 3D+S · czuciowe · bryła jest · `galezie-wargowe-gorne`
    - nerwy skrzydłowo-podniebienne – *nervi pterygopalatini* · s. 193 · p3 · 3D+S · czuciowe, przywspółczulne · bryła jest · `nerwy-skrzydlowo-podniebienne`
    - zwój skrzydłowo-podniebienny – *ganglion pterygopalatinum* · s. 193 · p2 · 3D+S · przywspółczulne · bryły brak · `zwoj-skrzydlowo-podniebienny`
      - korzeń czuciowy zwoju skrzydłowo-podniebiennego – *radix sensitiva ganglii pterygopalatini* · s. 195 · p4 · S · czuciowe · `korzen-czuciowy-zwoju-skrzydlowo-podniebiennego`
      - korzeń przywspółczulny zwoju skrzydłowo-podniebiennego – *radix parasympathica ganglii pterygopalatini* · s. 195 · p4 · S · przywspółczulne · `korzen-przywspolczulny-zwoju-skrzydlowo-podniebiennego`
      - korzeń współczulny zwoju skrzydłowo-podniebiennego – *radix sympathica ganglii pterygopalatini* · s. 195 · p4 · S · współczulne · `korzen-wspolczulny-zwoju-skrzydlowo-podniebiennego`
      - nerw kanału skrzydłowego – *nervus canalis pterygoidei* · s. 195 · p3 · 3D+S · przywspółczulne, współczulne · bryły brak · `nerw-kanalu-skrzydlowego`
        - kanał skrzydłowy · s. 195 · p3 · 3D+S · miejsce · `kanal-skrzydlowy`
      - gałęzie nosowe tylne – *rami nasales posteriores* · s. 195 · p3 · 3D+S · czuciowe, przywspółczulne, współczulne · nazwa zbiorcza · `galezie-nosowe-tylne`
        - otwór klinowo-podniebienny · s. 195 · p4 · 3D+S · miejsce · `otwor-klinowo-podniebienny`
        - gałęzie nosowe tylne górne boczne – *rami nasales posteriores superiores laterales* · s. 195 · p4 · 3D+S · czuciowe, przywspółczulne, współczulne · bryła jest · `galezie-nosowe-tylne-gorne-boczne`
        - gałęzie nosowe tylne górne przyśrodkowe – *rami nasales posteriores superiores mediales* · s. 196 · p4 · 3D+S · czuciowe, przywspółczulne, współczulne · bryła jest · `galezie-nosowe-tylne-gorne-przysrodkowe`
          - nerw nosowo-podniebienny – *nervus nasopalatinus* · s. 196 · p3 · 3D+S · czuciowe, przywspółczulne, współczulne · bryła jest · `nerw-nosowo-podniebienny`
            - nerw przysieczny – *nervus incisivus* · s. 196 · p4 · 3D+S · czuciowe · bryła częściowa · `nerw-przysieczny`
            - kanał przysieczny · s. 196 · p4 · 3D+S · miejsce · `kanal-przysieczny`
        - gałęzie nosowe tylne dolne boczne – *rami nasales posteriores inferiores laterales* · s. 196 · p4 · 3D+S · czuciowe, przywspółczulne, współczulne · bryła jest · `galezie-nosowe-tylne-dolne-boczne`
      - nerwy podniebienne – *nervi palatini* · s. 196 · p3 · 3D+S · czuciowe, przywspółczulne, współczulne · nazwa zbiorcza · `nerwy-podniebienne`
        - nerw podniebienny większy – *nervus palatinus major* · s. 196 · p3 · 3D+S · czuciowe, przywspółczulne, współczulne · bryła jest · `nerw-podniebienny-wiekszy`
          - otwór podniebienny większy · s. 196 · p4 · 3D+S · miejsce · `otwor-podniebienny-wiekszy`
        - nerwy podniebienne mniejsze – *nervi palatini minores* · s. 196 · p3 · 3D+S · czuciowe, przywspółczulne, współczulne · bryły brak · `nerwy-podniebienne-mniejsze`
      - gałęzie oczodołowe zwoju skrzydłowo-podniebiennego – *rami orbitales ganglii pterygopalatini* · s. 196 · p4 · 3D+S · czuciowe, przywspółczulne, współczulne · bryła jest · `galezie-oczodolowe-zwoju-skrzydlowo-podniebiennego`
      - gałąź gardłowa zwoju skrzydłowo-podniebiennego – *ramus pharyngeus ganglii pterygopalatini* · s. 196 · p4 · 3D+S · czuciowe, przywspółczulne, współczulne · bryła jest · `galaz-gardlowa-zwoju-skrzydlowo-podniebiennego`
    - pole skóry nerwu szczękowego · s. 209 · p4 · S · czuciowe · `pole-skory-nerwu-szczekowego`
  - nerw żuchwowy – *nervus mandibularis* · s. 198 · p2 · 3D+S · ruchowe, czuciowe · bryła jest · `nerw-zuchwowy`
    - otwór owalny – *foramen ovale* · s. 198 · p2 · 3D+S · miejsce · `otwor-owalny`
    - dół podskroniowy · s. 198 · p2 · 3D+S · miejsce · `dol-podskroniowy`
    - gałąź oponowa nerwu żuchwowego – *ramus meningeus nervi mandibularis* · s. 198 · p3 · 3D+S · czuciowe · bryła jest · `galaz-oponowa-nerwu-zuchwowego`
      - otwór kolcowy · s. 198 · p4 · 3D+S · miejsce · `otwor-kolcowy`
    - wspólny pień dla mięśni żwaczowych – *nervus masticatorius* · s. 198 · p4 · S · ruchowe · `wspolny-pien-dla-miesni-zwaczowych`
    - nerw żwaczowy – *nervus massetericus* · s. 199 · p3 · 3D+S · ruchowe · bryła jest · `nerw-zwaczowy`
    - nerwy skroniowe głębokie – *nervi temporales profundi* · s. 199 · p3 · 3D+S · ruchowe · bryły brak · `nerwy-skroniowe-glebokie`
    - nerw skrzydłowy boczny – *nervus pterygoideus lateralis* · s. 199 · p3 · 3D+S · ruchowe · bryła jest · `nerw-skrzydlowy-boczny`
    - nerw skrzydłowy przyśrodkowy – *nervus pterygoideus medialis* · s. 199 · p3 · 3D+S · ruchowe · bryła jest · `nerw-skrzydlowy-przysrodkowy`
      - nerw mięśnia napinacza podniebienia miękkiego – *nervus musculi tensoris veli palatini* · s. 199 · p4 · 3D+S · ruchowe · bryła jest · `nerw-miesnia-napinacza-podniebienia-miekkiego`
      - nerw mięśnia napinacza błony bębenkowej – *nervus musculi tensoris tympani* · s. 199 · p4 · 3D+S · ruchowe · bryła jest · `nerw-miesnia-napinacza-blony-bebenkowej`
    - nerw policzkowy – *nervus buccalis* · s. 199 · p2 · 3D+S · czuciowe · bryła jest · `nerw-policzkowy`
    - nerw językowy – *nervus lingualis* · s. 200 · p2 · 3D+S · czuciowe, smakowe, przywspółczulne · bryła jest · `nerw-jezykowy`
      - gałęzie cieśni gardzieli – *rami isthmi faucium* · s. 202 · p4 · 3D+S · czuciowe · bryły brak · `galezie-ciesni-gardzieli`
      - gałąź podjęzykowa – *nervus sublingualis* · s. 202 · p3 · 3D+S · czuciowe, przywspółczulne · bryły brak · `galaz-podjezykowa`
        - zwój podjęzykowy – *ganglion sublinguale* · s. 202 · p4 · S · przywspółczulne · `zwoj-podjezykowy`
      - gałęzie językowe nerwu językowego – *rami linguales nervi lingualis* · s. 202 · p3 · 3D+S · czuciowe, smakowe · bryły brak · `galezie-jezykowe-nerwu-jezykowego`
      - zwój podżuchwowy – *ganglion submandibulare* · s. 202 · p2 · 3D+S · przywspółczulne · bryły brak · `zwoj-podzuchwowy`
        - gałęzie łączące zwoju podżuchwowego z nerwem językowym – *rami communicantes cum nervo linguali* · s. 202 · p4 · 3D+S · czuciowe, przywspółczulne · bryły brak · `galezie-laczace-zwoju-podzuchwowego-z-nerwem-jezykowym`
        - korzeń czuciowy zwoju podżuchwowego – *radix sensitiva ganglii submandibularis* · s. 202 · p4 · S · czuciowe · `korzen-czuciowy-zwoju-podzuchwowego`
        - korzeń przywspółczulny zwoju podżuchwowego – *radix parasympathica ganglii submandibularis* · s. 202 · p4 · S · przywspółczulne · `korzen-przywspolczulny-zwoju-podzuchwowego`
        - korzeń współczulny zwoju podżuchwowego – *radix sympathica ganglii submandibularis* · s. 202 · p3 · 3D+S · współczulne · bryły brak · `korzen-wspolczulny-zwoju-podzuchwowego`
        - gałęzie gruczołowe – *rami glandulares* · s. 203 · p3 · 3D+S · przywspółczulne, współczulne · bryły brak · `galezie-gruczolowe`
    - nerw zębodołowy dolny – *nervus alveolaris inferior* · s. 203 · p2 · 3D+S · czuciowe, ruchowe · bryła jest · `nerw-zebodolowy-dolny`
      - kanał żuchwy · s. 203 · p3 · 3D+S · miejsce · `kanal-zuchwy`
      - nerw żuchwowo-gnykowy – *nervus mylohyoideus* · s. 204 · p3 · 3D+S · ruchowe, czuciowe · bryła jest · `nerw-zuchwowo-gnykowy`
      - splot zębowy dolny – *plexus dentalis inferior* · s. 204 · p3 · 3D+S · czuciowe · bryły brak · `splot-zebowy-dolny`
        - gałęzie zębowe dolne – *rami dentales inferiores* · s. 204 · p4 · 3D+S · czuciowe · bryła częściowa · `galezie-zebowe-dolne`
        - gałęzie dziąsłowe dolne – *rami gingivales inferiores* · s. 204 · p4 · 3D+S · czuciowe · bryły brak · `galezie-dziaslowe-dolne`
      - nerw bródkowy – *nervus mentalis* · s. 204 · p2 · 3D+S · czuciowe · bryła jest · `nerw-brodkowy`
        - otwór bródkowy · s. 204 · p3 · 3D+S · miejsce · `otwor-brodkowy`
        - gałęzie bródkowe – *rami mentales* · s. 204 · p4 · 3D+S · czuciowe · bryły brak · `galezie-brodkowe`
        - gałęzie wargowe dolne – *rami labiales inferiores* · s. 204 · p4 · 3D+S · czuciowe · bryły brak · `galezie-wargowe-dolne`
    - nerw uszno-skroniowy – *nervus auriculotemporalis* · s. 204 · p2 · 3D+S · czuciowe, przywspółczulne · bryła jest · `nerw-uszno-skroniowy`
      - gałęzie łączące nerwu uszno-skroniowego ze zwojem usznym – *rami communicantes cum ganglio otico* · s. 204 · p3 · 3D+S · przywspółczulne · bryły brak · `galezie-laczace-nerwu-uszno-skroniowego-ze-zwojem-usznym`
      - gałęzie łączące nerwu uszno-skroniowego z nerwem twarzowym – *rami communicantes cum nervo faciali* · s. 204 · p4 · 3D+S · czuciowe · bryły brak · `galezie-laczace-nerwu-uszno-skroniowego-z-nerwem-twarzowym`
      - gałęzie stawowe nerwu uszno-skroniowego – *rami articulares nervi auriculotemporalis* · s. 205 · p4 · S · czuciowe · `galezie-stawowe-nerwu-uszno-skroniowego`
      - nerw przewodu słuchowego zewnętrznego – *nervus meatus acustici externi* · s. 205 · p4 · 3D+S · czuciowe · bryły brak · `nerw-przewodu-sluchowego-zewnetrznego`
        - gałąź błony bębenkowej – *ramus membranae tympani* · s. 205 · p4 · 3D+S · czuciowe · bryły brak · `galaz-blony-bebenkowej`
      - nerwy uszne przednie – *nervi auriculares anteriores* · s. 205 · p3 · 3D+S · czuciowe · bryły brak · `nerwy-uszne-przednie`
      - gałęzie przyusznicze – *rami parotidei* · s. 205 · p3 · 3D+S · przywspółczulne · bryły brak · `galezie-przyusznicze`
      - gałęzie skroniowe powierzchowne – *rami temporales superficiales* · s. 205 · p3 · 3D+S · czuciowe · bryła częściowa · `galezie-skroniowe-powierzchowne`
    - zwój uszny – *ganglion oticum* · s. 205 · p2 · 3D+S · przywspółczulne · bryły brak · `zwoj-uszny`
      - korzeń czuciowy zwoju usznego – *radix sensitiva ganglii otici* · s. 205 · p4 · S · czuciowe · `korzen-czuciowy-zwoju-usznego`
      - korzeń przywspółczulny zwoju usznego – *radix parasympathica ganglii otici* · s. 205 · p4 · S · przywspółczulne · `korzen-przywspolczulny-zwoju-usznego`
      - korzeń współczulny zwoju usznego – *radix sympathica ganglii otici* · s. 205 · p3 · 3D+S · współczulne · bryły brak · `korzen-wspolczulny-zwoju-usznego`
      - gałąź łącząca zwoju usznego z nerwem uszno-skroniowym – *ramus communicans cum nervo auriculotemporali* · s. 206 · p4 · S · przywspółczulne · `galaz-laczaca-zwoju-usznego-z-nerwem-uszno-skroniowym`
      - gałęzie ruchowe zwoju usznego · s. 207 · p4 · S · ruchowe · `galezie-ruchowe-zwoju-usznego`
      - gałąź łącząca zwoju usznego z nerwem policzkowym – *ramus communicans cum nervo buccali* · s. 207 · p4 · S · przywspółczulne · `galaz-laczaca-zwoju-usznego-z-nerwem-policzkowym`
    - pole skóry nerwu żuchwowego · s. 209 · p4 · S · czuciowe · `pole-skory-nerwu-zuchwowego`

### nerw twarzowy

- nerw twarzowy – *nervus facialis* · s. 161 · p1 · 3D+S · ruchowe, smakowe, czuciowe, przywspółczulne · bryła jest · `nerw-twarzowy`
  - nerw pośredni – *nervus intermedius* · s. 213 · p2 · 3D+S · smakowe, czuciowe, przywspółczulne · bryły brak · `nerw-posredni`
    - jądro ślinowe górne – *nucleus salivatorius superior* · s. 213 · p4 · S · przywspółczulne · `jadro-slinowe-gorne`
    - zwój kolanka – *ganglion geniculi* · s. 212 · p2 · 3D+S · smakowe, czuciowe · bryły brak · `zwoj-kolanka`
      - gałąź łącząca nerwu twarzowego ze splotem bębenkowym – *ramus communicans cum plexu tympanico* · s. 217 · p4 · S · przywspółczulne · `galaz-laczaca-nerwu-twarzowego-ze-splotem-bebenkowym`
  - jądro nerwu twarzowego – *nucleus nervi facialis* · s. 213 · p4 · S · ruchowe · `jadro-nerwu-twarzowego`
  - kolano nerwu twarzowego – *genu nervi facialis* · s. 213 · p4 · S · ruchowe · `kolano-nerwu-twarzowego`
  - kanał nerwu twarzowego · s. 215 · p2 · 3D+S · miejsce · `kanal-nerwu-twarzowego`
  - kolanko nerwu twarzowego – *geniculum nervi facialis* · s. 215 · p2 · 3D+S · bryła częściowa · `kolanko-nerwu-twarzowego`
    - nerw skalisty większy – *nervus petrosus major* · s. 215 · p2 · 3D+S · przywspółczulne, czuciowe · bryły brak · `nerw-skalisty-wiekszy`
      - rozwór kanału nerwu skalistego większego – *hiatus canalis nervi petrosi majoris* · s. 215 · p4 · 3D+S · miejsce · `rozwor-kanalu-nerwu-skalistego-wiekszego`
      - bruzda nerwu skalistego większego – *sulcus nervi petrosi majoris* · s. 215 · p4 · 3D+S · miejsce · `bruzda-nerwu-skalistego-wiekszego`
      - otwór poszarpany · s. 215 · p4 · 3D+S · miejsce · `otwor-poszarpany`
  - nerw strzemiączkowy – *nervus stapedius* · s. 216 · p3 · 3D+S · ruchowe · bryły brak · `nerw-strzemiaczkowy`
  - struna bębenkowa – *chorda tympani* · s. 216 · p2 · 3D+S · smakowe, przywspółczulne · bryła jest · `struna-bebenkowa`
    - szczelina skalisto-bębenkowa – *fissura petrotympanica* · s. 217 · p4 · 3D+S · miejsce · `szczelina-skalisto-bebenkowa`
  - otwór rylcowo-sutkowy – *foramen stylomastoideum* · s. 215 · p2 · 3D+S · miejsce · `otwor-rylcowo-sutkowy`
  - nerw uszny tylny – *nervus auricularis posterior* · s. 217 · p2 · 3D+S · ruchowe · bryła jest · `nerw-uszny-tylny`
    - gałąź uszna nerwu usznego tylnego – *ramus auricularis nervi auricularis posterioris* · s. 218 · p4 · 3D+S · ruchowe · bryły brak · `galaz-uszna-nerwu-usznego-tylnego`
    - gałąź potyliczna nerwu usznego tylnego – *ramus occipitalis nervi auricularis posterioris* · s. 218 · p4 · 3D+S · ruchowe · bryła jest · `galaz-potyliczna-nerwu-usznego-tylnego`
  - gałąź dwubrzuścowa – *ramus digastricus* · s. 218 · p3 · 3D+S · ruchowe · bryły brak · `galaz-dwubrzuscowa`
    - gałąź rylcowo-gnykowa – *ramus stylohyoideus* · s. 218 · p3 · 3D+S · ruchowe · bryły brak · `galaz-rylcowo-gnykowa`
  - splot przyuszniczy – *plexus parotideus* · s. 218 · p2 · 3D+S · ruchowe · bryła częściowa · `splot-przyuszniczy`
    - gałąź górna splotu przyuszniczego – *ramus superior plexus parotidei* · s. 218 · p3 · 3D+S · ruchowe · bryła częściowa · `galaz-gorna-splotu-przyuszniczego`
      - gałęzie skroniowe nerwu twarzowego – *rami temporales nervi facialis* · s. 218 · p2 · 3D+S · ruchowe · bryła jest · `galezie-skroniowe-nerwu-twarzowego`
      - gałęzie jarzmowe nerwu twarzowego – *rami zygomatici nervi facialis* · s. 218 · p2 · 3D+S · ruchowe · bryła jest · `galezie-jarzmowe-nerwu-twarzowego`
      - gałęzie policzkowe nerwu twarzowego – *rami buccales nervi facialis* · s. 218 · p2 · 3D+S · ruchowe · bryła jest · `galezie-policzkowe-nerwu-twarzowego`
    - gałąź dolna splotu przyuszniczego – *ramus inferior plexus parotidei* · s. 218 · p3 · 3D+S · ruchowe · bryła częściowa · `galaz-dolna-splotu-przyuszniczego`
      - gałąź brzeżna żuchwy – *ramus marginalis mandibulae* · s. 219 · p2 · 3D+S · ruchowe · bryła jest · `galaz-brzezna-zuchwy`
      - gałąź szyi – *ramus colli* · s. 219 · p2 · 3D+S · ruchowe · bryła jest · `galaz-szyi`
  - droga korowo-jądrowa – *tractus corticonuclearis* · t. IV, s. 413 · p4 · S · ruchowe · `droga-korowo-jadrowa`

### nerw językowo-gardłowy

- nerw językowo-gardłowy – *nervus glossopharyngeus* · s. 161 · p2 · 3D+S · ruchowe, czuciowe, smakowe, przywspółczulne · bryła jest · `nerw-jezykowo-gardlowy`
  - jądro dwuznaczne – *nucleus ambiguus* · s. 222 · p4 · S · ruchowe · `jadro-dwuznaczne`
  - jądro ślinowe dolne – *nucleus salivatorius inferior* · s. 222 · p4 · S · przywspółczulne · `jadro-slinowe-dolne`
  - jądro pasma samotnego – *nucleus tractus solitarii* · s. 222 · p4 · S · czuciowe, smakowe · `jadro-pasma-samotnego`
  - zwój górny nerwu językowo-gardłowego – *ganglion superius nervi glossopharyngei* · s. 221 · p3 · 3D+S · czuciowe · bryły brak · `zwoj-gorny-nerwu-jezykowo-gardlowego`
  - zwój dolny nerwu językowo-gardłowego – *ganglion inferius nervi glossopharyngei* · s. 221 · p3 · 3D+S · czuciowe, przywspółczulne · bryły brak · `zwoj-dolny-nerwu-jezykowo-gardlowego`
    - nerw bębenkowy – *nervus tympanicus* · s. 222 · p2 · 3D+S · przywspółczulne, czuciowe · bryły brak · `nerw-bebenkowy`
      - kanalik bębenkowy – *canaliculus tympanicus* · s. 222 · p4 · 3D+S · miejsce · `kanalik-bebenkowy`
      - splot bębenkowy – *plexus tympanicus* · s. 223 · p2 · 3D+S · przywspółczulne, czuciowe, współczulne · bryły brak · `splot-bebenkowy`
        - nerw skalisty mniejszy – *nervus petrosus minor* · s. 205 · p2 · 3D+S · przywspółczulne · bryły brak · `nerw-skalisty-mniejszy`
          - szczelina klinowo-skalista · s. 224 · p4 · 3D+S · miejsce · `szczelina-klinowo-skalista`
          - rozwór kanału nerwu skalistego mniejszego · s. 224 · p4 · 3D+S · miejsce · `rozwor-kanalu-nerwu-skalistego-mniejszego`
          - bruzda nerwu skalistego mniejszego · s. 224 · p4 · 3D+S · miejsce · `bruzda-nerwu-skalistego-mniejszego`
        - nerwy szyjno-bębenkowe – *nervi caroticotympanici* · s. 223 · p4 · 3D+S · współczulne · bryły brak · `nerwy-szyjno-bebenkowe`
        - gałęzie bębenkowe – *rami tympanici* · s. 223 · p4 · 3D+S · czuciowe · bryły brak · `galezie-bebenkowe`
        - gałąź trąbkowa – *ramus tubarius* · s. 224 · p4 · 3D+S · czuciowe · bryły brak · `galaz-trabkowa`
  - gałąź zatoki tętnicy szyjnej – *ramus sinus carotici* · s. 224 · p3 · 3D+S · czuciowe · bryła częściowa · `galaz-zatoki-tetnicy-szyjnej`
  - gałęzie gardłowe nerwu językowo-gardłowego – *rami pharyngei nervi glossopharyngei* · s. 224 · p3 · 3D+S · ruchowe, czuciowe · bryły brak · `galezie-gardlowe-nerwu-jezykowo-gardlowego`
  - gałąź mięśnia rylcowo-gardłowego – *ramus musculi stylopharyngei* · s. 225 · p3 · 3D+S · ruchowe · bryły brak · `galaz-miesnia-rylcowo-gardlowego`
  - gałęzie migdałkowe – *rami tonsillares* · s. 225 · p3 · 3D+S · czuciowe · bryły brak · `galezie-migdalkowe`
    - splot migdałkowy – *plexus tonsillaris* · s. 225 · p4 · S · czuciowe · `splot-migdalkowy`
  - gałęzie językowe nerwu językowo-gardłowego – *rami linguales nervi glossopharyngei* · s. 225 · p3 · 3D+S · czuciowe, smakowe, przywspółczulne · bryła częściowa · `galezie-jezykowe-nerwu-jezykowo-gardlowego`
  - bruzda boczna tylna – *sulcus lateralis posterior* · s. 222 · p3 · 3D+S · miejsce · `bruzda-boczna-tylna`

- otwór szyjny · s. 222 · p2 · 3D+S · miejsce · `otwor-szyjny`
  - część przyśrodkowa otworu szyjnego · s. 222 · p4 · 3D+S · miejsce · `czesc-przysrodkowa-otworu-szyjnego`
  - część boczna otworu szyjnego · s. 222 · p4 · 3D+S · miejsce · `czesc-boczna-otworu-szyjnego`

- nerw dodatkowy – *nervus accessorius* · s. 161 · p1 · 3D+S · ruchowe, czuciowe · bryła jest · `nerw-dodatkowy`
  - korzenie czaszkowe nerwu dodatkowego – *radices craniales nervi accessorii* · s. 238 · p3 · 3D+S · ruchowe · bryła częściowa · `korzenie-czaszkowe-nerwu-dodatkowego`
  - korzenie rdzeniowe nerwu dodatkowego – *radices spinales nervi accessorii* · s. 238 · p3 · 3D+S · ruchowe · bryła częściowa · `korzenie-rdzeniowe-nerwu-dodatkowego`
  - część rdzeniowa nerwu dodatkowego – *nervus accessorius spinalis* · s. 238 · p3 · 3D+S · ruchowe · bryła częściowa · `czesc-rdzeniowa-nerwu-dodatkowego`
    - otwór wielki · s. 238 · p3 · 3D+S · miejsce · `otwor-wielki`
  - gałąź wewnętrzna nerwu dodatkowego – *ramus internus nervi accessorii* · s. 238 · p2 · 3D+S · ruchowe · bryły brak · `galaz-wewnetrzna-nerwu-dodatkowego`
  - gałąź zewnętrzna nerwu dodatkowego – *ramus externus nervi accessorii* · s. 238 · p2 · 3D+S · ruchowe · bryła częściowa · `galaz-zewnetrzna-nerwu-dodatkowego`

### nerw podjęzykowy

- nerw podjęzykowy – *nervus hypoglossus* · s. 161 · p2 · 3D+S · ruchowe, czuciowe · bryła jest · `nerw-podjezykowy`
  - gałąź do mięśnia tarczowo-gnykowego i bródkowo-gnykowego · s. 31 · p3 · 3D+S · ruchowe · C1, C2 · bryły brak · `galaz-do-miesnia-tarczowo-gnykowego-i-brodkowo-gnykowego`
  - jądro nerwu podjęzykowego – *nucleus nervi hypoglossi* · s. 240 · p4 · S · ruchowe · `jadro-nerwu-podjezykowego`
  - kanał nerwu podjęzykowego · s. 240 · p3 · 3D+S · miejsce · `kanal-nerwu-podjezykowego`
  - gałąź oponowa nerwu podjęzykowego – *ramus meningeus nervi hypoglossi* · s. 240 · p4 · 3D+S · czuciowe · bryły brak · `galaz-oponowa-nerwu-podjezykowego`
  - łuk nerwu podjęzykowego – *arcus nervi hypoglossi* · s. 240 · p2 · 3D+S · bryła częściowa · `luk-nerwu-podjezykowego`
  - gałęzie językowe nerwu podjęzykowego – *rami linguales nervi hypoglossi* · s. 241 · p3 · 3D+S · ruchowe · bryła częściowa · `galezie-jezykowe-nerwu-podjezykowego`
  - gałęzie łączące nerwu podjęzykowego ze zwojem szyjnym górnym – *rami communicantes cum ganglio cervicali superiore* · s. 241 · p4 · S · współczulne · `galezie-laczace-nerwu-podjezykowego-ze-zwojem-szyjnym-gornym`
  - gałąź łącząca nerwu podjęzykowego z nerwem językowym – *ramus communicans nervi hypoglossi cum nervo linguali* · s. 241 · p4 · 3D+S · czuciowe · bryły brak · `galaz-laczaca-nerwu-podjezykowego-z-nerwem-jezykowym`
  - gałąź łącząca nerwu podjęzykowego ze splotem szyjnym – *ramus communicans cum plexu cervicali* · s. 241 · p3 · 3D+S · ruchowe · C1, C2 · bryły brak · `galaz-laczaca-nerwu-podjezykowego-ze-splotem-szyjnym`
  - bruzda boczna przednia – *sulcus lateralis anterior* · s. 240 · p3 · 3D+S · miejsce · `bruzda-boczna-przednia`
  - trójkąt nerwu podjęzykowego – *trigonum nervi hypoglossi* · s. 240 · p4 · S · `trojkat-nerwu-podjezykowego`

### nerw błędny

- nerw błędny – *nervus vagus* · s. 161 · p1 · 3D+S · ruchowe, czuciowe, przywspółczulne · bryła jest · `nerw-bledny`
  - jądro grzbietowe nerwu błędnego – *nucleus dorsalis nervi vagi* · s. 228 · p4 · S · przywspółczulne · `jadro-grzbietowe-nerwu-blednego`
  - zwój górny nerwu błędnego – *ganglion superius nervi vagi* · s. 227 · p3 · 3D+S · czuciowe · bryły brak · `zwoj-gorny-nerwu-blednego`
  - zwój dolny nerwu błędnego – *ganglion inferius nervi vagi* · s. 227 · p2 · 3D+S · czuciowe, przywspółczulne · bryły brak · `zwoj-dolny-nerwu-blednego`
  - gałąź oponowa nerwu błędnego – *ramus meningeus nervi vagi* · s. 229 · p4 · 3D+S · czuciowe · bryły brak · `galaz-oponowa-nerwu-blednego`
  - gałąź uszna nerwu błędnego – *ramus auricularis nervi vagi* · s. 229 · p3 · 3D+S · czuciowe · bryły brak · `galaz-uszna-nerwu-blednego`
  - gałęzie gardłowe nerwu błędnego – *rami pharyngei nervi vagi* · s. 230 · p3 · 3D+S · ruchowe, czuciowe, przywspółczulne · bryły brak · `galezie-gardlowe-nerwu-blednego`
  - nerw krtaniowy górny – *nervus laryngeus superior* · s. 230 · p2 · 3D+S · ruchowe, czuciowe, smakowe, przywspółczulne · bryły brak · `nerw-krtaniowy-gorny`
    - gałąź zewnętrzna nerwu krtaniowego górnego – *ramus externus nervi laryngei superioris* · s. 232 · p3 · 3D+S · ruchowe, czuciowe · bryły brak · `galaz-zewnetrzna-nerwu-krtaniowego-gornego`
    - gałąź sercowa nerwu krtaniowego górnego – *ramus cardiacus nervi laryngei superioris* · s. 233 · p4 · S · `galaz-sercowa-nerwu-krtaniowego-gornego`
    - gałąź wewnętrzna nerwu krtaniowego górnego – *ramus internus nervi laryngei superioris* · s. 233 · p3 · 3D+S · czuciowe · bryły brak · `galaz-wewnetrzna-nerwu-krtaniowego-gornego`
      - fałd nerwu krtaniowego – *plica nervi laryngei* · s. 233 · p4 · S · `fald-nerwu-krtaniowego`
      - gałęzie nagłośniowe – *rami epiglottici* · s. 233 · p4 · S · czuciowe · `galezie-naglosniowe`
      - gałęzie gardłowe nerwu krtaniowego górnego – *rami pharyngei nervi laryngei superioris* · s. 233 · p4 · S · czuciowe · `galezie-gardlowe-nerwu-krtaniowego-gornego`
      - gałęzie krtaniowe – *rami laryngei* · s. 233 · p4 · S · czuciowe · `galezie-krtaniowe`
      - gałąź łącząca nerwu krtaniowego górnego z nerwem krtaniowym dolnym – *ramus communicans cum nervo laryngeo inferiore* · s. 233 · p4 · 3D+S · czuciowe · bryły brak · `galaz-laczaca-nerwu-krtaniowego-gornego-z-nerwem-krtaniowym-dolnym`
  - gałęzie sercowe szyjne górne – *rami cardiaci cervicales superiores* · s. 233 · p3 · 3D+S · przywspółczulne · bryły brak · `galezie-sercowe-szyjne-gorne`
  - nerw krtaniowy wsteczny – *nervus laryngeus recurrens* · s. 234 · p2 · 3D+S · ruchowe, czuciowe · bryła jest · `nerw-krtaniowy-wsteczny`
    - gałęzie sercowe szyjne dolne – *rami cardiaci cervicales inferiores* · s. 234 · p3 · 3D+S · przywspółczulne · bryły brak · `galezie-sercowe-szyjne-dolne`
    - gałęzie tchawicze górne – *rami tracheales superiores* · s. 234 · p4 · 3D+S · czuciowe, przywspółczulne · bryły brak · `galezie-tchawicze-gorne`
    - gałęzie przełykowe nerwu krtaniowego wstecznego – *rami esophageales* · s. 234 · p4 · 3D+S · bryły brak · `galezie-przelykowe-nerwu-krtaniowego-wstecznego`
    - gałęzie gardłowe nerwu krtaniowego wstecznego – *rami pharyngei nervi laryngei recurrentis* · s. 234 · p4 · 3D+S · ruchowe · bryły brak · `galezie-gardlowe-nerwu-krtaniowego-wstecznego`
    - nerw krtaniowy dolny – *nervus laryngeus inferior* · s. 234 · p2 · 3D+S · ruchowe, czuciowe · bryła częściowa · `nerw-krtaniowy-dolny`
      - gałąź przednia nerwu krtaniowego dolnego – *ramus anterior nervi laryngei inferioris* · s. 234 · p3 · 3D+S · ruchowe · bryły brak · `galaz-przednia-nerwu-krtaniowego-dolnego`
      - gałąź tylna nerwu krtaniowego dolnego – *ramus posterior nervi laryngei inferioris* · s. 234 · p3 · 3D+S · ruchowe · bryły brak · `galaz-tylna-nerwu-krtaniowego-dolnego`
  - gałęzie sercowe piersiowe – *rami cardiaci thoracici* · s. 235 · p3 · 3D+S · przywspółczulne · bryły brak · `galezie-sercowe-piersiowe`
  - gałęzie tchawicze dolne – *rami tracheales inferiores* · s. 235 · p4 · 3D+S · czuciowe, przywspółczulne · bryły brak · `galezie-tchawicze-dolne`
  - gałęzie oskrzelowe – *rami bronchiales* · s. 235 · p3 · 3D+S · przywspółczulne, czuciowe · ×2 · bryły brak · `galezie-oskrzelowe`
  - splot przełykowy – *plexus esophageus* · s. 229 · p2 · 3D+S · przywspółczulne · bryły brak · `splot-przelykowy`
    - gałęzie przełykowe nerwu błędnego – *rami esophageales nervi vagi* · s. 235 · p4 · 3D+S · przywspółczulne, czuciowe · bryły brak · `galezie-przelykowe-nerwu-blednego`
    - pień błędny przedni – *truncus vagalis anterior* · s. 236 · p2 · 3D+S · przywspółczulne · bryła częściowa · `pien-bledny-przedni`
      - splot żołądkowy przedni – *plexus gastricus anterior* · s. 236 · p3 · 3D+S · przywspółczulne · bryły brak · `splot-zoladkowy-przedni`
      - gałęzie żołądkowe przednie – *rami gastrici anteriores* · s. 236 · p3 · 3D+S · przywspółczulne · bryła częściowa · `galezie-zoladkowe-przednie`
      - gałęzie wątrobowe – *rami hepatici* · s. 236 · p3 · 3D+S · przywspółczulne · bryły brak · `galezie-watrobowe`
    - pień błędny tylny – *truncus vagalis posterior* · s. 236 · p2 · 3D+S · przywspółczulne · bryła częściowa · `pien-bledny-tylny`
      - splot żołądkowy tylny – *plexus gastricus posterior* · s. 236 · p3 · 3D+S · przywspółczulne · bryły brak · `splot-zoladkowy-tylny`
      - gałęzie trzewne nerwu błędnego – *rami celiaci nervi vagi* · s. 236 · p3 · 3D+S · przywspółczulne · bryły brak · `galezie-trzewne-nerwu-blednego`
      - gałęzie żołądkowe tylne – *rami gastrici posteriores* · s. 236 · p3 · 3D+S · przywspółczulne · bryła częściowa · `galezie-zoladkowe-tylne`
    - rozwór przełykowy przepony · s. 229 · p3 · 3D+S · miejsce · `rozwor-przelykowy-przepony`
  - gałęzie śródpiersiowe – *rami mediastinales* · s. 235 · p4 · S · czuciowe · `galezie-srodpiersiowe`
  - gałęzie osierdziowe nerwu błędnego – *rami pericardiaci nervi vagi* · s. 235 · p4 · S · czuciowe · `galezie-osierdziowe-nerwu-blednego`
  - granica unerwienia na okrężnicy poprzecznej · s. 236 · p4 · S · `granica-unerwienia-na-okreznicy-poprzecznej`

## splot gardłowy

- splot gardłowy – *plexus pharyngeus* · s. 227 · p2 · 3D+S · ruchowe, czuciowe, przywspółczulne, współczulne · bryły brak · `splot-gardlowy`

## układ nerwowy autonomiczny

- układ nerwowy autonomiczny – *systema nervosum autonomicum* · s. 248 · p1 · 3D+S · współczulne, przywspółczulne · nazwa zbiorcza · `uklad-nerwowy-autonomiczny`

### część współczulna

- część współczulna – *pars sympathica* · s. 250 · p1 · 3D+S · współczulne · nazwa zbiorcza · `czesc-wspolczulna`
  - zwoje przedkręgowe – *ganglia prevertebralia* · s. 251 · p4 · S · współczulne · nazwa zbiorcza · `zwoje-przedkregowe`
  - zwoje pośrednie – *ganglia intermedia* · s. 251 · p4 · S · współczulne · nazwa zbiorcza · `zwoje-posrednie`
  - jądro pośrednio-boczne – *nucleus intermediolateralis* · s. 254 · p4 · S · współczulne · C8–L2 (L3) · `jadro-posrednio-boczne`
    - ośrodek współczulny pęcherza moczowego · s. 296 · p4 · S · współczulne · Th11–L3 · `osrodek-wspolczulny-pecherza-moczowego`
    - ośrodek rzęskowo-rdzeniowy – *centrum ciliospinale* · s. 273 · p4 · S · współczulne · Th1, Th2 (C8) · `osrodek-rzeskowo-rdzeniowy`
  - pień współczulny – *truncus sympathicus* · s. 256 · p1 · 3D+S · współczulne · bryła jest · `pien-wspolczulny`
    - zwoje pnia współczulnego – *ganglia trunci sympathici* · s. 250 · p2 · 3D+S · współczulne · nazwa zbiorcza · `zwoje-pnia-wspolczulnego`
    - gałęzie łączące białe – *rami communicantes albi* · s. 256 · p3 · 3D+S · współczulne · C8–L2 (L3) · bryła częściowa · `galezie-laczace-biale`
    - gałęzie łączące szare – *rami communicantes grisei* · s. 259 · p3 · 3D+S · współczulne · bryła częściowa · `galezie-laczace-szare`
    - gałęzie międzyzwojowe – *rami interganglionares* · s. 257 · p3 · 3D+S · współczulne · bryła częściowa · `galezie-miedzyzwojowe`
    - gałęzie poprzeczne – *rami transversi* · s. 257 · p4 · 3D+S · współczulne · bryły brak · `galezie-poprzeczne`
    - część szyjna pnia współczulnego – *pars cervicalis trunci sympathici* · s. 258 · p2 · 3D+S · współczulne · bryła jest · `czesc-szyjna-pnia-wspolczulnego`
      - zwój szyjny górny – *ganglion cervicale superius* · s. 258 · p2 · 3D+S · współczulne · bryły brak · `zwoj-szyjny-gorny`
        - nerw szyjno-żylny – *nervus jugularis* · s. 270 · p4 · 3D+S · współczulne · bryły brak · `nerw-szyjno-zylny`
        - nerw szyjno-tętniczy wewnętrzny – *nervus caroticus internus* · s. 270 · p2 · 3D+S · współczulne · bryły brak · `nerw-szyjno-tetniczy-wewnetrzny`
          - splot szyjno-tętniczy wewnętrzny – *plexus caroticus internus* · s. 270 · p2 · 3D+S · współczulne · bryły brak · `splot-szyjno-tetniczy-wewnetrzny`
            - nerw skalisty głęboki – *nervus petrosus profundus* · s. 195 · p3 · 3D+S · współczulne · bryły brak · `nerw-skalisty-gleboki`
            - splot jamisty – *plexus cavernosus* · s. 271 · p3 · 3D+S · współczulne · bryły brak · `splot-jamisty`
              - gałęzie przysadkowe splotu jamistego – *rami hypophysei* · s. 271 · p4 · S · współczulne · `galezie-przysadkowe-splotu-jamistego`
              - gałęzie oczodołowe splotu jamistego – *rami orbitales plexus cavernosi* · s. 271 · p3 · 3D+S · współczulne · bryły brak · `galezie-oczodolowe-splotu-jamistego`
            - splot oczny – *plexus ophthalmicus* · s. 271 · p4 · 3D+S · współczulne · bryły brak · `splot-oczny`
        - nerwy szyjno-tętnicze zewnętrzne – *nervi carotici externi* · s. 271 · p3 · 3D+S · współczulne · bryły brak · `nerwy-szyjno-tetnicze-zewnetrzne`
          - splot szyjno-tętniczy zewnętrzny – *plexus caroticus externus* · s. 271 · p3 · 3D+S · współczulne · bryły brak · `splot-szyjno-tetniczy-zewnetrzny`
            - splot szyjno-tętniczy wspólny – *plexus caroticus communis* · s. 271 · p3 · 3D+S · współczulne · bryły brak · `splot-szyjno-tetniczy-wspolny`
            - splot tętnicy twarzowej – *plexus facialis* · s. 271 · p3 · 3D+S · współczulne · bryły brak · `splot-tetnicy-twarzowej`
            - splot tętnicy usznej tylnej – *plexus auricularis posterior* · s. 271 · p4 · S · współczulne · `splot-tetnicy-usznej-tylnej`
            - splot tętnicy skroniowej powierzchownej – *plexus temporalis superficialis* · s. 271 · p4 · S · współczulne · `splot-tetnicy-skroniowej-powierzchownej`
            - splot tętnicy oponowej środkowej – *plexus meningeus medius* · s. 271 · p3 · 3D+S · współczulne · bryły brak · `splot-tetnicy-oponowej-srodkowej`
        - gałęzie krtaniowo-gardłowe – *rami laryngopharyngei* · s. 272 · p3 · 3D+S · współczulne · bryły brak · `galezie-krtaniowo-gardlowe`
      - zwój szyjny środkowy – *ganglion cervicale medium* · s. 258 · p2 · 3D+S · współczulne · bryły brak · `zwoj-szyjny-srodkowy`
        - nerwy szyjno-tętnicze wspólne – *nervi carotici communes* · s. 271 · p4 · S · współczulne · `nerwy-szyjno-tetnicze-wspolne`
        - gałęzie tarczowe – *rami thyroidei* · s. 272 · p4 · S · współczulne · `galezie-tarczowe`
        - gałęzie przytarczowe – *rami parathyroidei* · s. 272 · p4 · S · współczulne · `galezie-przytarczowe`
      - zwój kręgowy – *ganglion vertebrale* · s. 258 · p3 · 3D+S · współczulne · bryły brak · `zwoj-kregowy`
      - zwój szyjny dolny – *ganglion cervicale inferius* · s. 258 · p4 · S · współczulne · `zwoj-szyjny-dolny`
      - zwój szyjno-piersiowy – *ganglion cervicothoracicum* · s. 258 · p2 · 3D+S · współczulne · bryły brak · `zwoj-szyjno-piersiowy`
        - nerwy kręgowe – *nervi vertebrales* · s. 271 · p3 · 3D+S · współczulne · bryły brak · `nerwy-kregowe`
          - splot kręgowy – *plexus vertebralis* · s. 272 · p3 · 3D+S · współczulne · bryły brak · `splot-kregowy`
        - splot podobojczykowy – *plexus subclavius* · s. 272 · p3 · 3D+S · współczulne · bryły brak · `splot-podobojczykowy`
          - splot tarczowy dolny – *plexus thyroideus inferior* · s. 272 · p4 · S · współczulne · `splot-tarczowy-dolny`
          - splot tętnicy piersiowej wewnętrznej – *plexus thoracicus internus* · s. 272 · p4 · S · współczulne · `splot-tetnicy-piersiowej-wewnetrznej`
        - gałęzie przełykowe pnia współczulnego – *rami esophagei trunci sympathici* · s. 272 · p4 · S · współczulne · `galezie-przelykowe-pnia-wspolczulnego`
        - gałęzie tchawicze pnia współczulnego – *rami tracheales trunci sympathici* · s. 272 · p4 · S · współczulne · `galezie-tchawicze-pnia-wspolczulnego`
      - pętla podobojczykowa – *ansa subclavia* · s. 267 · p3 · 3D+S · współczulne · bryły brak · `petla-podobojczykowa`
      - nerwy sercowe szyjne – *nervi cardiaci cervicales* · s. 272 · p2 · 3D+S · współczulne · nazwa zbiorcza · `nerwy-sercowe-szyjne`
        - nerw sercowy szyjny górny – *nervus cardiacus cervicalis superior* · s. 272 · p3 · 3D+S · współczulne · bryły brak · `nerw-sercowy-szyjny-gorny`
        - nerw sercowy szyjny środkowy – *nervus cardiacus cervicalis medius* · s. 273 · p3 · 3D+S · współczulne · bryły brak · `nerw-sercowy-szyjny-srodkowy`
        - nerw sercowy szyjny dolny – *nervus cardiacus cervicalis inferior* · s. 273 · p3 · 3D+S · współczulne · bryły brak · `nerw-sercowy-szyjny-dolny`
    - część piersiowa pnia współczulnego – *pars thoracica trunci sympathici* · s. 258 · p2 · 3D+S · współczulne · bryła jest · `czesc-piersiowa-pnia-wspolczulnego`
      - zwoje piersiowe – *ganglia thoracica* · s. 258 · p2 · 3D+S · współczulne · ×12 · bryła częściowa · `zwoje-piersiowe`
      - nerwy sercowe piersiowe – *nervi cardiaci thoracici* · s. 278 · p3 · 3D+S · współczulne · bryły brak · `nerwy-sercowe-piersiowe`
      - gałęzie do splotu aortowego piersiowego · s. 280 · p4 · S · współczulne · `galezie-do-splotu-aortowego-piersiowego`
      - gałęzie do splotu płucnego · s. 280 · p4 · 3D+S · współczulne · bryły brak · `galezie-do-splotu-plucnego`
      - nerw trzewny większy – *nervus splanchnicus major* · s. 280 · p2 · 3D+S · współczulne · bryły brak · `nerw-trzewny-wiekszy`
        - zwój nerwu trzewnego – *ganglion splanchnicum* · s. 251 · p4 · 3D+S · współczulne · bryły brak · `zwoj-nerwu-trzewnego`
      - nerw trzewny mniejszy – *nervus splanchnicus minor* · s. 280 · p2 · 3D+S · współczulne · bryły brak · `nerw-trzewny-mniejszy`
        - gałąź nerkowa nerwu trzewnego mniejszego – *ramus renalis nervi splanchnici minoris* · s. 280 · p4 · 3D+S · współczulne · bryły brak · `galaz-nerkowa-nerwu-trzewnego-mniejszego`
      - nerw trzewny najniższy – *nervus splanchnicus imus* · s. 280 · p3 · 3D+S · współczulne · bryły brak · `nerw-trzewny-najnizszy`
    - część lędźwiowa pnia współczulnego – *pars lumbalis trunci sympathici* · s. 258 · p2 · 3D+S · współczulne · bryła jest · `czesc-ledzwiowa-pnia-wspolczulnego`
      - zwoje lędźwiowe – *ganglia lumbalia* · s. 258 · p2 · 3D+S · współczulne · ×4 · bryły brak · `zwoje-ledzwiowe`
      - nerwy trzewne lędźwiowe – *nervi splanchnici lumbales* · s. 286 · p2 · 3D+S · współczulne · ×4 · bryły brak · `nerwy-trzewne-ledzwiowe`
    - część miedniczna pnia współczulnego – *pars pelvina trunci sympathici* · s. 258 · p2 · 3D+S · współczulne · bryła jest · `czesc-miedniczna-pnia-wspolczulnego`
      - zwoje krzyżowe – *ganglia sacralia* · s. 258 · p2 · 3D+S · współczulne · ×4 · bryły brak · `zwoje-krzyzowe`
      - zwój nieparzysty – *ganglion impar* · s. 256 · p2 · 3D+S · współczulne · bryły brak · `zwoj-nieparzysty`
      - nerwy trzewne krzyżowe – *nervi splanchnici sacrales* · s. 290 · p2 · 3D+S · współczulne · bryły brak · `nerwy-trzewne-krzyzowe`

- część przywspółczulna – *pars parasympathica* · s. 250 · p1 · 3D+S · przywspółczulne · nazwa zbiorcza · `czesc-przywspolczulna`
  - zwoje przywspółczulne nerwów czaszkowych – *ganglia autonomica nervorum cranialium* · s. 251 · p2 · 3D+S · przywspółczulne · nazwa zbiorcza · `zwoje-przywspolczulne-nerwow-czaszkowych`
  - jądro krzyżowe przywspółczulne – *nucleus sacralis parasympathicus* · s. 254 · p4 · S · przywspółczulne · S2–S4 · `jadro-krzyzowe-przywspolczulne`
    - ośrodek przywspółczulny pęcherza moczowego · s. 295 · p4 · S · przywspółczulne · S2–S5 · `osrodek-przywspolczulny-pecherza-moczowego`
  - część głowowa układu przywspółczulnego · s. 263 · p4 · S · przywspółczulne · nazwa zbiorcza · `czesc-glowowa-ukladu-przywspolczulnego`
  - część krzyżowa układu przywspółczulnego · s. 263 · p4 · S · przywspółczulne · nazwa zbiorcza · `czesc-krzyzowa-ukladu-przywspolczulnego`
    - nerwy trzewne miedniczne – *nervi splanchnici pelvini* · s. 292 · p2 · 3D+S · przywspółczulne · S2–S4 · bryły brak · `nerwy-trzewne-miedniczne`

- część śródścienna – *pars intramuralis* · s. 255 · p4 · S · współczulne, przywspółczulne · nazwa zbiorcza · `czesc-srodscienna`
  - zwoje śródścienne – *ganglia intramuralia* · s. 251 · p4 · S · przywspółczulne · `zwoje-srodscienne`
  - sploty śródścienne – *plexus intramurales* · s. 261 · p4 · S · współczulne, przywspółczulne · nazwa zbiorcza · `sploty-srodscienne`
    - splot błony mięśniowej – *plexus myentericus* · s. 265 · p4 · S · współczulne, przywspółczulne · `splot-blony-miesniowej`
    - splot podśluzowy – *plexus submucosus* · s. 266 · p4 · S · współczulne, przywspółczulne · `splot-podsluzowy`
    - splot podsurowiczy – *plexus subserosus* · s. 266 · p4 · S · współczulne, przywspółczulne · `splot-podsurowiczy`

- włókna przedzwojowe – *fibrae preganglionares* · s. 251 · p4 · S · współczulne, przywspółczulne · `wlokna-przedzwojowe`

- włókna zazwojowe – *fibrae postganglionares* · s. 252 · p4 · S · współczulne, przywspółczulne · `wlokna-zazwojowe`

- włókna dośrodkowe trzewne · s. 252 · p4 · S · czuciowe · `wlokna-dosrodkowe-trzewne`

### sploty układu autonomicznego

- sploty układu autonomicznego – *plexus autonomici* · s. 260 · p1 · 3D+S · współczulne, przywspółczulne · nazwa zbiorcza · `sploty-ukladu-autonomicznego`
  - sploty okołotętnicze – *plexus periarteriales* · s. 261 · p4 · S · współczulne · nazwa zbiorcza · `sploty-okolotetnicze`
  - splot sercowy – *plexus cardiacus* · s. 281 · p2 · 3D+S · współczulne, przywspółczulne · bryły brak · `splot-sercowy`
    - część powierzchowna splotu sercowego · s. 281 · p2 · 3D+S · współczulne, przywspółczulne · bryły brak · `czesc-powierzchowna-splotu-sercowego`
      - zwoje sercowe – *ganglia cardiaca* · s. 281 · p3 · 3D+S · współczulne, przywspółczulne · bryły brak · `zwoje-sercowe`
    - część głęboka splotu sercowego · s. 281 · p2 · 3D+S · współczulne, przywspółczulne · bryły brak · `czesc-gleboka-splotu-sercowego`
    - splot wieńcowy serca · s. 281 · p3 · 3D+S · współczulne, przywspółczulne · bryły brak · `splot-wiencowy-serca`
  - splot aortowy piersiowy – *plexus aorticus thoracicus* · s. 283 · p2 · 3D+S · współczulne, przywspółczulne · bryły brak · `splot-aortowy-piersiowy`
  - splot płucny – *plexus pulmonalis* · s. 283 · p2 · 3D+S · współczulne, przywspółczulne · bryły brak · `splot-plucny`
  - splot trzewny – *plexus celiacus* · s. 286 · p1 · 3D+S · współczulne, przywspółczulne · bryły brak · `splot-trzewny`
    - zwój trzewny – *ganglion celiacum* · s. 286 · p2 · 3D+S · współczulne · bryły brak · `zwoj-trzewny`
    - zwój krezkowy górny – *ganglion mesentericum superius* · s. 286 · p2 · 3D+S · współczulne · bryły brak · `zwoj-krezkowy-gorny`
    - zwój aortowo-nerkowy – *ganglion aorticorenale* · s. 288 · p2 · 3D+S · współczulne · bryły brak · `zwoj-aortowo-nerkowy`
    - splot przeponowy – *plexus phrenicus* · s. 288 · p3 · 3D+S · współczulne, czuciowe · bryły brak · `splot-przeponowy`
      - zwój przeponowy – *ganglion phrenicum* · s. 288 · p4 · S · współczulne · `zwoj-przeponowy`
    - splot nadnerczowy – *plexus suprarenalis* · s. 288 · p3 · 3D+S · współczulne · bryły brak · `splot-nadnerczowy`
    - splot nerkowy – *plexus renalis* · s. 288 · p2 · 3D+S · współczulne, przywspółczulne · bryły brak · `splot-nerkowy`
      - zwoje nerkowe – *ganglia renalia* · s. 288 · p4 · S · współczulne · `zwoje-nerkowe`
      - splot moczowodowy – *plexus uretericus* · s. 288 · p3 · 3D+S · współczulne, przywspółczulne · bryły brak · `splot-moczowodowy`
    - splot jądrowy – *plexus testicularis* · s. 288 · p3 · 3D+S · współczulne · tylko mężczyźni · bryły brak · `splot-jadrowy`
    - splot jajnikowy – *plexus ovaricus* · s. 288 · p3 · 3D+S · współczulne · tylko kobiety · bryły brak · `splot-jajnikowy`
    - splot wątrobowy – *plexus hepaticus* · s. 288 · p2 · 3D+S · współczulne, przywspółczulne · bryły brak · `splot-watrobowy`
      - splot pęcherzykowy – *plexus cysticus* · s. 288 · p4 · 3D+S · współczulne, przywspółczulne · bryły brak · `splot-pecherzykowy`
    - splot żołądkowy górny – *plexus gastricus superior* · s. 288 · p3 · 3D+S · współczulne, przywspółczulne · bryły brak · `splot-zoladkowy-gorny`
    - splot żołądkowy dolny – *plexus gastricus inferior* · s. 289 · p3 · 3D+S · współczulne, przywspółczulne · bryły brak · `splot-zoladkowy-dolny`
      - splot żołądkowo-dwunastniczy – *plexus gastroduodenalis* · s. 289 · p4 · S · współczulne, przywspółczulne · `splot-zoladkowo-dwunastniczy`
    - splot śledzionowy – *plexus lienalis* · s. 289 · p2 · 3D+S · współczulne, przywspółczulne · bryły brak · `splot-sledzionowy`
    - splot krezkowy górny – *plexus mesentericus superior* · s. 289 · p2 · 3D+S · współczulne, przywspółczulne · bryły brak · `splot-krezkowy-gorny`
      - gałęzie trzustkowo-dwunastnicze – *rami pancreaticoduodenales* · s. 289 · p3 · 3D+S · współczulne, przywspółczulne · bryły brak · `galezie-trzustkowo-dwunastnicze`
      - gałęzie jelitowe – *rami intestinales* · s. 289 · p3 · 3D+S · współczulne, przywspółczulne · bryły brak · `galezie-jelitowe`
      - gałęzie okrężnicze – *rami colici* · s. 289 · p3 · 3D+S · współczulne, przywspółczulne · bryły brak · `galezie-okreznicze`
  - splot międzykrezkowy – *plexus intermesentericus* · s. 289 · p2 · 3D+S · współczulne, przywspółczulne · bryły brak · `splot-miedzykrezkowy`
    - splot krezkowy dolny – *plexus mesentericus inferior* · s. 289 · p2 · 3D+S · współczulne, przywspółczulne · bryły brak · `splot-krezkowy-dolny`
    - splot odbytniczy górny – *plexus rectalis superior* · s. 290 · p3 · 3D+S · współczulne, przywspółczulne · bryły brak · `splot-odbytniczy-gorny`
  - splot podbrzuszny górny – *plexus hypogastricus superior* · s. 290 · p2 · 3D+S · współczulne, przywspółczulne · bryły brak · `splot-podbrzuszny-gorny`
    - nerwy podbrzuszne – *nervi hypogastrici* · s. 290 · p2 · 3D+S · współczulne, przywspółczulne · ×2 · bryły brak · `nerwy-podbrzuszne`
    - splot biodrowy – *plexus iliacus* · s. 290 · p3 · 3D+S · współczulne · bryły brak · `splot-biodrowy`
  - splot podbrzuszny dolny – *plexus hypogastricus inferior* · s. 292 · p2 · 3D+S · współczulne, przywspółczulne · bryły brak · `splot-podbrzuszny-dolny`
    - zwoje miedniczne – *ganglia pelvina* · s. 292 · p3 · 3D+S · współczulne, przywspółczulne · bryły brak · `zwoje-miedniczne`
    - splot odbytniczy środkowy – *plexus rectalis medius* · s. 292 · p3 · 3D+S · współczulne, przywspółczulne · bryły brak · `splot-odbytniczy-srodkowy`
    - splot odbytniczy dolny – *plexus rectalis inferior* · s. 292 · p3 · 3D+S · współczulne, przywspółczulne · bryły brak · `splot-odbytniczy-dolny`
    - splot pęcherzowy – *plexus vesicalis* · s. 292 · p2 · 3D+S · współczulne, przywspółczulne · bryły brak · `splot-pecherzowy`
      - nerwy pęcherzowe górne – *nervi vesicales superiores* · s. 292 · p4 · 3D+S · współczulne, przywspółczulne · bryły brak · `nerwy-pecherzowe-gorne`
      - nerwy pęcherzowe dolne – *nervi vesicales inferiores* · s. 292 · p4 · 3D+S · współczulne, przywspółczulne · bryły brak · `nerwy-pecherzowe-dolne`
    - splot sterczowy – *plexus prostaticus* · s. 294 · p3 · 3D+S · współczulne, przywspółczulne · tylko mężczyźni · bryły brak · `splot-sterczowy`
      - sploty jamiste prącia – *plexus cavernosi penis* · s. 294 · p3 · 3D+S · współczulne, przywspółczulne · tylko mężczyźni · bryły brak · `sploty-jamiste-pracia`
        - nerwy jamiste prącia – *nervi cavernosi penis* · s. 294 · p4 · 3D+S · współczulne, przywspółczulne · tylko mężczyźni · bryły brak · `nerwy-jamiste-pracia`
    - splot nasieniowodowy – *plexus deferentialis* · s. 294 · p3 · 3D+S · współczulne, przywspółczulne · tylko mężczyźni · bryły brak · `splot-nasieniowodowy`
    - splot maciczno-pochwowy – *plexus uterovaginalis* · s. 294 · p3 · 3D+S · współczulne, przywspółczulne · tylko kobiety · bryły brak · `splot-maciczno-pochwowy`
      - zwój szyjki macicy – *ganglion cervicale uterinum* · s. 294 · p4 · 3D+S · współczulne, przywspółczulne · tylko kobiety · bryły brak · `zwoj-szyjki-macicy`
      - nerwy pochwowe – *nervi vaginales* · s. 294 · p4 · 3D+S · współczulne, przywspółczulne · tylko kobiety · bryły brak · `nerwy-pochwowe`
      - sploty jamiste łechtaczki – *plexus cavernosi clitoridis* · s. 294 · p4 · 3D+S · współczulne, przywspółczulne · tylko kobiety · bryły brak · `sploty-jamiste-lechtaczki`
        - nerwy jamiste łechtaczki – *nervi cavernosi clitoridis* · s. 294 · p4 · 3D+S · współczulne, przywspółczulne · tylko kobiety · bryły brak · `nerwy-jamiste-lechtaczki`

- pola Heada · s. 297 · p4 · S · czuciowe · `pola-heada`

- łuk odruchowy autonomiczny · s. 295 · p4 · S · współczulne, przywspółczulne, czuciowe · `luk-odruchowy-autonomiczny`
