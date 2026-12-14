// Clearly-fake sample data for screenshots only (never shipped). Every title starts with [PRÓBKA].
// Shapes follow app.js: bazum()/bzQ()/bzRow()/bzLi()/bzTn() for BZD.q, wym()/wSes() for WYD.secs,
// bzEn() for BZE, WYE.{WE,WDE,WN} for English mode in Wymienianka.
const L = s => '<i class="la">' + s + '</i>';

const extraCats = [
  { id: 'analog-pok', name: 'Pytania analogiczne', pc: 'p', sys: 'pok' },
];

// q.pc is filled from the category in mock.js
const questions = [
  // --- ustna (pok) ---
  {
    id: 'pr-jezyk', t: '[PRÓBKA] Język – budowa, unaczynienie i unerwienie', cat: 'ustna', pri: 3, grp: 'Jama ustna',
    read: [['48–52', 'Język (' + L('lingua') + ') – budowa zewnętrzna i błona śluzowa'], ['55', 'Mięśnie języka']],
    a: [
      { h: 'Budowa zewnętrzna', li: [
        'Trzon języka (' + L('corpus linguae') + '), korzeń (' + L('radix linguae') + ') i koniuszek (' + L('apex linguae') + ')',
        ['Grzbiet języka (' + L('dorsum linguae') + ') – część przedbruzdowa i zabruzdowa', [
          'Bruzda graniczna (' + L('sulcus terminalis') + ')',
          ['Otwór ślepy (' + L('foramen caecum') + ')', ['pozostałość przewodu tarczowo-językowego', 'leży w wierzchołku bruzdy granicznej']],
        ]],
        ['Brodawki językowe (' + L('papillae linguales') + ')', [
          'nitkowate (' + L('papillae filiformes') + ')',
          'grzybowate (' + L('papillae fungiformes') + ')',
          'okolone (' + L('papillae vallatae') + ') – 7–12, przed bruzdą graniczną',
          'liściaste (' + L('papillae foliatae') + ')',
        ], true],
      ] },
      { h: 'Mięśnie języka', tr: true, li: [
        ['Mięśnie języka (' + L('musculi linguae') + ') – poruszają językiem i zmieniają jego kształt', [
          ['<b>Mięśnie zewnętrzne</b> – zaczynają się poza językiem', [
            'Mięsień bródkowo-językowy (' + L('musculus genioglossus') + ') – wysuwa język',
            'Mięsień gnykowo-językowy (' + L('musculus hyoglossus') + ') – cofa i obniża',
            ['Mięsień rylcowo-językowy (' + L('musculus styloglossus') + ') – unosi i cofa', [
              'część przednia – boczny brzeg języka',
              'część tylna – korzeń języka',
            ]],
          ]],
          ['<b>Mięśnie wewnętrzne</b> – leżą w całości w języku', [
            'Mięsień podłużny górny (' + L('musculus longitudinalis superior') + ')',
            'Mięsień poprzeczny języka (' + L('musculus transversus linguae') + ')',
            'Mięsień pionowy języka (' + L('musculus verticalis linguae') + ')',
          ]],
        ]],
      ] },
      { h: 'Unerwienie', s: '56', ol: true, li: [
        'Ruchowe: nerw podjęzykowy (' + L('nervus hypoglossus') + ')',
        'Czuciowe ogólne 2/3 przednich: nerw językowy (' + L('nervus lingualis') + ')',
        'Smakowe 2/3 przednich: struna bębenkowa (' + L('chorda tympani') + ')',
        'Czuciowe i smakowe 1/3 tylnej: nerw językowo-gardłowy (' + L('nervus glossopharyngeus') + ')',
        'Okolica nagłośni: nerw błędny (' + L('nervus vagus') + ')',
      ] },
    ],
    note: 'Próbka: jedyny mięsień zewnętrzny unerwiony <b>nie</b> przez nerw XII to ' + L('musculus palatoglossus') + ' (nerw błędny).',
  },
  {
    id: 'pr-slinianki', t: '[PRÓBKA] Ślinianki', cat: 'ustna', pri: 2,
    read: [['40', 'Ślinianka przyuszna (' + L('glandula parotidea') + ')']],
    a: [
      { h: 'Podział', li: [
        'Ślinianka przyuszna (' + L('glandula parotidea') + ') – przewód przyuszny',
        'Ślinianka podżuchwowa (' + L('glandula submandibularis') + ')',
        'Ślinianka podjęzykowa (' + L('glandula sublingualis') + ')',
      ] },
    ],
  },
  {
    id: 'pr-gardlo', t: '[PRÓBKA] Gardło – piętra i mięśnie zwieracze, razem z cieśnią gardła i pierścieniem chłonnym Waldeyera', cat: 'ustna',
    read: [['70–74', 'Gardło (' + L('pharynx') + ')'], ['77', 'Pierścień chłonny gardła']],
    a: [
      { h: 'Piętra gardła', ol: true, li: [
        'Część nosowa (' + L('pars nasalis pharyngis') + ')',
        'Część ustna (' + L('pars oralis pharyngis') + ')',
        'Część krtaniowa (' + L('pars laryngea pharyngis') + ')',
      ] },
      { h: 'Zwieracze', li: [
        ['Zwieracz górny gardła (' + L('musculus constrictor pharyngis superior') + ')', ['część skrzydłowo-gardłowa', 'część policzkowo-gardłowa', 'część żuchwowo-gardłowa', 'część językowo-gardłowa']],
        'Zwieracz środkowy gardła',
        'Zwieracz dolny gardła',
      ] },
    ],
  },
  // --- przewod (pok) ---
  {
    id: 'pr-zoladek', t: '[PRÓBKA] Żołądek – części, ściany i unaczynienie tętnicze', cat: 'przewod', pri: 3, vol: 'Anatomia człowieka, t. III',
    read: [['120–126', 'Żołądek (' + L('gaster') + ') – położenie i części'], ['130', 'Tętnice żołądka']],
    a: [
      { h: 'Części żołądka', li: ['Wpust (' + L('cardia') + ')', 'Dno (' + L('fundus gastricus') + ')', 'Trzon (' + L('corpus gastricum') + ')', 'Część odźwiernikowa (' + L('pars pylorica') + ')'] },
      { h: 'Tętnice żołądka', tr: true, li: [
        ['Pień trzewny (' + L('truncus coeliacus') + ') – od aorty brzusznej na wysokości Th12', [
          ['Tętnica żołądkowa lewa (' + L('arteria gastrica sinistra') + ') – krzywizna mniejsza', ['gałęzie przełykowe']],
          ['Tętnica wątrobowa wspólna (' + L('arteria hepatica communis') + ')', [
            ['Tętnica żołądkowo-dwunastnicza – za odźwiernikiem', ['Tętnica żołądkowo-sieciowa prawa – krzywizna większa']],
            'Tętnica żołądkowa prawa (' + L('arteria gastrica dextra') + ')',
          ]],
          ['Tętnica śledzionowa (' + L('arteria splenica') + ')', [
            ['<b>Gałęzie do żołądka</b>', ['Tętnice żołądkowe krótkie (' + L('arteriae gastricae breves') + ')', 'Tętnica żołądkowo-sieciowa lewa']],
          ]],
        ]],
      ] },
    ],
  },
  {
    id: 'pr-dwunastnica', t: '[PRÓBKA] Dwunastnica', cat: 'przewod',
    read: [['140', 'Dwunastnica (' + L('duodenum') + ')']],
    a: [{ h: 'Części', s: '141', ol: true, li: ['Część górna – opuszka', 'Część zstępująca – brodawka większa', 'Część pozioma', 'Część wstępująca'] }],
  },
  {
    id: 'pr-okreznica', t: '[PRÓBKA] Jelito grube – cechy odróżniające od jelita cienkiego', cat: 'przewod', pri: 2,
    read: [],
    a: [{ li: ['Taśmy okrężnicy (' + L('taeniae coli') + ')', 'Wypuklenia (' + L('haustra coli') + ')', 'Przyczepki sieciowe (' + L('appendices omentales') + ')'] }],
  },
  // --- gruczoly (pok) ---
  {
    id: 'pr-watroba', t: '[PRÓBKA] Wątroba – powierzchnie, więzadła i wnęka', cat: 'gruczoly', pri: 3,
    read: [['160–168', 'Wątroba (' + L('hepar') + ')']],
    a: [
      { h: 'Powierzchnie', li: ['Przeponowa (' + L('facies diaphragmatica') + ')', ['Trzewna (' + L('facies visceralis') + ')', ['wycisk żołądkowy', 'wycisk nerkowy', 'wycisk okrężniczy']]] },
      { h: 'Elementy wnęki', ol: true, li: ['Żyła wrotna', 'Tętnica wątrobowa właściwa', 'Przewód wątrobowy wspólny', 'Naczynia chłonne i nerwy'] },
    ],
    note: 'Próbka: zapamiętaj kolejność elementów wnęki od tyłu do przodu.',
  },
  {
    id: 'pr-trzustka', t: '[PRÓBKA] Trzustka', cat: 'gruczoly',
    read: [['180', 'Trzustka (' + L('pancreas') + ')']],
    a: [{ h: 'Części', li: ['Głowa (' + L('caput pancreatis') + ')', 'Trzon', 'Ogon'] }],
  },
  // --- analog (pok) ---
  {
    id: 'pr-an-otrzewna', t: '[PRÓBKA] Otrzewna – stosunek narządów do otrzewnej', cat: 'analog-pok',
    read: [['190', 'Otrzewna (' + L('peritoneum') + ')']],
    a: [{ h: 'Narządy', li: ['wewnątrzotrzewnowe', 'zewnątrzotrzewnowe', 'pozaotrzewnowe wtórnie'] }],
  },
  {
    id: 'pr-an-torba', t: '[PRÓBKA] Torba sieciowa', cat: 'analog-pok',
    read: [['195', 'Torba sieciowa (' + L('bursa omentalis') + ')']],
    a: [{ li: ['Otwór sieciowy (' + L('foramen omentale') + ')', 'Przedsionek torby', 'Zachyłki: górny, dolny, śledzionowy'] }],
  },
  // --- moczowy (mp) ---
  {
    id: 'pr-nerka', t: '[PRÓBKA] Nerka – budowa wewnętrzna i krążenie nerkowe', cat: 'moczowy', pri: 3,
    read: [['210–216', 'Nerka (' + L('ren') + ')']],
    a: [
      { h: 'Budowa', tr: true, li: [
        ['Nerka (' + L('ren') + ') – narząd parzysty, zaotrzewnowy', [
          ['<b>Kora nerki</b> (' + L('cortex renalis') + ')', ['Ciałka nerkowe – w labiryncie kory', 'Promienie rdzenne (' + L('radii medullares') + ')']],
          ['<b>Rdzeń nerki</b> (' + L('medulla renalis') + ')', [
            ['Piramidy nerkowe (' + L('pyramides renales') + ') – 7–20', ['Brodawka nerkowa – szczyt piramidy', 'Pole sitowe']],
            'Słupy nerkowe (' + L('columnae renales') + ')',
          ]],
          ['Zatoka nerkowa (' + L('sinus renalis') + ')', ['Kielichy mniejsze', 'Kielichy większe', 'Miedniczka nerkowa (' + L('pelvis renalis') + ')']],
        ]],
      ] },
      { h: 'Krążenie', s: '218', ol: true, li: ['Tętnica nerkowa', 'Tętnice międzypłatowe', 'Tętnice łukowate', 'Tętnice międzypłacikowe', 'Tętniczka doprowadzająca'] },
    ],
  },
  {
    id: 'pr-pecherz', t: '[PRÓBKA] Pęcherz moczowy – trójkąt pęcherza', cat: 'moczowy', pri: 2,
    read: [['230', 'Pęcherz moczowy (' + L('vesica urinaria') + ')']],
    a: [{ h: 'Trójkąt pęcherza', li: ['Ujścia moczowodów', 'Ujście wewnętrzne cewki moczowej', 'Fałd międzymoczowodowy'] }],
  },
  {
    id: 'pr-cewka', t: '[PRÓBKA] Cewka moczowa męska', cat: 'moczowy',
    read: [['236', 'Cewka moczowa męska']],
    a: [{ h: 'Części', ol: true, s: '237', li: ['śródścienna', 'sterczowa', 'błoniasta', 'gąbczasta'] }],
  },
  // --- plciowy (mp) ---
  {
    id: 'pr-macica', t: '[PRÓBKA] Macica – położenie i więzadła', cat: 'plciowy', pri: 3,
    read: [['260–266', 'Macica (' + L('uterus') + ')']],
    a: [
      { h: 'Położenie', li: ['Przodopochylenie (' + L('anteversio') + ')', 'Przodozgięcie (' + L('anteflexio') + ')'] },
      { h: 'Więzadła', li: [['Więzadło szerokie macicy (' + L('ligamentum latum uteri') + ')', ['krezka jajowodu', 'krezka jajnika', 'krezka macicy']], 'Więzadło obłe macicy'] },
    ],
    note: 'Próbka: więzadło obłe przechodzi przez kanał pachwinowy.',
  },
  {
    id: 'pr-jadro', t: '[PRÓBKA] Jądro – osłonki', cat: 'plciowy',
    read: [['280', 'Jądro (' + L('testis') + ')']],
    a: [{ h: 'Osłonki', ol: true, li: ['skóra moszny', 'błona kurczliwa', 'powięź nasienna zewnętrzna', 'mięsień dźwigacz jądra', 'powięź nasienna wewnętrzna', 'osłonka pochwowa'] }],
  },
];

