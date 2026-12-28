# Rejestr struktur: czucie, smak i węch

71 struktur z pełnym wpisem – to samo co w `rejestr_smak-wech.json`, w postaci drzewa. Podział na okolice 3D i schematy: `sceny_smak-wech.json` (tryb Zmysły). Na końcu odsyłacze (119): struktury z innych części atlasu, które pojawiają się w tych scenach. Plik tworzy `narzedzia/kontrola_rejestrow.py --popraw` – nie poprawiać ręcznie.

Jak czytać wiersz: nazwa polska – *łacińska* · strona (tom V Bochenka, jeśli nie podano innego) · p1–p4: poziom · gdzie (3D, S – schemat) · numer warstwy, włókna, segmenty rdzenia, liczba członów – jeśli są · stan bryły 3D („miejsce” – do zaznaczenia na istniejącej bryle; „nazwa zbiorcza” – podświetla swoje części, spis w polu `czesci`) · `identyfikator`. Kolejność jak w opisie.

Poziom: 1 – na całej postaci, 2 – po wejściu w okolicę, 3 – przy zbliżeniu, 4 – w największym zbliżeniu albo tylko na schemacie.

| Część | struktur |
|---|---|
| ciałka krańcowe nerwów | 36 |
| narząd smaku | 16 |
| narząd powonienia | 19 |

## ciałka krańcowe nerwów

