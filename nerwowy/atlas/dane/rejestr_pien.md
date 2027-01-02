# Rejestr struktur: pień mózgu

242 struktur z pełnym wpisem – to samo co w `rejestr_pien.json`, w postaci drzewa. Podział na okolice 3D i schematy: `sceny_pien.json`. Na końcu odsyłacze (137): struktury z innych części atlasu, które pojawiają się w tych scenach. Plik tworzy `narzedzia/kontrola_rejestrow.py --popraw` – nie poprawiać ręcznie.

Jak czytać wiersz: nazwa polska – *łacińska* · strona (tom IV Bochenka, jeśli nie podano innego) · p1–p4: poziom · gdzie (3D, S – schemat) · numer warstwy, włókna, segmenty rdzenia, liczba członów – jeśli są · stan bryły 3D („miejsce” – do zaznaczenia na istniejącej bryle; „nazwa zbiorcza” – podświetla swoje części, spis w polu `czesci`) · `identyfikator`. Kolejność jak w opisie. „3D” obejmuje też widoki okolic.

Poziom: 1 – na całej postaci, 2 – po wejściu w okolicę, 3 – przy zbliżeniu, 4 – w największym zbliżeniu albo tylko na schemacie.

| Część | struktur |
|---|---|
| pień mózgu | 242 |
| – rdzeń przedłużony | 39 |
| – most | 26 |
| – śródmózgowie | 55 |
| – dół równoległoboczny | 21 |
| – wstęgi | 7 |
| – jądra nerwów czaszkowych | 62 |
| – twór siatkowaty | 25 |

## pień mózgu

- pień mózgu – *truncus cerebri* · s. 122 · p1 · 3D+S · nazwa zbiorcza · `pien-mozgu`
  - nakrywka tyłomózgowia – *tegmentum rhombencephali* · s. 154 · p4 · 3D · nazwa zbiorcza · `nakrywka-tylomozgowia`
  - pęczek podłużny przyśrodkowy – *fasciculus longitudinalis medialis* · s. 248 · p2 · 3D+S · bryły brak · `peczek-podluzny-przysrodkowy`
    - droga przedsionkowo-podłużna – *tractus vestibulolongitudinalis* · s. 249 · p4 · S · `droga-przedsionkowo-podluzna`
    - droga śródmiąższowo-podłużna – *tractus interstitiolongitudinalis* · s. 250 · p4 · S · `droga-srodmiazszowo-podluzna`
  - pęczek podłużny grzbietowy – *fasciculus longitudinalis dorsalis* · s. 243 · p4 · 3D+S · bryły brak · `peczek-podluzny-grzbietowy`
  - droga środkowa nakrywki – *tractus tegmentalis centralis* · s. 250 · p3 · 3D+S · bryły brak · `droga-srodkowa-nakrywki`

### rdzeń przedłużony

- rdzeń przedłużony – *medulla oblongata* · s. 137 · p2 · 3D+S · bryła jest · `rdzen-przedluzony`
  - granica dolna rdzenia przedłużonego · s. 137 · p4 · 3D · miejsce · `granica-dolna-rdzenia-przedluzonego`
  - szczelina pośrodkowa przednia rdzenia przedłużonego – *fissura mediana anterior* · s. 138 · p3 · 3D+S · miejsce · `szczelina-posrodkowa-przednia-rdzenia-przedluzonego`
    - otwór ślepy – *foramen cecum* · s. 138 · p4 · 3D · miejsce · `otwor-slepy`
  - piramida rdzenia przedłużonego – *pyramis medullae oblongatae* · s. 138 · p2 · 3D+S · ruchowe · bryła częściowa · `piramida-rdzenia-przedluzonego`
  - skrzyżowanie piramid – *decussatio pyramidum* · s. 138 · p2 · 3D+S · ruchowe · bryły brak · `skrzyzowanie-piramid`
  - bruzda boczna przednia – *sulcus lateralis anterior* · s. 138 · p3 · 3D+S · miejsce · `bruzda-boczna-przednia`
  - oliwka – *oliva* · s. 139 · p2 · 3D+S · bryła częściowa · `oliwka`
    - jądro oliwki – *nucleus olivaris* · s. 154 · p2 · 3D+S · bryła częściowa · `jadro-oliwki`
      - jądro dodatkowe przyśrodkowe oliwki – *nucleus olivaris accessorius medialis* · s. 157 · p4 · 3D+S · bryły brak · `jadro-dodatkowe-przysrodkowe-oliwki`
      - jądro dodatkowe grzbietowe oliwki – *nucleus olivaris accessorius dorsalis* · s. 157 · p4 · 3D+S · bryły brak · `jadro-dodatkowe-grzbietowe-oliwki`
      - wnęka jądra oliwki – *hilus nuclei olivaris* · s. 154 · p4 · 3D+S · miejsce · `wneka-jadra-oliwki`
      - torebka jądra oliwki – *capsula nuclei olivaris* · s. 155 · p4 · S · `torebka-jadra-oliwki`
      - konar jądra oliwki – *pedunculus nuclei olivaris* · s. 155 · p4 · S · `konar-jadra-oliwki`
      - droga oliwkowo-móżdżkowa – *tractus olivocerebellaris* · s. 156 · p4 · S · `droga-oliwkowo-mozdzkowa`
      - droga oliwkowo-móżdżkowa dodatkowa – *tractus olivocerebellaris accessorius* · s. 157 · p4 · S · `droga-oliwkowo-mozdzkowa-dodatkowa`
  - włókna łukowate zewnętrzne – *fibrae arcuatae externae* · s. 139 · p4 · 3D+S · bryły brak · `wlokna-lukowate-zewnetrzne`
    - jądra łukowate – *nuclei arcuati* · s. 154 · p4 · S · `jadra-lukowate`
  - sznur boczny – *funiculus lateralis* · s. 139 · p4 · 3D+S · bryła częściowa · `sznur-boczny`
  - bruzda boczna tylna – *sulcus lateralis posterior* · s. 141 · p3 · 3D+S · miejsce · `bruzda-boczna-tylna`
  - bruzda pośrodkowa tylna rdzenia przedłużonego – *sulcus medianus posterior* · s. 140 · p3 · 3D+S · miejsce · `bruzda-posrodkowa-tylna-rdzenia-przedluzonego`
  - pęczek smukły – *fasciculus gracilis* · s. 141 · p3 · 3D+S · czuciowe · bryła częściowa · `peczek-smukly`
    - guzek jądra smukłego – *tuberculum nuclei gracilis* · s. 141 · p3 · 3D · bryła częściowa · `guzek-jadra-smuklego`
  - bruzda pośrednia tylna – *sulcus intermedius posterior* · s. 141 · p4 · 3D+S · miejsce · `bruzda-posrednia-tylna`
  - pęczek klinowaty – *fasciculus cuneatus* · s. 141 · p3 · 3D+S · czuciowe · bryła częściowa · `peczek-klinowaty`
    - guzek jądra klinowatego – *tuberculum nuclei cuneati* · s. 141 · p3 · 3D · bryła częściowa · `guzek-jadra-klinowatego`
  - guzek popielaty – *tuberculum cinereum* · s. 141 · p4 · 3D · bryły brak · `guzek-popielaty`
  - konar dolny móżdżku – *pedunculus cerebellaris inferior* · s. 141 · p2 · 3D+S · bryła jest · `konar-dolny-mozdzku`
  - odcinek podoliwkowy rdzenia przedłużonego · s. 146 · p4 · S · `odcinek-podoliwkowy-rdzenia-przedluzonego`
  - odcinek oliwkowy rdzenia przedłużonego · s. 152 · p4 · S · `odcinek-oliwkowy-rdzenia-przedluzonego`
  - część grzbietowa rdzenia przedłużonego · s. 154 · p4 · 3D+S · bryła częściowa · `czesc-grzbietowa-rdzenia-przedluzonego`
  - kanał środkowy rdzenia przedłużonego – *canalis centralis medullae oblongatae* · s. 143 · p3 · 3D+S · bryła częściowa · `kanal-srodkowy-rdzenia-przedluzonego`
  - istota szara środkowa rdzenia przedłużonego – *substantia grisea centralis medullae oblongatae* · s. 158 · p4 · 3D+S · bryły brak · `istota-szara-srodkowa-rdzenia-przedluzonego`
  - szew rdzenia przedłużonego – *raphe medullae oblongatae* · s. 152 · p4 · 3D+S · bryły brak · `szew-rdzenia-przedluzonego`
  - jądro smukłe – *nucleus gracilis* · s. 151 · p3 · 3D+S · czuciowe · bryły brak · `jadro-smukle`
  - jądro klinowate – *nucleus cuneatus* · s. 151 · p3 · 3D+S · czuciowe · bryły brak · `jadro-klinowate`
  - jądro klinowate dodatkowe – *nucleus cuneatus accessorius* · s. 158 · p4 · 3D+S · czuciowe · bryły brak · `jadro-klinowate-dodatkowe`
  - włókna łukowate wewnętrzne – *fibrae arcuatae internae* · s. 152 · p4 · 3D+S · czuciowe · bryły brak · `wlokna-lukowate-wewnetrzne`
  - skrzyżowanie wstęg – *decussatio lemniscorum* · s. 152 · p3 · 3D+S · czuciowe · bryły brak · `skrzyzowanie-wsteg`

