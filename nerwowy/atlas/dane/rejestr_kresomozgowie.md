# Rejestr struktur: kresomózgowie

377 struktur – to samo co w `rejestr_kresomozgowie.json`, w postaci drzewa. Podział na okolice 3D i schematy: `sceny_kresomozgowie.json`. Na końcu 100 odsyłaczy: struktury z innych części atlasu, które pojawiają się w scenach kresomózgowia.

Jak czytać wiersz: nazwa polska – *łacińska* · strona (tom IV Bochenka) · p1–p4: poziom · gdzie (3D, S – schemat) · numer pola kory · czy jest gotowa bryła 3D („miejsce” – bruzda, brzeg, pole lub ośrodek do zaznaczenia na bryle; „nazwa zbiorcza” – podświetla swoje części, spis w polu `czesci`) · `identyfikator`. Kolejność jak w opisie.

Poziom: 1 – na całej postaci, 2 – po wejściu w okolicę, 3 – przy zbliżeniu, 4 – w największym zbliżeniu albo tylko na schemacie.

| Część | struktur |
|---|---|
| kresomózgowie | 377 |
| – kresomózgowie środkowe | 17 |
| – szczelina podłużna mózgu | 1 |
| – powierzchnia górno-boczna półkuli | 1 |
| – powierzchnia przyśrodkowa półkuli | 1 |
| – powierzchnia dolna półkuli | 1 |
| – brzeg górny półkuli | 1 |
| – brzeg dolny półkuli | 1 |
| – brzeg przyśrodkowy półkuli | 1 |
| – biegun czołowy | 1 |
| – biegun potyliczny | 1 |
| – biegun skroniowy | 1 |
| – płaty mózgu | 75 |
| – bruzdy półkul mózgu | 15 |
| – zakręty mózgu | 3 |
| – układ limbiczny | 81 |
| – kora mózgu | 74 |
| – komora boczna | 25 |
| – jądra podstawne | 40 |
| – istota biała półkul | 35 |

## kresomózgowie

- kresomózgowie – *telencephalon* · s. 312 · p1 · 3D+S · nazwa zbiorcza · `kresomozgowie`

### kresomózgowie środkowe

- kresomózgowie środkowe – *telencephalon medium* · s. 312 · p2 · 3D+S · nazwa zbiorcza · `kresomozgowie-srodkowe`
  - pole przedwzrokowe – *area preoptica* · s. 312 · p4 · 3D+S · bryła częściowa · `pole-przedwzrokowe`
  - blaszka krańcowa – *lamina terminalis* · s. 312 · p3 · 3D+S · bryła jest · `blaszka-krancowa`
  - spoidło przednie – *commissura anterior* · s. 312 · p3 · 3D+S · bryła jest · `spoidlo-przednie`
    - część przednia spoidła przedniego – *pars anterior commissurae anterioris* · s. 395 · p4 · S · `czesc-przednia-spoidla-przedniego`
    - część tylna spoidła przedniego – *pars posterior commissurae anterioris* · s. 394 · p4 · 3D+S · bryła częściowa · `czesc-tylna-spoidla-przedniego`
  - ciało modzelowate – *corpus callosum* · s. 312 · p2 · 3D+S · bryła jest · `cialo-modzelowate`
    - dziób ciała modzelowatego – *rostrum corporis callosi* · s. 313 · p3 · 3D+S · bryła częściowa · `dziob-ciala-modzelowatego`
      - blaszka dziobowa – *lamina rostralis* · s. 313 · p4 · 3D+S · bryła częściowa · `blaszka-dziobowa`
    - kolano ciała modzelowatego – *genu corporis callosi* · s. 313 · p3 · 3D+S · bryła częściowa · `kolano-ciala-modzelowatego`
    - pień ciała modzelowatego – *truncus corporis callosi* · s. 313 · p3 · 3D+S · bryła częściowa · `pien-ciala-modzelowatego`
    - płat ciała modzelowatego – *splenium corporis callosi* · s. 313 · p3 · 3D+S · bryła częściowa · `plat-ciala-modzelowatego`
    - promienistość ciała modzelowatego – *radiatio corporis callosi* · s. 312 · p3 · 3D+S · bryła częściowa · `promienistosc-ciala-modzelowatego`
      - kleszcze mniejsze – *forceps minor* · s. 395 · p4 · 3D+S · bryły brak · `kleszcze-mniejsze`
      - kleszcze większe – *forceps major* · s. 395 · p4 · 3D+S · bryły brak · `kleszcze-wieksze`
      - obicie – *tapetum* · s. 340 · p4 · 3D+S · bryły brak · `obicie`
  - spoidło sklepienia – *commissura fornicis* · s. 313 · p3 · 3D+S · bryła jest · `spoidlo-sklepienia`

## półkule mózgu

- półkule mózgu – *hemispheria cerebri* · s. 312 · p1 · 3D+S · bryła jest · `polkule-mozgu`

- szczelina podłużna mózgu – *fissura longitudinalis cerebri* · s. 314 · p2 · 3D+S · miejsce · `szczelina-podluzna-mozgu`
- powierzchnia górno-boczna półkuli – *facies superolateralis hemispherii* · s. 314 · p3 · 3D+S · miejsce · `powierzchnia-gorno-boczna-polkuli`
- powierzchnia przyśrodkowa półkuli – *facies medialis hemispherii* · s. 314 · p3 · 3D+S · miejsce · `powierzchnia-przysrodkowa-polkuli`
- powierzchnia dolna półkuli – *facies inferior hemispherii* · s. 314 · p3 · 3D+S · miejsce · `powierzchnia-dolna-polkuli`
- brzeg górny półkuli – *margo superior hemispherii* · s. 314 · p3 · 3D+S · miejsce · `brzeg-gorny-polkuli`
- brzeg dolny półkuli – *margo inferior hemispherii* · s. 314 · p3 · 3D+S · miejsce · `brzeg-dolny-polkuli`
- brzeg przyśrodkowy półkuli – *margo medialis hemispherii* · s. 314 · p3 · 3D+S · miejsce · `brzeg-przysrodkowy-polkuli`
- biegun czołowy – *polus frontalis* · s. 314 · p3 · 3D+S · miejsce · `biegun-czolowy`
- biegun potyliczny – *polus occipitalis* · s. 314 · p3 · 3D+S · miejsce · `biegun-potyliczny`
- biegun skroniowy – *polus temporalis* · s. 314 · p3 · 3D+S · miejsce · `biegun-skroniowy`
- zakręty mózgu – *gyri cerebri* · s. 398 · p2 · 3D+S · nazwa zbiorcza · `zakrety-mozgu`
  - zakręty głębokie – *gyri profundi* · s. 316 · p4 · S · `zakrety-glebokie`
  - zakręty przejściowe – *gyri transitivi* · s. 316 · p4 · S · `zakrety-przejsciowe`

### płaty mózgu

- płaty mózgu – *lobi cerebri* · s. 398 · p2 · 3D+S · nazwa zbiorcza · `platy-mozgu`

- wcięcie przedpotyliczne – *incisura preoccipitalis* · s. 318 · p3 · 3D+S · miejsce · `wciecie-przedpotyliczne`

#### płat czołowy

