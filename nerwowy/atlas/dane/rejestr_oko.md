# Rejestr struktur: narząd wzroku

270 struktur z pełnym wpisem – to samo co w `rejestr_oko.json`, w postaci drzewa. Podział na okolice 3D i schematy: `sceny_oko.json` (tryb Zmysły). Na końcu odsyłacze (82): struktury z innych części atlasu, które pojawiają się w tych scenach. Plik tworzy `narzedzia/kontrola_rejestrow.py --popraw` – nie poprawiać ręcznie.

Jak czytać wiersz: nazwa polska – *łacińska* · strona (tom V Bochenka, jeśli nie podano innego) · p1–p4: poziom · gdzie (3D, S – schemat) · numer warstwy, włókna, segmenty rdzenia, liczba członów – jeśli są · stan bryły 3D („miejsce” – do zaznaczenia na istniejącej bryle; „nazwa zbiorcza” – podświetla swoje części, spis w polu `czesci`) · `identyfikator`. Kolejność jak w opisie. „3D” obejmuje też widoki okolic.

Poziom: 1 – na całej postaci, 2 – po wejściu w okolicę, 3 – przy zbliżeniu, 4 – w największym zbliżeniu albo tylko na schemacie.

| Część | struktur |
|---|---|
| narząd wzroku | 270 |
| – oko | 142 |
| – naczynia oka i oczodołu | 31 |
| – narządy dodatkowe oka | 79 |
| – oczodół | 17 |

## narząd wzroku

- narząd wzroku – *organum visus* · s. 507 · p2 · 3D+S · nazwa zbiorcza · `narzad-wzroku`

### oko

