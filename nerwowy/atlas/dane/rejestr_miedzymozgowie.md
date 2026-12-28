# Rejestr struktur: międzymózgowie

178 struktur z pełnym wpisem – to samo co w `rejestr_miedzymozgowie.json`, w postaci drzewa. Podział na okolice 3D i schematy: `sceny_miedzymozgowie.json`. Na końcu odsyłacze (133): struktury z innych części atlasu, które pojawiają się w tych scenach. Plik tworzy `narzedzia/kontrola_rejestrow.py --popraw` – nie poprawiać ręcznie.

Jak czytać wiersz: nazwa polska – *łacińska* · strona (tom IV Bochenka, jeśli nie podano innego) · p1–p4: poziom · gdzie (3D, S – schemat) · numer warstwy, włókna, segmenty rdzenia, liczba członów – jeśli są · stan bryły 3D („miejsce” – do zaznaczenia na istniejącej bryle; „nazwa zbiorcza” – podświetla swoje części, spis w polu `czesci`) · `identyfikator`. Kolejność jak w opisie. „3D” obejmuje też widoki okolic.

Poziom: 1 – na całej postaci, 2 – po wejściu w okolicę, 3 – przy zbliżeniu, 4 – w największym zbliżeniu albo tylko na schemacie.

| Część | struktur |
|---|---|
| międzymózgowie | 178 |
| – wzgórze | 55 |
| – nadwzgórze | 15 |
| – zawzgórze | 11 |
| – podwzgórze | 64 |
| – niskowzgórze | 9 |
| – komora trzecia | 22 |

## międzymózgowie

- międzymózgowie – *diencephalon* · s. 263 · p2 · 3D+S · nazwa zbiorcza · `miedzymozgowie`
  - wzgórzomózgowie – *thalamencephalon* · s. 263 · p4 · S · nazwa zbiorcza · `wzgorzomozgowie`

### wzgórze

