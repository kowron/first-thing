# Rejestr struktur: móżdżek i komora czwarta

141 struktur z pełnym wpisem – to samo co w `rejestr_mozdzek.json`, w postaci drzewa. Podział na okolice 3D i schematy: `sceny_mozdzek.json`. Na końcu odsyłacze (60): struktury z innych części atlasu, które pojawiają się w tych scenach. Plik tworzy `narzedzia/kontrola_rejestrow.py --popraw` – nie poprawiać ręcznie.

Jak czytać wiersz: nazwa polska – *łacińska* · strona (tom IV Bochenka, jeśli nie podano innego) · p1–p4: poziom · gdzie (3D, S – schemat) · numer warstwy, włókna, segmenty rdzenia, liczba członów – jeśli są · stan bryły 3D („miejsce” – do zaznaczenia na istniejącej bryle; „nazwa zbiorcza” – podświetla swoje części, spis w polu `czesci`) · `identyfikator`. Kolejność jak w opisie.

Poziom: 1 – na całej postaci, 2 – po wejściu w okolicę, 3 – przy zbliżeniu, 4 – w największym zbliżeniu albo tylko na schemacie.

| Część | struktur |
|---|---|
| móżdżek | 122 |
| – robak móżdżku | 12 |
| – półkule móżdżku | 13 |
| – szczeliny móżdżku | 12 |
| – trzon móżdżku | 5 |
| – kora móżdżku | 20 |
| – ciało rdzenne | 12 |
| – jądra móżdżku | 8 |
| – drogi doprowadzające móżdżku | 12 |
| – drogi odprowadzające móżdżku | 10 |
| komora czwarta | 19 |

## móżdżek

- móżdżek – *cerebellum* · s. 195 · p1 · 3D+S · nazwa zbiorcza · `mozdzek`
  - powierzchnia górna móżdżku – *facies superior cerebelli* · s. 195 · p4 · 3D+S · miejsce · `powierzchnia-gorna-mozdzku`
  - powierzchnia dolna móżdżku – *facies inferior cerebelli* · s. 196 · p4 · 3D+S · miejsce · `powierzchnia-dolna-mozdzku`
  - brzeg przedni móżdżku – *margo anterior cerebelli* · s. 195 · p4 · 3D+S · miejsce · `brzeg-przedni-mozdzku`
  - brzeg tylny móżdżku – *margo posterior cerebelli* · s. 195 · p4 · 3D+S · miejsce · `brzeg-tylny-mozdzku`
  - kąty boczne móżdżku – *anguli laterales cerebelli* · s. 195 · p4 · 3D+S · miejsce · `katy-boczne-mozdzku`
  - wcięcie przednie móżdżku – *incisura cerebelli anterior* · s. 195 · p3 · 3D+S · miejsce · `wciecie-przednie-mozdzku`
  - wcięcie tylne móżdżku – *incisura cerebelli posterior* · s. 195 · p3 · 3D+S · miejsce · `wciecie-tylne-mozdzku`
  - dolinka móżdżku – *vallecula cerebelli* · s. 196 · p3 · 3D+S · miejsce · `dolinka-mozdzku`
  - bruzda przypośrodkowa – *sulcus paramedianus* · s. 196 · p4 · 3D+S · miejsce · `bruzda-przyposrodkowa`
  - zakręty móżdżku – *folia cerebelli* · s. 196 · p4 · 3D+S · miejsce · `zakrety-mozdzku`
  - płaciki móżdżku – *lobuli cerebelli* · s. 197 · p4 · S · nazwa zbiorcza · `placiki-mozdzku`
  - płat grudkowo-kłaczkowy – *lobus nodulofloccularis* · s. 202 · p3 · 3D+S · nazwa zbiorcza · `plat-grudkowo-klaczkowy`
  - móżdżek dawny – *archicerebellum* · s. 204 · p4 · S · nazwa zbiorcza · `mozdzek-dawny`
  - móżdżek stary – *paleocerebellum* · s. 204 · p4 · S · nazwa zbiorcza · `mozdzek-stary`
  - móżdżek nowy – *neocerebellum* · s. 204 · p4 · S · nazwa zbiorcza · `mozdzek-nowy`
  - konary móżdżku · s. 197 · p2 · 3D+S · nazwa zbiorcza · `konary-mozdzku`
    - ciało przypowrózkowe – *corpus juxtarestiforme* · s. 197 · p4 · S · `cialo-przypowrozkowe`