- oko – *oculus* · s. 507 · p2 · 3D+S · nazwa zbiorcza · `oko`
  - gałka oczna – *bulbus oculi* · s. 507 · p2 · 3D+S · bryła jest · `galka-oczna`
    - biegun przedni gałki ocznej – *polus anterior bulbi oculi* · s. 508 · p4 · 3D+S · miejsce · `biegun-przedni-galki-ocznej`
    - biegun tylny gałki ocznej – *polus posterior bulbi oculi* · s. 508 · p4 · 3D+S · miejsce · `biegun-tylny-galki-ocznej`
    - równik gałki ocznej – *equator bulbi oculi* · s. 508 · p4 · 3D+S · miejsce · `rownik-galki-ocznej`
    - południki gałki ocznej – *meridiani bulbi oculi* · s. 508 · p4 · 3D+S · miejsce · `poludniki-galki-ocznej`
    - oś zewnętrzna gałki ocznej – *axis bulbi externus* · s. 508 · p4 · 3D+S · miejsce · `os-zewnetrzna-galki-ocznej`
    - oś wewnętrzna gałki ocznej – *axis bulbi internus* · s. 508 · p4 · S · `os-wewnetrzna-galki-ocznej`
    - oś optyczna – *axis opticus* · s. 508 · p4 · S · `os-optyczna`
    - oś widzenia – *linea visus* · s. 508 · p4 · 3D+S · miejsce · `os-widzenia`
    - ściana gałki ocznej · s. 509 · p2 · 3D+S · nazwa zbiorcza · `sciana-galki-ocznej`
      - błona włóknista gałki ocznej – *tunica fibrosa bulbi* · s. 509 · p2 · 3D+S · nazwa zbiorcza · `blona-wloknista-galki-ocznej`
        - rogówka – *cornea* · s. 509 · p2 · 3D+S · czuciowe · bryła jest · `rogowka`
          - nabłonek przedni rogówki – *epithelium anterius corneae* · s. 510 · p4 · S · warstwa 1 · `nablonek-przedni-rogowki`
          - blaszka graniczna przednia rogówki – *lamina limitans anterior corneae* · s. 510 · p4 · S · warstwa 2 · `blaszka-graniczna-przednia-rogowki`
          - istota właściwa rogówki – *substantia propria corneae* · s. 510 · p4 · S · warstwa 3 · `istota-wlasciwa-rogowki`
          - blaszka graniczna tylna rogówki – *lamina limitans posterior corneae* · s. 511 · p4 · S · warstwa 4 · `blaszka-graniczna-tylna-rogowki`
          - nabłonek tylny rogówki – *epithelium posterius corneae* · s. 511 · p4 · S · warstwa 5 · `nablonek-tylny-rogowki`
          - rąbek rogówki – *limbus corneae* · s. 511 · p3 · 3D+S · miejsce · `rabek-rogowki`
            - przybrzeżny pierścień naczyniowy · s. 511 · p4 · S · `przybrzezny-pierscien-naczyniowy`
        - bruzda twardówki – *sulcus sclerae* · s. 508 · p4 · 3D+S · miejsce · `bruzda-twardowki`
        - twardówka – *sclera* · s. 512 · p2 · 3D+S · czuciowe · bryła jest · `twardowka`
          - blaszka nadtwardówkowa – *lamina episcleralis* · s. 513 · p4 · S · warstwa 1 · `blaszka-nadtwardowkowa`
          - istota właściwa twardówki – *substantia propria sclerae* · s. 513 · p4 · S · warstwa 2 · `istota-wlasciwa-twardowki`
          - blaszka brunatna twardówki – *lamina fusca sclerae* · s. 513 · p4 · S · warstwa 3 · `blaszka-brunatna-twardowki`
          - kanał twardówki – *canalis sclerae* · s. 512 · p4 · 3D+S · miejsce · `kanal-twardowki`
          - blaszka sitowa twardówki – *lamina cribrosa sclerae* · s. 512 · p4 · 3D+S · bryły brak · `blaszka-sitowa-twardowki`
          - zatoka żylna twardówki – *sinus venosus sclerae* · s. 513 · p3 · 3D+S · bryły brak · `zatoka-zylna-twardowki`
            - żyły wodne · s. 514 · p4 · S · ×1 · `zyly-wodne`
          - ostroga twardówkowa – *calcar sclerae* · s. 514 · p4 · S · `ostroga-twardowkowa`
      - błona naczyniowa gałki ocznej – *tunica vasculosa bulbi* · s. 515 · p2 · 3D+S · nazwa zbiorcza · `blona-naczyniowa-galki-ocznej`
        - naczyniówka – *choroidea* · s. 515 · p2 · 3D+S · bryła jest · `naczyniowka`
          - blaszka nadnaczyniówkowa – *lamina suprachoroidea* · s. 515 · p4 · S · warstwa 1 · `blaszka-nadnaczyniowkowa`
          - przestrzeń przynaczyniówkowa – *spatium perichoroideale* · s. 515 · p4 · S · `przestrzen-przynaczyniowkowa`
          - blaszka naczyniowa naczyniówki – *lamina vasculosa choroideae* · s. 515 · p4 · S · warstwa 2 · `blaszka-naczyniowa-naczyniowki`
          - blaszka naczyń włosowatych – *lamina choroidocapillaris* · s. 515 · p4 · S · warstwa 3 · `blaszka-naczyn-wlosowatych`
          - blaszka podstawna naczyniówki – *lamina basalis choroideae* · s. 517 · p4 · S · warstwa 4 · `blaszka-podstawna-naczyniowki`
          - splot naczyniówki – *plexus gangliosus choroideae* · s. 557 · p4 · S · `splot-naczyniowki`
        - ciało rzęskowe – *corpus ciliare* · s. 515 · p2 · 3D+S · czuciowe, współczulne, przywspółczulne · bryła jest · `cialo-rzeskowe`
          - część płaska ciała rzęskowego – *pars plana corporis ciliaris* · s. 517 · p4 · 3D+S · bryła częściowa · `czesc-plaska-ciala-rzeskowego`
          - wieniec rzęskowy – *corona ciliaris* · s. 518 · p3 · 3D+S · bryła jest · `wieniec-rzeskowy`
            - wyrostki rzęskowe – *processus ciliares* · s. 518 · p4 · 3D+S · ×1 · bryła częściowa · `wyrostki-rzeskowe`
          - mięsień rzęskowy – *musculus ciliaris* · s. 518 · p3 · 3D+S · warstwa 2 · przywspółczulne, współczulne · bryły brak · `miesien-rzeskowy`
            - włókna południkowe mięśnia rzęskowego – *fibrae meridionales musculi ciliaris* · s. 518 · p4 · S · `wlokna-poludnikowe-miesnia-rzeskowego`
            - włókna skośne mięśnia rzęskowego – *fibrae obliquae musculi ciliaris* · s. 518 · p4 · S · `wlokna-skosne-miesnia-rzeskowego`
            - włókna okrężne mięśnia rzęskowego – *fibrae circulares musculi ciliaris* · s. 518 · p4 · S · `wlokna-okrezne-miesnia-rzeskowego`
          - warstwa naczyniowa ciała rzęskowego – *stratum vasculosum corporis ciliaris* · s. 520 · p4 · S · warstwa 3 · `warstwa-naczyniowa-ciala-rzeskowego`
          - blaszka podstawna ciała rzęskowego – *lamina basalis* · s. 520 · p4 · S · warstwa 4 · `blaszka-podstawna-ciala-rzeskowego`
          - błona graniczna wewnętrzna ciała rzęskowego – *membrana limitans interna corporis ciliaris* · s. 521 · p4 · S · warstwa 6 · `blona-graniczna-wewnetrzna-ciala-rzeskowego`
          - obwódka rzęskowa – *zonula ciliaris* · s. 544 · p3 · 3D+S · nazwa zbiorcza · `obwodka-rzeskowa`
            - włókna obwódkowe – *fibrae zonulares* · s. 551 · p4 · 3D+S · bryła jest · `wlokna-obwodkowe`
            - przestrzenie obwódkowe – *spatia zonularia* · s. 552 · p4 · S · `przestrzenie-obwodkowe`
          - splot rzęskowy – *plexus gangliosus ciliaris* · s. 521 · p4 · S · czuciowe, współczulne, przywspółczulne · `splot-rzeskowy`
        - tęczówka – *iris* · s. 515 · p2 · 3D+S · czuciowe, współczulne, przywspółczulne · bryła jest · `teczowka`
          - źrenica – *pupilla* · s. 515 · p3 · 3D+S · miejsce · `zrenica`
          - brzeg rzęskowy tęczówki – *margo ciliaris iridis* · s. 521 · p4 · 3D+S · miejsce · `brzeg-rzeskowy-teczowki`
          - brzeg źreniczny tęczówki – *margo pupillaris iridis* · s. 522 · p4 · 3D+S · miejsce · `brzeg-zreniczny-teczowki`
          - powierzchnia przednia tęczówki · s. 522 · p4 · S · `powierzchnia-przednia-teczowki`
            - beleczki tęczówki – *trabeculae iridis* · s. 522 · p4 · S · `beleczki-teczowki`
            - zatoki tęczówki – *cryptae iridis* · s. 522 · p4 · S · `zatoki-teczowki`
            - pierścień mniejszy tęczówki – *anulus iridis minor* · s. 522 · p4 · S · `pierscien-mniejszy-teczowki`
            - pierścień większy tęczówki – *anulus iridis major* · s. 522 · p4 · S · `pierscien-wiekszy-teczowki`
          - powierzchnia tylna tęczówki – *facies posterior iridis* · s. 523 · p4 · S · `powierzchnia-tylna-teczowki`
          - blaszka brzeżna przednia tęczówki – *lamina marginalis anterior iridis* · s. 523 · p4 · S · warstwa 1 · `blaszka-brzezna-przednia-teczowki`
          - zrąb tęczówki – *stroma iridis* · s. 523 · p4 · S · warstwa 2 · `zrab-teczowki`
          - mięsień zwieracz źrenicy – *musculus sphincter pupillae* · s. 524 · p3 · 3D+S · warstwa 3 · przywspółczulne · bryły brak · `miesien-zwieracz-zrenicy`
          - mięsień rozwieracz źrenicy – *musculus dilator pupillae* · s. 524 · p3 · 3D+S · warstwa 3 · współczulne · bryły brak · `miesien-rozwieracz-zrenicy`
          - nabłonek barwnikowy tęczówki · s. 524 · p4 · S · warstwa 4 · `nablonek-barwnikowy-teczowki`
          - koło tętnicze mniejsze tęczówki – *circulus arteriosus iridis minor* · s. 522 · p4 · S · `kolo-tetnicze-mniejsze-teczowki`
        - koło tętnicze większe tęczówki – *circulus arteriosus iridis major* · s. 521 · p4 · 3D+S · bryły brak · `kolo-tetnicze-wieksze-teczowki`
          - tętnice rzęskowe wsteczne – *arteriae ciliares recurrentes* · s. 556 · p4 · S · ×1 · `tetnice-rzeskowe-wsteczne`
      - siatkówka – *retina* · s. 525 · p2 · 3D+S · bryła jest · `siatkowka`
        - rąbek zębaty – *ora serrata* · s. 517 · p3 · 3D+S · miejsce · `rabek-zebaty`
        - część wzrokowa siatkówki – *pars optica retinae* · s. 525 · p3 · 3D+S · bryła jest · `czesc-wzrokowa-siatkowki`
          - część barwnikowa siatkówki – *pars pigmentosa retinae* · s. 526 · p4 · S · warstwa 1 · `czesc-barwnikowa-siatkowki`
          - część nerwowa siatkówki – *pars nervosa retinae* · s. 526 · p4 · S · nazwa zbiorcza · `czesc-nerwowa-siatkowki`
            - warstwa światłoczuła siatkówki – *stratum photosensorium retinae* · s. 527 · p4 · S · warstwa 2 · `warstwa-swiatloczula-siatkowki`
            - warstwa graniczna zewnętrzna siatkówki – *stratum limitans externum* · s. 530 · p4 · S · warstwa 3 · `warstwa-graniczna-zewnetrzna-siatkowki`
            - warstwa jądrzasta zewnętrzna siatkówki – *stratum nucleare externum* · s. 530 · p4 · S · warstwa 4 · `warstwa-jadrzasta-zewnetrzna-siatkowki`
              - fotoreceptory – *cellulae opticae coniformes et bacilliformes* · s. 526 · p4 · S · czuciowe · nazwa zbiorcza · `fotoreceptory`
                - czopki – *cellulae opticae coniformes* · s. 527 · p4 · S · ×1 · `czopki`
                - pręciki – *cellulae opticae bacilliformes* · s. 527 · p4 · S · ×1 · `preciki`
                - człon zewnętrzny fotoreceptora – *segmentum externum* · s. 530 · p4 · S · `czlon-zewnetrzny-fotoreceptora`
                - człon wewnętrzny fotoreceptora – *segmentum internum* · s. 530 · p4 · S · `czlon-wewnetrzny-fotoreceptora`
            - warstwa splotowata zewnętrzna siatkówki – *stratum plexiforme externum* · s. 531 · p4 · S · warstwa 5 · `warstwa-splotowata-zewnetrzna-siatkowki`
            - warstwa jądrzasta wewnętrzna siatkówki – *stratum nucleare internum* · s. 531 · p4 · S · warstwa 6 · `warstwa-jadrzasta-wewnetrzna-siatkowki`
              - komórki dwubiegunowe siatkówki – *neurocytus bipolaris* · s. 531 · p4 · S · czuciowe · `komorki-dwubiegunowe-siatkowki`
              - komórki poziome siatkówki – *neurocytus horizontalis* · s. 532 · p4 · S · `komorki-poziome-siatkowki`
              - komórki amakrynowe siatkówki – *neurocytus amacrinus* · s. 532 · p4 · S · `komorki-amakrynowe-siatkowki`
              - gliocyty siatkówki – *gliocytus radialis* · s. 532 · p4 · S · `gliocyty-siatkowki`
            - warstwa splotowata wewnętrzna siatkówki – *stratum plexiforme internum* · s. 532 · p4 · S · warstwa 7 · `warstwa-splotowata-wewnetrzna-siatkowki`
            - warstwa zwojowa siatkówki – *stratum ganglionare* · s. 533 · p4 · S · warstwa 8 · `warstwa-zwojowa-siatkowki`
              - komórki wzrokowo-zwojowe – *neurocytus ganglionaris* · s. 534 · p4 · S · czuciowe · `komorki-wzrokowo-zwojowe`
            - warstwa włókien nerwowych siatkówki – *stratum neurofibrarum* · s. 534 · p4 · 3D+S · warstwa 9 · miejsce · `warstwa-wlokien-nerwowych-siatkowki`
            - warstwa graniczna wewnętrzna siatkówki – *stratum limitans internum* · s. 534 · p4 · S · warstwa 10 · `warstwa-graniczna-wewnetrzna-siatkowki`
          - tarcza nerwu wzrokowego – *discus nervi optici* · s. 526 · p3 · 3D+S · bryła jest · `tarcza-nerwu-wzrokowego`
            - wgłębienie tarczy nerwu wzrokowego – *excavatio disci nervi optici* · s. 526 · p4 · 3D+S · miejsce · `wglebienie-tarczy-nerwu-wzrokowego`
            - plamka ślepa · s. 535 · p4 · S · `plamka-slepa`
          - plamka żółta – *macula lutea* · s. 526 · p3 · 3D+S · bryła jest · `plamka-zolta`
            - dołek środkowy – *fovea centralis* · s. 526 · p3 · 3D+S · bryła jest · `dolek-srodkowy`
              - dołeczek – *foveola* · s. 538 · p4 · 3D+S · miejsce · `doleczek`
        - część ślepa siatkówki – *pars ceca retinae* · s. 525 · p3 · 3D+S · nazwa zbiorcza · `czesc-slepa-siatkowki`
          - część rzęskowa siatkówki – *pars ciliaris retinae* · s. 521 · p3 · 3D+S · warstwa 5 · bryły brak · `czesc-rzeskowa-siatkowki`
          - część tęczówkowa siatkówki – *pars iridica retinae* · s. 524 · p3 · 3D+S · bryły brak · `czesc-teczowkowa-siatkowki`
        - naczynia krwionośne siatkówki – *vasa sanguinea retinae* · s. 536 · p3 · 3D+S · nazwa zbiorcza · `naczynia-krwionosne-siatkowki`
    - zawartość gałki ocznej · s. 544 · p2 · 3D+S · nazwa zbiorcza · `zawartosc-galki-ocznej`
      - ciecz wodnista – *humor aquosus* · s. 544 · p4 · S · `ciecz-wodnista`
      - soczewka – *lens* · s. 546 · p2 · 3D+S · bryła jest · `soczewka`
        - powierzchnia przednia soczewki – *facies anterior lentis* · s. 546 · p4 · 3D+S · miejsce · `powierzchnia-przednia-soczewki`
        - powierzchnia tylna soczewki – *facies posterior lentis* · s. 546 · p4 · 3D+S · miejsce · `powierzchnia-tylna-soczewki`
        - równik soczewki – *equator lentis* · s. 546 · p4 · 3D+S · miejsce · `rownik-soczewki`
        - biegun przedni soczewki – *polus anterior lentis* · s. 546 · p4 · 3D+S · miejsce · `biegun-przedni-soczewki`
        - biegun tylny soczewki – *polus posterior lentis* · s. 546 · p4 · 3D+S · miejsce · `biegun-tylny-soczewki`
        - oś soczewki – *axis lentis* · s. 546 · p4 · S · `os-soczewki`
        - torebka soczewki – *capsula lentis* · s. 546 · p4 · S · `torebka-soczewki`
        - nabłonek soczewki – *epithelium lentis* · s. 547 · p4 · S · `nablonek-soczewki`
          - pas jądrzasty – *zona nuclearis* · s. 547 · p4 · S · `pas-jadrzasty`
        - istota soczewki – *substantia lentis* · s. 547 · p4 · S · nazwa zbiorcza · `istota-soczewki`
          - kora soczewki – *cortex lentis* · s. 546 · p4 · S · `kora-soczewki`
          - jądro soczewki – *nucleus lentis* · s. 546 · p4 · S · `jadro-soczewki`
          - szwy soczewki · s. 550 · p4 · S · `szwy-soczewki`
      - ciało szkliste – *corpus vitreum* · s. 553 · p2 · 3D+S · bryła jest · `cialo-szkliste`
        - dół ciała szklistego – *fossa hyaloidea* · s. 553 · p4 · 3D+S · miejsce · `dol-ciala-szklistego`
        - kanał ciała szklistego – *canalis hyaloideus* · s. 553 · p4 · 3D+S · bryły brak · `kanal-ciala-szklistego`
        - podstawa ciała szklistego · s. 553 · p4 · S · `podstawa-ciala-szklistego`
        - więzadło szklisto-torebkowe – *ligamentum hyaloideocapsulare* · s. 553 · p4 · S · `wiezadlo-szklisto-torebkowe`
        - błona szklista – *membrana vitrea* · s. 554 · p4 · S · `blona-szklista`
        - zrąb szklisty – *stroma vitreum* · s. 554 · p4 · S · `zrab-szklisty`
        - ciecz szklista – *humor vitreus* · s. 554 · p4 · S · `ciecz-szklista`
    - mięśnie wewnętrzne gałki ocznej · s. 173 · p4 · S · nazwa zbiorcza · `miesnie-wewnetrzne-galki-ocznej`
    - komory gałki ocznej · s. 544 · p3 · 3D+S · nazwa zbiorcza · `komory-galki-ocznej`
      - komora przednia gałki ocznej – *camera anterior bulbi* · s. 544 · p3 · 3D+S · bryła jest · `komora-przednia-galki-ocznej`
        - kąt tęczówkowo-rogówkowy – *angulus iridocornealis* · s. 544 · p3 · 3D+S · miejsce · `kat-teczowkowo-rogowkowy`
          - siateczka beleczkowa – *reticulum trabeculare* · s. 514 · p4 · S · `siateczka-beleczkowa`
          - przestrzenie kąta tęczówkowo-rogówkowego – *spatia anguli iridocornealis* · s. 514 · p4 · S · `przestrzenie-kata-teczowkowo-rogowkowego`
      - komora tylna gałki ocznej – *camera posterior bulbi* · s. 544 · p3 · 3D+S · miejsce · `komora-tylna-galki-ocznej`
  - pole widzenia · t. IV, s. 405 · p4 · S · `pole-widzenia`
  - pochewka zewnętrzna nerwu wzrokowego – *vagina externa nervi optici* · s. 540 · p3 · 3D+S · bryła jest · `pochewka-zewnetrzna-nerwu-wzrokowego`
  - pochewka środkowa nerwu wzrokowego – *arachnoidea* · s. 540 · p4 · S · `pochewka-srodkowa-nerwu-wzrokowego`
  - pochewka wewnętrzna nerwu wzrokowego – *vagina interna nervi optici* · s. 540 · p4 · 3D+S · bryły brak · `pochewka-wewnetrzna-nerwu-wzrokowego`
  - przestrzeń międzypochewkowa nerwu wzrokowego – *spatium intervaginale nervi optici* · s. 541 · p4 · 3D+S · miejsce · `przestrzen-miedzypochewkowa-nerwu-wzrokowego`
  - przestrzeń podpajęczynówkowa nerwu wzrokowego · s. 541 · p4 · S · `przestrzen-podpajeczynowkowa-nerwu-wzrokowego`