### most

- most – *pons* · s. 137 · p2 · 3D+S · bryła jest · `most`
  - brzeg dolny mostu · s. 142 · p4 · 3D+S · miejsce · `brzeg-dolny-mostu`
  - brzeg górny mostu · s. 142 · p4 · 3D · miejsce · `brzeg-gorny-mostu`
  - granica mostu i konaru środkowego móżdżku · s. 142 · p4 · 3D · miejsce · `granica-mostu-i-konaru-srodkowego-mozdzku`
  - bruzda podstawna – *sulcus basilaris* · s. 142 · p2 · 3D+S · miejsce · `bruzda-podstawna`
  - wyniosłość piramidowa mostu – *eminentia pyramidalis pontis* · s. 142 · p3 · 3D+S · bryła częściowa · `wynioslosc-piramidowa-mostu`
  - pęczek skośny mostu – *fasciculus obliquus pontis* · s. 142 · p4 · 3D · bryła częściowa · `peczek-skosny-mostu`
  - konar środkowy móżdżku – *pedunculus cerebellaris medius* · s. 142 · p2 · 3D+S · bryła jest · `konar-srodkowy-mozdzku`
  - część brzuszna mostu – *pars ventralis pontis* · s. 159 · p3 · 3D+S · bryła jest · `czesc-brzuszna-mostu`
    - pęczki podłużne mostu – *fasciculi longitudinales pontis* · s. 159 · p3 · 3D+S · ruchowe · bryły brak · `peczki-podluzne-mostu`
    - włókna poprzeczne mostu – *fibrae transversae pontis* · s. 161 · p3 · 3D+S · ×2 · bryły brak · `wlokna-poprzeczne-mostu`
    - jądra mostu – *nuclei pontis* · s. 161 · p3 · 3D+S · bryły brak · `jadra-mostu`
    - drogi korowo-mostowe – *tractus corticopontini* · s. 162 · p4 · S · nazwa zbiorcza · `drogi-korowo-mostowe`
      - droga czołowo-mostowa – *tractus frontopontinus* · s. 239 · p4 · S · `droga-czolowo-mostowa`
      - droga ciemieniowo-potyliczno-skroniowo-mostowa – *tractus parietooccipitotemporopontinus* · s. 239 · p4 · S · nazwa zbiorcza · `droga-ciemieniowo-potyliczno-skroniowo-mostowa`
        - droga ciemieniowo-mostowa – *tractus parietopontinus* · s. 162 · p4 · S · `droga-ciemieniowo-mostowa`
        - droga potyliczno-mostowa – *tractus occipitopontinus* · s. 162 · p4 · S · `droga-potyliczno-mostowa`
        - droga skroniowo-mostowa – *tractus temporopontinus* · s. 162 · p4 · S · `droga-skroniowo-mostowa`
  - część grzbietowa mostu – *pars dorsalis pontis* · s. 162 · p3 · 3D+S · bryła jest · `czesc-grzbietowa-mostu`
    - szew mostu – *raphe* · s. 162 · p4 · 3D+S · bryły brak · `szew-mostu`
    - istota szara środkowa mostu – *substantia grisea centralis* · s. 163 · p4 · 3D+S · bryły brak · `istota-szara-srodkowa-mostu`
    - ciało czworoboczne – *corpus trapezoideum* · s. 163 · p3 · 3D+S · czuciowe · bryły brak · `cialo-czworoboczne`
      - jądra ciała czworobocznego – *nuclei corporis trapezoidei* · s. 163 · p4 · 3D+S · czuciowe · nazwa zbiorcza · `jadra-ciala-czworobocznego`
        - jądro przednie ciała czworobocznego – *nucleus anterior corporis trapezoidei* · s. 163 · p4 · S · czuciowe · `jadro-przednie-ciala-czworobocznego`
        - jądro tylne ciała czworobocznego – *nucleus posterior corporis trapezoidei* · s. 163 · p4 · S · czuciowe · `jadro-tylne-ciala-czworobocznego`
    - jądra oliwki górnej – *nuclei olivae superioris* · s. 163 · p4 · 3D+S · czuciowe · bryły brak · `jadra-oliwki-gornej`

### śródmózgowie

