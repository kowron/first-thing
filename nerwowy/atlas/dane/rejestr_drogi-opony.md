# Rejestr struktur: drogi nerwowe, naczynia, opony i płyn

285 struktur z pełnym wpisem – to samo co w `rejestr_drogi-opony.json`, w postaci drzewa. Podział na okolice 3D i schematy: `sceny_drogi-opony.json`. Na końcu odsyłacze (295): struktury z innych części atlasu, które pojawiają się w tych scenach. Plik tworzy `narzedzia/kontrola_rejestrow.py --popraw` – nie poprawiać ręcznie.

Jak czytać wiersz: nazwa polska – *łacińska* · strona (tom IV Bochenka, jeśli nie podano innego) · p1–p4: poziom · gdzie (3D, S – schemat) · numer warstwy, włókna, segmenty rdzenia, liczba członów – jeśli są · stan bryły 3D („miejsce” – do zaznaczenia na istniejącej bryle; „nazwa zbiorcza” – podświetla swoje części, spis w polu `czesci`) · `identyfikator`. Kolejność jak w opisie.

Poziom: 1 – na całej postaci, 2 – po wejściu w okolicę, 3 – przy zbliżeniu, 4 – w największym zbliżeniu albo tylko na schemacie.

| Część | struktur |
|---|---|
| drogi czuciowe | 45 |
| drogi ruchowe | 22 |
| naczynia rdzenia kręgowego | 26 |
| naczynia mózgowia | 102 |
| opony | 86 |
| komory mózgowia | 2 |
| płyn mózgowo-rdzeniowy | 2 |

## drogi czuciowe

- drogi czuciowe · s. 401 · p2 · 3D+S · czuciowe · nazwa zbiorcza · `drogi-czuciowe`
  - drogi rdzeniowo-mózgowe · s. 92 · p4 · S · czuciowe · nazwa zbiorcza · `drogi-rdzeniowo-mozgowe`
  - drogi czucia powierzchniowego i głębokiego · s. 401 · p3 · 3D+S · czuciowe · nazwa zbiorcza · `drogi-czucia-powierzchniowego-i-glebokiego`
    - droga czucia protopatycznego · s. 402 · p3 · 3D+S · czuciowe · nazwa zbiorcza · `droga-czucia-protopatycznego`
      - drogi rdzeniowo-wzgórzowe · s. 93 · p3 · 3D+S · czuciowe · nazwa zbiorcza · `drogi-rdzeniowo-wzgorzowe`
        - droga rdzeniowo-wzgórzowa boczna – *tractus spinothalamicus lateralis* · s. 94 · p3 · 3D+S · czuciowe · bryła częściowa · `droga-rdzeniowo-wzgorzowa-boczna`
        - droga rdzeniowo-wzgórzowa przednia – *tractus spinothalamicus anterior* · s. 97 · p3 · 3D+S · czuciowe · bryła częściowa · `droga-rdzeniowo-wzgorzowa-przednia`
        - droga rdzeniowo-pokrywowa – *tractus spinotectalis* · s. 96 · p4 · S · czuciowe · `droga-rdzeniowo-pokrywowa`
        - droga rdzeniowo-siatkowa – *tractus spinoreticularis* · s. 113 · p4 · S · czuciowe · `droga-rdzeniowo-siatkowa`
        - droga rdzeniowo-szyjna – *tractus spinocervicalis* · s. 95 · p4 · S · czuciowe · `droga-rdzeniowo-szyjna`
    - włókna wzgórzowo-korowe · s. 402 · p4 · 3D+S · czuciowe · bryły brak · `wlokna-wzgorzowo-korowe`
    - droga czucia epikrytycznego · s. 402 · p3 · 3D+S · czuciowe · nazwa zbiorcza · `droga-czucia-epikrytycznego`
      - drogi rdzeniowo-opuszkowe – *tractus spinobulbares* · s. 98 · p3 · 3D+S · czuciowe · nazwa zbiorcza · `drogi-rdzeniowo-opuszkowe`
    - droga czucia nerwu trójdzielnego · s. 402 · p3 · 3D+S · czuciowe · nazwa zbiorcza · `droga-czucia-nerwu-trojdzielnego`
  - drogi rdzeniowo-móżdżkowe – *tractus spinocerebellares* · s. 220 · p3 · 3D+S · czuciowe · nazwa zbiorcza · `drogi-rdzeniowo-mozdzkowe`
    - droga rdzeniowo-móżdżkowa tylna – *tractus spinocerebellaris posterior* · s. 101 · p3 · 3D+S · czuciowe · bryła częściowa · `droga-rdzeniowo-mozdzkowa-tylna`
    - droga rdzeniowo-móżdżkowa przednia – *tractus spinocerebellaris anterior* · s. 103 · p3 · 3D+S · czuciowe · bryła częściowa · `droga-rdzeniowo-mozdzkowa-przednia`
    - droga rdzeniowo-oliwkowa – *tractus spinoolivaris* · s. 104 · p4 · S · czuciowe · `droga-rdzeniowo-oliwkowa`
  - droga wzrokowa · s. 402 · p2 · 3D+S · czuciowe · nazwa zbiorcza · `droga-wzrokowa`
    - połowa przyśrodkowa siatkówki · s. 403 · p4 · S · czuciowe · `polowa-przysrodkowa-siatkowki`
    - połowa boczna siatkówki · s. 403 · p4 · S · czuciowe · `polowa-boczna-siatkowki`
    - ćwiartki siatkówki · s. 403 · p4 · S · czuciowe · ×4 · `cwiartki-siatkowki`
    - pęczek plamkowo-brodawkowy – *fasciculus maculopapillaris* · s. 403 · p4 · S · czuciowe · `peczek-plamkowo-brodawkowy`
    - włókna skrzyżowane drogi wzrokowej · s. 404 · p4 · S · czuciowe · `wlokna-skrzyzowane-drogi-wzrokowej`
    - włókna nieskrzyżowane drogi wzrokowej · s. 404 · p4 · S · czuciowe · `wlokna-nieskrzyzowane-drogi-wzrokowej`
    - bruzda skrzyżowania – *sulcus chiasmatis* · s. 405 · p4 · 3D+S · miejsce · `bruzda-skrzyzowania`
    - spoidło nadwzrokowe grzbietowe – *commissura supraoptica dorsalis* · s. 406 · p4 · S · `spoidlo-nadwzrokowe-grzbietowe`
    - spoidło nadwzrokowe brzuszne – *commissura supraoptica ventralis* · s. 406 · p4 · S · `spoidlo-nadwzrokowe-brzuszne`
    - promienistość wzrokowa – *radiatio optica* · s. 406 · p3 · 3D+S · czuciowe · bryła częściowa · `promienistosc-wzrokowa`
      - kolano skroniowe – *genu temporale* · s. 406 · p4 · 3D+S · czuciowe · bryła częściowa · `kolano-skroniowe`
      - kolano potyliczne – *genu occipitale* · s. 406 · p4 · 3D+S · czuciowe · bryła częściowa · `kolano-potyliczne`
    - wzrokowe drogi odruchowe · s. 408 · p4 · S · czuciowe · nazwa zbiorcza · `wzrokowe-drogi-odruchowe`
      - droga siatkówkowo-pokrywowa – *tractus retinotectalis* · s. 408 · p4 · S · czuciowe · `droga-siatkowkowo-pokrywowa`
      - włókna z siatkówki do okolicy przedpokrywowej · s. 408 · p4 · S · czuciowe · `wlokna-z-siatkowki-do-okolicy-przedpokrywowej`
      - korzeń wzrokowy podstawny – *radix optica basalis* · s. 408 · p4 · S · czuciowe · `korzen-wzrokowy-podstawny`
      - droga siatkówkowo-podwzgórzowa – *tractus retinohypothalamicus* · s. 408 · p4 · S · czuciowe · `droga-siatkowkowo-podwzgorzowa`
      - droga korowo-pokrywowa – *tractus corticotectalis* · s. 408 · p4 · S · ruchowe · `droga-korowo-pokrywowa`
  - droga słuchowa · s. 409 · p2 · 3D+S · czuciowe · nazwa zbiorcza · `droga-sluchowa`
    - promienistość słuchowa – *radiatio acustica* · s. 410 · p3 · 3D+S · czuciowe · bryły brak · `promienistosc-sluchowa`
    - połączenia odruchowe drogi słuchowej · s. 410 · p4 · S · czuciowe · `polaczenia-odruchowe-drogi-sluchowej`
  - droga smakowa · s. 411 · p4 · S · smakowe · nazwa zbiorcza · `droga-smakowa`
    - włókna z jądra pasma samotnego do wzgórza · s. 411 · p4 · S · smakowe · `wlokna-z-jadra-pasma-samotnego-do-wzgorza`
    - włókna z jądra pasma samotnego do podwzgórza · s. 411 · p4 · S · smakowe · `wlokna-z-jadra-pasma-samotnego-do-podwzgorza`
  - droga węchowa · s. 411 · p4 · S · czuciowe · nazwa zbiorcza · `droga-wechowa`
  - droga przedsionkowa · t. V, s. 481 · p4 · S · czuciowe · nazwa zbiorcza · `droga-przedsionkowa`

## drogi ruchowe