- płat czołowy – *lobus frontalis* · s. 316 · p2 · 3D+S · nazwa zbiorcza · `plat-czolowy`
  - bruzda przedśrodkowa – *sulcus precentralis* · s. 319 · p3 · 3D+S · miejsce · `bruzda-przedsrodkowa`
  - bruzda czołowa górna – *sulcus frontalis superior* · s. 319 · p3 · 3D+S · miejsce · `bruzda-czolowa-gorna`
  - bruzda czołowa dolna – *sulcus frontalis inferior* · s. 319 · p3 · 3D+S · miejsce · `bruzda-czolowa-dolna`
  - zakręt przedśrodkowy – *gyrus precentralis* · s. 319 · p2 · 3D+S · bryła jest · `zakret-przedsrodkowy`
  - zakręt czołowy górny – *gyrus frontalis superior* · s. 320 · p2 · 3D+S · bryła jest · `zakret-czolowy-gorny`
    - bruzda czołowa przypośrodkowa – *sulcus frontalis paramedianus* · s. 320 · p4 · S · `bruzda-czolowa-przyposrodkowa`
  - zakręt czołowy środkowy – *gyrus frontalis medius* · s. 320 · p2 · 3D+S · bryła jest · `zakret-czolowy-srodkowy`
    - bruzda czołowa środkowa – *sulcus frontalis medius* · s. 320 · p4 · S · `bruzda-czolowa-srodkowa`
  - zakręt czołowy dolny – *gyrus frontalis inferior* · s. 320 · p2 · 3D+S · bryła jest · `zakret-czolowy-dolny`
    - część oczodołowa zakrętu czołowego dolnego – *pars orbitalis gyri frontalis inferioris* · s. 320 · p3 · 3D+S · bryła jest · `czesc-oczodolowa-zakretu-czolowego-dolnego`
    - część trójkątna zakrętu czołowego dolnego – *pars triangularis gyri frontalis inferioris* · s. 320 · p3 · 3D+S · bryła jest · `czesc-trojkatna-zakretu-czolowego-dolnego`
      - bruzda promienista – *sulcus radiatus* · s. 320 · p4 · S · `bruzda-promienista`
    - część wieczkowa zakrętu czołowego dolnego – *pars opercularis gyri frontalis inferioris* · s. 320 · p3 · 3D+S · bryła jest · `czesc-wieczkowa-zakretu-czolowego-dolnego`
      - bruzda przekątna – *sulcus diagonalis* · s. 320 · p4 · S · `bruzda-przekatna`
  - zakręt czołowy przyśrodkowy – *gyrus frontalis medialis* · s. 326 · p2 · 3D+S · bryła częściowa · `zakret-czolowy-przysrodkowy`
  - płacik okołośrodkowy – *lobulus paracentralis* · s. 326 · p2 · 3D+S · bryła jest · `placik-okolosrodkowy`
    - bruzda okołośrodkowa – *sulcus paracentralis* · s. 325 · p4 · 3D+S · miejsce · `bruzda-okolosrodkowa`
  - zakręt prosty – *gyrus rectus* · s. 330 · p2 · 3D+S · bryła jest · `zakret-prosty`
  - bruzda węchowa – *sulcus olfactorius* · s. 327 · p3 · 3D+S · miejsce · `bruzda-wechowa`
  - zakręty oczodołowe – *gyri orbitales* · s. 330 · p2 · 3D+S · bryła jest · `zakrety-oczodolowe`
  - bruzdy oczodołowe – *sulci orbitales* · s. 327 · p3 · 3D+S · nazwa zbiorcza · `bruzdy-oczodolowe`
    - bruzda oczodołowa przyśrodkowa · s. 327 · p4 · S · `bruzda-oczodolowa-przysrodkowa`
    - bruzda oczodołowa boczna · s. 327 · p4 · S · `bruzda-oczodolowa-boczna`
    - bruzda oczodołowa poprzeczna – *sulcus orbitalis transversus* · s. 327 · p4 · S · `bruzda-oczodolowa-poprzeczna`

#### płat ciemieniowy

- płat ciemieniowy – *lobus parietalis* · s. 316 · p2 · 3D+S · nazwa zbiorcza · `plat-ciemieniowy`
  - bruzda zaśrodkowa – *sulcus postcentralis* · s. 320 · p3 · 3D+S · miejsce · `bruzda-zasrodkowa`
  - bruzda śródciemieniowa – *sulcus intraparietalis* · s. 321 · p3 · 3D+S · miejsce · `bruzda-srodciemieniowa`
  - zakręt zaśrodkowy – *gyrus postcentralis* · s. 321 · p2 · 3D+S · bryła jest · `zakret-zasrodkowy`
  - płacik ciemieniowy górny – *lobulus parietalis superior* · s. 321 · p2 · 3D+S · bryła jest · `placik-ciemieniowy-gorny`
  - płacik ciemieniowy dolny – *lobulus parietalis inferior* · s. 321 · p2 · 3D+S · nazwa zbiorcza · `placik-ciemieniowy-dolny`
    - bruzdy pośrednie – *sulci intermedii* · s. 321 · p4 · 3D+S · nazwa zbiorcza · `bruzdy-posrednie`
      - bruzda pośrednia pierwsza – *sulcus intermedius primus* · s. 321 · p4 · 3D+S · miejsce · `bruzda-posrednia-pierwsza`
      - bruzda pośrednia druga – *sulcus intermedius secundus* · s. 321 · p4 · S · `bruzda-posrednia-druga`
    - zakręt nadbrzeżny – *gyrus supramarginalis* · s. 322 · p2 · 3D+S · bryła jest · `zakret-nadbrzezny`
    - zakręt kątowy – *gyrus angularis* · s. 322 · p2 · 3D+S · bryła jest · `zakret-katowy`
    - zakręt ciemieniowy dolny tylny – *gyrus parietalis inferior posterior* · s. 322 · p4 · S · `zakret-ciemieniowy-dolny-tylny`
  - przedklinek – *precuneus* · s. 326 · p2 · 3D+S · bryła jest · `przedklinek`
  - bruzda podciemieniowa – *sulcus subparietalis* · s. 325 · p3 · 3D+S · miejsce · `bruzda-podciemieniowa`

#### płat skroniowy

- płat skroniowy – *lobus temporalis* · s. 316 · p2 · 3D+S · nazwa zbiorcza · `plat-skroniowy`
  - bruzda skroniowa górna – *sulcus temporalis superior* · s. 322 · p3 · 3D+S · miejsce · `bruzda-skroniowa-gorna`
  - bruzda skroniowa dolna – *sulcus temporalis inferior* · s. 322 · p3 · 3D+S · miejsce · `bruzda-skroniowa-dolna`
  - zakręt skroniowy górny – *gyrus temporalis superior* · s. 322 · p2 · 3D+S · bryła jest · `zakret-skroniowy-gorny`
  - zakręt skroniowy środkowy – *gyrus temporalis medius* · s. 323 · p2 · 3D+S · bryła jest · `zakret-skroniowy-srodkowy`
  - zakręt skroniowy dolny – *gyrus temporalis inferior* · s. 323 · p2 · 3D+S · bryła jest · `zakret-skroniowy-dolny`
  - zakręty skroniowe poprzeczne – *gyri temporales transversi* · s. 322 · p3 · 3D+S · bryła jest · `zakrety-skroniowe-poprzeczne`
    - bruzdy skroniowe poprzeczne – *sulci temporales transversi* · s. 322 · p4 · S · `bruzdy-skroniowe-poprzeczne`
  - zakręt potyliczno-skroniowy boczny – *gyrus occipitotemporalis lateralis* · s. 330 · p2 · 3D+S · bryła częściowa · `zakret-potyliczno-skroniowy-boczny`
  - bruzda potyliczno-skroniowa – *sulcus occipitotemporalis* · s. 327 · p3 · 3D+S · miejsce · `bruzda-potyliczno-skroniowa`
  - zakręt potyliczno-skroniowy przyśrodkowy – *gyrus occipitotemporalis medialis* · s. 330 · p2 · 3D+S · bryła jest · `zakret-potyliczno-skroniowy-przysrodkowy`

#### płat potyliczny

- płat potyliczny – *lobus occipitalis* · s. 316 · p2 · 3D+S · nazwa zbiorcza · `plat-potyliczny`
  - bruzda potyliczna poprzeczna – *sulcus occipitalis transversus* · s. 318 · p4 · 3D+S · miejsce · `bruzda-potyliczna-poprzeczna`
  - bruzda potyliczna górna – *sulcus occipitalis superior* · s. 323 · p4 · 3D+S · miejsce · `bruzda-potyliczna-gorna`
  - bruzda potyliczna dolna – *sulcus occipitalis inferior* · s. 323 · p4 · 3D+S · miejsce · `bruzda-potyliczna-dolna`
  - zakręt potyliczny górny – *gyrus occipitalis superior* · s. 323 · p3 · 3D+S · bryła jest · `zakret-potyliczny-gorny`
  - zakręt potyliczny środkowy – *gyrus occipitalis medius* · s. 323 · p3 · 3D+S · bryła jest · `zakret-potyliczny-srodkowy`
  - zakręt potyliczny dolny – *gyrus occipitalis inferior* · s. 323 · p3 · 3D+S · bryła jest · `zakret-potyliczny-dolny`
  - bruzda półksiężycowata – *sulcus lunatus* · s. 323 · p4 · 3D+S · miejsce · `bruzda-polksiezycowata`
  - klinek – *cuneus* · s. 326 · p2 · 3D+S · bryła jest · `klinek`
  - zakręt językowaty – *gyrus lingualis* · s. 327 · p2 · 3D+S · bryła jest · `zakret-jezykowaty`
  - bruzda ostrogowa – *sulcus calcarinus* · s. 325 · p2 · 3D+S · miejsce · `bruzda-ostrogowa`

#### wyspa

- wyspa – *insula* · s. 331 · p2 · 3D+S · bryła jest · `wyspa`
  - biegun wyspy – *polus insulae* · s. 331 · p3 · 3D+S · miejsce · `biegun-wyspy`
  - próg wyspy – *limen insulae* · s. 331 · p3 · 3D+S · bryła jest · `prog-wyspy`
  - bruzda okólna wyspy – *sulcus circularis insulae* · s. 331 · p3 · 3D+S · miejsce · `bruzda-okolna-wyspy`
  - bruzda środkowa wyspy – *sulcus centralis insulae* · s. 331 · p3 · 3D+S · miejsce · `bruzda-srodkowa-wyspy`
  - zakręty krótkie wyspy – *gyri breves insulae* · s. 331 · p3 · 3D+S · bryła jest · `zakrety-krotkie-wyspy`
  - zakręt długi wyspy – *gyrus longus insulae* · s. 331 · p3 · 3D+S · bryła jest · `zakret-dlugi-wyspy`
  - wieczka – *opercula* · s. 331 · p2 · 3D+S · nazwa zbiorcza · `wieczka`
    - wieczko czołowe – *operculum frontale* · s. 331 · p3 · 3D+S · nazwa zbiorcza · `wieczko-czolowe`
    - wieczko czołowo-ciemieniowe – *operculum frontoparietale* · s. 331 · p3 · 3D+S · nazwa zbiorcza · `wieczko-czolowo-ciemieniowe`
    - wieczko skroniowe – *operculum temporale* · s. 331 · p3 · 3D+S · nazwa zbiorcza · `wieczko-skroniowe`
  - kora wyspowa – *cortex insularis* · s. 360 · p3 · 3D+S · miejsce · `kora-wyspowa`