- śródmózgowie – *mesencephalon* · s. 233 · p2 · 3D+S · bryła jest · `srodmozgowie`
  - granica górna śródmózgowia · s. 233 · p4 · 3D · miejsce · `granica-gorna-srodmozgowia`
  - konary mózgu – *pedunculi cerebri* · s. 233 · p2 · 3D+S · nazwa zbiorcza · `konary-mozgu`
    - odnogi mózgu – *crura cerebri* · s. 233 · p2 · 3D+S · bryła jest · `odnogi-mozgu`
      - bruzda przyśrodkowa odnogi mózgu – *sulcus medialis cruris cerebri* · s. 234 · p3 · 3D+S · miejsce · `bruzda-przysrodkowa-odnogi-mozgu`
      - bruzda boczna odnogi mózgu – *sulcus lateralis cruris cerebri* · s. 234 · p3 · 3D+S · miejsce · `bruzda-boczna-odnogi-mozgu`
      - droga korowo-jądrowa – *tractus corticonuclearis* · s. 240 · p4 · 3D+S · ruchowe · bryły brak · `droga-korowo-jadrowa`
        - droga korowo-jądrowa przyśrodkowa – *tractus corticonuclearis medialis* · s. 240 · p4 · S · ruchowe · `droga-korowo-jadrowa-przysrodkowa`
        - droga korowo-jądrowa boczna – *tractus corticonuclearis lateralis* · s. 240 · p4 · S · ruchowe · `droga-korowo-jadrowa-boczna`
      - droga korowo-siatkowa – *tractus corticoreticularis* · s. 240 · p4 · S · `droga-korowo-siatkowa`
    - nakrywka śródmózgowia – *tegmentum mesencephali* · s. 240 · p2 · 3D+S · bryła jest · `nakrywka-srodmozgowia`
      - trójkąt wstęgi – *trigonum lemnisci* · s. 237 · p3 · 3D+S · miejsce · `trojkat-wstegi`
      - istota szara środkowa śródmózgowia – *substantia grisea centralis mesencephali* · s. 243 · p3 · 3D+S · bryła jest · `istota-szara-srodkowa-srodmozgowia`
        - jądro Darkszewicza · s. 243 · p4 · S · `jadro-darkszewicza`
      - istota czarna – *substantia nigra* · s. 240 · p2 · 3D+S · bryła jest · `istota-czarna`
        - warstwa zbita istoty czarnej – *zona compacta substantiae nigrae* · s. 241 · p4 · 3D+S · bryła częściowa · `warstwa-zbita-istoty-czarnej`
        - warstwa siatkowata istoty czarnej – *zona reticularis substantiae nigrae* · s. 241 · p4 · 3D+S · bryła częściowa · `warstwa-siatkowata-istoty-czarnej`
      - jądro czerwienne – *nucleus ruber* · s. 245 · p2 · 3D+S · bryła jest · `jadro-czerwienne`
        - część wielkokomórkowa jądra czerwiennego – *pars magnocellularis nuclei rubri* · s. 245 · p4 · 3D+S · bryła częściowa · `czesc-wielkokomorkowa-jadra-czerwiennego`
        - część drobnokomórkowa jądra czerwiennego – *pars parvocellularis nuclei rubri* · s. 245 · p4 · 3D+S · bryła częściowa · `czesc-drobnokomorkowa-jadra-czerwiennego`
        - droga czerwienno-siatkowa – *tractus rubroreticularis* · s. 247 · p4 · S · `droga-czerwienno-siatkowa`
        - droga czerwienno-oliwkowa – *tractus rubroolivaris* · s. 247 · p4 · S · `droga-czerwienno-oliwkowa`
      - skrzyżowanie brzuszne nakrywki – *decussatio tegmenti ventralis* · s. 247 · p4 · 3D+S · bryły brak · `skrzyzowanie-brzuszne-nakrywki`
      - skrzyżowanie grzbietowe nakrywki – *decussatio tegmenti dorsalis* · s. 253 · p4 · 3D+S · bryły brak · `skrzyzowanie-grzbietowe-nakrywki`
      - jądro międzykonarowe – *nucleus interpeduncularis* · s. 247 · p4 · 3D+S · bryły brak · `jadro-miedzykonarowe`
        - droga suteczkowo-międzykonarowa – *tractus mamillointerpeduncularis* · s. 247 · p4 · S · `droga-suteczkowo-miedzykonarowa`
        - pęczek tyłozgięty – *fasciculus retroflexus* · s. 247 · p4 · 3D+S · bryły brak · `peczek-tylozgiety`
      - jądro śródmiąższowe – *nucleus interstitialis* · s. 244 · p4 · 3D+S · bryły brak · `jadro-srodmiazszowe`
  - dół międzykonarowy – *fossa interpeduncularis* · s. 234 · p2 · 3D+S · miejsce · `dol-miedzykonarowy`
    - zachyłek przedni dołu międzykonarowego – *recessus anterior fossae interpeduncularis* · s. 234 · p4 · 3D · miejsce · `zachylek-przedni-dolu-miedzykonarowego`
    - zachyłek tylny dołu międzykonarowego – *recessus posterior fossae interpeduncularis* · s. 234 · p4 · 3D · miejsce · `zachylek-tylny-dolu-miedzykonarowego`
    - istota dziurkowana tylna – *substantia perforata posterior* · s. 234 · p3 · 3D · miejsce · `istota-dziurkowana-tylna`
  - pokrywa śródmózgowia – *tectum mesencephali* · s. 250 · p2 · 3D+S · nazwa zbiorcza · `pokrywa-srodmozgowia`
    - blaszka pokrywy – *lamina tecti* · s. 235 · p2 · 3D+S · nazwa zbiorcza · `blaszka-pokrywy`
      - wzgórki górne – *colliculi superiores* · s. 236 · p2 · 3D+S · bryła jest · `wzgorki-gorne`
        - istota szara wzgórka górnego – *substantia grisea colliculi superioris* · s. 251 · p3 · 3D+S · czuciowe · bryła częściowa · `istota-szara-wzgorka-gornego`
          - warstwy wzgórka górnego · s. 252 · p4 · S · ×4 · `warstwy-wzgorka-gornego`
          - droga pokrywowo-jądrowa – *tractus tectonuclearis* · s. 253 · p4 · S · `droga-pokrywowo-jadrowa`
          - droga pokrywowo-siatkowa – *tractus tectoreticularis* · s. 253 · p4 · S · `droga-pokrywowo-siatkowa`
      - wzgórki dolne – *colliculi inferiores* · s. 236 · p2 · 3D+S · bryła jest · `wzgorki-dolne`
        - jądro wzgórka dolnego – *nucleus colliculi inferioris* · s. 250 · p3 · 3D+S · czuciowe · bryła częściowa · `jadro-wzgorka-dolnego`
          - spoidło wzgórków dolnych – *commissura colliculorum inferiorum* · s. 251 · p4 · S · `spoidlo-wzgorkow-dolnych`
          - blaszki rdzenne jądra wzgórka dolnego – *laminae medullares* · s. 250 · p4 · S · ×2 · `blaszki-rdzenne-jadra-wzgorka-dolnego`
      - bruzda podłużna blaszki pokrywy · s. 236 · p4 · 3D · miejsce · `bruzda-podluzna-blaszki-pokrywy`
      - bruzda poprzeczna blaszki pokrywy · s. 236 · p4 · 3D · miejsce · `bruzda-poprzeczna-blaszki-pokrywy`
      - pole kwadratowe blaszki pokrywy · s. 236 · p4 · 3D · miejsce · `pole-kwadratowe-blaszki-pokrywy`
      - trójkąt podszyszynkowy – *trigonum subpineale* · s. 236 · p4 · 3D+S · miejsce · `trojkat-podszyszynkowy`
    - ramiona wzgórków – *brachia colliculorum* · s. 236 · p3 · 3D+S · nazwa zbiorcza · `ramiona-wzgorkow`
      - ramię wzgórka górnego – *brachium colliculi superioris* · s. 236 · p3 · 3D+S · bryła jest · `ramie-wzgorka-gornego`
      - ramię wzgórka dolnego – *brachium colliculi inferioris* · s. 237 · p3 · 3D+S · bryła jest · `ramie-wzgorka-dolnego`
    - okolica przedpokrywowa – *regio pretectalis* · s. 254 · p4 · 3D+S · bryła jest · `okolica-przedpokrywowa`
      - jądra przedpokrywowe – *nuclei pretectales* · s. 254 · p4 · S · `jadra-przedpokrywowe`
  - konar górny móżdżku – *pedunculus cerebellaris superior* · s. 248 · p2 · 3D+S · bryła jest · `konar-gorny-mozdzku`
    - skrzyżowanie konarów górnych móżdżku – *decussatio pedunculorum cerebellarium superiorum* · s. 248 · p3 · 3D+S · bryły brak · `skrzyzowanie-konarow-gornych-mozdzku`
  - wodociąg mózgu – *aqueductus cerebri* · s. 237 · p2 · 3D+S · bryła jest · `wodociag-mozgu`

### dół równoległoboczny