- wzgórze – *thalamus* · s. 260 · p2 · 3D+S · bryła jest · `wzgorze`
  - biegun przedni wzgórza · s. 265 · p4 · 3D · miejsce · `biegun-przedni-wzgorza`
  - biegun tylny wzgórza · s. 265 · p4 · 3D · miejsce · `biegun-tylny-wzgorza`
  - powierzchnia górna wzgórza · s. 272 · p4 · 3D · miejsce · `powierzchnia-gorna-wzgorza`
  - powierzchnia przyśrodkowa wzgórza · s. 272 · p4 · 3D · miejsce · `powierzchnia-przysrodkowa-wzgorza`
  - powierzchnia dolna wzgórza · s. 272 · p4 · 3D · miejsce · `powierzchnia-dolna-wzgorza`
  - powierzchnia boczna wzgórza · s. 272 · p4 · 3D · miejsce · `powierzchnia-boczna-wzgorza`
  - guzek przedni wzgórza – *tuberculum anterius thalami* · s. 266 · p3 · 3D · bryła częściowa · `guzek-przedni-wzgorza`
  - poduszka wzgórza – *pulvinar* · s. 266 · p3 · 3D+S · bryła częściowa · `poduszka-wzgorza`
  - prążek rdzenny wzgórza – *stria medullaris thalami* · s. 266 · p3 · 3D+S · bryła jest · `prazek-rdzenny-wzgorza`
    - taśma wzgórza – *tenia thalami* · s. 266 · p4 · 3D+S · miejsce · `tasma-wzgorza`
  - prążek krańcowy – *stria terminalis* · s. 267 · p3 · 3D+S · bryła jest · `prazek-krancowy`
  - blaszka przytwierdzona – *lamina affixa* · s. 267 · p4 · 3D+S · bryły brak · `blaszka-przytwierdzona`
    - taśma naczyniówkowa – *tenia choroidea* · s. 267 · p4 · 3D+S · miejsce · `tasma-naczyniowkowa`
  - warstwa obwodowa wzgórza – *stratum zonale thalami* · s. 272 · p4 · 3D+S · bryły brak · `warstwa-obwodowa-wzgorza`
  - blaszka rdzenna wewnętrzna wzgórza – *lamina medullaris interna thalami* · s. 274 · p3 · 3D+S · bryły brak · `blaszka-rdzenna-wewnetrzna-wzgorza`
  - blaszka rdzenna zewnętrzna wzgórza – *lamina medullaris externa thalami* · s. 272 · p3 · 3D+S · bryły brak · `blaszka-rdzenna-zewnetrzna-wzgorza`
  - jądra specyficzne wzgórza · s. 284 · p4 · S · nazwa zbiorcza · `jadra-specyficzne-wzgorza`
    - jądra przekaźnikowe wzgórza · s. 284 · p4 · S · nazwa zbiorcza · `jadra-przekaznikowe-wzgorza`
    - jądra kojarzeniowe wzgórza · s. 284 · p4 · S · nazwa zbiorcza · `jadra-kojarzeniowe-wzgorza`
  - jądra niespecyficzne wzgórza · s. 284 · p4 · S · nazwa zbiorcza · `jadra-niespecyficzne-wzgorza`
  - jądra przednie wzgórza – *nuclei anteriores thalami* · s. 274 · p3 · 3D+S · nazwa zbiorcza · `jadra-przednie-wzgorza`
    - jądro przednio-brzuszne – *nucleus anteroventralis* · s. 275 · p4 · 3D+S · bryła częściowa · `jadro-przednio-brzuszne`
    - jądro przednio-grzbietowe – *nucleus anterodorsalis* · s. 275 · p4 · 3D+S · bryła częściowa · `jadro-przednio-grzbietowe`
    - jądro przednio-przyśrodkowe wzgórza – *nucleus anteromedialis thalami* · s. 276 · p4 · 3D · bryły brak · `jadro-przednio-przysrodkowe-wzgorza`
  - jądro przyśrodkowe wzgórza – *nucleus medialis thalami* · s. 274 · p3 · 3D+S · bryła jest · `jadro-przysrodkowe-wzgorza`
  - jądra boczne wzgórza – *nuclei laterales thalami* · s. 274 · p3 · 3D+S · nazwa zbiorcza · `jadra-boczne-wzgorza`
    - jądra brzuszne wzgórza – *nuclei ventrales thalami* · s. 277 · p3 · 3D+S · nazwa zbiorcza · `jadra-brzuszne-wzgorza`
      - jądro brzuszne przednie – *nucleus ventralis anterior* · s. 277 · p3 · 3D+S · ruchowe · bryła jest · `jadro-brzuszne-przednie`
      - jądro brzuszne pośrednie – *nucleus ventralis intermedius* · s. 277 · p3 · 3D+S · ruchowe · bryła częściowa · `jadro-brzuszne-posrednie`
      - jądro brzuszne tylne – *nucleus ventralis posterior* · s. 278 · p3 · 3D+S · czuciowe · nazwa zbiorcza · `jadro-brzuszne-tylne`
        - jądro brzuszne tylno-boczne – *nucleus ventralis posterolateralis* · s. 279 · p3 · 3D+S · czuciowe · bryła jest · `jadro-brzuszne-tylno-boczne`
        - jądro brzuszne tylno-przyśrodkowe – *nucleus ventralis posteromedialis* · s. 279 · p3 · 3D+S · czuciowe · bryła jest · `jadro-brzuszne-tylno-przysrodkowe`
          - jądro łukowate dodatkowe – *nucleus arcuatus accessorius* · s. 411 · p4 · 3D+S · smakowe · bryła częściowa · `jadro-lukowate-dodatkowe`
    - jądro boczne grzbietowe – *nucleus lateralis dorsalis* · s. 279 · p3 · 3D+S · bryła jest · `jadro-boczne-grzbietowe`
    - jądro boczne tylne – *nucleus lateralis posterior* · s. 279 · p3 · 3D+S · bryła jest · `jadro-boczne-tylne`
    - jądra poduszki – *nuclei pulvinaris* · s. 280 · p3 · 3D+S · nazwa zbiorcza · `jadra-poduszki`
      - jądro poduszki dolne – *nucleus pulvinaris inferior* · s. 280 · p4 · 3D+S · bryła częściowa · `jadro-poduszki-dolne`
      - jądro poduszki przyśrodkowe – *nucleus pulvinaris medialis* · s. 280 · p4 · 3D+S · bryła częściowa · `jadro-poduszki-przysrodkowe`
      - jądro poduszki boczne – *nucleus pulvinaris lateralis* · s. 280 · p4 · 3D+S · bryła częściowa · `jadro-poduszki-boczne`
      - jądro poduszki przednie – *nucleus pulvinaris anterior* · s. 280 · p4 · 3D+S · bryła częściowa · `jadro-poduszki-przednie`
  - jądro nadkolankowe – *nucleus suprageniculatus* · s. 280 · p4 · 3D+S · bryły brak · `jadro-nadkolankowe`
  - istota szara środkowa wzgórza – *substantia grisea centralis thalami* · s. 282 · p4 · S · nazwa zbiorcza · `istota-szara-srodkowa-wzgorza`
  - jądra pośrodkowe wzgórza – *nuclei mediani thalami* · s. 282 · p4 · 3D+S · nazwa zbiorcza · `jadra-posrodkowe-wzgorza`
    - jądro przytaśmowe – *nucleus paratenialis* · s. 282 · p4 · S · `jadro-przytasmowe`
    - jądro łączące – *nucleus reuniens* · s. 282 · p4 · 3D+S · bryła jest · `jadro-laczace`
  - jądra śródblaszkowe – *nuclei intralaminares* · s. 274 · p3 · 3D+S · nazwa zbiorcza · `jadra-srodblaszkowe`
    - jądro środkowo-pośrodkowe – *nucleus centromedianus thalami* · s. 274 · p3 · 3D+S · bryła jest · `jadro-srodkowo-posrodkowe`
  - jądro siatkowate wzgórza – *nucleus reticularis thalami* · s. 272 · p3 · 3D+S · bryły brak · `jadro-siatkowate-wzgorza`
  - pęczek suteczkowo-wzgórzowy – *fasciculus mamillothalamicus* · s. 274 · p3 · 3D+S · bryła jest · `peczek-suteczkowo-wzgorzowy`
  - promienistość wzgórza – *radiatio thalami* · s. 282 · p4 · 3D+S · nazwa zbiorcza · `promienistosc-wzgorza`
    - konar wzgórza przedni – *pedunculus thalami anterior* · s. 283 · p4 · 3D+S · bryły brak · `konar-wzgorza-przedni`
    - konar wzgórza górny – *pedunculus thalami superior* · s. 283 · p4 · 3D+S · ruchowe, czuciowe · bryły brak · `konar-wzgorza-gorny`
    - konar wzgórza tylny – *pedunculus thalami posterior* · s. 283 · p4 · 3D+S · bryły brak · `konar-wzgorza-tylny`
    - konar wzgórza dolny – *pedunculus thalami inferior* · s. 283 · p4 · 3D · bryły brak · `konar-wzgorza-dolny`

### nadwzgórze