### bruzdy półkul mózgu

- bruzdy półkul mózgu – *sulci cerebri* · s. 398 · p2 · 3D+S · nazwa zbiorcza · `bruzdy-polkul-mozgu`
  - bruzda boczna mózgu – *sulcus lateralis cerebri* · s. 317 · p2 · 3D+S · miejsce · `bruzda-boczna-mozgu`
    - dół boczny mózgu – *fossa lateralis cerebri* · s. 318 · p4 · 3D+S · miejsce · `dol-boczny-mozgu`
    - gałąź tylna bruzdy bocznej – *ramus posterior sulci lateralis* · s. 318 · p3 · 3D+S · miejsce · `galaz-tylna-bruzdy-bocznej`
    - gałąź wstępująca bruzdy bocznej – *ramus ascendens sulci lateralis* · s. 318 · p3 · 3D+S · miejsce · `galaz-wstepujaca-bruzdy-bocznej`
    - gałąź przednia bruzdy bocznej – *ramus anterior sulci lateralis* · s. 318 · p3 · 3D+S · miejsce · `galaz-przednia-bruzdy-bocznej`
  - bruzda środkowa – *sulcus centralis* · s. 318 · p2 · 3D+S · miejsce · `bruzda-srodkowa`
  - bruzda ciemieniowo-potyliczna – *sulcus parietooccipitalis* · s. 318 · p2 · 3D+S · miejsce · `bruzda-ciemieniowo-potyliczna`
  - bruzda poboczna – *sulcus collateralis* · s. 327 · p3 · 3D+S · miejsce · `bruzda-poboczna`
    - część przednia bruzdy pobocznej – *sulcus rhinalis* · s. 330 · p4 · 3D+S · miejsce · `czesc-przednia-bruzdy-pobocznej`
  - bruzda ciała modzelowatego – *sulcus corporis callosi* · s. 323 · p3 · 3D+S · miejsce · `bruzda-ciala-modzelowatego`
  - bruzda obręczy – *sulcus cinguli* · s. 324 · p2 · 3D+S · miejsce · `bruzda-obreczy`
    - część podczołowa bruzdy obręczy – *pars subfrontalis sulci cinguli* · s. 325 · p4 · 3D+S · miejsce · `czesc-podczolowa-bruzdy-obreczy`
    - część brzeżna bruzdy obręczy – *pars marginalis sulci cinguli* · s. 325 · p3 · 3D+S · miejsce · `czesc-brzezna-bruzdy-obreczy`
  - bruzda hipokampa – *sulcus hippocampi* · s. 325 · p3 · 3D+S · miejsce · `bruzda-hipokampa`

### układ limbiczny

- układ limbiczny · s. 361 · p2 · 3D+S · nazwa zbiorcza · `uklad-limbiczny`

- sklepienie grzbietowe – *fornix dorsalis* · s. 370 · p4 · S · nazwa zbiorcza · `sklepienie-grzbietowe`
- krąg limbiczny · s. 361 · p4 · S · nazwa zbiorcza · `krag-limbiczny`
- kora czołowo-oczodołowa · s. 374 · p4 · S · `kora-czolowo-oczodolowa`
- jądro prążka krańcowego – *nucleus striae terminalis* · s. 375 · p4 · 3D+S · bryła jest · `jadro-prazka-krancowego`

#### sklepienie

- sklepienie – *fornix* · s. 313 · p2 · 3D+S · bryła jest · `sklepienie`
  - strzępek hipokampa – *fimbria hippocampi* · s. 341 · p3 · 3D+S · bryła częściowa · `strzepek-hipokampa`
  - odnoga sklepienia – *crus fornicis* · s. 340 · p3 · 3D+S · bryła częściowa · `odnoga-sklepienia`
  - trzon sklepienia – *corpus fornicis* · s. 340 · p3 · 3D+S · bryła częściowa · `trzon-sklepienia`
  - słup sklepienia – *columna fornicis* · s. 340 · p3 · 3D+S · bryła częściowa · `slup-sklepienia`
    - część wolna słupa sklepienia – *pars libera columnae fornicis* · s. 340 · p4 · 3D+S · bryła częściowa · `czesc-wolna-slupa-sklepienia`
    - część ukryta słupa sklepienia – *pars tecta columnae fornicis* · s. 340 · p4 · 3D+S · bryła częściowa · `czesc-ukryta-slupa-sklepienia`

#### węchomózgowie

- węchomózgowie – *rhinencephalon* · s. 361 · p2 · 3D+S · nazwa zbiorcza · `wechomozgowie`
  - opuszka węchowa – *bulbus olfactorius* · s. 361 · p2 · 3D+S · bryła jest · `opuszka-wechowa`
    - warstwa włóknista zewnętrzna opuszki węchowej – *stratum fibrosum externum* · s. 362 · p4 · S · `warstwa-wloknista-zewnetrzna-opuszki-wechowej`
    - warstwa kłębuszkowa opuszki węchowej – *stratum glomerulosum* · s. 362 · p4 · S · `warstwa-klebuszkowa-opuszki-wechowej`
    - warstwa drobinowa opuszki węchowej – *stratum moleculare* · s. 363 · p4 · S · `warstwa-drobinowa-opuszki-wechowej`
    - warstwa komórek nerwowych mitralnych – *stratum neurocytorum mitralium* · s. 363 · p4 · S · `warstwa-komorek-nerwowych-mitralnych`
    - warstwa ziarnista wewnętrzna opuszki węchowej – *stratum granulosum internum* · s. 363 · p4 · S · `warstwa-ziarnista-wewnetrzna-opuszki-wechowej`
    - komórki mitralne · s. 361 · p4 · S · `komorki-mitralne`
    - komórki pędzelkowate · s. 361 · p4 · S · `komorki-pedzelkowate`
    - komórki ziarniste opuszki węchowej · s. 361 · p4 · S · `komorki-ziarniste-opuszki-wechowej`
    - komórki okołokłębuszkowe opuszki węchowej · s. 361 · p4 · S · `komorki-okoloklebuszkowe-opuszki-wechowej`
  - pasmo węchowe – *tractus olfactorius* · s. 365 · p3 · 3D+S · bryła jest · `pasmo-wechowe`
    - jądro węchowe przednie – *nucleus olfactorius anterior* · s. 365 · p4 · 3D+S · bryła jest · `jadro-wechowe-przednie`
  - trójkąt węchowy – *trigonum olfactorium* · s. 365 · p3 · 3D+S · bryły brak · `trojkat-wechowy`
  - prążki węchowe – *striae olfactoriae* · s. 400 · p3 · 3D+S · nazwa zbiorcza · `prazki-wechowe`
    - prążek węchowy boczny – *stria olfactoria lateralis* · s. 365 · p4 · 3D+S · bryły brak · `prazek-wechowy-boczny`
    - prążek węchowy przyśrodkowy – *stria olfactoria medialis* · s. 365 · p4 · 3D+S · bryły brak · `prazek-wechowy-przysrodkowy`
    - prążek węchowy pośredni – *stria olfactoria intermedia* · s. 365 · p4 · 3D+S · bryły brak · `prazek-wechowy-posredni`
  - istota dziurkowana przednia – *substantia perforata anterior* · s. 365 · p3 · 3D+S · bryły brak · `istota-dziurkowana-przednia`
    - zakręt dziurkowany – *gyrus perforatus* · s. 365 · p4 · S · `zakret-dziurkowany`
    - zakręt przekątny – *gyrus diagonalis* · s. 365 · p4 · S · `zakret-przekatny`
  - zakręt półksiężycowaty – *gyrus semilunaris* · s. 366 · p4 · 3D+S · bryła częściowa · `zakret-polksiezycowaty`
    - bruzda półpierścienna – *sulcus semianularis* · s. 366 · p4 · S · `bruzda-polpierscienna`
  - zakręt okalający – *gyrus ambiens* · s. 366 · p4 · 3D+S · bryła jest · `zakret-okalajacy`

#### przegroda kresomózgowia