- dół równoległoboczny – *fossa rhomboidea* · s. 143 · p2 · 3D+S · bryła częściowa · `dol-rownolegloboczny`
  - część górna dołu równoległobocznego · s. 143 · p3 · 3D · miejsce · `czesc-gorna-dolu-rownoleglobocznego`
  - część dolna dołu równoległobocznego · s. 143 · p3 · 3D · miejsce · `czesc-dolna-dolu-rownoleglobocznego`
  - kąt górny dołu równoległobocznego · s. 143 · p4 · 3D+S · miejsce · `kat-gorny-dolu-rownoleglobocznego`
  - kąt dolny dołu równoległobocznego · s. 143 · p4 · 3D · miejsce · `kat-dolny-dolu-rownoleglobocznego`
  - zasuwka – *obex* · s. 143 · p3 · 3D+S · bryły brak · `zasuwka`
  - prążki rdzenne komory czwartej – *striae medullares ventriculi quarti* · s. 144 · p2 · 3D · bryły brak · `prazki-rdzenne-komory-czwartej`
  - bruzda pośrodkowa dołu równoległobocznego – *sulcus medianus fossae rhomboideae* · s. 144 · p2 · 3D · miejsce · `bruzda-posrodkowa-dolu-rownoleglobocznego`
    - dołek pośrodkowy – *fovea mediana* · s. 145 · p4 · 3D · miejsce · `dolek-posrodkowy`
  - wyniosłość przyśrodkowa – *eminentia medialis* · s. 145 · p2 · 3D · bryła częściowa · `wynioslosc-przysrodkowa`
    - wzgórek nerwu twarzowego – *colliculus facialis* · s. 145 · p2 · 3D+S · bryła częściowa · `wzgorek-nerwu-twarzowego`
    - trójkąt nerwu podjęzykowego – *trigonum nervi hypoglossi* · s. 145 · p2 · 3D+S · miejsce · `trojkat-nerwu-podjezykowego`
  - bruzda graniczna – *sulcus limitans* · s. 145 · p3 · 3D+S · miejsce · `bruzda-graniczna`
    - dołek górny – *fovea superior* · s. 145 · p3 · 3D · miejsce · `dolek-gorny`
    - dołek dolny – *fovea inferior* · s. 145 · p3 · 3D · miejsce · `dolek-dolny`
  - trójkąt nerwu błędnego – *trigonum nervi vagi* · s. 145 · p2 · 3D+S · miejsce · `trojkat-nerwu-blednego`
  - sznur rozdzielający – *funiculus separans* · s. 145 · p4 · 3D · bryły brak · `sznur-rozdzielajacy`
  - pole najdalsze – *area postrema* · s. 145 · p3 · 3D · miejsce · `pole-najdalsze`
  - pole przedsionkowe dołu równoległobocznego – *area vestibularis fossae rhomboideae* · s. 146 · p2 · 3D+S · miejsce · `pole-przedsionkowe-dolu-rownoleglobocznego`
    - guzek słuchowy – *tuberculum acusticum* · s. 146 · p4 · 3D · bryły brak · `guzek-sluchowy`
  - miejsce sinawe – *locus ceruleus* · s. 146 · p3 · 3D · miejsce · `miejsce-sinawe`

### wstęgi

- wstęgi – *lemnisci* · s. 163 · p2 · 3D+S · czuciowe · nazwa zbiorcza · `wstegi`
  - wstęga przyśrodkowa – *lemniscus medialis* · s. 162 · p2 · 3D+S · czuciowe · bryły brak · `wstega-przysrodkowa`
  - wstęga rdzeniowa – *lemniscus spinalis* · s. 158 · p3 · 3D+S · czuciowe · bryły brak · `wstega-rdzeniowa`
  - wstęga trójdzielna – *lemniscus trigeminalis* · s. 163 · p3 · 3D+S · czuciowe · bryły brak · `wstega-trojdzielna`
  - wstęga boczna – *lemniscus lateralis* · s. 163 · p2 · 3D+S · czuciowe · bryły brak · `wstega-boczna`
    - jądra wstęgi bocznej – *nuclei lemnisci lateralis* · s. 163 · p4 · 3D+S · czuciowe · bryły brak · `jadra-wstegi-bocznej`
      - jądro tylne wstęgi bocznej – *nucleus lemnisci lateralis posterior* · s. 237 · p4 · 3D+S · czuciowe · bryły brak · `jadro-tylne-wstegi-bocznej`

### jądra nerwów czaszkowych

