# Rejestr struktur: powłoka wspólna (skóra i jej przydatki)

145 struktur z pełnym wpisem – to samo co w `rejestr_skora.json`, w postaci drzewa. Podział na okolice 3D i schematy: `sceny_skora.json` (tryb Zmysły). Na końcu odsyłacze (22): struktury z innych części atlasu, które pojawiają się w tych scenach. Plik tworzy `narzedzia/kontrola_rejestrow.py --popraw` – nie poprawiać ręcznie.

Jak czytać wiersz: nazwa polska – *łacińska* · strona (tom V Bochenka, jeśli nie podano innego) · p1–p4: poziom · gdzie (3D, S – schemat) · numer warstwy, włókna, segmenty rdzenia, liczba członów – jeśli są · stan bryły 3D („miejsce” – do zaznaczenia na istniejącej bryle; „nazwa zbiorcza” – podświetla swoje części, spis w polu `czesci`) · `identyfikator`. Kolejność jak w opisie. „3D” obejmuje też widoki okolic.

Poziom: 1 – na całej postaci, 2 – po wejściu w okolicę, 3 – przy zbliżeniu, 4 – w największym zbliżeniu albo tylko na schemacie.

| Część | struktur |
|---|---|
| powłoka wspólna | 145 |
| – skóra | 36 |
| – tkanka podskórna | 10 |
| – naczynia skóry | 14 |
| – przydatki skóry | 81 |

## powłoka wspólna

- powłoka wspólna – *integumentum commune* · s. 302 · p2 · 3D+S · nazwa zbiorcza · `powloka-wspolna`
  - nerwy skóry · s. 362 · p3 · 3D+S · czuciowe, współczulne · nazwa zbiorcza · `nerwy-skory`
    - sieć nerwowa podbrodawkowa · s. 363 · p4 · 3D+S · czuciowe, współczulne · bryły brak · `siec-nerwowa-podbrodawkowa`
    - włókna autonomiczne skóry · s. 347 · p4 · S · współczulne · `wlokna-autonomiczne-skory`

### skóra