- przegroda kresomózgowia – *septum telencephali* · s. 367 · p2 · 3D+S · nazwa zbiorcza · `przegroda-kresomozgowia`
  - przegroda przezroczysta – *septum pellucidum* · s. 367 · p2 · 3D+S · bryła jest · `przegroda-przezroczysta`
    - brzeg górny przegrody przezroczystej · s. 367 · p4 · S · `brzeg-gorny-przegrody-przezroczystej`
    - brzeg przednio-dolny przegrody przezroczystej · s. 367 · p4 · S · `brzeg-przednio-dolny-przegrody-przezroczystej`
    - brzeg tylno-dolny przegrody przezroczystej · s. 368 · p4 · S · `brzeg-tylno-dolny-przegrody-przezroczystej`
    - blaszki przegrody przezroczystej – *laminae septi pellucidi* · s. 368 · p4 · 3D+S · bryła częściowa · `blaszki-przegrody-przezroczystej`
    - jama przegrody przezroczystej – *cavum septi pellucidi* · s. 368 · p4 · 3D+S · miejsce · `jama-przegrody-przezroczystej`
  - przegroda prawdziwa – *septum verum* · s. 367 · p3 · 3D+S · nazwa zbiorcza · `przegroda-prawdziwa`
    - zakręt przykrańcowy – *gyrus paraterminalis* · s. 368 · p3 · 3D+S · bryła częściowa · `zakret-przykrancowy`
    - jądro przyśrodkowe przegrody – *nucleus medialis septi* · s. 368 · p4 · 3D+S · bryła częściowa · `jadro-przysrodkowe-przegrody`
    - jądro boczne przegrody – *nucleus lateralis septi* · s. 368 · p4 · 3D+S · bryła częściowa · `jadro-boczne-przegrody`

#### płat limbiczny

- płat limbiczny – *lobus limbicus* · s. 368 · p2 · 3D+S · nazwa zbiorcza · `plat-limbiczny`
  - pas obwodowy płata limbicznego · s. 370 · p2 · 3D+S · nazwa zbiorcza · `pas-obwodowy-plata-limbicznego`
    - zakręt obręczy – *gyrus cinguli* · s. 326 · p2 · 3D+S · bryła jest · `zakret-obreczy`
      - cieśń zakrętu obręczy – *isthmus gyri cinguli* · s. 326 · p3 · 3D+S · bryła jest · `ciesn-zakretu-obreczy`
    - pole podspoidłowe – *area subcallosa* · s. 326 · p3 · 3D+S · bryła jest · `pole-podspoidlowe`
      - bruzda przywęchowa przednia – *sulcus parolfactorius anterior* · s. 326 · p4 · 3D+S · miejsce · `bruzda-przywechowa-przednia`
      - bruzda przywęchowa tylna – *sulcus parolfactorius posterior* · s. 324 · p4 · 3D+S · miejsce · `bruzda-przywechowa-tylna`
    - zakręt hipokampa – *gyrus parahippocampalis* · s. 327 · p2 · 3D+S · bryła jest · `zakret-hipokampa`
      - hak zakrętu hipokampa – *uncus gyri parahippocampalis* · s. 327 · p3 · 3D+S · bryła częściowa · `hak-zakretu-hipokampa`
        - rąbek haka – *limbus unci* · s. 370 · p4 · S · `rabek-haka`
        - zakręt śródrąbkowy – *gyrus intralimbicus* · s. 371 · p4 · S · `zakret-srodrabkowy`
        - zakręt hakowy – *gyrus uncinatus* · s. 371 · p4 · S · `zakret-hakowy`
      - podkładka – *subiculum* · s. 372 · p4 · S · `podkladka`
      - przedpodkładka – *presubiculum* · s. 374 · p4 · S · `przedpodkladka`
      - przypodkładka – *parasubiculum* · s. 374 · p4 · S · `przypodkladka`
      - pole śródwęchowe – *area entorhinalis* · s. 374 · p4 · 3D+S · pole 28 · miejsce · `pole-srodwechowe`
  - pas dośrodkowy płata limbicznego · s. 370 · p2 · 3D+S · nazwa zbiorcza · `pas-dosrodkowy-plata-limbicznego`
    - nawleczka szara – *indusium griseum* · s. 370 · p4 · 3D+S · bryły brak · `nawleczka-szara`
      - prążek podłużny przyśrodkowy – *stria longitudinalis medialis* · s. 370 · p4 · 3D+S · bryły brak · `prazek-podluzny-przysrodkowy`
      - prążek podłużny boczny – *stria longitudinalis lateralis* · s. 370 · p4 · 3D+S · bryły brak · `prazek-podluzny-boczny`
    - zakręt tasiemeczkowy – *gyrus fasciolaris* · s. 370 · p4 · S · `zakret-tasiemeczkowy`
      - bruzda zębato-tasiemeczkowa – *sulcus dentatofasciolaris* · s. 370 · p4 · S · `bruzda-zebato-tasiemeczkowa`
    - zakręt zębaty – *gyrus dentatus* · s. 370 · p3 · 3D+S · bryły brak · `zakret-zebaty`
      - bruzda strzępkowo-zębata – *sulcus fimbriodentatus* · s. 370 · p4 · S · `bruzda-strzepkowo-zebata`
      - pole strzępkowo-zębate – *area fimbriodentata* · s. 373 · p4 · S · `pole-strzepkowo-zebate`
      - warstwy kory zakrętu zębatego · s. 373 · p4 · S · `warstwy-kory-zakretu-zebatego`
    - zakręty Andrzeja Retziusa – *gyri Andreae Retzii* · s. 371 · p4 · S · `zakrety-andrzeja-retziusa`
    - hipokamp – *hippocampus* · s. 341 · p2 · 3D+S · bryła jest · `hipokamp`
      - stopa hipokampa – *pes hippocampi* · s. 341 · p3 · 3D+S · bryła jest · `stopa-hipokampa`
        - szpony hipokampa – *digitationes hippocampi* · s. 341 · p4 · 3D+S · bryły brak · `szpony-hipokampa`
      - koryto hipokampa – *alveus hippocampi* · s. 341 · p4 · S · `koryto-hipokampa`
      - pola hipokampa · s. 374 · p4 · S · `pola-hipokampa`
      - warstwy kory hipokampa · s. 373 · p4 · S · `warstwy-kory-hipokampa`
      - włókna przeszywające · s. 375 · p4 · S · `wlokna-przeszywajace`

### kora mózgu

- kora mózgu – *cortex cerebri* · s. 342 · p2 · 3D+S · bryła jest · `kora-mozgu`

- pola cytoarchitektoniczne · s. 351 · p4 · 3D+S · miejsce · `pola-cytoarchitektoniczne`
- pola mieloarchitektoniczne · s. 352 · p4 · S · `pola-mieloarchitektoniczne`
- pola mielogenetyczne · s. 352 · p4 · S · `pola-mielogenetyczne`
- pola glioarchitektoniczne · s. 353 · p4 · S · `pola-glioarchitektoniczne`
- pola angioarchitektoniczne · s. 353 · p4 · S · `pola-angioarchitektoniczne`
- okolica czołowa kory – *regio frontalis* · s. 352 · p4 · S · `okolica-czolowa-kory`
- okolica przedśrodkowa kory – *regio precentralis* · s. 352 · p4 · S · pole 4, 6 · `okolica-przedsrodkowa-kory`
- okolica zaśrodkowa kory – *regio postcentralis* · s. 352 · p4 · S · pole 3, 3/4, 1, 2, 43 · `okolica-zasrodkowa-kory`
- okolica ciemieniowa górna kory – *regio parietalis superior* · s. 352 · p4 · S · pole 5, 7 · `okolica-ciemieniowa-gorna-kory`
- okolica ciemieniowa dolna kory – *regio parietalis inferior* · s. 352 · p4 · S · pole 39, 40 · `okolica-ciemieniowa-dolna-kory`
- okolica skroniowa kory – *regio temporalis* · s. 352 · p4 · S · `okolica-skroniowa-kory`
- okolica potyliczna kory – *regio occipitalis* · s. 352 · p4 · S · pole 17, 18, 19 · `okolica-potyliczna-kory`
- okolica wyspowa kory – *regio insularis* · s. 352 · p4 · S · pole 13, 14 · `okolica-wyspowa-kory`
- okolica limbiczna kory – *regio limbica* · s. 352 · p4 · S · `okolica-limbiczna-kory`
- pola rzutowe · s. 353 · p3 · 3D+S · nazwa zbiorcza · `pola-rzutowe`
- pola kojarzeniowe · s. 354 · p3 · 3D+S · nazwa zbiorcza · `pola-kojarzeniowe`
  - asocjacyjna kora czołowa · s. 359 · p3 · 3D+S · miejsce · `asocjacyjna-kora-czolowa`
  - asocjacyjna kora płatów ciemieniowego, potylicznego i skroniowego · s. 359 · p4 · 3D+S · miejsce · `asocjacyjna-kora-platow-ciemieniowego-potylicznego-i-skroniowego`
