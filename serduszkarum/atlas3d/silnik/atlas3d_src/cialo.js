// Ciało: paczki, warstwy (głębokość), przebieg nieprzezroczysty i „szklany” (soczewka, narządy półprzezroczyste), skóra-duch, mapa głębi.
import * as T from 'three';
import { rozpakuj, geometria, materialy, T0 } from 'cialo-modul';
import { SOCZ_UNI, SOCZ_FUN, TNIJ_UNI } from './soczewka.js';
import { BARWY_O } from './motyw.js';
import { Przekroj } from './przekroj.js';
const PROG = '.996', sm = (a, b, x) => { x = Math.min(1, Math.max(0, (x - a) / (b - a))); return x * x * (3 - 2 * x); };
// Krycie narządów w stanie domyślnym (warstwa „narządy” = 1): duże narządy szkliste, żeby było widać tętnice; 2 = wszystkie pełne.
const KRYCIE = [[/^(macica|jajnik|jajowod|szyjka-mac)/, 1], [/serc|przedsion|komory|pien-pluc|nerka/, 1], [/^pluc/, .06], [/krezk|wiezadlo-szer|siec/, .035], [/watrob/, .17], [/zolad/, .20], [/jelit/, .10], [/okrezn|tasm|wyrost/, .16], [/grasic/, .10], [/sledz|trzust|dwunast|pecherz|przelyk|odbyt/, .30], [/nadnercz|jadro|najadrz|jajnik|macic|przewod|moczow|nasien|prostat/, .55], [/praci|cewk|pochw|jajowod/, .34]];
const MESKIE = /^(jadro|najadrze|pracie|prostata|pecherzyk-nas|nasieniowod|cewka-moczowa|moszna)/;
// SCENA: co robi ciało po wyborze tętnicy. [tętnica, [[narząd lub kość, krycie], …]]; liczba < 1 = szkliste (0 = znika), 'w' = wyraźnieje, 'M' = mózgowie odsłonięte;
// o.str w opisie: '@' = tylko ta sama strona co tętnica, '!' = tylko przeciwna. Obowiązuje pierwsza pasująca zasada dla danego obiektu.
const CZASZKA = /^(kosc-(czolowa|ciemieniowa|potyliczna|skroniowa|klinowa|sitowa|lzowa|nosowa|podniebienna|jarzmowa)|malzowina|lemiesz|szczeka|zeby|chrzastka-nos|malzowina-uszna)/, SZYJA = /^(kreg-c|krazki-sz|zuchwa|kosc-gnykowa|chrzastka-(tarcz|pierszcz|piersc|nalewk)|tchawica|krtan)/, MOSTEK = /^(zebro|chrzastka-zebr|rekojesc|trzon-mostka|wyrostek-miecz|obojczyk)/, KREGOSLUP = /^(kreg|krazki)/, NARZ = /^(serc|komory|przedsion|pien-pluc|pluc|watrob|zolad|sledz|jelit|okrezn|krezk|dwunast|trzust|nerka|nadner|przelyk|grasic|pecherz|tasmy|odbyt|wyrost|przewod|moczow|zyla)/, TRZEWIA = /^(zolad|jelit|okrezn|krezk|tasmy|watrob|pecherzyk|wyrost)/;
const REKA = /^(kosc-(ramienna|promieniowa|lokciowa|lodeczkowata|ksiezycowata|trojgraniasta|grochowata|czworoboczna|glowkowata|haczykowata|srodrecza)|paliczek-reki)/;
// kresomózgowie (reguła dla obiektów mózgu): odsłania móżdżek z góry
const KRESO = Object.assign(/^(zakret|plat|placik|wyspa|istota-biala|cialo-modz|wzgorze|jadro|skorupa|galka|torebka|hipokamp|splot|podwzg|skrzyz|szyszynka)/, { mozg: true });
const SCENY = [
  [/^t-gorna-mozdzku$/, [[/^namiot/, 0], ['M', 1], [KRESO, .05], [CZASZKA, .045], [SZYJA, .06], ['U', ['kg', 'klatka', 'brzuch', 'miednica', 'kd']], [/./, 0]]],
  [/^t-(przednia|tylna)-mozgu$|^t-laczaca-przednia$/, [[/^namiot/, 0], ['M', 1], ['!mozg', 0], [CZASZKA, .05], [SZYJA, .35]]],
  [/^t-(srodkowa-mozgu|naczyniowkowa)$/, [[/^namiot/, 0], ['M', 1], [CZASZKA, .05]]],
  [/^(t-podstawna|t-laczaca-tylna|t-(gorna|dolna-przednia|dolna-tylna)-mozdzku|t-blednika|gg-do-mostu|kolo-tetnicze-mozgu)$/, [[/^namiot/, 0], ['M', 1], [CZASZKA, .045], [SZYJA, .06], ['U', ['kg', 'klatka', 'brzuch', 'miednica', 'kd']], [/./, 0]]],
  [/^(t-rdzeniowa|gg-rdzeniowe|g-rdzeniowa)/, [['M', 1], [CZASZKA, .05], [KREGOSLUP, .10], [SZYJA, .05], [MOSTEK, .06], [NARZ, 0]]],
  [/^t-oczna$|srodkowa-siatkowki|^t-lzowa|rzeskowe|nadoczodolowa|^t-sitowa|powiekowe|nadbloczkowa|grzbietowa-nosa|oponowa-przednia|^gg-miesniowe$/, [['S', 0], ['T', .12], ['!oko', 0], ['M', 0], [/^(kosc-(czolowa|jarzmowa|nosowa|lzowa|ciemieniowa)|malzowina|zeby|zuchwa)/, .06], [/^(szczeka|kosc-(sitowa|klinowa|skroniowa|potyliczna|podniebienna)|lemiesz|malzowina)/, .07]]],
  [/^g-(miedzykomorowa-tylna|okalajaca)$/, [['T', .15], ['P', ['pien-plucny', 'luk-aorty']], ['U', ['brzuch', 'miednica', 'kd', 'kg', 'glowa']], ['M', 0], [/^(komory|przedsion|zyla-glowna)/, 1], [/^(kreg|krazki|zebro|lopatka)/, .04], [/./, 0]]],       // serce od tyłu i dołu: nic go nie zasłania
  [/wiencowa|miedzykomorowa|^aorta-wstepujaca$|^pien-plucny$/, [['T', .22], ['P', ['pien-plucny']], [MOSTEK, .05], [/^(watrob|zolad)/, .05]]],
  [/^t-plucna/, [['T', .3], [MOSTEK, .05], [/^(komory|przedsion)/, .22], [/^pluc/, .12]]],
  [/^aorta-piersiowa|^gg-(przelykowe|oskrzelowe|srodpiersiowe|osierdziowe)$|miedzyzebrow|podzebrow|przeponowe-gorne|grzbietowa$/, [[/^(serc|komory|przedsion|pien-pluc|zyla-glowna-g)/, .05]]],
  [/^luk-aorty$|^pien-ramienno/, [[/^(rekojesc|trzon-mostka|chrzastka-zebrowa-[123]$|obojczyk)/, .07]]],
  [/macicz|jajnik|pecherzow|pepkow|odbytnicza-srodkowa/, [['T', .5], ['U', ['kg']], [REKA, 0], [/^(kosc-krzyzowa|krazki-ledz|odbytn|okrezn|jelit)/, .09]]],
  [/^(aorta-brzuszna|tt-ledzwiowe|t-krzyzowa|t-nadnerczowa|t-nerkowa|t-jadrowa)/, [['U', ['kg']], [REKA, 0], [TRZEWIA, .04]]],
];
// ——— żyły ———
const SKLEPIENIE = /^kosc-(czolowa|ciemieniowa)/, PODSTAWA = /^kosc-(skroniowa|klinowa|potyliczna|sitowa)/, TWARZ = /^(szczeka|zeby|zuchwa|kosc-(jarzmowa|nosowa|lzowa|podniebienna)|malzowina|lemiesz|chrzastki?-nos)/;
const M_KG = /^(blona-przedr|dloniowy|dwuglowy-ram|glistowate-reki|kruczo|lokciowy|miedzykostne-(dlon|grzbietowe-reki)|nadgrzeb|naramienny|nawrotny|obly|odwodziciel-(dlugi|krotki)-kciuka|odwodziciel-palca-malego$|odwracacz|podgrzeb|podlopat|prostownik-(dlugi-kciuka|krotki-kciuka|lokciowy|palca|palcow|promien|wskaz)|przeciwst|przywodziciel-kciuka|ramienn|ramienno|troczek|trojglowy|zginacz-(dlugi-kciuka|gleboki|krotki-kciuka|krotki-palca-malego$|lokciowy|powierz|promien)|piersiowy)/;
const M_KD = /^(blizniaczy|brzuchaty|czworoboczny-(podeszwy|uda)|dwuglowy-uda|glistowate-stopy|gruszk|grzebien|krawiec|miedzykostne-(grzbietowe-stopy|podesz)|naprezacz-pow|obszerny|odwodziciel-(palca-malego-stopy|palucha)|pasmo|piszczelowy|plaszcz|podeszwowy|podkolanowy|polblon|polsci|posladkowy|prostownik-(dlugi|krotki)-(palcow|palucha)|prosty-uda|przywodziciel-(dlugi|krotki|najm|palucha|wielki)|sciegno-piet|smukly|strzalkowy|zaslaniacz|zginacz-(dlugi-palcow|dlugi-palucha|krotki-palca-malego-stopy|krotki-palcow|krotki-palucha)|wiezadlo-pach)/;
const M_SZYI = /^(mostkowo-obojczyk|mostkowo-gnyk|mostkowo-tarcz|lopatkowo-gnyk|tarczowo-gnyk|dwubrzusc|zuchwowo-gnyk|rylcowo-gnyk|zwacz|czworoboczny-zst|pochyly|dzwigacz-lop|platowaty-glowy|polkolcowy-glowy|slinianka-podz|chrzastka-(tarcz|piers)|pierscienno)/, M_TWARZY = /^(zwacz|policzk|skroniowy|chrzastki-nosa|dwubrzusc|mostkowo-obojczyk|zuchwowo-gnyk)/, M_TULOWIA = /^(piersiowy-wiekszy|skosny-zewn|prosty-brzucha|zebaty-przedni|kresa|wiezadlo-pach|najszerszy|naramienny)/;
// jak w SCENY, a do tego: 'W' – mięśnie, które na czas oglądania żyły skórnej kładą się pod nią ([wzór, krycie]), 'V' – kierunek patrzenia sceny, 'K' – najmniejszy kadr w mm, 'Z' – naczynia, które też mają być w kadrze, 'mozgL' – lewa półkula zdjęta
const SCENY_Z = [
  [/^z-(zatoka-strzalkowa-gorna|gorne-zyly-mozgu|srodkowa-powierzchowna-mozgu|splyw-zatok)$/, [['K', 215], [/^namiot/, 0], ['M', 1], [CZASZKA, .05], [TWARZ, .05], [SZYJA, .06]]],
  [/^z-(zatoka-(strzalkowa-dolna|prosta)|wielka-mozgu|gorne-mozdzku)$/, [['V', [84, 6]], ['K', 200], [/^namiot/, .35], ['M', 1], ['mozgL', 0], [KRESO, 1], [CZASZKA, .05], [TWARZ, .05], [SZYJA, .06]]],
  [/^z-wypustowa-(sutkowa|klykciowa)/, [['K', 175], ['S', 0], ['M', 0], [SKLEPIENIE, .045], [PODSTAWA, 1], [TWARZ, .10], [SZYJA, .10]]],
  [/^z-(zatok(?!a-wienc)|splot-podstawny|blednika|splot-(otworu-owal|t-szyjnej|kanalu-podj)|kanalika-slimaka)/, [['V', [180, 60]], ['K', 172], ['S', 0], ['M', 0], ['U', ['kg', 'klatka', 'brzuch', 'miednica', 'kd']], [SKLEPIENIE, .045], [PODSTAWA, 1], [TWARZ, .10], [SZYJA, .10], [/./, .03]]],       // otwarta czaszka: podstawa pełna, sklepienie jak szkło
  [/^z-(\w+-)+srodkoscia$|^z-wypustowa/, [['K', 200], ['M', 0], [CZASZKA, .30]]],
  [/^z-(oczna-dolna|srodkowa-siatkowki)/, [['V', [70, 14]], ['K', 92], ['S', 0], ['T', .14], ['!oko', 0], ['M', 0], ['U', ['kg', 'klatka', 'brzuch', 'miednica', 'kd']], [/^(prosty-boczny-oka|gruczol-lzowy|twardowka|naczyniowka)/, .22], [/^(rogowka|teczowka|soczewka|prosty-|skosny-|dzwigacz-powieki|nerw-wzrokowy|pierscien-sc)/, 1], [/^kosc-(czolowa|jarzmowa|skroniowa|ciemieniowa)/, .05], [/^(szczeka|kosc-(klinowa|sitowa|lzowa|nosowa))/, .8], [/./, .03]]],       // oczodół z boku, bez ściany bocznej
  [/^z-(oczna|sitowe|lzowa|nosowo-czolowa)/, [['V', [180, 66]], ['K', 104], ['S', 0], ['T', .14], ['!oko', 0], ['M', 0], ['U', ['kg', 'klatka', 'brzuch', 'miednica', 'kd']], [/^(prosty-gorny-oka|skosny-gorny-oka|dzwigacz-powieki)/, .2], [/^(twardowka|rogowka|teczowka|naczyniowka|soczewka|prosty-|skosny-|gruczol-lzowy|nerw-wzrokowy|pierscien-sc)/, 1], [SKLEPIENIE, .04], [/^(szczeka|kosc-(jarzmowa|klinowa|sitowa|lzowa|nosowa))/, 1], [/^kosc-(skroniowa|potyliczna)/, .35], [/./, .03]]],       // oczodół od góry, bez stropu
  [/^z-(sploty-kregowe-wewn|trzonow-kregow|rdzeniowe|gg-rdzeniowe|miedzykregowe)/, [['T', .3], ['M', 1], ['U', ['kg', 'kd', 'brzuch', 'miednica']], [KRESO, 0], [/^(mozdzek|most|srodmozg|namiot)/, 0], [CZASZKA, .05], [KREGOSLUP, .16], [SZYJA, .08], [MOSTEK, .05], [/^(lopatka|kosc-miedn)/, .08], [REKA, .1], [NARZ, 0]]],
  [/^z-(sploty-kregowe-zewn|splot-podpotyliczny|kregowa|szyjna-gleboka)/, [[/^(tchaw|krtan|chrzastka-(tarcz|piers)|przelyk)/, .1], [NARZ, 0]]],
  [/^z-(zatoka-wienc|srodkowa-serca|mala-serca|tylna-komory|skosna-przed)/, [['T', .12], ['U', ['brzuch', 'miednica', 'kd', 'kg', 'glowa']], ['M', 0], [/^(komory|przedsion|pien-pluc)/, 1], [/^(kreg|krazki|zebro|lopatka)/, .04], [/./, 0]]],
  [/^z-(wielka-serca|brzezna-lewa|przednie-serca|najmniejsze-serca)/, [['T', .16], [MOSTEK, .05], [/^(komory|przedsion|pien-pluc)/, 1], [/^(watrob|zolad|pluc)/, .03]]],
  [/^z-plucna/, [['T', .22], ['P', ['z-plucna-gorna-prawa', 'z-plucna-dolna-prawa', 'z-plucna-gorna-lewa', 'z-plucna-dolna-lewa']], ['U', ['kg', 'brzuch', 'miednica', 'kd']], ['K', 250], ['M', 0], [MOSTEK, .05], [/^(kreg|krazki|lopatka)/, .05], [REKA, 0], [/^(watrob|zolad|sledz|jelit|okrezn|krezk|dwunast|trzust|nerka|nadner|pecherz|tasmy|przelyk|przewod|moczow|odbyt|wyrost|nasien|prostat|praci|jadro|najadrz|cewk)/, 0], [/^komory/, .35], [/^przedsion/, 1], [/^pluc/, .22]]],
  [/^z-(nieparzysta|ledzwiowa-wst|miedzyzebrow|podzebrow|przelykowe|oskrzelowe|osierdziowe|srodpiersiowe|nk--)/, [[/^(komory|przedsion|pien-pluc)/, .05], [TRZEWIA, .04], [/^przepona/, .10]]],
  [/^z-(glowna-gorna|ramienno-glowowa|grasicze|rg--|tchawicze|tarczowe-najn|osierdziowo)/, [[/^(rekojesc|trzon-mostka|chrzastka-zebrowa-[123]$|obojczyk)/, .07]]],
  [/^z-(piersiowe-wewn|nabrzuszne-gorne|miesniowo-przep)/, [[/^(komory|przedsion|pien-pluc)/, .25]]],
  [/^z-(wrotna|krezkowa-(gorna|dolna)|sledzionowa)$/, [['Z', ['z-wrotna--g-prawa', 'z-watrobowe']], ['T', .45], ['P', ['z-watrobowe', 'z-glowna-dolna']], ['U', ['kg', 'kd', 'miednica']], [REKA, 0], [/^watrob/, 1.9], [/^(nerka|nadner)/, .35], [MOSTEK, .10], [/^(serc|komory|przedsion)/, .6]]],       // cały układ wrotny: kadr sięga wątroby, przez którą płynie krew
  [/^z-(wrotna|krezkowa|sledzionowa|zoladk|przedodzw|pecherzykowa|tdg|trzustkowo|km-g|sl--|jelita|kretniczo|wyrostka|okreznicza|esicze|odbytnicza-gorna)/, [['T', .45], ['P', ['z-watrobowe', 'z-glowna-dolna']], ['U', ['kg', 'kd', 'miednica']], [REKA, 0], [/^watrob/, 1.9], [/^(nerka|nadner)/, .35], [MOSTEK, .10], [/^(serc|komory|przedsion)/, .6]]],       // krążenie wrotne: szklista wątroba, widać żyły wątrobowe i ż. główną dolną
  [/^z-przypepkowe/, [['W', [[M_TULOWIA, .28]]], ['T', .45], [/^watrob/, .8]]],
  [/^z-watrobowe/, [['U', ['kg']], [REKA, 0], [/^watrob/, .62], [/^(zolad|jelit|okrezn|krezk|tasmy)/, .1], [MOSTEK, .12]]],
  [/^z-(maciczne|splot-(macicz|pochw|pecherz|stercz|odbytn|krzyz)|pecherzowe|odbytnicze-(srod|dolne)|krzyzow)/, [['T', .5], ['U', ['kg']], [REKA, 0], [/^(kosc-krzyzowa|krazki-ledz|okrezn|jelit)/, .10]]],
  [/^z-(jadrowa|splot-wicio)/, [['U', ['kg']], [REKA, 0], [TRZEWIA, .04]]],
  [/^z-(glowna-dolna|ledzwiowe|nerkowa|nadnerczowa|przeponowe)/, [['U', ['kg']], [REKA, 0], [TRZEWIA, .04]]],
  // żyły skórne: pod nimi mięśnie, dookoła szklista skóra
  [/^z-(odpromieniowa|posrodkowa|odlokciowa|luk-grzbietowy-srodrecza|siec-grzbietowa-reki|grzbietowe-(srodrecza|palcow-reki)|miedzyglowowe-reki)/, [['W', [[M_KG, 1]]], ['T', .4], [NARZ, 0]]],
  [/^z-(odpiszczelowa|odstrzalkowa|udowo-podkol|brzezna|siec-piet|luk-grzbietowy-stopy|grzbietowe-(srodstopia|palcow-stopy)|miedzyglowowe-stopy)/, [['W', [[M_KD, 1]]], ['T', .4], ['U', ['kg']], [REKA, 0], [NARZ, 0]]],
  [/^z-(nabrzuszna-powierz|okalajaca-biodro-pow|sromowe-zewn|grzbietowe-powierz)/, [['W', [[M_TULOWIA, 1], [M_KD, 1]]], ['T', .5], ['U', ['kg']], [REKA, 0]]],
  [/^z-(piersiowo-nabrz|zebrowo-pach|splot-otoczki|piersiowa-boczna)/, [['W', [[M_TULOWIA, 1], [M_KG, .5]]], ['T', .4]]],
  [/^z-(szyjna-(zewn|przed)|luk-zylny-szyi|uszna-tylna|potyliczna|nadlopatkowa|poprzeczne-szyi)/, [['W', [[M_SZYI, 1]]], ['T', .4]]],
  [/^z-(twarzowa|katowa|powiekowe|nosowe|wargowe|podbrodkowa|nadocz|nadblo|skroniowe-pow|skroniowa-sr|poprzeczna-tw|przeduszne|przyusznicze|gleboka-twarzy|zazuchwowa|podniebienna-z)/, [['W', [[M_TWARZY, 1]]], ['T', .4]]],
];
// tętnice kończyn: narządy tułowia tylko by przeszkadzały
const OKOLICE_SC = { kg: [['T', .5], [NARZ, 0]], kd: [['T', .5], ['U', ['kg']], [REKA, 0], [NARZ, 0]], miednica: [['T', .6], ['U', ['kg']], [REKA, 0]], brzuch: [['U', ['kg']], [REKA, 0]] };
// kości, w których po wyborze NIE robimy okna: naczynie prześwituje przez nie (rura w rury.js); okno zostaje w czaszce i kręgosłupie szyjnym, gdzie warstw jest wiele
const PRZESWIT = o => (o.g === 'kosc' || o.g === 'chrzastka') && o.mat !== 'zab' && !CZASZKA.test(o.id) && !SZYJA.test(o.id);
// tętnica → narząd, do którego dochodzi: po wyborze wyraźnieje (nadal lekko przejrzysty)
const NARZAD = [[/^z-(wrotna|watrobowe|przypep)/, /watrob/], [/^z-(tdg|trzustkowo|km-g|sl--)/, /trzust|dwunast/], [/^z-(zoladkowo-siec|zoladkowa|przedodzw)/, /zolad/], [/^z-splot-tarcz|^z-tarczow/, /tarczyc/], [/^z-splot-stercz/, /prostat/], [/^z-splot-pecherz/, /pecherz-m/], [/^z-splot-macicz|^z-maciczne/, /macic|jajowod/], [/^z-splot-pochw/, /pochw/], [/^z-splot-wicio/, /jadro|najadrz|jajnik/], [/sledzion|zoladkowe-krot/, /sledz/], [/watrobow/, /watrob/], [/pecherzykow/, /pecherzyk-z/], [/zoladkow/, /zolad/], [/trzustk|zoladkowo-dwun/, /trzust|dwunast/], [/krezkowa-gorna|jelita/, /jelit/], [/okrez|krezkowa-dolna|esicz/, /okrezn/], [/wyrostk/, /wyrost/], [/odbytn/, /odbyt/], [/nadnercz/, /nadnercz/], [/nerkow/, /nerka/], [/jadrow|dzwigacz/, /jadro|najadrz|jajnik/], [/^t-pecherzowa|gg-pecherz|pepkow/, /pecherz-m/], [/nasieniow|macicz/, /nasien|macic|jajowod/], [/pracia|cewk/, /praci|cewk/], [/tarczow/, /tarczyc/], [/przelyk/, /przelyk/], [/oskrzel/, /pluc|oskrz|tchaw/], [/grasic/, /grasic/], [/przepon/, /przepon/], [/^t-jezyk|grzbietowe-jez|gleboka-jez|podjezyk/, /jezyk|podjezyk/], [/krtan/, /krtan/]];
// narządy, których soczewka nie wycina: zostają bryłą (inaczej zamiast serca widać niezrozumiały prześwit)
const CALE = /^(komory|przedsion|pien-pluc|nerka|macica|szyjka-mac|jajnik|jajowod)/;
// w układzie oddechowym płuca, tchawica i krtań są bohaterami, reszta schodzi w tło
const KRYCIE_O = [[/^(tarczyca|grasica|przelyk)/, .05], [/^jezyk/, .30], [/^(slinianka|gruczol)/, .10], [/^pluc/, .30], [/^(tchaw|krta|oskrz|nalewk|naglosn)/, 1], [/serc|przedsion|komory|pien-pluc/, .10], [/^watrob/, .05], [/./, .03]];
const krycie = o => { if (o.g === 'mozg' || o.g === 'oko') return 1; for (const [w, k] of KRYCIE) if (w.test(o.id)) return k; return .5; };
/* bez wyboru w układzie oddechowym: szkielet głowy, szyi i klatki jest szklisty, żeby było widać drogi oddechowe; kończyny i miednica zostają pełne */
const SZKLO_O = [[/^(kosc-(czolowa|ciemieniowa|potyliczna|skroniowa|klinowa|sitowa|lzowa|nosowa|podniebienna|jarzmowa)|malzowina|lemiesz|szczeka|zeby|zuchwa)/, .13], [/^(zebro|chrzastka-zebr|rekojesc|trzon-mostka|wyrostek-miecz)/, .085], [/^(obojczyk|kosc-gnykowa)/, .30], [/^lopatka/, .22], [/^(kreg-c|krazki-sz)/, .30], [/^(kreg-th|krazki-pier)/, .38], [/^(kreg-l|krazki-l|kosc-krzyz)/, .34], [/^kosc-miedn/, .26], [/./, .30]];
/* sceny układu oddechowego (oprócz podanych w danych – pole sc): okolica drzewa → co robi reszta ciała; [z cięciem, bez cięcia] */
const SCENY_O = {
  nos: [[['M', 1], [/^(zuchwa|zeby)/, 1], [/^kreg-c/, 1], [/^krazki-sz/, 1], [CZASZKA, 1], [/^(kosc-gnykowa|jezyk)/, 1], [MOSTEK, .1], [NARZ, 0]], [['M', 0], [CZASZKA, .10], [TWARZ, .10], [SZYJA, .06], [MOSTEK, .06], [NARZ, 0], [/^(tarczyca|jezyk|slinian)/, 0]]],
  krtan: [[['M', 0], [/^(kosc-gnykowa|kreg-c|krazki-sz|jezyk|zuchwa)/, 1], [CZASZKA, .12], [/^zeby/, .5], [MOSTEK, .06], [/^tarczyca/, 1], [NARZ, 0]], [['M', 0], [/^kosc-gnykowa/, .55], [/^(kreg-c|krazki-sz)/, .10], [CZASZKA, .05], [/^(zuchwa|zeby)/, .05], [MOSTEK, .06], [NARZ, 0], [/^(tarczyca|jezyk|slinian)/, 0]]],
  klatka: [[['M', 0], [/^(kreg|krazki|zebro|chrzastka-zebr|rekojesc|trzon-mostka)/, 1], [/^(serc|komory|przedsion|pien-pluc|zyla)/, 1], [/^przepona/, 1], [/^(watrob|zolad|sledz)/, 1], [REKA, 0], [NARZ, 0], [/^(tarczyca|jezyk|slinian)/, 0]], [['M', 0], [/^(zebro|chrzastka-zebr|rekojesc|trzon-mostka|wyrostek-miecz)/, .055], [/^(kreg|krazki)/, .22], [/^(lopatka|obojczyk)/, .06], [REKA, 0], [/^(serc|komory|przedsion)/, .09], [NARZ, 0], [/^(tarczyca|jezyk|slinian)/, 0]]],
};
const FRAG = SOCZ_UNI + TNIJ_UNI + SOCZ_FUN, TNIJ = `if(uTnM>.5&&(vNt<.6||vNt>.7)&&dot(vPk,uTnK.xyz)+uTnK.w<0.)discard;`;
const SKORA = 'if(uTnM>.5&&dot(vPk,uTnK.xyz)+uTnK.w<0.)discard;' + `{float soB=uSkK.y*vSt.x;if(soB>.004){kolor=mix(kolor,oswietl(vec3(.60,.33,.235)*mix(.72,1.,vSw.x),N,V,vSw.x,vSw.y,.52,.035,vec3(.42,.07,.03),.30),min(1.,soB*1.6));alfa=max(alfa*uSkK.x,soB);}else alfa*=uSkK.x;}if(alfa<.004)discard;`;
const PELNE = `alfa=1.;`;
const START = `if(!gl_FrontFacing)discard;${TNIJ}float soT0=vNt>.5?1.:soczewka(vPk);if(vSt.x*soT0<${PROG})discard;`, START2 = TNIJ + `float soT=vNt>.5?1.:soczewka(vPk);if(vSt.x<.99)soT=mix(.40,1.,soT);if(vSt.x*soT>=${PROG}||vSt.x<.004)discard;`;       // odrzucanie na samym początku shadera, zanim policzy się materiał
const wstaw = (m, kod) => { m.fragmentShader = m.fragmentShader.replace('void main(){', 'void main(){' + kod); return m; };
const SZKLO = `float soW=alfa*(vSt.x>.99?mix(.17,1.,soT):soT);{float soF=1.-abs(dot(normalize(N),normalize(vPk)));float soG=uSzklo*(.05+.95*soF*soF*soF)*min(1.,alfa*3.);alfa=max(soW,max(soG*(1.-soW),0.));}if(alfa<.012)discard;`;
export class Cialo {
  constructor(socz, motyw) {
    this.socz = socz; this.pelne = new T.Scene(); this.szklo = new T.Scene(); this.skora = new T.Scene(); this.gleb = new T.Scene(); for (const s of [this.pelne, this.szklo, this.skora, this.gleb]) s.matrixWorldAutoUpdate = false;
    const w = a => ({ uniformy: socz.u, frag: FRAG, alfa: a }); this.M1 = materialy(T0, { motyw, wstawki: w(PELNE) }); this.M2 = materialy(T0, { motyw, wstawki: w(SZKLO), przezroczyste: true, tekstura: this.M1.wspolne && this.M1.wspolne.tSzum && this.M1.wspolne.tSzum.value }); this.uSk = { value: new T.Vector2(1, 0) }; this.M3 = materialy(T0, { motyw, wstawki: { uniformy: { uSkK: this.uSk, uTnK: socz.u.uTnK, uTnM: socz.u.uTnM }, frag: 'uniform vec2 uSkK;' + TNIJ_UNI, alfa: SKORA }, tekstura: this.M1.wspolne && this.M1.wspolne.tSzum && this.M1.wspolne.tSzum.value }); this.prz = new Przekroj(socz); this.prz.motyw(motyw, motyw, 0); this.paczki = []; this.war = { skora: 1, miesnie: 1, kosci: 1, narzady: 1, zyly: 0 }; this.gl = .75; this.plec = 'm'; this.mSk = 1; this.aSk = -1; this.trojkaty = 0; this.zenskie = new Set();
    this.matG = new T.RawShaderMaterial({ glslVersion: T.GLSL3, uniforms: { ...socz.u, uAl: { value: null }, uZ: { value: new T.Vector2(1, 2) } }, side: T.DoubleSide, vertexShader: `precision highp float;in vec3 position;in float aNr;uniform mat4 viewMatrix,projectionMatrix;uniform highp sampler2D uAl;out vec3 vPk;out float vA;out float vT;void main(){vec4 c=viewMatrix*vec4(position,1.);vPk=c.xyz;vec2 q=texelFetch(uAl,ivec2(int(aNr+.5),0),0).rg;vA=q.x;vT=q.y;gl_Position=vA<.6?vec4(2.,2.,2.,1.):projectionMatrix*c;}`,
      fragmentShader: `precision highp float;in vec3 vPk;in float vA;in float vT;out vec4 w;uniform vec2 uZ;${FRAG}void main(){if(vT<.5&&soczewka(vPk)<.5)discard;if(uTnM>.5&&(vT<.6||vT>.7)&&dot(vPk,uTnK.xyz)+uTnK.w<0.)discard;float z=clamp((-vPk.z-uZ.x)/(uZ.y-uZ.x),0.,.99999);vec3 e=fract(z*vec3(1.,255.,65025.));e-=e.yzz*vec3(1./255.,1./255.,0.);w=vec4(e,1.);}` });
  }
  /** paczka układu oddechowego: materiał i barwa z grupy barwy (bary: 'id|strona' → grupa), krycie podaje silnik (celO) */
  dodajOdd(d, nazwa, bary) {
    const zn = m => ({ chrzastka: 'chrzastka', miesien: 'miesien', kosc: 'kosc', wiezadlo: 'wiezadlo', sciegno: 'wiezadlo', blona: 'blona', przewod: 'jama', jama: 'jama', obszar: 'obszar', gruczol: 'gruczol', pluco: 'plat1' })[m] || 'sluzowka';
    for (const o of d.obiekty) { o.odd = true; o.wpis = bary.has(o.id + '|' + o.str); o.bar = bary.get(o.id + '|' + o.str) || zn(o.mat); if (!BARWY_O[o.bar]) o.bar = 'sluzowka'; if (o.mat === 'gruczol' && o.bar === 'sluzowka') o.bar = 'gruczol'; const wl = d.wl && o.mat === 'miesien'; o.mat = o.bar === 'kosc' ? 'kosc' : o.bar === 'miesien' && wl ? 'miesien' : 'narzad'; o.krO = 0; }
    const p = this.dodaj(d, nazwa); p.odd = true; p.poz = p.d.geo.attributes.position.array; p.idx = p.d.geo.index.array; this.barwyO(...(this.mO || ['noc', 'noc', 0])); return p;
  }
  barwyO(a, b = a, t = 0) { const zm = !this.mO || (this.mO[2] < .5 ? this.mO[0] : this.mO[1]) !== (t < .5 ? a : b); this.mO = t < .5 ? [a, b, t] : [b, b, 0]; if (zm && this.ukl === 'o') this.przelicz(); this.prz.motyw(a, b, t); const q = m => (m === 'noc' ? 0 : 1), hx = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)); for (const p of this.paczki) if (p.d.obiekty[0] && p.d.obiekty[0].odd) { const D = p.s1.dane, n = p.d.obiekty.length; p.d.obiekty.forEach((o, i) => { const B = BARWY_O[o.bar], x = hx(B[q(a)]), y = hx(B[q(b)]), j = 4 * (n + i); for (let k = 0; k < 3; k++) D[j + k] = Math.round(x[k] + (y[k] - x[k]) * t); D[j + 3] = B[2]; }); p.s1.odswiez(); } }
  /** krycie i rozjaśnienie bryły układu oddechowego */
  celO(p, i, kr, bl = 0) { const o = p.d.obiekty[i]; if (o.krO !== kr) { o.krO = kr; p.cel[i] = this.waga(o); this.zmiana = true; } if (o.blO !== bl) { o.blO = bl; p.s1.ustaw(i, { blask: bl }); p.s1.odswiez(); this.zmiana = true; } }
  /** scena układu oddechowego: s = {tnij, szklo, ukryj, pokaz, widok, mm} z danych; okol = okolica drzewa */
  scenaO(klucz, s, str, okol) {
    if (klucz === (this.scK || null)) return; this.scK = klucz; this.scNr = (this.scNr || 0) + 1; this.mozg = false; this.tlumK = 1; this.bezSocz = true; this.szkloPod = false; this.tloN = this.bezOk = this.kadrZ = this.widokSc = null; this.kadrMin = 0; this.sc = null;
    if (klucz) { const t = !!(s && s.tnij), wz = L => new RegExp('^(' + [].concat(L).map(x => String(x).replace(/[^\w-]/g, '')).join('|') + ')'), reg = []; if (s && s.ukryj && s.ukryj.length) reg.push([wz(s.ukryj), 0]); if (s && s.szklo && s.szklo.length) reg.push([wz(s.szklo), .09]); reg.push(...SCENY_O[okol === 'nos' || okol === 'krtan' ? okol : 'klatka'][t ? 0 : 1]); this.sc = { reg, str: str || 'S', W: null }; this.mozg = reg.some(q => q[0] === 'M' && q[1]); if (s && s.mm) this.kadrMin = s.mm; if (s && s.widok) this.widokSc = [s.widok[0], s.widok[1]]; } this.przelicz();
  }
  dodaj(d, nazwa) {
    const geo = d.geo = geometria(T0, d); { const Z = geo.attributes.aSw; if (Z) for (const o of d.obiekty) if (o.id === 'skora-krocze' && o.plec === 'k') for (let v = o.w[0]; v < o.w[0] + o.w[1]; v++) { Z.array[4 * v] += (236 - Z.array[4 * v]) * .85; Z.array[4 * v + 1] += (150 - Z.array[4 * v + 1]) * .6; Z.array[4 * v + 2] = 128; } }       // cień policzony jak dla innego kształtu – wyrównany
    const maty = geo.userData.maty, skor = new Set(d.obiekty.filter(o => o.g === 'skora').map(o => o.mat)), nowa = (g, m, gr) => { const h = new T.BufferGeometry(); for (const a in g.attributes) h.setAttribute(a, g.attributes[a]); h.setIndex(g.index); h.groups = gr; h.boundingSphere = new T.Sphere(new T.Vector3(0, -90, 780), 1400); const s = new T.Mesh(h, m); s.frustumCulled = false; s.matrixAutoUpdate = false; return s; };
    const gr = geo.groups.map(g => ({ ...g })), L1 = this.M1.lista(d), L2 = this.M2.lista(d); for (const m of L1) { wstaw(m, START); if (m.side === T.FrontSide) m.fragmentShader = m.fragmentShader.replace('if(!gl_FrontFacing)discard;', ''); } for (const m of L2) { wstaw(m, START2); m.transparent = true; m.depthWrite = false; m.side = T.FrontSide; } const p = { d, nazwa, wiek: 0, s1: this.M1.stan(d), s2: this.M2.stan(d), alfa: new Float32Array(d.obiekty.length).fill(-1), cel: new Float32Array(d.obiekty.length), kula: d.obiekty.map(o => o.b), mi: d.obiekty.map(o => maty.indexOf(o.mat)), sk: d.obiekty.map(o => o.g === 'skora') };
    p.siat = nowa(geo, L1, []); this.pelne.add(p.siat);
    const gs = gr.filter(g => skor.has(maty[g.materialIndex])); if (gs.length) { const L3 = this.M3.lista(d); for (const g of gs) { const m = L3[g.materialIndex]; m.polygonOffset = true; } this.matSk = gs.map(g => L3[g.materialIndex]); this.M3.stan(d); p.s3 = this.M3.stan(d); p.sko = nowa(geo, L3, gs); this.skora.add(p.sko); p.sko0 = nowa(geo, L3, gs); p.sko0.renderOrder = -1; p.sko0.onBeforeRender = (r, s, c, g, m) => { m.colorWrite = false; m.depthWrite = true; }; p.sko.onBeforeRender = (r, s, c, g, m) => { m.colorWrite = true; m.depthWrite = false; m.depthFunc = T.LessEqualDepth; }; this.skora.add(p.sko0); this.sko0 = p.sko0; for (const g of gs) { const m = L3[g.materialIndex]; m.transparent = true; m.depthWrite = false; } }
    // szkło w klasach krycia: mocniejsze (0,1), słabsze (2,3) – najpierw sama głębia najbliższej powierzchni, potem kolor; ledwie widoczne błony (4) bez głębi, żeby niczego nie zasłaniały
    const sama = (r, q, c, g, m) => { m.colorWrite = false; m.depthWrite = true; }, barwa = (r, q, c, g, m) => { m.colorWrite = true; m.depthWrite = false; m.depthFunc = T.LessEqualDepth; };
    p.sz = [0, 1, 2, 3, 4].map(i => { const m = nowa(geo, L2, []); m.renderOrder = i + 1; m.onBeforeRender = i === 0 || i === 2 ? sama : barwa; this.szklo.add(m); return m; });
    const nt = d.obiekty.map(o => o.odd || o.g === 'mozg' || o.g === 'oko' || CALE.test(o.id)), al = p.al = new T.DataTexture(new Uint8Array(2 * d.obiekty.length), d.obiekty.length, 1, T.RGFormat); al.unpackAlignment = 1; p.nt = nt; nt.forEach((x, i) => { al.image.data[2 * i + 1] = x ? 255 : 0; p.s1.ustaw(i, { nt: x }); p.s2.ustaw(i, { nt: x }); }); p.s1.odswiez(); p.s2.odswiez(); al.needsUpdate = true; const g2 = new T.BufferGeometry(); g2.setAttribute('position', geo.attributes.position); g2.setAttribute('aNr', new T.BufferAttribute(d.nr, 1)); g2.setIndex(geo.index); g2.groups = []; const s = new T.Mesh(g2, [this.matG]); s.frustumCulled = false; s.matrixAutoUpdate = false; s.onBeforeRender = () => { this.matG.uniforms.uAl.value = al; this.matG.uniformsNeedUpdate = true; }; this.gleb.add(s); p.sg = s;
    this.prz.dodaj(p, geo, d.nr); this.trojkaty += d.idx.length / 3; for (const o of d.obiekty) if (o.plec === 'k') this.zenskie.add(o.id); this.paczki.push(p); if (this.kc) { this.kc = false; this.kosciCale(true); } d.poz = d.nor = d.ao = null; this.przelicz(); return p;
  }
  /** układ na człowieku: t | z | o; pien = pień płucny narysowany jako naczynie (narząd się chowa) */
  uklad(k, pien, zgg) { this.ukl = k; this.bezPnia = !!pien; this.bezZgg = !!zgg; for (const p of this.paczki) for (const o of p.d.obiekty) o.kr = undefined; this.przelicz(); }
  /** docelowa krycie każdego obiektu z suwaka głębokości i warstw */
  waga(o) { if (o.odd) return this.ukl === 'o' ? o.krO : 0; let q = this.waga0(o); if (this.ukl === 'o' && q) { const m = this.sc ? this.zasada(o) : null; if (m == null && (o.g === 'kosc' || o.g === 'chrzastka')) { const z = SZKLO_O.find(([w]) => w.test(o.id)); if (z) q *= Math.min(1, z[1] * (this.mO && this.mO[2] < .5 && this.mO[0] === 'dzien' ? 1.7 : 1)); } } if (this.sc && this.sc.W && (o.g === 'miesien' || o.g === 'sciegno' || o.g === 'chrzastka' && o.gleb < 2) && q < 1 && this.gl <= .97) for (const [w, k] of this.sc.W) if (w.test(o.id)) { q = Math.max(q, k); break; } if (!this.sc || !q) return q; const m = this.zasada(o); return m === 'w' ? Math.max(q, .5) : m == null ? q : q * m; }
  /** mnożnik krycia obiektu w scenie wybranej tętnicy; null = bez zmian */
  zasada(o) {
    if (o.mnN === this.scNr) return o.mn; o.mnN = this.scNr; const { reg, str } = this.sc; let w = null;
    for (const [k, v] of reg) { if (k === 'T' || k === 'S' || k === 'P' || k === 'U' || k === 'W' || k === 'K' || k === 'Z' || k === 'V') continue; if (k === '!oko') { if (o.g === 'oko' && o.str !== 'S' && str !== 'S' && o.str !== str) { w = v; break; } continue; } if (k === 'M') { if (o.g === 'mozg') w = v; } else if (k === 'mozgL') { if (o.g === 'mozg' && o.str === 'L') { w = v; break; } } else if (k === '!mozg') { if (o.g === 'mozg' && o.str !== 'S' && str !== 'S' && o.str !== str) { w = v; break; } } else if ((k.mozg ? o.g === 'mozg' : o.g !== 'mozg' || o.id[0] === 'n') && k.test(o.id)) { w = v; break; } }
    return o.mn = w;
  }
  waga0(o) {
    if (this.dubO && this.ukl === 'o' && this.dubO.test(o.id)) return 0;       // to samo rysuje paczka układu oddechowego
    if (this.bezPnia && o.id === 'pien-plucny') return 0;       // pień płucny rysują naczynia
    if (this.bezZgg && o.id === 'zyla-glowna-gorna') return 0;       // tak samo ż. główna górna w układzie żył
    const g = this.gl, w = this.war, mp = 1 - sm(.27, .48, g), mg = 1 - sm(.52, .73, g), ko = 1 - sm(.77, .98, g);
    const k = this.plec === 'k'; if ((o.plec && o.plec !== this.plec) || (k && o.plec !== 'k' && o.g !== 'zenskie' && (this.zenskie.has(o.id) || MESKIE.test(o.id)))) return 0;       // narządy, które kobieta ma w innym kształcie, zastępuje jej wersja
    switch (o.g) {
      case 'skora': return w.skora; case 'miesien': case 'sciegno': return (o.gleb > 1 ? mg : mp) * w.miesnie; case 'chrzastka': if (o.gleb < 2) return mp * w.miesnie; case 'kosc': return ko * w.kosci;       // małżowina i chrząstki nosa schodzą razem z mięśniami
      case 'oko': return Math.min(1, w.narzady) * ko * (this.oczy || w.narzady > 1 ? 1 : 1 - sm(.04, .22, g));       // czaszka i mięśnie bez „patrzących” oczu
      case 'zyla': return ko * (w.zyly || 0); case 'zenskie': if (this.plec !== 'k') return 0; default: { let b = o.kr; if (b == null) { const u = this.ukl === 'o' && KRYCIE_O.find(([w]) => w.test(o.id)); b = o.kr = u ? u[1] : krycie(o); } const n = w.narzady; if (b < .5 && this.wazny && this.wazny.test(o.id)) b = .5; return ko * (n <= 1 ? n * b : b + (Math.min(2, n) - 1) * (1 - b)); }
    }
  }
  // zasady liczbowe: T – jak mocno przygasają obce naczynia, S: 0 – bez soczewki, P – naczynia zostawione półprzezroczyste w tle sceny, U – okolice, których naczynia na ten czas znikają
  /** scena wybranej tętnicy: odsłonięte mózgowie, szklista klatka przy sercu itd. (SCENY) */
  scena(id, str, okol) { const p = id && ((/^z-/.test(id) ? SCENY_Z : SCENY).find(([t]) => t.test(id)) || (OKOLICE_SC[okol] && [null, OKOLICE_SC[okol]])), k = p ? id + str : null; if (k === (this.scK || null)) return; this.scK = k; this.scNr = (this.scNr || 0) + 1; { const m = p && p[1].find(q => q[0] === 'W'); this.sc = p ? { reg: p[1], str, W: m ? m[1] : null } : null; } this.mozg = !!(p && p[1].some(q => q[0] === 'M')); const t = p && p[1].find(q => q[0] === 'T'); this.tlumK = t ? t[1] : 1; this.bezSocz = !!(p && p[1].some(q => q[0] === 'S')); this.szkloPod = !!(p && p[1].some(q => q[0].test && q[1] > 1.5));       /* wyraźna szklista wątroba pod napisami: w dzień napisy na jasnych tabliczkach */ const w = p && p[1].find(q => q[0] === 'P'); this.tloN = w ? w[1] : null; const b = p && p[1].find(q => q[0] === 'U'); this.bezOk = b ? b[1] : null; const q = p && p[1].find(q => q[0] === 'K'); this.kadrMin = q ? q[1] : 0; const z = p && p[1].find(q => q[0] === 'Z'); this.kadrZ = z ? z[1] : null; const v = p && p[1].find(q => q[0] === 'V'); this.widokSc = v ? [str === 'P' && v[1][0] % 180 ? -v[1][0] : v[1][0], v[1][1]] : null; this.przelicz(); }
  /** chwilowe rozjaśnienie narządu, przez który przepływa krew (wzór na id, siła 0–1); null = zgaś */
  blask(w, k = 0) {
    if (!w) { if (!this.bly) return; for (const [p, i] of this.bly.values()) { p.s1.ustaw(i, { blask: 0 }); p.s2.ustaw(i, { blask: 0, alfa: Math.max(0, p.alfa[i]) }); p.s1.odswiez(); p.s2.odswiez(); } this.bly = null; return; }
    if (!this.bly) this.bly = new Map(); for (const p of this.paczki) { let z = false; p.d.obiekty.forEach((o, i) => { if (!w.test(o.id)) return; const n = p.nazwa + i; if (!this.bly.has(n) && k < .01) return; this.bly.set(n, [p, i]); const a = Math.max(0, p.alfa[i]); p.s1.ustaw(i, { blask: k }); p.s2.ustaw(i, a > .02 && a < .95 ? { blask: k, alfa: Math.min(.92, a + .42 * k) } : { blask: k }); z = true; /* szklisty narząd na chwilę gęstnieje */ }); if (z) { p.s1.odswiez(); p.s2.odswiez(); } }
  }
  /** kości bez okna soczewki (po wyborze tętnicy) */
  kosciCale(x) { if (x === !!this.kc) return; this.kc = x; for (const p of this.paczki) { p.d.obiekty.forEach((o, i) => { if (!PRZESWIT(o)) return; p.al.image.data[2 * i + 1] = x ? 255 : 0; p.s1.ustaw(i, { nt: x }); p.s2.ustaw(i, { nt: x }); }); p.s1.odswiez(); p.s2.odswiez(); p.al.needsUpdate = true; } }
  /** wybrana tętnica (id) albo null: jej narząd wyraźniejszy */
  narzadDla(id) { const p = id && NARZAD.find(([t]) => t.test(id)), w = p ? p[1] : null; if (w !== (this.wazny || null)) { this.wazny = w; this.przelicz(); } }
  przelicz() { for (const p of this.paczki) p.d.obiekty.forEach((o, i) => { p.cel[i] = this.waga(o); }); this.zmiana = true; }
  krok(dt, od_razu) {
    if (!this.zmiana) return false; const q = od_razu ? 1 : 1 - Math.exp(-dt / 95); let r = false;
    for (const p of this.paczki) { let z = false; if (p.gotowe) p.wiek += dt; else if (!od_razu) { r = true; continue; } for (let i = 0; i < p.cel.length; i++) { let a = p.alfa[i]; const c = p.cel[i]; if (a === c) continue; if (a < 0) a = 0; a += (c - a) * (p.wiek < 900 ? Math.min(q, dt / 420) : q); if (Math.abs(c - a) < .004) a = c; else r = true; p.alfa[i] = a; z = true; p.s1.ustaw(i, { alfa: a }); p.s2.ustaw(i, { alfa: a }); if (p.s3) p.s3.ustaw(i, { alfa: a }); p.al.image.data[2 * i] = Math.round(a * 255); }
      if (z) { p.s1.odswiez(); p.s2.odswiez(); if (p.s3) p.s3.odswiez(); p.al.needsUpdate = true; } }
    this.zmiana = r; return true;
  }
  /** obiekty do przebiegu szklanego: półprzezroczyste oraz te, w które wchodzi soczewka */
  odsiej(K, fr) {
    const L = this.socz.lista, S = [], o3 = [], kr = L.length > 40 ? Math.ceil(L.length / 40) : 1; if (this.socz.sila > .002) for (let i = 0; i < L.length; i += kr) { const k = L[i]; if (k.sila < .002) continue; K.rzut(k.x, k.y, k.z, o3); S.push([o3[0], o3[1], k.R + (kr > 1 ? k.R * .5 : 0), o3[2] + 4]); }
    const kula = new T.Sphere(), otw = this.socz.sila > .002 || this.waga({ g: 'kosc' }) < .996; let ile = 0;
    for (const p of this.paczki) { if (!p.gotowe) { p.siat.visible = p.sg.visible = false; for (const m of p.sz) m.visible = false; if (p.sko) p.sko.visible = false; continue; } if (p.sko) p.sko.visible = true;
      const kl = [[], [], []], P = []; const odst = 0;
      for (let i = 0; i < p.alfa.length; i++) { const a = p.alfa[i]; if (a < .004 || p.sk[i]) continue; const b = p.kula[i], ob = p.d.obiekty[i]; kula.center.set(b[0], b[1], b[2]); kula.radius = b[3]; const wid = fr.intersectsSphere(kula);
        if (a >= .996 && wid && (otw || this.mozg || ob.g !== 'mozg')) { const l = P[P.length - 1], prz = l ? ob.t[0] - l.start - l.count : 0; if (l && prz >= 0 && prz <= odst && l.materialIndex === p.mi[i]) l.count = ob.t[0] + ob.t[1] - l.start; else P.push({ start: ob.t[0], count: ob.t[1], materialIndex: p.mi[i] }); }
        if (!wid) continue; let t = a < .996; if (!t && S.length) { K.rzut(b[0], b[1], b[2], o3); const r = b[3] * K.f / Math.max(1, o3[2]), z = o3[2] - b[3]; for (const s of S) if (z < s[3] && Math.hypot(o3[0] - s[0], o3[1] - s[1]) < r + s[2]) { t = true; break; } }
        if (!t) continue; const o = ob, G = kl[a < .06 ? 2 : a < .25 ? 1 : 0], l = G[G.length - 1]; if (l && l.start + l.count === o.t[0] && l.materialIndex === p.mi[i]) l.count += o.t[1]; else G.push({ start: o.t[0], count: o.t[1], materialIndex: p.mi[i] }); }
      p.siat.geometry.groups = P; p.siat.visible = P.length > 0; p.sg.geometry.groups = P.map(g => ({ start: g.start, count: g.count, materialIndex: 0 })); p.sg.visible = P.length > 0; p.sz.forEach((m, i) => { const G = kl[i >> 1]; m.geometry.groups = G; m.visible = G.length > 0; ile += G.length; }); }
    this.jestSzklo = ile > 0; if (this.sko0) { this.sko0.visible = this.uSk.value.y > .004; const n = K.near, f = K.far, j = -6 * n * f / ((f - n) * K.D * K.D) * 16777216; for (const m of this.matSk) { m.polygonOffsetUnits = this.sko0.visible ? j : 0; m.polygonOffsetFactor = 0; } }
  }
  motyw(...w) { this.barwyO(...w); this.M1.motyw(...w); this.M2.motyw(...w); this.M3.motyw(...w); }
  zwolnij() { for (const s of [this.pelne, this.szklo, this.skora, this.gleb]) s.traverse(o => { if (o.geometry) o.geometry.dispose(); if (o.material) for (const m of [].concat(o.material)) m.dispose(); }); this.prz.zwolnij(); for (const p of this.paczki) { p.al.dispose(); p.d.geo.dispose(); } this.matG.dispose(); }
}
export { rozpakuj };
/** Mapa głębi ciała dla procesora: trafianie, podpisy, oś obrotu. Liczona po zatrzymaniu kamery, w małej rozdzielczości. */
export class Glebia {
  constructor() { this.rt = new T.WebGLRenderTarget(4, 4, { minFilter: T.NearestFilter, magFilter: T.NearestFilter, depthBuffer: true, generateMipmaps: false }); this.w = this.h = 0; this.nr = 0; }
  rozmiar(W, H) { const k = Math.min(1, 300 / Math.max(W, H)); this.w = Math.max(8, Math.round(W * k)); this.h = Math.max(8, Math.round(H * k)); this.rt.setSize(this.w, this.h); this.buf = new Uint8Array(this.w * this.h * 4); this.jest = false; }
  async licz(ren, C, K, S) {
    const nr = ++this.nr, z = [Math.max(K.near, K.D - 1300), K.D + 1300], E = S.u.uSoczE.value.clone(); C.matG.uniforms.uZ.value.set(z[0], z[1]); S.u.uSoczE.value.set(this.w, this.h); const c = ren.getClearColor(new T.Color()), a = ren.getClearAlpha(); ren.setRenderTarget(this.rt); ren.setClearColor(0, 0); ren.clear(); ren.render(C.gleb, K.kam); ren.setRenderTarget(null); ren.setClearColor(c, a); S.u.uSoczE.value.copy(E);
    const b = new Uint8Array(this.buf.length); try { await ren.readRenderTargetPixelsAsync(this.rt, 0, 0, this.w, this.h, b); } catch { return false; }
    if (nr !== this.nr) return false; this.buf = b; this.z = z; this.W = K.W; this.H = K.H; this.jest = true; return true;
  }
  /** głębokość ciała (mm od kamery) pod punktem ekranu z chwili ostatniego pomiaru; Infinity = tło */
  w_(x, y) { if (!this.jest) return Infinity; const i = Math.floor(x / this.W * this.w), j = this.h - 1 - Math.floor(y / this.H * this.h); if (i < 0 || j < 0 || i >= this.w || j >= this.h) return Infinity; const q = (j * this.w + i) * 4, b = this.buf; if (!b[q + 3]) return Infinity; return this.z[0] + (b[q] / 255 + b[q + 1] / 65025 + b[q + 2] / 16581375) * (this.z[1] - this.z[0]); }
  zwolnij() { this.rt.dispose(); }
}