- nadwzgórze – *epithalamus* · s. 260 · p2 · 3D+S · nazwa zbiorcza · `nadwzgorze`
  - trójkąt uzdeczki – *trigonum habenulae* · s. 267 · p3 · 3D+S · miejsce · `trojkat-uzdeczki`
    - guzek uzdeczki – *tuberculum habenulae* · s. 267 · p4 · 3D · miejsce · `guzek-uzdeczki`
    - bruzda uzdeczki – *sulcus habenulae* · s. 267 · p4 · 3D · miejsce · `bruzda-uzdeczki`
    - bruzda podszyszynkowa – *sulcus subpinealis* · s. 267 · p4 · 3D · miejsce · `bruzda-podszyszynkowa`
    - jądra uzdeczki – *nuclei habenulae* · s. 285 · p3 · 3D+S · nazwa zbiorcza · `jadra-uzdeczki`
      - jądro uzdeczki przyśrodkowe – *nucleus habenulae medialis* · s. 285 · p4 · 3D+S · bryła częściowa · `jadro-uzdeczki-przysrodkowe`
      - jądro uzdeczki boczne – *nucleus habenulae lateralis* · s. 285 · p4 · 3D+S · bryła częściowa · `jadro-uzdeczki-boczne`
  - spoidło uzdeczek – *commissura habenularum* · s. 268 · p3 · 3D+S · bryła częściowa · `spoidlo-uzdeczek`
  - szyszynka – *corpus pineale* · s. 268 · p2 · 3D+S · bryła jest · `szyszynka`
    - blaszka górna szyszynki · s. 268 · p4 · 3D+S · bryły brak · `blaszka-gorna-szyszynki`
    - blaszka dolna szyszynki · s. 268 · p4 · 3D+S · bryły brak · `blaszka-dolna-szyszynki`
    - piasek mózgu – *acervulus cerebri* · s. 268 · p4 · S · `piasek-mozgu`
  - spoidło tylne – *commissura posterior* · s. 268 · p3 · 3D+S · bryła jest · `spoidlo-tylne`
    - jądro spoidła tylnego – *nucleus commissurae posterioris* · s. 286 · p4 · S · `jadro-spoidla-tylnego`

### zawzgórze

- zawzgórze – *metathalamus* · s. 263 · p4 · S · nazwa zbiorcza · `zawzgorze`
  - korzeń boczny pasma wzrokowego – *radix lateralis tractus optici* · s. 267 · p3 · 3D+S · czuciowe · bryła częściowa · `korzen-boczny-pasma-wzrokowego`
  - korzeń przyśrodkowy pasma wzrokowego – *radix medialis tractus optici* · s. 267 · p3 · 3D+S · bryła częściowa · `korzen-przysrodkowy-pasma-wzrokowego`
  - ciało kolankowate przyśrodkowe – *corpus geniculatum mediale* · s. 267 · p3 · 3D+S · czuciowe · bryła jest · `cialo-kolankowate-przysrodkowe`
    - jądro ciała kolankowatego przyśrodkowego – *nucleus corporis geniculati medialis* · s. 280 · p4 · 3D+S · czuciowe · nazwa zbiorcza · `jadro-ciala-kolankowatego-przysrodkowego`
      - część drobnokomórkowa jądra ciała kolankowatego przyśrodkowego – *pars parvocellularis* · s. 280 · p4 · S · czuciowe · `czesc-drobnokomorkowa-jadra-ciala-kolankowatego-przysrodkowego`
      - część wielkokomórkowa jądra ciała kolankowatego przyśrodkowego – *pars magnocellularis* · s. 280 · p4 · S · `czesc-wielkokomorkowa-jadra-ciala-kolankowatego-przysrodkowego`
  - ciało kolankowate boczne – *corpus geniculatum laterale* · s. 267 · p3 · 3D+S · czuciowe · bryła jest · `cialo-kolankowate-boczne`
    - jądra ciała kolankowatego bocznego – *nuclei corporis geniculati lateralis* · s. 280 · p4 · 3D+S · czuciowe · nazwa zbiorcza · `jadra-ciala-kolankowatego-bocznego`
      - jądro główne ciała kolankowatego bocznego · s. 281 · p4 · 3D+S · czuciowe · ×6 · bryła częściowa · `jadro-glowne-ciala-kolankowatego-bocznego`
      - jądro dodatkowe ciała kolankowatego bocznego – *nucleus accessorius corporis geniculati lateralis* · s. 281 · p4 · S · `jadro-dodatkowe-ciala-kolankowatego-bocznego`

### podwzgórze