- korowy ośrodek spojrzenia w bok · s. 356 · p3 · 3D+S · pole 8 · miejsce · `korowy-osrodek-spojrzenia-w-bok`
- kora słuchowa · s. 358 · p2 · 3D+S · nazwa zbiorcza · `kora-sluchowa`
  - pierwotna kora słuchowa · s. 358 · p2 · 3D+S · pole 41 · miejsce · `pierwotna-kora-sluchowa`
  - wtórne pole słuchowe · s. 359 · p3 · 3D+S · pole 22, 42 · miejsce · `wtorne-pole-sluchowe`
- kora smakowa · s. 358 · p3 · 3D+S · pole 43 · miejsce · `kora-smakowa`
- kora węchowa · s. 353 · p3 · 3D+S · nazwa zbiorcza · `kora-wechowa`
  - pierwotna kora węchowa · s. 366 · p3 · 3D+S · nazwa zbiorcza · `pierwotna-kora-wechowa`
  - wtórna kora węchowa · s. 412 · p4 · 3D+S · pole 28 · nazwa zbiorcza · `wtorna-kora-wechowa`
- ośrodek ruchowy mowy · s. 356 · p2 · 3D+S · pole 44, 45 · miejsce · `osrodek-ruchowy-mowy`
- ośrodek czuciowy mowy · s. 359 · p2 · 3D+S · miejsce · `osrodek-czuciowy-mowy`
- korowe zakończenie drogi z narządu równowagi · s. 358 · p4 · S · `korowe-zakonczenie-drogi-z-narzadu-rownowagi`

#### kora nowa

- kora nowa – *neocortex* · s. 345 · p4 · S · `kora-nowa`
  - kora homotypowa · s. 348 · p4 · S · `kora-homotypowa`
  - kora heterotypowa · s. 348 · p4 · S · nazwa zbiorcza · `kora-heterotypowa`
    - kora bezziarnista – *cortex agranularis* · s. 348 · p4 · S · `kora-bezziarnista`
    - kora ziarnista – *cortex granularis* · s. 348 · p4 · S · `kora-ziarnista`
  - kora jednoprążkowa – *cortex unistriatus* · s. 350 · p4 · S · `kora-jednoprazkowa`
  - kora dwuprążkowa – *cortex bistriatus* · s. 350 · p4 · S · `kora-dwuprazkowa`
  - kora wieloprążkowa – *cortex multistriatus* · s. 350 · p4 · S · `kora-wieloprazkowa`
  - warstwa drobinowa – *lamina molecularis* · s. 346 · p4 · S · `warstwa-drobinowa`
    - prążek warstwy drobinowej – *stria laminae molecularis* · s. 349 · p4 · S · `prazek-warstwy-drobinowej`
  - warstwa ziarnista zewnętrzna – *lamina granularis externa* · s. 346 · p4 · S · `warstwa-ziarnista-zewnetrzna`
    - prążek warstwy ziarnistej zewnętrznej – *stria laminae granularis externae* · s. 349 · p4 · S · `prazek-warstwy-ziarnistej-zewnetrznej`
  - warstwa piramidalna – *lamina pyramidalis* · s. 346 · p4 · S · `warstwa-piramidalna`
  - warstwa ziarnista wewnętrzna – *lamina granularis interna* · s. 347 · p4 · S · `warstwa-ziarnista-wewnetrzna`
    - prążek warstwy ziarnistej wewnętrznej – *stria laminae granularis internae* · s. 349 · p4 · S · `prazek-warstwy-ziarnistej-wewnetrznej`
  - warstwa zwojowa – *lamina ganglionaris* · s. 347 · p4 · S · `warstwa-zwojowa`
    - prążek warstwy zwojowej – *stria laminae ganglionaris* · s. 350 · p4 · S · `prazek-warstwy-zwojowej`
  - warstwa komórek wielokształtnych – *lamina multiformis* · s. 347 · p4 · S · `warstwa-komorek-wieloksztaltnych`
  - komórki piramidalne kory mózgu · s. 342 · p4 · S · `komorki-piramidalne-kory-mozgu`
  - komórki wrzecionowate kory mózgu · s. 343 · p4 · S · `komorki-wrzecionowate-kory-mozgu`
  - komórki ziarniste kory mózgu · s. 344 · p4 · S · `komorki-ziarniste-kory-mozgu`
  - komórki Martinottiego · s. 344 · p4 · S · `komorki-martinottiego`
  - komórki poziome kory mózgu · s. 344 · p4 · S · `komorki-poziome-kory-mozgu`
  - włókna nerwowe styczne – *neurofibrae tangentiales* · s. 350 · p4 · S · `wlokna-nerwowe-styczne`
  - włókna nerwowe promieniste – *neurofibrae radiales* · s. 350 · p4 · S · `wlokna-nerwowe-promieniste`
  - promienie rdzenne – *radii medullares* · s. 350 · p4 · S · `promienie-rdzenne`

#### kora filogenetycznie stara

- kora filogenetycznie stara – *allocortex* · s. 350 · p4 · S · nazwa zbiorcza · `kora-filogenetycznie-stara`
  - kora dawna – *paleocortex* · s. 345 · p4 · S · `kora-dawna`
  - kora stara – *archicortex* · s. 345 · p4 · S · `kora-stara`
  - peripaleocortex – *peripaleocortex* · s. 350 · p4 · S · `peripaleocortex`
  - periarchicortex – *periarchicortex* · s. 350 · p4 · S · nazwa zbiorcza · `periarchicortex`

#### kora ruchowa

- kora ruchowa · s. 355 · p2 · 3D+S · nazwa zbiorcza · `kora-ruchowa`
  - pierwotna kora ruchowa · s. 355 · p2 · 3D+S · pole 4 · miejsce · `pierwotna-kora-ruchowa`
  - kora przedruchowa · s. 355 · p2 · 3D+S · pole 6 · miejsce · `kora-przedruchowa`
  - dodatkowe pole ruchowe · s. 356 · p4 · 3D+S · miejsce · `dodatkowe-pole-ruchowe`

#### kora czuciowa

- kora czuciowa · s. 356 · p2 · 3D+S · nazwa zbiorcza · `kora-czuciowa`
  - pierwotna kora czuciowa · s. 356 · p2 · 3D+S · pole 3, 1, 2 · miejsce · `pierwotna-kora-czuciowa`
  - wtórna kora czuciowa · s. 357 · p3 · 3D+S · pole 5, 7, 40 · miejsce · `wtorna-kora-czuciowa`
  - drugie przedstawicielstwo czuciowe · s. 357 · p4 · 3D+S · miejsce · `drugie-przedstawicielstwo-czuciowe`

#### kora wzrokowa

- kora wzrokowa · s. 357 · p2 · 3D+S · nazwa zbiorcza · `kora-wzrokowa`
  - pole prążkowe – *area striata* · s. 358 · p2 · 3D+S · pole 17 · miejsce · `pole-prazkowe`
    - prążek Gennariego · s. 342 · p4 · S · `prazek-gennariego`
  - pole przyprążkowe – *area parastriata* · s. 358 · p3 · 3D+S · pole 18 · miejsce · `pole-przyprazkowe`
  - pole okołoprążkowe – *area peristriata* · s. 358 · p3 · 3D+S · pole 19 · miejsce · `pole-okoloprazkowe`

### komora boczna