### robak móżdżku

- robak móżdżku – *vermis cerebelli* · s. 194 · p2 · 3D+S · nazwa zbiorcza · `robak-mozdzku`
  - robak górny – *vermis superior* · s. 196 · p3 · 3D+S · nazwa zbiorcza · `robak-gorny`
    - języczek móżdżku – *lingula cerebelli* · s. 198 · p3 · 3D+S · bryła częściowa · `jezyczek-mozdzku`
    - płacik środkowy – *lobulus centralis* · s. 198 · p3 · 3D+S · bryła częściowa · `placik-srodkowy`
    - czub – *culmen* · s. 198 · p3 · 3D+S · bryła częściowa · `czub`
    - spadzistość – *declive* · s. 198 · p3 · 3D+S · bryła częściowa · `spadzistosc`
    - liść robaka – *folium vermis* · s. 198 · p3 · 3D+S · bryła częściowa · `lisc-robaka`
  - robak dolny – *vermis inferior* · s. 196 · p3 · 3D+S · nazwa zbiorcza · `robak-dolny`
    - guz robaka – *tuber vermis* · s. 199 · p3 · 3D+S · bryła częściowa · `guz-robaka`
    - piramida robaka – *pyramis vermis* · s. 199 · p3 · 3D+S · bryła częściowa · `piramida-robaka`
    - czopek – *uvula* · s. 199 · p3 · 3D+S · bryła częściowa · `czopek`
    - grudka – *nodulus* · s. 199 · p3 · 3D+S · bryła częściowa · `grudka`

### półkule móżdżku

- półkule móżdżku – *hemispheria cerebelli* · s. 196 · p2 · 3D+S · nazwa zbiorcza · `polkule-mozdzku`
  - przewiązka języczka – *vinculum lingulae* · s. 200 · p3 · 3D+S · bryły brak · `przewiazka-jezyczka`
  - skrzydło płacika środkowego – *ala lobuli centralis* · s. 200 · p3 · 3D+S · bryła częściowa · `skrzydlo-placika-srodkowego`
  - płacik czworoboczny – *lobulus quadrangularis* · s. 200 · p3 · 3D+S · bryła częściowa · `placik-czworoboczny`
  - płacik prosty – *lobulus simplex* · s. 200 · p3 · 3D+S · bryła częściowa · `placik-prosty`
  - płacik półksiężycowaty górny – *lobulus semilunaris superior* · s. 200 · p3 · 3D+S · bryła częściowa · `placik-polksiezycowaty-gorny`
  - płacik półksiężycowaty dolny – *lobulus semilunaris inferior* · s. 200 · p3 · 3D+S · bryła częściowa · `placik-polksiezycowaty-dolny`
  - płacik smukły – *lobulus gracilis* · s. 202 · p3 · 3D+S · bryła częściowa · `placik-smukly`
  - płacik dwubrzuścowy – *lobulus biventer* · s. 200 · p3 · 3D+S · bryła częściowa · `placik-dwubrzuscowy`
  - migdałek móżdżku – *tonsilla cerebelli* · s. 200 · p3 · 3D+S · bryła częściowa · `migdalek-mozdzku`
  - kłaczek – *flocculus* · s. 200 · p3 · 3D+S · bryła częściowa · `klaczek`
    - konar kłaczka – *pedunculus flocculi* · s. 202 · p4 · 3D+S · bryła częściowa · `konar-klaczka`
    - kłaczek dodatkowy – *flocculus accessorius* · s. 202 · p4 · S · `klaczek-dodatkowy`

