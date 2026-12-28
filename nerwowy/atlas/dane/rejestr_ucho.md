# Rejestr struktur: narząd przedsionkowo-ślimakowy (ucho)

386 struktur z pełnym wpisem – to samo co w `rejestr_ucho.json`, w postaci drzewa. Podział na okolice 3D i schematy: `sceny_ucho.json` (tryb Zmysły). Na końcu odsyłacze (64): struktury z innych części atlasu, które pojawiają się w tych scenach. Plik tworzy `narzedzia/kontrola_rejestrow.py --popraw` – nie poprawiać ręcznie.

Jak czytać wiersz: nazwa polska – *łacińska* · strona (tom V Bochenka, jeśli nie podano innego) · p1–p4: poziom · gdzie (3D, S – schemat) · numer warstwy, włókna, segmenty rdzenia, liczba członów – jeśli są · stan bryły 3D („miejsce” – do zaznaczenia na istniejącej bryle; „nazwa zbiorcza” – podświetla swoje części, spis w polu `czesci`) · `identyfikator`. Kolejność jak w opisie.

Poziom: 1 – na całej postaci, 2 – po wejściu w okolicę, 3 – przy zbliżeniu, 4 – w największym zbliżeniu albo tylko na schemacie.

| Część | struktur |
|---|---|
| narząd przedsionkowo-ślimakowy | 365 |
| tętnica szczękowa | 3 |
| tętnica gardłowa wstępująca | 2 |
| tętnica uszna tylna | 6 |
| tętnica skroniowa powierzchowna | 2 |
| tętnice bębenkowe | 1 |
| tętnica bębenkowa górna | 1 |
| gałąź szyjno-bębenkowa | 1 |
| gałąź skalista | 2 |
| tętnica kanału skrzydłowego | 1 |
| żyła uszna tylna | 1 |
| żyły przeduszne | 1 |

## narząd przedsionkowo-ślimakowy