- komora boczna – *ventriculus lateralis* · s. 332 · p2 · 3D+S · nazwa zbiorcza · `komora-boczna`
  - róg przedni komory bocznej – *cornu anterius ventriculi lateralis* · s. 334 · p2 · 3D+S · bryła jest · `rog-przedni-komory-bocznej`
    - ściana górna rogu przedniego komory bocznej · s. 334 · p4 · S · nazwa zbiorcza · `sciana-gorna-rogu-przedniego-komory-bocznej`
    - ściana przyśrodkowa rogu przedniego komory bocznej · s. 334 · p4 · S · nazwa zbiorcza · `sciana-przysrodkowa-rogu-przedniego-komory-bocznej`
    - ściana boczna rogu przedniego komory bocznej · s. 334 · p4 · S · nazwa zbiorcza · `sciana-boczna-rogu-przedniego-komory-bocznej`
  - część środkowa komory bocznej – *pars centralis ventriculi lateralis* · s. 334 · p2 · 3D+S · bryła jest · `czesc-srodkowa-komory-bocznej`
    - ściana górna części środkowej komory bocznej · s. 334 · p4 · S · nazwa zbiorcza · `sciana-gorna-czesci-srodkowej-komory-bocznej`
    - ściana dolna części środkowej komory bocznej · s. 334 · p4 · S · nazwa zbiorcza · `sciana-dolna-czesci-srodkowej-komory-bocznej`
  - trójkąt komory bocznej – *trigonum ventriculi lateralis* · s. 334 · p3 · 3D+S · bryła jest · `trojkat-komory-bocznej`
  - róg dolny komory bocznej – *cornu inferius ventriculi lateralis* · s. 340 · p2 · 3D+S · bryła jest · `rog-dolny-komory-bocznej`
    - ściana górno-boczna rogu dolnego komory bocznej · s. 340 · p4 · S · nazwa zbiorcza · `sciana-gorno-boczna-rogu-dolnego-komory-bocznej`
    - ściana dolno-przyśrodkowa rogu dolnego komory bocznej · s. 340 · p4 · S · nazwa zbiorcza · `sciana-dolno-przysrodkowa-rogu-dolnego-komory-bocznej`
    - wyniosłość poboczna – *eminentia collateralis* · s. 340 · p4 · 3D+S · bryły brak · `wynioslosc-poboczna`
    - trójkąt poboczny – *trigonum collaterale* · s. 341 · p4 · 3D+S · miejsce · `trojkat-poboczny`
    - guzek migdałowaty – *tuberculum amygdalae* · s. 340 · p4 · 3D+S · bryły brak · `guzek-migdalowaty`
  - róg tylny komory bocznej – *cornu posterius ventriculi lateralis* · s. 341 · p2 · 3D+S · bryła jest · `rog-tylny-komory-bocznej`
    - ściana boczna rogu tylnego komory bocznej · s. 341 · p4 · S · nazwa zbiorcza · `sciana-boczna-rogu-tylnego-komory-bocznej`
    - ściana przyśrodkowa rogu tylnego komory bocznej · s. 341 · p4 · S · nazwa zbiorcza · `sciana-przysrodkowa-rogu-tylnego-komory-bocznej`
    - ostroga ptasia – *calcar avis* · s. 341 · p4 · 3D+S · bryły brak · `ostroga-ptasia`
    - opuszka rogu tylnego – *bulbus cornus posterioris* · s. 341 · p4 · 3D+S · bryły brak · `opuszka-rogu-tylnego`
  - splot naczyniówkowy komory bocznej – *plexus choroideus ventriculi lateralis* · s. 335 · p3 · 3D+S · bryła jest · `splot-naczyniowkowy-komory-bocznej`
    - kłębek naczyniówkowy – *glomus choroideum* · s. 335 · p4 · 3D+S · bryła częściowa · `klebek-naczyniowkowy`
    - tkanka naczyniówkowa – *tela choroidea* · s. 335 · p4 · S · `tkanka-naczyniowkowa`
  - szczelina naczyniówkowa – *fissura choroidea* · s. 338 · p4 · 3D+S · miejsce · `szczelina-naczyniowkowa`
    - taśma sklepienia – *tenia fornicis* · s. 336 · p4 · S · `tasma-sklepienia`

### jądra podstawne

- jądra podstawne – *nuclei basales* · s. 375 · p2 · 3D+S · nazwa zbiorcza · `jadra-podstawne`
  - ciało prążkowane – *corpus striatum* · s. 379 · p2 · 3D+S · nazwa zbiorcza · `cialo-prazkowane`
    - prążkowie – *striatum* · s. 382 · p3 · 3D+S · nazwa zbiorcza · `prazkowie`
      - jądro półleżące – *nucleus accumbens* · s. 382 · p3 · 3D+S · bryła jest · `jadro-pollezace`
      - włókna korowo-prążkowiowe – *tractus corticostriatalis* · s. 383 · p4 · S · `wlokna-korowo-prazkowiowe`
      - włókna wzgórzowo-prążkowiowe – *tractus thalamostriatalis* · s. 382 · p4 · S · `wlokna-wzgorzowo-prazkowiowe`
      - włókna z istoty czarnej do prążkowia – *tractus nigrostriatalis* · s. 383 · p4 · S · `wlokna-z-istoty-czarnej-do-prazkowia`
      - połączenia prążkowia z gałką bladą – *tractus striatopallidalis* · s. 383 · p4 · S · `polaczenia-prazkowia-z-galka-blada`
      - połączenia prążkowia z istotą czarną – *tractus striatonigralis* · s. 384 · p4 · S · `polaczenia-prazkowia-z-istota-czarna`
    - jądro ogoniaste – *nucleus caudatus* · s. 379 · p2 · 3D+S · nazwa zbiorcza · `jadro-ogoniaste`
      - głowa jądra ogoniastego – *caput nuclei caudati* · s. 379 · p3 · 3D+S · bryła jest · `glowa-jadra-ogoniastego`
      - trzon jądra ogoniastego – *corpus nuclei caudati* · s. 379 · p3 · 3D+S · bryła jest · `trzon-jadra-ogoniastego`
      - ogon jądra ogoniastego – *cauda nuclei caudati* · s. 379 · p3 · 3D+S · bryła jest · `ogon-jadra-ogoniastego`
    - jądro soczewkowate – *nucleus lentiformis* · s. 380 · p2 · 3D+S · nazwa zbiorcza · `jadro-soczewkowate`
      - skorupa – *putamen* · s. 382 · p2 · 3D+S · bryła jest · `skorupa`
      - gałka blada – *globus pallidus* · s. 382 · p2 · 3D+S · bryła jest · `galka-blada`
        - gałka blada boczna – *globus pallidus lateralis* · s. 382 · p3 · 3D+S · bryła jest · `galka-blada-boczna`
        - gałka blada przyśrodkowa – *globus pallidus medialis* · s. 382 · p3 · 3D+S · bryła jest · `galka-blada-przysrodkowa`
        - blaszka rdzenna przyśrodkowa jądra soczewkowatego – *lamina medullaris medialis nuclei lentiformis* · s. 382 · p4 · 3D+S · bryły brak · `blaszka-rdzenna-przysrodkowa-jadra-soczewkowatego`
        - pętla soczewkowa – *ansa lenticularis* · s. 383 · p4 · S · `petla-soczewkowa`
        - pęczek niskowzgórzowy – *fasciculus subthalamicus* · s. 383 · p4 · S · `peczek-niskowzgorzowy`
        - włókna z gałki bladej do istoty czarnej – *tractus pallidonigralis* · s. 384 · p4 · S · `wlokna-z-galki-bladej-do-istoty-czarnej`
        - włókna z gałki bladej do jąder uzdeczki – *tractus pallidohabenularis* · s. 384 · p4 · S · `wlokna-z-galki-bladej-do-jader-uzdeczki`
      - blaszka rdzenna boczna jądra soczewkowatego – *lamina medullaris lateralis nuclei lentiformis* · s. 382 · p4 · 3D+S · bryły brak · `blaszka-rdzenna-boczna-jadra-soczewkowatego`
      - kanał Gratioleta · s. 381 · p4 · S · `kanal-gratioleta`
    - pasma istoty szarej między jądrem ogoniastym a skorupą · s. 382 · p4 · S · `pasma-istoty-szarej-miedzy-jadrem-ogoniastym-a-skorupa`
  - przedmurze – *claustrum* · s. 385 · p2 · 3D+S · bryła jest · `przedmurze`
    - włókna korowo-przedmurzowe · s. 386 · p4 · S · `wlokna-korowo-przedmurzowe`
  - istota bezimienna – *substantia innominata* · s. 381 · p4 · 3D+S · bryła częściowa · `istota-bezimienna`
  - układ pozapiramidowy · s. 384 · p4 · S · nazwa zbiorcza · `uklad-pozapiramidowy`
  - ciało migdałowate – *corpus amygdaloideum* · s. 386 · p2 · 3D+S · nazwa zbiorcza · `cialo-migdalowate`
    - część korowo-przyśrodkowa ciała migdałowatego – *pars corticomedialis corporis amygdaloidei* · s. 387 · p3 · 3D+S · nazwa zbiorcza · `czesc-korowo-przysrodkowa-ciala-migdalowatego`
      - jądro przyśrodkowe ciała migdałowatego – *nucleus medialis amygdalae* · s. 387 · p4 · 3D+S · bryła jest · `jadro-przysrodkowe-ciala-migdalowatego`
      - jądro środkowe ciała migdałowatego – *nucleus centralis amygdalae* · s. 387 · p4 · 3D+S · bryła jest · `jadro-srodkowe-ciala-migdalowatego`
      - jądro korowe ciała migdałowatego – *nucleus corticalis amygdalae* · s. 387 · p4 · 3D+S · bryła jest · `jadro-korowe-ciala-migdalowatego`
      - pole migdałowate przednie – *area amygdaloidea anterior* · s. 387 · p4 · 3D+S · bryła jest · `pole-migdalowate-przednie`
    - część podstawno-boczna ciała migdałowatego – *pars basolateralis corporis amygdaloidei* · s. 387 · p3 · 3D+S · nazwa zbiorcza · `czesc-podstawno-boczna-ciala-migdalowatego`
      - jądra podstawne ciała migdałowatego – *nuclei basales amygdalae* · s. 387 · p4 · 3D+S · bryła jest · `jadra-podstawne-ciala-migdalowatego`
      - jądro boczne ciała migdałowatego – *nucleus lateralis amygdalae* · s. 387 · p4 · 3D+S · bryła jest · `jadro-boczne-ciala-migdalowatego`
    - droga migdałowata brzuszna · s. 387 · p4 · S · `droga-migdalowata-brzuszna`

### istota biała półkul