- drogi ruchowe · s. 412 · p2 · 3D+S · ruchowe · nazwa zbiorcza · `drogi-ruchowe`
  - drogi mózgowo-rdzeniowe · s. 104 · p4 · S · ruchowe · nazwa zbiorcza · `drogi-mozgowo-rdzeniowe`
  - układ piramidowy · s. 384 · p3 · 3D+S · ruchowe · nazwa zbiorcza · `uklad-piramidowy`
    - drogi korowo-rdzeniowe – *tractus corticospinales* · s. 104 · p3 · 3D+S · ruchowe · nazwa zbiorcza · `drogi-korowo-rdzeniowe`
      - droga korowo-rdzeniowa boczna – *tractus corticospinalis lateralis* · s. 106 · p3 · 3D+S · ruchowe · bryła częściowa · `droga-korowo-rdzeniowa-boczna`
      - droga korowo-rdzeniowa przednia – *tractus corticospinalis anterior* · s. 107 · p3 · 3D+S · ruchowe · bryła częściowa · `droga-korowo-rdzeniowa-przednia`
      - droga korowo-rdzeniowa boczna nieskrzyżowana · s. 105 · p4 · S · ruchowe · `droga-korowo-rdzeniowa-boczna-nieskrzyzowana`
  - neuron ośrodkowy drogi ruchowej · s. 108 · p4 · S · ruchowe · `neuron-osrodkowy-drogi-ruchowej`
  - neuron obwodowy drogi ruchowej · s. 108 · p4 · S · ruchowe · `neuron-obwodowy-drogi-ruchowej`
    - wspólna droga końcowa · s. 78 · p4 · S · ruchowe · `wspolna-droga-koncowa`
  - neurony pośredniczące · s. 108 · p4 · S · ruchowe · `neurony-posredniczace`
  - drogi pozapiramidowe · s. 109 · p3 · 3D+S · ruchowe · nazwa zbiorcza · `drogi-pozapiramidowe`
    - droga czerwienno-rdzeniowa – *tractus rubrospinalis* · s. 110 · p3 · 3D+S · ruchowe · bryła częściowa · `droga-czerwienno-rdzeniowa`
    - droga pokrywowo-rdzeniowa – *tractus tectospinalis* · s. 111 · p3 · 3D+S · ruchowe · bryła częściowa · `droga-pokrywowo-rdzeniowa`
    - drogi siatkowo-rdzeniowe – *tractus reticulospinales* · s. 111 · p3 · 3D+S · ruchowe · nazwa zbiorcza · `drogi-siatkowo-rdzeniowe`
      - droga siatkowo-rdzeniowa przyśrodkowa – *tractus reticulospinalis medialis* · s. 111 · p4 · 3D+S · ruchowe · bryła częściowa · `droga-siatkowo-rdzeniowa-przysrodkowa`
      - droga siatkowo-rdzeniowa boczna – *tractus reticulospinalis lateralis* · s. 111 · p4 · 3D+S · ruchowe · bryła częściowa · `droga-siatkowo-rdzeniowa-boczna`
    - droga przedsionkowo-rdzeniowa – *tractus vestibulospinalis* · s. 111 · p3 · 3D+S · ruchowe · nazwa zbiorcza · `droga-przedsionkowo-rdzeniowa`
      - droga przedsionkowo-rdzeniowa boczna · s. 112 · p4 · 3D+S · ruchowe · bryła częściowa · `droga-przedsionkowo-rdzeniowa-boczna`
      - droga przedsionkowo-rdzeniowa przyśrodkowa · s. 112 · p4 · 3D+S · ruchowe · bryła częściowa · `droga-przedsionkowo-rdzeniowa-przysrodkowa`
    - droga oliwkowo-rdzeniowa – *tractus olivospinalis* · s. 112 · p4 · 3D+S · ruchowe · bryły brak · `droga-oliwkowo-rdzeniowa`
  - drogi układu autonomicznego · s. 120 · p4 · S · `drogi-ukladu-autonomicznego`

## naczynia rdzenia kręgowego

- naczynia rdzenia kręgowego · s. 414 · p3 · 3D+S · nazwa zbiorcza · `naczynia-rdzenia-kregowego`
  - tętnice rdzenia kręgowego · s. 414 · p3 · 3D+S · nazwa zbiorcza · `tetnice-rdzenia-kregowego`
    - gałęzie rdzeniowe – *rami spinales* · s. 414 · p3 · 3D+S · bryła częściowa · `galezie-rdzeniowe`
      - gałąź przednia kanału kręgowego – *ramus anterior canalis vertebralis* · s. 414 · p4 · S · `galaz-przednia-kanalu-kregowego`
      - gałąź tylna kanału kręgowego – *ramus posterior canalis vertebralis* · s. 414 · p4 · S · `galaz-tylna-kanalu-kregowego`
      - tętnica korzeniowa przednia – *arteria radicularis anterior* · s. 414 · p4 · 3D+S · ×2 · bryły brak · `tetnica-korzeniowa-przednia`
        - tętnica korzeniowa wielka – *arteria radicularis magna* · s. 416 · p4 · 3D+S · bryły brak · `tetnica-korzeniowa-wielka`
      - tętnica korzeniowa tylna – *arteria radicularis posterior* · s. 414 · p4 · 3D+S · ×2 · bryły brak · `tetnica-korzeniowa-tylna`
    - tętnice rdzeniowe – *arteriae spinales* · s. 416 · p3 · 3D+S · nazwa zbiorcza · `tetnice-rdzeniowe`
      - tętnica rdzeniowa przednia – *arteria spinalis anterior* · s. 417 · p3 · 3D+S · bryła jest · `tetnica-rdzeniowa-przednia`
        - tętnica końcowa – *arteria terminalis* · s. 417 · p4 · 3D+S · bryła częściowa · `tetnica-koncowa`
        - gałęzie środkowe tętnicy rdzeniowej przedniej – *rami centrales* · s. 418 · p4 · S · `galezie-srodkowe-tetnicy-rdzeniowej-przedniej`
      - tętnica rdzeniowa tylna – *arteria spinalis posterior* · s. 417 · p3 · 3D+S · ×2 · bryła jest · `tetnica-rdzeniowa-tylna`
      - gałąź zespalająca łukowata – *ramus anastomoticus arcuatus* · s. 418 · p4 · 3D+S · bryły brak · `galaz-zespalajaca-lukowata`
    - wieniec naczyniowy – *vasocorona* · s. 418 · p4 · 3D+S · bryły brak · `wieniec-naczyniowy`
      - gałęzie obwodowe – *rami peripherici* · s. 419 · p4 · S · ×3 · `galezie-obwodowe`
  - żyły rdzenia kręgowego · s. 419 · p4 · 3D+S · nazwa zbiorcza · `zyly-rdzenia-kregowego`
    - żyły rdzeniowe wewnętrzne – *venae spinales internae* · s. 419 · p4 · S · nazwa zbiorcza · `zyly-rdzeniowe-wewnetrzne`
      - żyły środkowe rdzenia kręgowego – *venae centrales medullae spinalis* · s. 419 · p4 · S · `zyly-srodkowe-rdzenia-kregowego`
      - żyły obwodowe rdzenia kręgowego – *venae periphericae medullae spinalis* · s. 419 · p4 · S · `zyly-obwodowe-rdzenia-kregowego`
    - żyły rdzeniowe zewnętrzne – *venae spinales externae* · s. 420 · p4 · 3D+S · bryła jest · `zyly-rdzeniowe-zewnetrzne`
    - żyły korzeniowe przednie – *venae radiculares anteriores* · s. 420 · p4 · 3D+S · bryła częściowa · `zyly-korzeniowe-przednie`
    - żyły korzeniowe tylne – *venae radiculares posteriores* · s. 420 · p4 · 3D+S · bryła częściowa · `zyly-korzeniowe-tylne`
    - żyła korzeniowa wielka – *vena radicularis magna* · s. 420 · p4 · 3D+S · bryły brak · `zyla-korzeniowa-wielka`
  - sploty żylne kręgowe wewnętrzne – *plexus venosi vertebrales interni* · s. 420 · p3 · 3D+S · bryła jest · `sploty-zylne-kregowe-wewnetrzne`
  - sploty żylne kręgowe zewnętrzne – *plexus venosi vertebrales externi* · s. 420 · p4 · 3D+S · bryła jest · `sploty-zylne-kregowe-zewnetrzne`

## naczynia mózgowia