- narząd przedsionkowo-ślimakowy – *organum vestibulocochleare* · s. 380 · p2 · 3D+S · nazwa zbiorcza · `narzad-przedsionkowo-slimakowy`
  - ucho zewnętrzne – *auris externa* · s. 381 · p2 · 3D+S · nazwa zbiorcza · `ucho-zewnetrzne`
    - małżowina uszna – *auricula* · s. 386 · p2 · 3D+S · bryła jest · `malzowina-uszna`
      - powierzchnia boczna małżowiny · s. 386 · p4 · S · nazwa zbiorcza · `powierzchnia-boczna-malzowiny`
      - powierzchnia przyśrodkowa małżowiny · s. 388 · p4 · S · nazwa zbiorcza · `powierzchnia-przysrodkowa-malzowiny`
        - wyniosłość muszli – *eminentia conchae* · s. 388 · p4 · S · `wynioslosc-muszli`
        - wyniosłość dołka trójkątnego – *eminentia fossae triangularis* · s. 388 · p4 · S · `wynioslosc-dolka-trojkatnego`
        - wyniosłość czółenka – *eminentia scaphae* · s. 388 · p4 · S · `wynioslosc-czolenka`
        - dół grobelki – *fossa anthelicis* · s. 388 · p4 · S · `dol-grobelki`
      - obrąbek – *helix* · s. 387 · p3 · 3D+S · nazwa zbiorcza · `obrabek`
        - odnoga obrąbka – *crus helicis* · s. 387 · p4 · 3D+S · bryła częściowa · `odnoga-obrabka`
        - obrąbek przedni – *helix anterior* · s. 387 · p4 · S · `obrabek-przedni`
        - obrąbek górny – *helix superior* · s. 387 · p4 · S · `obrabek-gorny`
        - obrąbek tylny – *helix posterior* · s. 387 · p4 · S · `obrabek-tylny`
        - guzek małżowiny – *tuberculum auriculae* · s. 388 · p4 · S · `guzek-malzowiny`
      - grobelka – *anthelix* · s. 387 · p3 · 3D+S · nazwa zbiorcza · `grobelka`
        - trzon grobelki – *truncus anthelicis* · s. 387 · p4 · S · `trzon-grobelki`
        - odnogi grobelki – *crura anthelicis* · s. 387 · p4 · S · nazwa zbiorcza · `odnogi-grobelki`
          - odnoga górna grobelki – *crus superius anthelicis* · s. 387 · p4 · S · `odnoga-gorna-grobelki`
          - odnoga dolna grobelki – *crus inferius anthelicis* · s. 387 · p4 · S · `odnoga-dolna-grobelki`
      - dół trójkątny – *fossa triangularis* · s. 387 · p3 · 3D+S · bryła częściowa · `dol-trojkatny`
      - czółenko – *scapha* · s. 388 · p3 · 3D+S · bryła częściowa · `czolenko`
      - muszla małżowiny – *concha auriculae* · s. 387 · p3 · 3D+S · nazwa zbiorcza · `muszla-malzowiny`
        - łódka muszli – *cymba conchae* · s. 387 · p4 · S · `lodka-muszli`
        - jama muszli – *cavum conchae* · s. 387 · p4 · S · `jama-muszli`
      - skrawek – *tragus* · s. 387 · p3 · 3D+S · bryła częściowa · `skrawek`
        - guzek nadskrawkowy – *tuberculum supratragicum* · s. 387 · p4 · S · `guzek-nadskrawkowy`
      - przeciwskrawek – *antitragus* · s. 387 · p3 · 3D+S · bryła częściowa · `przeciwskrawek`
      - wcięcie międzyskrawkowe – *incisura intertragica* · s. 387 · p4 · 3D+S · miejsce · `wciecie-miedzyskrawkowe`
      - płatek małżowiny – *lobulus auriculae* · s. 387 · p3 · 3D+S · bryła częściowa · `platek-malzowiny`
      - wcięcie przednie ucha – *incisura auris anterior* · s. 387 · p4 · S · `wciecie-przednie-ucha`
      - bruzda tylna małżowiny – *sulcus auriculae posterior* · s. 387 · p4 · S · `bruzda-tylna-malzowiny`
      - więzadła uszne – *ligamenta auricularia* · s. 392 · p4 · S · nazwa zbiorcza · `wiezadla-uszne`
        - więzadło uszne przednie – *ligamentum auriculare anterius* · s. 392 · p4 · S · `wiezadlo-uszne-przednie`
        - więzadło uszne górne – *ligamentum auriculare superius* · s. 392 · p4 · S · `wiezadlo-uszne-gorne`
        - więzadło uszne tylne – *ligamentum auriculare posterius* · s. 392 · p4 · S · `wiezadlo-uszne-tylne`
        - więzadło pierścieniowate przewodu słuchowego zewnętrznego – *ligamentum anulare meatus acustici externi* · s. 392 · p4 · S · `wiezadlo-pierscieniowate-przewodu-sluchowego-zewnetrznego`
      - mięśnie uszne · s. 392 · p4 · S · ruchowe · nazwa zbiorcza · `miesnie-uszne`
        - mięsień uszny przedni – *musculus auricularis anterior* · s. 392 · p4 · S · ruchowe · `miesien-uszny-przedni`
        - mięsień uszny górny – *musculus auricularis superior* · s. 392 · p4 · S · ruchowe · `miesien-uszny-gorny`
        - mięsień uszny tylny – *musculus auricularis posterior* · s. 392 · p4 · S · ruchowe · `miesien-uszny-tylny`
      - właściwe mięśnie małżowiny usznej · s. 392 · p4 · S · ruchowe · nazwa zbiorcza · `wlasciwe-miesnie-malzowiny-usznej`
        - mięsień skrawka – *musculus tragicus* · s. 393 · p4 · S · ruchowe · `miesien-skrawka`
        - mięsień przeciwskrawka – *musculus antitragicus* · s. 394 · p4 · S · ruchowe · `miesien-przeciwskrawka`
        - mięsień większy obrąbka – *musculus helicis major* · s. 394 · p4 · S · ruchowe · `miesien-wiekszy-obrabka`
        - mięsień mniejszy obrąbka – *musculus helicis minor* · s. 394 · p4 · S · ruchowe · `miesien-mniejszy-obrabka`
        - mięsień poprzeczny małżowiny – *musculus transversus auriculae* · s. 394 · p4 · S · ruchowe · `miesien-poprzeczny-malzowiny`
        - mięsień skośny małżowiny – *musculus obliquus auriculae* · s. 394 · p4 · S · ruchowe · `miesien-skosny-malzowiny`
    - chrząstka ucha zewnętrznego – *cartilago auris externae* · s. 389 · p4 · S · nazwa zbiorcza · `chrzastka-ucha-zewnetrznego`
      - chrząstka małżowiny usznej – *cartilago auriculae* · s. 389 · p4 · S · `chrzastka-malzowiny-usznej`
        - ogon obrąbka – *cauda helicis* · s. 390 · p4 · S · `ogon-obrabka`
        - szczelina przeciwskrawkowo-obrąbkowa – *fissura antitragohelicina* · s. 390 · p4 · S · `szczelina-przeciwskrawkowo-obrabkowa`
        - kolec obrąbka – *spina helicis* · s. 390 · p4 · S · `kolec-obrabka`
        - mostek ucha – *ponticulus auris* · s. 390 · p4 · S · `mostek-ucha`
      - chrząstka przewodu słuchowego – *cartilago meatus acustici* · s. 390 · p3 · 3D+S · bryły brak · `chrzastka-przewodu-sluchowego`
        - blaszka skrawka – *lamina tragi* · s. 392 · p4 · S · `blaszka-skrawka`
        - wcięcia chrząstki przewodu słuchowego – *incisurae cartilaginis meatus acustici* · s. 391 · p4 · S · nazwa zbiorcza · `wciecia-chrzastki-przewodu-sluchowego`
          - wcięcie większe chrząstki przewodu słuchowego – *incisura major cartilaginis meatus acustici* · s. 391 · p4 · S · `wciecie-wieksze-chrzastki-przewodu-sluchowego`
          - wcięcie mniejsze chrząstki przewodu słuchowego – *incisura minor cartilaginis meatus acustici* · s. 391 · p4 · S · `wciecie-mniejsze-chrzastki-przewodu-sluchowego`
      - cieśń chrząstki ucha – *isthmus cartilaginis auris* · s. 390 · p4 · S · `ciesn-chrzastki-ucha`
      - wcięcie krańcowe ucha – *incisura terminalis auris* · s. 391 · p4 · S · `wciecie-krancowe-ucha`
    - przewód słuchowy zewnętrzny – *meatus acusticus externus* · s. 394 · p2 · 3D+S · nazwa zbiorcza · `przewod-sluchowy-zewnetrzny`
      - przewód słuchowy zewnętrzny chrzęstny – *meatus acusticus externus cartilagineus* · s. 394 · p3 · 3D+S · bryły brak · `przewod-sluchowy-zewnetrzny-chrzestny`
        - część włóknista przewodu słuchowego – *pars fibrosa meatus acustici externi* · s. 396 · p4 · S · `czesc-wloknista-przewodu-sluchowego`
      - przewód słuchowy zewnętrzny kostny – *meatus acusticus externus osseus* · s. 394 · p3 · 3D+S · bryła częściowa · `przewod-sluchowy-zewnetrzny-kostny`
        - zachyłek przewodu słuchowego zewnętrznego – *recessus meatus acustici externi* · s. 395 · p4 · 3D+S · miejsce · `zachylek-przewodu-sluchowego-zewnetrznego`
        - bruzda bębenkowa – *sulcus tympanicus* · s. 396 · p4 · 3D+S · miejsce · `bruzda-bebenkowa`
        - wcięcie bębenkowe – *incisura tympanica* · s. 396 · p4 · 3D+S · miejsce · `wciecie-bebenkowe`
      - cieśń przewodu słuchowego zewnętrznego – *isthmus meatus acustici externi* · s. 396 · p4 · 3D+S · miejsce · `ciesn-przewodu-sluchowego-zewnetrznego`
      - otwór słuchowy zewnętrzny – *porus acusticus externus* · s. 396 · p3 · 3D+S · miejsce · `otwor-sluchowy-zewnetrzny`
  - ucho środkowe – *auris media* · s. 381 · p2 · 3D+S · nazwa zbiorcza · `ucho-srodkowe`
    - błona bębenkowa – *membrana tympani* · s. 400 · p2 · 3D+S · nazwa zbiorcza · `blona-bebenkowa`
      - część napięta błony bębenkowej – *pars tensa membranae tympani* · s. 400 · p3 · 3D+S · bryła częściowa · `czesc-napieta-blony-bebenkowej`
        - trójkąt międzypromienisty – *trigonum interradiale* · s. 404 · p4 · S · `trojkat-miedzypromienisty`
      - część wiotka błony bębenkowej – *pars flaccida membranae tympani* · s. 401 · p3 · 3D+S · bryła częściowa · `czesc-wiotka-blony-bebenkowej`
      - pierścień włóknisto-chrząstkowy – *anulus fibrocartilagineus* · s. 401 · p3 · 3D+S · bryły brak · `pierscien-wloknisto-chrzastkowy`
      - pępek błony bębenkowej – *umbo membranae tympani* · s. 402 · p3 · 3D+S · miejsce · `pepek-blony-bebenkowej`
      - prążek młoteczka – *stria mallearis* · s. 401 · p4 · 3D+S · miejsce · `prazek-mloteczka`
      - wyniosłość młoteczkowa – *prominentia mallearis* · s. 402 · p4 · 3D+S · miejsce · `wynioslosc-mloteczkowa`
      - prążek błony bębenkowej przedni – *stria membranae tympani anterior* · s. 401 · p4 · S · `prazek-blony-bebenkowej-przedni`
      - prążek błony bębenkowej tylny – *stria membranae tympani posterior* · s. 401 · p4 · S · `prazek-blony-bebenkowej-tylny`
      - stożek świetlny · s. 402 · p4 · S · `stozek-swietlny`
      - ćwiartki błony bębenkowej · s. 402 · p4 · S · nazwa zbiorcza · `cwiartki-blony-bebenkowej`
        - ćwiartka przednio-górna błony bębenkowej · s. 402 · p4 · S · `cwiartka-przednio-gorna-blony-bebenkowej`
        - ćwiartka tylno-górna błony bębenkowej · s. 402 · p4 · S · `cwiartka-tylno-gorna-blony-bebenkowej`
        - ćwiartka przednio-dolna błony bębenkowej · s. 402 · p4 · S · `cwiartka-przednio-dolna-blony-bebenkowej`
        - ćwiartka tylno-dolna błony bębenkowej · s. 402 · p4 · S · `cwiartka-tylno-dolna-blony-bebenkowej`
      - okolica nadpępkowa – *regio supraumbilicalis* · s. 402 · p4 · S · nazwa zbiorcza · `okolica-nadpepkowa`
      - okolica podpępkowa – *regio infraumbilicalis* · s. 402 · p4 · S · nazwa zbiorcza · `okolica-podpepkowa`
      - warstwa skórna błony bębenkowej – *stratum cutaneum membranae tympani* · s. 404 · p4 · S · warstwa 1 · `warstwa-skorna-blony-bebenkowej`
      - blaszka właściwa błony bębenkowej – *lamina propria membranae tympani* · s. 404 · p4 · S · nazwa zbiorcza · `blaszka-wlasciwa-blony-bebenkowej`
        - warstwa włókien promienistych błony bębenkowej – *stratum radiatum membranae tympani* · s. 404 · p4 · S · warstwa 2 · `warstwa-wlokien-promienistych-blony-bebenkowej`
        - warstwa włókien okrężnych błony bębenkowej – *stratum circulare membranae tympani* · s. 404 · p4 · S · warstwa 3 · `warstwa-wlokien-okreznych-blony-bebenkowej`
      - warstwa śluzowa błony bębenkowej – *stratum mucosum membranae tympani* · s. 404 · p4 · S · warstwa 4 · `warstwa-sluzowa-blony-bebenkowej`
      - tętnica zewnętrzna rękojeści – *arteria manubrii externa* · s. 407 · p4 · S · `tetnica-zewnetrzna-rekojesci`
      - tętnica wewnętrzna rękojeści – *arteria manubrii interna* · s. 407 · p4 · S · `tetnica-wewnetrzna-rekojesci`
      - splot żylny rękojeści – *plexus venosus manubrii* · s. 407 · p4 · S · `splot-zylny-rekojesci`
      - splot żylny przybrzeżny błony bębenkowej – *plexus venosus marginalis* · s. 407 · p4 · S · `splot-zylny-przybrzezny-blony-bebenkowej`
        - żyła okrężna błony bębenkowej – *vena circularis membranae tympani* · s. 407 · p4 · S · `zyla-okrezna-blony-bebenkowej`
    - jama bębenkowa – *cavum tympani* · s. 407 · p2 · 3D+S · nazwa zbiorcza · `jama-bebenkowa`
      - ściana pokrywkowa – *paries tegmentalis* · s. 408 · p3 · 3D+S · nazwa zbiorcza · `sciana-pokrywkowa`
        - pokrywka jamy bębenkowej – *tegmen tympani* · s. 408 · p4 · 3D+S · bryły brak · `pokrywka-jamy-bebenkowej`
          - komórki pokrywkowe – *cellulae tegmentales* · s. 408 · p4 · S · `komorki-pokrywkowe`
          - otwór górny kanalika bębenkowego – *apertura superior canaliculi tympanici* · s. 409 · p4 · S · `otwor-gorny-kanalika-bebenkowego`
        - szczelina skalisto-łuskowa – *fissura petrosquamosa* · s. 432 · p4 · S · `szczelina-skalisto-luskowa`
      - ściana żyły szyjnej – *paries jugularis* · s. 408 · p3 · 3D+S · nazwa zbiorcza · `sciana-zyly-szyjnej`
        - dół szyjny – *fossa jugularis* · s. 408 · p4 · 3D+S · miejsce · `dol-szyjny`
          - opuszka górna żyły szyjnej wewnętrznej – *bulbus superior venae jugularis* · s. 408 · p4 · 3D+S · bryły brak · `opuszka-gorna-zyly-szyjnej-wewnetrznej`
        - komórki bębenkowe – *cellulae tympanicae* · s. 408 · p4 · S · `komorki-bebenkowe`
        - dołek skalisty – *fossula petrosa* · s. 409 · p4 · S · `dolek-skalisty`
          - otwór dolny kanalika bębenkowego – *apertura inferior canaliculi tympanici* · s. 409 · p4 · S · `otwor-dolny-kanalika-bebenkowego`
        - wyniosłość rylcowata – *prominentia styloidea* · s. 409 · p4 · S · `wynioslosc-rylcowata`
      - ściana błędnikowa – *paries labyrinthicus* · s. 409 · p3 · 3D+S · nazwa zbiorcza · `sciana-blednikowa`
        - wzgórek – *promontorium* · s. 409 · p3 · 3D+S · bryła częściowa · `wzgorek`
          - bruzda wzgórka – *sulcus promontorii* · s. 409 · p4 · 3D+S · miejsce · `bruzda-wzgorka`
        - dołek okienka przedsionka – *fossula fenestrae vestibuli* · s. 409 · p4 · S · `dolek-okienka-przedsionka`
        - okienko przedsionka – *fenestra vestibuli* · s. 409 · p3 · 3D+S · miejsce · `okienko-przedsionka`
        - dołek okienka ślimaka – *fossula fenestrae cochleae* · s. 409 · p4 · S · `dolek-okienka-slimaka`
        - okienko ślimaka – *fenestra cochleae* · s. 409 · p3 · 3D+S · bryła jest · `okienko-slimaka`
          - błona bębenkowa wtórna – *membrana tympani secundaria* · s. 409 · p4 · 3D+S · bryła jest · `blona-bebenkowa-wtorna`
          - grzebień okienka ślimaka – *crista fenestrae cochleae* · s. 411 · p4 · S · `grzebien-okienka-slimaka`
        - podpora wzgórka – *subiculum promontorii* · s. 411 · p4 · S · `podpora-wzgorka`
        - mostek wzgórka – *ponticulus promontorii* · s. 411 · p4 · S · `mostek-wzgorka`
        - zatoka bębenkowa – *sinus tympani* · s. 411 · p4 · 3D+S · bryły brak · `zatoka-bebenkowa`
        - wyniosłość kanału nerwu twarzowego – *prominentia canalis facialis* · s. 411 · p4 · 3D+S · bryła częściowa · `wynioslosc-kanalu-nerwu-twarzowego`
        - wyniosłość kanału półkolistego bocznego – *prominentia canalis semicircularis lateralis* · s. 411 · p4 · 3D+S · bryła częściowa · `wynioslosc-kanalu-polkolistego-bocznego`
        - wyrostek ślimakowaty – *processus cochleariformis* · s. 411 · p4 · 3D+S · bryły brak · `wyrostek-slimakowaty`
      - ściana błoniasta – *paries membranaceus* · s. 411 · p3 · 3D+S · nazwa zbiorcza · `sciana-bloniasta`
        - ściana boczna zachyłka nadbębenkowego · s. 412 · p4 · S · `sciana-boczna-zachylka-nadbebenkowego`
        - kolec bębenkowy większy – *spina tympanica major* · s. 412 · p4 · S · `kolec-bebenkowy-wiekszy`
        - kolec bębenkowy mniejszy – *spina tympanica minor* · s. 419 · p4 · S · `kolec-bebenkowy-mniejszy`
      - ściana szyjno-tętnicza – *paries caroticus* · s. 412 · p3 · 3D+S · nazwa zbiorcza · `sciana-szyjno-tetnicza`
        - kanał mięśniowo-trąbkowy – *canalis musculotubarius* · s. 413 · p4 · 3D+S · nazwa zbiorcza · `kanal-miesniowo-trabkowy`
          - półkanał mięśnia napinacza błony bębenkowej – *semicanalis musculi tensoris tympani* · s. 420 · p4 · 3D+S · bryły brak · `polkanal-miesnia-napinacza-blony-bebenkowej`
          - półkanał trąbki słuchowej – *semicanalis tubae auditivae* · s. 429 · p4 · 3D+S · bryły brak · `polkanal-trabki-sluchowej`
          - przegroda kanału mięśniowo-trąbkowego – *septum canalis musculotubarii* · s. 411 · p4 · 3D+S · bryły brak · `przegroda-kanalu-miesniowo-trabkowego`
        - kanaliki szyjno-bębenkowe – *canaliculi caroticotympanici* · s. 413 · p4 · S · `kanaliki-szyjno-bebenkowe`
        - kanał tętnicy szyjnej – *canalis caroticus* · s. 413 · p4 · 3D+S · miejsce · `kanal-tetnicy-szyjnej`
      - ściana sutkowa – *paries mastoideus* · s. 413 · p3 · 3D+S · nazwa zbiorcza · `sciana-sutkowa`
        - wejście do jamy sutkowej – *aditus ad antrum* · s. 412 · p3 · 3D+S · bryły brak · `wejscie-do-jamy-sutkowej`
        - dół kowadełka – *fossa incudis* · s. 413 · p4 · 3D+S · miejsce · `dol-kowadelka`
        - wyniosłość piramidowa jamy bębenkowej – *eminentia pyramidalis cavi tympani* · s. 413 · p3 · 3D+S · bryły brak · `wynioslosc-piramidowa-jamy-bebenkowej`
        - otwór bębenkowy kanalika struny bębenkowej – *apertura tympanica canaliculi chordae tympani* · s. 413 · p4 · 3D+S · miejsce · `otwor-bebenkowy-kanalika-struny-bebenkowej`
        - zatoka tylna jamy bębenkowej – *sinus posterior* · s. 413 · p4 · S · nazwa spoza podręcznika · `zatoka-tylna-jamy-bebenkowej`
        - kanalik struny bębenkowej – *canaliculus chordae tympani* · s. 413 · p4 · S · nazwa zbiorcza · `kanalik-struny-bebenkowej`
          - droga tylna struny bębenkowej – *iter chordae posterius* · s. 413 · p4 · S · `droga-tylna-struny-bebenkowej`
          - droga przednia struny bębenkowej – *iter chordae anterius* · s. 413 · p4 · S · `droga-przednia-struny-bebenkowej`
      - zachyłek nadbębenkowy – *recessus epitympanicus* · s. 412 · p3 · 3D+S · bryły brak · `zachylek-nadbebenkowy`
      - część środkowa jamy bębenkowej – *mesotympanum* · s. 413 · p3 · 3D+S · bryły brak · `czesc-srodkowa-jamy-bebenkowej`
      - zachyłek podbębenkowy – *recessus hypotympanicus* · s. 413 · p3 · 3D+S · bryły brak · `zachylek-podbebenkowy`
      - fałd struny bębenkowej – *plica chordae tympani* · s. 422 · p4 · S · nazwa zbiorcza · `fald-struny-bebenkowej`
        - fałd młoteczkowy przedni – *plica mallearis anterior* · s. 422 · p4 · S · `fald-mloteczkowy-przedni`
        - fałd młoteczkowy tylny – *plica mallearis posterior* · s. 422 · p4 · S · `fald-mloteczkowy-tylny`
      - fałd kowadełka – *plica incudis* · s. 422 · p4 · S · `fald-kowadelka`
      - fałd strzemiączka – *plica stapedis* · s. 422 · p4 · S · `fald-strzemiaczka`
      - fałd poprzeczny jamy bębenkowej – *plica transversa cavi tympani* · s. 422 · p4 · S · `fald-poprzeczny-jamy-bebenkowej`
      - zachyłek górny błony bębenkowej – *recessus membranae tympani superior* · s. 422 · p4 · S · `zachylek-gorny-blony-bebenkowej`
      - zachyłek przedni błony bębenkowej – *recessus membranae tympani anterior* · s. 422 · p4 · S · `zachylek-przedni-blony-bebenkowej`
      - zachyłek tylny błony bębenkowej – *recessus membranae tympani posterior* · s. 423 · p4 · S · `zachylek-tylny-blony-bebenkowej`
    - kosteczki słuchowe – *ossicula auditus* · s. 414 · p2 · 3D+S · nazwa zbiorcza · `kosteczki-sluchowe`
      - młoteczek – *malleus* · s. 415 · p2 · 3D+S · bryła jest · `mloteczek`
        - głowa młoteczka – *caput mallei* · s. 415 · p3 · 3D+S · bryła częściowa · `glowa-mloteczka`
        - szyjka młoteczka – *collum mallei* · s. 415 · p4 · 3D+S · bryła częściowa · `szyjka-mloteczka`
          - grzebień młoteczka – *crista mallei* · s. 415 · p4 · S · `grzebien-mloteczka`
        - rękojeść młoteczka – *manubrium mallei* · s. 415 · p3 · 3D+S · bryła częściowa · `rekojesc-mloteczka`
        - wyrostek boczny młoteczka – *processus lateralis mallei* · s. 415 · p4 · 3D+S · bryła częściowa · `wyrostek-boczny-mloteczka`
        - wyrostek przedni młoteczka – *processus anterior mallei* · s. 415 · p4 · 3D+S · bryły brak · `wyrostek-przedni-mloteczka`
      - kowadełko – *incus* · s. 416 · p2 · 3D+S · bryła jest · `kowadelko`
        - trzon kowadełka – *corpus incudis* · s. 416 · p3 · 3D+S · bryła częściowa · `trzon-kowadelka`
        - odnoga krótka kowadełka – *crus breve incudis* · s. 416 · p3 · 3D+S · bryła częściowa · `odnoga-krotka-kowadelka`
        - odnoga długa kowadełka – *crus longum incudis* · s. 416 · p3 · 3D+S · bryła częściowa · `odnoga-dluga-kowadelka`
          - wyrostek soczewkowaty – *processus lenticularis* · s. 417 · p4 · 3D+S · bryła częściowa · `wyrostek-soczewkowaty`
      - strzemiączko – *stapes* · s. 417 · p2 · 3D+S · bryła jest · `strzemiaczko`
        - głowa strzemiączka – *caput stapedis* · s. 417 · p4 · 3D+S · bryła częściowa · `glowa-strzemiaczka`
        - szyjka strzemiączka – *collum stapedis* · s. 417 · p4 · S · `szyjka-strzemiaczka`
        - odnoga przednia strzemiączka – *crus anterius stapedis* · s. 417 · p4 · 3D+S · bryła częściowa · `odnoga-przednia-strzemiaczka`
        - odnoga tylna strzemiączka – *crus posterius stapedis* · s. 417 · p4 · 3D+S · bryła częściowa · `odnoga-tylna-strzemiaczka`
        - podstawa strzemiączka – *basis stapedis* · s. 417 · p3 · 3D+S · bryła częściowa · `podstawa-strzemiaczka`
          - grzebień strzemiączka – *crista stapedis* · s. 417 · p4 · S · `grzebien-strzemiaczka`
          - mięsień gładki strzemiączka – *musculus fixator stapedis* · s. 420 · p4 · S · `miesien-gladki-strzemiaczka`
        - bruzda strzemiączka – *sulcus stapedis* · s. 417 · p4 · S · `bruzda-strzemiaczka`
      - staw kowadełkowo-młoteczkowy – *articulatio incudomallearis* · s. 418 · p4 · 3D+S · miejsce · `staw-kowadelkowo-mloteczkowy`
      - staw kowadełkowo-strzemiączkowy – *articulatio incudostapedia* · s. 418 · p4 · 3D+S · miejsce · `staw-kowadelkowo-strzemiaczkowy`
      - więzadła kosteczek słuchowych – *ligamenta ossiculorum auditus* · s. 418 · p3 · 3D+S · nazwa zbiorcza · `wiezadla-kosteczek-sluchowych`
        - więzadło przednie młoteczka – *ligamentum mallei anterius* · s. 419 · p4 · 3D+S · bryły brak · `wiezadlo-przednie-mloteczka`
        - więzadło górne młoteczka – *ligamentum mallei superius* · s. 419 · p4 · 3D+S · bryły brak · `wiezadlo-gorne-mloteczka`
        - więzadło boczne młoteczka – *ligamentum mallei laterale* · s. 419 · p4 · 3D+S · bryły brak · `wiezadlo-boczne-mloteczka`
        - więzadło osiowe · s. 419 · p4 · S · nazwa zbiorcza · `wiezadlo-osiowe`
        - więzadło górne kowadełka – *ligamentum incudis superius* · s. 419 · p4 · 3D+S · bryły brak · `wiezadlo-gorne-kowadelka`
        - więzadło tylne kowadełka – *ligamentum incudis posterius* · s. 419 · p4 · 3D+S · bryły brak · `wiezadlo-tylne-kowadelka`
        - błona strzemiączkowa – *membrana stapedis* · s. 417 · p4 · 3D+S · bryły brak · `blona-strzemiaczkowa`
        - więzadło pierścieniowate strzemiączka – *ligamentum anulare stapedis* · s. 419 · p4 · 3D+S · bryły brak · `wiezadlo-pierscieniowate-strzemiaczka`
    - mięsień napinacz błony bębenkowej – *musculus tensor tympani* · s. 419 · p3 · 3D+S · ruchowe · bryły brak · `miesien-napinacz-blony-bebenkowej`
    - mięsień strzemiączkowy – *musculus stapedius* · s. 420 · p3 · 3D+S · ruchowe · bryły brak · `miesien-strzemiaczkowy`
    - jama sutkowa – *antrum mastoideum* · s. 423 · p2 · 3D+S · bryły brak · `jama-sutkowa`
      - komórki sutkowe – *cellulae mastoideae* · s. 424 · p3 · 3D+S · bryły brak · `komorki-sutkowe`
        - komórki leżące dokoła jamy sutkowej – *cellulae periantrales* · s. 424 · p4 · S · `komorki-lezace-dokola-jamy-sutkowej`
    - trąbka słuchowa – *tuba auditiva* · s. 427 · p2 · 3D+S · nazwa zbiorcza · `trabka-sluchowa`
      - ujście bębenkowe trąbki słuchowej – *ostium tympanicum tubae auditivae* · s. 427 · p3 · 3D+S · miejsce · `ujscie-bebenkowe-trabki-sluchowej`
      - część kostna trąbki słuchowej – *pars ossea tubae auditivae* · s. 429 · p3 · 3D+S · bryły brak · `czesc-kostna-trabki-sluchowej`
        - komórki trąbkowe – *cellulae tubariae* · s. 429 · p4 · S · `komorki-trabkowe`
      - cieśń trąbki słuchowej – *isthmus tubae auditivae* · s. 429 · p3 · 3D+S · miejsce · `ciesn-trabki-sluchowej`
      - część chrzęstna trąbki słuchowej – *pars cartilaginea tubae auditivae* · s. 429 · p3 · 3D+S · bryły brak · `czesc-chrzestna-trabki-sluchowej`
        - chrząstka trąbki słuchowej – *cartilago tubae auditivae* · s. 430 · p3 · 3D+S · nazwa zbiorcza · `chrzastka-trabki-sluchowej`
          - blaszka przyśrodkowa chrząstki trąbki słuchowej – *lamina cartilaginis medialis* · s. 430 · p4 · 3D+S · bryły brak · `blaszka-przysrodkowa-chrzastki-trabki-sluchowej`
          - blaszka boczna chrząstki trąbki słuchowej – *lamina cartilaginis lateralis* · s. 430 · p4 · 3D+S · bryły brak · `blaszka-boczna-chrzastki-trabki-sluchowej`
        - blaszka błoniasta trąbki słuchowej – *lamina membranacea tubae auditivae* · s. 430 · p4 · 3D+S · bryły brak · `blaszka-bloniasta-trabki-sluchowej`
        - przewód bezpieczeństwa · s. 431 · p4 · S · `przewod-bezpieczenstwa`
        - szpara pomocnicza · s. 431 · p4 · S · `szpara-pomocnicza`
      - ujście gardłowe trąbki słuchowej – *ostium pharyngeum tubae auditivae* · s. 427 · p3 · 3D+S · miejsce · `ujscie-gardlowe-trabki-sluchowej`
        - wał trąbkowy – *torus tubarius* · s. 430 · p4 · 3D+S · bryły brak · `wal-trabkowy`
          - migdałek trąbkowy – *tonsilla tubaria* · s. 431 · p4 · S · `migdalek-trabkowy`
        - zachyłek gardłowy – *recessus pharyngeus* · s. 431 · p4 · 3D+S · miejsce · `zachylek-gardlowy`
      - mięsień napinacz podniebienia miękkiego – *musculus tensor veli palatini* · s. 432 · p3 · 3D+S · ruchowe · bryła jest · `miesien-napinacz-podniebienia-miekkiego`
      - mięsień dźwigacz podniebienia miękkiego – *musculus levator veli palatini* · s. 432 · p3 · 3D+S · ruchowe · bryła jest · `miesien-dzwigacz-podniebienia-miekkiego`
      - mięsień trąbkowo-gardłowy – *musculus salpingopharyngeus* · s. 430 · p3 · 3D+S · ruchowe · bryła jest · `miesien-trabkowo-gardlowy`
  - ucho wewnętrzne – *auris interna* · s. 383 · p2 · 3D+S · nazwa zbiorcza · `ucho-wewnetrzne`
    - błędnik – *labyrinthus* · s. 383 · p2 · 3D+S · nazwa zbiorcza · `blednik`
      - błędnik kostny – *labyrinthus osseus* · s. 385 · p2 · 3D+S · nazwa zbiorcza · `blednik-kostny`
        - przedsionek – *vestibulum* · s. 440 · p2 · 3D+S · nazwa zbiorcza · `przedsionek`
          - ściana przyśrodkowa przedsionka · s. 440 · p4 · S · nazwa zbiorcza · `sciana-przysrodkowa-przedsionka`
            - zachyłek kulisty – *recessus sphericus* · s. 441 · p4 · 3D+S · miejsce · `zachylek-kulisty`
            - zachyłek eliptyczny – *recessus ellipticus* · s. 441 · p4 · 3D+S · miejsce · `zachylek-eliptyczny`
            - zachyłek ślimakowy – *recessus cochlearis* · s. 441 · p4 · S · `zachylek-slimakowy`
            - grzebień przedsionka – *crista vestibuli* · s. 441 · p4 · S · `grzebien-przedsionka`
              - piramida przedsionka – *pyramis vestibuli* · s. 441 · p4 · S · `piramida-przedsionka`
            - plamki sitkowate – *maculae cribrosae* · s. 441 · p4 · S · nazwa zbiorcza · `plamki-sitkowate`
              - plamka sitkowata górna – *macula cribrosa superior* · s. 441 · p4 · S · `plamka-sitkowata-gorna`
              - plamka sitkowata środkowa – *macula cribrosa media* · s. 441 · p4 · S · `plamka-sitkowata-srodkowa`
              - plamka sitkowata dolna – *macula cribrosa inferior* · s. 441 · p4 · S · `plamka-sitkowata-dolna`
          - ściana boczna przedsionka · s. 440 · p4 · S · nazwa zbiorcza · `sciana-boczna-przedsionka`
          - wodociąg przedsionka – *aqueductus vestibuli* · s. 441 · p4 · 3D+S · bryły brak · `wodociag-przedsionka`
            - otwór wewnętrzny wodociągu przedsionka – *apertura interna aqueductus vestibuli* · s. 441 · p4 · S · `otwor-wewnetrzny-wodociagu-przedsionka`
            - otwór zewnętrzny wodociągu przedsionka – *apertura externa aqueductus vestibuli* · s. 441 · p4 · S · `otwor-zewnetrzny-wodociagu-przedsionka`
        - kanały półkoliste kostne – *canales semicirculares ossei* · s. 441 · p2 · 3D+S · nazwa zbiorcza · `kanaly-polkoliste-kostne`
          - kanał półkolisty przedni – *canalis semicircularis anterior* · s. 443 · p3 · 3D+S · bryła jest · `kanal-polkolisty-przedni`
            - wyniosłość łukowata – *eminentia arcuata* · s. 439 · p4 · S · `wynioslosc-lukowata`
            - dół podłukowy – *fossa subarcuata* · s. 440 · p4 · S · `dol-podlukowy`
          - kanał półkolisty tylny – *canalis semicircularis posterior* · s. 443 · p3 · 3D+S · bryła jest · `kanal-polkolisty-tylny`
          - kanał półkolisty boczny – *canalis semicircularis lateralis* · s. 443 · p3 · 3D+S · bryła jest · `kanal-polkolisty-boczny`
          - bańki kostne – *ampullae osseae* · s. 442 · p4 · 3D+S · nazwa zbiorcza · `banki-kostne`
            - bańka kostna przednia – *ampulla ossea anterior* · s. 443 · p4 · 3D+S · bryła częściowa · `banka-kostna-przednia`
            - bańka kostna tylna – *ampulla ossea posterior* · s. 443 · p4 · 3D+S · bryła częściowa · `banka-kostna-tylna`
            - bańka kostna boczna – *ampulla ossea lateralis* · s. 443 · p4 · 3D+S · bryła częściowa · `banka-kostna-boczna`
          - odnoga bańkowa kanału półkolistego – *crus ampullare* · s. 442 · p4 · S · `odnoga-bankowa-kanalu-polkolistego`
          - odnoga pojedyncza kanału półkolistego – *crus simplex* · s. 442 · p4 · S · `odnoga-pojedyncza-kanalu-polkolistego`
          - odnoga wspólna kanałów półkolistych – *crus commune* · s. 442 · p3 · 3D+S · bryła częściowa · `odnoga-wspolna-kanalow-polkolistych`
        - ślimak – *cochlea* · s. 444 · p2 · 3D+S · nazwa zbiorcza · `slimak`
          - podstawa ślimaka – *basis cochleae* · s. 444 · p4 · 3D+S · miejsce · `podstawa-slimaka`
          - osklepek ślimaka – *cupula cochleae* · s. 444 · p4 · 3D+S · bryła częściowa · `osklepek-slimaka`
          - wrzecionko – *modiolus* · s. 445 · p3 · 3D+S · bryły brak · `wrzecionko`
            - blaszka wrzecionka – *lamina modioli* · s. 445 · p4 · S · `blaszka-wrzecionka`
            - kanały podłużne wrzecionka – *canales longitudinales modioli* · s. 445 · p4 · S · `kanaly-podluzne-wrzecionka`
            - kanał spiralny wrzecionka – *canalis spiralis modioli* · s. 449 · p4 · S · `kanal-spiralny-wrzecionka`
            - kanał środkowy wrzecionka – *canalis centralis modioli* · s. 449 · p4 · S · `kanal-srodkowy-wrzecionka`
          - kanał spiralny ślimaka – *canalis spiralis cochleae* · s. 445 · p3 · 3D+S · nazwa zbiorcza · `kanal-spiralny-slimaka`
            - zakręt podstawny ślimaka · s. 454 · p4 · 3D+S · bryła częściowa · `zakret-podstawny-slimaka`
            - zakręt środkowy ślimaka · s. 454 · p4 · S · `zakret-srodkowy-slimaka`
            - zakręt szczytowy ślimaka · s. 454 · p4 · S · `zakret-szczytowy-slimaka`
            - otwór przedsionkowy ślimaka – *apertura vestibularis cochleae* · s. 445 · p4 · S · `otwor-przedsionkowy-slimaka`
            - schody przedsionka – *scala vestibuli* · s. 446 · p3 · 3D+S · bryła jest · `schody-przedsionka`
            - schody bębenka – *scala tympani* · s. 446 · p3 · 3D+S · bryła jest · `schody-bebenka`
          - blaszka spiralna kostna – *lamina spiralis ossea* · s. 445 · p3 · 3D+S · bryły brak · `blaszka-spiralna-kostna`
            - haczyk blaszki spiralnej – *hamulus laminae spiralis* · s. 446 · p4 · S · `haczyk-blaszki-spiralnej`
            - rąbek blaszki spiralnej kostnej – *limbus laminae spiralis osseae* · s. 464 · p4 · S · nazwa zbiorcza · `rabek-blaszki-spiralnej-kostnej`
              - warga przedsionkowa rąbka – *labium limbi vestibulare* · s. 464 · p4 · S · `warga-przedsionkowa-rabka`
              - warga bębenkowa rąbka – *labium limbi tympanicum* · s. 464 · p4 · S · `warga-bebenkowa-rabka`
                - otworki nerwowe – *foramina nervosa* · s. 464 · p4 · S · `otworki-nerwowe`
              - bruzda spiralna wewnętrzna – *sulcus spiralis internus* · s. 464 · p4 · S · `bruzda-spiralna-wewnetrzna`
          - blaszka spiralna wtórna – *lamina spiralis secundaria* · s. 446 · p4 · S · `blaszka-spiralna-wtorna`
          - szpara osklepka – *helicotrema* · s. 446 · p4 · 3D+S · miejsce · `szpara-osklepka`
          - kanalik ślimaka – *canaliculus cochleae* · s. 446 · p4 · S · `kanalik-slimaka`
            - otwór wewnętrzny kanalika ślimaka – *apertura interna canaliculi cochleae* · s. 446 · p4 · S · `otwor-wewnetrzny-kanalika-slimaka`
            - otwór zewnętrzny kanalika ślimaka – *apertura externa canaliculi cochleae* · s. 446 · p4 · S · `otwor-zewnetrzny-kanalika-slimaka`
      - przestrzeń przychłonkowa – *spatium perilymphaticum* · s. 385 · p3 · 3D+S · nazwa zbiorcza · `przestrzen-przychlonkowa`
        - przychłonka – *perilympha* · s. 385 · p4 · S · `przychlonka`
        - zbiornik przychłonkowy przedsionka – *cisterna perilymphatica vestibuli* · s. 474 · p4 · S · `zbiornik-przychlonkowy-przedsionka`
        - przewody przychłonkowe – *ductus perilymphatici* · s. 474 · p4 · S · `przewody-przychlonkowe`
        - więzadła błędnika – *ligamenta labyrinthi* · s. 453 · p4 · S · `wiezadla-blednika`
      - błędnik błoniasty – *labyrinthus membranaceus* · s. 451 · p2 · 3D+S · nazwa zbiorcza · `blednik-bloniasty`
        - śródchłonka – *endolympha* · s. 383 · p4 · S · `srodchlonka`
        - łagiewka – *utriculus* · s. 452 · p3 · 3D+S · bryły brak · `lagiewka`
          - zachyłek górny łagiewki – *recessus superior utriculi* · s. 452 · p4 · S · `zachylek-gorny-lagiewki`
          - zatoka tylna łagiewki – *sinus posterior utriculi* · s. 452 · p4 · S · `zatoka-tylna-lagiewki`
          - plamka łagiewki – *macula utriculi* · s. 458 · p4 · 3D+S · czuciowe · bryły brak · `plamka-lagiewki`
        - woreczek – *sacculus* · s. 453 · p3 · 3D+S · bryły brak · `woreczek`
          - plamka woreczka – *macula sacculi* · s. 454 · p4 · 3D+S · czuciowe · bryły brak · `plamka-woreczka`
        - przewód łagiewkowo-woreczkowy – *ductus utriculosaccularis* · s. 452 · p4 · 3D+S · bryły brak · `przewod-lagiewkowo-woreczkowy`
        - przewód śródchłonki – *ductus endolymphaticus* · s. 456 · p4 · 3D+S · bryły brak · `przewod-srodchlonki`
          - worek śródchłonki – *saccus endolymphaticus* · s. 456 · p4 · 3D+S · bryły brak · `worek-srodchlonki`
        - przewód łączący – *ductus reuniens* · s. 453 · p4 · 3D+S · bryły brak · `przewod-laczacy`
        - przewody półkoliste – *ductus semicirculares* · s. 453 · p3 · 3D+S · nazwa zbiorcza · `przewody-polkoliste`
          - przewód półkolisty przedni – *ductus semicircularis anterior* · s. 453 · p4 · 3D+S · bryły brak · `przewod-polkolisty-przedni`
          - przewód półkolisty tylny – *ductus semicircularis posterior* · s. 453 · p4 · 3D+S · bryły brak · `przewod-polkolisty-tylny`
          - przewód półkolisty boczny – *ductus semicircularis lateralis* · s. 453 · p4 · 3D+S · bryły brak · `przewod-polkolisty-boczny`
          - bańka błoniasta – *ampulla membranacea* · s. 453 · p4 · 3D+S · ×3 · bryły brak · `banka-bloniasta`
            - grzebień bańkowy – *crista ampullaris* · s. 453 · p4 · 3D+S · czuciowe · ×3 · bryły brak · `grzebien-bankowy`
              - osklepek grzebienia bańkowego – *cupula cristae ampullaris* · s. 458 · p4 · S · `osklepek-grzebienia-bankowego`
            - bruzda bańkowa – *sulcus ampullaris* · s. 453 · p4 · S · `bruzda-bankowa`
          - odnoga błoniasta wspólna – *crus membranaceum commune* · s. 453 · p4 · S · `odnoga-bloniasta-wspolna`
          - odnoga błoniasta pojedyncza – *crus membranaceum simplex* · s. 453 · p4 · S · `odnoga-bloniasta-pojedyncza`
        - przewód ślimakowy – *ductus cochlearis* · s. 454 · p3 · 3D+S · nazwa zbiorcza · `przewod-slimakowy`
          - kątnica przedsionkowa – *cecum vestibulare* · s. 455 · p4 · S · `katnica-przedsionkowa`
          - kątnica osklepkowa – *cecum cupulare* · s. 454 · p4 · S · `katnica-osklepkowa`
          - ściana przedsionkowa przewodu ślimakowego – *paries vestibularis ductus cochlearis* · s. 455 · p4 · S · `sciana-przedsionkowa-przewodu-slimakowego`
          - ściana bębenkowa przewodu ślimakowego – *paries tympanicus ductus cochlearis* · s. 455 · p4 · S · `sciana-bebenkowa-przewodu-slimakowego`
            - pas łukowaty – *zona arcuata* · s. 465 · p4 · S · `pas-lukowaty`
            - pas grzebieniasty – *zona pectinata* · s. 465 · p4 · S · `pas-grzebieniasty`
            - naczynie spiralne – *vas spirale* · s. 478 · p4 · S · `naczynie-spiralne`
          - ściana zewnętrzna przewodu ślimakowego – *paries externus ductus cochlearis* · s. 455 · p4 · S · nazwa zbiorcza · `sciana-zewnetrzna-przewodu-slimakowego`
            - więzadło spiralne ślimaka – *ligamentum spirale cochleae* · s. 455 · p4 · S · `wiezadlo-spiralne-slimaka`
              - grzebień przedsionkowy – *crista vestibularis* · s. 455 · p4 · S · `grzebien-przedsionkowy`
              - grzebień podstawny – *crista basilaris* · s. 455 · p4 · S · `grzebien-podstawny`
            - prążek naczyniowy – *stria vascularis* · s. 455 · p4 · S · `prazek-naczyniowy`
            - wyniosłość spiralna – *prominentia spiralis* · s. 455 · p4 · S · `wynioslosc-spiralna`
              - naczynie wystające – *vas prominens* · s. 479 · p4 · S · `naczynie-wystajace`
            - bruzda spiralna zewnętrzna – *sulcus spiralis externus* · s. 462 · p4 · S · `bruzda-spiralna-zewnetrzna`
          - narząd spiralny – *organum spirale* · s. 455 · p4 · 3D+S · czuciowe · nazwa zbiorcza · `narzad-spiralny`
            - komórki włoskowate wewnętrzne – *cellulae sensoriepitheliales pilosae internae* · s. 467 · p4 · S · czuciowe · `komorki-wloskowate-wewnetrzne`
            - komórki włoskowate zewnętrzne – *cellulae sensoriepitheliales pilosae externae* · s. 467 · p4 · S · czuciowe · `komorki-wloskowate-zewnetrzne`
            - komórki filara wewnętrznego – *cellulae columnae internae* · s. 465 · p4 · S · `komorki-filara-wewnetrznego`
            - komórki filara zewnętrznego – *cellulae columnae externae* · s. 465 · p4 · S · `komorki-filara-zewnetrznego`
            - komórki falangowe wewnętrzne – *cellulae phalangeae internae* · s. 465 · p4 · S · `komorki-falangowe-wewnetrzne`
            - komórki falangowe zewnętrzne – *cellulae phalangeae externae* · s. 465 · p4 · S · `komorki-falangowe-zewnetrzne`
            - komórki graniczne wewnętrzne – *cellulae limitantes internae* · s. 465 · p4 · S · `komorki-graniczne-wewnetrzne`
            - komórki graniczne zewnętrzne – *cellulae limitantes externae* · s. 465 · p4 · S · `komorki-graniczne-zewnetrzne`
            - komórki podporowe wewnętrzne – *cellulae sustentantes internae* · s. 465 · p4 · S · `komorki-podporowe-wewnetrzne`
            - komórki podporowe zewnętrzne – *cellulae sustentantes externae* · s. 465 · p4 · S · `komorki-podporowe-zewnetrzne`
            - tunel wewnętrzny – *cuniculus internus* · s. 469 · p4 · S · `tunel-wewnetrzny`
            - przestrzeń przytunelowa – *paracuniculus* · s. 469 · p4 · S · `przestrzen-przytunelowa`
            - tunel zewnętrzny – *cuniculus externus* · s. 470 · p4 · S · `tunel-zewnetrzny`
            - trzecia chłonka · s. 469 · p4 · S · `trzecia-chlonka`
            - błona siatkowata – *membrana reticularis* · s. 470 · p4 · S · `blona-siatkowata`
            - błona pokrywająca – *membrana tectoria* · s. 471 · p4 · S · `blona-pokrywajaca`
      - naczynia błędnika – *vasa labyrinthi* · s. 447 · p4 · S · nazwa zbiorcza · `naczynia-blednika`
        - tętnica błędnika – *arteria labyrinthi* · s. 476 · p4 · S · `tetnica-blednika`
          - tętnica przedsionkowa – *arteria vestibularis* · s. 476 · p4 · S · `tetnica-przedsionkowa`
          - tętnica przedsionkowo-ślimakowa – *arteria vestibulocochlearis* · s. 476 · p4 · S · `tetnica-przedsionkowo-slimakowa`
            - gałąź przedsionkowa tętnicy przedsionkowo-ślimakowej – *ramus vestibularis arteriae vestibulocochlearis* · s. 476 · p4 · S · `galaz-przedsionkowa-tetnicy-przedsionkowo-slimakowej`
            - gałąź ślimakowa tętnicy przedsionkowo-ślimakowej – *ramus cochlearis arteriae vestibulocochlearis* · s. 477 · p4 · S · `galaz-slimakowa-tetnicy-przedsionkowo-slimakowej`
          - tętnica ślimakowa – *arteria cochlearis* · s. 477 · p4 · S · `tetnica-slimakowa`
        - żyła wodociągu przedsionka – *vena aqueductus vestibuli* · s. 478 · p4 · S · `zyla-wodociagu-przedsionka`
        - żyła kanalika ślimaka – *vena canaliculi cochleae* · s. 479 · p4 · S · `zyla-kanalika-slimaka`
          - żyła wrzecionka wspólna – *vena modioli communis* · s. 479 · p4 · S · `zyla-wrzecionka-wspolna`
            - żyła spiralna przednia – *vena spiralis anterior* · s. 479 · p4 · S · `zyla-spiralna-przednia`
            - żyła spiralna tylna – *vena spiralis posterior* · s. 479 · p4 · S · `zyla-spiralna-tylna`
          - żyła przedsionkowo-ślimakowa – *vena vestibulocochlearis* · s. 479 · p4 · S · `zyla-przedsionkowo-slimakowa`
            - żyła przedsionkowa przednia – *vena vestibularis anterior* · s. 479 · p4 · S · `zyla-przedsionkowa-przednia`
            - żyła przedsionkowa tylna – *vena vestibularis posterior* · s. 479 · p4 · S · `zyla-przedsionkowa-tylna`
            - żyła okienka okrągłego – *vena fenestrae rotundae* · s. 479 · p4 · S · `zyla-okienka-okraglego`
        - żyły błędnika – *venae labyrinthi* · s. 479 · p4 · S · `zyly-blednika`
    - otwór słuchowy wewnętrzny – *porus acusticus internus* · s. 447 · p3 · 3D+S · miejsce · `otwor-sluchowy-wewnetrzny`
    - dno przewodu słuchowego wewnętrznego – *fundus meatus acustici interni* · s. 447 · p4 · 3D+S · nazwa zbiorcza · `dno-przewodu-sluchowego-wewnetrznego`
      - grzebień poprzeczny – *crista transversa* · s. 447 · p4 · S · `grzebien-poprzeczny`
      - pole przedsionkowe górne – *area vestibularis superior* · s. 447 · p4 · S · `pole-przedsionkowe-gorne`
      - pole przedsionkowe dolne – *area vestibularis inferior* · s. 448 · p4 · S · `pole-przedsionkowe-dolne`
      - pole ślimaka – *area cochleae* · s. 448 · p4 · S · `pole-slimaka`
        - pasmo spiralne dziurkowate – *tractus spiralis foraminosus* · s. 448 · p4 · S · `pasmo-spiralne-dziurkowate`
        - otwór środkowy ślimaka – *foramen centrale cochleae* · s. 449 · p4 · S · `otwor-srodkowy-slimaka`
      - otwór pojedynczy – *foramen singulare* · s. 448 · p4 · S · `otwor-pojedynczy`
    - narząd przedsionkowy · s. 458 · p4 · S · czuciowe · nazwa zbiorcza · `narzad-przedsionkowy`
      - błona kamyczkowa – *membrana statoconiorum* · s. 459 · p4 · S · `blona-kamyczkowa`
        - kamyczki błędnikowe – *statoconia* · s. 459 · p4 · S · `kamyczki-blednikowe`
      - komórki zmysłowe narządu przedsionkowego · s. 461 · p4 · S · czuciowe · ×2 · `komorki-zmyslowe-narzadu-przedsionkowego`
      - komórki zrębowe narządu przedsionkowego · s. 461 · p4 · S · `komorki-zrebowe-narzadu-przedsionkowego`

