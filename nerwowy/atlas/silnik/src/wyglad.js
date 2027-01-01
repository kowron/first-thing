// WYGLĄD ATLASU – jedyne miejsce, w którym ustawia się to, co widać na postaci. Wzór i uzasadnienie: WIZJA.md. Zmiana tutaj + „node silnik/zbuduj.mjs” wystarcza.
// Można też stroić na żywo w konsoli próbnej strony: atlas.wyglad({ szklo: { calosc: { klatka: .3 } } })
// Barwy: '#RRGGBB'. Moce i krycie: 0–1. Grubości: piksele CSS albo mm (podane przy każdej). Barwy przycisków, kart i schematów są osobno, w silnik/powloka/zmienne.css.

/** preparaty do natura.okolice: klatka piersiowa otwarta od przodu (bez mostka i chrząstek żebrowych), okolice poniżej szyi bez głowy, kończyna górna bez tułowia (pełny tułów odciągał wzrok od nerwów), a w szyi głębokiej z czaszki tylko kość potyliczna, przy której wychodzą nerwy IX–XII (z przodu i w pionie pełna czaszka zasłania je twarzą) */
const BEZ_GLOWY = { czaszka: 'brak', twarz: 'brak', mozg: 'brak' }, PODSTAWA = { ...BEZ_GLOWY, 'kosc-potyliczna': 'pelny' }, SAMA_REKA = { ...BEZ_GLOWY, klatka: 'brak', kregoslup: 'brak', kosc: 'brak', kosci_nogi: 'brak', kosci_reki: 'pelny' }, OTWARTA_KLATKA = { 'chrzastka-zebrowa-*': 'brak', '*-mostka': 'brak', 'wyrostek-mieczykowaty': 'brak' };