- jądra nerwów czaszkowych · s. 171 · p2 · 3D+S · nazwa zbiorcza · `jadra-nerwow-czaszkowych`
  - jądra początkowe – *nuclei originis* · s. 171 · p3 · 3D+S · nazwa zbiorcza · `jadra-poczatkowe`
  - jądra ruchowe nerwów czaszkowych – *nuclei motorii* · s. 171 · p2 · 3D+S · ruchowe · nazwa zbiorcza · `jadra-ruchowe-nerwow-czaszkowych`
    - słup tylno-przyśrodkowy jąder ruchowych · s. 173 · p4 · S · ruchowe · nazwa zbiorcza · `slup-tylno-przysrodkowy-jader-ruchowych`
    - słup przednio-boczny jąder ruchowych · s. 173 · p4 · S · ruchowe · nazwa zbiorcza · `slup-przednio-boczny-jader-ruchowych`
  - jądra autonomiczne – *nuclei autonomici* · s. 171 · p2 · 3D+S · przywspółczulne · nazwa zbiorcza · `jadra-autonomiczne`
  - jądra krańcowe – *nuclei terminationis* · s. 171 · p2 · 3D+S · czuciowe · nazwa zbiorcza · `jadra-krancowe`
  - jądra nerwu okoruchowego – *nuclei nervi oculomotorii* · s. 255 · p2 · 3D+S · ruchowe, przywspółczulne · nazwa zbiorcza · `jadra-nerwu-okoruchowego`
    - jądro główne nerwu okoruchowego – *nucleus principalis nervi oculomotorii* · s. 255 · p3 · 3D+S · ruchowe · bryła częściowa · `jadro-glowne-nerwu-okoruchowego`
      - grupy komórek jądra głównego nerwu okoruchowego · s. 256 · p4 · 3D · ruchowe · ×4 · bryły brak · `grupy-komorek-jadra-glownego-nerwu-okoruchowego`
    - jądro środkowe nerwu okoruchowego – *nucleus centralis nervi oculomotorii* · s. 256 · p4 · 3D+S · ruchowe · bryły brak · `jadro-srodkowe-nerwu-okoruchowego`
    - jądro ogonowe środkowe nerwu okoruchowego – *nucleus caudalis centralis nervi oculomotorii* · s. 256 · p4 · 3D · ruchowe · bryły brak · `jadro-ogonowe-srodkowe-nerwu-okoruchowego`
    - jądro dodatkowe nerwu okoruchowego – *nucleus accessorius nervi oculomotorii* · s. 257 · p3 · 3D+S · przywspółczulne · bryła częściowa · `jadro-dodatkowe-nerwu-okoruchowego`
      - jądro pośrodkowe przednie – *nucleus medianus anterior* · s. 257 · p4 · 3D · przywspółczulne · bryły brak · `jadro-posrodkowe-przednie`
    - włókna korzeniowe nerwu okoruchowego · s. 258 · p3 · 3D+S · ruchowe, przywspółczulne · bryły brak · `wlokna-korzeniowe-nerwu-okoruchowego`
  - jądro nerwu bloczkowego – *nucleus nervi trochlearis* · s. 254 · p2 · 3D+S · ruchowe · bryła częściowa · `jadro-nerwu-bloczkowego`
    - włókna korzeniowe nerwu bloczkowego · s. 255 · p3 · 3D+S · ruchowe · bryły brak · `wlokna-korzeniowe-nerwu-bloczkowego`
      - skrzyżowanie nerwów bloczkowych – *decussatio nervorum trochlearium* · s. 255 · p3 · 3D+S · ruchowe · bryły brak · `skrzyzowanie-nerwow-bloczkowych`
  - jądra czuciowe nerwu trójdzielnego – *nuclei sensorii nervi trigemini* · s. 184 · p2 · 3D+S · czuciowe · nazwa zbiorcza · `jadra-czuciowe-nerwu-trojdzielnego`
    - jądro czuciowe główne nerwu trójdzielnego – *nucleus sensorius principalis nervi trigemini* · s. 185 · p3 · 3D+S · czuciowe · bryła częściowa · `jadro-czuciowe-glowne-nerwu-trojdzielnego`
    - jądro pasma rdzeniowego nerwu trójdzielnego – *nucleus tractus spinalis nervi trigemini* · s. 186 · p3 · 3D+S · czuciowe · bryła częściowa · `jadro-pasma-rdzeniowego-nerwu-trojdzielnego`
    - pasmo rdzeniowe nerwu trójdzielnego – *tractus spinalis nervi trigemini* · s. 186 · p4 · 3D+S · czuciowe · bryły brak · `pasmo-rdzeniowe-nerwu-trojdzielnego`
    - jądro pasma śródmózgowiowego nerwu trójdzielnego – *nucleus tractus mesencephalici nervi trigemini* · s. 187 · p3 · 3D+S · czuciowe · bryła częściowa · `jadro-pasma-srodmozgowiowego-nerwu-trojdzielnego`
    - pasmo śródmózgowiowe nerwu trójdzielnego – *tractus mesencephalicus nervi trigemini* · s. 187 · p4 · 3D+S · czuciowe · bryły brak · `pasmo-srodmozgowiowe-nerwu-trojdzielnego`
  - jądro ruchowe nerwu trójdzielnego – *nucleus motorius nervi trigemini* · s. 185 · p2 · 3D+S · ruchowe · bryła częściowa · `jadro-ruchowe-nerwu-trojdzielnego`
  - włókna korzeniowe nerwu trójdzielnego · s. 184 · p3 · 3D+S · ruchowe, czuciowe · bryły brak · `wlokna-korzeniowe-nerwu-trojdzielnego`
  - jądro nerwu odwodzącego – *nucleus nervi abducentis* · s. 183 · p2 · 3D+S · ruchowe · bryła częściowa · `jadro-nerwu-odwodzacego`
    - włókna korzeniowe nerwu odwodzącego · s. 184 · p3 · 3D+S · ruchowe · bryły brak · `wlokna-korzeniowe-nerwu-odwodzacego`
  - jądro nerwu twarzowego – *nucleus nervi facialis* · s. 183 · p2 · 3D+S · ruchowe · bryła częściowa · `jadro-nerwu-twarzowego`
    - włókna korzeniowe nerwu twarzowego · s. 183 · p3 · 3D+S · ruchowe · nazwa zbiorcza · `wlokna-korzeniowe-nerwu-twarzowego`
      - część pierwsza korzenia nerwu twarzowego – *pars prima* · s. 183 · p4 · S · ruchowe · `czesc-pierwsza-korzenia-nerwu-twarzowego`
      - kolano nerwu twarzowego – *genu nervi facialis* · s. 183 · p3 · 3D+S · ruchowe · bryły brak · `kolano-nerwu-twarzowego`
      - część druga korzenia nerwu twarzowego – *pars secunda* · s. 183 · p4 · S · ruchowe · `czesc-druga-korzenia-nerwu-twarzowego`
  - jądro ślinowe górne – *nucleus salivatorius superior* · s. 183 · p3 · 3D+S · przywspółczulne · bryła częściowa · `jadro-slinowe-gorne`
  - jądra ślimakowe – *nuclei cochleares* · s. 179 · p3 · 3D+S · czuciowe · nazwa zbiorcza · `jadra-slimakowe`
    - jądro ślimakowe brzuszne – *nucleus cochlearis ventralis* · s. 180 · p4 · 3D+S · czuciowe · bryły brak · `jadro-slimakowe-brzuszne`
    - jądro ślimakowe grzbietowe – *nucleus cochlearis dorsalis* · s. 180 · p4 · 3D+S · czuciowe · bryły brak · `jadro-slimakowe-grzbietowe`
    - pęczek oliwkowo-ślimakowy – *fasciculus olivocochlearis* · s. 180 · p4 · 3D+S · bryły brak · `peczek-oliwkowo-slimakowy`
  - jądra przedsionkowe – *nuclei vestibulares* · s. 181 · p2 · 3D+S · czuciowe · nazwa zbiorcza · `jadra-przedsionkowe`
    - jądro przedsionkowe przyśrodkowe – *nucleus vestibularis medialis* · s. 181 · p3 · 3D+S · czuciowe · bryły brak · `jadro-przedsionkowe-przysrodkowe`
    - jądro przedsionkowe dolne – *nucleus vestibularis inferior* · s. 181 · p3 · 3D+S · czuciowe · bryły brak · `jadro-przedsionkowe-dolne`
    - jądro przedsionkowe boczne – *nucleus vestibularis lateralis* · s. 181 · p3 · 3D+S · czuciowe · bryły brak · `jadro-przedsionkowe-boczne`
    - jądro przedsionkowe górne – *nucleus vestibularis superior* · s. 181 · p3 · 3D+S · czuciowe · bryły brak · `jadro-przedsionkowe-gorne`
    - droga przedsionkowo-siatkowa – *tractus vestibuloreticularis* · s. 182 · p4 · S · `droga-przedsionkowo-siatkowa`
    - droga przedsionkowo-wzgórzowa – *tractus vestibulothalamicus* · s. 182 · p4 · S · `droga-przedsionkowo-wzgorzowa`
  - włókna korzeniowe nerwu przedsionkowo-ślimakowego · s. 180 · p4 · 3D+S · czuciowe · bryły brak · `wlokna-korzeniowe-nerwu-przedsionkowo-slimakowego`
  - jądro dwuznaczne – *nucleus ambiguus* · s. 177 · p2 · 3D+S · ruchowe · bryła częściowa · `jadro-dwuznaczne`
  - jądro grzbietowe nerwu błędnego – *nucleus dorsalis nervi vagi* · s. 177 · p2 · 3D+S · przywspółczulne · bryła częściowa · `jadro-grzbietowe-nerwu-blednego`
  - jądro grzbietowe nerwu językowo-gardłowego – *nucleus dorsalis nervi glossopharyngei* · s. 177 · p4 · 3D+S · przywspółczulne · bryły brak · `jadro-grzbietowe-nerwu-jezykowo-gardlowego`
  - jądro ślinowe dolne – *nucleus salivatorius inferior* · s. 177 · p3 · 3D+S · przywspółczulne · bryła częściowa · `jadro-slinowe-dolne`
  - jądro pasma samotnego – *nucleus tractus solitarii* · s. 177 · p2 · 3D+S · czuciowe, smakowe · bryła częściowa · `jadro-pasma-samotnego`
    - pasmo samotne – *tractus solitarius* · s. 178 · p4 · 3D+S · czuciowe, smakowe · bryły brak · `pasmo-samotne`
  - jądro nadrdzeniowe – *nucleus supraspinatus* · s. 148 · p4 · 3D+S · ruchowe · bryła częściowa · `jadro-nadrdzeniowe`
  - włókna korzeniowe nerwu błędnego · s. 177 · p3 · 3D+S · ruchowe, przywspółczulne, czuciowe · bryły brak · `wlokna-korzeniowe-nerwu-blednego`
  - jądro nerwu podjęzykowego – *nucleus nervi hypoglossi* · s. 175 · p2 · 3D+S · ruchowe · bryła częściowa · `jadro-nerwu-podjezykowego`
    - włókna korzeniowe nerwu podjęzykowego · s. 175 · p3 · 3D+S · ruchowe · bryły brak · `wlokna-korzeniowe-nerwu-podjezykowego`
    - jądra okołopodjęzykowe · s. 175 · p4 · 3D · nazwa zbiorcza · `jadra-okolopodjezykowe`
      - jądro wtrącone – *nucleus intercalatus* · s. 175 · p4 · 3D+S · bryły brak · `jadro-wtracone`
      - jądro międzypęczkowe – *nucleus interfascicularis hypoglossi* · s. 175 · p4 · 3D · bryły brak · `jadro-miedzypeczkowe`
      - jądro podjęzykowe – *nucleus sublingualis* · s. 175 · p4 · 3D · bryły brak · `jadro-podjezykowe`
      - jądro poprzedzające nerwu podjęzykowego – *nucleus prepositus hypoglossi* · s. 175 · p4 · 3D · bryły brak · `jadro-poprzedzajace-nerwu-podjezykowego`
      - jądro przypośrodkowe grzbietowe – *nucleus paramedianus dorsalis* · s. 175 · p4 · 3D · bryły brak · `jadro-przyposrodkowe-grzbietowe`