## tętnica szczękowa

- tętnica szczękowa – *arteria maxillaris* · s. 434 · p4 · S · `tetnica-szczekowa`
  - tętnica uszna głęboka – *arteria auricularis profunda* · s. 398 · p4 · S · `tetnica-uszna-gleboka`
  - tętnica bębenkowa przednia – *arteria tympanica anterior* · s. 434 · p4 · S · `tetnica-bebenkowa-przednia`

## tętnica gardłowa wstępująca

- tętnica gardłowa wstępująca – *arteria pharyngea ascendens* · s. 434 · p4 · S · `tetnica-gardlowa-wstepujaca`
  - tętnica bębenkowa dolna – *arteria tympanica inferior* · s. 434 · p4 · S · `tetnica-bebenkowa-dolna`

## tętnica uszna tylna

- tętnica uszna tylna · s. 398 · p4 · S · `tetnica-uszna-tylna`
  - tętnica rylcowo-sutkowa · s. 434 · p4 · S · `tetnica-rylcowo-sutkowa`
    - tętnica bębenkowa tylna – *arteria tympanica posterior* · s. 434 · p4 · S · `tetnica-bebenkowa-tylna`
    - gałąź strzemiączkowa – *ramus stapedius* · s. 434 · p4 · S · `galaz-strzemiaczkowa`
    - gałęzie sutkowe do komórek sutkowych – *rami mastoidei* · s. 435 · p4 · S · `galezie-sutkowe-do-komorek-sutkowych`
  - gałęzie uszne tylne – *rami auriculares posteriores* · s. 398 · p4 · S · `galezie-uszne-tylne`