### szczeliny móżdżku

- szczeliny móżdżku – *fissurae cerebelli* · s. 196 · p3 · 3D+S · nazwa zbiorcza · `szczeliny-mozdzku`
  - szczelina przedśrodkowa – *fissura precentralis* · s. 198 · p4 · 3D+S · miejsce · `szczelina-przedsrodkowa`
  - szczelina zaśrodkowa – *fissura postcentralis* · s. 198 · p4 · 3D+S · miejsce · `szczelina-zasrodkowa`
  - szczelina pierwsza – *fissura prima* · s. 198 · p3 · 3D+S · miejsce · `szczelina-pierwsza`
  - szczelina górna tylna – *fissura superior posterior* · s. 201 · p4 · 3D+S · miejsce · `szczelina-gorna-tylna`
  - szczelina pozioma móżdżku – *fissura horizontalis cerebelli* · s. 200 · p3 · 3D+S · miejsce · `szczelina-pozioma-mozdzku`
  - szczelina dolna tylna – *fissura inferior posterior* · s. 202 · p4 · 3D+S · miejsce · `szczelina-dolna-tylna`
  - szczelina dolna przednia – *fissura inferior anterior* · s. 202 · p4 · 3D+S · miejsce · `szczelina-dolna-przednia`
  - szczelina zamigdałkowa – *fissura retrotonsillaris* · s. 202 · p4 · 3D+S · miejsce · `szczelina-zamigdalkowa`
  - szczelina zapiramidowa – *fissura postpyramidalis* · s. 199 · p4 · 3D+S · miejsce · `szczelina-zapiramidowa`
  - szczelina druga – *fissura secunda* · s. 199 · p4 · 3D+S · miejsce · `szczelina-druga`
  - szczelina tylno-boczna – *fissura posterolateralis* · s. 199 · p3 · 3D+S · miejsce · `szczelina-tylno-boczna`

### trzon móżdżku

- trzon móżdżku – *corpus cerebelli* · s. 202 · p3 · 3D+S · nazwa zbiorcza · `trzon-mozdzku`
  - płat przedni móżdżku – *lobus anterior cerebelli* · s. 202 · p3 · 3D+S · nazwa zbiorcza · `plat-przedni-mozdzku`
  - płat środkowy móżdżku – *lobus medius cerebelli* · s. 202 · p3 · 3D+S · nazwa zbiorcza · `plat-srodkowy-mozdzku`
    - płacik złożony – *lobulus complicatus* · s. 203 · p4 · S · nazwa zbiorcza · `placik-zlozony`
  - płat tylny móżdżku – *lobus posterior cerebelli* · s. 202 · p3 · 3D+S · nazwa zbiorcza · `plat-tylny-mozdzku`

### kora móżdżku