- ciałka krańcowe nerwów – *corpuscula nervosa terminalia* · s. 362 · p2 · 3D+S · czuciowe · nazwa zbiorcza · `cialka-krancowe-nerwow`
  - narządy czucia powierzchniowego · s. 362 · p4 · S · czuciowe · nazwa zbiorcza · `narzady-czucia-powierzchniowego`
  - narządy czucia głębokiego · s. 369 · p4 · S · czuciowe · nazwa zbiorcza · `narzady-czucia-glebokiego`
    - czuciowe zakończenia nerwowe mięśni i ścięgien · s. 370 · p4 · S · czuciowe · nazwa zbiorcza · `czuciowe-zakonczenia-nerwowe-miesni-i-sciegien`
      - wrzeciona mięśniowe – *corpuscula musculonervosa* · s. 371 · p4 · S · czuciowe, ruchowe · `wrzeciona-miesniowe`
        - pochewka wrzeciona mięśniowego · s. 371 · p4 · S · `pochewka-wrzeciona-miesniowego`
        - włókna mięśniowe wrzeciona · s. 371 · p4 · S · `wlokna-miesniowe-wrzeciona`
        - zakończenia ruchowe wrzeciona · s. 371 · p4 · S · ruchowe · `zakonczenia-ruchowe-wrzeciona`
        - zakończenia czuciowe wrzeciona · s. 371 · p4 · S · czuciowe · `zakonczenia-czuciowe-wrzeciona`
      - wrzeciona ścięgien – *corpuscula neurotendinosa* · s. 373 · p4 · S · czuciowe · `wrzeciona-sciegien`
      - zakończenia czuciowe na włóknach mięśniowych · s. 370 · p4 · S · czuciowe · `zakonczenia-czuciowe-na-wloknach-miesniowych`
      - zakończenia w przejściu mięśnia w ścięgno · s. 370 · p4 · S · czuciowe · `zakonczenia-w-przejsciu-miesnia-w-sciegno`
      - zakończenia śródmięśniowe · s. 370 · p4 · S · czuciowe · `zakonczenia-srodmiesniowe`
      - zakończenia czuciowe w ścięgnach · s. 373 · p4 · S · czuciowe · `zakonczenia-czuciowe-w-sciegnach`
    - czuciowe zakończenia nerwowe w tkance łącznej · s. 373 · p4 · S · czuciowe · nazwa zbiorcza · `czuciowe-zakonczenia-nerwowe-w-tkance-lacznej`
    - czuciowe zakończenia nerwowe w torebce stawowej · s. 374 · p4 · S · czuciowe · nazwa zbiorcza · `czuciowe-zakonczenia-nerwowe-w-torebce-stawowej`
    - czuciowe zakończenia nerwowe w trzewach · s. 374 · p4 · S · czuciowe · nazwa zbiorcza · `czuciowe-zakonczenia-nerwowe-w-trzewach`
    - czuciowe zakończenia nerwowe w naczyniach krwionośnych i na pniach nerwowych · s. 374 · p4 · S · czuciowe · nazwa zbiorcza · `czuciowe-zakonczenia-nerwowe-w-naczyniach-krwionosnych-i-na-pniach-nerwowych`
      - zatoka tętnicy szyjnej – *sinus caroticus* · s. 375 · p4 · S · czuciowe · `zatoka-tetnicy-szyjnej`
      - kłębek szyjny – *glomus caroticum* · s. 375 · p4 · S · czuciowe · `klebek-szyjny`
      - ciało przyzwojowe nadsercowe – *paraganglion supracardiale* · s. 375 · p4 · S · czuciowe · `cialo-przyzwojowe-nadsercowe`
  - wolne zakończenia nerwowe · s. 364 · p3 · 3D+S · czuciowe · bryły brak · `wolne-zakonczenia-nerwowe`
  - kłębki nerwowe · s. 364 · p4 · 3D+S · czuciowe · bryły brak · `klebki-nerwowe`
  - łąkotki dotykowe – *menisci tactus* · s. 364 · p3 · 3D+S · czuciowe · bryły brak · `lakotki-dotykowe`
  - zakończenia nerwowe włosa · s. 368 · p3 · 3D+S · czuciowe · ×2 · bryły brak · `zakonczenia-nerwowe-wlosa`
  - zakończenia nerwowe otorbione – *corpuscula nervosa incapsulata* · s. 374 · p3 · 3D+S · czuciowe · nazwa zbiorcza · `zakonczenia-nerwowe-otorbione`
    - ciałka dotykowe – *corpuscula tactus* · s. 365 · p3 · 3D+S · czuciowe · bryły brak · `cialka-dotykowe`
      - torebka ciałka dotykowego · s. 365 · p4 · S · `torebka-cialka-dotykowego`
      - komórki ciałka dotykowego · s. 365 · p4 · S · `komorki-cialka-dotykowego`
    - kolby końcowe – *clavae terminales* · s. 366 · p3 · 3D+S · czuciowe · bryły brak · `kolby-koncowe`
    - ciałka nerwowe płciowe – *corpuscula nervosa genitalia* · s. 367 · p4 · S · czuciowe · `cialka-nerwowe-plciowe`
    - ciałka Ruffiniego · s. 366 · p3 · 3D+S · czuciowe · bryły brak · `cialka-ruffiniego`
    - ciałka buławkowate – *corpuscula bulboidea* · s. 367 · p4 · 3D+S · czuciowe · bryły brak · `cialka-bulawkowate`
    - ciałka blaszkowate – *corpuscula lamellosa* · s. 367 · p3 · 3D+S · czuciowe · bryły brak · `cialka-blaszkowate`
      - blaszki ciałka blaszkowatego · s. 367 · p4 · S · `blaszki-cialka-blaszkowatego`
      - buławka ciałka blaszkowatego · s. 367 · p4 · S · czuciowe · `bulawka-cialka-blaszkowatego`

## narząd smaku