- naczynia mózgowia · s. 420 · p2 · 3D+S · nazwa zbiorcza · `naczynia-mozgowia`
  - tętnice mózgowia · s. 422 · p2 · 3D+S · nazwa zbiorcza · `tetnice-mozgowia`
    - gałęzie środkowe tętnic mózgu – *rami centrales* · s. 435 · p4 · S · nazwa zbiorcza · `galezie-srodkowe-tetnic-mozgu`
    - gałęzie korowe tętnic mózgu – *rami corticales* · s. 435 · p4 · S · nazwa zbiorcza · `galezie-korowe-tetnic-mozgu`
    - granica obszarów tętnic szyjnych wewnętrznych i kręgowych · s. 423 · p4 · S · `granica-obszarow-tetnic-szyjnych-wewnetrznych-i-kregowych`
    - tętnica kręgowa – *arteria vertebralis* · s. 414 · p2 · 3D+S · bryła jest · `tetnica-kregowa`
      - koło tętnicze rdzenia przedłużonego – *circulus arteriosus medullae oblongatae* · s. 424 · p4 · 3D+S · nazwa zbiorcza · `kolo-tetnicze-rdzenia-przedluzonego`
      - tętnica dolna tylna móżdżku – *arteria cerebelli inferior posterior* · s. 424 · p3 · 3D+S · bryła jest · `tetnica-dolna-tylna-mozdzku`
      - tętnice boczne rdzenia przedłużonego – *arteriae laterales medullae oblongatae* · s. 433 · p4 · S · `tetnice-boczne-rdzenia-przedluzonego`
        - tętnice dołu przyoliwkowego bocznego – *arteriae fossae paraolivaris lateralis* · s. 433 · p4 · S · `tetnice-dolu-przyoliwkowego-bocznego`
      - tętnice tylne rdzenia przedłużonego – *arteriae posteriores medullae oblongatae* · s. 433 · p4 · S · `tetnice-tylne-rdzenia-przedluzonego`
    - tętnica podstawna – *arteria basilaris* · s. 423 · p2 · 3D+S · bryła jest · `tetnica-podstawna`
      - tętnica dolna przednia móżdżku – *arteria cerebelli inferior anterior* · s. 426 · p3 · 3D+S · bryła jest · `tetnica-dolna-przednia-mozdzku`
      - gałęzie do mostu – *rami ad pontem* · s. 426 · p3 · 3D+S · ×2 · bryła jest · `galezie-do-mostu`
      - tętnica górna móżdżku – *arteria cerebelli superior* · s. 426 · p3 · 3D+S · bryła jest · `tetnica-gorna-mozdzku`
      - tętnice przypośrodkowe rdzenia przedłużonego i mostu – *arteriae paramedianae* · s. 433 · p4 · S · `tetnice-przyposrodkowe-rdzenia-przedluzonego-i-mostu`
      - tętnice boczne mostu · s. 433 · p4 · S · `tetnice-boczne-mostu`
      - tętnice przypośrodkowe śródmózgowia – *arteriae paramedianae* · s. 434 · p4 · S · `tetnice-przyposrodkowe-srodmozgowia`
      - tętnica tylna mózgu – *arteria cerebri posterior* · s. 426 · p2 · 3D+S · bryła jest · `tetnica-tylna-mozgu`
        - tętnice boczne śródmózgowia – *arteriae laterales* · s. 434 · p4 · S · `tetnice-boczne-srodmozgowia`
        - tętnice tylne śródmózgowia – *arteriae posteriores* · s. 434 · p4 · S · nazwa zbiorcza · `tetnice-tylne-srodmozgowia`
          - tętnica pokrywy górna – *arteria tecti superior* · s. 434 · p4 · S · `tetnica-pokrywy-gorna`
          - tętnica pokrywy środkowa – *arteria tecti media* · s. 434 · p4 · S · `tetnica-pokrywy-srodkowa`
          - tętnica pokrywy dolna – *arteria tecti inferior* · s. 434 · p4 · S · `tetnica-pokrywy-dolna`
          - tętnica pokrywy dolna dodatkowa – *arteria tecti inferior accessoria* · s. 434 · p4 · S · `tetnica-pokrywy-dolna-dodatkowa`
        - gałęzie naczyniówkowe tylne – *rami choroidei posteriores* · s. 427 · p4 · 3D+S · nazwa zbiorcza · `galezie-naczyniowkowe-tylne`
          - gałąź naczyniówkowa tylna przyśrodkowa – *ramus choroideus posterior medialis* · s. 427 · p4 · 3D+S · bryła jest · `galaz-naczyniowkowa-tylna-przysrodkowa`
          - gałąź naczyniówkowa tylna boczna – *ramus choroideus posterior lateralis* · s. 427 · p4 · 3D+S · bryły brak · `galaz-naczyniowkowa-tylna-boczna`
        - gałęzie środkowe tętnicy tylnej mózgu – *rami centrales arteriae cerebri posterioris* · s. 427 · p4 · 3D+S · ×2 · nazwa zbiorcza · `galezie-srodkowe-tetnicy-tylnej-mozgu`
          - tętnice wzgórzowo-dziurkowane – *arteriae thalamoperforatae* · s. 427 · p4 · 3D+S · bryła jest · `tetnice-wzgorzowo-dziurkowane`
          - tętnice kolankowo-wzgórzowe – *arteriae geniculothalamicae* · s. 427 · p4 · 3D+S · bryła jest · `tetnice-kolankowo-wzgorzowe`
        - gałęzie korowe tętnicy tylnej mózgu – *rami corticales arteriae cerebri posterioris* · s. 427 · p4 · 3D+S · nazwa zbiorcza · `galezie-korowe-tetnicy-tylnej-mozgu`
          - gałęzie skroniowe tętnicy tylnej mózgu – *rami temporales arteriae cerebri posterioris* · s. 427 · p4 · 3D+S · bryła jest · `galezie-skroniowe-tetnicy-tylnej-mozgu`
          - gałęzie potyliczne tętnicy tylnej mózgu – *rami occipitales arteriae cerebri posterioris* · s. 427 · p4 · 3D+S · nazwa zbiorcza · `galezie-potyliczne-tetnicy-tylnej-mozgu`
            - tętnica ostrogowa – *arteria calcarina* · s. 427 · p4 · 3D+S · bryła częściowa · `tetnica-ostrogowa`
            - tętnica ciemieniowo-potyliczna – *arteria parietooccipitalis* · s. 427 · p4 · 3D+S · bryła jest · `tetnica-ciemieniowo-potyliczna`
        - obszar tętnicy tylnej mózgu · s. 438 · p4 · S · `obszar-tetnicy-tylnej-mozgu`
    - gałęzie końcowe tętnic móżdżku · s. 434 · p4 · 3D+S · ×2 · bryła jest · `galezie-koncowe-tetnic-mozdzku`
    - tętnica szyjna wewnętrzna – *arteria carotis interna* · s. 423 · p2 · 3D+S · bryła jest · `tetnica-szyjna-wewnetrzna`
      - tętnica łącząca tylna – *arteria communicans posterior* · s. 428 · p2 · 3D+S · bryła jest · `tetnica-laczaca-tylna`
        - tętnice guzowo-wzgórzowe – *arteriae tuberothalamicae* · s. 435 · p4 · 3D+S · bryła jest · `tetnice-guzowo-wzgorzowe`
      - tętnica naczyniówkowa przednia – *arteria choroidea anterior* · s. 429 · p3 · 3D+S · bryła jest · `tetnica-naczyniowkowa-przednia`
        - gałęzie naczyniówkowe tętnicy naczyniówkowej przedniej – *rami choroidei arteriae choroideae anterioris* · s. 429 · p4 · 3D+S · bryła jest · `galezie-naczyniowkowe-tetnicy-naczyniowkowej-przedniej`
        - gałęzie środkowe tętnicy naczyniówkowej przedniej – *rami centrales* · s. 429 · p4 · 3D+S · bryła jest · `galezie-srodkowe-tetnicy-naczyniowkowej-przedniej`
      - tętnica środkowa mózgu – *arteria cerebri media* · s. 429 · p2 · 3D+S · bryła jest · `tetnica-srodkowa-mozgu`
        - tętnice prążkowiowe – *arteriae striatae* · s. 429 · p4 · 3D+S · ×2 · bryła jest · `tetnice-prazkowiowe`
        - gałęzie korowe tętnicy środkowej mózgu – *rami corticales* · s. 430 · p4 · 3D+S · nazwa zbiorcza · `galezie-korowe-tetnicy-srodkowej-mozgu`
          - gałęzie skroniowe tętnicy środkowej mózgu – *rami temporales* · s. 430 · p4 · 3D+S · bryła jest · `galezie-skroniowe-tetnicy-srodkowej-mozgu`
            - tętnica skroniowa tylna – *arteria temporalis posterior* · s. 429 · p4 · 3D+S · bryła jest · `tetnica-skroniowa-tylna`
          - gałęzie czołowe tętnicy środkowej mózgu – *rami frontales* · s. 430 · p4 · 3D+S · nazwa zbiorcza · `galezie-czolowe-tetnicy-srodkowej-mozgu`
            - tętnica oczodołowa – *arteria orbitalis* · s. 430 · p4 · 3D+S · bryła częściowa · `tetnica-oczodolowa`
            - tętnica czołowo-oczodołowa – *arteria frontoorbitalis* · s. 430 · p4 · 3D+S · bryła częściowa · `tetnica-czolowo-oczodolowa`
            - tętnica przedśrodkowa – *arteria precentralis* · s. 430 · p4 · 3D+S · bryła jest · `tetnica-przedsrodkowa`
            - tętnica środkowa bruzdy środkowej – *arteria centralis* · s. 430 · p4 · 3D+S · bryła jest · `tetnica-srodkowa-bruzdy-srodkowej`
          - gałęzie ciemieniowe tętnicy środkowej mózgu – *rami parietales* · s. 431 · p4 · 3D+S · nazwa zbiorcza · `galezie-ciemieniowe-tetnicy-srodkowej-mozgu`
            - tętnica zaśrodkowa – *arteria postcentralis* · s. 431 · p4 · 3D+S · bryła jest · `tetnica-zasrodkowa`
            - tętnica ciemieniowa tylna – *arteria parietalis posterior* · s. 431 · p4 · 3D+S · bryła jest · `tetnica-ciemieniowa-tylna`
            - tętnica zakrętu kątowego – *arteria gyri angularis* · s. 431 · p4 · 3D+S · bryła jest · `tetnica-zakretu-katowego`
        - obszar tętnicy środkowej mózgu · s. 437 · p4 · S · `obszar-tetnicy-srodkowej-mozgu`
      - tętnica przednia mózgu – *arteria cerebri anterior* · s. 431 · p2 · 3D+S · bryła jest · `tetnica-przednia-mozgu`
        - tętnica łącząca przednia – *arteria communicans anterior* · s. 431 · p2 · 3D+S · bryła jest · `tetnica-laczaca-przednia`
        - gałęzie środkowe tętnicy przedniej mózgu – *rami centrales* · s. 431 · p4 · 3D+S · bryła jest · `galezie-srodkowe-tetnicy-przedniej-mozgu`
        - gałęzie korowe tętnicy przedniej mózgu – *rami corticales* · s. 431 · p4 · 3D+S · nazwa zbiorcza · `galezie-korowe-tetnicy-przedniej-mozgu`
          - gałęzie czołowe tętnicy przedniej mózgu – *rami frontales arteriae cerebri anterioris* · s. 431 · p4 · 3D+S · nazwa zbiorcza · `galezie-czolowe-tetnicy-przedniej-mozgu`
            - gałęzie oczodołowe tętnicy przedniej mózgu – *rami orbitales arteriae cerebri anterioris* · s. 431 · p4 · 3D+S · bryła jest · `galezie-oczodolowe-tetnicy-przedniej-mozgu`
            - tętnica czołowo-biegunowa – *arteria frontopolaris* · s. 431 · p4 · 3D+S · bryła jest · `tetnica-czolowo-biegunowa`
            - tętnica spoidłowo-brzeżna – *arteria callosomarginalis* · s. 431 · p4 · 3D+S · bryła jest · `tetnica-spoidlowo-brzezna`
          - gałęzie ciemieniowe tętnicy przedniej mózgu – *rami parietales arteriae cerebri anterioris* · s. 432 · p4 · 3D+S · nazwa zbiorcza · `galezie-ciemieniowe-tetnicy-przedniej-mozgu`
            - tętnica okołośrodkowa – *arteria paracentralis* · s. 432 · p4 · 3D+S · bryła jest · `tetnica-okolosrodkowa`
            - tętnica ciemieniowa wewnętrzna – *arteria parietalis interna* · s. 432 · p4 · 3D+S · bryła jest · `tetnica-ciemieniowa-wewnetrzna`
        - tętnica okołospoidłowa – *arteria pericallosa* · s. 432 · p4 · 3D+S · bryła jest · `tetnica-okolospoidlowa`
        - obszar tętnicy przedniej mózgu · s. 436 · p4 · S · `obszar-tetnicy-przedniej-mozgu`
    - koło tętnicze mózgu – *circulus arteriosus cerebri* · s. 432 · p2 · 3D+S · nazwa zbiorcza · `kolo-tetnicze-mozgu`
  - żyły mózgowia · s. 438 · p2 · 3D+S · nazwa zbiorcza · `zyly-mozgowia`
    - żyły mózgu – *venae cerebri* · s. 438 · p2 · 3D+S · nazwa zbiorcza · `zyly-mozgu`
      - żyły głębokie mózgu · s. 438 · p2 · 3D+S · nazwa zbiorcza · `zyly-glebokie-mozgu`
        - żyła wewnętrzna mózgu – *vena cerebri interna* · s. 438 · p2 · 3D+S · bryła jest · `zyla-wewnetrzna-mozgu`
          - żyła przegrody przezroczystej – *vena septi pellucidi* · s. 439 · p3 · 3D+S · bryła jest · `zyla-przegrody-przezroczystej`
          - żyła wzgórzowo-prążkowiowa – *vena thalamostriata* · s. 439 · p3 · 3D+S · bryła jest · `zyla-wzgorzowo-prazkowiowa`
          - żyła naczyniówkowa – *vena choroidea* · s. 439 · p3 · 3D+S · bryły brak · `zyla-naczyniowkowa`
        - żyła wielka mózgu – *vena cerebri magna* · s. 440 · p2 · 3D+S · bryła jest · `zyla-wielka-mozgu`
      - żyły powierzchowne mózgu · s. 440 · p3 · 3D+S · nazwa zbiorcza · `zyly-powierzchowne-mozgu`
        - żyły górne mózgu – *venae cerebri superiores* · s. 440 · p3 · 3D+S · ×2 · bryła jest · `zyly-gorne-mozgu`
        - żyły dolne mózgu – *venae cerebri inferiores* · s. 442 · p3 · 3D+S · ×3 · nazwa zbiorcza · `zyly-dolne-mozgu`
          - żyła przednia mózgu – *vena cerebri anterior* · s. 442 · p4 · 3D+S · bryły brak · `zyla-przednia-mozgu`
          - żyła środkowa głęboka mózgu – *vena cerebri media profunda* · s. 442 · p4 · 3D+S · bryła częściowa · `zyla-srodkowa-gleboka-mozgu`
          - żyła środkowa powierzchowna mózgu – *vena cerebri media superficialis* · s. 442 · p3 · 3D+S · bryła jest · `zyla-srodkowa-powierzchowna-mozgu`
        - żyły zespalające – *venae anastomoticae* · s. 442 · p3 · 3D+S · nazwa zbiorcza · `zyly-zespalajace`
          - żyła zespalająca górna – *vena anastomotica superior* · s. 442 · p3 · 3D+S · bryły brak · `zyla-zespalajaca-gorna`
          - żyła zespalająca dolna – *vena anastomotica inferior* · s. 442 · p3 · 3D+S · bryły brak · `zyla-zespalajaca-dolna`
        - żyła podstawna – *vena basalis* · s. 442 · p3 · 3D+S · bryła jest · `zyla-podstawna`
        - koło żylne mózgu – *circulus venosus cerebri* · s. 443 · p4 · 3D+S · nazwa zbiorcza · `kolo-zylne-mozgu`
          - żyła łącząca przednia – *vena communicans anterior* · s. 443 · p4 · 3D+S · bryły brak · `zyla-laczaca-przednia`
          - żyła łącząca tylna – *vena communicans posterior* · s. 443 · p4 · 3D+S · bryły brak · `zyla-laczaca-tylna`
    - żyły móżdżku – *venae cerebelli* · s. 438 · p3 · 3D+S · nazwa zbiorcza · `zyly-mozdzku`
      - żyły górne przyśrodkowe móżdżku – *venae cerebelli superiores mediales* · s. 443 · p4 · 3D+S · bryła częściowa · `zyly-gorne-przysrodkowe-mozdzku`
      - żyły górne boczne móżdżku – *venae cerebelli superiores laterales* · s. 444 · p4 · 3D+S · bryła jest · `zyly-gorne-boczne-mozdzku`
      - żyły dolne móżdżku – *venae cerebelli inferiores* · s. 444 · p4 · 3D+S · bryła jest · `zyly-dolne-mozdzku`
  - żyła szyjna wewnętrzna – *vena jugularis interna* · s. 421 · p2 · 3D+S · bryła jest · `zyla-szyjna-wewnetrzna`
  - żyły wypustowe – *venae emissariae* · t. V (dawne wydanie), s. 464 · p4 · 3D+S · ×4 · bryła jest · `zyly-wypustowe`
  - żyły śródkościa – *venae diploicae* · t. V (dawne wydanie), s. 463 · p4 · 3D+S · ×4 · bryła jest · `zyly-srodkoscia`
  - żyła oczna górna – *vena ophthalmica superior* · t. V (dawne wydanie), s. 473 · p4 · 3D+S · bryła jest · `zyla-oczna-gorna`