- kora móżdżku – *cortex cerebelli* · s. 204 · p3 · 3D+S · nazwa zbiorcza · `kora-mozdzku`
  - warstwa drobinowa kory móżdżku – *stratum moleculare* · s. 205 · p4 · S · `warstwa-drobinowa-kory-mozdzku`
    - komórki gwiaździste małe kory móżdżku – *neurocyti stellati parvi* · s. 205 · p4 · S · `komorki-gwiazdziste-male-kory-mozdzku`
    - komórki gwiaździste duże kory móżdżku – *neurocyti stellati magni* · s. 206 · p4 · S · `komorki-gwiazdziste-duze-kory-mozdzku`
    - komórki koszyczkowe – *neurocyti corbiferi* · s. 208 · p4 · S · `komorki-koszyczkowe`
    - włókna poziome komórek ziarnistych · s. 210 · p4 · S · `wlokna-poziome-komorek-ziarnistych`
  - warstwa zwojowa kory móżdżku – *stratum ganglionare* · s. 209 · p4 · S · `warstwa-zwojowa-kory-mozdzku`
    - komórki gruszkowate · s. 209 · p4 · S · `komorki-gruszkowate`
  - warstwa ziarnista kory móżdżku – *stratum granulosum* · s. 210 · p4 · S · `warstwa-ziarnista-kory-mozdzku`
    - komórki ziarniste małe kory móżdżku – *granoneurocyti parvi* · s. 210 · p4 · S · `komorki-ziarniste-male-kory-mozdzku`
    - komórki ziarniste duże kory móżdżku – *granoneurocyti magni* · s. 210 · p4 · S · ×2 · `komorki-ziarniste-duze-kory-mozdzku`
    - komórki horyzontalne kory móżdżku · s. 211 · p4 · S · `komorki-horyzontalne-kory-mozdzku`
    - kłębuszki móżdżkowe · s. 210 · p4 · S · `klebuszki-mozdzkowe`
  - włókna kiciaste · s. 211 · p4 · S · `wlokna-kiciaste`
  - włókna pnące · s. 212 · p4 · S · `wlokna-pnace`
  - pas przyśrodkowy móżdżku · s. 223 · p4 · 3D+S · bryła częściowa · `pas-przysrodkowy-mozdzku`
  - pas pośredni móżdżku · s. 223 · p4 · 3D+S · bryła częściowa · `pas-posredni-mozdzku`
  - pas boczny móżdżku · s. 223 · p4 · 3D+S · bryła częściowa · `pas-boczny-mozdzku`
  - pole czucia somatycznego I móżdżku – *area I* · s. 223 · p4 · S · `pole-czucia-somatycznego-i-mozdzku`
  - pole czucia somatycznego II móżdżku – *area II* · s. 223 · p4 · S · `pole-czucia-somatycznego-ii-mozdzku`

### ciało rdzenne

- ciało rdzenne – *corpus medullare* · s. 204 · p3 · 3D+S · bryła częściowa · `cialo-rdzenne`
  - blaszki białe – *laminae albae* · s. 204 · p4 · S · `blaszki-biale`
  - drzewo życia – *arbor vitae* · s. 204 · p3 · 3D+S · bryły brak · `drzewo-zycia`
    - pień pionowy ciała rdzennego robaka · s. 198 · p4 · S · `pien-pionowy-ciala-rdzennego-robaka`
    - pień poziomy ciała rdzennego robaka · s. 198 · p4 · S · `pien-poziomy-ciala-rdzennego-robaka`
  - drogi własne móżdżku · s. 218 · p4 · S · nazwa zbiorcza · `drogi-wlasne-mozdzku`
    - połączenia kory móżdżku z jego jądrami · s. 218 · p4 · S · `polaczenia-kory-mozdzku-z-jego-jadrami`
    - połączenia między jądrami móżdżku · s. 218 · p4 · S · `polaczenia-miedzy-jadrami-mozdzku`
    - włókna kojarzeniowe móżdżku · s. 218 · p4 · S · ×2 · `wlokna-kojarzeniowe-mozdzku`
    - włókna spoidłowe móżdżku · s. 218 · p4 · S · nazwa zbiorcza · `wlokna-spoidlowe-mozdzku`
      - spoidło przednio-górne móżdżku · s. 218 · p4 · S · `spoidlo-przednio-gorne-mozdzku`
      - spoidło tylno-dolne móżdżku · s. 218 · p4 · S · `spoidlo-tylno-dolne-mozdzku`

### jądra móżdżku

- jądra móżdżku – *nuclei cerebelli* · s. 204 · p2 · 3D+S · nazwa zbiorcza · `jadra-mozdzku`
  - jądro zębate – *nucleus dentatus* · s. 215 · p3 · 3D+S · bryła częściowa · `jadro-zebate`
    - wnęka jądra zębatego – *hilus nuclei dentati* · s. 215 · p4 · 3D+S · miejsce · `wneka-jadra-zebatego`
    - blaszka górno-boczna jądra zębatego · s. 216 · p4 · S · `blaszka-gorno-boczna-jadra-zebatego`
    - blaszka dolno-przyśrodkowa jądra zębatego · s. 216 · p4 · S · `blaszka-dolno-przysrodkowa-jadra-zebatego`
  - jądro czopowate – *nucleus emboliformis* · s. 217 · p3 · 3D+S · bryły brak · `jadro-czopowate`
  - jądro kulkowate – *nucleus globosus* · s. 217 · p3 · 3D+S · bryły brak · `jadro-kulkowate`
  - jądro wierzchu – *nucleus fastigii* · s. 217 · p3 · 3D+S · bryły brak · `jadro-wierzchu`