- skóra – *cutis* · s. 302 · p2 · 3D+S · czuciowe · nazwa zbiorcza · `skora`
  - naskórek – *epidermis* · s. 302 · p2 · 3D+S · nazwa zbiorcza · `naskorek`
    - warstwa zrogowaciała – *stratum corneum* · s. 319 · p3 · 3D+S · warstwa 1 · nazwa zbiorcza · `warstwa-zrogowaciala`
      - warstwa oddzielająca się naskórka – *stratum disjunctum* · s. 323 · p4 · S · `warstwa-oddzielajaca-sie-naskorka`
      - warstwa zbita naskórka – *stratum compactum* · s. 323 · p4 · S · `warstwa-zbita-naskorka`
    - warstwa rozrodcza naskórka – *stratum germinativum* · s. 319 · p4 · S · nazwa zbiorcza · `warstwa-rozrodcza-naskorka`
    - warstwa jasna – *stratum lucidum* · s. 319 · p4 · 3D+S · warstwa 2 · bryły brak · `warstwa-jasna`
    - warstwa ziarnista – *stratum granulosum* · s. 319 · p4 · 3D+S · warstwa 3 · bryły brak · `warstwa-ziarnista`
    - warstwa kolczysta – *stratum spinosum* · s. 319 · p4 · 3D+S · warstwa 4 · bryły brak · `warstwa-kolczysta`
    - warstwa podstawna – *stratum basale* · s. 319 · p4 · 3D+S · warstwa 5 · bryły brak · `warstwa-podstawna`
    - sople naskórkowe · s. 319 · p4 · 3D+S · miejsce · `sople-naskorkowe`
    - melanocyty · s. 312 · p4 · S · `melanocyty`
  - błona podstawna naskórka – *membrana basalis* · s. 324 · p4 · S · warstwa 6 · `blona-podstawna-naskorka`
  - skóra właściwa – *corium* · s. 302 · p2 · 3D+S · nazwa zbiorcza · `skora-wlasciwa`
    - warstwa brodawkowa – *stratum papillare* · s. 324 · p3 · 3D+S · warstwa 7 · bryły brak · `warstwa-brodawkowa`
      - brodawki skóry – *papillae cutis* · s. 323 · p3 · 3D+S · bryły brak · `brodawki-skory`
    - warstwa podbrodawkowa – *stratum subpapillare* · s. 324 · p3 · 3D+S · warstwa 8 · bryły brak · `warstwa-podbrodawkowa`
    - warstwa siateczkowata – *stratum reticulare* · s. 324 · p3 · 3D+S · warstwa 9 · bryły brak · `warstwa-siateczkowata`
    - włókna klejorodne skóry · s. 314 · p4 · S · `wlokna-klejorodne-skory`
    - włókna sprężyste skóry · s. 315 · p4 · S · `wlokna-sprezyste-skory`
    - linie napięcia skóry · s. 329 · p4 · S · `linie-napiecia-skory`
  - grzebienie skóry – *cristae cutis* · s. 308 · p3 · 3D+S · bryły brak · `grzebienie-skory`
  - bruzdy międzybrodawkowe – *sulci interpapillares* · s. 308 · p4 · 3D · miejsce · `bruzdy-miedzybrodawkowe`
  - pólka skóry – *areae cutaneae* · s. 308 · p4 · 3D · miejsce · `polka-skory`
  - dermatoglify · s. 308 · p4 · 3D · ×3 · miejsce · `dermatoglify`
  - opuszki palców · s. 359 · p4 · 3D+S · miejsce · `opuszki-palcow`
  - gęsia skórka – *cutis anserina* · s. 309 · p4 · S · `gesia-skorka`
  - bruzda nosowo-wargowa – *sulcus nasolabialis* · s. 309 · p4 · S · `bruzda-nosowo-wargowa`
  - bruzda bródkowo-wargowa – *sulcus mentolabialis* · s. 309 · p4 · S · `bruzda-brodkowo-wargowa`
  - bruzdy powiek – *sulci palpebrarum* · s. 309 · p4 · S · nazwa zbiorcza · `bruzdy-powiek`
  - bruzdy i fałdy stawowe · s. 309 · p4 · S · `bruzdy-i-faldy-stawowe`
  - szwy skóry – *raphae* · s. 309 · p4 · S · nazwa zbiorcza · `szwy-skory`
    - szew krocza – *raphe perinei* · s. 309 · p4 · S · `szew-krocza`
  - dołek guziczny – *foveola coccygea* · s. 309 · p4 · S · `dolek-guziczny`
  - gładzizna guziczna – *glabella coccygea* · s. 309 · p4 · S · `gladzizna-guziczna`
  - więzadło ogonowe – *ligamentum caudale* · s. 309 · p4 · S · `wiezadlo-ogonowe`

### tkanka podskórna

- tkanka podskórna – *tela subcutanea* · s. 302 · p2 · 3D+S · warstwa 10 · bryły brak · `tkanka-podskorna`
  - podściółka tłuszczowa – *panniculus adiposus* · s. 329 · p3 · 3D+S · bryły brak · `podsciolka-tluszczowa`
  - komory tłuszczowe · s. 328 · p4 · S · `komory-tluszczowe`
    - zraziki tłuszczowe · s. 328 · p4 · S · `zraziki-tluszczowe`
  - troczki skóry – *retinacula cutis* · s. 307 · p4 · 3D+S · bryły brak · `troczki-skory`
  - powięź podskórna – *fascia subcutanea* · s. 328 · p4 · S · `powiez-podskorna`
  - powięź powierzchowna – *fascia superficialis* · s. 328 · p4 · 3D+S · bryły brak · `powiez-powierzchowna`
  - podskórne kaletki maziowe – *bursae synoviales subcutaneae* · s. 310 · p4 · S · nazwa zbiorcza · `podskorne-kaletki-maziowe`
    - kaletka podskórna wyniosłości krtaniowej – *bursa subcutanea prominentiae laryngeae* · s. 310 · p4 · S · `kaletka-podskorna-wynioslosci-krtaniowej`
    - kaletka podskórna krzyżowa i guziczna – *bursa subcutanea sacralis et coccygea* · s. 310 · p4 · S · `kaletka-podskorna-krzyzowa-i-guziczna`