- podwzgórze – *hypothalamus* · s. 260 · p2 · 3D+S · bryła jest · `podwzgorze`
  - ciała suteczkowate – *corpora mamillaria* · s. 264 · p2 · 3D+S · bryła jest · `ciala-suteczkowate`
    - pęczek suteczkowy główny – *fasciculus mamillaris princeps* · s. 290 · p4 · 3D+S · bryły brak · `peczek-suteczkowy-glowny`
    - pęczek suteczkowo-nakrywkowy – *fasciculus mamillotegmentalis* · s. 293 · p4 · 3D+S · bryły brak · `peczek-suteczkowo-nakrywkowy`
  - guz popielaty – *tuber cinereum* · s. 264 · p3 · 3D+S · bryła częściowa · `guz-popielaty`
    - lejek – *infundibulum* · s. 265 · p3 · 3D+S · bryła częściowa · `lejek`
    - bruzda guzowo-lejkowa – *sulcus tuberoinfundibularis* · s. 265 · p4 · 3D+S · miejsce · `bruzda-guzowo-lejkowa`
    - wyniosłość woreczkowa – *eminentia saccularis* · s. 265 · p4 · 3D · miejsce · `wynioslosc-woreczkowa`
  - przysadka – *hypophysis* · s. 265 · p2 · 3D+S · bryła jest · `przysadka`
    - płat przedni przysadki – *lobus anterior hypophysis* · s. 265 · p3 · 3D+S · nazwa zbiorcza · `plat-przedni-przysadki`
      - część główna płata przedniego przysadki – *pars principalis* · t. V (dawne wydanie), s. 60 · p4 · S · `czesc-glowna-plata-przedniego-przysadki`
      - część pośrednia płata przedniego przysadki – *pars intermedia* · t. V (dawne wydanie), s. 60 · p4 · S · `czesc-posrednia-plata-przedniego-przysadki`
      - część guzowa płata przedniego przysadki – *pars tuberalis* · t. V (dawne wydanie), s. 60 · p4 · S · `czesc-guzowa-plata-przedniego-przysadki`
    - płat tylny przysadki – *lobus posterior hypophysis* · s. 265 · p3 · 3D+S · bryła częściowa · `plat-tylny-przysadki`
    - szypuła przysadki · t. V (dawne wydanie), s. 59 · p4 · 3D+S · bryła częściowa · `szypula-przysadki`
    - układ wrotny przysadki · s. 294 · p4 · 3D+S · nazwa zbiorcza · `uklad-wrotny-przysadki`
      - kłębuszki naczyniowe lejka – *glomeruli* · s. 294 · p4 · S · `klebuszki-naczyniowe-lejka`
      - żyły wrotne przysadki – *venae portae hypophyseos* · t. V (dawne wydanie), s. 70 · p4 · 3D+S · bryła częściowa · `zyly-wrotne-przysadki`
    - tętnica przysadkowa górna – *arteria hypophyseos superior* · t. V (dawne wydanie), s. 70 · p4 · 3D+S · ×2 · bryła częściowa · `tetnica-przysadkowa-gorna`
    - tętnica przysadkowa dolna – *arteria hypophyseos inferior* · t. V (dawne wydanie), s. 70 · p4 · 3D+S · bryła częściowa · `tetnica-przysadkowa-dolna`
  - część przyśrodkowa podwzgórza · s. 287 · p4 · 3D+S · miejsce · `czesc-przysrodkowa-podwzgorza`
    - ośrodek nasycenia · s. 295 · p4 · 3D · miejsce · `osrodek-nasycenia`
  - część boczna podwzgórza · s. 287 · p4 · 3D+S · miejsce · `czesc-boczna-podwzgorza`
    - ośrodek głodu · s. 295 · p4 · 3D · miejsce · `osrodek-glodu`
    - ośrodek pragnienia · s. 295 · p4 · 3D · miejsce · `osrodek-pragnienia`
  - część wzrokowa podwzgórza · s. 287 · p3 · 3D+S · bryła jest · `czesc-wzrokowa-podwzgorza`
    - grupa przednia jąder podwzgórza · s. 287 · p3 · 3D+S · nazwa zbiorcza · `grupa-przednia-jader-podwzgorza`
      - jądro nadwzrokowe – *nucleus supraopticus* · s. 287 · p3 · 3D+S · bryła jest · `jadro-nadwzrokowe`
      - jądro przykomorowe – *nucleus paraventricularis* · s. 287 · p3 · 3D+S · bryła częściowa · `jadro-przykomorowe`
      - jądro skrzyżowania – *nucleus suprachiasmaticus* · s. 287 · p4 · 3D+S · bryła jest · `jadro-skrzyzowania`
      - jądro przednie podwzgórza – *nucleus anterior hypothalami* · s. 287 · p4 · 3D · bryła jest · `jadro-przednie-podwzgorza`
    - ośrodek przywspółczulny podwzgórza · s. 294 · p4 · 3D · przywspółczulne · miejsce · `osrodek-przywspolczulny-podwzgorza`
    - ośrodek chroniący przed przegrzaniem · s. 295 · p4 · 3D · miejsce · `osrodek-chroniacy-przed-przegrzaniem`
  - część guzowa podwzgórza · s. 287 · p3 · 3D+S · bryła jest · `czesc-guzowa-podwzgorza`
    - grupa środkowa jąder podwzgórza · s. 290 · p3 · 3D+S · nazwa zbiorcza · `grupa-srodkowa-jader-podwzgorza`
      - jądro lejka – *nucleus infundibuli* · s. 290 · p3 · 3D+S · bryła jest · `jadro-lejka`
      - jądro brzuszno-przyśrodkowe – *nucleus ventromedialis* · s. 290 · p4 · 3D+S · bryła jest · `jadro-brzuszno-przysrodkowe`
      - jądro grzbietowo-przyśrodkowe – *nucleus dorsomedialis* · s. 290 · p4 · 3D+S · bryła jest · `jadro-grzbietowo-przysrodkowe`
      - jądro guzowo-suteczkowe – *nucleus tuberomamillaris* · s. 290 · p4 · 3D+S · bryły brak · `jadro-guzowo-suteczkowe`
        - jądro okołosklepieniowe – *nucleus perifornicalis* · s. 290 · p4 · 3D · bryły brak · `jadro-okolosklepieniowe`
      - jądra boczne guza – *nuclei tuberales laterales* · s. 290 · p4 · 3D+S · bryły brak · `jadra-boczne-guza`
  - część suteczkowa podwzgórza · s. 287 · p3 · 3D+S · bryła jest · `czesc-suteczkowa-podwzgorza`
    - grupa tylna jąder podwzgórza · s. 290 · p3 · 3D+S · nazwa zbiorcza · `grupa-tylna-jader-podwzgorza`
      - jądra ciała suteczkowatego – *nuclei corporis mamillaris* · s. 298 · p4 · 3D+S · nazwa zbiorcza · `jadra-ciala-suteczkowatego`
        - jądro suteczkowe przyśrodkowe – *nucleus mamillaris medialis* · s. 290 · p4 · 3D+S · bryła częściowa · `jadro-suteczkowe-przysrodkowe`
        - jądro suteczkowe boczne – *nucleus mamillaris lateralis* · s. 290 · p4 · 3D+S · bryła częściowa · `jadro-suteczkowe-boczne`
      - jądra przedsuteczkowe – *nuclei premamillares* · s. 292 · p4 · 3D+S · bryły brak · `jadra-przedsuteczkowe`
      - pole tylne podwzgórza – *area posterior hypothalami* · s. 292 · p4 · 3D+S · bryła jest · `pole-tylne-podwzgorza`
    - ośrodek chroniący przed oziębieniem · s. 295 · p4 · 3D · miejsce · `osrodek-chroniacy-przed-oziebieniem`
  - istota szara środkowa podwzgórza · s. 270 · p4 · S · `istota-szara-srodkowa-podwzgorza`
  - pole boczne podwzgórza – *area lateralis hypothalami* · s. 287 · p4 · 3D+S · bryła jest · `pole-boczne-podwzgorza`
  - pole przedwzrokowe przyśrodkowe – *area preoptica medialis* · s. 287 · p4 · 3D · bryła jest · `pole-przedwzrokowe-przysrodkowe`
  - pole przedwzrokowe boczne – *area preoptica lateralis* · s. 287 · p4 · 3D · bryła jest · `pole-przedwzrokowe-boczne`
  - jądra neurosekrecyjne wielkokomórkowe · s. 293 · p4 · S · nazwa zbiorcza · `jadra-neurosekrecyjne-wielkokomorkowe`
  - jądra neurosekrecyjne drobnokomórkowe · s. 293 · p4 · S · nazwa zbiorcza · `jadra-neurosekrecyjne-drobnokomorkowe`
  - pęczek przyśrodkowy przodomózgowia – *fasciculus medialis prosencephali* · s. 292 · p4 · 3D+S · bryły brak · `peczek-przysrodkowy-przodomozgowia`
  - konar ciała suteczkowatego – *pedunculus corporis mamillaris* · s. 292 · p4 · S · `konar-ciala-suteczkowatego`
  - drogi podwzgórzowo-wzgórzowe – *tractus hypothalamothalamici* · s. 294 · p4 · S · nazwa zbiorcza · `drogi-podwzgorzowo-wzgorzowe`
  - drogi podwzgórzowo-siatkowe · s. 293 · p4 · S · `drogi-podwzgorzowo-siatkowe`
  - połączenia podwzgórzowo-rdzeniowe · s. 293 · p4 · S · `polaczenia-podwzgorzowo-rdzeniowe`
  - droga nadwzrokowo-przysadkowa – *tractus supraopticohypophysialis* · s. 293 · p4 · 3D+S · bryły brak · `droga-nadwzrokowo-przysadkowa`
  - droga przykomorowo-przysadkowa – *tractus paraventriculohypophysialis* · s. 293 · p4 · 3D+S · bryły brak · `droga-przykomorowo-przysadkowa`
  - droga guzowo-przysadkowa – *tractus tuberohypophysialis* · s. 293 · p4 · 3D+S · bryły brak · `droga-guzowo-przysadkowa`
  - ośrodek płciowy · s. 295 · p4 · 3D · miejsce · `osrodek-plciowy`