## opony

- opony – *meninges* · s. 445 · p2 · 3D+S · nazwa zbiorcza · `opony`
  - opona twarda – *dura mater* · s. 445 · p2 · 3D+S · nazwa zbiorcza · `opona-twarda`
    - opona twarda rdzenia kręgowego – *dura mater spinalis* · s. 449 · p3 · 3D+S · nazwa zbiorcza · `opona-twarda-rdzenia-kregowego`
      - blaszka zewnętrzna opony twardej – *lamina externa durae matris* · s. 449 · p4 · S · `blaszka-zewnetrzna-opony-twardej`
      - blaszka wewnętrzna opony twardej – *lamina interna durae matris* · s. 449 · p4 · S · `blaszka-wewnetrzna-opony-twardej`
      - jama nadtwardówkowa – *cavum epidurale* · s. 449 · p3 · 3D+S · bryły brak · `jama-nadtwardowkowa`
      - worek opony twardej · s. 450 · p3 · 3D+S · bryła częściowa · `worek-opony-twardej`
        - stożek opony twardej – *conus durae matris* · s. 451 · p4 · 3D+S · bryły brak · `stozek-opony-twardej`
        - nić opony twardej – *filum durae matris* · s. 451 · p4 · 3D+S · bryły brak · `nic-opony-twardej`
      - przegroda międzykorzeniowa – *septum interradiculare* · s. 451 · p4 · S · `przegroda-miedzykorzeniowa`
    - opona twarda mózgowia – *dura mater encephali* · s. 453 · p2 · 3D+S · nazwa zbiorcza · `opona-twarda-mozgowia`
      - zatoki opony twardej – *sinus durae matris* · s. 453 · p2 · 3D+S · nazwa zbiorcza · `zatoki-opony-twardej`
        - zatoki grupy górnej · t. V (dawne wydanie), s. 468 · p2 · 3D+S · nazwa zbiorcza · `zatoki-grupy-gornej`
          - zatoka strzałkowa górna – *sinus sagittalis superior* · t. V (dawne wydanie), s. 468 · p2 · 3D+S · bryła jest · `zatoka-strzalkowa-gorna`
            - rozstępy boczne zatoki strzałkowej górnej – *lacunae laterales* · t. V (dawne wydanie), s. 468 · p4 · 3D+S · bryła jest · `rozstepy-boczne-zatoki-strzalkowej-gornej`
          - zatoka strzałkowa dolna – *sinus sagittalis inferior* · t. V (dawne wydanie), s. 468 · p2 · 3D+S · bryła jest · `zatoka-strzalkowa-dolna`
          - zatoka prosta – *sinus rectus* · t. V (dawne wydanie), s. 469 · p2 · 3D+S · bryła jest · `zatoka-prosta`
          - zatoka poprzeczna opony twardej – *sinus transversus durae matris* · t. V (dawne wydanie), s. 469 · p2 · 3D+S · bryła jest · `zatoka-poprzeczna-opony-twardej`
          - zatoka esowata – *sinus sigmoideus* · t. V (dawne wydanie), s. 470 · p2 · 3D+S · bryła jest · `zatoka-esowata`
          - zatoka potyliczna – *sinus occipitalis* · t. V (dawne wydanie), s. 470 · p3 · 3D+S · bryła jest · `zatoka-potyliczna`
            - zatoki brzeżne – *sinus marginales* · t. V (dawne wydanie), s. 470 · p4 · 3D+S · bryła jest · `zatoki-brzezne`
          - spływ zatok – *confluens sinuum* · t. V (dawne wydanie), s. 470 · p2 · 3D+S · bryła jest · `splyw-zatok`
        - zatoki grupy dolnej · t. V (dawne wydanie), s. 471 · p2 · 3D+S · nazwa zbiorcza · `zatoki-grupy-dolnej`
          - zatoka jamista – *sinus cavernosus* · t. V (dawne wydanie), s. 471 · p2 · 3D+S · bryła jest · `zatoka-jamista`
            - ściana górna zatoki jamistej · t. V (dawne wydanie), s. 472 · p4 · S · nazwa zbiorcza · `sciana-gorna-zatoki-jamistej`
            - ściana przyśrodkowa zatoki jamistej · t. V (dawne wydanie), s. 471 · p4 · S · `sciana-przysrodkowa-zatoki-jamistej`
            - ściana boczna zatoki jamistej · t. V (dawne wydanie), s. 472 · p4 · S · `sciana-boczna-zatoki-jamistej`
          - zatoki międzyjamiste – *sinus intercavernosi* · t. V (dawne wydanie), s. 472 · p3 · 3D+S · ×2 · bryła jest · `zatoki-miedzyjamiste`
          - zatoka klinowo-ciemieniowa – *sinus sphenoparietalis* · t. V (dawne wydanie), s. 472 · p3 · 3D+S · bryła jest · `zatoka-klinowo-ciemieniowa`
          - zatoka skalista górna – *sinus petrosus superior* · t. V (dawne wydanie), s. 472 · p3 · 3D+S · bryła jest · `zatoka-skalista-gorna`
          - zatoka skalista dolna – *sinus petrosus inferior* · t. V (dawne wydanie), s. 473 · p3 · 3D+S · bryła jest · `zatoka-skalista-dolna`
          - splot podstawny – *plexus basilaris* · t. V (dawne wydanie), s. 473 · p3 · 3D+S · bryła jest · `splot-podstawny`
      - listek zewnętrzny opony twardej mózgowia · s. 472 · p4 · S · `listek-zewnetrzny-opony-twardej-mozgowia`
      - listek wewnętrzny opony twardej mózgowia · s. 472 · p4 · S · `listek-wewnetrzny-opony-twardej-mozgowia`
      - wypustki opony twardej · s. 455 · p2 · 3D+S · nazwa zbiorcza · `wypustki-opony-twardej`
        - sierp mózgu – *falx cerebri* · s. 455 · p2 · 3D+S · bryła jest · `sierp-mozgu`
        - namiot móżdżku – *tentorium cerebelli* · s. 455 · p2 · 3D+S · bryła jest · `namiot-mozdzku`
          - wcięcie namiotu – *incisura tentorii* · s. 457 · p3 · 3D+S · miejsce · `wciecie-namiotu`
        - sierp móżdżku – *falx cerebelli* · s. 455 · p3 · 3D+S · bryły brak · `sierp-mozdzku`
        - przepona siodła – *diaphragma sellae* · s. 455 · p3 · 3D+S · bryły brak · `przepona-siodla`
      - naczynia oponowe – *vasa meningea* · s. 458 · p3 · 3D+S · nazwa zbiorcza · `naczynia-oponowe`
        - tętnice oponowe – *arteriae meningeae* · s. 458 · p3 · 3D+S · nazwa zbiorcza · `tetnice-oponowe`
          - tętnica oponowa przednia – *arteria meningea anterior* · s. 472 · p4 · 3D+S · bryła jest · `tetnica-oponowa-przednia`
          - tętnica oponowa środkowa – *arteria meningea media* · s. 472 · p3 · 3D+S · bryła jest · `tetnica-oponowa-srodkowa`
            - gałąź przednia tętnicy oponowej środkowej · s. 458 · p4 · 3D+S · bryła jest · `galaz-przednia-tetnicy-oponowej-srodkowej`
            - gałąź tylna tętnicy oponowej środkowej · s. 458 · p4 · 3D+S · bryła jest · `galaz-tylna-tetnicy-oponowej-srodkowej`
          - tętnica oponowa tylna – *arteria meningea posterior* · s. 472 · p4 · 3D+S · bryła jest · `tetnica-oponowa-tylna`
          - gałęzie oponowe tętnic – *rami meningei* · s. 472 · p4 · S · ×3 · `galezie-oponowe-tetnic`
        - żyły oponowe – *venae meningeae* · s. 460 · p4 · 3D+S · ×2 · bryła jest · `zyly-oponowe`
  - pajęczynówka – *arachnoidea* · s. 445 · p2 · 3D+S · nazwa zbiorcza · `pajeczynowka`
    - beleczki pajęczynówki · s. 461 · p4 · S · `beleczki-pajeczynowki`
    - pajęczynówka rdzenia kręgowego – *arachnoidea spinalis* · s. 461 · p4 · 3D+S · bryła częściowa · `pajeczynowka-rdzenia-kregowego`
    - pajęczynówka mózgowia – *arachnoidea encephali* · s. 461 · p3 · 3D+S · bryły brak · `pajeczynowka-mozgowia`
      - ziarnistości pajęczynówki – *granulationes arachnoideales* · s. 465 · p3 · 3D+S · bryły brak · `ziarnistosci-pajeczynowki`
        - kosmki pajęczynówki · s. 465 · p4 · S · `kosmki-pajeczynowki`
        - warstwy ziarnistości pajęczynówki · s. 465 · p4 · S · ×4 · `warstwy-ziarnistosci-pajeczynowki`
        - dołeczki ziarenkowe – *foveolae granulares* · s. 465 · p4 · 3D+S · miejsce · `doleczki-ziarenkowe`
  - opona miękka – *pia mater* · s. 445 · p3 · 3D+S · nazwa zbiorcza · `opona-miekka`
    - błona graniczna gleju – *membrana limitans externa* · s. 467 · p4 · S · `blona-graniczna-gleju`
    - opona miękka rdzenia kręgowego – *pia mater spinalis* · s. 468 · p3 · 3D+S · bryła częściowa · `opona-miekka-rdzenia-kregowego`
      - aparat wieszadłowy rdzenia kręgowego · s. 470 · p4 · S · nazwa zbiorcza · `aparat-wieszadlowy-rdzenia-kregowego`
      - więzadło ząbkowane – *ligamentum denticulatum* · s. 470 · p3 · 3D+S · bryły brak · `wiezadlo-zabkowane`
      - przegroda tylna – *septum posterius* · s. 470 · p4 · 3D+S · bryły brak · `przegroda-tylna`
      - przegroda szyjna pośrednia – *septum cervicale intermedium* · s. 471 · p4 · S · `przegroda-szyjna-posrednia`
    - opona miękka mózgowia – *pia mater encephali* · s. 470 · p4 · S · `opona-miekka-mozgowia`
      - blaszka naczyniówkowo-nabłonkowa – *lamina choroidea epithelialis* · s. 471 · p4 · S · `blaszka-naczyniowkowo-nablonkowa`
  - pajęczynówka i opona miękka łącznie – *leptomeninx* · s. 445 · p4 · S · nazwa zbiorcza · `pajeczynowka-i-opona-miekka-lacznie`
  - jama podtwardówkowa – *cavum subdurale* · s. 445 · p4 · S · `jama-podtwardowkowa`
  - jama podpajęczynówkowa – *cavum subarachnoideale* · s. 447 · p3 · 3D+S · nazwa zbiorcza · `jama-podpajeczynowkowa`
    - jama podpajęczynówkowa rdzenia kręgowego · s. 461 · p3 · 3D+S · bryły brak · `jama-podpajeczynowkowa-rdzenia-kregowego`
      - miejsce nakłucia lędźwiowego · s. 461 · p4 · S · `miejsce-naklucia-ledzwiowego`
    - jama podpajęczynówkowa mózgowia · s. 461 · p3 · 3D+S · bryły brak · `jama-podpajeczynowkowa-mozgowia`
      - zbiorniki podpajęczynówkowe – *cisternae subarachnoideales* · s. 463 · p3 · 3D+S · nazwa zbiorcza · `zbiorniki-podpajeczynowkowe`
        - zbiornik móżdżkowo-rdzeniowy – *cisterna cerebellomedullaris* · s. 463 · p3 · 3D+S · bryły brak · `zbiornik-mozdzkowo-rdzeniowy`
          - miejsce nakłucia podpotylicznego · s. 463 · p4 · S · `miejsce-naklucia-podpotylicznego`
        - zbiornik podstawny – *cisterna basalis* · s. 463 · p3 · 3D+S · nazwa zbiorcza · `zbiornik-podstawny`
          - zbiornik mostu – *cisterna pontis* · s. 463 · p3 · 3D+S · bryły brak · `zbiornik-mostu`
            - zbiornik okalający – *cisterna ambiens* · s. 463 · p4 · 3D+S · bryły brak · `zbiornik-okalajacy`
              - zbiornik żyły wielkiej mózgu – *cisterna venae cerebri magnae* · s. 463 · p4 · 3D+S · bryły brak · `zbiornik-zyly-wielkiej-mozgu`
              - zbiornik ciała modzelowatego – *cisterna corporis callosi* · s. 463 · p4 · 3D+S · bryły brak · `zbiornik-ciala-modzelowatego`
            - zbiornik dołu bocznego mózgu – *cisterna fossae lateralis cerebri* · s. 463 · p4 · 3D+S · bryły brak · `zbiornik-dolu-bocznego-mozgu`
          - zbiornik międzykonarowy – *cisterna interpeduncularis* · s. 463 · p4 · 3D+S · bryły brak · `zbiornik-miedzykonarowy`
          - zbiornik skrzyżowania – *cisterna chiasmatis* · s. 463 · p4 · 3D+S · bryły brak · `zbiornik-skrzyzowania`
          - zbiornik blaszki krańcowej – *cisterna laminae terminalis* · s. 463 · p4 · 3D+S · bryły brak · `zbiornik-blaszki-krancowej`
        - zbiornik podnamiotowy – *cisterna subtentorialis* · s. 465 · p4 · S · `zbiornik-podnamiotowy`
    - przestrzenie okołonaczyniowe · s. 447 · p4 · S · `przestrzenie-okolonaczyniowe`