### twór siatkowaty

- twór siatkowaty – *formatio reticularis* · s. 165 · p2 · 3D+S · bryła częściowa · `twor-siatkowaty`
  - twór siatkowaty szary – *formatio reticularis grisea* · s. 157 · p4 · 3D+S · miejsce · `twor-siatkowaty-szary`
  - twór siatkowaty biały – *formatio reticularis alba* · s. 157 · p4 · 3D+S · miejsce · `twor-siatkowaty-bialy`
  - jądro boczne rdzenia przedłużonego – *nucleus lateralis medullae oblongatae* · s. 166 · p4 · 3D+S · bryły brak · `jadro-boczne-rdzenia-przedluzonego`
  - jądro olbrzymiokomórkowe – *nucleus gigantocellularis* · s. 166 · p3 · 3D+S · bryły brak · `jadro-olbrzymiokomorkowe`
  - jądro miejsca sinawego – *nucleus loci cerulei* · s. 166 · p3 · 3D+S · bryła jest · `jadro-miejsca-sinawego`
    - droga noradrenergiczna grzbietowa · s. 168 · p4 · 3D · bryły brak · `droga-noradrenergiczna-grzbietowa`
  - jądro grzbietowe nakrywki – *nucleus dorsalis tegmenti* · s. 167 · p4 · 3D+S · bryły brak · `jadro-grzbietowe-nakrywki`
  - jądro brzuszne nakrywki – *nucleus ventralis tegmenti* · s. 167 · p4 · 3D+S · bryły brak · `jadro-brzuszne-nakrywki`
  - jądra szwu – *nuclei raphes* · s. 167 · p3 · 3D+S · nazwa zbiorcza · `jadra-szwu`
    - jądro blade szwu – *nucleus pallidus raphes* · s. 167 · p4 · 3D+S · bryły brak · `jadro-blade-szwu`
    - jądro ciemne szwu – *nucleus obscurus raphes* · s. 167 · p4 · 3D+S · bryły brak · `jadro-ciemne-szwu`
    - jądro pośrodkowe szwu – *nucleus medianus raphes* · s. 167 · p4 · 3D+S · bryła jest · `jadro-posrodkowe-szwu`
    - jądro grzbietowe szwu – *nucleus dorsalis raphes* · s. 167 · p4 · 3D+S · bryła jest · `jadro-grzbietowe-szwu`
  - pole nakrywkowe brzuszne – *area tegmentalis ventralis* · s. 244 · p3 · 3D+S · bryła jest · `pole-nakrywkowe-brzuszne`
  - układ siatkowaty pobudzający · s. 245 · p4 · S · `uklad-siatkowaty-pobudzajacy`
  - część torująca tworu siatkowatego · s. 169 · p4 · 3D+S · miejsce · `czesc-torujaca-tworu-siatkowatego`
  - część hamująca tworu siatkowatego · s. 169 · p4 · 3D+S · miejsce · `czesc-hamujaca-tworu-siatkowatego`
  - ośrodki krążenia · s. 169 · p4 · 3D · ×2 · miejsce · `osrodki-krazenia`
  - ośrodki oddychania · s. 170 · p4 · 3D · nazwa zbiorcza · `osrodki-oddychania`
    - ośrodek wdechu · s. 170 · p4 · 3D · miejsce · `osrodek-wdechu`
    - ośrodek wydechu · s. 170 · p4 · 3D · miejsce · `osrodek-wydechu`
  - ośrodki przewodu pokarmowego i układu moczowego · s. 170 · p4 · 3D · ×6 · miejsce · `osrodki-przewodu-pokarmowego-i-ukladu-moczowego`
  - ośrodki snu i czuwania · s. 171 · p4 · 3D+S · ×2 · miejsce · `osrodki-snu-i-czuwania`
  - droga noradrenergiczna brzuszna · s. 168 · p4 · 3D · bryły brak · `droga-noradrenergiczna-brzuszna`

## Odsyłacze

Pełny wpis jest w rejestrze podanym w nagłówku.

### obwodowy układ nerwowy: `rejestr_obwodowy.json` (33)

- nerw błędny – *nervus vagus* · t. V, s. 161 · `nerw-bledny`
- nerw bloczkowy – *nervus trochlearis* · t. V, s. 161 · `nerw-bloczkowy`
- nerw dodatkowy – *nervus accessorius* · t. V, s. 161 · `nerw-dodatkowy`
- nerw językowo-gardłowy – *nervus glossopharyngeus* · t. V, s. 161 · `nerw-jezykowo-gardlowy`
- nerw końcowy – *nervus terminalis* · t. V, s. 161 · `nerw-koncowy`
- nerw odwodzący – *nervus abducens* · t. V, s. 161 · `nerw-odwodzacy`
- nerw okoruchowy – *nervus oculomotorius* · t. V, s. 161 · `nerw-okoruchowy`
- nerw podjęzykowy – *nervus hypoglossus* · t. V, s. 161 · `nerw-podjezykowy`
- nerw przedsionkowo-ślimakowy – *nervus vestibulocochlearis* · t. V, s. 161 · `nerw-przedsionkowo-slimakowy`
- nerw trójdzielny – *nervus trigeminus* · t. V, s. 161 · `nerw-trojdzielny`
- nerw twarzowy – *nervus facialis* · t. V, s. 161 · `nerw-twarzowy`
- nerw wzrokowy – *nervus opticus* · t. V, s. 161 · `nerw-wzrokowy`
- nerwy czaszkowe – *nervi craniales* · t. V, s. 161 · `nerwy-czaszkowe`
- nerwy węchowe – *nervi olfactorii* · t. V, s. 161 · `nerwy-wechowe`
- pasmo wzrokowe – *tractus opticus* · t. V, s. 169 · `pasmo-wzrokowe`
- skrzyżowanie wzrokowe – *chiasma opticum* · t. V, s. 169 · `skrzyzowanie-wzrokowe`
- część przedsionkowa nerwu przedsionkowo-ślimakowego – *pars vestibularis nervi vestibulocochlearis* · t. V, s. 170 · `czesc-przedsionkowa-nerwu-przedsionkowo-slimakowego`
- część ślimakowa nerwu przedsionkowo-ślimakowego – *pars cochlearis nervi vestibulocochlearis* · t. V, s. 170 · `czesc-slimakowa-nerwu-przedsionkowo-slimakowego`
- zwój przedsionkowy – *ganglion vestibulare* · t. V, s. 170 · `zwoj-przedsionkowy`
- zwój spiralny – *ganglion spirale* · t. V, s. 170 · `zwoj-spiralny`
- kąt móżdżkowo-mostowy · t. V, s. 172 · `kat-mozdzkowo-mostowy`
- korzeń okoruchowy zwoju rzęskowego – *radix oculomotoria ganglii ciliaris* · t. V, s. 176 · `korzen-okoruchowy-zwoju-rzeskowego`
- część mniejsza nerwu trójdzielnego – *portio minor nervi trigemini* · t. V, s. 181 · `czesc-mniejsza-nerwu-trojdzielnego`
- część większa nerwu trójdzielnego – *portio major nervi trigemini* · t. V, s. 181 · `czesc-wieksza-nerwu-trojdzielnego`
- zwój troisty – *ganglion trigeminale* · t. V, s. 181 · `zwoj-troisty`
- nerw oczny – *nervus ophthalmicus* · t. V, s. 185 · `nerw-oczny`
- nerwy rzęskowe krótkie – *nervi ciliares breves* · t. V, s. 189 · `nerwy-rzeskowe-krotkie`
- zwój rzęskowy – *ganglion ciliare* · t. V, s. 189 · `zwoj-rzeskowy`
- nerw szczękowy – *nervus maxillaris* · t. V, s. 190 · `nerw-szczekowy`
- nerw żuchwowy – *nervus mandibularis* · t. V, s. 198 · `nerw-zuchwowy`
- nerw pośredni – *nervus intermedius* · t. V, s. 213 · `nerw-posredni`
- korzenie czaszkowe nerwu dodatkowego – *radices craniales nervi accessorii* · t. V, s. 238 · `korzenie-czaszkowe-nerwu-dodatkowego`
- korzenie rdzeniowe nerwu dodatkowego – *radices spinales nervi accessorii* · t. V, s. 238 · `korzenie-rdzeniowe-nerwu-dodatkowego`