### niskowzgórze

- niskowzgórze – *subthalamus* · s. 264 · p3 · 3D+S · nazwa zbiorcza · `niskowzgorze`
  - jądro niskowzgórzowe – *nucleus subthalamicus* · s. 296 · p3 · 3D+S · bryła jest · `jadro-niskowzgorzowe`
    - droga korowo-niskowzgórzowa – *tractus corticosubthalamicus* · s. 297 · p4 · S · `droga-korowo-niskowzgorzowa`
  - warstwa niepewna – *zona incerta* · s. 296 · p4 · 3D+S · bryła jest · `warstwa-niepewna`
  - pola Forela · s. 298 · p4 · 3D+S · nazwa zbiorcza · `pola-forela`
    - pole H Forela · s. 298 · p4 · 3D+S · bryły brak · `pole-h-forela`
    - pęczek wzgórzowy – *fasciculus thalamicus* · s. 298 · p4 · 3D+S · bryły brak · `peczek-wzgorzowy`
    - pęczek soczewkowy – *fasciculus lenticularis* · s. 298 · p4 · 3D+S · bryły brak · `peczek-soczewkowy`
  - jądro pola Forela – *nucleus campi Foreli* · s. 296 · p4 · S · `jadro-pola-forela`

### komora trzecia

- komora trzecia – *ventriculus tertius* · s. 268 · p2 · 3D+S · bryła jest · `komora-trzecia`
  - otwór międzykomorowy – *foramen interventriculare* · s. 268 · p3 · 3D+S · bryła jest · `otwor-miedzykomorowy`
  - wejście do wodociągu mózgu – *aditus ad aqueductum cerebri* · s. 268 · p4 · 3D+S · miejsce · `wejscie-do-wodociagu-mozgu`
  - ściana boczna komory trzeciej · s. 270 · p3 · 3D+S · nazwa zbiorcza · `sciana-boczna-komory-trzeciej`
    - część wzgórzowa ściany bocznej komory trzeciej · s. 270 · p4 · 3D+S · miejsce · `czesc-wzgorzowa-sciany-bocznej-komory-trzeciej`
    - część podwzgórzowa ściany bocznej komory trzeciej · s. 270 · p4 · 3D+S · miejsce · `czesc-podwzgorzowa-sciany-bocznej-komory-trzeciej`
    - bruzda podwzgórzowa – *sulcus hypothalamicus* · s. 270 · p3 · 3D+S · miejsce · `bruzda-podwzgorzowa`
    - zrost międzywzgórzowy – *adhesio interthalamica* · s. 270 · p3 · 3D+S · bryła częściowa · `zrost-miedzywzgorzowy`
  - ściana przednia komory trzeciej · s. 270 · p3 · 3D+S · nazwa zbiorcza · `sciana-przednia-komory-trzeciej`
  - ściana dolna komory trzeciej · s. 270 · p3 · 3D+S · nazwa zbiorcza · `sciana-dolna-komory-trzeciej`
  - ściana górna komory trzeciej · s. 271 · p3 · 3D+S · nazwa zbiorcza · `sciana-gorna-komory-trzeciej`
    - tkanka naczyniówkowa komory trzeciej – *tela choroidea ventriculi tertii* · s. 271 · p3 · 3D+S · bryły brak · `tkanka-naczyniowkowa-komory-trzeciej`
    - splot naczyniówkowy komory trzeciej – *plexus choroideus ventriculi tertii* · s. 271 · p3 · 3D+S · bryły brak · `splot-naczyniowkowy-komory-trzeciej`
  - ściana tylna komory trzeciej · s. 271 · p3 · 3D+S · nazwa zbiorcza · `sciana-tylna-komory-trzeciej`
  - zachyłek trójkątny – *recessus triangularis* · s. 270 · p4 · 3D+S · bryła częściowa · `zachylek-trojkatny`
  - zachyłek wzrokowy – *recessus opticus* · s. 271 · p4 · 3D+S · bryła częściowa · `zachylek-wzrokowy`
  - zachyłek lejka – *recessus infundibuli* · s. 271 · p4 · 3D+S · bryła częściowa · `zachylek-lejka`
  - zachyłek woreczkowy – *recessus saccularis* · s. 271 · p4 · 3D · miejsce · `zachylek-woreczkowy`
  - zachyłek szyszynkowy – *recessus pinealis* · s. 271 · p4 · 3D+S · bryła częściowa · `zachylek-szyszynkowy`
  - zachyłek nadszyszynkowy – *recessus suprapinealis* · s. 271 · p4 · 3D+S · bryła częściowa · `zachylek-nadszyszynkowy`
  - narząd podsklepieniowy – *organon subfornicale* · s. 272 · p4 · 3D · bryły brak · `narzad-podsklepieniowy`
  - narząd przedwzrokowy – *organon preopticum* · s. 272 · p4 · 3D · bryły brak · `narzad-przedwzrokowy`