export const WYGLAD = {
  motyw: 'dzien',

  // światło „upieczone” w kulach materiałowych (wizja/dane/matcap): która kula dla którego materiału i czym ją zabarwić
  // materiały własnych brył okolic: jadro (emalia, barwa z pola barwa=), wlokna (złoto z prążkami), plyn (woda), opona (porcelana), biala (istota biała półkul), pasmo (włókna w odcieniu z pola barwa=), ciecie (pola na przekroju), tkanka (prawdziwy narząd: naturalna barwa, matowa z wilgotnym połyskiem – własne światło, bez kuli; silnik/src/tkanka.js)
  kule: {
    wlaczone: true, nerwAutonomiczny: '#E9C2A6',
    material: { kosc: 'porcelana', chrzastka: 'porcelana', skora: 'ametyst', oko: 'porcelana', narzad: 'miesien', naczynie: 'miesien', zyla: 'miesien', miesien: 'miesien', sciegno: 'porcelana', mozg: 'ametyst', rdzen: 'ametyst', jadro: 'porcelana', wlokna: 'zloto', plyn: 'porcelana', opona: 'porcelana', biala: 'porcelana', pasmo: 'porcelana', ciecie: 'porcelana', tkanka: 'porcelana' },
    barwy: { chrzastka: '#EEF0FA', miesien: '#EC859D', sciegno: '#F6EFEA', narzad: '#EBC2B4', naczynie: '#D8707C', zyla: '#8FA2D8', jadro: '#A78BE6', plyn: '#8FD3E6', biala: '#FBF1DF', pasmo: '#F1BE4C' },
  },

  // KOŚĆ JAK KOŚĆ: na całej postaci i w okolicach obwodowych (szyja, tułów, kończyny) kości, chrząstki, narządy i naczynia postaci mają naturalne barwy (motywy.*.natura) i matowy materiał tkanki zamiast liliowej porcelany.
  // JEDNO USTAWIENIE COFAJĄCE: wlaczona: false – wraca dawny wygląd. Nie dotyczy okolic mózgowia i zmysłów, sylwetki ciała, map skóry ani brył, którym widok nadał własną barwę (mięśnie według nerwu)
  // Kości, którym plik okolicy (tlo=) albo szklo.* daje krycie szkła, stoją wtedy pełne. okolice – wyjątki w pierwszym widoku okolicy: co zdjąć z preparatu ('brak') albo zostawić przejrzyste (liczba), żeby kość nie zasłaniała nerwów; klucz jak w tlo=, a „bryła|L” to jedna strona
  natura: {
    wlaczona: true, grupy: ['kosc', 'chrzastka', 'narzad', 'zenskie', 'naczynie', 'zyla'],                                                           // mięśnie zostają po staremu: różowe szkło warstwy „mięśnie” i barwy według nerwu są oznaczeniem, a naturalny brąz w szkle wyglądał brudno
    gdzie: ['o-cala-postac', 'o-twarz', 'o-szyja-gleboka', 'o-szyja-splot-szyjny', 'o-splot-ramienny', 'o-ramie-i-przedramie', 'o-reka', 'o-klatka-piersiowa', 'o-tulow', 'o-jama-brzuszna', 'o-uklad-autonomiczny', 'o-splot-ledzwiowo-krzyzowy', 'o-miednica-i-krocze', 'o-udo', 'o-podudzie', 'o-stopa'],      // okolice, których to dotyczy (i cała postać); nowa okolica obwodowa dopisuje się tutaj. Twarz miała już naturalną kość – dostaje tylko wspólny ton
    okolice: {
      calosc: { czaszka: .2 },
      'o-szyja-gleboka': { ...PODSTAWA, klatka: 'brak' }, 'o-szyja-splot-szyjny': { mozg: 'brak', 'chrzastki-nosa': 'brak', 'malzowina-uszna': 'brak' },
      'o-splot-ramienny': BEZ_GLOWY, 'o-tulow': BEZ_GLOWY, 'o-ramie-i-przedramie': SAMA_REKA,
      'o-klatka-piersiowa': { ...BEZ_GLOWY, ...OTWARTA_KLATKA, kosci_reki: 'brak' }, 'o-uklad-autonomiczny': { ...BEZ_GLOWY, ...OTWARTA_KLATKA },
      'o-splot-ledzwiowo-krzyzowy': { kosci_reki: 'brak' }, 'o-reka': SAMA_REKA,
      'o-miednica-i-krocze': { 'kosc-miedniczna|L': 'brak', 'kosc-udowa|L': 'brak', mozg: 'brak' },
    },
  },

  // widok wyjściowy: nigdy na wprost (mózgowie widziane dokładnie z przodu przypomina maskę)
  kamera: { az: 26, el: 4 },

  // CO WIDAĆ I JAK. 'pelny' – porcelana, liczba – szkło o takim kryciu, 'duch' – szkło o kryciu domyślnym, 'brak' – nie ma. Można podać też pojedynczą bryłę.
  // calosc – cała postać; okolica – po wejściu w okolicę (na to nakłada się pole tlo= z pliku okolicy). Warstwy kosci_reki i kosci_nogi, gdy ich nie podano, idą za warstwą kosc
  szklo: {
    calosc: { kosc: 'pelny', czaszka: .13, twarz: .34, klatka: .24, kregoslup: .42, lopatka: .30, obojczyk: .55, miesien: 'brak', narzad: 'brak', naczynie: 'brak', mozg: 'pelny', 'namiot-mozdzku': 'brak', oko: 'brak', skora: 1 },
    okolica: { czaszka: .13, twarz: .20, klatka: 'pelny', kregoslup: 'pelny', lopatka: 'pelny', obojczyk: .42, skora: .5 },
    domyslne: { czaszka: .16, twarz: .34, klatka: .22, kregoslup: .45, lopatka: .3, obojczyk: .45, kosc: .3, kosci_reki: .3, kosci_nogi: .3, miesien: .5, narzad: .4, naczynie: .5, mozg: .22, oko: .4, skora: 1 },     // ile znaczy samo 'duch'
  },
  // NIĆ GŁĘBOKOŚCI: węzły od góry; każdy mówi, co zmienia względem zwykłego widoku. Okolica może mieć własne (pole glebokosc= w pliku okolicy)
  glebokosc: [
    { id: 'skora', n: 'skóra', tlo: { skora: 1.6 }, pola: true },
    { id: 'miesnie', n: 'mięśnie', tlo: { miesien: .66 } },
    { id: 'kosci', n: 'kości', tlo: {} },
    { id: 'nerwy', n: 'nerwy', tlo: { kosc: 'brak', czaszka: 'brak', twarz: 'brak', klatka: 'brak', kregoslup: 'brak', lopatka: 'brak', obojczyk: 'brak', kosci_reki: 'brak', kosci_nogi: 'brak', skora: .7 } },
  ],
  glebokoscStart: 'kosci',
  // to, co zasłania, tylko po lewej stronie ciała – prawa zostaje odsłonięta (nie dotyczy mięśni unerwianych przez wybrany nerw)
  jednaStrona: ['miesien'],

  motywy: {
    dzien: {
      tlo: { srodek: '#F4EFFA', pol: '#E8E0F4', brzeg: '#D2C5E8', szer: .62, wys: .58, gora: .40, cien: '#4A2E88', cienMoc: .30 },     // poświata od środka ku brzegom (trzy barwy) i cień pod stopami
      swiatlo: { kier: [-.42, .62, .66], kier2: [.85, .1, .25], niebo: '#FFFFFF', ziemia: '#CDBFE0', jasnosc: .62 },                     // tylko na czas, zanim wczytają się kule
      nerwy: {
        barwa: '#E6A122', cien: '#C9661A', wedlug: 'jednolita',                                                                          // 'jednolita' | 'wlokna' (barwy rodzajów włókien) – jednolita: złoto jest barwą nerwu, czynność pokazują schematy i karta
        wlokna: { ruchowe: '#D9486F', czuciowe: '#4384DC', mieszane: '#E6A122', wspolczulne: '#2FAA85', przywspolczulne: '#F08C2E', smakowe: '#C77DB0' },
        autonomiczne: '#C98B5E', zwoje: '#A183DC',                                                                                      // zwoje = komórki, więc ametyst
        polysk: .42, chropowatosc: .35, brzeg: .16, wlokienka: .22, wlokienkaGestosc: 9,
        duch: '#B79BE0', duchMoc: .42,                                                                                                   // nerwy niezwiązane z tematem: porcelanowe nici zabarwione na fiolet
      },
      przezKosc: { krycie: .20, wybrany: .46 },                                                                                          // blada nić tam, gdzie nerw schował się za kością
      impuls: { barwa: '#FFFAE0', moc: .85, dlugosc: 26 },                                                                               // fala biegnąca raz po wybranym nerwie (długość w mm)
      najazd: '#FFD98A',
      bryly: {
        kosc: { barwa: '#F3EDE6', cien: '#8D74BE' }, chrzastka: { barwa: '#E3E6F2', cien: '#9A8FCB' }, miesien: { barwa: '#D79A94', cien: '#8E5672', sciegno: '#EFE6DC' }, sciegno: { barwa: '#EFE6DC', cien: '#B3A2C0', sciegno: '#F2EAE0' },
        narzad: { barwa: '#E2B7A9', cien: '#9C6C84' }, naczynie: { barwa: '#C9596A', cien: '#7C2F52' }, zyla: { barwa: '#7F93CC', cien: '#48508F' }, mozg: { barwa: '#C9B6EE', cien: '#7E5CC6', jasnosc: 1.1 }, rdzen: { barwa: '#C9B6EE', cien: '#7E5CC6', jasnosc: 1.1 },
        oko: { barwa: '#F5F2F6', cien: '#A79CC4' }, skora: { barwa: '#EBD3C6', cien: '#B08AA0' }, jadro: { barwa: '#A78BE6', cien: '#8F78C8', jasnosc: 1.1 }, wlokna: { barwa: '#F1BE4C', cien: '#C98A3A' }, plyn: { barwa: '#7CC7DC', cien: '#6FA9C8', jasnosc: 1.05 }, opona: { barwa: '#EFE8F6', cien: '#A08CC8' }, pasmo: { barwa: '#F1BE4C', cien: '#B9691F', jasnosc: 1.04 }, biala: { barwa: '#FBF1DF', cien: '#B79A86', jasnosc: 1.06 }, tkanka: { barwa: '#C3A18F', cien: '#A07F7C', szara: '#C29D8F', biala: '#F0E1D0', jama: '#4A3532' }, ciecie: { barwa: '#FBF5EA', cien: '#8F78C8' },
      },
      tkanka: { otoczenie: .56, swiatlo: .62, wilgoc: 1, zdjecie: '#FFFFFF' },                                                          // materiał „tkanka” i zdjęcia przekrojów: światło rozproszone, światło główne, wilgotny połysk, jasność zdjęcia
      skora: { barwa: '#7E5FBF', moc: .62, blysk: .85, blyskMoc: .22 }, szkloMozgu: { blysk: .7, blyskMoc: .3 },                                                               // cienka błona szkła: brzeg i odbicia, środek prawie pusty
      cienNerwu: { barwa: '#7A5A86', moc: .62 },                                                                                         // miękki cień, dzięki któremu nerw leży na kości, a nie jest na niej namalowany
      // naturalne barwy brył postaci (natura.wlaczona); kość trochę chłodniejsza i ciemniejsza od bieli, żeby złoty nerw był na niej najjaśniejszy i najbardziej nasycony. cien – barwa zagłębień, wilgoc – połysk kości (1 – mokra tkanka, .01 – całkiem matowa), plamki – siła plamek na kości, brzegNerwu – jasność brzegu nerwu (mniej = ciemniejszy obrys), przezKosc – blada nić nerwu schowanego za kością
      natura: { barwy: { kosc: '#DCCFBA', zab: '#ECE6D9', chrzastka: '#CFD8DC', narzad: '#BE8577', zenskie: '#BE8577', naczynie: '#B23A40', zyla: '#5D6EA6' }, cien: '#7E5E4C', wilgoc: .25, plamki: .45, brzegNerwu: .44, przezKosc: .15 },
      wyroznionaBryla: { barwa: '#EE7F9B', moc: .35 }, przygaszonaBryla: { barwa: '#E4DDED', moc: .3, tlo: '#CFC2E4', jasnosc: .9, odbarwienie: .62 },
      pole: { barwa: '#2C6BC9', wypelnienie: .22, obrysPx: 2.6 },                                                                        // skóra, którą czuje wybrany nerw
      mapa: { fuga: '#FFFFFF', fugaPx: 3.4, barwy: ['#2F6FCB', '#7FB2EE', '#4C8ADD', '#A9CCF5', '#2459AE', '#6AA3E8'] },                 // głębokość „skóra”: pola wszystkich nerwów w odcieniach fajansu z białą fugą
      napisy: { barwa: '#2A1A47', podpis: '#57467A', linia: '#7C69A6', liniaW: '#9A640F', tasma: '#F6F2FB', tasmaMoc: .72, kropka: '#B07A18', okolica: '#6A4BA3', pole: '#2459AE', srodek: '#FFFFFF', wybranaSrodek: '#F1BE4C', wybrana: '#7A4E0C', poswiata: '#F4EFFA' },
    },
    noc: {
      tlo: { srodek: '#3A2470', pol: '#21133F', brzeg: '#110926', szer: .62, wys: .60, gora: .40, cien: '#05020F', cienMoc: .55 },
      swiatlo: { kier: [-.42, .62, .66], kier2: [.85, .1, .25], niebo: '#D9CFF2', ziemia: '#4A3C6E', jasnosc: .66 },
      nerwy: { barwa: '#F4B63C', cien: '#C85E1E', wedlug: 'jednolita', wlokna: { ruchowe: '#F07B92', czuciowe: '#6CA2EA', mieszane: '#F4B63C', wspolczulne: '#4CC4A0', przywspolczulne: '#F5A555', smakowe: '#E29BC8' }, autonomiczne: '#D9A06E', zwoje: '#B79CF2', polysk: .55, chropowatosc: .3, brzeg: .3, wlokienka: .22, wlokienkaGestosc: 9, duch: '#6E57A8', duchMoc: .55 },
      przezKosc: { krycie: .24, wybrany: .5 }, impuls: { barwa: '#FFFFFF', moc: .9, dlugosc: 26 }, najazd: '#FFF0C8',
      bryly: {
        kosc: { barwa: '#D9D0D6', cien: '#140A2C' }, chrzastka: { barwa: '#B9BCD8', cien: '#241A4C' }, miesien: { barwa: '#A8635F', cien: '#4A2440', sciegno: '#CFC3BC' }, sciegno: { barwa: '#CFC3BC', cien: '#3B2A4E', sciegno: '#D6CBC4' },
        narzad: { barwa: '#B98577', cien: '#4F2E4C' }, naczynie: { barwa: '#C9485A', cien: '#4F1636' }, zyla: { barwa: '#6A80C8', cien: '#272C66' }, mozg: { barwa: '#B69BEC', cien: '#4A2A9A', jasnosc: 1.3 }, rdzen: { barwa: '#B69BEC', cien: '#4A2A9A', jasnosc: 1.3 },
        oko: { barwa: '#E6E3EE', cien: '#544A7A' }, skora: { barwa: '#C9A898', cien: '#5E3F5E' }, jadro: { barwa: '#B79CF2', cien: '#6A55A8', jasnosc: 1.75 }, wlokna: { barwa: '#E9A233', cien: '#6A3A10', jasnosc: .78 }, plyn: { barwa: '#7CC7DC', cien: '#2E5E86', jasnosc: 1.5 }, opona: { barwa: '#C8BCE0', cien: '#3A2A66', jasnosc: 1.2 }, pasmo: { barwa: '#E9B04A', cien: '#5A2C10', jasnosc: 2.1 }, biala: { barwa: '#EFE2CC', cien: '#4A3560', jasnosc: 2 }, tkanka: { barwa: '#C3A18F', cien: '#84646A', szara: '#A98679', biala: '#D8CABB', jama: '#33211F' }, ciecie: { barwa: '#EFE6D8', cien: '#3A2A66', jasnosc: .88 },
      },
      tkanka: { otoczenie: .34, swiatlo: .60, wilgoc: .9, zdjecie: '#E2D8DC' },
      skora: { barwa: '#9C7BFF', moc: .55, blysk: .5, blyskMoc: .12 }, szkloMozgu: { blysk: .12, blyskMoc: .1 },
      cienNerwu: { barwa: '#0A0418', moc: .75 },
      natura: { barwy: { kosc: '#B4A797', zab: '#C6BEB2', chrzastka: '#A2A8AC', narzad: '#A06F65', zenskie: '#A06F65', naczynie: '#A8363E', zyla: '#566AA8' }, cien: '#5A443E', wilgoc: .2, plamki: .45, brzegNerwu: .6, przezKosc: .16 },
      wyroznionaBryla: { barwa: '#E8607F', moc: .45 }, przygaszonaBryla: { barwa: '#4A3D6C', moc: .35, tlo: '#3A2A62', jasnosc: .42, odbarwienie: .55 },
      pole: { barwa: '#5FA0F5', wypelnienie: .26, obrysPx: 2.6 },
      mapa: { fuga: '#1A0F36', fugaPx: 3.4, barwy: ['#3D7BD8', '#8CBBF2', '#5B97E6', '#B4D3F8', '#3064BE', '#78ADEE'] },
      napisy: { barwa: '#F1EAFF', podpis: '#C6B6EC', linia: '#B9A6E6', liniaW: '#FFC861', tasma: '#150B2E', tasmaMoc: .72, kropka: '#FFC24A', okolica: '#C3ABFF', pole: '#7FB2F5', srodek: '#20123F', wybranaSrodek: '#FFC861', wybrana: '#FFE7B0', poswiata: '#150B2E' },
    },
  },

  // grubość nerwów na ekranie: z daleka co najmniej minPx (promień; ×2 = szerokość nici), z bliska prawdziwa
  grubosc: { mnoznik: 1, minPx: { telefon: 1.8, tablet: 1, komputer: .95 }, poziomy: { 1: 1, 2: .8, 3: .62, 4: .55 }, wybrany: 1.16, przygaszony: .72 },

  // kiedy pojawia się struktura o danym poziomie (poziomy pochodzą z rejestru struktur): krotność przybliżenia (1 = cała postać), od której zaczyna wyrastać, i ile razy dalej jest w pełni
  // wOkolicy – to samo po wejściu w okolicę, licząc od jej kadru: 0 = od razu
  odkrywanie: { progi: { 1: 0, 2: 1.5, 3: 2.5, 4: 4.2 }, wOkolicy: { 1: 0, 2: 0, 3: 1.28, 4: 2.1 }, dorasta: 1.38, odSrodka: .9, samaOkolica: false /* true: przybliżanie palcami samo wchodzi w najbliższą okolicę (tak było; zabierało z oczu resztę nerwów). false: całą postać ogląda się przy każdym zbliżeniu, a do okolicy prowadzi nazwa albo przycisk „Otwórz: …” */, telefon: 1.12, tablet: 1.08 },

  // NAPISY (WIZJA, p. 6): ile naraz i jak
  napisy: {
    ile: { telefon: [7, 8, 8, 6], tablet: [9, 7, 8], komputer: [9, 10, 14] },                                     // cała postać / wejście do okolicy / po zbliżeniu i po wyborze (telefon: osobno po wyborze, bo karta zajmuje pół ekranu). Telefon ma tyle, ile atlas żył: 6–8
    postac: { telefon: 12, pion: 14, poziom: 16 },                                                                // cała postać przy każdym zbliżeniu: tyle nazw naraz (jak w atlasie żył: 10–18, na telefonie 8–12)
    obwod: { pion: [11, 12], poziom: [13, 14] },                                                                  // tablet, okolice ciała (poza mózgowiem i zmysłami): wejście / po zbliżeniu
    calosc: 'okolice',                                                                                            // na całej postaci: 'okolice' – nazwy, które prowadzą w głąb (dane/nerwy/okolice.json); 'nerwy' – nazwy głównych nerwów z rejestru
    telefonStrony: { 'nerw-posrodkowy': [-1, [-230, -95, 921]], 'pien-wspolczulny': [1], 'nerw-udowy': [1] },      // cała postać na telefonie (do przybliżenia 1,2): strona nazwy (-1 lewa, 1 prawa) i miejsce kropki
    rozmiar: { telefon: 13, tablet: 15.5, komputer: 15.5 }, okolice: { telefon: 16, tablet: 20, komputer: 20 }, wybrany: { telefon: 17, tablet: 19, komputer: 19 },
    lam: { telefon: 20, tablet: 29, komputer: 29 },                                                               // nazwa dłuższa niż tyle znaków łamie się na dwie równe linie
    brzeg: { telefon: 10, tablet: 24, komputer: 28 }, odTematu: { telefon: 24, tablet: 46, komputer: 56 },        // px: od krawędzi ekranu i od tego, na co wskazują
    gora: { telefon: 70, tablet: 84, komputer: 84 }, dol: { telefon: 16, tablet: 24, komputer: 24 }, odstep: { telefon: 5, tablet: 9, komputer: 9 },
    linia: 1.1, tasma: 3.4, kropka: 4, pierscien: 2,                                                              // px: linia, jasna taśma pod nią, promień kropki, grubość jej obwódki
    wRuchu: { telefon: 1, tablet: 1, komputer: 1 }, przejscie: 220,                                              // krycie napisów w ruchu (1 – nie bledną). Nazwy idą za swoimi punktami i co chwilę układają się od nowa
  },

  // co się dzieje po wybraniu nerwu: jego mięśnie (krycie szkła; powyżej podanej liczby nie pokazują się wcale, np. dla całego splotu), pozostałe nerwy ('glowne' – tylko główne pnie jako porcelanowe nici; 'wszystkie'; 'brak'),
  // kadr ('przebieg' – od splotu do końca, 'nerw' – sam wybrany odcinek)
  poWyborze: { miesnie: .5, miesniNajwyzej: 26, reszta: 'glowne', kadr: 'przebieg' },

  // „okno”: to, co zasłania wybrany nerw, zamienia się wokół niego w szkło. Zwykle wystarcza blada nić za kością, więc jest wyłączone; okolica może je włączyć (okno=True w widoku)
  okno: { wlaczone: false, moc: 1, promienPx: { telefon: 22, tablet: 30, komputer: 30 } },
  przekroj: { kreski: .0, kreskiMm: 4 },

  ruch: { wejscie: 2400, lot: 1300, wybor: 420, impuls: 1700, warstwa: 450 },                                     // czasy w ms
  jakosc: { gestosc: 2, gestoscWRuchu: 2, celMs: 21, najmniej: 1, lekkaSiatka: 1.3, cienNerwu: true },            // gęstość pikseli: na spoczynku, w ruchu (sama spada, gdy klatka trwa dłużej niż celMs), dolna granica
};

/** zmiany nałożone na ustawienia (rekurencyjnie) */
export function naloz(a, b) { for (const k in b) if (b[k] && typeof b[k] === 'object' && !Array.isArray(b[k]) && a[k] && typeof a[k] === 'object') naloz(a[k], b[k]); else a[k] = b[k]; return a; }

/** rodzaj urządzenia według miejsca, które ma atlas (WIZJA, p. 4): telefon < 700 px; tablet do 1400 × 1000 px albo węższy niż 1000 px; większe to komputer */
export function urzadzenie(W, H) { return W < 700 ? 'telefon' : (W < 1400 && H < 1000) || W < 1000 ? 'tablet' : 'komputer'; }
