/* ---------- linie orientacyjne schematu (przerywane poziome linie z podpisem, jak w rycinach notatki) ----------
   ŹRÓDŁA WYŁĄCZNIE: data/notatka/naczynia.md (zweryfikowana notatka) i pola „i” danych (data/mapa_tetnic.json, data/mapa_zyl.json).
   Kandydaci wyciągnięci skryptem work_mapa/max/lmk/extract.py (lmk/candidates.tsv), każdy wpis przejrzany ręcznie przy źródle.
   Pola: v – id naczynia; at – 'prox' (styk z naczyniem nadrzędnym w drzewie: dla tętnic początek, dla żył ujście)
           albo 'dist' (dalej od serca w drzewie: koniec tętnicy / podział; linia nad dzieckiem `before` i wszystkimi po nim);
         cap – podpis: same słowa z q, dosłownie (z odmianą jak w źródle); src – plik:wiersz albo plik#id.i; q – dokładny wycinek zdania źródłowego
         (test sprawdza, że q jest w źródle, a słowa cap w q). Brak źródła – brak linii. */
var LMK=[
/* ===== aorta ===== */
 // naczynia.md:21  „- ! **Koniec** – przyczep osierdzia: przechodzi w łuk aorty”
 {v:'aorta-wstepujaca',at:'dist',before:'luk-aorty',cap:'przyczep osierdzia',src:'naczynia.md:21',q:'przyczep osierdzia: przechodzi w łuk aorty'},
 // naczynia.md:29  „- ! **Początek** – poziom 2. stawu mostkowo-żebrowego prawego”
 {v:'luk-aorty',at:'prox',cap:'poziom 2. stawu mostkowo-żebrowego prawego',src:'naczynia.md:29',q:'poziom 2. stawu mostkowo-żebrowego prawego'},
 // naczynia.md:30  „- ! **Koniec** – lewa strona trzonu Th3–Th4: przedłuża się w aortę zstępującą”
 {v:'luk-aorty',at:'dist',before:'aorta-piersiowa',cap:'Th3–Th4',src:'naczynia.md:30',q:'lewa strona trzonu Th3–Th4'},
 // naczynia.md:40  „- ! **Początek** – wysokość Th3–Th4 (lub Th5), przedłużenie łuku aorty”
 {v:'aorta-piersiowa',at:'prox',cap:'wysokość Th3–Th4',src:'naczynia.md:40',q:'wysokość Th3–Th4 (lub Th5)'},
 // naczynia.md:41  „- ! **Koniec** – dolna część Th12: po przejściu rozworu aortowego przepony przyjmuje nazwę aorty brzusznej”
 {v:'aorta-piersiowa',at:'dist',before:'aorta-brzuszna',cap:'po przejściu rozworu aortowego przepony',src:'naczynia.md:41',q:'po przejściu rozworu aortowego przepony'},
 // naczynia.md:47  „- ! **Początek** – rozwór aortowy przepony (wysokość Th12)”
 {v:'aorta-brzuszna',at:'prox',cap:'rozwór aortowy przepony (Th12)',src:'naczynia.md:47',q:'rozwór aortowy przepony (wysokość Th12)'},
 // naczynia.md:48  „- ! **Koniec** – dolna część L4: oddaje obie tętnice biodrowe wspólne; przedłużenie – tętnica krzyżowa pośrodkowa”
 {v:'aorta-brzuszna',at:'dist',before:'t-krzyzowa-posrodkowa',cap:'dolna część L4',src:'naczynia.md:48',q:'dolna część L4: oddaje obie tętnice biodrowe wspólne'},
/* ===== łuk aorty, szyja, głowa ===== */
 // naczynia.md:54  „  - **Początek** – początkowy odcinek łuku aorty, poziom przyczepu mostkowego 2. chrząstki żebrowej; za rękojeścią mostka”
 {v:'pien-ramienno-glowowy',at:'prox',cap:'poziom 2. chrząstki żebrowej',src:'naczynia.md:54',q:'poziom przyczepu mostkowego 2. chrząstki żebrowej'},
 // naczynia.md:55  „  - **Koniec** – górny brzeg stawu mostkowo-obojczykowego prawego: podział na tętnicę podobojczykową prawą i tętnicę szyjną wspólną prawą”
 {v:'pien-ramienno-glowowy',at:'dist',before:'t-podobojczykowa-prawa',cap:'górny brzeg stawu mostkowo-obojczykowego prawego',src:'naczynia.md:55',q:'górny brzeg stawu mostkowo-obojczykowego prawego'},
 // naczynia.md:65  „- ! **Koniec** – górny brzeg chrząstki tarczowatej: podział na tętnicę szyjną zewnętrzną i wewnętrzną”
 {v:'t-szyjna-wspolna',at:'dist',before:'t-szyjna-zewnetrzna',cap:'górny brzeg chrząstki tarczowatej',src:'naczynia.md:65',q:'górny brzeg chrząstki tarczowatej: podział na tętnicę szyjną zewnętrzną i wewnętrzną'},
 // naczynia.md:75  „- ! **Początek** – górny brzeg chrząstki tarczowatej (C3–C4)”
 {v:'t-szyjna-wewnetrzna',at:'prox',cap:'górny brzeg chrząstki tarczowatej (C3–C4)',src:'naczynia.md:75',q:'górny brzeg chrząstki tarczowatej (C3–C4)'},
 // naczynia.md:76  „- ! **Koniec** – po przebiciu opony twardej, przyśrodkowo od wyrostka pochyłego przedniego: dzieli się na gałęzie końcowe – tętnicę przednią mózgu i tętnicę środkową mózgu”
 {v:'t-szyjna-wewnetrzna',at:'dist',before:'t-przednia-mozgu',cap:'po przebiciu opony twardej',src:'naczynia.md:76',q:'po przebiciu opony twardej'},
 // naczynia.md:120 „- ! **Początek** – górny brzeg chrząstki tarczowatej”
 {v:'t-szyjna-zewnetrzna',at:'prox',cap:'górny brzeg chrząstki tarczowatej',src:'naczynia.md:120',q:'górny brzeg chrząstki tarczowatej'},
 // naczynia.md:121 „- ! **Koniec** – dół zażuchwowy, ku tyłowi od szyjki żuchwy: podział na 2 gałęzie końcowe – tętnicę skroniową powierzchowną i tętnicę szczękową”
 {v:'t-szyjna-zewnetrzna',at:'dist',before:'t-skroniowa-powierzchowna',cap:'dół zażuchwowy',src:'naczynia.md:121',q:'dół zażuchwowy, ku tyłowi od szyjki żuchwy: podział na 2 gałęzie końcowe'},
 // naczynia.md:163 „- ! **Początek** – w trójkącie tętnicy szyjnej, druga gałąź tętnicy szyjnej zewnętrznej (między tarczową górną a twarzową); na wysokości rogu większego kości gnykowej”
 {v:'t-jezykowa',at:'prox',cap:'na wysokości rogu większego kości gnykowej',src:'naczynia.md:163',q:'na wysokości rogu większego kości gnykowej'},
 // naczynia.md:180 „@fig t-twarzowa | Tętnica twarzowa (*a. facialis*): część szyjna i twarzowa (granica – dolny brzeg żuchwy), …” – granica części szyjnej
 //                  (grupa „na szyi”) i twarzowej (grupa „na twarzy”, pierwsza gałąź: t. wargowa dolna)
 {v:'t-twarzowa',at:'dist',before:'t-wargowa-dolna',cap:'dolny brzeg żuchwy',src:'naczynia.md:180',q:'(granica – dolny brzeg żuchwy)'},
 // naczynia.md:198 „- ! **Koniec** – dół skrzydłowo-podniebienny: rozpada się krzaczasto na gałęzie końcowe” (część skrzydłowo-podniebienna – ostatnia grupa)
 {v:'t-szczekowa',at:'dist',before:'t-zebodolowa-gorna-tylna',cap:'dół skrzydłowo-podniebienny',src:'naczynia.md:198',q:'dół skrzydłowo-podniebienny: rozpada się krzaczasto na gałęzie końcowe'},
 // naczynia.md:228 „  - **Koniec** – dolny brzeg mostu: łączy się z drugostronną w tętnicę podstawną (*a. basilaris*)”
 {v:'t-kregowa',at:'dist',before:'t-podstawna',cap:'dolny brzeg mostu',src:'naczynia.md:228',q:'dolny brzeg mostu: łączy się z drugostronną w tętnicę podstawną'},
 // naczynia.md:90  „  - **Początek** – dolny brzeg mostu: połączenie obu tętnic kręgowych”
 {v:'t-podstawna',at:'prox',cap:'dolny brzeg mostu',src:'naczynia.md:90',q:'dolny brzeg mostu: połączenie obu tętnic kręgowych'},
 // naczynia.md:91  „  - **Koniec** – górny brzeg mostu: podział na obie tętnice tylne mózgu”
 {v:'t-podstawna',at:'dist',before:'t-tylna-mozgu',cap:'górny brzeg mostu',src:'naczynia.md:91',q:'górny brzeg mostu: podział na obie tętnice tylne mózgu'},
/* ===== kończyna górna ===== */
 // naczynia.md:223 „- ! **Koniec** – zewnętrzny brzeg I żebra → tętnica pachowa”
 {v:'t-podobojczykowa',at:'dist',before:'t-pachowa',cap:'zewnętrzny brzeg I żebra',src:'naczynia.md:223',q:'zewnętrzny brzeg I żebra → tętnica pachowa'},
 // naczynia.md:246 „- ! **Początek** – zewnętrzny brzeg I żebra (przedłużenie tętnicy podobojczykowej)”
 {v:'t-pachowa',at:'prox',cap:'zewnętrzny brzeg I żebra',src:'naczynia.md:246',q:'zewnętrzny brzeg I żebra (przedłużenie tętnicy podobojczykowej)'},
 // naczynia.md:247 „- ! **Koniec** – dolny brzeg mięśnia piersiowego większego → tętnica ramienna”
 {v:'t-pachowa',at:'dist',before:'t-ramienna',cap:'dolny brzeg mięśnia piersiowego większego',src:'naczynia.md:247',q:'dolny brzeg mięśnia piersiowego większego → tętnica ramienna'},
 // naczynia.md:261 „- ! **Początek** – dolny brzeg mięśnia piersiowego większego”
 {v:'t-ramienna',at:'prox',cap:'dolny brzeg mięśnia piersiowego większego',src:'naczynia.md:261',q:'dolny brzeg mięśnia piersiowego większego'},
 // naczynia.md:270 „- ~ **Miejsce podziału** – 1–2 cm poniżej szczeliny stawu łokciowego, na wysokości szyjki kości promieniowej”
 {v:'t-ramienna',at:'dist',before:'t-promieniowa',cap:'na wysokości szyjki kości promieniowej',src:'naczynia.md:270',q:'na wysokości szyjki kości promieniowej'},
 // naczynia.md:277 „  - **Koniec** – na dłoni, po przejściu między podstawami I i II kości śródręcza: przechodzi w łuk dłoniowy głęboki”
 {v:'t-promieniowa',at:'dist',before:'luk-dloniowy-gleboki',cap:'między podstawami I i II kości śródręcza',src:'naczynia.md:277',q:'po przejściu między podstawami I i II kości śródręcza'},
 // naczynia.md:297 „  - **Koniec** – na dłoni, poniżej kości grochowatej (po jej stronie promieniowej): przechodzi w łuk dłoniowy powierzchowny”
 {v:'t-lokciowa',at:'dist',before:'luk-dloniowy-powierzchowny',cap:'poniżej kości grochowatej',src:'naczynia.md:297',q:'poniżej kości grochowatej (po jej stronie promieniowej)'},
 // naczynia.md:232 „  - **Koniec** – okolica 6. przestrzeni międzyżebrowej: podział na gałęzie końcowe – tętnicę mięśniowo-przeponową (…) i tętnicę nabrzuszną górną (…)”
 {v:'t-piersiowa-wewnetrzna',at:'dist',before:'t-miesniowo-przeponowa',cap:'okolica 6. przestrzeni międzyżebrowej',src:'naczynia.md:232',q:'okolica 6. przestrzeni międzyżebrowej'},
/* ===== brzuch, miednica ===== */
 // mapa_tetnic.json#t-przeponowa-dolna.i „Odchodzi na wysokości Th12.”
 {v:'t-przeponowa-dolna',at:'prox',cap:'na wysokości Th12',src:'mapa_tetnic.json#t-przeponowa-dolna.i',q:'Odchodzi na wysokości Th12.'},
 // naczynia.md:358 „- ! **Początek** – przedni obwód aorty, chrząstka Th12/L1, tuż poniżej tętnic przeponowych”
 {v:'pien-trzewny',at:'prox',cap:'chrząstka Th12/L1',src:'naczynia.md:358',q:'chrząstka Th12/L1, tuż poniżej tętnic przeponowych'},
 // naczynia.md:359 „- ! **Koniec** – nad górnym brzegiem trzustki: podział na 3 gałęzie”
 {v:'pien-trzewny',at:'dist',before:'t-zoladkowa-lewa',cap:'nad górnym brzegiem trzustki',src:'naczynia.md:359',q:'nad górnym brzegiem trzustki: podział na 3 gałęzie'},
 // naczynia.md:371 „  - **Początek** – przedni obwód aorty, wysokość L1, nieznacznie poniżej pnia trzewnego”
 {v:'t-krezkowa-gorna',at:'prox',cap:'wysokość L1',src:'naczynia.md:371',q:'wysokość L1, nieznacznie poniżej pnia trzewnego'},
 // mapa_tetnic.json#t-nerkowa.i „Z bocznego obwodu aorty, na wysokości chrząstki L1/L2; 1–2 cm poniżej t. krezkowej górnej.”
 {v:'t-nerkowa',at:'prox',cap:'na wysokości chrząstki L1/L2',src:'mapa_tetnic.json#t-nerkowa.i',q:'na wysokości chrząstki L1/L2'},
 // mapa_tetnic.json#t-jadrowa-t-jajnikowa.i „Z przedniego obwodu, poniżej tt. nerkowych (L2–L3); długa i cienka.”
 {v:'t-jadrowa-t-jajnikowa',at:'prox',cap:'L2–L3',src:'mapa_tetnic.json#t-jadrowa-t-jajnikowa.i',q:'poniżej tt. nerkowych (L2–L3)'},
 // naczynia.md:379 „  - **Początek** – przedni obwód aorty, dolna połowa L3 (ok. 4–5 cm powyżej rozdwojenia aorty)”
 {v:'t-krezkowa-dolna',at:'prox',cap:'dolna połowa L3',src:'naczynia.md:379',q:'dolna połowa L3'},
 // naczynia.md:388 „  - **Początek** – miejsce podziału aorty (dolna część L4)”
 {v:'t-biodrowa-wspolna',at:'prox',cap:'dolna część L4',src:'naczynia.md:388',q:'miejsce podziału aorty (dolna część L4)'},
 // naczynia.md:389 „  - **Koniec** – przed stawem krzyżowo-biodrowym, na wysokości dolnego brzegu L5: podział na tętnicę biodrową zewnętrzną i wewnętrzną”
 {v:'t-biodrowa-wspolna',at:'dist',before:'t-biodrowa-wewnetrzna',cap:'przed stawem krzyżowo-biodrowym',src:'naczynia.md:389',q:'przed stawem krzyżowo-biodrowym, na wysokości dolnego brzegu L5'},
 // naczynia.md:393 „  - **Początek** – rozdwojenie tętnicy biodrowej wspólnej (przed stawem krzyżowo-biodrowym, dolny brzeg L5)”
 {v:'t-biodrowa-wewnetrzna',at:'prox',cap:'dolny brzeg L5',src:'naczynia.md:393',q:'(przed stawem krzyżowo-biodrowym, dolny brzeg L5)'},
 // naczynia.md:412 „  - **Początek** – rozdwojenie tętnicy biodrowej wspólnej (dolny brzeg L5)”
 {v:'t-biodrowa-zewnetrzna',at:'prox',cap:'dolny brzeg L5',src:'naczynia.md:412',q:'rozdwojenie tętnicy biodrowej wspólnej (dolny brzeg L5)'},
/* ===== kończyna dolna ===== */
 // naczynia.md:811 „- ! **Granice pnia kończyny dolnej** – więzadło pachwinowe (biodrowa zewnętrzna → udowa), rozwór ścięgnisty przywodzicieli (udowa → podkolanowa), łuk ścięgnisty mięśnia płaszczkowatego (podział)”
 {v:'t-biodrowa-zewnetrzna',at:'dist',before:'t-udowa',cap:'więzadło pachwinowe',src:'naczynia.md:811',q:'więzadło pachwinowe (biodrowa zewnętrzna → udowa)'},
 // naczynia.md:419 „  - **Początek** – pod więzadłem pachwinowym, mniej więcej w połowie jego długości”
 {v:'t-udowa',at:'prox',cap:'pod więzadłem pachwinowym',src:'naczynia.md:419',q:'pod więzadłem pachwinowym, mniej więcej w połowie jego długości'},
 // naczynia.md:811 (jw.) „rozwór ścięgnisty przywodzicieli (udowa → podkolanowa)”
 {v:'t-udowa',at:'dist',before:'t-podkolanowa',cap:'rozwór ścięgnisty przywodzicieli',src:'naczynia.md:811',q:'rozwór ścięgnisty przywodzicieli (udowa → podkolanowa)'},
 // naczynia.md:444 „  - **Początek** – rozwór ścięgnisty przywodzicieli”
 {v:'t-podkolanowa',at:'prox',cap:'rozwór ścięgnisty przywodzicieli',src:'naczynia.md:444',q:'rozwór ścięgnisty przywodzicieli'},
 // naczynia.md:811 (jw.) „łuk ścięgnisty mięśnia płaszczkowatego (podział)”
 {v:'t-podkolanowa',at:'dist',before:'t-piszczelowa-przednia',cap:'łuk ścięgnisty mięśnia płaszczkowatego',src:'naczynia.md:811',q:'łuk ścięgnisty mięśnia płaszczkowatego (podział)'},
 // naczynia.md:456 „  - **Koniec** – wysokość troczka dolnego prostowników (szczelina stawu skokowego górnego) → tętnica grzbietowa stopy”
 {v:'t-piszczelowa-przednia',at:'dist',before:'t-grzbietowa-stopy',cap:'wysokość troczka dolnego prostowników',src:'naczynia.md:456',q:'wysokość troczka dolnego prostowników'},
 // naczynia.md:470 „  - **Początek** – poziom troczka dolnego prostowników”
 {v:'t-grzbietowa-stopy',at:'prox',cap:'poziom troczka dolnego prostowników',src:'naczynia.md:470',q:'poziom troczka dolnego prostowników'},
 // naczynia.md:460 „  - **Początek** – poziom łuku ścięgnistego mięśnia płaszczkowatego”
 {v:'t-piszczelowa-tylna',at:'prox',cap:'poziom łuku ścięgnistego mięśnia płaszczkowatego',src:'naczynia.md:460',q:'poziom łuku ścięgnistego mięśnia płaszczkowatego'},
 // naczynia.md:462 „  - **Koniec** – kanał kostki przyśrodkowej (u wejścia lub między blaszkami troczka zginaczy), …: podział na tętnicę podeszwową przyśrodkową i boczną”
 {v:'t-piszczelowa-tylna',at:'dist',before:'t-podeszwowa-przysrodkowa',cap:'kanał kostki przyśrodkowej',src:'naczynia.md:462',q:'kanał kostki przyśrodkowej (u wejścia lub między blaszkami troczka zginaczy)'},
/* ===== żyły ===== */
 // naczynia.md:559 „- **Uchodzi** – do przedsionka prawego, od góry; na poziomie górnego brzegu 3. chrząstki żebrowej”
 {v:'z-glowna-gorna',at:'prox',cap:'na poziomie górnego brzegu 3. chrząstki żebrowej',src:'naczynia.md:559',q:'na poziomie górnego brzegu 3. chrząstki żebrowej'},
 // naczynia.md:635 „- **Przebieg** – po prawej stronie aorty brzusznej → bruzda żyły głównej wątroby → otwór żyły głównej w środku ścięgnistym przepony”
 //   (+ naczynia.md:641 „żyły wątrobowe … – 2–3 pnie; tuż pod przeponą”: przepona leży między przedsionkiem a wszystkimi dopływami)
 {v:'z-glowna-dolna',at:'prox',cap:'otwór żyły głównej w środku ścięgnistym przepony',src:'naczynia.md:635',q:'otwór żyły głównej w środku ścięgnistym przepony'},
 // naczynia.md:580 „- ! **Ujście żyły nieparzystej** – na wysokości Th4–Th5 łukiem nad korzeniem płuca prawego do tylnego obwodu żyły głównej górnej”
 {v:'z-nieparzysta',at:'prox',cap:'Th4–Th5',src:'naczynia.md:580',q:'na wysokości Th4–Th5 łukiem nad korzeniem płuca prawego'},
 // naczynia.md:589 „- ! **Ujście żyły nieparzystej krótkiej** – na wysokości Th7–Th10 krzyżuje kręgosłup za aortą, …; uchodzi do żyły nieparzystej”
 {v:'z-nieparzysta-krotka',at:'prox',cap:'Th7–Th10',src:'naczynia.md:589',q:'na wysokości Th7–Th10 krzyżuje kręgosłup'},
 // naczynia.md:512 „- ! **Koniec** – za stawem mostkowo-obojczykowym łączy się z żyłą podobojczykową w żyłę ramienno-głowową”
 {v:'z-szyjna-wewnetrzna',at:'prox',cap:'za stawem mostkowo-obojczykowym',src:'naczynia.md:512',q:'za stawem mostkowo-obojczykowym łączy się z żyłą podobojczykową'},
 // naczynia.md:538 „- **Żyła podobojczykowa** (*v. subclavia*) – od zewnętrznego brzegu I żebra do kąta żylnego (za stawem mostkowo-obojczykowym)”
 {v:'z-podobojczykowa',at:'prox',cap:'do kąta żylnego',src:'naczynia.md:538',q:'do kąta żylnego (za stawem mostkowo-obojczykowym)'},
 {v:'z-podobojczykowa',at:'dist',before:'z-pachowa',cap:'od zewnętrznego brzegu I żebra',src:'naczynia.md:538',q:'od zewnętrznego brzegu I żebra'},
 // naczynia.md:537 „- **Żyła pachowa** (*v. axillaris*) – od dolnego brzegu mięśnia piersiowego większego do I żebra; …”
 {v:'z-pachowa',at:'dist',before:'z-ramienne',cap:'od dolnego brzegu mięśnia piersiowego większego',src:'naczynia.md:537',q:'od dolnego brzegu mięśnia piersiowego większego do I żebra'},
 // naczynia.md:652 „- **Żyła biodrowa zewnętrzna** (*v. iliaca externa*) – przedłużenie żyły udowej od więzadła pachwinowego; …”
 {v:'z-biodrowa-zewnetrzna',at:'dist',before:'z-udowa',cap:'od więzadła pachwinowego',src:'naczynia.md:652',q:'przedłużenie żyły udowej od więzadła pachwinowego'},
 // naczynia.md:601 „  - żyła udowa: od rozworu ścięgnistego przywodzicieli do więzadła pachwinowego”
 {v:'z-udowa',at:'dist',before:'z-podkolanowa',cap:'od rozworu ścięgnistego przywodzicieli',src:'naczynia.md:601',q:'od rozworu ścięgnistego przywodzicieli do więzadła pachwinowego'},
 // naczynia.md:607 „  - uchodzi przez rozwór odpiszczelowy (*hiatus saphenus*) do żyły udowej”
 {v:'z-odpiszczelowa',at:'prox',cap:'rozwór odpiszczelowy',src:'naczynia.md:607',q:'uchodzi przez rozwór odpiszczelowy'},
 // naczynia.md:683 „- **Koniec** – wnęka wątroby: gałąź prawa i lewa” (grupa „gałęzie końcowe” ż. wrotnej – ostatnia)
 {v:'z-wrotna',at:'dist',before:'z-wrotna--g-prawa',cap:'wnęka wątroby',src:'naczynia.md:683',q:'wnęka wątroby: gałąź prawa i lewa'}
];