### naczynia oka i oczodołu

- naczynia oka i oczodołu · s. 555 · p3 · 3D+S · nazwa zbiorcza · `naczynia-oka-i-oczodolu`
  - żyła środkowa siatkówki – *vena centralis retinae* · s. 536 · p3 · 3D+S · bryła jest · `zyla-srodkowa-siatkowki`
  - tętnica oczna – *arteria ophthalmica* · t. V (dawne wydanie), s. 269 · p3 · 3D+S · bryła jest · `tetnica-oczna`
    - tętnica środkowa siatkówki – *arteria centralis retinae* · s. 536 · p3 · 3D+S · bryła jest · `tetnica-srodkowa-siatkowki`
      - tętniczka skroniowa siatkówki górna – *arteriola temporalis retinae superior* · s. 536 · p4 · 3D · bryła jest · `tetniczka-skroniowa-siatkowki-gorna`
        - tętniczka górna plamki – *arteriola macularis superior* · s. 536 · p4 · 3D · bryła częściowa · `tetniczka-gorna-plamki`
      - tętniczka skroniowa siatkówki dolna – *arteriola temporalis retinae inferior* · s. 536 · p4 · 3D · bryła jest · `tetniczka-skroniowa-siatkowki-dolna`
        - tętniczka dolna plamki – *arteriola macularis inferior* · s. 536 · p4 · 3D · bryła częściowa · `tetniczka-dolna-plamki`
      - tętniczka nosowa siatkówki górna – *arteriola nasalis retinae superior* · s. 536 · p4 · 3D · bryła jest · `tetniczka-nosowa-siatkowki-gorna`
      - tętniczka nosowa siatkówki dolna – *arteriola nasalis retinae inferior* · s. 536 · p4 · 3D · bryła jest · `tetniczka-nosowa-siatkowki-dolna`
    - tętnice rzęskowe tylne krótkie – *arteriae ciliares posteriores breves* · s. 555 · p4 · 3D+S · ×1 · bryła jest · `tetnice-rzeskowe-tylne-krotkie`
      - koło naczyniowe nerwu wzrokowego – *circulus vasculosus nervi optici* · s. 536 · p4 · 3D+S · bryły brak · `kolo-naczyniowe-nerwu-wzrokowego`
    - tętnice rzęskowe tylne długie – *arteriae ciliares posteriores longae* · s. 555 · p4 · 3D+S · ×2 · bryła jest · `tetnice-rzeskowe-tylne-dlugie`
    - gałęzie mięśniowe tętnicy ocznej – *rami musculares arteriae ophthalmicae* · s. 570 · p4 · 3D+S · bryła jest · `galezie-miesniowe-tetnicy-ocznej`
      - tętnice rzęskowe przednie – *arteriae ciliares anteriores* · s. 556 · p4 · 3D+S · ×1 · bryła częściowa · `tetnice-rzeskowe-przednie`
        - tętnice spojówkowe przednie – *arteriae conjunctivales anteriores* · s. 563 · p4 · S · `tetnice-spojowkowe-przednie`
    - tętnica łzowa – *arteria lacrimalis* · t. V (dawne wydanie), s. 270 · p4 · 3D+S · bryła jest · `tetnica-lzowa`
      - tętnice powiekowe boczne – *arteriae palpebrales laterales* · s. 560 · p4 · 3D+S · ×2 · bryła jest · `tetnice-powiekowe-boczne`
    - tętnica nadoczodołowa – *arteria supraorbitalis* · t. V (dawne wydanie), s. 272 · p4 · 3D+S · bryła jest · `tetnica-nadoczodolowa`
    - tętnica sitowa tylna – *arteria ethmoidalis posterior* · t. V (dawne wydanie), s. 272 · p4 · 3D+S · bryła jest · `tetnica-sitowa-tylna`
    - tętnica sitowa przednia – *arteria ethmoidalis anterior* · t. V (dawne wydanie), s. 272 · p4 · 3D+S · bryła jest · `tetnica-sitowa-przednia`
    - tętnica nadbloczkowa – *arteria supratrochlearis* · t. V (dawne wydanie), s. 273 · p4 · 3D+S · bryła jest · `tetnica-nadbloczkowa`
      - tętnice powiekowe przyśrodkowe – *arteriae palpebrales mediales* · s. 560 · p4 · 3D+S · ×2 · bryła jest · `tetnice-powiekowe-przysrodkowe`
    - tętnica grzbietowa nosa – *arteria dorsalis nasi* · t. V (dawne wydanie), s. 273 · p4 · 3D+S · bryła jest · `tetnica-grzbietowa-nosa`
  - żyły wirowate – *venae vorticosae* · s. 556 · p3 · 3D+S · ×4 · bryły brak · `zyly-wirowate`
  - żyły rzęskowe przednie – *venae ciliares anteriores* · s. 556 · p4 · 3D+S · bryły brak · `zyly-rzeskowe-przednie`
    - splot śródtwardówkowy – *plexus intrascleralis* · s. 556 · p4 · S · `splot-srodtwardowkowy`
    - splot nadtwardówkowy – *plexus episcleralis* · s. 557 · p4 · S · `splot-nadtwardowkowy`
  - żyła oczna dolna – *vena ophthalmica inferior* · t. V (dawne wydanie), s. 474 · p4 · 3D+S · bryła jest · `zyla-oczna-dolna`
  - żyła nosowo-czołowa – *vena nasofrontalis* · t. V (dawne wydanie), s. 473 · p4 · S · `zyla-nosowo-czolowa`
  - żyła łzowa – *vena lacrimalis* · t. V (dawne wydanie), s. 474 · p4 · S · `zyla-lzowa`