### naczynia skóry

- naczynia skóry · s. 343 · p3 · 3D+S · nazwa zbiorcza · `naczynia-skory`
  - sieci tętnicze skóry · s. 343 · p4 · 3D+S · nazwa zbiorcza · `sieci-tetnicze-skory`
    - tętnicza sieć powięziowa – *rete arteriosum fasciale* · s. 343 · p4 · 3D+S · bryły brak · `tetnicza-siec-powieziowa`
    - tętnicza sieć skórna – *rete arteriosum dermale* · s. 343 · p4 · 3D+S · bryły brak · `tetnicza-siec-skorna`
    - tętnicza sieć podbrodawkowa – *rete arteriosum subpapillare* · s. 344 · p4 · 3D+S · bryły brak · `tetnicza-siec-podbrodawkowa`
  - pętle naczyniowe brodawek · s. 345 · p4 · 3D+S · bryły brak · `petle-naczyniowe-brodawek`
  - sieci żylne skóry · s. 345 · p4 · 3D+S · nazwa zbiorcza · `sieci-zylne-skory`
    - splot żylny podbrodawkowy – *plexus venosus subpapillaris* · s. 345 · p4 · 3D+S · bryły brak · `splot-zylny-podbrodawkowy`
    - żylna sieć skórna – *plexus venosus dermalis* · s. 345 · p4 · 3D+S · bryły brak · `zylna-siec-skorna`
  - kłębki naczyniowe skóry – *glomera cutis* · s. 346 · p4 · 3D+S · bryły brak · `klebki-naczyniowe-skory`
  - naczynia chłonne skóry · s. 346 · p4 · 3D+S · nazwa zbiorcza · `naczynia-chlonne-skory`
    - podnaskórkowa sieć naczyń limfatycznych włosowatych – *rete lymphocapillare subepidermale* · s. 346 · p4 · 3D+S · bryły brak · `podnaskorkowa-siec-naczyn-limfatycznych-wlosowatych`
    - głęboka skórna sieć naczyń limfatycznych włosowatych – *rete lymphocapillare cutis profundum* · s. 346 · p4 · 3D+S · bryły brak · `gleboka-skorna-siec-naczyn-limfatycznych-wlosowatych`
    - splot limfatyczny podskórny – *plexus lymphaticus subcutaneus* · s. 346 · p4 · 3D+S · bryły brak · `splot-limfatyczny-podskorny`

### przydatki skóry