const wyd = { secs: [
  { id: 'wt', name: '[PRÓBKA] Przewód pokarmowy', pc: 't', lead: 'Próbne karty do wymieniania – tylko do podglądu wyglądu.', decks: [
    { id: 'wt-zol', name: 'Żołądek', la: 'gaster', pg: '120–130', cards: [
      { id: 'wt-zol-1', t: 'Części żołądka', w: 'części', n: 4, g: 'Żołądek', pg: '121', items: [['wpust', 'cardia', ''], ['dno', 'fundus gastricus', 'leży pod lewą kopułą przepony'], ['trzon', 'corpus gastricum', ''], ['część odźwiernikowa', 'pars pylorica', '']], note: 'Próbka: kolejność od wpustu.' },
      { id: 'wt-zol-2', t: 'Tętnice żołądka', w: 'tętnice', n: 5, g: 'Unaczynienie', pg: '130', items: [['tętnica żołądkowa lewa', 'arteria gastrica sinistra', ''], ['tętnica żołądkowa prawa', 'arteria gastrica dextra', ''], ['tętnica żołądkowo-sieciowa prawa', 'arteria gastroomentalis dextra', ''], ['tętnica żołądkowo-sieciowa lewa', 'arteria gastroomentalis sinistra', ''], ['tętnice żołądkowe krótkie', 'arteriae gastricae breves', 'od tętnicy śledzionowej']], note: '' },
      { id: 'wt-zol-3', t: 'Warstwy ściany', w: 'warstwy', n: 3, g: 'Żołądek', pg: '124', items: [['błona śluzowa', '', ''], ['błona mięśniowa', '', 'trzy warstwy'], ['błona surowicza', '', '']], note: '' },
    ] },
    { id: 'wt-dw', name: 'Dwunastnica', la: 'duodenum', pg: '140', cards: [
      { id: 'wt-dw-1', t: 'Części dwunastnicy', w: 'części', n: 4, g: '', pg: '141', items: [['część górna', 'pars superior', 'opuszka'], ['część zstępująca', 'pars descendens', ''], ['część pozioma', 'pars horizontalis', ''], ['część wstępująca', 'pars ascendens', '']], note: '' },
      { id: 'wt-dw-2', t: 'Brodawki dwunastnicy', w: 'brodawki', n: 2, g: '', pg: '142', items: [['brodawka większa', 'papilla duodeni major', 'ujście przewodu żółciowego wspólnego'], ['brodawka mniejsza', 'papilla duodeni minor', '']], note: 'Próbka: brodawka większa leży w części zstępującej.' },
      { id: 'wt-dw-3', t: 'Zgięcia dwunastnicy', w: 'zgięcia', n: 3, g: '', pg: '141', items: [['zgięcie górne', 'flexura duodeni superior', ''], ['zgięcie dolne', 'flexura duodeni inferior', ''], ['zgięcie dwunastniczo-czcze', 'flexura duodenojejunalis', '']], note: '' },
    ] },
  ] },
  { id: 'ws', name: '[PRÓBKA] Układ moczowy', pc: 's', lead: '', decks: [
    { id: 'ws-ner', name: 'Nerka', la: 'ren', pg: '210–218', cards: [
      { id: 'ws-ner-1', t: 'Osłonki nerki', w: 'osłonki', n: 3, g: 'Nerka', pg: '211', items: [['torebka włóknista', 'capsula fibrosa', 'najbardziej wewnętrzna'], ['torebka tłuszczowa', 'capsula adiposa', ''], ['powięź nerkowa', 'fascia renalis', '']], note: '' },
      { id: 'ws-ner-2', t: 'Elementy wnęki nerki', w: 'elementy', n: 3, g: 'Nerka', pg: '212', items: [['żyła nerkowa', 'vena renalis', ''], ['tętnica nerkowa', 'arteria renalis', ''], ['miedniczka nerkowa', 'pelvis renalis', '']], note: 'Próbka: od przodu do tyłu.' },
      { id: 'ws-ner-3', t: 'Tętnice wewnątrz nerki', w: 'tętnice', n: 4, g: 'Krążenie', pg: '218', items: [['tętnice międzypłatowe', 'arteriae interlobares', ''], ['tętnice łukowate', 'arteriae arcuatae', ''], ['tętnice międzypłacikowe', 'arteriae interlobulares', ''], ['tętniczki doprowadzające', '', 'do kłębuszka']], note: '' },
      { id: 'ws-ner-4', t: 'Części nefronu', w: 'części', n: 4, g: 'Nefron', pg: '216', items: [['ciałko nerkowe', 'corpusculum renale', ''], ['kanalik kręty I rzędu', '', ''], ['pętla nefronu', 'ansa nephroni', 'pętla Henlego'], ['kanalik kręty II rzędu', '', '']], note: '' },
    ] },
    { id: 'ws-pech', name: 'Pęcherz moczowy', la: 'vesica urinaria', pg: '230', cards: [
      { id: 'ws-pech-1', t: 'Części pęcherza', w: 'części', n: 4, g: '', pg: '230', items: [['szczyt', 'apex vesicae', ''], ['trzon', 'corpus vesicae', ''], ['dno', 'fundus vesicae', ''], ['szyjka', 'cervix vesicae', '']], note: '' },
      { id: 'ws-pech-2', t: 'Warstwy błony mięśniowej', w: 'warstwy', n: 3, g: '', pg: '232', items: [['warstwa zewnętrzna podłużna', '', ''], ['warstwa środkowa okrężna', '', 'najgrubsza'], ['warstwa wewnętrzna podłużna', '', '']], note: '' },
      { id: 'ws-pech-3', t: 'Więzadła pęcherza', w: 'więzadła', n: 2, g: '', pg: '233', items: [['więzadło łonowo-pęcherzowe', 'ligamentum pubovesicale', ''], ['więzadło pępkowe pośrodkowe', 'ligamentum umbilicale medianum', 'pozostałość moczownika']], note: '' },
    ] },
  ] },
] };

