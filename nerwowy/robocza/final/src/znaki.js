/* Znaki tematów – medaliony z rysunkiem anatomicznym (rysuje je rycina/znaki.py). Ten plik mówi tylko, który znak do czego należy.
   Małe leżą razem w jednym obrazie (grafika/znaki_male.webp, klasa .zn), duże osobno (grafika/znaki/<id>.webp, klasy .zd-<id>, robi je zbuduj.py).

   NERWOWY_ZNAKI.maly(id) / .duzy(id)  → gotowy znacznik HTML
   .czesc(0–2)  .pytanie(numer)  .swiat(id)  .saszetka(id)  .talia(talia, nr części)  .karta(karta, talia, nr części)  → id znaku
   .podobne(numer pytania)             → numery pytań na ten sam temat */
window.NERWOWY_ZNAKI = (function () {
  'use strict';
  const ARKUSZ = /*ARKUSZ*/{ kolumn: 8, rzedow: 1, id: [] }/*ARKUSZ*/;      // kolejność w obrazie małych; podstawia ją zbuduj.py z grafika/znaki_male.json
  const MIEJSCE = {}; ARKUSZ.id.forEach((n, i) => { MIEJSCE[n] = [i % ARKUSZ.kolumn, Math.floor(i / ARKUSZ.kolumn)]; });
  const CZESCI = ['rdzen', 'nerw', 'oko'];                                    // Ośrodkowy, Obwodowy, Narządy zmysłów

  /* ---- Baza: znak → numery pytań ---- */
  const wg = (kod, o) => Object.entries(o).flatMap(([znak, nr]) => nr.map(n => [`${kod}-${n}`, znak]));
  const PYTANIA = Object.fromEntries([
    ...wg('08', {
      pien: [1, 37, 61, 65, 72], dol: [18, 20], pokrywa: [24, 27], drogi: [13, 16, 33, 48, 49, 50, 51], rdzen: [6, 12, 35, 39, 43, 53, 54, 57, 69], wlokna: [21, 45, 52],
      prazkowie: [2, 25, 32], wzgorze: [15, 55, 56, 67, 76], przysadka: [3, 31], miedzymozgowie: [8, 41, 62], komory: [4, 7, 9, 26], opony: [5, 30, 40, 71, 74, 80], zatoki: [11, 34, 78, 79],
      tetnice: [14], polkula: [10, 28, 44, 63, 66, 75], plat_czolowy: [19, 77], przysrodkowa: [29], kora: [58, 59, 64], limbiczny: [22, 70], wech: [23], spoidlo: [42, 46, 60],
      mozdzek: [38], mozdzek_bok: [17], receptor: [36, 47, 68], neuron: [73]
    }),
    ...wg('09', {
      nIII: [33, 40], nIV: [22], nV: [5], nVI: [24], nVII: [3, 35, 42], nIX: [4, 17], nX: [1, 48], nXI: [23], nXII: [25], nV1: [51], splot: [15, 19, 28, 36, 47, 52], kulszowy: [2, 8, 18, 27, 29, 32, 46],
      nerw: [6, 11, 12, 26, 34, 38, 39], rdzen_nerwy: [37], pien_wsp: [7], splot_trzewny: [10, 16, 43], siec: [9, 21, 44], zwoj: [14, 20, 30, 31, 45, 55], lzowy: [13], skora: [41, 53, 54], wech: [49], miedzyzebrowe: [50]
    }),
    ...wg('10', {
      powieka: [1, 12, 34], ucho_jama: [2, 23, 25, 28, 48, 49], ucho: [18, 40], kosteczki: [7, 20, 22, 33], blona: [13, 44, 47], trabka: [16, 35, 38], ucho_przewod: [42], malzowina: [37], blednik: [19, 29, 30], blednik_przedsionek: [31],
      slimak: [6, 14, 41], oko: [3, 17, 21, 24], przedni: [4, 8, 27], rzeskowe: [10, 43], siatkowka: [15], skrzyzowanie: [5, 32, 36, 39, 46], miesnie_oka: [9, 26], lzowy: [11, 45]
    })
  ]);

  /* ---- pytania na ten sam temat (do „Na ten sam temat” pod otwartym pytaniem); numer może być w kilku grupach ---- */
  const GRUPY = [
    ['08', [4, 5, 7, 8, 9, 20, 26]], ['08', [5, 30, 40, 71, 74, 80]], ['08', [11, 34, 71, 78, 79, 80]], ['08', [14, 34]], ['08', [43, 57, 69, 54, 35]], ['08', [6, 12, 17, 36, 39, 47, 52, 53, 68, 35, 21]],
    ['08', [13, 16, 33, 48, 49, 50, 51, 21]], ['08', [2, 25, 32, 33, 55, 67, 21]], ['08', [3, 15, 27, 31, 56, 62, 76, 8]], ['08', [1, 18, 20, 24, 37, 61, 72]], ['08', [17, 38]], ['08', [10, 19, 28, 29, 58, 59, 63, 64, 66, 75, 77]],
    ['08', [28, 29, 44, 65, 66, 75]], ['08', [22, 23, 70, 42]], ['08', [42, 45, 46, 60, 70]], ['08', [41, 62, 60]], ['08', [73, 64]],
    ['09', [3, 35, 42, 20]], ['09', [4, 17, 48, 20]], ['09', [1, 48, 16, 10]], ['09', [5, 51, 40]], ['09', [22, 24, 33, 40, 14]], ['09', [23, 25, 40]], ['09', [13, 14, 20, 30, 31, 45, 55]], ['09', [15, 6, 12, 26, 34, 28, 47, 52, 53]], ['09', [2, 8, 11, 18, 27, 29, 32, 38, 39, 46, 54]],
    ['09', [7, 9, 10, 16, 21, 43, 44]], ['09', [19, 36, 50]], ['09', [37, 41, 53, 54, 52]], ['09', [49, 31, 5]],
    ['10', [3, 17, 21, 24, 15, 43]], ['10', [4, 8, 10, 27, 43]], ['10', [1, 11, 12, 34, 45]], ['10', [9, 10, 26]], ['10', [5, 32, 36, 39, 46]], ['10', [2, 18, 23, 25, 28, 47, 48, 49]], ['10', [7, 20, 22, 33, 30]], ['10', [13, 44, 47]], ['10', [16, 35, 38]], ['10', [6, 19, 29, 31, 41, 14, 30]], ['10', [14, 32, 41]], ['10', [37, 40, 42, 28]]
  ];
  const PODOBNE = {};
  for (const [kod, nr] of GRUPY) for (const a of nr) for (const b of nr) if (a !== b) (PODOBNE[`${kod}-${a}`] = PODOBNE[`${kod}-${a}`] || new Set()).add(`${kod}-${b}`);

  /* ---- Łacina ---- */
  const SWIATY = { rdzen: 'rdzen', pien: 'pien', mozdzek: 'mozdzek', miedzymozgowie: 'miedzymozgowie', kresomozgowie: 'polkula', 'drogi-opony': 'zatoki', rdzeniowe: 'splot', 'ledzwiowo-krzyzowy': 'kulszowy', czaszkowe: 'nXII',
    autonomiczny: 'pien_wsp', skora: 'skora', 'smak-wech': 'kubek', ucho: 'ucho', oko: 'oko' };
  const SASZETKI = {
    'rdzen-pojecia-ogolne': 'neuron', 'rdzen-budowa-zewnetrzna': 'rdzen_nerwy', 'rdzen-istota-szara': 'rdzen', 'rdzen-drogi': 'drogi',
    'pien-budowa-zewnetrzna': 'dol', 'pien-rdzen-przedluzony-wnetrze': 'drogi', 'pien-most': 'pien', 'pien-jadra-nerwow': 'nVII', 'pien-srodmozgowie-zewnetrzna': 'pokrywa', 'pien-srodmozgowie-wewnetrzna': 'nIII',
    'mozdzek-powierzchnie-robak': 'mozdzek', 'mozdzek-polkule-platy': 'mozdzek_bok', 'mozdzek-jadra-drogi-komora': 'jadro_zebate',
    'miedzymozgowie-budowa-zewnetrzna': 'miedzymozgowie', 'miedzymozgowie-komora-trzecia': 'komory', 'miedzymozgowie-wzgorze': 'wzgorze', 'miedzymozgowie-podwzgorze': 'przysadka',
    'kresomozgowie-srodkowe-spoidla': 'spoidlo', 'kresomozgowie-powierzchnia-czolowa': 'plat_czolowy', 'kresomozgowie-powierzchnia-boczna': 'platy_tylne', 'kresomozgowie-powierzchnia-przysrodkowa-dolna': 'przysrodkowa', 'kresomozgowie-komora-boczna': 'hipokamp',
    'kresomozgowie-kora-wechomozgowie': 'kora', 'kresomozgowie-uklad-limbiczny': 'limbiczny', 'kresomozgowie-jadra-podkorowe': 'prazkowie', 'kresomozgowie-istota-biala': 'wlokna',
    'drogi-opony-drogi': 'skrzyzowanie', 'drogi-opony-naczynia-rdzenia': 'rdzen_nerwy', 'drogi-opony-tetnice-mozgu': 'tetnice', 'drogi-opony-zyly': 'zatoki', 'drogi-opony-opony': 'opony',
    'rdzeniowe-nerw-rdzeniowy': 'nerw', 'rdzeniowe-grzbietowe-splot-szyjny': 'rdzen_nerwy', 'rdzeniowe-splot-ramienny': 'splot', 'rdzeniowe-miesniowo-posrodkowy-lokciowy': 'nerw', 'rdzeniowe-promieniowy-miedzyzebrowe': 'miedzyzebrowe',
    'ledzwiowo-krzyzowy-splot-ledzwiowy': 'splot', 'ledzwiowo-krzyzowy-splot-krzyzowy': 'kulszowy', 'ledzwiowo-krzyzowy-piszczelowy-strzalkowy': 'nerw',
    'czaszkowe-ogolne-zmyslowe': 'wech', 'czaszkowe-oko-nerw-oczny': 'nV1', 'czaszkowe-troisty-szczekowy': 'nV2', 'czaszkowe-troisty-zuchwowy': 'nV3', 'czaszkowe-twarzowy': 'nVII', 'czaszkowe-jezykowo-gardlowy-dodatkowy-podjezykowy': 'nIX', 'czaszkowe-bledny': 'nX',
    'autonomiczny-budowa-pien-wspolczulny': 'pien_wsp', 'autonomiczny-czesc-szyjna-glowowa': 'zwoj', 'autonomiczny-klatka-splot-trzewny': 'splot_trzewny', 'autonomiczny-podbrzusze-miednica': 'siec',
    'skora-warstwy-rzezba-naczynia': 'skora', 'skora-gruczoly-sutek': 'gruczol', 'skora-wlosy-paznokcie': 'wlos', 'smak-wech-zmysly': 'kubek',
    'ucho-malzowina': 'malzowina', 'ucho-przewod-sluchowy': 'ucho_przewod', 'ucho-blona-bebenkowa': 'blona', 'ucho-jama-bebenkowa': 'ucho_jama', 'ucho-kosteczki': 'kosteczki', 'ucho-trabka-sluchowa': 'trabka', 'ucho-blednik-kostny': 'blednik', 'ucho-blednik-bloniasty': 'slimak', 'ucho-naczynia-nerwy': 'blednik_przedsionek',
    'oko-galka-blona-wloknista': 'oko', 'oko-blona-naczyniowa': 'rzeskowe', 'oko-siatkowka-nerw': 'siatkowka', 'oko-zawartosc-naczynia': 'przedni', 'oko-powieki-miesnie': 'miesnie_oka', 'oko-spojowka-narzad-lzowy': 'lzowy'
  };

  /* ---- Wymienianka: znak z nazwy talii albo karty (prawdziwych talii jeszcze nie ma). Wygrywa pierwsze pasujące słowo; pole „znak” w danych jest ważniejsze. ---- */
  const SLOWA = [
    [/jam[ay] nosow|węch|opuszk/i, 'wech'], [/krtań|krtani|błędn/i, 'nX'], [/zatok|żył/i, 'zatoki'], [/koło tętnicze|tętnic|naczyni/i, 'tetnice'], [/opon|pajęcz|zbiornik/i, 'opony'], [/przysad|podwzgórz/i, 'przysadka'], [/szyszyn|śródmózg|nadwzgórz/i, 'pokrywa'],
    [/wzgórz/i, 'wzgorze'], [/komor/i, 'komory'], [/móżdż/i, 'mozdzek'], [/równoległobocz/i, 'dol'], [/pień (mózgu|mózgowia)|most|rdzeń przedłużony/i, 'pien'], [/drog[aiy]|piramid|skrzyżowan/i, 'drogi'], [/hipokamp/i, 'hipokamp'], [/limbicz|sklepien/i, 'limbiczny'], [/modzelow|spoid|przegrod/i, 'spoidlo'],
    [/prążk|ogoniast|podkorow|podstawn/i, 'prazkowie'], [/torebk|istota biała|promienist/i, 'wlokna'], [/czołow/i, 'plat_czolowy'], [/kor[ay]\b|zakręt|bruzd|płat|półkul|kresomózg|mózg/i, 'polkula'], [/rdzeń|rdzenia/i, 'rdzen'], [/trójdzielny|trójdzielnego/i, 'nV'], [/twarzow/i, 'nVII'], [/językowo-gard/i, 'nIX'],
    [/czaszkow/i, 'nXII'], [/współczul|autonom/i, 'pien_wsp'], [/zwoj|zwój|zwoje/i, 'zwoj'], [/trzewn|sercow|krezk/i, 'splot_trzewny'], [/podbrzusz|śródścien/i, 'siec'], [/ramienn|splot|szyi|szyj/i, 'splot'], [/kulszow|krzyżow|lędźwi|udow/i, 'kulszowy'], [/międzyżebr/i, 'miedzyzebrowe'],
    [/kosteczk|strzemiącz|młotecz/i, 'kosteczki'], [/bębenkow/i, 'blona'], [/ślimak|spiraln/i, 'slimak'], [/błędnik|przedsionk/i, 'blednik'], [/małżowin/i, 'malzowina'], [/uch[oau]|słuch/i, 'ucho'], [/siatków/i, 'siatkowka'], [/soczewk|tęczów|rzęsk/i, 'przedni'], [/powiek|spojów/i, 'powieka'], [/łzow|łez/i, 'lzowy'], [/oczod|mięśnie (gałki|oka)/i, 'miesnie_oka'],
    [/ok[oa]\b|gałk|wzrok/i, 'oko'], [/smak/i, 'kubek'], [/skór/i, 'skora'], [/włos|paznok/i, 'wlos'], [/nerw/i, 'nerw']
  ];
  const zeSlow = t => (SLOWA.find(([w]) => w.test(t || '')) || [])[1];
  const jest = n => n && MIEJSCE[n] ? n : null;

  return {
    maly(n, klasa = '') { const m = MIEJSCE[n]; return m ? `<i class="zn ${klasa}" style="--k:${m[0]};--r:${m[1]}" aria-hidden="true"></i>` : ''; },
    duzy: (n, klasa = '') => MIEJSCE[n] ? `<i class="zd zd-${n} ${klasa}" aria-hidden="true"></i>` : '',
    czesc: i => CZESCI[i] || CZESCI[0],
    pytanie: id => jest(PYTANIA[id]) || CZESCI[{ '08': 0, '09': 1, 10: 2 }[id.slice(0, 2)] || 0],
    podobne: id => [...(PODOBNE[id] || [])],
    swiat: id => jest(SWIATY[id]) || 'neuron', saszetka: (id, swiat) => jest(SASZETKI[id]) || jest(SWIATY[swiat]) || 'neuron',
    talia: (t, cz) => jest(t.znak) || jest(zeSlow(t.name)) || CZESCI[cz] || CZESCI[0],
    karta: (k, t, cz) => jest(k.znak) || jest(zeSlow(k.t)) || jest(t.znak) || jest(zeSlow(t.name)) || CZESCI[cz] || CZESCI[0]
  };
})();