- przydatki skóry – *adnexa cutis* · s. 302 · p3 · 3D+S · nazwa zbiorcza · `przydatki-skory`
  - gruczoły skóry – *glandulae cutis* · s. 302 · p3 · 3D+S · nazwa zbiorcza · `gruczoly-skory`
    - gruczoły potowe – *glandulae sudoriferae* · s. 331 · p3 · 3D+S · współczulne · nazwa zbiorcza · `gruczoly-potowe`
      - ciało gruczołu potowego – *corpus glandulae sudoriferae* · s. 331 · p4 · 3D+S · bryły brak · `cialo-gruczolu-potowego`
      - przewód potowy – *ductus sudoriferus* · s. 331 · p4 · 3D+S · bryły brak · `przewod-potowy`
      - otwór potowy – *porus sudoriferus* · s. 332 · p4 · 3D+S · miejsce · `otwor-potowy`
    - komórki mioepitelialne · s. 332 · p4 · S · `komorki-mioepitelialne`
    - wielkie gruczoły kłębkowate · s. 334 · p4 · S · nazwa zbiorcza · `wielkie-gruczoly-klebkowate`
      - gruczoły pachowe – *glandulae axillares* · s. 334 · p4 · S · `gruczoly-pachowe`
      - gruczoły okołoodbytowe – *glandulae circumanales* · s. 335 · p4 · S · `gruczoly-okoloodbytowe`
      - gruczoły rzęskowe – *glandulae ciliares* · s. 335 · p4 · S · `gruczoly-rzeskowe`
      - gruczoły woskowinowe – *glandulae ceruminosae* · s. 335 · p4 · S · `gruczoly-woskowinowe`
      - gruczoły przedsionkowe nosa – *glandulae vestibulares nasi* · s. 335 · p4 · S · `gruczoly-przedsionkowe-nosa`
    - gruczoły łojowe – *glandulae sebaceae* · s. 335 · p3 · 3D+S · bryły brak · `gruczoly-lojowe`
      - wolne gruczoły łojowe · s. 337 · p4 · S · nazwa zbiorcza · `wolne-gruczoly-lojowe`
        - gruczoły napletkowe – *glandulae preputiales* · s. 337 · p4 · S · `gruczoly-napletkowe`
    - gruczoł sutkowy – *glandula mammaria* · s. 338 · p4 · S · czuciowe, współczulne · nazwa zbiorcza · `gruczol-sutkowy`
      - zatoka sutkowa – *sinus mammarum* · s. 339 · p4 · S · `zatoka-sutkowa`
      - ciało sutka – *corpus mammae* · s. 339 · p4 · S · nazwa zbiorcza · `cialo-sutka`
        - płaty gruczołu sutkowego – *lobi glandulae mammariae* · s. 341 · p4 · S · nazwa zbiorcza · `platy-gruczolu-sutkowego`
          - płaciki gruczołu sutkowego – *lobuli glandulae mammariae* · s. 341 · p4 · S · `placiki-gruczolu-sutkowego`
            - pęcherzyki gruczołu sutkowego · s. 341 · p4 · S · `pecherzyki-gruczolu-sutkowego`
      - ciało tłuszczowe sutka – *corpus adiposum mammae* · s. 339 · p4 · S · `cialo-tluszczowe-sutka`
      - przewody mleczne – *ductus lactiferi* · s. 340 · p4 · S · `przewody-mleczne`
        - zatoki mleczne – *sinus lactiferi* · s. 341 · p4 · S · `zatoki-mleczne`
      - brodawka sutka – *papilla mammae* · s. 340 · p4 · S · `brodawka-sutka`
        - mięśnie gładkie brodawki i otoczki · s. 341 · p4 · S · `miesnie-gladkie-brodawki-i-otoczki`
      - otoczka brodawki sutkowej – *areola mammae* · s. 340 · p4 · S · `otoczka-brodawki-sutkowej`
        - gruczoły otoczki – *glandulae areolares* · s. 340 · p4 · S · `gruczoly-otoczki`
      - gałęzie sutkowe gruczołu sutkowego – *rami mammarii* · s. 343 · p4 · S · ×3 · `galezie-sutkowe-gruczolu-sutkowego`
      - splot żylny otoczki brodawkowej – *plexus venosus areolaris* · s. 343 · p4 · S · `splot-zylny-otoczki-brodawkowej`
      - splot chłonny skórny sutka · s. 343 · p4 · S · `splot-chlonny-skorny-sutka`
      - splot chłonny gruczołowy sutka · s. 343 · p4 · S · `splot-chlonny-gruczolowy-sutka`
      - drogi odpływu chłonki z sutka · s. 343 · p4 · S · ×4 · `drogi-odplywu-chlonki-z-sutka`
  - włosy – *pili* · s. 302 · p3 · 3D+S · nazwa zbiorcza · `wlosy`
    - narząd włosowy · s. 348 · p4 · S · nazwa zbiorcza · `narzad-wlosowy`
    - łodyga włosa – *scapus pili* · s. 350 · p3 · 3D+S · bryły brak · `lodyga-wlosa`
    - korzeń włosa – *radix pili* · s. 349 · p3 · 3D+S · bryły brak · `korzen-wlosa`
      - cebulka włosa – *bulbus pili* · s. 350 · p3 · 3D+S · bryły brak · `cebulka-wlosa`
        - brodawka włosa – *papilla pili* · s. 350 · p4 · 3D+S · bryły brak · `brodawka-wlosa`
        - macierz włosa – *matrix pili* · s. 348 · p4 · S · `macierz-wlosa`
    - mieszek włosa – *folliculus pili* · s. 350 · p3 · 3D+S · nazwa zbiorcza · `mieszek-wlosa`
      - lejek mieszka włosa – *infundibulum folliculi pili* · s. 350 · p4 · 3D+S · miejsce · `lejek-mieszka-wlosa`
      - kanał włosa – *canalis pili* · s. 350 · p4 · S · `kanal-wlosa`
      - zewnętrzny mieszek łącznotkankowy · s. 350 · p4 · S · warstwa 9 · `zewnetrzny-mieszek-lacznotkankowy`
      - błona szklista mieszka włosa · s. 350 · p4 · S · warstwa 8 · `blona-szklista-mieszka-wlosa`
      - wewnętrzny mieszek nabłonkowy – *folliculus pili epithelialis* · s. 350 · p4 · S · nazwa zbiorcza · `wewnetrzny-mieszek-nablonkowy`
        - pochewka zewnętrzna korzenia włosa · s. 350 · p4 · S · warstwa 7 · `pochewka-zewnetrzna-korzenia-wlosa`
        - pochewka wewnętrzna korzenia włosa · s. 350 · p4 · S · nazwa zbiorcza · `pochewka-wewnetrzna-korzenia-wlosa`
          - warstwa nabłonkowa jasna – *stratum epitheliale lucidum* · s. 352 · p4 · S · warstwa 6 · `warstwa-nablonkowa-jasna`
          - warstwa nabłonkowa ziarnista – *stratum epitheliale granuliferum* · s. 352 · p4 · S · warstwa 5 · `warstwa-nablonkowa-ziarnista`
          - powłoczka pochewki włosa – *cuticula vaginae pili* · s. 352 · p4 · S · warstwa 4 · `powloczka-pochewki-wlosa`
    - powłoczka włosa – *cuticula pili* · s. 350 · p4 · S · warstwa 3 · `powloczka-wlosa`
    - kora włosa – *cortex pili* · s. 350 · p4 · S · warstwa 2 · `kora-wlosa`
    - rdzeń włosa – *medulla pili* · s. 350 · p4 · S · warstwa 1 · `rdzen-wlosa`
    - mięsień przywłosowy – *musculus errector pili* · s. 352 · p3 · 3D+S · współczulne · bryły brak · `miesien-przywlosowy`
    - włos kolbowaty · s. 353 · p4 · S · `wlos-kolbowaty`
    - meszek płodowy – *lanugo* · s. 306 · p4 · S · `meszek-plodowy`
    - meszek stały – *vellus* · s. 349 · p4 · S · `meszek-staly`
    - włosy głowy – *capilli* · s. 349 · p4 · S · `wlosy-glowy`
    - włosy brody – *barba* · s. 349 · p4 · S · `wlosy-brody`
    - włosy pachy – *hirci* · s. 349 · p4 · S · `wlosy-pachy`
    - włosy łonowe – *pubes* · s. 349 · p4 · S · `wlosy-lonowe`
    - włosy nozdrzy przednich – *vibrissae* · s. 349 · p4 · S · `wlosy-nozdrzy-przednich`
    - włosy otworu słuchowego – *tragi* · s. 349 · p4 · S · `wlosy-otworu-sluchowego`
    - strumienie włosów – *flumina pilorum* · s. 349 · p4 · S · `strumienie-wlosow`
    - wiry włosów – *vortices pilorum* · s. 349 · p4 · S · `wiry-wlosow`
  - paznokcie – *ungues* · s. 302 · p4 · S · nazwa zbiorcza · `paznokcie`
    - korzeń paznokcia – *radix unguis* · s. 358 · p4 · S · `korzen-paznokcia`
      - obłączek – *lunula* · s. 358 · p4 · S · `oblaczek`
    - ciało paznokcia – *corpus unguis* · s. 358 · p4 · S · `cialo-paznokcia`
    - część wolna paznokcia · s. 358 · p4 · S · `czesc-wolna-paznokcia`
    - wał paznokcia – *vallum unguis* · s. 357 · p4 · S · `wal-paznokcia`
    - zatoka paznokcia – *sinus unguis* · s. 357 · p4 · S · `zatoka-paznokcia`
    - macierz paznokcia – *matrix unguis* · s. 358 · p4 · S · `macierz-paznokcia`
      - listewki macierzy paznokcia – *cristae matricis unguis* · s. 359 · p4 · S · `listewki-macierzy-paznokcia`
      - bruzdy macierzy paznokcia – *sulci matricis unguis* · s. 359 · p4 · S · `bruzdy-macierzy-paznokcia`
    - łoże paznokcia – *lectus unguis* · s. 359 · p4 · S · `loze-paznokcia`
    - obrąbek naskórkowy podpaznokciowy – *hyponychium* · s. 357 · p4 · S · `obrabek-naskorkowy-podpaznokciowy`
    - obrąbek naskórkowy paznokcia – *eponychium* · s. 357 · p4 · S · `obrabek-naskorkowy-paznokcia`
    - łuki tętnicze paznokcia · s. 360 · p4 · S · ×2 · `luki-tetnicze-paznokcia`

