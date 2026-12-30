// Droga pokrywowo-rdzeniowa – ze wzgórków przez skrzyżowanie grzbietowe nakrywki do części szyjnej (t. IV, s. 111)
import { droga } from '../rdzen/klocki.js';
import gorne from '../plytki/pien-8-wzgorki-gorne.js';
import dolne from '../plytki/pien-7-wzgorki-dolne.js';
import most from '../plytki/pien-4-most-dolny.js';
import oliwki from '../plytki/pien-3-oliwki.js';
import szyjny from '../plytki/rdzen-szyjny.js';

export default droga({
  id: 's-droga-pokrywowo-rdzeniowa', tytul: 'Droga pokrywowo-rdzeniowa', la: 'tractus tectospinalis', temat: ['droga-pokrywowo-rdzeniowa'], ton: 'ruch', ile: 5,
  neurony: ['droga-pokrywowo-rdzeniowa'],
  pietra: [
    { p: gorne, w: [20, -52, 9], nazwa: 'droga pokrywowo-rdzeniowa', s: 'P', napis: 'wzgórki górne', str: '111', o: 'Zaczyna się w **wzgórkach górnych** i od razu przechodzi na drugą stronę w **skrzyżowaniu grzbietowym nakrywki**.', dodaj: [{ n: 'wzgórki górne', cel: 'wzgorki-gorne', x: 44, y: -80, wazne: 1 }, { n: 'skrzyżowanie grzbietowe|nakrywki', cel: 'skrzyzowanie-grzbietowe-nakrywki', x: -3, y: 24, wazne: 1 }] },
    { p: dolne, w: [9, 6, 8], s: 'L', napis: 'wzgórki dolne', str: '111', o: 'Część włókien pochodzi prawdopodobnie także ze **wzgórków dolnych**.', dodaj: [{ n: 'wzgórki dolne', cel: 'wzgorki-dolne', x: -48, y: -74, wazne: 1 }] },
    { p: most, w: [8, -36, 8], s: 'L', str: '111', o: 'Przez most biegnie blisko linii pośrodkowej, przed pęczkiem podłużnym przyśrodkowym.' },
    { p: oliwki, w: [6, -28, 8], s: 'L', str: '111', o: 'W rdzeniu przedłużonym trzyma się tego samego miejsca przy linii pośrodkowej.' },
    { p: szyjny, w: 'droga-pokrywowo-rdzeniowa', s: 'L', str: '111', o: 'W części szyjnej leży w **sznurze przednim**, wzdłuż szczeliny pośrodkowej przedniej. Do komórek ruchowych dochodzi przez **neurony pośredniczące**.', dodaj: [{ n: 'sznur przedni', cel: 'sznur-przedni', x: -38, y: 62, wazne: 1 }, { n: 'neurony pośredniczące', cel: 'neurony-posredniczace', x: -36, y: 6, wazne: 1 }] },
  ],
});