## tętnica skroniowa powierzchowna

- tętnica skroniowa powierzchowna · s. 398 · p4 · S · `tetnica-skroniowa-powierzchowna`
  - gałęzie uszne przednie – *rami auriculares anteriores* · s. 398 · p4 · S · `galezie-uszne-przednie`

## tętnice bębenkowe

- tętnice bębenkowe – *arteriae tympanicae* · s. 434 · p4 · S · nazwa zbiorcza · `tetnice-bebenkowe`

## tętnica bębenkowa górna

- tętnica bębenkowa górna – *arteria tympanica superior* · s. 434 · p4 · S · `tetnica-bebenkowa-gorna`

## gałąź szyjno-bębenkowa

- gałąź szyjno-bębenkowa – *ramus caroticotympanicus* · s. 434 · p4 · S · `galaz-szyjno-bebenkowa`

## gałąź skalista

- gałąź skalista – *ramus petrosus* · s. 432 · p4 · S · `galaz-skalista`
  - gałęzie skalisto-łuskowe – *rami petrosquamosi* · s. 435 · p4 · S · `galezie-skalisto-luskowe`

## tętnica kanału skrzydłowego

- tętnica kanału skrzydłowego – *arteria canalis pterygoidei* · s. 432 · p4 · S · `tetnica-kanalu-skrzydlowego`