- narząd smaku – *organum gustus* · s. 375 · p2 · 3D+S · czuciowe · nazwa zbiorcza · `narzad-smaku`
  - brodawki językowe – *papillae linguales* · s. 375 · p2 · 3D+S · nazwa zbiorcza · `brodawki-jezykowe`
    - brodawki okolone – *papillae vallatae* · s. 375 · p2 · 3D+S · smakowe · bryła jest · `brodawki-okolone`
      - rowek brodawki okolonej · s. 375 · p4 · 3D+S · bryła częściowa · `rowek-brodawki-okolonej`
    - brodawki liściaste – *papillae foliatae* · s. 375 · p3 · 3D+S · smakowe · bryła jest · `brodawki-lisciaste`
    - brodawki grzybowate – *papillae fungiformes* · s. 376 · p3 · 3D+S · smakowe · bryła jest · `brodawki-grzybowate`
    - brodawki nitkowate – *papillae filiformes* · t. III (dawne wydanie), s. 106 · p3 · 3D+S · czuciowe · bryła jest · `brodawki-nitkowate`
  - gruczoły surowicze języka · s. 376 · p4 · S · `gruczoly-surowicze-jezyka`
  - splot nerwowy pod brodawkami · s. 376 · p4 · S · smakowe · `splot-nerwowy-pod-brodawkami`
  - kubki smakowe – *caliculi gustatorii* · s. 375 · p4 · 3D+S · smakowe · bryły brak · `kubki-smakowe`
    - otworek smakowy – *porus gustatorius* · s. 375 · p4 · S · `otworek-smakowy`
    - komórki smakowe · s. 375 · p4 · S · smakowe · `komorki-smakowe`
      - pręciki smakowe · s. 375 · p4 · S · `preciki-smakowe`
    - komórki podstawne kubka smakowego · s. 375 · p4 · S · `komorki-podstawne-kubka-smakowego`
    - włókna śródkubkowe – *fibrae intragemmales* · s. 376 · p4 · S · smakowe · `wlokna-srodkubkowe`
    - włókna międzykubkowe – *fibrae intergemmales* · s. 376 · p4 · S · czuciowe · `wlokna-miedzykubkowe`

## narząd powonienia

- narząd powonienia – *organum olfactus* · s. 377 · p2 · 3D+S · czuciowe · nazwa zbiorcza · `narzad-powonienia`
  - okolica oddechowa błony śluzowej nosa – *regio respiratoria* · s. 378 · p3 · 3D+S · bryła jest · `okolica-oddechowa-blony-sluzowej-nosa`
  - warstwa śluzu okolicy węchowej · s. 379 · p4 · S · warstwa 1 · `warstwa-sluzu-okolicy-wechowej`
  - nabłonek węchowy · s. 378 · p4 · S · warstwa 2 · węchowe · nazwa zbiorcza · `nablonek-wechowy`
    - komórki węchowe · s. 378 · p4 · S · węchowe · `komorki-wechowe`
      - włoski węchowe · s. 379 · p4 · S · `wloski-wechowe`
      - pęcherzyk węchowy · s. 379 · p4 · S · `pecherzyk-wechowy`
      - wypustka obwodowa komórki węchowej · s. 379 · p4 · S · `wypustka-obwodowa-komorki-wechowej`
      - wypustka dośrodkowa komórki węchowej · s. 379 · p4 · S · `wypustka-dosrodkowa-komorki-wechowej`
    - komórki podporowe nabłonka węchowego · s. 379 · p4 · S · `komorki-podporowe-nablonka-wechowego`
    - komórki podstawne nabłonka węchowego · s. 379 · p4 · S · `komorki-podstawne-nablonka-wechowego`
    - błona graniczna nabłonka węchowego – *membrana limitans* · s. 380 · p4 · S · `blona-graniczna-nablonka-wechowego`
  - błona podstawna nabłonka węchowego · s. 379 · p4 · S · warstwa 3 · `blona-podstawna-nablonka-wechowego`
  - blaszka właściwa okolicy węchowej · s. 380 · p4 · S · warstwa 4 · `blaszka-wlasciwa-okolicy-wechowej`
    - gruczoły węchowe – *glandulae olfactoriae* · s. 380 · p4 · S · `gruczoly-wechowe`
    - sploty żylne okolicy węchowej · s. 380 · p4 · S · `sploty-zylne-okolicy-wechowej`
    - naczynia chłonne okolicy węchowej · s. 380 · p4 · S · `naczynia-chlonne-okolicy-wechowej`
  - kłębuszki węchowe – *glomeruli olfactorii* · s. 379 · p4 · S · węchowe · `klebuszki-wechowe`
  - narząd lemieszowo-nosowy – *organum vomeronasale* · s. 380 · p4 · 3D+S · bryła jest · `narzad-lemieszowo-nosowy`