### narządy dodatkowe oka

- narządy dodatkowe oka – *organa oculi accessoria* · s. 507 · p2 · 3D+S · nazwa zbiorcza · `narzady-dodatkowe-oka`
  - powieki – *palpebrae* · s. 558 · p2 · 3D+S · nazwa zbiorcza · `powieki`
    - powieka górna – *palpebra superior* · s. 558 · p3 · 3D+S · czuciowe · bryły brak · `powieka-gorna`
      - brew – *supercilium* · s. 558 · p4 · 3D+S · bryła jest · `brew`
      - bruzda powiekowa górna – *sulcus palpebralis superior* · s. 559 · p4 · 3D+S · miejsce · `bruzda-powiekowa-gorna`
      - łuk powiekowy górny – *arcus palpebralis superior* · s. 560 · p4 · 3D+S · bryła częściowa · `luk-powiekowy-gorny`
        - tętnice spojówkowe tylne – *arteriae conjunctivales posteriores* · s. 563 · p4 · S · `tetnice-spojowkowe-tylne`
    - powieka dolna – *palpebra inferior* · s. 558 · p3 · 3D+S · czuciowe · bryły brak · `powieka-dolna`
      - bruzda powiekowa dolna – *sulcus palpebralis inferior* · s. 559 · p4 · 3D+S · miejsce · `bruzda-powiekowa-dolna`
      - łuk powiekowy dolny – *arcus palpebralis inferior* · s. 560 · p4 · 3D+S · bryła częściowa · `luk-powiekowy-dolny`
    - szpara powiek – *rima palpebrarum* · s. 558 · p4 · 3D+S · miejsce · `szpara-powiek`
    - kąt oka przyśrodkowy – *angulus oculi medialis* · s. 558 · p3 · 3D+S · miejsce · `kat-oka-przysrodkowy`
      - jeziorko łzowe – *lacus lacrimalis* · s. 558 · p3 · 3D+S · bryła jest · `jeziorko-lzowe`
      - mięsko łzowe – *caruncula lacrimalis* · s. 558 · p3 · 3D · bryły brak · `miesko-lzowe`
    - kąt oka boczny – *angulus oculi lateralis* · s. 558 · p4 · 3D+S · miejsce · `kat-oka-boczny`
    - spoidło powiek przyśrodkowe – *commissura palpebrarum medialis* · s. 558 · p4 · 3D+S · miejsce · `spoidlo-powiek-przysrodkowe`
    - spoidło powiek boczne – *commissura palpebrarum lateralis* · s. 558 · p4 · 3D+S · miejsce · `spoidlo-powiek-boczne`
    - powierzchnia przednia powiek – *facies anterior palpebrarum* · s. 558 · p4 · S · `powierzchnia-przednia-powiek`
    - powierzchnia tylna powiek – *facies posterior palpebrarum* · s. 558 · p4 · S · `powierzchnia-tylna-powiek`
    - brzeg wolny powieki · s. 558 · p4 · 3D+S · miejsce · `brzeg-wolny-powieki`
      - krawędzie przednie powiek – *limbi palpebrales anteriores* · s. 559 · p4 · S · `krawedzie-przednie-powiek`
        - rzęsy – *cilia* · s. 559 · p4 · S · ×2 · `rzesy`
        - gruczoły łojowe rzęs · s. 559 · p4 · S · `gruczoly-lojowe-rzes`
      - krawędzie tylne powiek – *limbi palpebrales posteriores* · s. 559 · p4 · S · `krawedzie-tylne-powiek`
      - brodawka łzowa – *papilla lacrimalis* · s. 558 · p4 · 3D+S · ×2 · miejsce · `brodawka-lzowa`
        - punkt łzowy – *punctum lacrimale* · s. 558 · p4 · 3D+S · ×2 · miejsce · `punkt-lzowy`
    - skóra powiek · s. 559 · p4 · S · warstwa 1 · `skora-powiek`
    - mięsień okrężny oka – *musculus orbicularis oculi* · s. 559 · p3 · 3D+S · warstwa 2 · ruchowe · bryły brak · `miesien-okrezny-oka`
      - część powiekowa mięśnia okrężnego oka · s. 559 · p4 · S · `czesc-powiekowa-miesnia-okreznego-oka`
      - część rzęskowa mięśnia okrężnego oka – *pars ciliaris musculi orbicularis oculi* · s. 561 · p4 · S · `czesc-rzeskowa-miesnia-okreznego-oka`
      - część łzowa mięśnia okrężnego oka · s. 567 · p4 · S · `czesc-lzowa-miesnia-okreznego-oka`
    - tarczka – *tarsus* · s. 559 · p2 · 3D+S · warstwa 3 · nazwa zbiorcza · `tarczka`
      - tarczka górna – *tarsus superior* · s. 559 · p3 · 3D+S · bryła jest · `tarczka-gorna`
      - tarczka dolna – *tarsus inferior* · s. 559 · p3 · 3D+S · bryła jest · `tarczka-dolna`
      - gruczoły tarczkowe – *glandulae tarsales* · s. 560 · p4 · 3D+S · ×2 · bryły brak · `gruczoly-tarczkowe`
      - więzadło powiekowe przyśrodkowe – *ligamentum palpebrale mediale* · s. 559 · p3 · 3D+S · bryły brak · `wiezadlo-powiekowe-przysrodkowe`
      - więzadło powiekowe boczne – *ligamentum palpebrale laterale* · s. 559 · p3 · 3D · bryły brak · `wiezadlo-powiekowe-boczne`
    - mięśnie tarczkowe · s. 560 · p4 · 3D · nazwa zbiorcza · `miesnie-tarczkowe`
      - mięsień tarczkowy górny – *musculus tarsalis superior* · s. 560 · p4 · 3D+S · współczulne · bryły brak · `miesien-tarczkowy-gorny`
      - mięsień tarczkowy dolny – *musculus tarsalis inferior* · s. 560 · p4 · 3D+S · współczulne · bryły brak · `miesien-tarczkowy-dolny`
  - spojówka – *conjunctiva* · s. 560 · p3 · 3D+S · warstwa 4 · czuciowe · nazwa zbiorcza · `spojowka`
    - spojówka powiek – *tunica conjunctiva palpebrarum* · s. 561 · p3 · 3D+S · bryły brak · `spojowka-powiek`
    - spojówka gałki ocznej – *tunica conjunctiva bulbi* · s. 562 · p3 · 3D+S · bryły brak · `spojowka-galki-ocznej`
      - rąbek spojówki – *limbus conjunctivae* · s. 562 · p4 · S · `rabek-spojowki`
    - sklepienie spojówki – *fornix conjunctivae* · s. 561 · p4 · 3D+S · nazwa zbiorcza · `sklepienie-spojowki`
      - sklepienie spojówki górne – *fornix conjunctivae superior* · s. 562 · p4 · 3D+S · bryły brak · `sklepienie-spojowki-gorne`
      - sklepienie spojówki dolne – *fornix conjunctivae inferior* · s. 562 · p4 · 3D+S · bryły brak · `sklepienie-spojowki-dolne`
    - worek spojówkowy – *saccus conjunctivae* · s. 562 · p3 · 3D+S · miejsce · `worek-spojowkowy`
    - fałd półksiężycowaty spojówki – *plica semilunaris conjunctivae* · s. 562 · p3 · 3D+S · bryły brak · `fald-polksiezycowaty-spojowki`
    - nabłonek spojówki · s. 562 · p4 · S · `nablonek-spojowki`
    - blaszka właściwa spojówki · s. 563 · p4 · S · `blaszka-wlasciwa-spojowki`
  - narząd łzowy – *apparatus lacrimalis* · s. 564 · p2 · 3D+S · nazwa zbiorcza · `narzad-lzowy`
    - gruczoł łzowy – *glandula lacrimalis* · s. 564 · p2 · 3D+S · czuciowe, przywspółczulne, współczulne · nazwa zbiorcza · `gruczol-lzowy`
      - część oczodołowa gruczołu łzowego – *pars orbitalis glandulae lacrimalis* · s. 564 · p3 · 3D+S · bryła częściowa · `czesc-oczodolowa-gruczolu-lzowego`
      - część powiekowa gruczołu łzowego – *pars palpebralis glandulae lacrimalis* · s. 566 · p3 · 3D+S · bryła częściowa · `czesc-powiekowa-gruczolu-lzowego`
      - przewodziki odprowadzające gruczołu łzowego – *ductuli excretorii glandulae lacrimalis* · s. 566 · p4 · 3D+S · ×1 · bryły brak · `przewodziki-odprowadzajace-gruczolu-lzowego`
    - gruczoły łzowe dodatkowe – *glandulae lacrimales accessoriae* · s. 563 · p4 · S · ×2 · `gruczoly-lzowe-dodatkowe`
    - łzy – *lacrimae* · s. 566 · p4 · S · `lzy`
    - korytko łzowe – *rivus lacrimalis* · s. 566 · p4 · 3D+S · bryły brak · `korytko-lzowe`
    - kanaliki łzowe – *canaliculi lacrimales* · s. 567 · p3 · 3D+S · ×2 · bryła jest · `kanaliki-lzowe`
      - bańka kanalika łzowego – *ampulla canaliculi lacrimalis* · s. 567 · p4 · 3D+S · bryła jest · `banka-kanalika-lzowego`
    - woreczek łzowy – *saccus lacrimalis* · s. 567 · p2 · 3D+S · czuciowe · bryła jest · `woreczek-lzowy`
      - sklepienie woreczka łzowego – *fornix sacci lacrimalis* · s. 567 · p4 · 3D+S · bryła częściowa · `sklepienie-woreczka-lzowego`
    - przewód nosowo-łzowy – *ductus nasolacrimalis* · s. 567 · p2 · 3D+S · czuciowe · bryła jest · `przewod-nosowo-lzowy`
      - fałd łzowy – *plica lacrimalis* · s. 567 · p4 · S · `fald-lzowy`
      - przewód nosowy dolny · s. 567 · p4 · 3D+S · miejsce · `przewod-nosowy-dolny`
  - mięśnie gałki ocznej · s. 568 · p2 · 3D+S · nazwa zbiorcza · `miesnie-galki-ocznej`
    - mięśnie proste gałki ocznej · s. 568 · p2 · 3D · nazwa zbiorcza · `miesnie-proste-galki-ocznej`
      - mięsień prosty przyśrodkowy – *musculus rectus medialis* · s. 569 · p2 · 3D+S · ruchowe · bryła jest · `miesien-prosty-przysrodkowy`
      - mięsień prosty boczny – *musculus rectus lateralis* · s. 569 · p2 · 3D+S · ruchowe · bryła jest · `miesien-prosty-boczny`
      - mięsień prosty górny – *musculus rectus superior* · s. 569 · p2 · 3D+S · ruchowe · bryła jest · `miesien-prosty-gorny`
      - mięsień prosty dolny – *musculus rectus inferior* · s. 569 · p2 · 3D+S · ruchowe · bryła jest · `miesien-prosty-dolny`
    - mięśnie skośne gałki ocznej · s. 568 · p2 · 3D · nazwa zbiorcza · `miesnie-skosne-galki-ocznej`
      - mięsień skośny górny – *musculus obliquus superior* · s. 570 · p2 · 3D+S · ruchowe · bryła jest · `miesien-skosny-gorny`
        - bloczek – *trochlea* · s. 570 · p3 · 3D+S · bryła jest · `bloczek`
          - pochewka maziowa bloczkowa – *vagina synovialis trochlearis* · s. 570 · p4 · 3D · bryły brak · `pochewka-maziowa-bloczkowa`
      - mięsień skośny dolny – *musculus obliquus inferior* · s. 570 · p2 · 3D+S · ruchowe · bryła jest · `miesien-skosny-dolny`
    - lejek mięśniowy · s. 568 · p4 · 3D+S · miejsce · `lejek-miesniowy`
  - powięzie oczodołu · s. 507 · p4 · S · nazwa zbiorcza · `powiezie-oczodolu`