## komory mózgowia

- komory mózgowia · s. 130 · p2 · 3D+S · nazwa zbiorcza · `komory-mozgowia`
  - sploty naczyniówkowe – *plexus choroidei* · s. 471 · p3 · 3D+S · nazwa zbiorcza · `sploty-naczyniowkowe`

## płyn mózgowo-rdzeniowy

- płyn mózgowo-rdzeniowy – *liquor cerebrospinalis* · s. 445 · p3 · 3D+S · bryła częściowa · `plyn-mozgowo-rdzeniowy`
  - drogi odpływu płynu mózgowo-rdzeniowego · s. 467 · p4 · S · ×3 · `drogi-odplywu-plynu-mozgowo-rdzeniowego`

## Odsyłacze

Pełny wpis jest w rejestrze podanym w nagłówku.

### obwodowy układ nerwowy: `rejestr_obwodowy.json` (46)

- korzeń brzuszny – *radix ventralis* · t. V, s. 10 · `korzen-brzuszny`
- korzeń grzbietowy – *radix dorsalis* · t. V, s. 10 · `korzen-grzbietowy`
- nerwy rdzeniowe – *nervi spinales* · t. V, s. 10 · `nerwy-rdzeniowe`
- zwój rdzeniowy – *ganglion spinale* · t. V, s. 10 · `zwoj-rdzeniowy`
- ogon koński – *cauda equina* · t. V, s. 14 · `ogon-konski`
- pochewka korzeniowa – *vagina radicularis* · t. V, s. 14 · `pochewka-korzeniowa`
- nerw błędny – *nervus vagus* · t. V, s. 161 · `nerw-bledny`
- nerw bloczkowy – *nervus trochlearis* · t. V, s. 161 · `nerw-bloczkowy`
- nerw językowo-gardłowy – *nervus glossopharyngeus* · t. V, s. 161 · `nerw-jezykowo-gardlowy`
- nerw odwodzący – *nervus abducens* · t. V, s. 161 · `nerw-odwodzacy`
- nerw okoruchowy – *nervus oculomotorius* · t. V, s. 161 · `nerw-okoruchowy`
- nerw przedsionkowo-ślimakowy – *nervus vestibulocochlearis* · t. V, s. 161 · `nerw-przedsionkowo-slimakowy`
- nerw trójdzielny – *nervus trigeminus* · t. V, s. 161 · `nerw-trojdzielny`
- nerw twarzowy – *nervus facialis* · t. V, s. 161 · `nerw-twarzowy`
- nerw wzrokowy – *nervus opticus* · t. V, s. 161 · `nerw-wzrokowy`
- nerwy węchowe – *nervi olfactorii* · t. V, s. 161 · `nerwy-wechowe`
- blaszka sitowa – *lamina cribrosa* · t. V, s. 166 · `blaszka-sitowa`
- okolica węchowa błony śluzowej nosa – *regio olfactoria* · t. V, s. 377 · `okolica-wechowa-blony-sluzowej-nosa`
- pasmo wzrokowe – *tractus opticus* · t. V, s. 169 · `pasmo-wzrokowe`
- skrzyżowanie wzrokowe – *chiasma opticum* · t. V, s. 169 · `skrzyzowanie-wzrokowe`
- część przedsionkowa nerwu przedsionkowo-ślimakowego – *pars vestibularis nervi vestibulocochlearis* · t. V, s. 170 · `czesc-przedsionkowa-nerwu-przedsionkowo-slimakowego`
- część ślimakowa nerwu przedsionkowo-ślimakowego – *pars cochlearis nervi vestibulocochlearis* · t. V, s. 170 · `czesc-slimakowa-nerwu-przedsionkowo-slimakowego`
- zwój przedsionkowy – *ganglion vestibulare* · t. V, s. 170 · `zwoj-przedsionkowy`
- zwój spiralny – *ganglion spirale* · t. V, s. 170 · `zwoj-spiralny`
- część większa nerwu trójdzielnego – *portio major nervi trigemini* · t. V, s. 181 · `czesc-wieksza-nerwu-trojdzielnego`
- zwój troisty – *ganglion trigeminale* · t. V, s. 181 · `zwoj-troisty`
- jama zwoju troistego – *cavum trigeminale* · t. V, s. 182 · `jama-zwoju-troistego`
- nerw oczny – *nervus ophthalmicus* · t. V, s. 185 · `nerw-oczny`
- korzeń współczulny zwoju rzęskowego – *radix sympathica ganglii ciliaris* · t. V, s. 189 · `korzen-wspolczulny-zwoju-rzeskowego`
- nerw szczękowy – *nervus maxillaris* · t. V, s. 190 · `nerw-szczekowy`
- nerw żuchwowy – *nervus mandibularis* · t. V, s. 198 · `nerw-zuchwowy`
- otwór kolcowy · t. V, s. 198 · `otwor-kolcowy`
- zwój kolanka – *ganglion geniculi* · t. V, s. 212 · `zwoj-kolanka`
- struna bębenkowa – *chorda tympani* · t. V, s. 216 · `struna-bebenkowa`
- zwój dolny nerwu językowo-gardłowego – *ganglion inferius nervi glossopharyngei* · t. V, s. 221 · `zwoj-dolny-nerwu-jezykowo-gardlowego`
- otwór szyjny · t. V, s. 222 · `otwor-szyjny`
- zwój dolny nerwu błędnego – *ganglion inferius nervi vagi* · t. V, s. 227 · `zwoj-dolny-nerwu-blednego`
- otwór wielki · t. V, s. 238 · `otwor-wielki`
- włókna przedzwojowe – *fibrae preganglionares* · t. V, s. 251 · `wlokna-przedzwojowe`
- jądro krzyżowe przywspółczulne – *nucleus sacralis parasympathicus* · t. V, s. 254 · `jadro-krzyzowe-przywspolczulne`
- jądro pośrednio-boczne – *nucleus intermediolateralis* · t. V, s. 254 · `jadro-posrednio-boczne`
- pień współczulny – *truncus sympathicus* · t. V, s. 256 · `pien-wspolczulny`
- splot szyjno-tętniczy wewnętrzny – *plexus caroticus internus* · t. V, s. 270 · `splot-szyjno-tetniczy-wewnetrzny`
- gałęzie oczodołowe splotu jamistego – *rami orbitales plexus cavernosi* · t. V, s. 271 · `galezie-oczodolowe-splotu-jamistego`
- splot jamisty – *plexus cavernosus* · t. V, s. 271 · `splot-jamisty`
- ośrodek rzęskowo-rdzeniowy – *centrum ciliospinale* · t. V, s. 273 · `osrodek-rzeskowo-rdzeniowy`