## żyła uszna tylna

- żyła uszna tylna – *vena auricularis posterior* · s. 398 · p4 · S · `zyla-uszna-tylna`

## żyły przeduszne

- żyły przeduszne – *venae preauriculares* · s. 398 · p4 · S · `zyly-przeduszne`

## Odsyłacze

Pełny wpis jest w rejestrze podanym w nagłówku.

### obwodowy układ nerwowy: `rejestr_obwodowy.json` (51)

- gałąź przednia nerwu usznego wielkiego – *ramus anterior nervi auricularis magni* · t. V, s. 28 · `galaz-przednia-nerwu-usznego-wielkiego`
- gałąź tylna nerwu usznego wielkiego – *ramus posterior nervi auricularis magni* · t. V, s. 28 · `galaz-tylna-nerwu-usznego-wielkiego`
- nerw potyliczny mniejszy – *nervus occipitalis minor* · t. V, s. 28 · `nerw-potyliczny-mniejszy`
- nerw uszny wielki – *nervus auricularis magnus* · t. V, s. 28 · `nerw-uszny-wielki`
- nerw językowo-gardłowy – *nervus glossopharyngeus* · t. V, s. 161 · `nerw-jezykowo-gardlowy`
- nerw przedsionkowo-ślimakowy – *nervus vestibulocochlearis* · t. V, s. 161 · `nerw-przedsionkowo-slimakowy`
- nerw twarzowy – *nervus facialis* · t. V, s. 161 · `nerw-twarzowy`
- część przedsionkowa nerwu przedsionkowo-ślimakowego – *pars vestibularis nervi vestibulocochlearis* · t. V, s. 170 · `czesc-przedsionkowa-nerwu-przedsionkowo-slimakowego`
- część ślimakowa nerwu przedsionkowo-ślimakowego – *pars cochlearis nervi vestibulocochlearis* · t. V, s. 170 · `czesc-slimakowa-nerwu-przedsionkowo-slimakowego`
- nerw bańkowy boczny – *nervus ampullaris lateralis* · t. V, s. 170 · `nerw-bankowy-boczny`
- nerw bańkowy przedni – *nervus ampullaris anterior* · t. V, s. 170 · `nerw-bankowy-przedni`
- nerw łagiewkowy – *nervus utricularis* · t. V, s. 170 · `nerw-lagiewkowy`
- nerw woreczkowy – *nervus saccularis* · t. V, s. 170 · `nerw-woreczkowy`
- przewód słuchowy wewnętrzny – *meatus acusticus internus* · t. V, s. 170 · `przewod-sluchowy-wewnetrzny`
- zwój przedsionkowy – *ganglion vestibulare* · t. V, s. 170 · `zwoj-przedsionkowy`
- zwój spiralny – *ganglion spirale* · t. V, s. 170 · `zwoj-spiralny`
- gałąź dolna nerwu przedsionka – *ramus inferior nervi vestibuli* · t. V, s. 171 · `galaz-dolna-nerwu-przedsionka`
- gałąź górna nerwu przedsionka – *ramus superior nervi vestibuli* · t. V, s. 171 · `galaz-gorna-nerwu-przedsionka`
- nerw bańkowy tylny – *nervus ampullaris posterior* · t. V, s. 171 · `nerw-bankowy-tylny`
- kąt móżdżkowo-mostowy · t. V, s. 172 · `kat-mozdzkowo-mostowy`
- korzeń dolny nerwu przedsionkowo-ślimakowego – *radix inferior nervi vestibulocochlearis* · t. V, s. 172 · `korzen-dolny-nerwu-przedsionkowo-slimakowego`
- korzeń górny nerwu przedsionkowo-ślimakowego – *radix superior nervi vestibulocochlearis* · t. V, s. 172 · `korzen-gorny-nerwu-przedsionkowo-slimakowego`
- gałąź gardłowa zwoju skrzydłowo-podniebiennego – *ramus pharyngeus ganglii pterygopalatini* · t. V, s. 196 · `galaz-gardlowa-zwoju-skrzydlowo-podniebiennego`
- nerw żuchwowy – *nervus mandibularis* · t. V, s. 198 · `nerw-zuchwowy`
- nerw mięśnia napinacza błony bębenkowej – *nervus musculi tensoris tympani* · t. V, s. 199 · `nerw-miesnia-napinacza-blony-bebenkowej`
- nerw mięśnia napinacza podniebienia miękkiego – *nervus musculi tensoris veli palatini* · t. V, s. 199 · `nerw-miesnia-napinacza-podniebienia-miekkiego`
- nerw uszno-skroniowy – *nervus auriculotemporalis* · t. V, s. 204 · `nerw-uszno-skroniowy`
- gałąź błony bębenkowej – *ramus membranae tympani* · t. V, s. 205 · `galaz-blony-bebenkowej`
- nerw przewodu słuchowego zewnętrznego – *nervus meatus acustici externi* · t. V, s. 205 · `nerw-przewodu-sluchowego-zewnetrznego`
- nerw skalisty mniejszy – *nervus petrosus minor* · t. V, s. 205 · `nerw-skalisty-mniejszy`
- nerwy uszne przednie – *nervi auriculares anteriores* · t. V, s. 205 · `nerwy-uszne-przednie`
- zwój uszny – *ganglion oticum* · t. V, s. 205 · `zwoj-uszny`
- zwój kolanka – *ganglion geniculi* · t. V, s. 212 · `zwoj-kolanka`
- kanał nerwu twarzowego · t. V, s. 215 · `kanal-nerwu-twarzowego`
- pole nerwu twarzowego – *area nervi facialis* · t. V, s. 215 · `pole-nerwu-twarzowego`
- nerw strzemiączkowy – *nervus stapedius* · t. V, s. 216 · `nerw-strzemiaczkowy`
- struna bębenkowa – *chorda tympani* · t. V, s. 216 · `struna-bebenkowa`
- gałąź łącząca nerwu twarzowego ze splotem bębenkowym – *ramus communicans cum plexu tympanico* · t. V, s. 217 · `galaz-laczaca-nerwu-twarzowego-ze-splotem-bebenkowym`
- nerw uszny tylny – *nervus auricularis posterior* · t. V, s. 217 · `nerw-uszny-tylny`
- szczelina skalisto-bębenkowa – *fissura petrotympanica* · t. V, s. 217 · `szczelina-skalisto-bebenkowa`
- gałąź uszna nerwu usznego tylnego – *ramus auricularis nervi auricularis posterioris* · t. V, s. 218 · `galaz-uszna-nerwu-usznego-tylnego`
- zwój dolny nerwu językowo-gardłowego – *ganglion inferius nervi glossopharyngei* · t. V, s. 221 · `zwoj-dolny-nerwu-jezykowo-gardlowego`
- kanalik bębenkowy – *canaliculus tympanicus* · t. V, s. 222 · `kanalik-bebenkowy`
- nerw bębenkowy – *nervus tympanicus* · t. V, s. 222 · `nerw-bebenkowy`
- gałęzie bębenkowe – *rami tympanici* · t. V, s. 223 · `galezie-bebenkowe`
- nerwy szyjno-bębenkowe – *nervi caroticotympanici* · t. V, s. 223 · `nerwy-szyjno-bebenkowe`
- splot bębenkowy – *plexus tympanicus* · t. V, s. 223 · `splot-bebenkowy`
- gałąź trąbkowa – *ramus tubarius* · t. V, s. 224 · `galaz-trabkowa`
- splot gardłowy – *plexus pharyngeus* · t. V, s. 227 · `splot-gardlowy`
- gałąź uszna nerwu błędnego – *ramus auricularis nervi vagi* · t. V, s. 229 · `galaz-uszna-nerwu-blednego`
- splot szyjno-tętniczy wewnętrzny – *plexus caroticus internus* · t. V, s. 270 · `splot-szyjno-tetniczy-wewnetrzny`