### oczodół

- oczodół – *orbita* · s. 507 · p2 · 3D+S · bryła jest · `oczodol`
  - dół gruczołu łzowego – *fossa glandulae lacrimalis* · s. 564 · p4 · 3D+S · miejsce · `dol-gruczolu-lzowego`
  - dół woreczka łzowego · s. 567 · p4 · 3D+S · miejsce · `dol-woreczka-lzowego`
  - grzebień łzowy przedni · s. 559 · p4 · 3D+S · miejsce · `grzebien-lzowy-przedni`
  - grzebień łzowy tylny · s. 559 · p4 · 3D+S · miejsce · `grzebien-lzowy-tylny`
  - mięsień dźwigacz powieki górnej – *musculus levator palpebrae superioris* · s. 571 · p2 · 3D+S · ruchowe · bryła jest · `miesien-dzwigacz-powieki-gornej`
    - ścięgno dźwigacza powieki górnej – *tendo musculi levatoris palpebrae superioris* · s. 571 · p3 · 3D+S · nazwa zbiorcza · `sciegno-dzwigacza-powieki-gornej`
      - blaszka powierzchowna ścięgna dźwigacza powieki górnej – *lamina superficialis tendinis musculi levatoris palpebrae superioris* · s. 571 · p4 · 3D+S · bryła częściowa · `blaszka-powierzchowna-sciegna-dzwigacza-powieki-gornej`
      - blaszka głęboka ścięgna dźwigacza powieki górnej – *lamina profunda tendinis musculi levatoris palpebrae superioris* · s. 571 · p4 · 3D+S · bryła częściowa · `blaszka-gleboka-sciegna-dzwigacza-powieki-gornej`
  - mięsień oczodołowy – *musculus orbitalis* · s. 571 · p4 · 3D+S · współczulne · bryły brak · `miesien-oczodolowy`
  - mięśnie gładkie oczodołu · s. 273 · p4 · S · nazwa zbiorcza · `miesnie-gladkie-oczodolu`
  - okostna oczodołu – *periorbita* · s. 572 · p4 · 3D+S · czuciowe · bryły brak · `okostna-oczodolu`
  - przegroda oczodołowa – *septum orbitale* · s. 572 · p3 · 3D+S · bryły brak · `przegroda-oczodolowa`
  - pochewka gałki ocznej – *vagina bulbi* · s. 572 · p3 · 3D+S · bryły brak · `pochewka-galki-ocznej`
    - przestrzeń nadtwardówkowa – *spatium episclerale* · s. 573 · p4 · S · `przestrzen-nadtwardowkowa`
  - powięzie mięśniowe oczodołu – *fasciae musculares orbitae* · s. 573 · p4 · 3D+S · bryła częściowa · `powiezie-miesniowe-oczodolu`
  - ciało tłuszczowe oczodołu – *corpus adiposum orbitae* · s. 573 · p3 · 3D+S · bryły brak · `cialo-tluszczowe-oczodolu`