## Odsyłacze

Pełny wpis jest w rejestrze podanym w nagłówku.

### obwodowy układ nerwowy: `rejestr_obwodowy.json` (5)

- nerwy nadobojczykowe – *nervi supraclaviculares* · t. V, s. 29 · `nerwy-nadobojczykowe`
- nerwy międzyżebrowe – *nervi intercostales* · t. V, s. 89 · `nerwy-miedzyzebrowe`
- gałęzie sutkowe boczne – *rami mammarii laterales* · t. V, s. 93 · `galezie-sutkowe-boczne`
- gałęzie sutkowe przyśrodkowe – *rami mammarii mediales* · t. V, s. 94 · `galezie-sutkowe-przysrodkowe`
- pień współczulny – *truncus sympathicus* · t. V, s. 256 · `pien-wspolczulny`

### narząd wzroku: `rejestr_oko.json` (5)

- brew – *supercilium* · t. V, s. 558 · `brew`
- bruzda powiekowa dolna – *sulcus palpebralis inferior* · t. V, s. 559 · `bruzda-powiekowa-dolna`
- bruzda powiekowa górna – *sulcus palpebralis superior* · t. V, s. 559 · `bruzda-powiekowa-gorna`
- rzęsy – *cilia* · t. V, s. 559 · `rzesy`
- gruczoły tarczkowe – *glandulae tarsales* · t. V, s. 560 · `gruczoly-tarczkowe`