## Odsyłacze

Pełny wpis jest w rejestrze podanym w nagłówku.

### obwodowy układ nerwowy: `rejestr_obwodowy.json` (8)

- nerw bloczkowy – *nervus trochlearis* · t. V, s. 161 · `nerw-bloczkowy`
- nerw odwodzący – *nervus abducens* · t. V, s. 161 · `nerw-odwodzacy`
- nerw okoruchowy – *nervus oculomotorius* · t. V, s. 161 · `nerw-okoruchowy`
- nerw wzrokowy – *nervus opticus* · t. V, s. 161 · `nerw-wzrokowy`
- pasmo wzrokowe – *tractus opticus* · t. V, s. 169 · `pasmo-wzrokowe`
- skrzyżowanie wzrokowe – *chiasma opticum* · t. V, s. 169 · `skrzyzowanie-wzrokowe`
- nerw oczny – *nervus ophthalmicus* · t. V, s. 185 · `nerw-oczny`
- nerw szczękowy – *nervus maxillaris* · t. V, s. 190 · `nerw-szczekowy`

### pień mózgu: `rejestr_pien.json` (32)

- most – *pons* · t. IV, s. 137 · `most`
- pole najdalsze – *area postrema* · t. IV, s. 145 · `pole-najdalsze`
- wstęga rdzeniowa – *lemniscus spinalis* · t. IV, s. 158 · `wstega-rdzeniowa`
- wstęga przyśrodkowa – *lemniscus medialis* · t. IV, s. 162 · `wstega-przysrodkowa`
- wstęga boczna – *lemniscus lateralis* · t. IV, s. 163 · `wstega-boczna`
- wstęga trójdzielna – *lemniscus trigeminalis* · t. IV, s. 163 · `wstega-trojdzielna`
- twór siatkowaty – *formatio reticularis* · t. IV, s. 165 · `twor-siatkowaty`
- jądro pasma samotnego – *nucleus tractus solitarii* · t. IV, s. 177 · `jadro-pasma-samotnego`
- droga przedsionkowo-wzgórzowa – *tractus vestibulothalamicus* · t. IV, s. 182 · `droga-przedsionkowo-wzgorzowa`
- odnogi mózgu – *crura cerebri* · t. IV, s. 233 · `odnogi-mozgu`
- śródmózgowie – *mesencephalon* · t. IV, s. 233 · `srodmozgowie`
- dół międzykonarowy – *fossa interpeduncularis* · t. IV, s. 234 · `dol-miedzykonarowy`
- istota dziurkowana tylna – *substantia perforata posterior* · t. IV, s. 234 · `istota-dziurkowana-tylna`
- blaszka pokrywy – *lamina tecti* · t. IV, s. 235 · `blaszka-pokrywy`
- ramię wzgórka górnego – *brachium colliculi superioris* · t. IV, s. 236 · `ramie-wzgorka-gornego`
- trójkąt podszyszynkowy – *trigonum subpineale* · t. IV, s. 236 · `trojkat-podszyszynkowy`
- wzgórki dolne – *colliculi inferiores* · t. IV, s. 236 · `wzgorki-dolne`
- wzgórki górne – *colliculi superiores* · t. IV, s. 236 · `wzgorki-gorne`
- ramię wzgórka dolnego – *brachium colliculi inferioris* · t. IV, s. 237 · `ramie-wzgorka-dolnego`
- wodociąg mózgu – *aqueductus cerebri* · t. IV, s. 237 · `wodociag-mozgu`
- istota czarna – *substantia nigra* · t. IV, s. 240 · `istota-czarna`
- nakrywka śródmózgowia – *tegmentum mesencephali* · t. IV, s. 240 · `nakrywka-srodmozgowia`
- pęczek podłużny grzbietowy – *fasciculus longitudinalis dorsalis* · t. IV, s. 243 · `peczek-podluzny-grzbietowy`
- jądro czerwienne – *nucleus ruber* · t. IV, s. 245 · `jadro-czerwienne`
- układ siatkowaty pobudzający · t. IV, s. 245 · `uklad-siatkowaty-pobudzajacy`
- droga suteczkowo-międzykonarowa – *tractus mamillointerpeduncularis* · t. IV, s. 247 · `droga-suteczkowo-miedzykonarowa`
- jądro międzykonarowe – *nucleus interpeduncularis* · t. IV, s. 247 · `jadro-miedzykonarowe`
- pęczek tyłozgięty – *fasciculus retroflexus* · t. IV, s. 247 · `peczek-tylozgiety`
- konar górny móżdżku – *pedunculus cerebellaris superior* · t. IV, s. 248 · `konar-gorny-mozdzku`
- jądro wzgórka dolnego – *nucleus colliculi inferioris* · t. IV, s. 250 · `jadro-wzgorka-dolnego`
- istota szara wzgórka górnego – *substantia grisea colliculi superioris* · t. IV, s. 251 · `istota-szara-wzgorka-gornego`
- okolica przedpokrywowa – *regio pretectalis* · t. IV, s. 254 · `okolica-przedpokrywowa`

### kresomózgowie: `rejestr_kresomozgowie.json` (63)