### pień mózgu: `rejestr_pien.json` (84)

- jądro pasma samotnego – *nucleus tractus solitarii* · t. IV, s. 177 · `jadro-pasma-samotnego`
- most – *pons* · t. IV, s. 137 · `most`
- rdzeń przedłużony – *medulla oblongata* · t. IV, s. 137 · `rdzen-przedluzony`
- piramida rdzenia przedłużonego – *pyramis medullae oblongatae* · t. IV, s. 138 · `piramida-rdzenia-przedluzonego`
- skrzyżowanie piramid – *decussatio pyramidum* · t. IV, s. 138 · `skrzyzowanie-piramid`
- oliwka – *oliva* · t. IV, s. 139 · `oliwka`
- sznur boczny – *funiculus lateralis* · t. IV, s. 139 · `sznur-boczny`
- konar dolny móżdżku – *pedunculus cerebellaris inferior* · t. IV, s. 141 · `konar-dolny-mozdzku`
- pęczek klinowaty – *fasciculus cuneatus* · t. IV, s. 141 · `peczek-klinowaty`
- pęczek smukły – *fasciculus gracilis* · t. IV, s. 141 · `peczek-smukly`
- bruzda podstawna – *sulcus basilaris* · t. IV, s. 142 · `bruzda-podstawna`
- dół równoległoboczny – *fossa rhomboidea* · t. IV, s. 143 · `dol-rownolegloboczny`
- jądro klinowate – *nucleus cuneatus* · t. IV, s. 151 · `jadro-klinowate`
- jądro smukłe – *nucleus gracilis* · t. IV, s. 151 · `jadro-smukle`
- skrzyżowanie wstęg – *decussatio lemniscorum* · t. IV, s. 152 · `skrzyzowanie-wsteg`
- włókna łukowate wewnętrzne – *fibrae arcuatae internae* · t. IV, s. 152 · `wlokna-lukowate-wewnetrzne`
- jądro oliwki – *nucleus olivaris* · t. IV, s. 154 · `jadro-oliwki`
- droga oliwkowo-móżdżkowa – *tractus olivocerebellaris* · t. IV, s. 156 · `droga-oliwkowo-mozdzkowa`
- twór siatkowaty biały – *formatio reticularis alba* · t. IV, s. 157 · `twor-siatkowaty-bialy`
- twór siatkowaty szary – *formatio reticularis grisea* · t. IV, s. 157 · `twor-siatkowaty-szary`
- istota szara środkowa rdzenia przedłużonego – *substantia grisea centralis medullae oblongatae* · t. IV, s. 158 · `istota-szara-srodkowa-rdzenia-przedluzonego`
- jądro klinowate dodatkowe – *nucleus cuneatus accessorius* · t. IV, s. 158 · `jadro-klinowate-dodatkowe`
- wstęga rdzeniowa – *lemniscus spinalis* · t. IV, s. 158 · `wstega-rdzeniowa`
- część brzuszna mostu – *pars ventralis pontis* · t. IV, s. 159 · `czesc-brzuszna-mostu`
- pęczki podłużne mostu – *fasciculi longitudinales pontis* · t. IV, s. 159 · `peczki-podluzne-mostu`
- część grzbietowa mostu – *pars dorsalis pontis* · t. IV, s. 162 · `czesc-grzbietowa-mostu`
- wstęga przyśrodkowa – *lemniscus medialis* · t. IV, s. 162 · `wstega-przysrodkowa`
- ciało czworoboczne – *corpus trapezoideum* · t. IV, s. 163 · `cialo-czworoboczne`
- jądra ciała czworobocznego – *nuclei corporis trapezoidei* · t. IV, s. 163 · `jadra-ciala-czworobocznego`
- jądra oliwki górnej – *nuclei olivae superioris* · t. IV, s. 163 · `jadra-oliwki-gornej`
- jądra wstęgi bocznej – *nuclei lemnisci lateralis* · t. IV, s. 163 · `jadra-wstegi-bocznej`
- jądro przednie ciała czworobocznego – *nucleus anterior corporis trapezoidei* · t. IV, s. 163 · `jadro-przednie-ciala-czworobocznego`
- jądro tylne ciała czworobocznego – *nucleus posterior corporis trapezoidei* · t. IV, s. 163 · `jadro-tylne-ciala-czworobocznego`
- wstęga boczna – *lemniscus lateralis* · t. IV, s. 163 · `wstega-boczna`
- wstęga trójdzielna – *lemniscus trigeminalis* · t. IV, s. 163 · `wstega-trojdzielna`
- wstęgi – *lemnisci* · t. IV, s. 163 · `wstegi`
- twór siatkowaty – *formatio reticularis* · t. IV, s. 165 · `twor-siatkowaty`
- część hamująca tworu siatkowatego · t. IV, s. 169 · `czesc-hamujaca-tworu-siatkowatego`
- część torująca tworu siatkowatego · t. IV, s. 169 · `czesc-torujaca-tworu-siatkowatego`
- jądra ruchowe nerwów czaszkowych – *nuclei motorii* · t. IV, s. 171 · `jadra-ruchowe-nerwow-czaszkowych`
- jądro nerwu podjęzykowego – *nucleus nervi hypoglossi* · t. IV, s. 175 · `jadro-nerwu-podjezykowego`
- pasmo samotne – *tractus solitarius* · t. IV, s. 178 · `pasmo-samotne`
- jądra ślimakowe – *nuclei cochleares* · t. IV, s. 179 · `jadra-slimakowe`
- jądro ślimakowe brzuszne – *nucleus cochlearis ventralis* · t. IV, s. 180 · `jadro-slimakowe-brzuszne`
- jądro ślimakowe grzbietowe – *nucleus cochlearis dorsalis* · t. IV, s. 180 · `jadro-slimakowe-grzbietowe`
- pęczek oliwkowo-ślimakowy – *fasciculus olivocochlearis* · t. IV, s. 180 · `peczek-oliwkowo-slimakowy`
- jądra przedsionkowe – *nuclei vestibulares* · t. IV, s. 181 · `jadra-przedsionkowe`
- jądro przedsionkowe boczne – *nucleus vestibularis lateralis* · t. IV, s. 181 · `jadro-przedsionkowe-boczne`
- jądro przedsionkowe dolne – *nucleus vestibularis inferior* · t. IV, s. 181 · `jadro-przedsionkowe-dolne`
- jądro przedsionkowe górne – *nucleus vestibularis superior* · t. IV, s. 181 · `jadro-przedsionkowe-gorne`
- jądro przedsionkowe przyśrodkowe – *nucleus vestibularis medialis* · t. IV, s. 181 · `jadro-przedsionkowe-przysrodkowe`
- droga przedsionkowo-siatkowa – *tractus vestibuloreticularis* · t. IV, s. 182 · `droga-przedsionkowo-siatkowa`
- droga przedsionkowo-wzgórzowa – *tractus vestibulothalamicus* · t. IV, s. 182 · `droga-przedsionkowo-wzgorzowa`
- jądro nerwu odwodzącego – *nucleus nervi abducentis* · t. IV, s. 183 · `jadro-nerwu-odwodzacego`
- jądro czuciowe główne nerwu trójdzielnego – *nucleus sensorius principalis nervi trigemini* · t. IV, s. 185 · `jadro-czuciowe-glowne-nerwu-trojdzielnego`
- jądro pasma rdzeniowego nerwu trójdzielnego – *nucleus tractus spinalis nervi trigemini* · t. IV, s. 186 · `jadro-pasma-rdzeniowego-nerwu-trojdzielnego`
- pasmo rdzeniowe nerwu trójdzielnego – *tractus spinalis nervi trigemini* · t. IV, s. 186 · `pasmo-rdzeniowe-nerwu-trojdzielnego`
- jądro pasma śródmózgowiowego nerwu trójdzielnego – *nucleus tractus mesencephalici nervi trigemini* · t. IV, s. 187 · `jadro-pasma-srodmozgowiowego-nerwu-trojdzielnego`
- odnogi mózgu – *crura cerebri* · t. IV, s. 233 · `odnogi-mozgu`
- śródmózgowie – *mesencephalon* · t. IV, s. 233 · `srodmozgowie`
- dół międzykonarowy – *fossa interpeduncularis* · t. IV, s. 234 · `dol-miedzykonarowy`
- istota dziurkowana tylna – *substantia perforata posterior* · t. IV, s. 234 · `istota-dziurkowana-tylna`
- blaszka pokrywy – *lamina tecti* · t. IV, s. 235 · `blaszka-pokrywy`
- ramię wzgórka górnego – *brachium colliculi superioris* · t. IV, s. 236 · `ramie-wzgorka-gornego`
- wzgórki dolne – *colliculi inferiores* · t. IV, s. 236 · `wzgorki-dolne`
- wzgórki górne – *colliculi superiores* · t. IV, s. 236 · `wzgorki-gorne`
- ramię wzgórka dolnego – *brachium colliculi inferioris* · t. IV, s. 237 · `ramie-wzgorka-dolnego`
- trójkąt wstęgi – *trigonum lemnisci* · t. IV, s. 237 · `trojkat-wstegi`
- wodociąg mózgu – *aqueductus cerebri* · t. IV, s. 237 · `wodociag-mozgu`
- droga korowo-jądrowa – *tractus corticonuclearis* · t. IV, s. 240 · `droga-korowo-jadrowa`
- droga korowo-siatkowa – *tractus corticoreticularis* · t. IV, s. 240 · `droga-korowo-siatkowa`
- istota czarna – *substantia nigra* · t. IV, s. 240 · `istota-czarna`
- nakrywka śródmózgowia – *tegmentum mesencephali* · t. IV, s. 240 · `nakrywka-srodmozgowia`
- istota szara środkowa śródmózgowia – *substantia grisea centralis mesencephali* · t. IV, s. 243 · `istota-szara-srodkowa-srodmozgowia`
- jądro czerwienne – *nucleus ruber* · t. IV, s. 245 · `jadro-czerwienne`
- skrzyżowanie brzuszne nakrywki – *decussatio tegmenti ventralis* · t. IV, s. 247 · `skrzyzowanie-brzuszne-nakrywki`
- konar górny móżdżku – *pedunculus cerebellaris superior* · t. IV, s. 248 · `konar-gorny-mozdzku`
- pęczek podłużny przyśrodkowy – *fasciculus longitudinalis medialis* · t. IV, s. 248 · `peczek-podluzny-przysrodkowy`
- jądro wzgórka dolnego – *nucleus colliculi inferioris* · t. IV, s. 250 · `jadro-wzgorka-dolnego`
- skrzyżowanie grzbietowe nakrywki – *decussatio tegmenti dorsalis* · t. IV, s. 253 · `skrzyzowanie-grzbietowe-nakrywki`
- jądro nerwu bloczkowego – *nucleus nervi trochlearis* · t. IV, s. 254 · `jadro-nerwu-bloczkowego`
- okolica przedpokrywowa – *regio pretectalis* · t. IV, s. 254 · `okolica-przedpokrywowa`
- jądra nerwu okoruchowego – *nuclei nervi oculomotorii* · t. IV, s. 255 · `jadra-nerwu-okoruchowego`
- jądro dodatkowe nerwu okoruchowego – *nucleus accessorius nervi oculomotorii* · t. IV, s. 257 · `jadro-dodatkowe-nerwu-okoruchowego`