### pień mózgu: `rejestr_pien.json` (2)

- jądra ślimakowe – *nuclei cochleares* · t. IV, s. 179 · `jadra-slimakowe`
- jądra przedsionkowe – *nuclei vestibulares* · t. IV, s. 181 · `jadra-przedsionkowe`

### kresomózgowie: `rejestr_kresomozgowie.json` (1)

- płat skroniowy – *lobus temporalis* · t. IV, s. 316 · `plat-skroniowy`

### drogi nerwowe, naczynia, opony i płyn: `rejestr_drogi-opony.json` (9)

- tętnica szyjna wewnętrzna – *arteria carotis interna* · t. IV, s. 423 · `tetnica-szyjna-wewnetrzna`
- tętnica dolna przednia móżdżku – *arteria cerebelli inferior anterior* · t. IV, s. 426 · `tetnica-dolna-przednia-mozdzku`
- opona twarda – *dura mater* · t. IV, s. 445 · `opona-twarda`
- płyn mózgowo-rdzeniowy – *liquor cerebrospinalis* · t. IV, s. 445 · `plyn-mozgowo-rdzeniowy`
- jama podpajęczynówkowa – *cavum subarachnoideale* · t. IV, s. 447 · `jama-podpajeczynowkowa`
- zatoka esowata – *sinus sigmoideus* · t. V (dawne wydanie), s. 470 · `zatoka-esowata`
- tętnica oponowa środkowa – *arteria meningea media* · t. IV, s. 472 · `tetnica-oponowa-srodkowa`
- zatoka skalista górna – *sinus petrosus superior* · t. V (dawne wydanie), s. 472 · `zatoka-skalista-gorna`
- zatoka skalista dolna – *sinus petrosus inferior* · t. V (dawne wydanie), s. 473 · `zatoka-skalista-dolna`

### powłoka wspólna (skóra i jej przydatki): `rejestr_skora.json` (1)

- gruczoły woskowinowe – *glandulae ceruminosae* · t. V, s. 335 · `gruczoly-woskowinowe`