- blaszka krańcowa – *lamina terminalis* · t. IV, s. 312 · `blaszka-krancowa`
- ciało modzelowate – *corpus callosum* · t. IV, s. 312 · `cialo-modzelowate`
- kresomózgowie – *telencephalon* · t. IV, s. 312 · `kresomozgowie`
- pole przedwzrokowe – *area preoptica* · t. IV, s. 312 · `pole-przedwzrokowe`
- spoidło przednie – *commissura anterior* · t. IV, s. 312 · `spoidlo-przednie`
- płat ciała modzelowatego – *splenium corporis callosi* · t. IV, s. 313 · `plat-ciala-modzelowatego`
- sklepienie – *fornix* · t. IV, s. 313 · `sklepienie`
- płat ciemieniowy – *lobus parietalis* · t. IV, s. 316 · `plat-ciemieniowy`
- płat czołowy – *lobus frontalis* · t. IV, s. 316 · `plat-czolowy`
- płat potyliczny – *lobus occipitalis* · t. IV, s. 316 · `plat-potyliczny`
- płat skroniowy – *lobus temporalis* · t. IV, s. 316 · `plat-skroniowy`
- bruzda środkowa – *sulcus centralis* · t. IV, s. 318 · `bruzda-srodkowa`
- zakręt przedśrodkowy – *gyrus precentralis* · t. IV, s. 319 · `zakret-przedsrodkowy`
- płacik ciemieniowy dolny – *lobulus parietalis inferior* · t. IV, s. 321 · `placik-ciemieniowy-dolny`
- zakręt zaśrodkowy – *gyrus postcentralis* · t. IV, s. 321 · `zakret-zasrodkowy`
- bruzda ostrogowa – *sulcus calcarinus* · t. IV, s. 325 · `bruzda-ostrogowa`
- zakręt obręczy – *gyrus cinguli* · t. IV, s. 326 · `zakret-obreczy`
- komora boczna – *ventriculus lateralis* · t. IV, s. 332 · `komora-boczna`
- część środkowa komory bocznej – *pars centralis ventriculi lateralis* · t. IV, s. 334 · `czesc-srodkowa-komory-bocznej`
- róg przedni komory bocznej – *cornu anterius ventriculi lateralis* · t. IV, s. 334 · `rog-przedni-komory-bocznej`
- splot naczyniówkowy komory bocznej – *plexus choroideus ventriculi lateralis* · t. IV, s. 335 · `splot-naczyniowkowy-komory-bocznej`
- taśma sklepienia – *tenia fornicis* · t. IV, s. 336 · `tasma-sklepienia`
- szczelina naczyniówkowa – *fissura choroidea* · t. IV, s. 338 · `szczelina-naczyniowkowa`
- część ukryta słupa sklepienia – *pars tecta columnae fornicis* · t. IV, s. 340 · `czesc-ukryta-slupa-sklepienia`
- słup sklepienia – *columna fornicis* · t. IV, s. 340 · `slup-sklepienia`
- trzon sklepienia – *corpus fornicis* · t. IV, s. 340 · `trzon-sklepienia`
- hipokamp – *hippocampus* · t. IV, s. 341 · `hipokamp`
- kora mózgu – *cortex cerebri* · t. IV, s. 342 · `kora-mozgu`
- kora przedruchowa · t. IV, s. 355 · `kora-przedruchowa`
- kora ruchowa · t. IV, s. 355 · `kora-ruchowa`
- kora czuciowa · t. IV, s. 356 · `kora-czuciowa`
- kora wzrokowa · t. IV, s. 357 · `kora-wzrokowa`
- kora słuchowa · t. IV, s. 358 · `kora-sluchowa`
- kora smakowa · t. IV, s. 358 · `kora-smakowa`
- krąg limbiczny · t. IV, s. 361 · `krag-limbiczny`
- węchomózgowie – *rhinencephalon* · t. IV, s. 361 · `wechomozgowie`
- istota dziurkowana przednia – *substantia perforata anterior* · t. IV, s. 365 · `istota-dziurkowana-przednia`
- przegroda kresomózgowia – *septum telencephali* · t. IV, s. 367 · `przegroda-kresomozgowia`
- przegroda przezroczysta – *septum pellucidum* · t. IV, s. 367 · `przegroda-przezroczysta`
- jama przegrody przezroczystej – *cavum septi pellucidi* · t. IV, s. 368 · `jama-przegrody-przezroczystej`
- zakręt przykrańcowy – *gyrus paraterminalis* · t. IV, s. 368 · `zakret-przykrancowy`
- jądro ogoniaste – *nucleus caudatus* · t. IV, s. 379 · `jadro-ogoniaste`
- trzon jądra ogoniastego – *corpus nuclei caudati* · t. IV, s. 379 · `trzon-jadra-ogoniastego`
- jądro soczewkowate – *nucleus lentiformis* · t. IV, s. 380 · `jadro-soczewkowate`
- istota bezimienna – *substantia innominata* · t. IV, s. 381 · `istota-bezimienna`
- pętla konarowa – *ansa peduncularis* · t. IV, s. 381 · `petla-konarowa`
- gałka blada – *globus pallidus* · t. IV, s. 382 · `galka-blada`
- prążkowie – *striatum* · t. IV, s. 382 · `prazkowie`
- skorupa – *putamen* · t. IV, s. 382 · `skorupa`
- włókna wzgórzowo-prążkowiowe – *tractus thalamostriatalis* · t. IV, s. 382 · `wlokna-wzgorzowo-prazkowiowe`
- pęczek niskowzgórzowy – *fasciculus subthalamicus* · t. IV, s. 383 · `peczek-niskowzgorzowy`
- pętla soczewkowa – *ansa lenticularis* · t. IV, s. 383 · `petla-soczewkowa`
- włókna z gałki bladej do jąder uzdeczki – *tractus pallidohabenularis* · t. IV, s. 384 · `wlokna-z-galki-bladej-do-jader-uzdeczki`
- ciało migdałowate – *corpus amygdaloideum* · t. IV, s. 386 · `cialo-migdalowate`
- droga migdałowata brzuszna · t. IV, s. 387 · `droga-migdalowata-brzuszna`
- część nadsoczewkowa torebki wewnętrznej – *pars supralentiformis capsulae internae* · t. IV, s. 388 · `czesc-nadsoczewkowa-torebki-wewnetrznej`
- kolano torebki wewnętrznej – *genu capsulae internae* · t. IV, s. 388 · `kolano-torebki-wewnetrznej`
- odnoga przednia torebki wewnętrznej – *crus anterius capsulae internae* · t. IV, s. 388 · `odnoga-przednia-torebki-wewnetrznej`
- odnoga tylna torebki wewnętrznej – *crus posterius capsulae internae* · t. IV, s. 388 · `odnoga-tylna-torebki-wewnetrznej`
- torebka wewnętrzna – *capsula interna* · t. IV, s. 388 · `torebka-wewnetrzna`
- wieniec promienisty – *corona radiata* · t. IV, s. 388 · `wieniec-promienisty`
- część podsoczewkowa torebki wewnętrznej – *pars sublentiformis capsulae internae* · t. IV, s. 389 · `czesc-podsoczewkowa-torebki-wewnetrznej`
- część zasoczewkowa torebki wewnętrznej – *pars retrolentiformis capsulae internae* · t. IV, s. 389 · `czesc-zasoczewkowa-torebki-wewnetrznej`