### kresomózgowie: `rejestr_kresomozgowie.json` (19)

- opuszka węchowa – *bulbus olfactorius* · t. IV, s. 361 · `opuszka-wechowa`
- pasmo węchowe – *tractus olfactorius* · t. IV, s. 365 · `pasmo-wechowe`
- płat ciemieniowy – *lobus parietalis* · t. IV, s. 316 · `plat-ciemieniowy`
- płat czołowy – *lobus frontalis* · t. IV, s. 316 · `plat-czolowy`
- płat potyliczny – *lobus occipitalis* · t. IV, s. 316 · `plat-potyliczny`
- płat skroniowy – *lobus temporalis* · t. IV, s. 316 · `plat-skroniowy`
- zakręt przedśrodkowy – *gyrus precentralis* · t. IV, s. 319 · `zakret-przedsrodkowy`
- kora mózgu – *cortex cerebri* · t. IV, s. 342 · `kora-mozgu`
- układ limbiczny · t. IV, s. 361 · `uklad-limbiczny`
- gałka blada – *globus pallidus* · t. IV, s. 382 · `galka-blada`
- prążkowie – *striatum* · t. IV, s. 382 · `prazkowie`
- włókna z istoty czarnej do prążkowia – *tractus nigrostriatalis* · t. IV, s. 383 · `wlokna-z-istoty-czarnej-do-prazkowia`
- połączenia prążkowia z istotą czarną – *tractus striatonigralis* · t. IV, s. 384 · `polaczenia-prazkowia-z-istota-czarna`
- włókna z gałki bladej do istoty czarnej – *tractus pallidonigralis* · t. IV, s. 384 · `wlokna-z-galki-bladej-do-istoty-czarnej`
- ciało migdałowate – *corpus amygdaloideum* · t. IV, s. 386 · `cialo-migdalowate`
- kolano torebki wewnętrznej – *genu capsulae internae* · t. IV, s. 388 · `kolano-torebki-wewnetrznej`
- odnoga tylna torebki wewnętrznej – *crus posterius capsulae internae* · t. IV, s. 388 · `odnoga-tylna-torebki-wewnetrznej`
- połączenia kory z istotą czarną – *tractus corticonigralis* · t. IV, s. 392 · `polaczenia-kory-z-istota-czarna`
- połączenia kory z jądrem czerwiennym – *tractus corticorubralis* · t. IV, s. 392 · `polaczenia-kory-z-jadrem-czerwiennym`

### międzymózgowie: `rejestr_miedzymozgowie.json` (21)

- podwzgórze – *hypothalamus* · t. IV, s. 260 · `podwzgorze`
- wzgórze – *thalamus* · t. IV, s. 260 · `wzgorze`
- ciała suteczkowate – *corpora mamillaria* · t. IV, s. 264 · `ciala-suteczkowate`
- niskowzgórze – *subthalamus* · t. IV, s. 264 · `niskowzgorze`
- poduszka wzgórza – *pulvinar* · t. IV, s. 266 · `poduszka-wzgorza`
- ciało kolankowate boczne – *corpus geniculatum laterale* · t. IV, s. 267 · `cialo-kolankowate-boczne`
- ciało kolankowate przyśrodkowe – *corpus geniculatum mediale* · t. IV, s. 267 · `cialo-kolankowate-przysrodkowe`
- komora trzecia – *ventriculus tertius* · t. IV, s. 268 · `komora-trzecia`
- spoidło tylne – *commissura posterior* · t. IV, s. 268 · `spoidlo-tylne`
- szyszynka – *corpus pineale* · t. IV, s. 268 · `szyszynka`
- jądra śródblaszkowe – *nuclei intralaminares* · t. IV, s. 274 · `jadra-srodblaszkowe`
- jądro brzuszne pośrednie – *nucleus ventralis intermedius* · t. IV, s. 277 · `jadro-brzuszne-posrednie`
- jądro brzuszne tylne – *nucleus ventralis posterior* · t. IV, s. 278 · `jadro-brzuszne-tylne`
- jądro brzuszne tylno-boczne – *nucleus ventralis posterolateralis* · t. IV, s. 279 · `jadro-brzuszne-tylno-boczne`
- jądro brzuszne tylno-przyśrodkowe – *nucleus ventralis posteromedialis* · t. IV, s. 279 · `jadro-brzuszne-tylno-przysrodkowe`
- jądro ciała kolankowatego przyśrodkowego – *nucleus corporis geniculati medialis* · t. IV, s. 280 · `jadro-ciala-kolankowatego-przysrodkowego`
- jądra uzdeczki – *nuclei habenulae* · t. IV, s. 285 · `jadra-uzdeczki`
- pęczek przyśrodkowy przodomózgowia – *fasciculus medialis prosencephali* · t. IV, s. 292 · `peczek-przysrodkowy-przodomozgowia`
- pęczek suteczkowo-nakrywkowy – *fasciculus mamillotegmentalis* · t. IV, s. 293 · `peczek-suteczkowo-nakrywkowy`
- jądro niskowzgórzowe – *nucleus subthalamicus* · t. IV, s. 296 · `jadro-niskowzgorzowe`
- jądra ciała suteczkowatego – *nuclei corporis mamillaris* · t. IV, s. 298 · `jadra-ciala-suteczkowatego`

### drogi nerwowe, naczynia, opony i płyn: `rejestr_drogi-opony.json` (41)