## Odsyłacze

Pełny wpis jest w rejestrze podanym w nagłówku.

### obwodowy układ nerwowy: `rejestr_obwodowy.json` (55)

- zwój rdzeniowy – *ganglion spinale* · t. V, s. 10 · `zwoj-rdzeniowy`
- nerw błędny – *nervus vagus* · t. V, s. 161 · `nerw-bledny`
- nerw językowo-gardłowy – *nervus glossopharyngeus* · t. V, s. 161 · `nerw-jezykowo-gardlowy`
- nerw podjęzykowy – *nervus hypoglossus* · t. V, s. 161 · `nerw-podjezykowy`
- nerw wzrokowy – *nervus opticus* · t. V, s. 161 · `nerw-wzrokowy`
- nerwy węchowe – *nervi olfactorii* · t. V, s. 161 · `nerwy-wechowe`
- blaszka sitowa – *lamina cribrosa* · t. V, s. 166 · `blaszka-sitowa`
- okolica węchowa błony śluzowej nosa – *regio olfactoria* · t. V, s. 377 · `okolica-wechowa-blony-sluzowej-nosa`
- zwój spiralny – *ganglion spirale* · t. V, s. 170 · `zwoj-spiralny`
- gałąź nosowa zewnętrzna – *ramus nasalis externus* · t. V, s. 188 · `galaz-nosowa-zewnetrzna`
- gałęzie nosowe przednie boczne – *rami nasales anteriores laterales* · t. V, s. 188 · `galezie-nosowe-przednie-boczne`
- gałęzie nosowe przednie przyśrodkowe – *rami nasales anteriores mediales* · t. V, s. 188 · `galezie-nosowe-przednie-przysrodkowe`
- gałęzie nosowe wewnętrzne nerwu sitowego przedniego – *rami nasales interni nervi ethmoidalis anterioris* · t. V, s. 188 · `galezie-nosowe-wewnetrzne-nerwu-sitowego-przedniego`
- nerw sitowy przedni – *nervus ethmoidalis anterior* · t. V, s. 188 · `nerw-sitowy-przedni`
- nerw sitowy tylny – *nervus ethmoidalis posterior* · t. V, s. 188 · `nerw-sitowy-tylny`
- otwory sitowe · t. V, s. 188 · `otwory-sitowe`
- nerw podoczodołowy – *nervus infraorbitalis* · t. V, s. 191 · `nerw-podoczodolowy`
- gałęzie dziąsłowe górne – *rami gingivales superiores* · t. V, s. 193 · `galezie-dziaslowe-gorne`
- gałęzie nosowe wewnętrzne nerwu podoczodołowego – *rami nasales interni nervi infraorbitalis* · t. V, s. 193 · `galezie-nosowe-wewnetrzne-nerwu-podoczodolowego`
- gałęzie nosowe zewnętrzne nerwu podoczodołowego – *rami nasales externi nervi infraorbitalis* · t. V, s. 193 · `galezie-nosowe-zewnetrzne-nerwu-podoczodolowego`
- gałęzie zębodołowe górne przednie – *rami alveolares superiores anteriores* · t. V, s. 193 · `galezie-zebodolowe-gorne-przednie`
- zwój skrzydłowo-podniebienny – *ganglion pterygopalatinum* · t. V, s. 193 · `zwoj-skrzydlowo-podniebienny`
- gałęzie nosowe tylne – *rami nasales posteriores* · t. V, s. 195 · `galezie-nosowe-tylne`
- gałęzie nosowe tylne górne boczne – *rami nasales posteriores superiores laterales* · t. V, s. 195 · `galezie-nosowe-tylne-gorne-boczne`
- nerw kanału skrzydłowego – *nervus canalis pterygoidei* · t. V, s. 195 · `nerw-kanalu-skrzydlowego`
- otwór klinowo-podniebienny · t. V, s. 195 · `otwor-klinowo-podniebienny`
- gałąź gardłowa zwoju skrzydłowo-podniebiennego – *ramus pharyngeus ganglii pterygopalatini* · t. V, s. 196 · `galaz-gardlowa-zwoju-skrzydlowo-podniebiennego`
- gałęzie nosowe tylne dolne boczne – *rami nasales posteriores inferiores laterales* · t. V, s. 196 · `galezie-nosowe-tylne-dolne-boczne`
- gałęzie nosowe tylne górne przyśrodkowe – *rami nasales posteriores superiores mediales* · t. V, s. 196 · `galezie-nosowe-tylne-gorne-przysrodkowe`
- gałęzie oczodołowe zwoju skrzydłowo-podniebiennego – *rami orbitales ganglii pterygopalatini* · t. V, s. 196 · `galezie-oczodolowe-zwoju-skrzydlowo-podniebiennego`
- kanał przysieczny · t. V, s. 196 · `kanal-przysieczny`
- nerw nosowo-podniebienny – *nervus nasopalatinus* · t. V, s. 196 · `nerw-nosowo-podniebienny`
- nerw podniebienny większy – *nervus palatinus major* · t. V, s. 196 · `nerw-podniebienny-wiekszy`
- nerw przysieczny – *nervus incisivus* · t. V, s. 196 · `nerw-przysieczny`
- nerwy podniebienne – *nervi palatini* · t. V, s. 196 · `nerwy-podniebienne`
- nerwy podniebienne mniejsze – *nervi palatini minores* · t. V, s. 196 · `nerwy-podniebienne-mniejsze`
- otwór podniebienny większy · t. V, s. 196 · `otwor-podniebienny-wiekszy`
- nerw językowy – *nervus lingualis* · t. V, s. 200 · `nerw-jezykowy`
- gałęzie językowe nerwu językowego – *rami linguales nervi lingualis* · t. V, s. 202 · `galezie-jezykowe-nerwu-jezykowego`
- zwój podżuchwowy – *ganglion submandibulare* · t. V, s. 202 · `zwoj-podzuchwowy`
- gałęzie gruczołowe – *rami glandulares* · t. V, s. 203 · `galezie-gruczolowe`
- zwój kolanka – *ganglion geniculi* · t. V, s. 212 · `zwoj-kolanka`
- nerw pośredni – *nervus intermedius* · t. V, s. 213 · `nerw-posredni`
- struna bębenkowa – *chorda tympani* · t. V, s. 216 · `struna-bebenkowa`
- zwój dolny nerwu językowo-gardłowego – *ganglion inferius nervi glossopharyngei* · t. V, s. 221 · `zwoj-dolny-nerwu-jezykowo-gardlowego`
- gałąź zatoki tętnicy szyjnej – *ramus sinus carotici* · t. V, s. 224 · `galaz-zatoki-tetnicy-szyjnej`
- gałęzie językowe nerwu językowo-gardłowego – *rami linguales nervi glossopharyngei* · t. V, s. 225 · `galezie-jezykowe-nerwu-jezykowo-gardlowego`
- zwój dolny nerwu błędnego – *ganglion inferius nervi vagi* · t. V, s. 227 · `zwoj-dolny-nerwu-blednego`
- nerw krtaniowy górny – *nervus laryngeus superior* · t. V, s. 230 · `nerw-krtaniowy-gorny`
- gałąź wewnętrzna nerwu krtaniowego górnego – *ramus internus nervi laryngei superioris* · t. V, s. 233 · `galaz-wewnetrzna-nerwu-krtaniowego-gornego`
- gałęzie nagłośniowe – *rami epiglottici* · t. V, s. 233 · `galezie-naglosniowe`
- gałąź łącząca nerwu podjęzykowego z nerwem językowym – *ramus communicans nervi hypoglossi cum nervo linguali* · t. V, s. 241 · `galaz-laczaca-nerwu-podjezykowego-z-nerwem-jezykowym`
- gałęzie językowe nerwu podjęzykowego – *rami linguales nervi hypoglossi* · t. V, s. 241 · `galezie-jezykowe-nerwu-podjezykowego`
- pień współczulny – *truncus sympathicus* · t. V, s. 256 · `pien-wspolczulny`
- sploty okołotętnicze – *plexus periarteriales* · t. V, s. 261 · `sploty-okolotetnicze`