## Odsyłacze

Pełny wpis jest w rejestrze podanym w nagłówku.

### obwodowy układ nerwowy: `rejestr_obwodowy.json` (64)

- nerw bloczkowy – *nervus trochlearis* · t. V, s. 161 · `nerw-bloczkowy`
- nerw odwodzący – *nervus abducens* · t. V, s. 161 · `nerw-odwodzacy`
- nerw okoruchowy – *nervus oculomotorius* · t. V, s. 161 · `nerw-okoruchowy`
- nerw twarzowy – *nervus facialis* · t. V, s. 161 · `nerw-twarzowy`
- nerw wzrokowy – *nervus opticus* · t. V, s. 161 · `nerw-wzrokowy`
- kanał wzrokowy · t. V, s. 168 · `kanal-wzrokowy`
- pasmo wzrokowe – *tractus opticus* · t. V, s. 169 · `pasmo-wzrokowe`
- skrzyżowanie wzrokowe – *chiasma opticum* · t. V, s. 169 · `skrzyzowanie-wzrokowe`
- gałąź dolna nerwu okoruchowego – *ramus inferior nervi oculomotorii* · t. V, s. 175 · `galaz-dolna-nerwu-okoruchowego`
- gałąź górna nerwu okoruchowego – *ramus superior nervi oculomotorii* · t. V, s. 175 · `galaz-gorna-nerwu-okoruchowego`
- pierścień ścięgnisty wspólny – *anulus tendineus communis* · t. V, s. 175 · `pierscien-sciegnisty-wspolny`
- szczelina oczodołowa górna – *fissura orbitalis superior* · t. V, s. 175 · `szczelina-oczodolowa-gorna`
- korzeń okoruchowy zwoju rzęskowego – *radix oculomotoria ganglii ciliaris* · t. V, s. 176 · `korzen-okoruchowy-zwoju-rzeskowego`
- otwór nerwu bloczkowego – *porus nervi trochlearis* · t. V, s. 178 · `otwor-nerwu-bloczkowego`
- nerw oczny – *nervus ophthalmicus* · t. V, s. 185 · `nerw-oczny`
- gałąź dolna nerwu łzowego – *ramus inferior nervi lacrimalis* · t. V, s. 186 · `galaz-dolna-nerwu-lzowego`
- gałąź górna nerwu łzowego – *ramus superior nervi lacrimalis* · t. V, s. 186 · `galaz-gorna-nerwu-lzowego`
- gałąź łącząca nerwu łzowego z nerwem jarzmowym – *ramus communicans cum nervo zygomatico* · t. V, s. 186 · `galaz-laczaca-nerwu-lzowego-z-nerwem-jarzmowym`
- nerw łzowy – *nervus lacrimalis* · t. V, s. 186 · `nerw-lzowy`
- gałąź dolna nerwu nadbloczkowego – *ramus inferior nervi supratrochlearis* · t. V, s. 187 · `galaz-dolna-nerwu-nadbloczkowego`
- gałąź górna nerwu nadbloczkowego – *ramus superior nervi supratrochlearis* · t. V, s. 187 · `galaz-gorna-nerwu-nadbloczkowego`
- nerw czołowy – *nervus frontalis* · t. V, s. 187 · `nerw-czolowy`
- nerw nadbloczkowy – *nervus supratrochlearis* · t. V, s. 187 · `nerw-nadbloczkowy`
- nerw nadoczodołowy – *nervus supraorbitalis* · t. V, s. 187 · `nerw-nadoczodolowy`
- nerw nosowo-rzęskowy – *nervus nasociliaris* · t. V, s. 187 · `nerw-nosowo-rzeskowy`
- gałąź powiekowa górna – *ramus palpebralis superior* · t. V, s. 188 · `galaz-powiekowa-gorna`
- nerw podbloczkowy – *nervus infratrochlearis* · t. V, s. 188 · `nerw-podbloczkowy`
- nerwy rzęskowe długie – *nervi ciliares longi* · t. V, s. 188 · `nerwy-rzeskowe-dlugie`
- gałąź powiekowa dolna – *ramus palpebralis inferior* · t. V, s. 189 · `galaz-powiekowa-dolna`
- korzeń czuciowy zwoju rzęskowego – *radix sensitiva ganglii ciliaris* · t. V, s. 189 · `korzen-czuciowy-zwoju-rzeskowego`
- korzeń współczulny zwoju rzęskowego – *radix sympathica ganglii ciliaris* · t. V, s. 189 · `korzen-wspolczulny-zwoju-rzeskowego`
- nerwy rzęskowe krótkie – *nervi ciliares breves* · t. V, s. 189 · `nerwy-rzeskowe-krotkie`
- zwój rzęskowy – *ganglion ciliare* · t. V, s. 189 · `zwoj-rzeskowy`
- nerw jarzmowy – *nervus zygomaticus* · t. V, s. 190 · `nerw-jarzmowy`
- nerw szczękowy – *nervus maxillaris* · t. V, s. 190 · `nerw-szczekowy`
- szczelina oczodołowa dolna – *fissura orbitalis inferior* · t. V, s. 190 · `szczelina-oczodolowa-dolna`
- kanał podoczodołowy · t. V, s. 191 · `kanal-podoczodolowy`
- nerw podoczodołowy – *nervus infraorbitalis* · t. V, s. 191 · `nerw-podoczodolowy`
- gałęzie powiekowe dolne – *rami palpebrales inferiores* · t. V, s. 193 · `galezie-powiekowe-dolne`
- nerwy skrzydłowo-podniebienne – *nervi pterygopalatini* · t. V, s. 193 · `nerwy-skrzydlowo-podniebienne`
- zwój skrzydłowo-podniebienny – *ganglion pterygopalatinum* · t. V, s. 193 · `zwoj-skrzydlowo-podniebienny`
- kanał skrzydłowy · t. V, s. 195 · `kanal-skrzydlowy`
- nerw kanału skrzydłowego – *nervus canalis pterygoidei* · t. V, s. 195 · `nerw-kanalu-skrzydlowego`
- nerw skalisty głęboki – *nervus petrosus profundus* · t. V, s. 195 · `nerw-skalisty-gleboki`
- nerw pośredni – *nervus intermedius* · t. V, s. 213 · `nerw-posredni`
- kolanko nerwu twarzowego – *geniculum nervi facialis* · t. V, s. 215 · `kolanko-nerwu-twarzowego`
- nerw skalisty większy – *nervus petrosus major* · t. V, s. 215 · `nerw-skalisty-wiekszy`
- otwór poszarpany · t. V, s. 215 · `otwor-poszarpany`
- rozwór kanału nerwu skalistego większego – *hiatus canalis nervi petrosi majoris* · t. V, s. 215 · `rozwor-kanalu-nerwu-skalistego-wiekszego`
- gałęzie jarzmowe nerwu twarzowego – *rami zygomatici nervi facialis* · t. V, s. 218 · `galezie-jarzmowe-nerwu-twarzowego`
- gałęzie skroniowe nerwu twarzowego – *rami temporales nervi facialis* · t. V, s. 218 · `galezie-skroniowe-nerwu-twarzowego`
- gałęzie łączące białe – *rami communicantes albi* · t. V, s. 256 · `galezie-laczace-biale`
- pień współczulny – *truncus sympathicus* · t. V, s. 256 · `pien-wspolczulny`
- gałęzie międzyzwojowe – *rami interganglionares* · t. V, s. 257 · `galezie-miedzyzwojowe`
- część szyjna pnia współczulnego – *pars cervicalis trunci sympathici* · t. V, s. 258 · `czesc-szyjna-pnia-wspolczulnego`
- zwój szyjno-piersiowy – *ganglion cervicothoracicum* · t. V, s. 258 · `zwoj-szyjno-piersiowy`
- zwój szyjny górny – *ganglion cervicale superius* · t. V, s. 258 · `zwoj-szyjny-gorny`
- zwój szyjny środkowy – *ganglion cervicale medium* · t. V, s. 258 · `zwoj-szyjny-srodkowy`
- nerw szyjno-tętniczy wewnętrzny – *nervus caroticus internus* · t. V, s. 270 · `nerw-szyjno-tetniczy-wewnetrzny`
- splot szyjno-tętniczy wewnętrzny – *plexus caroticus internus* · t. V, s. 270 · `splot-szyjno-tetniczy-wewnetrzny`
- gałęzie oczodołowe splotu jamistego – *rami orbitales plexus cavernosi* · t. V, s. 271 · `galezie-oczodolowe-splotu-jamistego`
- splot jamisty – *plexus cavernosus* · t. V, s. 271 · `splot-jamisty`
- splot oczny – *plexus ophthalmicus* · t. V, s. 271 · `splot-oczny`
- ośrodek rzęskowo-rdzeniowy – *centrum ciliospinale* · t. V, s. 273 · `osrodek-rzeskowo-rdzeniowy`

