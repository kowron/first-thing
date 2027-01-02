/* Karty Wymienianki w formacie wym.json (serduszkarum/data/wym.json).
   TE KARTY SĄ PRZYKŁADOWE: wzięte bez zmian z Serduszkarum tylko po to, żeby było na czym sprawdzić działanie.
   Prawdziwe dane: podmień całość po „window.NERWOWY_WYM = ” na zawartość wym.json i ustaw PRZYKLAD na false. */
window.NERWOWY_WYM_PRZYKLAD = true;
window.NERWOWY_WYM = {
 "secs": [
  {
   "id": "osrodkowy",
   "name": "Ośrodkowy",
   "pc": "m",
   "lead": "",
   "decks": [
    {
     "id": "s-jamy",
     "name": "Jamy i zastawki",
     "la": "cor",
     "cards": [
      {
       "id": "s-pp",
       "t": "Prawy przedsionek",
       "w": "co do niego uchodzi",
       "bz": 1,
       "items": [
        [
         "żyła główna górna",
         "v. cava superior",
         "ściana górna, bez zastawki"
        ],
        [
         "żyła główna dolna",
         "v. cava inferior",
         "ściana tylna, z zastawką"
        ],
        [
         "zatoka wieńcowa",
         "sinus coronarius",
         "ściana tylna, z zastawką"
        ],
        [
         "żyły przednie serca",
         "vv. cordis anteriores",
         "ściana boczna"
        ],
        [
         "żyły najmniejsze serca",
         "vv. cordis minimae",
         "ściana boczna, drobne otworki"
        ],
        [
         "żyła brzeżna prawa",
         "v. marginalis dextra",
         "niestała; najsilniejsza z żył przednich serca",
         1
        ]
       ]
      },
      {
       "id": "s-ztr",
       "t": "Zastawka trójdzielna",
       "w": "płatki",
       "bz": 1,
       "items": [
        [
         "płatek przedni",
         "cuspis anterior",
         "największy"
        ],
        [
         "płatek tylny",
         "cuspis posterior",
         ""
        ],
        [
         "płatek przegrodowy",
         "cuspis septalis",
         "najmniejszy"
        ],
        [
         "płatki pośrednie",
         "cuspides intermediae",
         "niestałe; małe, w kątach między głównymi",
         1
        ]
       ]
      }
     ]
    },
    {
     "id": "z-glowa",
     "name": "Głowa i szyja",
     "la": "caput et collum",
     "cards": [
      {
       "id": "z-ji",
       "t": "Żyła szyjna wewnętrzna",
       "w": "z czego powstaje i dopływy",
       "pg": "482, 485–487, 493",
       "bz": 1,
       "ko": 1,
       "items": [
        [
         "zatoka esowata",
         "sinus sigmoideus",
         "początek; opuszka górna"
        ],
        [
         "zatoka potyliczna",
         "sinus occipitalis",
         "do opuszki górnej; częściowo"
        ],
        [
         "splot żylny kanału nerwu podjęzykowego",
         "plexus venosus canalis hypoglossi",
         "do opuszki górnej"
        ],
        [
         "żyła kanalika ślimaka",
         "v. canaliculi cochleae",
         "do opuszki górnej"
        ],
        [
         "zatoka skalista dolna",
         "sinus petrosus inferior",
         "tuż poniżej opuszki górnej"
        ],
        [
         "żyła potyliczna",
         "v. occipitalis",
         "na szyi; częściowo, reszta → szyjna zewnętrzna"
        ],
        [
         "żyły gardłowe",
         "vv. pharyngeae",
         "na szyi"
        ],
        [
         "żyła językowa",
         "v. lingualis",
         "na szyi"
        ],
        [
         "żyła twarzowa",
         "v. facialis",
         "na szyi"
        ],
        [
         "żyły tarczowe górne",
         "vv. thyroideae superiores",
         "na szyi; górna przyjmuje żyłę krtaniową górną"
        ],
        [
         "żyła tarczowa środkowa",
         "v. thyroidea media",
         "niestała",
         1
        ],
        [
         "żyła tarczowa dolna",
         "v. thyroidea inferior",
         "tu albo → ramienno-głowowa",
         1
        ],
        [
         "żyła szyjna zewnętrzna",
         "v. jugularis externa",
         "często tutaj; też → podobojczykowa",
         1
        ]
       ]
      },
      {
       "id": "z-zatoki",
       "t": "Zatoki opony twardej",
       "w": "wymienić, w dwóch grupach",
       "pg": "468–473, 487",
       "items": [
        [
         "zatoka strzałkowa górna",
         "sinus sagittalis superior",
         "grupa górna; nieparzysta → spływ zatok"
        ],
        [
         "zatoka prosta",
         "sinus rectus",
         "grupa górna; z żyły wielkiej mózgu i strzałkowej dolnej → spływ zatok"
        ],
        [
         "zatoka poprzeczna",
         "sinus transversus",
         "grupa górna; parzysta; ze spływu zatok → esowata"
        ],
        [
         "zatoka esowata",
         "sinus sigmoideus",
         "grupa górna; parzysta → żyła szyjna wewnętrzna"
        ],
        [
         "zatoka potyliczna",
         "sinus occipitalis",
         "grupa górna; ze spływu zatok → szyjna wewnętrzna albo esowata"
        ],
        [
         "zatoki brzeżne",
         "sinus marginales",
         "grupa górna; dwie odnogi potylicznej wokół otworu wielkiego"
        ],
        [
         "spływ zatok",
         "confluens sinuum",
         "punkt zbiorczy grupy górnej"
        ],
        [
         "zatoka jamista",
         "sinus cavernosus",
         "punkt zbiorczy grupy dolnej; parzysta"
        ],
        [
         "zatoka klinowo-ciemieniowa",
         "sinus sphenoparietalis",
         "grupa dolna; parzysta → jamista"
        ],
        [
         "zatoka skalista górna",
         "sinus petrosus superior",
         "grupa dolna; z jamistej → esowata"
        ],
        [
         "zatoka skalista dolna",
         "sinus petrosus inferior",
         "grupa dolna; z jamistej → żyła szyjna wewnętrzna"
        ],
        [
         "splot podstawny",
         "plexus basilaris",
         "grupa dolna; nieparzysty, na stoku"
        ],
        [
         "zatoka strzałkowa dolna",
         "sinus sagittalis inferior",
         "grupa górna; nieparzysta → zatoka prosta; niestała, jej brak nie należy do rzadkości",
         1
        ],
        [
         "zatoki międzyjamiste",
         "sinus intercavernosi",
         "grupa dolna; przednia i tylna, łączą obie jamiste; niestałe",
         1
        ]
       ]
      }
     ]
    }
   ]
  },
  {
   "id": "obwodowy",
   "name": "Obwodowy",
   "pc": "t",
   "lead": "",
   "decks": [
    {
     "id": "t-glowa",
     "name": "Głowa i szyja",
     "la": "caput et collum",
     "cards": [
      {
       "id": "t-twarz",
       "t": "Tętnica twarzowa",
       "w": "gałęzie",
       "pg": "289–292, 300",
       "bz": 1,
       "ko": 1,
       "items": [
        [
         "tętnica podniebienna wstępująca",
         "a. palatina ascendens",
         "część szyjna"
        ],
        [
         "gałąź migdałkowa",
         "r. tonsillaris",
         "część szyjna"
        ],
        [
         "gałęzie gruczołowe",
         "rr. glandulares",
         "część szyjna"
        ],
        [
         "tętnica podbródkowa",
         "a. submentalis",
         "część szyjna"
        ],
        [
         "tętnica wargowa dolna",
         "a. labialis inferior",
         "część twarzowa"
        ],
        [
         "tętnica wargowa górna",
         "a. labialis superior",
         "część twarzowa"
        ],
        [
         "tętnica kątowa",
         "a. angularis",
         "część twarzowa; gałąź końcowa"
        ]
       ]
      },
      {
       "id": "t-kolo",
       "t": "Koło tętnicze mózgu",
       "w": "naczynia, które je tworzą",
       "pg": "276, 280",
       "fk": 1,
       "items": [
        [
         "tętnice przednie mózgu",
         "aa. cerebri anteriores",
         "z przodu; z t. szyjnej wewnętrznej"
        ],
        [
         "tętnica łącząca przednia",
         "a. communicans anterior",
         "z przodu; łączy obie tt. przednie mózgu"
        ],
        [
         "tętnice tylne mózgu",
         "aa. cerebri posteriores",
         "z tyłu; z t. podstawnej"
        ],
        [
         "tętnica szyjna wewnętrzna",
         "a. carotis interna",
         ""
        ],
        [
         "tętnica łącząca tylna",
         "a. communicans posterior",
         "łączy t. szyjną wewnętrzną z t. tylną mózgu"
        ]
       ]
      }
     ]
    },
    {
     "id": "t-aorta",
     "name": "Pień płucny, aorta i jej łuk",
     "la": "truncus pulmonalis, aorta",
     "cards": [
      {
       "id": "t-luk",
       "t": "Łuk aorty",
       "w": "gałęzie",
       "pg": "249, 254, 264",
       "bz": 1,
       "ko": 1,
       "items": [
        [
         "pień ramienno-głowowy",
         "truncus brachiocephalicus",
         "→ t. szyjna wspólna prawa i podobojczykowa prawa"
        ],
        [
         "tętnica szyjna wspólna lewa",
         "a. carotis communis sinistra",
         ""
        ],
        [
         "tętnica podobojczykowa lewa",
         "a. subclavia sinistra",
         ""
        ]
       ]
      }
     ]
    }
   ]
  },
  {
   "id": "zmysly",
   "name": "Narządy zmysłów",
   "pc": "s",
   "lead": "",
   "decks": [
    {
     "id": "o-nos",
     "name": "Jama nosowa",
     "la": "cavum nasi",
     "cards": [
      {
       "id": "o-ujscia",
       "t": "Zatoki przynosowe",
       "w": "dokąd uchodzą",
       "bz": 1,
       "items": [
        [
         "zatoka szczękowa",
         "sinus maxillaris",
         "→ lejek sitowy → rozwór półksiężycowaty, przewód nosowy środkowy"
        ],
        [
         "zatoka czołowa",
         "sinus frontalis",
         "→ przewód nosowy środkowy: przez lejek sitowy albo do zachyłka przedniego"
        ],
        [
         "komórki sitowe przednie",
         "cellulae ethmoidales anteriores",
         "→ przewód nosowy środkowy: zachyłek przedni, lejek sitowy, okolica puszki sitowej"
        ],
        [
         "komórki sitowe tylne",
         "cellulae ethmoidales posteriores",
         "→ przewód nosowy górny, często też najwyższy"
        ],
        [
         "zatoka klinowa",
         "sinus sphenoidalis",
         "→ zachyłek klinowo-sitowy"
        ],
        [
         "przewód nosowo-łzowy",
         "ductus nasolacrimalis",
         "→ przewód nosowy dolny"
        ]
       ]
      },
      {
       "id": "o-tnos",
       "t": "Jama nosowa",
       "w": "tętnice",
       "bz": 1,
       "items": [
        [
         "tętnica sitowa przednia",
         "a. ethmoidalis anterior",
         "od t. ocznej"
        ],
        [
         "tętnica sitowa tylna",
         "a. ethmoidalis posterior",
         "od t. ocznej"
        ],
        [
         "tętnica klinowo-podniebienna",
         "a. sphenopalatina",
         "od t. szczękowej"
        ],
        [
         "tętnice nosowe tylne boczne",
         "aa. nasales posteriores laterales",
         "od t. klinowo-podniebiennej"
        ],
        [
         "tętnice nosowe tylne przegrody",
         "",
         "od t. klinowo-podniebiennej; zespolenie z t. podniebienną większą"
        ]
       ]
      }
     ]
    },
    {
     "id": "o-krtan",
     "name": "Krtań",
     "la": "larynx",
     "cards": [
      {
       "id": "o-pietra",
       "t": "Jama krtani",
       "w": "piętra",
       "bz": 1,
       "items": [
        [
         "przedsionek krtani",
         "vestibulum laryngis",
         "do fałdów przedsionkowych"
        ],
        [
         "jama pośrednia krtani",
         "",
         "między fałdami; kieszonka krtaniowa"
        ],
        [
         "jama podgłośniowa",
         "cavum infraglotticum",
         "do pierwszej chrząstki tchawiczej"
        ]
       ]
      }
     ]
    }
   ]
  }
 ]
};
