// Cewa nerwowa → trzy pęcherzyki → pięć → części mózgowia i ich komory; przód u góry (t. IV, s. 24–25, 130, 134)
import { polaczenia } from '../rdzen/klocki.js';

export default polaczenia({
  id: 's-pecherzyki-mozgowia', tytul: 'Pęcherzyki mózgowia', la: 'tubus neuralis', temat: ['cewa-nerwowa'],
  tabela: 1, bezKoncow: 1, umie: [],
  uklad: `
    przodomozgowie = przodomózgowie [czucie] | kresomozgowie = kresomózgowie [czucie] | polkule-mozgu = półkule mózgu [czucie]
    | | komora-boczna = komory boczne
    | miedzymozgowie = międzymózgowie [pw] | wzgorzomozgowie = wzgórzomózgowie i podwzgórze [pw]
    | | komora-trzecia = komora trzecia
    srodmozgowie = śródmózgowie [ws] | srodmozgowie#2 = śródmózgowie [ws] | konary-mozgu = konary i pokrywa [ws]
    | | wodociag-mozgu = wodociąg mózgu
    tylomozgowie = tyłomózgowie [rdzawa] | tylomozgowie-wtorne = tyłomózgowie wtórne [rdzawa] | most = most [rdzawa]
    | | mozdzek = móżdżek [rdzawa]
    | rdzeniomozgowie = rdzeniomózgowie [ruch] | rdzen-przedluzony = rdzeń przedłużony [ruch]
    | | komora-czwarta = komora czwarta
    cewa-nerwowa = cewa nerwowa (dalsza część) | | rdzen-kregowy = rdzeń kręgowy
  `,
  ramki: {
    'pecherzyki-pierwotne-mozgowia': ['przodomozgowie', 'srodmozgowie', 'tylomozgowie'],
    'pecherzyki-wtorne-mozgowia': ['kresomozgowie', 'miedzymozgowie', 'srodmozgowie#2', 'tylomozgowie-wtorne', 'rdzeniomozgowie'],
  },
  polaczenia: `
    przodomozgowie -> kresomozgowie
    przodomozgowie -> miedzymozgowie
    srodmozgowie -> srodmozgowie#2
    tylomozgowie -> tylomozgowie-wtorne
    tylomozgowie -> rdzeniomozgowie
    kresomozgowie -> polkule-mozgu
    kresomozgowie -> komora-boczna [x1]
    miedzymozgowie -> wzgorzomozgowie
    miedzymozgowie -> komora-trzecia [x1]
    srodmozgowie#2 -> konary-mozgu
    srodmozgowie#2 -> wodociag-mozgu [x1]
    tylomozgowie-wtorne -> most
    tylomozgowie-wtorne -> mozdzek
    rdzeniomozgowie -> rdzen-przedluzony
    rdzeniomozgowie -> komora-czwarta [x1]
    cewa-nerwowa -> rdzen-kregowy
  `,
  grupy: {
    'mozgowie': ['pecherzyki-pierwotne-mozgowia'], 'kresomozgowie-srodkowe': ['komora-trzecia'], 'podwzgorze': ['wzgorzomozgowie'], 'pokrywa-srodmozgowia': ['konary-mozgu'],
    'kanal-srodkowy-rdzenia-kregowego': ['rdzen-kregowy'], 'otwor-miedzykomorowy': ['komora-boczna'],
  },
  karty: {
    'cewa-nerwowa': { opis: 'Przedni odcinek cewy jest szerszy i rozrasta się nierówno – tworzy pęcherzyki mózgowia; dalsza część daje rdzeń kręgowy.', zrodlo: 't. IV, s. 24' },
    'pecherzyki-wtorne-mozgowia': { opis: 'Przewężenia przodomózgowia i tyłomózgowia dzielą trzy pęcherzyki pierwotne na pięć.', zrodlo: 't. IV, s. 25' },
    'polkule-mozgu': { opis: 'Wypuklają się ze ścian bocznych kresomózgowia; w nich powstają komory boczne.', zrodlo: 't. IV, s. 25' },
    'komora-trzecia': { opis: 'Ściany komory trzeciej dają międzymózgowie i mała nieparzysta część kresomózgowia.', zrodlo: 't. IV, s. 25' },
    'komora-boczna': { opis: 'Łączą się z komorą trzecią przez otwory międzykomorowe.', zrodlo: 't. IV, s. 25' },
    'wodociag-mozgu': { opis: 'Wąski kanał łączący komorę trzecią z czwartą.', zrodlo: 't. IV, s. 25' },
  },
});