### drogi doprowadzające móżdżku

- drogi doprowadzające móżdżku · s. 220 · p4 · S · nazwa zbiorcza · `drogi-doprowadzajace-mozdzku`
  - drogi doprowadzające móżdżku filogenetycznie stare · s. 220 · p4 · S · nazwa zbiorcza · `drogi-doprowadzajace-mozdzku-filogenetycznie-stare`
    - droga przedsionkowo-móżdżkowa – *tractus vestibulocerebellaris* · s. 220 · p4 · S · `droga-przedsionkowo-mozdzkowa`
    - droga klinowo-móżdżkowa – *tractus cuneocerebellaris* · s. 220 · p4 · S · `droga-klinowo-mozdzkowa`
    - droga jądrowo-móżdżkowa – *tractus nucleocerebellaris* · s. 221 · p4 · S · `droga-jadrowo-mozdzkowa`
    - droga siatkowo-móżdżkowa – *tractus reticulocerebellaris* · s. 221 · p4 · S · `droga-siatkowo-mozdzkowa`
    - droga pokrywowo-móżdżkowa – *tractus tectocerebellaris* · s. 221 · p4 · S · `droga-pokrywowo-mozdzkowa`
  - drogi doprowadzające móżdżku filogenetycznie nowe · s. 221 · p4 · S · nazwa zbiorcza · `drogi-doprowadzajace-mozdzku-filogenetycznie-nowe`
    - droga mostowo-móżdżkowa – *tractus pontocerebellaris* · s. 221 · p4 · 3D+S · bryły brak · `droga-mostowo-mozdzkowa`
      - pęczek górny konaru środkowego móżdżku · s. 221 · p4 · S · `peczek-gorny-konaru-srodkowego-mozdzku`
      - pęczek dolny konaru środkowego móżdżku · s. 221 · p4 · S · `peczek-dolny-konaru-srodkowego-mozdzku`
      - pęczek głęboki konaru środkowego móżdżku · s. 221 · p4 · S · `peczek-gleboki-konaru-srodkowego-mozdzku`

### drogi odprowadzające móżdżku

- drogi odprowadzające móżdżku · s. 222 · p4 · S · nazwa zbiorcza · `drogi-odprowadzajace-mozdzku`
  - pęczki móżdżkowo-opuszkowe – *fasciculi cerebellobulbares* · s. 222 · p4 · S · nazwa zbiorcza · `peczki-mozdzkowo-opuszkowe`
    - pęczek haczykowaty móżdżku – *fasciculus uncinatus cerebelli* · s. 222 · p4 · S · `peczek-haczykowaty-mozdzku`
    - droga móżdżkowo-przedsionkowa – *tractus cerebellovestibularis* · s. 222 · p4 · S · `droga-mozdzkowo-przedsionkowa`
    - droga móżdżkowo-siatkowa dolna – *tractus cerebelloreticularis inferior* · s. 222 · p4 · S · `droga-mozdzkowo-siatkowa-dolna`
  - droga móżdżkowo-siatkowa środkowa – *tractus cerebelloreticularis medius* · s. 223 · p4 · S · `droga-mozdzkowo-siatkowa-srodkowa`
  - droga móżdżkowo-siatkowa górna – *tractus cerebelloreticularis superior* · s. 223 · p4 · S · `droga-mozdzkowo-siatkowa-gorna`
  - droga móżdżkowo-czerwienna – *tractus cerebellorubralis* · s. 223 · p4 · 3D+S · bryły brak · `droga-mozdzkowo-czerwienna`
  - droga móżdżkowo-wzgórzowa – *tractus cerebellothalamicus* · s. 223 · p4 · 3D+S · bryły brak · `droga-mozdzkowo-wzgorzowa`
  - włókna móżdżkowo-oliwkowe · s. 222 · p4 · S · `wlokna-mozdzkowo-oliwkowe`