// English mode. BZE[qid] = one entry per <i class="la"> in the answer (document order): string = English,
// '~x' = own translation, null = keep Latin. Only a few questions get entries.
const bze = {
  'pr-jezyk': ['Body of tongue', 'Root of tongue', 'Apex of tongue', 'Dorsum of tongue', 'Terminal sulcus', 'Foramen caecum of tongue', 'Lingual papillae', 'Filiform papillae', 'Fungiform papillae', 'Vallate papillae', 'Foliate papillae',
    'Muscles of tongue', 'Genioglossus', 'Hyoglossus', 'Styloglossus', 'Superior longitudinal muscle', 'Transverse muscle', 'Vertical muscle', 'Hypoglossal nerve', 'Lingual nerve', 'Chorda tympani', 'Glossopharyngeal nerve', 'Vagus nerve', 'Palatoglossus'],
  'pr-zoladek': ['Cardia', 'Fundus of stomach', 'Body of stomach', 'Pyloric part', 'Coeliac trunk', 'Left gastric artery', 'Common hepatic artery', 'Right gastric artery', 'Splenic artery', '~Short gastric arteries'],
  'pr-nerka': ['Kidney', 'Renal cortex', 'Medullary rays', 'Renal medulla', 'Renal pyramids', 'Renal columns', 'Renal sinus', 'Renal pelvis'],
};
const wye = {
  WE: {
    'wt-zol-1': ['Cardia', 'Fundus of stomach', 'Body of stomach', 'Pyloric part'],
    'wt-zol-2': ['Left gastric artery', 'Right gastric artery', 'Right gastro-omental artery', 'Left gastro-omental artery', 'Short gastric arteries'],
    'ws-ner-1': ['Fibrous capsule', 'Perinephric fat', '~Renal fascia'],
  },
  WDE: { 'wt-zol': 'Stomach', 'wt-dw': 'Duodenum', 'ws-ner': 'Kidney', 'ws-pech': 'Urinary bladder' },
  WN: { 'wt-zol-1': { n: 'Sample: order from the cardia.', i: [null, 'lies under the left dome of the diaphragm', null, null] } },
};

module.exports = { extraCats, questions, wyd, bze, wye };