- droga rdzeniowo-wzgórzowa boczna – *tractus spinothalamicus lateralis* · t. IV, s. 94 · `droga-rdzeniowo-wzgorzowa-boczna`
- droga rdzeniowo-pokrywowa – *tractus spinotectalis* · t. IV, s. 96 · `droga-rdzeniowo-pokrywowa`
- droga rdzeniowo-wzgórzowa przednia – *tractus spinothalamicus anterior* · t. IV, s. 97 · `droga-rdzeniowo-wzgorzowa-przednia`
- drogi rdzeniowo-opuszkowe – *tractus spinobulbares* · t. IV, s. 98 · `drogi-rdzeniowo-opuszkowe`
- droga rdzeniowo-móżdżkowa tylna – *tractus spinocerebellaris posterior* · t. IV, s. 101 · `droga-rdzeniowo-mozdzkowa-tylna`
- droga rdzeniowo-móżdżkowa przednia – *tractus spinocerebellaris anterior* · t. IV, s. 103 · `droga-rdzeniowo-mozdzkowa-przednia`
- droga rdzeniowo-oliwkowa – *tractus spinoolivaris* · t. IV, s. 104 · `droga-rdzeniowo-oliwkowa`
- drogi korowo-rdzeniowe – *tractus corticospinales* · t. IV, s. 104 · `drogi-korowo-rdzeniowe`
- droga korowo-rdzeniowa boczna – *tractus corticospinalis lateralis* · t. IV, s. 106 · `droga-korowo-rdzeniowa-boczna`
- droga korowo-rdzeniowa przednia – *tractus corticospinalis anterior* · t. IV, s. 107 · `droga-korowo-rdzeniowa-przednia`
- droga czerwienno-rdzeniowa – *tractus rubrospinalis* · t. IV, s. 110 · `droga-czerwienno-rdzeniowa`
- droga pokrywowo-rdzeniowa – *tractus tectospinalis* · t. IV, s. 111 · `droga-pokrywowo-rdzeniowa`
- droga przedsionkowo-rdzeniowa – *tractus vestibulospinalis* · t. IV, s. 111 · `droga-przedsionkowo-rdzeniowa`
- droga siatkowo-rdzeniowa boczna – *tractus reticulospinalis lateralis* · t. IV, s. 111 · `droga-siatkowo-rdzeniowa-boczna`
- droga siatkowo-rdzeniowa przyśrodkowa – *tractus reticulospinalis medialis* · t. IV, s. 111 · `droga-siatkowo-rdzeniowa-przysrodkowa`
- drogi siatkowo-rdzeniowe – *tractus reticulospinales* · t. IV, s. 111 · `drogi-siatkowo-rdzeniowe`
- droga oliwkowo-rdzeniowa – *tractus olivospinalis* · t. IV, s. 112 · `droga-oliwkowo-rdzeniowa`
- droga rdzeniowo-siatkowa – *tractus spinoreticularis* · t. IV, s. 113 · `droga-rdzeniowo-siatkowa`
- droga korowo-pokrywowa – *tractus corticotectalis* · t. IV, s. 408 · `droga-korowo-pokrywowa`
- droga siatkówkowo-pokrywowa – *tractus retinotectalis* · t. IV, s. 408 · `droga-siatkowkowo-pokrywowa`
- promienistość słuchowa – *radiatio acustica* · t. IV, s. 410 · `promienistosc-sluchowa`
- tętnica kręgowa – *arteria vertebralis* · t. IV, s. 414 · `tetnica-kregowa`
- tętnica rdzeniowa przednia – *arteria spinalis anterior* · t. IV, s. 417 · `tetnica-rdzeniowa-przednia`
- tętnica rdzeniowa tylna – *arteria spinalis posterior* · t. IV, s. 417 · `tetnica-rdzeniowa-tylna`
- tętnica podstawna – *arteria basilaris* · t. IV, s. 423 · `tetnica-podstawna`
- koło tętnicze rdzenia przedłużonego – *circulus arteriosus medullae oblongatae* · t. IV, s. 424 · `kolo-tetnicze-rdzenia-przedluzonego`
- tętnica dolna tylna móżdżku – *arteria cerebelli inferior posterior* · t. IV, s. 424 · `tetnica-dolna-tylna-mozdzku`
- gałęzie do mostu – *rami ad pontem* · t. IV, s. 426 · `galezie-do-mostu`
- tętnica dolna przednia móżdżku – *arteria cerebelli inferior anterior* · t. IV, s. 426 · `tetnica-dolna-przednia-mozdzku`
- tętnica górna móżdżku – *arteria cerebelli superior* · t. IV, s. 426 · `tetnica-gorna-mozdzku`
- tętnica tylna mózgu – *arteria cerebri posterior* · t. IV, s. 426 · `tetnica-tylna-mozgu`
- tętnica łącząca tylna – *arteria communicans posterior* · t. IV, s. 428 · `tetnica-laczaca-tylna`
- tętnica naczyniówkowa przednia – *arteria choroidea anterior* · t. IV, s. 429 · `tetnica-naczyniowkowa-przednia`
- tętnice boczne rdzenia przedłużonego – *arteriae laterales medullae oblongatae* · t. IV, s. 433 · `tetnice-boczne-rdzenia-przedluzonego`
- tętnice dołu przyoliwkowego bocznego – *arteriae fossae paraolivaris lateralis* · t. IV, s. 433 · `tetnice-dolu-przyoliwkowego-bocznego`
- tętnice przypośrodkowe rdzenia przedłużonego i mostu – *arteriae paramedianae* · t. IV, s. 433 · `tetnice-przyposrodkowe-rdzenia-przedluzonego-i-mostu`
- tętnice tylne rdzenia przedłużonego – *arteriae posteriores medullae oblongatae* · t. IV, s. 433 · `tetnice-tylne-rdzenia-przedluzonego`
- tętnica pokrywy dolna – *arteria tecti inferior* · t. IV, s. 434 · `tetnica-pokrywy-dolna`
- tętnica pokrywy dolna dodatkowa – *arteria tecti inferior accessoria* · t. IV, s. 434 · `tetnica-pokrywy-dolna-dodatkowa`
- tętnica pokrywy górna – *arteria tecti superior* · t. IV, s. 434 · `tetnica-pokrywy-gorna`
- tętnica pokrywy środkowa – *arteria tecti media* · t. IV, s. 434 · `tetnica-pokrywy-srodkowa`

### rdzeń kręgowy i pojęcia ogólne: `rejestr_rdzen.json` (5)

- rdzeń kręgowy – *medulla spinalis* · t. IV, s. 58 · `rdzen-kregowy`
- sznur przedni – *funiculus anterior* · t. IV, s. 63 · `sznur-przedni`
- róg przedni rdzenia kręgowego – *cornu anterius medullae spinalis* · t. IV, s. 69 · `rog-przedni-rdzenia-kregowego`
- róg tylny rdzenia kręgowego – *cornu posterius medullae spinalis* · t. IV, s. 69 · `rog-tylny-rdzenia-kregowego`
- istota galaretowata – *substantia gelatinosa* · t. IV, s. 70 · `istota-galaretowata`

### móżdżek i komora czwarta: `rejestr_mozdzek.json` (18)

- wędzidełko zasłony rdzeniowej górnej – *frenulum veli medullaris superioris* · t. IV, s. 227 · `wedzidelko-zaslony-rdzeniowej-gornej`
- móżdżek – *cerebellum* · t. IV, s. 195 · `mozdzek`
- jądra móżdżku – *nuclei cerebelli* · t. IV, s. 204 · `jadra-mozdzku`
- jądro zębate – *nucleus dentatus* · t. IV, s. 215 · `jadro-zebate`
- jądro wierzchu – *nucleus fastigii* · t. IV, s. 217 · `jadro-wierzchu`
- droga przedsionkowo-móżdżkowa – *tractus vestibulocerebellaris* · t. IV, s. 220 · `droga-przedsionkowo-mozdzkowa`
- droga mostowo-móżdżkowa – *tractus pontocerebellaris* · t. IV, s. 221 · `droga-mostowo-mozdzkowa`
- droga siatkowo-móżdżkowa – *tractus reticulocerebellaris* · t. IV, s. 221 · `droga-siatkowo-mozdzkowa`
- droga móżdżkowo-przedsionkowa – *tractus cerebellovestibularis* · t. IV, s. 222 · `droga-mozdzkowo-przedsionkowa`
- droga móżdżkowo-siatkowa dolna – *tractus cerebelloreticularis inferior* · t. IV, s. 222 · `droga-mozdzkowo-siatkowa-dolna`
- droga móżdżkowo-czerwienna – *tractus cerebellorubralis* · t. IV, s. 223 · `droga-mozdzkowo-czerwienna`
- droga móżdżkowo-siatkowa górna – *tractus cerebelloreticularis superior* · t. IV, s. 223 · `droga-mozdzkowo-siatkowa-gorna`
- droga móżdżkowo-siatkowa środkowa – *tractus cerebelloreticularis medius* · t. IV, s. 223 · `droga-mozdzkowo-siatkowa-srodkowa`
- droga móżdżkowo-wzgórzowa – *tractus cerebellothalamicus* · t. IV, s. 223 · `droga-mozdzkowo-wzgorzowa`
- komora czwarta – *ventriculus quartus* · t. IV, s. 225 · `komora-czwarta`
- zasłona rdzeniowa górna – *velum medullare superius* · t. IV, s. 227 · `zaslona-rdzeniowa-gorna`
- taśma komory czwartej – *tenia ventriculi quarti* · t. IV, s. 228 · `tasma-komory-czwartej`
- zachyłek boczny komory czwartej – *recessus lateralis ventriculi quarti* · t. IV, s. 228 · `zachylek-boczny-komory-czwartej`