## komora czwarta

- komora czwarta – *ventriculus quartus* · s. 225 · p2 · 3D+S · bryła jest · `komora-czwarta`
  - strop komory czwartej · s. 226 · p3 · 3D+S · nazwa zbiorcza · `strop-komory-czwartej`
    - część górna stropu komory czwartej · s. 226 · p3 · 3D+S · nazwa zbiorcza · `czesc-gorna-stropu-komory-czwartej`
      - zasłona rdzeniowa górna – *velum medullare superius* · s. 227 · p3 · 3D+S · bryła częściowa · `zaslona-rdzeniowa-gorna`
        - wędzidełko zasłony rdzeniowej górnej – *frenulum veli medullaris superioris* · s. 227 · p4 · 3D+S · bryły brak · `wedzidelko-zaslony-rdzeniowej-gornej`
    - część dolna stropu komory czwartej · s. 227 · p3 · 3D+S · nazwa zbiorcza · `czesc-dolna-stropu-komory-czwartej`
      - zasłona rdzeniowa dolna – *velum medullare inferius* · s. 227 · p3 · 3D+S · bryły brak · `zaslona-rdzeniowa-dolna`
      - tkanka naczyniówkowa komory czwartej – *tela choroidea ventriculi quarti* · s. 227 · p3 · 3D+S · bryły brak · `tkanka-naczyniowkowa-komory-czwartej`
        - taśma komory czwartej – *tenia ventriculi quarti* · s. 228 · p4 · 3D+S · miejsce · `tasma-komory-czwartej`
    - wierzch – *fastigium* · s. 226 · p3 · 3D+S · miejsce · `wierzch`
  - splot naczyniówkowy komory czwartej – *plexus choroideus ventriculi quarti* · s. 228 · p3 · 3D+S · bryły brak · `splot-naczyniowkowy-komory-czwartej`
    - koszyczek Bochdaleka · s. 228 · p4 · 3D+S · bryły brak · `koszyczek-bochdaleka`
  - zachyłki komory czwartej · s. 228 · p3 · 3D+S · nazwa zbiorcza · `zachylki-komory-czwartej`
    - zachyłek boczny komory czwartej – *recessus lateralis ventriculi quarti* · s. 228 · p3 · 3D+S · bryła częściowa · `zachylek-boczny-komory-czwartej`
    - zachyłek wierzchu – *recessus fastigii* · s. 228 · p3 · 3D+S · bryła częściowa · `zachylek-wierzchu`
    - komora Arancjusza · s. 229 · p4 · S · `komora-arancjusza`
    - zachyłek pozazasuwkowy · s. 229 · p4 · S · `zachylek-pozazasuwkowy`
  - otwór pośrodkowy komory czwartej – *apertura mediana ventriculi quarti* · s. 228 · p3 · 3D+S · miejsce · `otwor-posrodkowy-komory-czwartej`
  - otwory boczne komory czwartej – *aperturae laterales ventriculi quarti* · s. 228 · p3 · 3D+S · miejsce · `otwory-boczne-komory-czwartej`

## Odsyłacze

Pełny wpis jest w rejestrze podanym w nagłówku.

### obwodowy układ nerwowy: `rejestr_obwodowy.json` (6)

- nerw błędny – *nervus vagus* · t. V, s. 161 · `nerw-bledny`
- nerw bloczkowy – *nervus trochlearis* · t. V, s. 161 · `nerw-bloczkowy`
- nerw językowo-gardłowy – *nervus glossopharyngeus* · t. V, s. 161 · `nerw-jezykowo-gardlowy`
- nerw przedsionkowo-ślimakowy – *nervus vestibulocochlearis* · t. V, s. 161 · `nerw-przedsionkowo-slimakowy`
- zwój przedsionkowy – *ganglion vestibulare* · t. V, s. 170 · `zwoj-przedsionkowy`
- otwór wielki · t. V, s. 238 · `otwor-wielki`