### kresomózgowie: `rejestr_kresomozgowie.json` (80)

- blaszka krańcowa – *lamina terminalis* · t. IV, s. 312 · `blaszka-krancowa`
- ciało modzelowate – *corpus callosum* · t. IV, s. 312 · `cialo-modzelowate`
- kresomózgowie – *telencephalon* · t. IV, s. 312 · `kresomozgowie`
- płat ciała modzelowatego – *splenium corporis callosi* · t. IV, s. 313 · `plat-ciala-modzelowatego`
- płat ciemieniowy – *lobus parietalis* · t. IV, s. 316 · `plat-ciemieniowy`
- płat czołowy – *lobus frontalis* · t. IV, s. 316 · `plat-czolowy`
- płat potyliczny – *lobus occipitalis* · t. IV, s. 316 · `plat-potyliczny`
- płat skroniowy – *lobus temporalis* · t. IV, s. 316 · `plat-skroniowy`
- bruzda boczna mózgu – *sulcus lateralis cerebri* · t. IV, s. 317 · `bruzda-boczna-mozgu`
- bruzda ciemieniowo-potyliczna – *sulcus parietooccipitalis* · t. IV, s. 318 · `bruzda-ciemieniowo-potyliczna`
- bruzda środkowa – *sulcus centralis* · t. IV, s. 318 · `bruzda-srodkowa`
- zakręt przedśrodkowy – *gyrus precentralis* · t. IV, s. 319 · `zakret-przedsrodkowy`
- zakręt czołowy górny – *gyrus frontalis superior* · t. IV, s. 320 · `zakret-czolowy-gorny`
- zakręt zaśrodkowy – *gyrus postcentralis* · t. IV, s. 321 · `zakret-zasrodkowy`
- zakręty skroniowe poprzeczne – *gyri temporales transversi* · t. IV, s. 322 · `zakrety-skroniowe-poprzeczne`
- bruzda obręczy – *sulcus cinguli* · t. IV, s. 324 · `bruzda-obreczy`
- bruzda ostrogowa – *sulcus calcarinus* · t. IV, s. 325 · `bruzda-ostrogowa`
- klinek – *cuneus* · t. IV, s. 326 · `klinek`
- płacik okołośrodkowy – *lobulus paracentralis* · t. IV, s. 326 · `placik-okolosrodkowy`
- przedklinek – *precuneus* · t. IV, s. 326 · `przedklinek`
- zakręt hipokampa – *gyrus parahippocampalis* · t. IV, s. 327 · `zakret-hipokampa`
- zakręt prosty – *gyrus rectus* · t. IV, s. 330 · `zakret-prosty`
- wyspa – *insula* · t. IV, s. 331 · `wyspa`
- komora boczna – *ventriculus lateralis* · t. IV, s. 332 · `komora-boczna`
- część środkowa komory bocznej – *pars centralis ventriculi lateralis* · t. IV, s. 334 · `czesc-srodkowa-komory-bocznej`
- róg przedni komory bocznej – *cornu anterius ventriculi lateralis* · t. IV, s. 334 · `rog-przedni-komory-bocznej`
- splot naczyniówkowy komory bocznej – *plexus choroideus ventriculi lateralis* · t. IV, s. 335 · `splot-naczyniowkowy-komory-bocznej`
- szczelina naczyniówkowa – *fissura choroidea* · t. IV, s. 338 · `szczelina-naczyniowkowa`
- róg dolny komory bocznej – *cornu inferius ventriculi lateralis* · t. IV, s. 340 · `rog-dolny-komory-bocznej`
- hipokamp – *hippocampus* · t. IV, s. 341 · `hipokamp`
- róg tylny komory bocznej – *cornu posterius ventriculi lateralis* · t. IV, s. 341 · `rog-tylny-komory-bocznej`
- kora mózgu – *cortex cerebri* · t. IV, s. 342 · `kora-mozgu`
- kora węchowa · t. IV, s. 353 · `kora-wechowa`
- kora przedruchowa · t. IV, s. 355 · `kora-przedruchowa`
- kora ruchowa · t. IV, s. 355 · `kora-ruchowa`
- pierwotna kora ruchowa · t. IV, s. 355 · `pierwotna-kora-ruchowa`
- kora czuciowa · t. IV, s. 356 · `kora-czuciowa`
- ośrodek ruchowy mowy · t. IV, s. 356 · `osrodek-ruchowy-mowy`
- kora wzrokowa · t. IV, s. 357 · `kora-wzrokowa`
- kora słuchowa · t. IV, s. 358 · `kora-sluchowa`
- kora smakowa · t. IV, s. 358 · `kora-smakowa`
- korowe zakończenie drogi z narządu równowagi · t. IV, s. 358 · `korowe-zakonczenie-drogi-z-narzadu-rownowagi`
- ośrodek czuciowy mowy · t. IV, s. 359 · `osrodek-czuciowy-mowy`
- komórki mitralne · t. IV, s. 361 · `komorki-mitralne`
- komórki pędzelkowate · t. IV, s. 361 · `komorki-pedzelkowate`
- opuszka węchowa – *bulbus olfactorius* · t. IV, s. 361 · `opuszka-wechowa`
- istota dziurkowana przednia – *substantia perforata anterior* · t. IV, s. 365 · `istota-dziurkowana-przednia`
- pasmo węchowe – *tractus olfactorius* · t. IV, s. 365 · `pasmo-wechowe`
- prążek węchowy boczny – *stria olfactoria lateralis* · t. IV, s. 365 · `prazek-wechowy-boczny`
- prążek węchowy pośredni – *stria olfactoria intermedia* · t. IV, s. 365 · `prazek-wechowy-posredni`
- prążek węchowy przyśrodkowy – *stria olfactoria medialis* · t. IV, s. 365 · `prazek-wechowy-przysrodkowy`
- trójkąt węchowy – *trigonum olfactorium* · t. IV, s. 365 · `trojkat-wechowy`
- pierwotna kora węchowa · t. IV, s. 366 · `pierwotna-kora-wechowa`
- zakręt okalający – *gyrus ambiens* · t. IV, s. 366 · `zakret-okalajacy`
- zakręt półksiężycowaty – *gyrus semilunaris* · t. IV, s. 366 · `zakret-polksiezycowaty`
- przegroda przezroczysta – *septum pellucidum* · t. IV, s. 367 · `przegroda-przezroczysta`
- pole śródwęchowe – *area entorhinalis* · t. IV, s. 374 · `pole-srodwechowe`
- jądro ogoniaste – *nucleus caudatus* · t. IV, s. 379 · `jadro-ogoniaste`
- jądro soczewkowate – *nucleus lentiformis* · t. IV, s. 380 · `jadro-soczewkowate`
- gałka blada – *globus pallidus* · t. IV, s. 382 · `galka-blada`
- prążkowie – *striatum* · t. IV, s. 382 · `prazkowie`
- pęczek niskowzgórzowy – *fasciculus subthalamicus* · t. IV, s. 383 · `peczek-niskowzgorzowy`
- pętla soczewkowa – *ansa lenticularis* · t. IV, s. 383 · `petla-soczewkowa`
- włókna korowo-prążkowiowe – *tractus corticostriatalis* · t. IV, s. 383 · `wlokna-korowo-prazkowiowe`
- układ pozapiramidowy · t. IV, s. 384 · `uklad-pozapiramidowy`
- ciało migdałowate – *corpus amygdaloideum* · t. IV, s. 386 · `cialo-migdalowate`
- jądro korowe ciała migdałowatego – *nucleus corticalis amygdalae* · t. IV, s. 387 · `jadro-korowe-ciala-migdalowatego`
- kolano torebki wewnętrznej – *genu capsulae internae* · t. IV, s. 388 · `kolano-torebki-wewnetrznej`
- odnoga tylna torebki wewnętrznej – *crus posterius capsulae internae* · t. IV, s. 388 · `odnoga-tylna-torebki-wewnetrznej`
- torebka wewnętrzna – *capsula interna* · t. IV, s. 388 · `torebka-wewnetrzna`
- wieniec promienisty – *corona radiata* · t. IV, s. 388 · `wieniec-promienisty`
- część podsoczewkowa torebki wewnętrznej – *pars sublentiformis capsulae internae* · t. IV, s. 389 · `czesc-podsoczewkowa-torebki-wewnetrznej`
- część zasoczewkowa torebki wewnętrznej – *pars retrolentiformis capsulae internae* · t. IV, s. 389 · `czesc-zasoczewkowa-torebki-wewnetrznej`
- włókna rzutowe · t. IV, s. 390 · `wlokna-rzutowe`
- połączenia kory z istotą czarną – *tractus corticonigralis* · t. IV, s. 392 · `polaczenia-kory-z-istota-czarna`
- połączenia kory z jądrem czerwiennym – *tractus corticorubralis* · t. IV, s. 392 · `polaczenia-kory-z-jadrem-czerwiennym`
- połączenia kory z gałką bladą – *tractus corticopallidalis* · t. IV, s. 393 · `polaczenia-kory-z-galka-blada`
- włókna spoidłowe · t. IV, s. 394 · `wlokna-spoidlowe`
- włókna kojarzeniowe · t. IV, s. 396 · `wlokna-kojarzeniowe`
- wtórna kora węchowa · t. IV, s. 412 · `wtorna-kora-wechowa`

### międzymózgowie: `rejestr_miedzymozgowie.json` (32)