### pień mózgu: `rejestr_pien.json` (1)

- jądro pasma samotnego – *nucleus tractus solitarii* · t. IV, s. 177 · `jadro-pasma-samotnego`

### kresomózgowie: `rejestr_kresomozgowie.json` (2)

- opuszka węchowa – *bulbus olfactorius* · t. IV, s. 361 · `opuszka-wechowa`
- komórki mitralne · t. IV, s. 361 · `komorki-mitralne`

### drogi nerwowe, naczynia, opony i płyn: `rejestr_drogi-opony.json` (3)

- droga smakowa · t. IV, s. 411 · `droga-smakowa`
- tętnica szyjna wewnętrzna – *arteria carotis interna* · t. IV, s. 423 · `tetnica-szyjna-wewnetrzna`
- jama podpajęczynówkowa – *cavum subarachnoideale* · t. IV, s. 447 · `jama-podpajeczynowkowa`

### rdzeń kręgowy i pojęcia ogólne: `rejestr_rdzen.json` (3)

- neuron dośrodkowy · t. IV, s. 2 · `neuron-dosrodkowy`
- komórki ruchowe gamma · t. IV, s. 76 · `komorki-ruchowe-gamma`
- pętla gamma · t. IV, s. 84 · `petla-gamma`

### narząd wzroku: `rejestr_oko.json` (3)