### pień mózgu: `rejestr_pien.json` (32)

- jądro pasma samotnego – *nucleus tractus solitarii* · t. IV, s. 177 · `jadro-pasma-samotnego`
- most – *pons* · t. IV, s. 137 · `most`
- rdzeń przedłużony – *medulla oblongata* · t. IV, s. 137 · `rdzen-przedluzony`
- konar dolny móżdżku – *pedunculus cerebellaris inferior* · t. IV, s. 141 · `konar-dolny-mozdzku`
- pęczek klinowaty – *fasciculus cuneatus* · t. IV, s. 141 · `peczek-klinowaty`
- pęczek smukły – *fasciculus gracilis* · t. IV, s. 141 · `peczek-smukly`
- konar środkowy móżdżku – *pedunculus cerebellaris medius* · t. IV, s. 142 · `konar-srodkowy-mozdzku`
- dół równoległoboczny – *fossa rhomboidea* · t. IV, s. 143 · `dol-rownolegloboczny`
- kanał środkowy rdzenia przedłużonego – *canalis centralis medullae oblongatae* · t. IV, s. 143 · `kanal-srodkowy-rdzenia-przedluzonego`
- zasuwka – *obex* · t. IV, s. 143 · `zasuwka`
- jądro oliwki – *nucleus olivaris* · t. IV, s. 154 · `jadro-oliwki`
- droga oliwkowo-móżdżkowa – *tractus olivocerebellaris* · t. IV, s. 156 · `droga-oliwkowo-mozdzkowa`
- droga oliwkowo-móżdżkowa dodatkowa – *tractus olivocerebellaris accessorius* · t. IV, s. 157 · `droga-oliwkowo-mozdzkowa-dodatkowa`
- jądro dodatkowe grzbietowe oliwki – *nucleus olivaris accessorius dorsalis* · t. IV, s. 157 · `jadro-dodatkowe-grzbietowe-oliwki`
- jądro dodatkowe przyśrodkowe oliwki – *nucleus olivaris accessorius medialis* · t. IV, s. 157 · `jadro-dodatkowe-przysrodkowe-oliwki`
- jądro klinowate dodatkowe – *nucleus cuneatus accessorius* · t. IV, s. 158 · `jadro-klinowate-dodatkowe`
- jądra mostu – *nuclei pontis* · t. IV, s. 161 · `jadra-mostu`
- włókna poprzeczne mostu – *fibrae transversae pontis* · t. IV, s. 161 · `wlokna-poprzeczne-mostu`
- drogi korowo-mostowe – *tractus corticopontini* · t. IV, s. 162 · `drogi-korowo-mostowe`
- twór siatkowaty – *formatio reticularis* · t. IV, s. 165 · `twor-siatkowaty`
- jądro boczne rdzenia przedłużonego – *nucleus lateralis medullae oblongatae* · t. IV, s. 166 · `jadro-boczne-rdzenia-przedluzonego`
- jądra przedsionkowe – *nuclei vestibulares* · t. IV, s. 181 · `jadra-przedsionkowe`
- jądro przedsionkowe górne – *nucleus vestibularis superior* · t. IV, s. 181 · `jadro-przedsionkowe-gorne`
- jądra czuciowe nerwu trójdzielnego – *nuclei sensorii nervi trigemini* · t. IV, s. 184 · `jadra-czuciowe-nerwu-trojdzielnego`
- śródmózgowie – *mesencephalon* · t. IV, s. 233 · `srodmozgowie`
- blaszka pokrywy – *lamina tecti* · t. IV, s. 235 · `blaszka-pokrywy`
- wzgórki dolne – *colliculi inferiores* · t. IV, s. 236 · `wzgorki-dolne`
- trójkąt wstęgi – *trigonum lemnisci* · t. IV, s. 237 · `trojkat-wstegi`
- wodociąg mózgu – *aqueductus cerebri* · t. IV, s. 237 · `wodociag-mozgu`
- jądro czerwienne – *nucleus ruber* · t. IV, s. 245 · `jadro-czerwienne`
- konar górny móżdżku – *pedunculus cerebellaris superior* · t. IV, s. 248 · `konar-gorny-mozdzku`
- skrzyżowanie konarów górnych móżdżku – *decussatio pedunculorum cerebellarium superiorum* · t. IV, s. 248 · `skrzyzowanie-konarow-gornych-mozdzku`