### drogi nerwowe, naczynia, opony i płyn: `rejestr_drogi-opony.json` (26)

- zatoka jamista – *sinus cavernosus* · t. V (dawne wydanie), s. 471 · `zatoka-jamista`
- drogi siatkowo-rdzeniowe – *tractus reticulospinales* · t. IV, s. 111 · `drogi-siatkowo-rdzeniowe`
- promienistość wzrokowa – *radiatio optica* · t. IV, s. 406 · `promienistosc-wzrokowa`
- spoidło nadwzrokowe brzuszne – *commissura supraoptica ventralis* · t. IV, s. 406 · `spoidlo-nadwzrokowe-brzuszne`
- spoidło nadwzrokowe grzbietowe – *commissura supraoptica dorsalis* · t. IV, s. 406 · `spoidlo-nadwzrokowe-grzbietowe`
- droga siatkówkowo-podwzgórzowa – *tractus retinohypothalamicus* · t. IV, s. 408 · `droga-siatkowkowo-podwzgorzowa`
- promienistość słuchowa – *radiatio acustica* · t. IV, s. 410 · `promienistosc-sluchowa`
- tętnica szyjna wewnętrzna – *arteria carotis interna* · t. IV, s. 423 · `tetnica-szyjna-wewnetrzna`
- tętnica tylna mózgu – *arteria cerebri posterior* · t. IV, s. 426 · `tetnica-tylna-mozgu`
- gałąź naczyniówkowa tylna boczna – *ramus choroideus posterior lateralis* · t. IV, s. 427 · `galaz-naczyniowkowa-tylna-boczna`
- gałąź naczyniówkowa tylna przyśrodkowa – *ramus choroideus posterior medialis* · t. IV, s. 427 · `galaz-naczyniowkowa-tylna-przysrodkowa`
- gałęzie naczyniówkowe tylne – *rami choroidei posteriores* · t. IV, s. 427 · `galezie-naczyniowkowe-tylne`
- tętnice kolankowo-wzgórzowe – *arteriae geniculothalamicae* · t. IV, s. 427 · `tetnice-kolankowo-wzgorzowe`
- tętnice wzgórzowo-dziurkowane – *arteriae thalamoperforatae* · t. IV, s. 427 · `tetnice-wzgorzowo-dziurkowane`
- tętnica łącząca tylna – *arteria communicans posterior* · t. IV, s. 428 · `tetnica-laczaca-tylna`
- tętnica naczyniówkowa przednia – *arteria choroidea anterior* · t. IV, s. 429 · `tetnica-naczyniowkowa-przednia`
- tętnica łącząca przednia – *arteria communicans anterior* · t. IV, s. 431 · `tetnica-laczaca-przednia`
- tętnica przednia mózgu – *arteria cerebri anterior* · t. IV, s. 431 · `tetnica-przednia-mozgu`
- koło tętnicze mózgu – *circulus arteriosus cerebri* · t. IV, s. 432 · `kolo-tetnicze-mozgu`
- tętnice guzowo-wzgórzowe – *arteriae tuberothalamicae* · t. IV, s. 435 · `tetnice-guzowo-wzgorzowe`
- żyła wewnętrzna mózgu – *vena cerebri interna* · t. IV, s. 438 · `zyla-wewnetrzna-mozgu`
- żyła wzgórzowo-prążkowiowa – *vena thalamostriata* · t. IV, s. 439 · `zyla-wzgorzowo-prazkowiowa`
- żyła wielka mózgu – *vena cerebri magna* · t. IV, s. 440 · `zyla-wielka-mozgu`
- płyn mózgowo-rdzeniowy – *liquor cerebrospinalis* · t. IV, s. 445 · `plyn-mozgowo-rdzeniowy`
- przepona siodła – *diaphragma sellae* · t. IV, s. 455 · `przepona-siodla`
- zatoki międzyjamiste – *sinus intercavernosi* · t. V (dawne wydanie), s. 472 · `zatoki-miedzyjamiste`

### rdzeń kręgowy i pojęcia ogólne: `rejestr_rdzen.json` (1)

- rdzeń kręgowy – *medulla spinalis* · t. IV, s. 58 · `rdzen-kregowy`

### móżdżek i komora czwarta: `rejestr_mozdzek.json` (3)

- jądro zębate – *nucleus dentatus* · t. IV, s. 215 · `jadro-zebate`
- droga móżdżkowo-wzgórzowa – *tractus cerebellothalamicus* · t. IV, s. 223 · `droga-mozdzkowo-wzgorzowa`
- komora czwarta – *ventriculus quartus* · t. IV, s. 225 · `komora-czwarta`
