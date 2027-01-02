// Wzgórki pokrywy – po lewej wzgórek górny (wzrok), po prawej dolny (słuch): co dochodzi, co wychodzi i którym ramieniem (t. IV, s. 111, 235–237, 250–254)
import { polaczenia } from '../rdzen/klocki.js';

export default polaczenia({
  id: 's-wzgorki', tytul: 'Wzgórki górne i dolne', la: 'colliculi superiores et inferiores', temat: ['blaszka-pokrywy'],
  plansza: { na: 'pien', dno: -60 }, kadr: [-70, 16], obrys: ['wzgorki-gorne', 'wzgorki-dolne'], tory: { 'pasmo-wzrokowe': [[17, -10, -9], [24, -20, -6]], 'ramie-wzgorka-gornego': [[15, -30, 1.6]], 'ramie-wzgorka-dolnego': [[11.6, -34, -3.4]] },
  uklad: `
    cialo-kolankowate-boczne = ciało kolankowate boczne | | cialo-kolankowate-przysrodkowe = ciało kolankowate przyśrodkowe
    | |
    | pasmo-wzrokowe = pasmo wzrokowe |
    | |
    | okolica-przedpokrywowa |
    istota-szara-wzgorka-gornego = istota szara wzgórka | | jadro-wzgorka-dolnego = jądro wzgórka dolnego
    warstwy-wzgorka-gornego = warstwy wzgórka | | blaszki-rdzenne-jadra-wzgorka-dolnego = blaszki rdzenne jądra
    | |
    | jadra-ruchowe-nerwow-czaszkowych = jądra ruchowe nerwów czaszkowych |
    | |
    | |
    rdzen-kregowy = rdzeń kręgowy | | jadra-ciala-czworobocznego = jądra ciała czworobocznego
  `,
  ramki: { 'wzgorki-gorne': ['istota-szara-wzgorka-gornego', 'warstwy-wzgorka-gornego'], 'wzgorki-dolne': ['jadro-wzgorka-dolnego', 'blaszki-rdzenne-jadra-wzgorka-dolnego'] },
  polaczenia: `
    pasmo-wzrokowe -> cialo-kolankowate-boczne [x3 czucie]
    pasmo-wzrokowe -> okolica-przedpokrywowa [czucie]
    pasmo-wzrokowe -> wzgorki-gorne : ramie-wzgorka-gornego [czucie 1]
    jadra-ciala-czworobocznego -> wzgorki-dolne : wstega-boczna [x3 czucie 1]
    wzgorki-dolne -> cialo-kolankowate-przysrodkowe : ramie-wzgorka-dolnego [x3 czucie 1]
    wzgorki-dolne -> wzgorki-gorne [czucie]
    wzgorki-gorne -> jadra-ruchowe-nerwow-czaszkowych : droga-pokrywowo-jadrowa [ruch 1]
    wzgorki-gorne -> rdzen-kregowy : droga-pokrywowo-rdzeniowa [ruch 1]
  `,
  grupy: { 'jadra-przedpokrywowe': ['okolica-przedpokrywowa'], 'spoidlo-wzgorkow-dolnych': ['blaszki-rdzenne-jadra-wzgorka-dolnego'], 'blaszka-pokrywy': ['wzgorki-gorne', 'wzgorki-dolne'], 'droga-pokrywowo-siatkowa': ['istota-szara-wzgorka-gornego'] },
  karty: {
    'wzgorki-gorne': { opis: 'Podkorowy ośrodek wzroku; budowa warstwowa. Dochodzi też droga rdzeniowo-pokrywowa i włókna z kory mózgu (głównie potylicznej).', zrodlo: 't. IV, s. 250–253' },
    'wzgorki-dolne': { opis: 'Podkorowy ośrodek słuchu: przekazuje impulsy ze wstęgi bocznej ku korze.', zrodlo: 't. IV, s. 250–251' },
    'istota-szara-wzgorka-gornego': { opis: 'Z niej wychodzą drogi odprowadzające: pokrywowo-rdzeniowa, pokrywowo-jądrowa i pokrywowo-siatkowa (ta u człowieka przeważa).', zrodlo: 't. IV, s. 253' },
    'warstwy-wzgorka-gornego': { opis: 'Siedem warstw od powierzchni: brzeżna, szara powierzchowna, biała powierzchowna (wzrokowa), szara środkowa, biała środkowa, szara głęboka, biała głęboka. Cztery ostatnie to razem warstwa wstęgi.', zrodlo: 't. IV, s. 251–252' },
    'jadro-wzgorka-dolnego': { opis: 'Kształt dwuwypukłej soczewki; poza ramieniem dolnym śle włókna do wzgórka górnego.', zrodlo: 't. IV, s. 250–251' },
    'blaszki-rdzenne-jadra-wzgorka-dolnego': { opis: 'Powierzchowna i głęboka; po stronie przyśrodkowej przechodzą na drugą stronę jako spoidło wzgórków dolnych.', zrodlo: 't. IV, s. 250–251' },
    'pasmo-wzrokowe': { opis: 'Większość włókien kończy się w ciele kolankowatym bocznym, tylko część dochodzi do wzgórków górnych.', zrodlo: 't. IV, s. 253–254' },
    'rdzen-kregowy': { opis: 'Droga pokrywowo-rdzeniowa krzyżuje się w śródmózgowiu (skrzyżowanie grzbietowe nakrywki) i biegnie w sznurze przednim.', zrodlo: 't. IV, s. 111, 253' },
  },
});