### kresomózgowie: `rejestr_kresomozgowie.json` (5)

- kresomózgowie – *telencephalon* · t. IV, s. 312 · `kresomozgowie`
- kora mózgu – *cortex cerebri* · t. IV, s. 342 · `kora-mozgu`
- kora ruchowa · t. IV, s. 355 · `kora-ruchowa`
- kora czuciowa · t. IV, s. 356 · `kora-czuciowa`
- ciało prążkowane – *corpus striatum* · t. IV, s. 379 · `cialo-prazkowane`

### międzymózgowie: `rejestr_miedzymozgowie.json` (2)

- wzgórze – *thalamus* · t. IV, s. 260 · `wzgorze`
- jądro brzuszne pośrednie – *nucleus ventralis intermedius* · t. IV, s. 277 · `jadro-brzuszne-posrednie`

### drogi nerwowe, naczynia, opony i płyn: `rejestr_drogi-opony.json` (13)

- droga rdzeniowo-móżdżkowa tylna – *tractus spinocerebellaris posterior* · t. IV, s. 101 · `droga-rdzeniowo-mozdzkowa-tylna`
- droga rdzeniowo-móżdżkowa przednia – *tractus spinocerebellaris anterior* · t. IV, s. 103 · `droga-rdzeniowo-mozdzkowa-przednia`
- drogi rdzeniowo-móżdżkowe – *tractus spinocerebellares* · t. IV, s. 220 · `drogi-rdzeniowo-mozdzkowe`
- tętnica dolna tylna móżdżku – *arteria cerebelli inferior posterior* · t. IV, s. 424 · `tetnica-dolna-tylna-mozdzku`
- tętnica dolna przednia móżdżku – *arteria cerebelli inferior anterior* · t. IV, s. 426 · `tetnica-dolna-przednia-mozdzku`
- tętnica górna móżdżku – *arteria cerebelli superior* · t. IV, s. 426 · `tetnica-gorna-mozdzku`
- płyn mózgowo-rdzeniowy – *liquor cerebrospinalis* · t. IV, s. 445 · `plyn-mozgowo-rdzeniowy`
- namiot móżdżku – *tentorium cerebelli* · t. IV, s. 455 · `namiot-mozdzku`
- sierp móżdżku – *falx cerebelli* · t. IV, s. 455 · `sierp-mozdzku`
- zbiornik móżdżkowo-rdzeniowy – *cisterna cerebellomedullaris* · t. IV, s. 463 · `zbiornik-mozdzkowo-rdzeniowy`
- zatoka prosta – *sinus rectus* · t. V (dawne wydanie), s. 469 · `zatoka-prosta`
- opona miękka mózgowia – *pia mater encephali* · t. IV, s. 470 · `opona-miekka-mozgowia`
- blaszka naczyniówkowo-nabłonkowa – *lamina choroidea epithelialis* · t. IV, s. 471 · `blaszka-naczyniowkowo-nablonkowa`

### rdzeń kręgowy i pojęcia ogólne: `rejestr_rdzen.json` (2)

- rdzeń kręgowy – *medulla spinalis* · t. IV, s. 58 · `rdzen-kregowy`
- sznur tylny – *funiculus posterior* · t. IV, s. 64 · `sznur-tylny`