### pień mózgu: `rejestr_pien.json` (8)

- jądra nerwu okoruchowego – *nuclei nervi oculomotorii* · t. IV, s. 255 · `jadra-nerwu-okoruchowego`
- jądro dodatkowe nerwu okoruchowego – *nucleus accessorius nervi oculomotorii* · t. IV, s. 257 · `jadro-dodatkowe-nerwu-okoruchowego`
- dół międzykonarowy – *fossa interpeduncularis* · t. IV, s. 234 · `dol-miedzykonarowy`
- jądro nerwu bloczkowego – *nucleus nervi trochlearis* · t. IV, s. 254 · `jadro-nerwu-bloczkowego`
- skrzyżowanie nerwów bloczkowych – *decussatio nervorum trochlearium* · t. IV, s. 255 · `skrzyzowanie-nerwow-bloczkowych`
- jądro nerwu odwodzącego – *nucleus nervi abducentis* · t. IV, s. 183 · `jadro-nerwu-odwodzacego`
- wzgórek nerwu twarzowego – *colliculus facialis* · t. IV, s. 145 · `wzgorek-nerwu-twarzowego`
- jądro ślinowe górne – *nucleus salivatorius superior* · t. IV, s. 183 · `jadro-slinowe-gorne`

### drogi nerwowe, naczynia, opony i płyn: `rejestr_drogi-opony.json` (8)