### narząd przedsionkowo-ślimakowy (ucho): `rejestr_ucho.json` (1)

- przewód słuchowy zewnętrzny chrzęstny – *meatus acusticus externus cartilagineus* · t. V, s. 394 · `przewod-sluchowy-zewnetrzny-chrzestny`

### czucie, smak i węch: `rejestr_smak-wech.json` (11)

- ciałka krańcowe nerwów – *corpuscula nervosa terminalia* · t. V, s. 362 · `cialka-krancowe-nerwow`
- kłębki nerwowe · t. V, s. 364 · `klebki-nerwowe`
- łąkotki dotykowe – *menisci tactus* · t. V, s. 364 · `lakotki-dotykowe`
- wolne zakończenia nerwowe · t. V, s. 364 · `wolne-zakonczenia-nerwowe`
- ciałka dotykowe – *corpuscula tactus* · t. V, s. 365 · `cialka-dotykowe`
- ciałka Ruffiniego · t. V, s. 366 · `cialka-ruffiniego`
- kolby końcowe – *clavae terminales* · t. V, s. 366 · `kolby-koncowe`
- ciałka blaszkowate – *corpuscula lamellosa* · t. V, s. 367 · `cialka-blaszkowate`
- ciałka buławkowate – *corpuscula bulboidea* · t. V, s. 367 · `cialka-bulawkowate`
- zakończenia nerwowe włosa · t. V, s. 368 · `zakonczenia-nerwowe-wlosa`
- zakończenia nerwowe otorbione – *corpuscula nervosa incapsulata* · t. V, s. 374 · `zakonczenia-nerwowe-otorbione`