- fotoreceptory – *cellulae opticae coniformes et bacilliformes* · t. V, s. 526 · `fotoreceptory`
- komórki dwubiegunowe siatkówki – *neurocytus bipolaris* · t. V, s. 531 · `komorki-dwubiegunowe-siatkowki`
- komórki wzrokowo-zwojowe – *neurocytus ganglionaris* · t. V, s. 534 · `komorki-wzrokowo-zwojowe`

### narząd przedsionkowo-ślimakowy (ucho): `rejestr_ucho.json` (1)

- komórki włoskowate wewnętrzne – *cellulae sensoriepitheliales pilosae internae* · t. V, s. 467 · `komorki-wloskowate-wewnetrzne`

### powłoka wspólna (skóra i jej przydatki): `rejestr_skora.json` (51)

- gruczoły skóry – *glandulae cutis* · t. V, s. 302 · `gruczoly-skory`
- naskórek – *epidermis* · t. V, s. 302 · `naskorek`
- powłoka wspólna – *integumentum commune* · t. V, s. 302 · `powloka-wspolna`
- przydatki skóry – *adnexa cutis* · t. V, s. 302 · `przydatki-skory`
- skóra – *cutis* · t. V, s. 302 · `skora`
- skóra właściwa – *corium* · t. V, s. 302 · `skora-wlasciwa`
- tkanka podskórna – *tela subcutanea* · t. V, s. 302 · `tkanka-podskorna`
- włosy – *pili* · t. V, s. 302 · `wlosy`
- troczki skóry – *retinacula cutis* · t. V, s. 307 · `troczki-skory`
- bruzdy międzybrodawkowe – *sulci interpapillares* · t. V, s. 308 · `bruzdy-miedzybrodawkowe`
- grzebienie skóry – *cristae cutis* · t. V, s. 308 · `grzebienie-skory`
- sople naskórkowe · t. V, s. 319 · `sople-naskorkowe`
- warstwa jasna – *stratum lucidum* · t. V, s. 319 · `warstwa-jasna`
- warstwa kolczysta – *stratum spinosum* · t. V, s. 319 · `warstwa-kolczysta`
- warstwa podstawna – *stratum basale* · t. V, s. 319 · `warstwa-podstawna`
- warstwa ziarnista – *stratum granulosum* · t. V, s. 319 · `warstwa-ziarnista`
- warstwa zrogowaciała – *stratum corneum* · t. V, s. 319 · `warstwa-zrogowaciala`
- brodawki skóry – *papillae cutis* · t. V, s. 323 · `brodawki-skory`
- warstwa brodawkowa – *stratum papillare* · t. V, s. 324 · `warstwa-brodawkowa`
- warstwa podbrodawkowa – *stratum subpapillare* · t. V, s. 324 · `warstwa-podbrodawkowa`
- warstwa siateczkowata – *stratum reticulare* · t. V, s. 324 · `warstwa-siateczkowata`
- powięź powierzchowna – *fascia superficialis* · t. V, s. 328 · `powiez-powierzchowna`
- podściółka tłuszczowa – *panniculus adiposus* · t. V, s. 329 · `podsciolka-tluszczowa`
- ciało gruczołu potowego – *corpus glandulae sudoriferae* · t. V, s. 331 · `cialo-gruczolu-potowego`
- gruczoły potowe – *glandulae sudoriferae* · t. V, s. 331 · `gruczoly-potowe`
- przewód potowy – *ductus sudoriferus* · t. V, s. 331 · `przewod-potowy`
- otwór potowy – *porus sudoriferus* · t. V, s. 332 · `otwor-potowy`
- gruczoły łojowe – *glandulae sebaceae* · t. V, s. 335 · `gruczoly-lojowe`
- naczynia skóry · t. V, s. 343 · `naczynia-skory`
- sieci tętnicze skóry · t. V, s. 343 · `sieci-tetnicze-skory`
- tętnicza sieć powięziowa – *rete arteriosum fasciale* · t. V, s. 343 · `tetnicza-siec-powieziowa`
- tętnicza sieć skórna – *rete arteriosum dermale* · t. V, s. 343 · `tetnicza-siec-skorna`
- tętnicza sieć podbrodawkowa – *rete arteriosum subpapillare* · t. V, s. 344 · `tetnicza-siec-podbrodawkowa`
- pętle naczyniowe brodawek · t. V, s. 345 · `petle-naczyniowe-brodawek`
- sieci żylne skóry · t. V, s. 345 · `sieci-zylne-skory`
- splot żylny podbrodawkowy – *plexus venosus subpapillaris* · t. V, s. 345 · `splot-zylny-podbrodawkowy`
- żylna sieć skórna – *plexus venosus dermalis* · t. V, s. 345 · `zylna-siec-skorna`
- głęboka skórna sieć naczyń limfatycznych włosowatych – *rete lymphocapillare cutis profundum* · t. V, s. 346 · `gleboka-skorna-siec-naczyn-limfatycznych-wlosowatych`
- kłębki naczyniowe skóry – *glomera cutis* · t. V, s. 346 · `klebki-naczyniowe-skory`
- naczynia chłonne skóry · t. V, s. 346 · `naczynia-chlonne-skory`
- podnaskórkowa sieć naczyń limfatycznych włosowatych – *rete lymphocapillare subepidermale* · t. V, s. 346 · `podnaskorkowa-siec-naczyn-limfatycznych-wlosowatych`
- splot limfatyczny podskórny – *plexus lymphaticus subcutaneus* · t. V, s. 346 · `splot-limfatyczny-podskorny`
- korzeń włosa – *radix pili* · t. V, s. 349 · `korzen-wlosa`
- brodawka włosa – *papilla pili* · t. V, s. 350 · `brodawka-wlosa`
- cebulka włosa – *bulbus pili* · t. V, s. 350 · `cebulka-wlosa`
- lejek mieszka włosa – *infundibulum folliculi pili* · t. V, s. 350 · `lejek-mieszka-wlosa`
- łodyga włosa – *scapus pili* · t. V, s. 350 · `lodyga-wlosa`
- mieszek włosa – *folliculus pili* · t. V, s. 350 · `mieszek-wlosa`
- mięsień przywłosowy – *musculus errector pili* · t. V, s. 352 · `miesien-przywlosowy`
- nerwy skóry · t. V, s. 362 · `nerwy-skory`
- sieć nerwowa podbrodawkowa · t. V, s. 363 · `siec-nerwowa-podbrodawkowa`
