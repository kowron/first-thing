// Cewa nerwowa → trzy pęcherzyki → pięć → części mózgowia i ich komory; przód u góry (t. IV, s. 24–25, 130, 134)
import { polaczenia } from '../rdzen/klocki.js';
import PECH from '../plytki/pecherzyki.js';

export default polaczenia({
  id: 's-pecherzyki-mozgowia', tytul: 'Pęcherzyki mózgowia', la: 'tubus neuralis', temat: ['cewa-nerwowa'],
  plansza: { na: 'bok', margines: 60, bezOsi: 1, wstawki: [{ p: PECH, u: -222, v: 6, sk: .94, wask: { u: 18, v: -178, sk: .72 }, miejsca: { przodomozgowie: [-88, -46], srodmozgowie: [-36, -46], tylomozgowie: [16, -46], 'cewa-nerwowa': [84, -46], kresomozgowie: [-96, 23], miedzymozgowie: [-78, 44], 'srodmozgowie#2': [-34, 44], 'tylomozgowie-wtorne': [4, 44], rdzeniomozgowie: [42, 44] } }] }, klamra: ['pecherzyki-pierwotne-mozgowia', 'pecherzyki-wtorne-mozgowia'], gdzie: { 'polkule-mozgu': [20, 34, 42, [10, 20, 17], 20], 'komora-boczna': [6, 2, 20, 0], wzgorzomozgowie: [6, -15, 5, [6, 13, 10]], 'komora-trzecia': [0, -9, -3, 0], 'konary-mozgu': [8, -29, -11, [6, 9, 6], -30], 'wodociag-mozgu': [0, -32, -8, 0], most: [4, -27, -31, [6, 7, 12]], mozdzek: [6, -66, -38, [8, 19, 17]], 'rdzen-przedluzony': [2, -38, -56, [4, 5, 11], -20], 'komora-czwarta': [0, -45, -33, 0], 'rdzen-kregowy': [0, -48, -88, 0] },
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
    przodomozgowie -> kresomozgowie [roz x2]
    przodomozgowie -> miedzymozgowie [roz x2]
    srodmozgowie -> srodmozgowie#2 [roz x2]
    tylomozgowie -> tylomozgowie-wtorne [roz x2]
    tylomozgowie -> rdzeniomozgowie [roz x2]
    kresomozgowie -> polkule-mozgu [roz x2 ukryte]
    kresomozgowie -> komora-boczna [roz x1 ukryte]
    miedzymozgowie -> wzgorzomozgowie [roz x2 ukryte]
    miedzymozgowie -> komora-trzecia [roz x1 ukryte]
    srodmozgowie#2 -> konary-mozgu [roz x2 ukryte]
    srodmozgowie#2 -> wodociag-mozgu [roz x1 ukryte]
    tylomozgowie-wtorne -> most [roz x2 ukryte]
    tylomozgowie-wtorne -> mozdzek [roz x2 ukryte]
    rdzeniomozgowie -> rdzen-przedluzony [roz x2 ukryte]
    rdzeniomozgowie -> komora-czwarta [roz x1 ukryte]
    cewa-nerwowa -> rdzen-kregowy [roz x2 ukryte]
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
    'wodociag-mozgu': { opis: 'Cienki przewód pomiędzy komorą III a IV.', zrodlo: 't. IV, s. 25' },
  },
});