- szypuła przysadki · t. V (dawne wydanie), s. 59 · `szypula-przysadki`
- podwzgórze – *hypothalamus* · t. IV, s. 260 · `podwzgorze`
- wzgórze – *thalamus* · t. IV, s. 260 · `wzgorze`
- międzymózgowie – *diencephalon* · t. IV, s. 263 · `miedzymozgowie`
- ciała suteczkowate – *corpora mamillaria* · t. IV, s. 264 · `ciala-suteczkowate`
- guz popielaty – *tuber cinereum* · t. IV, s. 264 · `guz-popielaty`
- przysadka – *hypophysis* · t. IV, s. 265 · `przysadka`
- ciało kolankowate boczne – *corpus geniculatum laterale* · t. IV, s. 267 · `cialo-kolankowate-boczne`
- ciało kolankowate przyśrodkowe – *corpus geniculatum mediale* · t. IV, s. 267 · `cialo-kolankowate-przysrodkowe`
- korzeń boczny pasma wzrokowego – *radix lateralis tractus optici* · t. IV, s. 267 · `korzen-boczny-pasma-wzrokowego`
- korzeń przyśrodkowy pasma wzrokowego – *radix medialis tractus optici* · t. IV, s. 267 · `korzen-przysrodkowy-pasma-wzrokowego`
- komora trzecia – *ventriculus tertius* · t. IV, s. 268 · `komora-trzecia`
- otwór międzykomorowy – *foramen interventriculare* · t. IV, s. 268 · `otwor-miedzykomorowy`
- szyszynka – *corpus pineale* · t. IV, s. 268 · `szyszynka`
- zachyłek trójkątny – *recessus triangularis* · t. IV, s. 270 · `zachylek-trojkatny`
- splot naczyniówkowy komory trzeciej – *plexus choroideus ventriculi tertii* · t. IV, s. 271 · `splot-naczyniowkowy-komory-trzeciej`
- tkanka naczyniówkowa komory trzeciej – *tela choroidea ventriculi tertii* · t. IV, s. 271 · `tkanka-naczyniowkowa-komory-trzeciej`
- zachyłek lejka – *recessus infundibuli* · t. IV, s. 271 · `zachylek-lejka`
- zachyłek nadszyszynkowy – *recessus suprapinealis* · t. IV, s. 271 · `zachylek-nadszyszynkowy`
- zachyłek szyszynkowy – *recessus pinealis* · t. IV, s. 271 · `zachylek-szyszynkowy`
- zachyłek wzrokowy – *recessus opticus* · t. IV, s. 271 · `zachylek-wzrokowy`
- jądro brzuszne przednie – *nucleus ventralis anterior* · t. IV, s. 277 · `jadro-brzuszne-przednie`
- jądro brzuszne tylno-boczne – *nucleus ventralis posterolateralis* · t. IV, s. 279 · `jadro-brzuszne-tylno-boczne`
- jądro brzuszne tylno-przyśrodkowe – *nucleus ventralis posteromedialis* · t. IV, s. 279 · `jadro-brzuszne-tylno-przysrodkowe`
- jądro ciała kolankowatego przyśrodkowego – *nucleus corporis geniculati medialis* · t. IV, s. 280 · `jadro-ciala-kolankowatego-przysrodkowego`
- jądro główne ciała kolankowatego bocznego · t. IV, s. 281 · `jadro-glowne-ciala-kolankowatego-bocznego`
- konar wzgórza górny – *pedunculus thalami superior* · t. IV, s. 283 · `konar-wzgorza-gorny`
- jądro skrzyżowania – *nucleus suprachiasmaticus* · t. IV, s. 287 · `jadro-skrzyzowania`
- połączenia podwzgórzowo-rdzeniowe · t. IV, s. 293 · `polaczenia-podwzgorzowo-rdzeniowe`
- jądro niskowzgórzowe – *nucleus subthalamicus* · t. IV, s. 296 · `jadro-niskowzgorzowe`
- droga korowo-niskowzgórzowa – *tractus corticosubthalamicus* · t. IV, s. 297 · `droga-korowo-niskowzgorzowa`
- jądro łukowate dodatkowe – *nucleus arcuatus accessorius* · t. IV, s. 411 · `jadro-lukowate-dodatkowe`

### rdzeń kręgowy i pojęcia ogólne: `rejestr_rdzen.json` (21)

- istota biała – *substantia alba* · t. IV, s. 20 · `istota-biala`
- droga nerwowa – *tractus nervosus* · t. IV, s. 21 · `droga-nerwowa`
- nić końcowa – *filum terminale* · t. IV, s. 58 · `nic-koncowa`
- rdzeń kręgowy – *medulla spinalis* · t. IV, s. 58 · `rdzen-kregowy`
- stożek rdzeniowy – *conus medullaris* · t. IV, s. 58 · `stozek-rdzeniowy`
- szczelina pośrodkowa przednia rdzenia kręgowego – *fissura mediana anterior medullae spinalis* · t. IV, s. 62 · `szczelina-posrodkowa-przednia-rdzenia-kregowego`
- sznur przedni – *funiculus anterior* · t. IV, s. 63 · `sznur-przedni`
- sznur tylny – *funiculus posterior* · t. IV, s. 64 · `sznur-tylny`
- kanał środkowy rdzenia kręgowego – *canalis centralis medullae spinalis* · t. IV, s. 68 · `kanal-srodkowy-rdzenia-kregowego`
- istota pośrednia środkowa – *substantia intermedia centralis* · t. IV, s. 69 · `istota-posrednia-srodkowa`
- istota szara – *substantia grisea* · t. IV, s. 69 · `istota-szara`
- istota szara pośrednia – *substantia grisea intermedia* · t. IV, s. 69 · `istota-szara-posrednia`
- róg przedni rdzenia kręgowego – *cornu anterius medullae spinalis* · t. IV, s. 69 · `rog-przedni-rdzenia-kregowego`
- róg tylny rdzenia kręgowego – *cornu posterius medullae spinalis* · t. IV, s. 69 · `rog-tylny-rdzenia-kregowego`
- istota galaretowata – *substantia gelatinosa* · t. IV, s. 70 · `istota-galaretowata`
- droga grzbietowo-boczna – *tractus dorsolateralis* · t. IV, s. 71 · `droga-grzbietowo-boczna`
- spoidło białe – *commissura alba* · t. IV, s. 71 · `spoidlo-biale`
- jądra ruchowe – *nuclei motorii* · t. IV, s. 76 · `jadra-ruchowe`
- jądro piersiowe – *nucleus thoracicus* · t. IV, s. 79 · `jadro-piersiowe`
- pęczki własne – *fasciculi proprii* · t. IV, s. 90 · `peczki-wlasne`
- jądro szyjne boczne – *nucleus cervicalis lateralis* · t. IV, s. 95 · `jadro-szyjne-boczne`

### móżdżek i komora czwarta: `rejestr_mozdzek.json` (17)

- robak móżdżku – *vermis cerebelli* · t. IV, s. 194 · `robak-mozdzku`
- móżdżek – *cerebellum* · t. IV, s. 195 · `mozdzek`
- kłaczek – *flocculus* · t. IV, s. 200 · `klaczek`
- migdałek móżdżku – *tonsilla cerebelli* · t. IV, s. 200 · `migdalek-mozdzku`
- płat przedni móżdżku – *lobus anterior cerebelli* · t. IV, s. 202 · `plat-przedni-mozdzku`
- jądro zębate – *nucleus dentatus* · t. IV, s. 215 · `jadro-zebate`
- droga klinowo-móżdżkowa – *tractus cuneocerebellaris* · t. IV, s. 220 · `droga-klinowo-mozdzkowa`
- droga przedsionkowo-móżdżkowa – *tractus vestibulocerebellaris* · t. IV, s. 220 · `droga-przedsionkowo-mozdzkowa`
- droga móżdżkowo-czerwienna – *tractus cerebellorubralis* · t. IV, s. 223 · `droga-mozdzkowo-czerwienna`
- komora czwarta – *ventriculus quartus* · t. IV, s. 225 · `komora-czwarta`
- tkanka naczyniówkowa komory czwartej – *tela choroidea ventriculi quarti* · t. IV, s. 227 · `tkanka-naczyniowkowa-komory-czwartej`
- zasłona rdzeniowa górna – *velum medullare superius* · t. IV, s. 227 · `zaslona-rdzeniowa-gorna`
- otwór pośrodkowy komory czwartej – *apertura mediana ventriculi quarti* · t. IV, s. 228 · `otwor-posrodkowy-komory-czwartej`
- otwory boczne komory czwartej – *aperturae laterales ventriculi quarti* · t. IV, s. 228 · `otwory-boczne-komory-czwartej`
- splot naczyniówkowy komory czwartej – *plexus choroideus ventriculi quarti* · t. IV, s. 228 · `splot-naczyniowkowy-komory-czwartej`
- zachyłek boczny komory czwartej – *recessus lateralis ventriculi quarti* · t. IV, s. 228 · `zachylek-boczny-komory-czwartej`
- zachyłek wierzchu – *recessus fastigii* · t. IV, s. 228 · `zachylek-wierzchu`

### narząd wzroku: `rejestr_oko.json` (7)

- siatkówka – *retina* · t. V, s. 525 · `siatkowka`
- plamka żółta – *macula lutea* · t. V, s. 526 · `plamka-zolta`
- tętnica oczna – *arteria ophthalmica* · t. V (dawne wydanie), s. 269 · `tetnica-oczna`
- fotoreceptory – *cellulae opticae coniformes et bacilliformes* · t. V, s. 526 · `fotoreceptory`
- komórki dwubiegunowe siatkówki – *neurocytus bipolaris* · t. V, s. 531 · `komorki-dwubiegunowe-siatkowki`
- komórki wzrokowo-zwojowe – *neurocytus ganglionaris* · t. V, s. 534 · `komorki-wzrokowo-zwojowe`
- pole widzenia · t. IV, s. 405 · `pole-widzenia`

### narząd przedsionkowo-ślimakowy (ucho): `rejestr_ucho.json` (5)

- grzebień bańkowy – *crista ampullaris* · t. V, s. 453 · `grzebien-bankowy`
- plamka woreczka – *macula sacculi* · t. V, s. 454 · `plamka-woreczka`
- narząd spiralny – *organum spirale* · t. V, s. 455 · `narzad-spiralny`
- plamka łagiewki – *macula utriculi* · t. V, s. 458 · `plamka-lagiewki`
- tętnica błędnika – *arteria labyrinthi* · t. V, s. 476 · `tetnica-blednika`

### czucie, smak i węch: `rejestr_smak-wech.json` (3)

- kubki smakowe – *caliculi gustatorii* · t. V, s. 375 · `kubki-smakowe`
- kłębuszki węchowe – *glomeruli olfactorii* · t. V, s. 379 · `klebuszki-wechowe`
- komórki węchowe · t. V, s. 378 · `komorki-wechowe`
