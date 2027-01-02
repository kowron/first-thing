// Podpisy miejsc BUDOWY-5: struktura → [nazwa, łacina, angielski, źródło, strony, zdanie]. Miejsca podają same moduły (podpisyM, podpisyZ); do tresc/podpisy.json i tresc2/struktury_kart.json wpisuje je narzedzia/b5_podpisy.js.
const J = (n, la, en, str, z) => [n, la, en, 'J', str, z];
export const IDS = ['komorka-glowna-wnetrze', 'kamienie-zolciowe', 'zyla-wrotna'];
export const ST = {
  'b5-jadro-g': J('jądro komórki głównej', 'nucleus', 'Nucleus', '330', 'Leży przy podstawie komórki.'),
  'b5-rer': J('siateczka śródplazmatyczna szorstka', 'reticulum endoplasmicum granulosum', 'Rough endoplasmic reticulum', '332–333', 'Komórka główna ma jej bardzo dużo, bo wytwarza białka na eksport.'),
  'b5-ziarna-g': J('ziarnistości wydzielnicze z pepsynogenem', '', 'Zymogen granules', '330, 332–333', 'Zebrane przy szczycie komórki; zawierają nieczynny pepsynogen.'),
  'b5-szczyt-g': J('szczyt komórki przy świetle gruczołu', '', 'Apical part of the chief cell', '330, 333', 'Tędy komórka oddaje pepsynogen; pepsyna powstaje z niego dopiero w kwaśnym środowisku.'),
  'b5-kam-chol': J('kamień cholesterolowy', '', 'Cholesterol stone', '370', 'Najczęstszy rodzaj kamieni; powstaje z żółci przesyconej cholesterolem.'),
  'b5-kam-bar': J('kamień pigmentowy', '', 'Pigment stone', '370', 'Brązowy albo czarny; tworzy się przy nadmiarze niesprzężonej bilirubiny.'),
  'b5-zatkany': J('kamień w zwężeniu', '', 'Obstructing gallstone', '370', 'Kamienie mogą zatkać drogi żółciowe, a jeszcze częściej wywołują zapalenie pęcherzyka.'),
  'b5-faldy': J('pofałdowana błona śluzowa', 'tunica mucosa vesicae biliaris', 'Folded mucosa', '369–371', 'Nabłonek walcowaty na dobrze unaczynionej blaszce właściwej.'),
  'b5-zolc': J('zagęszczona żółć', 'bilis', 'Concentrated bile', '369–370', 'Ściana wchłania z niej wodę, a to sprzyja powstawaniu kamieni.'),
  'b5-wrotna': J('żyła wrotna', 'vena portae hepatis', 'Portal vein', '360', 'Daje ok. 75% krwi wątroby: bogatej w składniki odżywcze, ubogiej w tlen.'),
  'b5-galaz-wrotnej': J('odgałęzienie żyły wrotnej', '', 'Branch of the portal vein', '360–361', 'W głębi wątroby żyła dzieli się na coraz mniejsze gałązki.'),
  'b5-ostroga': J('ściana między dwiema gałęziami', '', 'Wall between two branches', '360–361', 'Tu naczynie dzieli się na dwa węższe.'),
  'b5-miedzyplacikowa': J('żyła międzypłacikowa', 'vena interlobularis', 'Interlobular vein', '360–363', 'Gałązka żyły wrotnej w przestrzeni wrotnej; należy do triady.'),
  'b5-tetnica-mp': J('tętnica międzypłacikowa', 'arteria interlobularis', 'Interlobular artery', '360–363', 'Gałązka tętnicy wątrobowej; prześwituje przez cienką ścianę żyły.'),
  'b5-przewod-mp': J('międzypłacikowy przewód żółciowy', 'ductus biliaris interlobularis', 'Interlobular bile duct', '360–363', 'Ma nabłonek sześcienny; trzecia część triady.'),
  'b5-tetnica-uj': J('krew z tętnicy międzypłacikowej', '', 'Arterial blood', '360–361', 'Ok. 25% krwi wątroby. Niesie tlen i w zatokach miesza się z krwią żylną.'),
  'b5-zatoka': J('zatoki wątroby', 'vasa sinusoidea hepatis', 'Hepatic sinusoids', '360–362', 'Wyściela je śródbłonek z okienkami; krew płynie nimi do żyły środkowej.'),
  'b5-hepatocyt': J('hepatocyty na obwodzie płacika', 'hepatocyti', 'Periportal hepatocytes', '360–362', 'Krew dociera do nich najpierw.'),
};
export const KARTY = { 'k-glowna': ['b5-ziarna-g', 'b5-rer'], 'k-gruczoly-dna': ['b5-rer'], 'k-16-zageszczanie': ['b5-kam-chol', 'b5-kam-bar'], 'k-16-pecherzyk-sciana': ['b5-faldy'], 'k-16-triada': ['b5-tetnica-mp', 'b5-przewod-mp', 'b5-miedzyplacikowa'], 'k-16-krew-watroby': ['b5-tetnica-uj', 'b5-zatoka'] };