- istota biała półkul – *substantia alba hemispheriorum* · s. 388 · p2 · 3D+S · bryła jest · `istota-biala-polkul`
  - pętla konarowa – *ansa peduncularis* · s. 381 · p4 · S · `petla-konarowa`
  - środek półowalny – *centrum semiovale* · s. 388 · p4 · 3D+S · miejsce · `srodek-polowalny`
  - torebka wewnętrzna – *capsula interna* · s. 388 · p2 · 3D+S · nazwa zbiorcza · `torebka-wewnetrzna`
    - odnoga przednia torebki wewnętrznej – *crus anterius capsulae internae* · s. 388 · p3 · 3D+S · bryła częściowa · `odnoga-przednia-torebki-wewnetrznej`
    - kolano torebki wewnętrznej – *genu capsulae internae* · s. 388 · p3 · 3D+S · bryła częściowa · `kolano-torebki-wewnetrznej`
    - odnoga tylna torebki wewnętrznej – *crus posterius capsulae internae* · s. 388 · p3 · 3D+S · bryła częściowa · `odnoga-tylna-torebki-wewnetrznej`
    - część nadsoczewkowa torebki wewnętrznej – *pars supralentiformis capsulae internae* · s. 388 · p4 · 3D+S · bryła częściowa · `czesc-nadsoczewkowa-torebki-wewnetrznej`
    - część zasoczewkowa torebki wewnętrznej – *pars retrolentiformis capsulae internae* · s. 389 · p4 · 3D+S · bryły brak · `czesc-zasoczewkowa-torebki-wewnetrznej`
    - część podsoczewkowa torebki wewnętrznej – *pars sublentiformis capsulae internae* · s. 389 · p4 · 3D+S · bryły brak · `czesc-podsoczewkowa-torebki-wewnetrznej`
  - torebka zewnętrzna – *capsula externa* · s. 381 · p3 · 3D+S · bryły brak · `torebka-zewnetrzna`
  - torebka ostatnia – *capsula extrema* · s. 381 · p3 · 3D+S · bryły brak · `torebka-ostatnia`
  - włókna rzutowe · s. 390 · p3 · 3D+S · nazwa zbiorcza · `wlokna-rzutowe`
    - wieniec promienisty – *corona radiata* · s. 388 · p3 · 3D+S · bryły brak · `wieniec-promienisty`
    - drogi korowo-podkorowe · s. 392 · p4 · S · nazwa zbiorcza · `drogi-korowo-podkorowe`
      - połączenia kory z jądrem czerwiennym – *tractus corticorubralis* · s. 392 · p4 · S · `polaczenia-kory-z-jadrem-czerwiennym`
      - połączenia kory z istotą czarną – *tractus corticonigralis* · s. 392 · p4 · S · `polaczenia-kory-z-istota-czarna`
      - połączenia kory z gałką bladą – *tractus corticopallidalis* · s. 393 · p4 · S · `polaczenia-kory-z-galka-blada`
    - trójkątne pole Wernickego · s. 393 · p4 · S · `trojkatne-pole-wernickego`
  - warstwa strzałkowa wewnętrzna – *stratum sagittale internum* · s. 394 · p4 · S · `warstwa-strzalkowa-wewnetrzna`
  - warstwa strzałkowa zewnętrzna – *stratum sagittale externum* · s. 394 · p4 · S · `warstwa-strzalkowa-zewnetrzna`
  - włókna spoidłowe · s. 394 · p3 · 3D+S · nazwa zbiorcza · `wlokna-spoidlowe`
  - włókna kojarzeniowe · s. 396 · p3 · 3D+S · nazwa zbiorcza · `wlokna-kojarzeniowe`
    - włókna śródkorowe · s. 396 · p4 · S · `wlokna-srodkorowe`
    - włókna kojarzeniowe krótkie · s. 396 · p4 · 3D+S · nazwa zbiorcza · `wlokna-kojarzeniowe-krotkie`
      - włókna łukowate krótkie – *fibrae arcuatae breves* · s. 396 · p4 · 3D+S · bryły brak · `wlokna-lukowate-krotkie`
      - włókna łukowate długie – *fibrae arcuatae longae* · s. 396 · p4 · S · `wlokna-lukowate-dlugie`
    - włókna kojarzeniowe długie · s. 396 · p3 · 3D+S · nazwa zbiorcza · `wlokna-kojarzeniowe-dlugie`
      - obręcz – *cingulum* · s. 397 · p3 · 3D+S · bryły brak · `obrecz`
      - pęczek haczykowaty mózgu – *fasciculus uncinatus cerebri* · s. 397 · p3 · 3D+S · bryły brak · `peczek-haczykowaty-mozgu`
      - pęczek podłużny górny – *fasciculus longitudinalis superior* · s. 398 · p3 · 3D+S · bryły brak · `peczek-podluzny-gorny`
        - pęczek łukowaty – *fasciculus arcuatus* · s. 398 · p4 · 3D+S · bryły brak · `peczek-lukowaty`
      - pęczek podłużny dolny – *fasciculus longitudinalis inferior* · s. 398 · p3 · 3D+S · bryły brak · `peczek-podluzny-dolny`
      - pęczek podspoidłowy – *fasciculus subcallosus* · s. 398 · p3 · 3D+S · bryły brak · `peczek-podspoidlowy`
      - pęczek potyliczny pionowy – *fasciculus occipitalis verticalis* · s. 398 · p3 · 3D+S · bryły brak · `peczek-potyliczny-pionowy`

## Odsyłacze do innych części

### część obwodowa

- skrzyżowanie wzrokowe – *chiasma opticum* · t. V, s. 169 · `skrzyzowanie-wzrokowe`
- pasmo wzrokowe – *tractus opticus* · t. V, s. 169 · `pasmo-wzrokowe`
- nerwy węchowe – *nervi olfactorii* · t. V, s. 161 · `nerwy-wechowe`
- okolica węchowa błony śluzowej nosa · t. V, s. 166 · `okolica-wechowa-blony-sluzowej-nosa`
- blaszka sitowa – *lamina cribrosa* · t. V, s. 166 · `blaszka-sitowa`

### rdzeń kręgowy

- drogi korowo-rdzeniowe – *tractus corticospinales* · t. IV, s. 104 · `drogi-korowo-rdzeniowe`
- droga czerwienno-rdzeniowa – *tractus rubrospinalis* · t. IV, s. 110 · `droga-czerwienno-rdzeniowa`
- droga pokrywowo-rdzeniowa – *tractus tectospinalis* · t. IV, s. 111 · `droga-pokrywowo-rdzeniowa`
- drogi siatkowo-rdzeniowe – *tractus reticulospinales* · t. IV, s. 111 · `drogi-siatkowo-rdzeniowe`
- droga przedsionkowo-rdzeniowa – *tractus vestibulospinalis* · t. IV, s. 111 · `droga-przedsionkowo-rdzeniowa`
- droga oliwkowo-rdzeniowa – *tractus olivospinalis* · t. IV, s. 112 · `droga-oliwkowo-rdzeniowa`

### pień mózgu

- odnogi mózgu – *crura cerebri* · t. IV, s. 233 · `odnogi-mozgu`
- istota czarna – *substantia nigra* · t. IV, s. 240 · `istota-czarna`
- jądro czerwienne – *nucleus ruber* · t. IV, s. 245 · `jadro-czerwienne`
- twór siatkowaty – *formatio reticularis* · t. IV, s. 165 · `twor-siatkowaty`
- most – *pons* · t. IV, s. 137 · `most`
- rdzeń przedłużony – *medulla oblongata* · t. IV, s. 137 · `rdzen-przedluzony`
- wodociąg mózgu – *aqueductus cerebri* · t. IV, s. 237 · `wodociag-mozgu`
- blaszka pokrywy – *lamina tecti* · t. IV, s. 235 · `blaszka-pokrywy`
- droga korowo-jądrowa – *tractus corticonuclearis* · t. IV, s. 240 · `droga-korowo-jadrowa`
- droga korowo-siatkowa – *tractus corticoreticularis* · t. IV, s. 240 · `droga-korowo-siatkowa`
- drogi korowo-mostowe – *tractus corticopontini* · t. IV, s. 162 · `drogi-korowo-mostowe`
- droga czołowo-mostowa – *tractus frontopontinus* · t. IV, s. 239 · `droga-czolowo-mostowa`
- droga skroniowo-mostowa – *tractus temporopontinus* · t. IV, s. 162 · `droga-skroniowo-mostowa`
- droga ciemieniowo-mostowa – *tractus parietopontinus* · t. IV, s. 162 · `droga-ciemieniowo-mostowa`
- droga potyliczno-mostowa – *tractus occipitopontinus* · t. IV, s. 162 · `droga-potyliczno-mostowa`
- śródmózgowie – *mesencephalon* · t. IV, s. 233 · `srodmozgowie`
- istota dziurkowana tylna – *substantia perforata posterior* · t. IV, s. 234 · `istota-dziurkowana-tylna`
- dół międzykonarowy – *fossa interpeduncularis* · t. IV, s. 234 · `dol-miedzykonarowy`
- jądro miejsca sinawego – *nucleus loci cerulei* · t. IV, s. 166 · `jadro-miejsca-sinawego`
- jądro grzbietowe szwu – *nucleus dorsalis raphes* · t. IV, s. 167 · `jadro-grzbietowe-szwu`
- jądro pasma samotnego – *nucleus tractus solitarii* · t. IV, s. 177 · `jadro-pasma-samotnego`
- jądro oliwki – *nucleus olivaris* · t. IV, s. 154 · `jadro-oliwki`
- jądra przedsionkowe – *nuclei vestibulares* · t. IV, s. 181 · `jadra-przedsionkowe`