- zatoka jamista – *sinus cavernosus* · t. V (dawne wydanie), s. 471 · `zatoka-jamista`
- pęczek plamkowo-brodawkowy – *fasciculus maculopapillaris* · t. IV, s. 403 · `peczek-plamkowo-brodawkowy`
- tętnica szyjna wewnętrzna – *arteria carotis interna* · t. IV, s. 423 · `tetnica-szyjna-wewnetrzna`
- opona twarda mózgowia – *dura mater encephali* · t. IV, s. 453 · `opona-twarda-mozgowia`
- jama podpajęczynówkowa mózgowia · t. IV, s. 461 · `jama-podpajeczynowkowa-mozgowia`
- pajęczynówka mózgowia – *arachnoidea encephali* · t. IV, s. 461 · `pajeczynowka-mozgowia`
- opona miękka mózgowia – *pia mater encephali* · t. IV, s. 470 · `opona-miekka-mozgowia`
- żyła oczna górna – *vena ophthalmica superior* · t. V (dawne wydanie), s. 473 · `zyla-oczna-gorna`

### móżdżek i komora czwarta: `rejestr_mozdzek.json` (1)

- wędzidełko zasłony rdzeniowej górnej – *frenulum veli medullaris superioris* · t. IV, s. 227 · `wedzidelko-zaslony-rdzeniowej-gornej`

### powłoka wspólna (skóra i jej przydatki): `rejestr_skora.json` (1)

- gruczoły rzęskowe – *glandulae ciliares* · t. V, s. 335 · `gruczoly-rzeskowe`