### móżdżek

- móżdżek – *cerebellum* · t. IV, s. 195 · `mozdzek`
- komora czwarta – *ventriculus quartus* · t. IV, s. 225 · `komora-czwarta`
- robak móżdżku – *vermis cerebelli* · t. IV, s. 194 · `robak-mozdzku`

### międzymózgowie

- wzgórze – *thalamus* · t. IV, s. 260 · `wzgorze`
- podwzgórze – *hypothalamus* · t. IV, s. 260 · `podwzgorze`
- niskowzgórze – *subthalamus* · t. IV, s. 264 · `niskowzgorze`
- ciała suteczkowate – *corpora mamillaria* · t. IV, s. 264 · `ciala-suteczkowate`
- guz popielaty – *tuber cinereum* · t. IV, s. 264 · `guz-popielaty`
- lejek – *infundibulum* · t. IV, s. 265 · `lejek`
- przysadka – *hypophysis* · t. IV, s. 265 · `przysadka`
- szyszynka – *corpus pineale* · t. IV, s. 268 · `szyszynka`
- prążek krańcowy – *stria terminalis* · t. IV, s. 267 · `prazek-krancowy`
- blaszka przytwierdzona – *lamina affixa* · t. IV, s. 267 · `blaszka-przytwierdzona`
- taśma naczyniówkowa – *tenia choroidea* · t. IV, s. 267 · `tasma-naczyniowkowa`
- taśma wzgórza – *tenia thalami* · t. IV, s. 266 · `tasma-wzgorza`
- komora trzecia – *ventriculus tertius* · t. IV, s. 268 · `komora-trzecia`
- otwór międzykomorowy – *foramen interventriculare* · t. IV, s. 268 · `otwor-miedzykomorowy`
- zachyłek trójkątny – *recessus triangularis* · t. IV, s. 270 · `zachylek-trojkatny`
- tkanka naczyniówkowa komory trzeciej – *tela choroidea ventriculi tertii* · t. IV, s. 271 · `tkanka-naczyniowkowa-komory-trzeciej`
- splot naczyniówkowy komory trzeciej – *plexus choroideus ventriculi tertii* · t. IV, s. 271 · `splot-naczyniowkowy-komory-trzeciej`
- spoidło tylne – *commissura posterior* · t. IV, s. 268 · `spoidlo-tylne`
- spoidło uzdeczek – *commissura habenularum* · t. IV, s. 268 · `spoidlo-uzdeczek`
- jądra uzdeczki – *nuclei habenulae* · t. IV, s. 285 · `jadra-uzdeczki`
- prążek rdzenny wzgórza – *stria medullaris thalami* · t. IV, s. 266 · `prazek-rdzenny-wzgorza`
- jądra przednie wzgórza – *nuclei anteriores thalami* · t. IV, s. 274 · `jadra-przednie-wzgorza`
- jądro przyśrodkowe wzgórza – *nucleus medialis thalami* · t. IV, s. 274 · `jadro-przysrodkowe-wzgorza`
- jądro brzuszne przednie – *nucleus ventralis anterior* · t. IV, s. 277 · `jadro-brzuszne-przednie`
- jądro brzuszne pośrednie – *nucleus ventralis intermedius* · t. IV, s. 277 · `jadro-brzuszne-posrednie`
- jądro brzuszne tylne – *nucleus ventralis posterior* · t. IV, s. 278 · `jadro-brzuszne-tylne`
- jądra śródblaszkowe – *nuclei intralaminares* · t. IV, s. 274 · `jadra-srodblaszkowe`
- jądro środkowo-pośrodkowe – *nucleus centromedianus thalami* · t. IV, s. 274 · `jadro-srodkowo-posrodkowe`
- pęczek suteczkowo-wzgórzowy – *fasciculus mamillothalamicus* · t. IV, s. 274 · `peczek-suteczkowo-wzgorzowy`
- promienistość wzgórza – *radiatio thalami* · t. IV, s. 282 · `promienistosc-wzgorza`
- konar wzgórza przedni – *pedunculus thalami anterior* · t. IV, s. 283 · `konar-wzgorza-przedni`
- konar wzgórza górny – *pedunculus thalami superior* · t. IV, s. 283 · `konar-wzgorza-gorny`
- konar wzgórza tylny – *pedunculus thalami posterior* · t. IV, s. 283 · `konar-wzgorza-tylny`
- konar wzgórza dolny – *pedunculus thalami inferior* · t. IV, s. 283 · `konar-wzgorza-dolny`
- ciało kolankowate boczne – *corpus geniculatum laterale* · t. IV, s. 267 · `cialo-kolankowate-boczne`
- ciało kolankowate przyśrodkowe – *corpus geniculatum mediale* · t. IV, s. 267 · `cialo-kolankowate-przysrodkowe`
- jądro niskowzgórzowe – *nucleus subthalamicus* · t. IV, s. 296 · `jadro-niskowzgorzowe`
- pęczek soczewkowy – *fasciculus lenticularis* · t. IV, s. 298 · `peczek-soczewkowy`
- pęczek wzgórzowy – *fasciculus thalamicus* · t. IV, s. 298 · `peczek-wzgorzowy`
- droga korowo-niskowzgórzowa – *tractus corticosubthalamicus* · t. IV, s. 297 · `droga-korowo-niskowzgorzowa`
- pęczek przyśrodkowy przodomózgowia – *fasciculus medialis prosencephali* · t. IV, s. 292 · `peczek-przysrodkowy-przodomozgowia`
- nadwzgórze – *epithalamus* · t. IV, s. 260 · `nadwzgorze`
- bruzda podwzgórzowa – *sulcus hypothalamicus* · t. IV, s. 270 · `bruzda-podwzgorzowa`
- zrost międzywzgórzowy – *adhesio interthalamica* · t. IV, s. 270 · `zrost-miedzywzgorzowy`
- poduszka wzgórza – *pulvinar* · t. IV, s. 266 · `poduszka-wzgorza`
- jądra boczne wzgórza – *nuclei laterales thalami* · t. IV, s. 274 · `jadra-boczne-wzgorza`
- jądra poduszki – *nuclei pulvinaris* · t. IV, s. 280 · `jadra-poduszki`

### drogi nerwowe, naczynia i opony

- promienistość wzrokowa – *radiatio optica* · t. IV, s. 406 · `promienistosc-wzrokowa`
- kolano skroniowe – *genu temporale* · t. IV, s. 406 · `kolano-skroniowe`
- kolano potyliczne – *genu occipitale* · t. IV, s. 406 · `kolano-potyliczne`
- promienistość słuchowa – *radiatio acustica* · t. IV, s. 410 · `promienistosc-sluchowa`
- droga korowo-pokrywowa – *tractus corticotectalis* · t. IV, s. 408 · `droga-korowo-pokrywowa`
- tętnica przednia mózgu – *arteria cerebri anterior* · t. IV, s. 431 · `tetnica-przednia-mozgu`
- tętnica środkowa mózgu – *arteria cerebri media* · t. IV, s. 429 · `tetnica-srodkowa-mozgu`
- tętnica tylna mózgu – *arteria cerebri posterior* · t. IV, s. 426 · `tetnica-tylna-mozgu`
- tętnice prążkowiowe – *arteriae striatae* · t. IV, s. 429 · `tetnice-prazkowiowe`
- tętnica naczyniówkowa przednia – *arteria choroidea anterior* · t. IV, s. 429 · `tetnica-naczyniowkowa-przednia`
- gałęzie naczyniówkowe tylne – *rami choroidei posteriores* · t. IV, s. 427 · `galezie-naczyniowkowe-tylne`
- żyła naczyniówkowa – *vena choroidea* · t. IV, s. 439 · `zyla-naczyniowkowa`
- żyła wzgórzowo-prążkowiowa – *vena thalamostriata* · t. IV, s. 439 · `zyla-wzgorzowo-prazkowiowa`
- żyła wewnętrzna mózgu – *vena cerebri interna* · t. IV, s. 438 · `zyla-wewnetrzna-mozgu`
- sierp mózgu – *falx cerebri* · t. IV, s. 455 · `sierp-mozgu`

### zmysły – smak i węch

- kłębuszki węchowe – *glomeruli olfactorii* · t. V, s. 379 · `klebuszki-wechowe`
