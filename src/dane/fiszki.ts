/*
 * Fiszki z pytaniami (Junqueira) — metadane pisane ręcznie.
 *
 * Same karty są w pliku fiszki-karty.ts, który generuje skrypt `npm run fiszki:import`
 * (skrypty/importuj-fiszki.mjs) z plików cards*.js. Tutaj jest to, czego w tamtych plikach
 * nie ma: tytuły rozdziałów, podział na kolokwia i podpisy poziomów. Skrypt importu czyta ten
 * plik (dlatego bez importów i tylko z typami, które da się po prostu wymazać), żeby odrzucić
 * karty z nieznanych rozdziałów.
 *
 * Każdy rozdział to osobna talia. Rozdział bez kart nigdzie się nie pokazuje, więc można go
 * wpisać z wyprzedzeniem. Rozdziały, których nie ma w żadnym kolokwium, same trafiają do części
 * „Pozostałe rozdziały”, ułożone według numerów.
 *
 * ŻEBY PRZENIEŚĆ ROZDZIAŁ DO KOLOKWIUM: dopisz jego id do listy `talie` tego kolokwium
 * w KOLOKWIA (albo dodaj tam nowe kolokwium). Nic więcej nie trzeba zmieniać.
 *
 * Ile poziomów ma rozdział, wynika z danych: każdy kod poziomu, który występuje w kartach
 * talii, staje się jednym poziomem. Kody idą rosnąco, od ogółu do szczegółu; kod 0 (brak pola)
 * to rozdział bez poziomów. Tytuły i opisy poziomów są w OPISY_POZIOMOW_TALII.
 */

/** Karta tak, jak zapisuje ją plik wygenerowany: [klucz, rozdział, temat, pytanie, odpowiedź, poziom, kliniczna]. */
export type SurowaKarta = readonly [
  klucz: number,
  rozdzial: number,
  temat: string,
  pytanie: string,
  odpowiedz: string,
  poziom: number,
  kliniczna: 0 | 1,
];

export type TaliaRozdzialu = {
  /** Identyfikator talii; trafia do adresu (#/fiszki/rozdz-12) i do zapisu postępu. Nie zmieniać. */
  id: string;
  /** Rozdział Junqueiry, z którego są karty (lista, bo tak czyta ją skrypt importu). */
  rozdzialy: [number];
  /** Krótki opis źródła: „Rozdz. 12”. */
  etykieta: string;
  tytul: string;
};

export type Kolokwium = {
  /** Trafia do adresu nauki całego kolokwium (#/fiszki/kol-3). Nie zmieniać. */
  id: string;
  /** „Kolokwium 1”. */
  nazwa: string;
  temat: string;
  /** Rozdziały (id z TALIE_ROZDZIALOW) w kolejności nauki. */
  talie: string[];
};

const rozdzial = (nr: number, tytul: string): TaliaRozdzialu => ({
  id: `rozdz-${nr}`,
  rozdzialy: [nr],
  etykieta: `Rozdz. ${nr}`,
  tytul,
});

/** Wszystkie rozdziały podręcznika, według numerów. */
export const TALIE_ROZDZIALOW: TaliaRozdzialu[] = [
  rozdzial(1, 'Histologia i jej metody badawcze'),
  rozdzial(2, 'Cytoplazma'),
  rozdzial(3, 'Jądro'),
  rozdzial(4, 'Tkanka nabłonkowa'),
  rozdzial(5, 'Tkanka łączna'),
  rozdzial(6, 'Tkanka tłuszczowa'),
  rozdzial(7, 'Chrząstka'),
  rozdzial(8, 'Kości'),
  rozdzial(9, 'Tkanka nerwowa i układ nerwowy'),
  rozdzial(10, 'Tkanka mięśniowa'),
  rozdzial(11, 'Układ krążenia'),
  rozdzial(12, 'Krew'),
  rozdzial(13, 'Hemopoeza'),
  rozdzial(14, 'Układ odpornościowy i narządy limfatyczne'),
  rozdzial(15, 'Przewód pokarmowy'),
  rozdzial(16, 'Narządy związane z przewodem pokarmowym'),
  rozdzial(17, 'Układ oddechowy'),
  rozdzial(18, 'Skóra'),
  rozdzial(19, 'Układ moczowy'),
  rozdzial(20, 'Gruczoły wewnątrzwydzielnicze'),
  rozdzial(21, 'Męski układ rozrodczy'),
  rozdzial(22, 'Żeński układ rozrodczy'),
  rozdzial(23, 'Oko i ucho: specjalne narządy zmysłów'),
];

/** Kolokwia i ich rozdziały. Kolokwium, którego rozdziały nie mają jeszcze kart, pokazuje „Brak fiszek”. */
export const KOLOKWIA: Kolokwium[] = [
  { id: 'kol-1', nazwa: 'Kolokwium 1', temat: 'Cytologia', talie: ['rozdz-2', 'rozdz-3'] },
  { id: 'kol-2', nazwa: 'Kolokwium 2', temat: 'Nabłonki', talie: ['rozdz-4'] },
  { id: 'kol-3', nazwa: 'Kolokwium 3', temat: 'Tkanka łączna i tłuszczowa', talie: ['rozdz-5', 'rozdz-6'] },
  { id: 'kol-4', nazwa: 'Kolokwium 4', temat: 'Chrząstka i kości', talie: ['rozdz-7', 'rozdz-8'] },
  { id: 'kol-5', nazwa: 'Kolokwium 5', temat: 'Tkanka mięśniowa', talie: ['rozdz-10'] },
  { id: 'kol-6', nazwa: 'Kolokwium 6', temat: 'Układ krążenia', talie: ['rozdz-11'] },
  { id: 'kol-7', nazwa: 'Kolokwium 7', temat: 'Układ odpornościowy', talie: ['rozdz-14'] },
  { id: 'kol-8', nazwa: 'Kolokwium 8', temat: 'Układ nerwowy, oko i ucho', talie: ['rozdz-9', 'rozdz-23'] },
];

/**
 * Stare identyfikatory talii, które mogą jeszcze być w zakładkach albo w zapisanym postępie.
 * Cytologia była kiedyś jedną talią z rozdziałów 2 i 3; to samo jest teraz całym Kolokwium 1.
 */
export const DAWNE_TALIE: Record<string, string> = { 'rozdz-2-3': 'kol-1' };

/** Kod karty bez poziomu (plik bez pola „poziom”). */
export const KOD_BEZ_POZIOMU = 0;

/** Podpis poziomu na stronie rozdziału: tytuł (2–5 słów) i jedno zdanie, co w nim jest. */
export type OpisPoziomu = { tytul: string; opis?: string };

/** Tytuły i opisy poziomów, od ogółu do szczegółu (id talii → kod poziomu → podpis). Bez wpisu: sam „Poziom N”. */
export const OPISY_POZIOMOW_TALII: Record<string, Record<number, OpisPoziomu>> = {
  'rozdz-1': {
    1: { tytul: 'Podsumowanie', opis: 'Najważniejsze fakty z podsumowania rozdziału i pojęcia na start.' },
    2: { tytul: 'Barwienia i mikroskopy', opis: 'Skąd biorą się kolory, jakie są rodzaje mikroskopów i jak nie dać się zmylić obrazowi.' },
    3: { tytul: 'Szukanie konkretnej cząsteczki', opis: 'Metody specjalne i ich użycie w badaniach oraz przy rozpoznawaniu chorób.' },
    4: { tytul: 'Skrawek i barwniki dokładnie', opis: 'Utrwalacze, parafina, żywice i barwienia, łącznie z liczbami i kolejnością kroków.' },
    5: { tytul: 'Mikroskopy bez tajemnic', opis: 'Co w każdym mikroskopie świeci, co skupia wiązkę i co naprawdę widać.' },
    6: { tytul: 'Metody molekularne i hodowle', opis: 'Znakowanie izotopami, enzymami, przeciwciałami i sondami krok po kroku.' },
  },
  'rozdz-2': {
    1: { tytul: 'Komórka z lotu ptaka', opis: 'Z jakich części składa się komórka i do czego każda z nich służy.' },
    2: { tytul: 'Budowa i wygląd części', opis: 'Jak zbudowane są błona, organella i cytoszkielet oraz jak je rozpoznać pod mikroskopem.' },
    3: { tytul: 'Komórka w ruchu', opis: 'Jak komórka pobiera i wydziela substancje, odbiera sygnały, rozsyła białka i wytwarza energię.' },
    4: { tytul: 'Kontrola, odnowa i choroby', opis: 'Jak komórka dba o swoje organella i co się dzieje, gdy to zawodzi.' },
    5: { tytul: 'Cząsteczki i niuanse', opis: 'Drobne szczegóły błony, transportu pęcherzyków i cytoszkieletu.' },
    6: { tytul: 'Błona i transport co do szczegółu', opis: 'Cała tabela 2-1 i 2-2, białka błony oraz losy pęcherzyków po endocytozie.' },
    7: { tytul: 'Sygnały, rybosomy i siateczka', opis: 'Drogi przekazywania sygnału, budowa rybosomu oraz drobne różnice między RER i SER.' },
    8: { tytul: 'Od Golgiego do peroksysomów', opis: 'Przedziały aparatu Golgiego, enzymy, proteasomy, błony mitochondriów i peroksysomy.' },
    9: { tytul: 'Cytoszkielet i wtręty do końca', opis: 'Tabele 2-4 i 2-5 komórka po komórce, białka wiążące aktynę i barwniki.' },
  },
  'rozdz-3': {
    1: { tytul: 'Jądro i życie komórki', opis: 'Co jest w jądrze, jak komórka dzieli się i jak umiera.' },
    2: { tytul: 'Budowa jądra i kontrola podziału', opis: 'Jak upakowane jest DNA, jak powstają nowe komórki i skąd biorą się błędy.' },
    3: { tytul: 'Pory, chromatyna i cykl komórkowy', opis: 'Transport przez pory, szczegóły chromatyny i jąderka, czasy faz oraz białka docelowe CDK z tabeli 3-1.' },
    4: { tytul: 'Podziały, nowotwory i śmierć komórki', opis: 'Szczegóły mitozy i mejozy, odnowa tkanek, geny nowotworowe oraz przebieg apoptozy.' },
  },
  'rozdz-4': {
    1: { tytul: 'Czym jest nabłonek', opis: 'Co wyróżnia nabłonki, jakie są ich typy i gdzie je znaleźć, czym są gruczoły.' },
    2: { tytul: 'Jak nabłonek jest zbudowany', opis: 'Błona podstawna, połączenia między komórkami, rzęski i budowa gruczołów.' },
    3: { tytul: 'Nabłonek w pracy i w chorobie', opis: 'Transport, wydzielanie, odnowa i to, co dzieje się, gdy nabłonek zawodzi.' },
    4: { tytul: 'Białka i drobne szczegóły', opis: 'Z jakich białek zbudowane są błona podstawna, połączenia i rzęski.' },
    5: { tytul: 'Błona podstawna i połączenia', opis: 'Tabela 4-2 w obie strony, składniki błony podstawnej oraz detale mikrokosmków i rzęsek.' },
    6: { tytul: 'Rodzaje nabłonków i gruczołów', opis: 'Tabele 4-3 i 4-4 co do przykładu, wydzielanie, transport i odnowa nabłonka.' },
  },
  'rozdz-5': {
    1: { tytul: 'Podsumowanie', opis: 'Najważniejsze fakty z podsumowania rozdziału i pojęcia na start.' },
    2: { tytul: 'Komórki i włókna z bliska', opis: 'Jak wyglądają poszczególne komórki i włókna i po czym je poznać.' },
    3: { tytul: 'Macierz i rodzaje tkanki', opis: 'Z czego jest istota podstawowa, jak krąży płyn i czym różnią się tkanki łączne.' },
    4: { tytul: 'Kolagen, gojenie i zapalenie', opis: 'Jak powstają i psują się włókna oraz jak tkanka łączna reaguje na uraz i alergen.' },
    5: { tytul: 'Szczegóły i wyjątki', opis: 'Rzadsze typy kolagenu, budowa cząsteczek i dodatkowe fakty o komórkach.' },
    6: { tytul: 'Komórki i stan zapalny bez luk', opis: 'Wszystko o komórkach tkanki łącznej i zapaleniu, czego nie było w poprzednich poziomach, razem z tabelami 5-1 i 5-2.' },
    7: { tytul: 'Istota podstawowa i typy tkanki', opis: 'Szczegóły istoty podstawowej, płynu tkankowego i rodzajów tkanki łącznej z tabeli 5-6.' },
    8: { tytul: 'Włókna krok po kroku', opis: 'Szczegóły budowy, syntezy i rozkładu włókien kolagenowych, siateczkowych i sprężystych oraz procenty z rozdziału.' },
    9: { tytul: 'Tabele 5-3 i 5-5 co do komórki', opis: 'Każdy typ kolagenu i każdy glikozaminoglikan z tabel, także w drugą stronę: od cechy do nazwy.' },
  },
  'rozdz-6': {
    1: { tytul: 'Podsumowanie', opis: 'Najważniejsze fakty z podsumowania rozdziału i pojęcia na start.' },
    2: { tytul: 'Magazynowanie, ciepło i otyłość', opis: 'Jak adipocyt gromadzi i oddaje tłuszcz, jak grzeje, skąd się bierze i co się dzieje przy nadmiarze.' },
    3: { tytul: 'Budowa, rozwój i procenty', opis: 'Porównanie obu rodzajów tkanki tłuszczowej, jej rozwój przed urodzeniem i po nim oraz procenty.' },
    4: { tytul: 'Lipoproteiny, hormony i choroby', opis: 'Droga tłuszczu z krwi do adipocytu i z powrotem, hormony, wytwarzanie ciepła i otyłość.' },
  },
  'rozdz-7': {
    1: { tytul: 'Podsumowanie', opis: 'Najważniejsze fakty z podsumowania rozdziału i pojęcia na start.' },
    2: { tytul: 'Budowa, wzrost i choroby chrząstki', opis: 'Jak wygląda pod mikroskopem, jak się odżywia i rośnie, dlaczego trudno się goi i co się w niej psuje.' },
    3: { tytul: 'Procenty i różnice w chrząstce', opis: 'Procenty, tabela 7-1, cząsteczki macierzy, hormony i fakty, którymi trzy rodzaje chrząstki się różnią.' },
  },
  'rozdz-8': {
    1: { tytul: 'Podsumowanie', opis: 'Najważniejsze fakty z podsumowania rozdziału i pojęcia na start.' },
    2: { tytul: 'Budowa kości i jej komórki', opis: 'Co widać w kości od okostnej po osteon i co składa się na jej macierz.' },
    3: { tytul: 'Jak kość powstaje i się goi', opis: 'Od modelu w zarodku przez płytkę wzrostu do naprawy złamania.' },
    4: { tytul: 'Stawy z bliska', opis: 'Jak zbudowane są połączenia kości i co się w nich psuje.' },
    5: { tytul: 'Komórki, wapń i choroby', opis: 'Jak kość twardnieje i jest rozbierana, jak pilnuje wapnia i co temu szkodzi.' },
    6: { tytul: 'Szczegóły i wyjątki', opis: 'Liczby, badania kości, nowotwory i rzadsze fakty.' },
    7: { tytul: 'Procenty, macierz i rodzaje kości', opis: 'Wszystkie procenty z rozdziału oraz brakujące szczegóły o komórkach, macierzy i tabeli 8-1.' },
    8: { tytul: 'Rozwój, złamania i stawy do końca', opis: 'Ostatnie brakujące fakty o osteogenezie, płytce nasadowej, regulacji wapnia i stawach.' },
  },
  'rozdz-9': {
    1: { tytul: 'Podsumowanie', opis: 'Najważniejsze fakty z podsumowania rozdziału i pojęcia na start.' },
    2: { tytul: 'Neuron i impuls', opis: 'Jak zbudowany jest neuron, skąd bierze się impuls i jak przechodzi przez synapsę.' },
    3: { tytul: 'Glej, mielina i nerwy', opis: 'Co robią komórki glejowe, dlaczego mielina przyspiesza impuls i jak zbudowany jest nerw.' },
    4: { tytul: 'Mózg, rdzeń i ich osłony', opis: 'Istota szara i biała, warstwy kory, opony, płyn mózgowo-rdzeniowy i bariera krew–mózg: od budowy po drobne różnice.' },
    5: { tytul: 'Neuroprzekaźniki', opis: 'Cała tabela 9-1 w obie strony, z nazwy na działanie i z działania na nazwę, oraz leki i choroba Parkinsona.' },
    6: { tytul: 'Rozwój, glej i choroby OUN', opis: 'Skąd biorą się komórki układu nerwowego, czym różni się każda komórka gleju i co psuje się w chorobach oraz po urazie OUN.' },
    7: { tytul: 'Neuron i impuls bez luk', opis: 'Drobne różnice w budowie neuronu, transporcie w aksonie, impulsie i synapsie, łącznie z liczbami.' },
    8: { tytul: 'Nerwy, zwoje i regeneracja', opis: 'Mielina, osłonki nerwu, zwoje i odrastanie aksonu w najdrobniejszych szczegółach.' },
  },
  'rozdz-10': {
    1: { tytul: 'Podsumowanie', opis: 'Najważniejsze fakty z podsumowania rozdziału i pojęcia na start.' },
    2: { tytul: 'Jak kurczy się włókno szkieletowe', opis: 'Od nerwu przez wapń do przesuwania się filamentów.' },
    3: { tytul: 'Typy włókien, serce i mięśnie gładkie', opis: 'Czym różnią się włókna szybkie i wolne oraz jak pracują pozostałe mięśnie.' },
    4: { tytul: 'Białka, regulacja i choroby', opis: 'Co utrzymuje mięsień w porządku i co się dzieje, gdy tego zabraknie.' },
    5: { tytul: 'Szczegóły i wyjątki', opis: 'Drobne fakty o sarkomerze, typach włókien i komórkach serca.' },
    6: { tytul: 'Mięsień szkieletowy co do szczegółu', opis: 'Białka i prążki, etapy skurczu, jednostki motoryczne i tabela typów włókien.' },
    7: { tytul: 'Sercowy, gładki i porównania', opis: 'Różnice trzech rodzajów mięśni z tabeli 10-1, które najłatwiej pomylić.' },
  },
  'rozdz-11': {
    1: { tytul: 'Podsumowanie', opis: 'Najważniejsze fakty z podsumowania rozdziału i pojęcia na start.' },
    2: { tytul: 'Serce z bliska', opis: 'Warstwy ściany, zastawki i droga impulsu, który każe sercu się kurczyć.' },
    3: { tytul: 'Naczynia odcinek po odcinku', opis: 'Jak zmienia się ściana od aorty przez włośniczki do żył i limfy.' },
    4: { tytul: 'Kto steruje przepływem', opis: 'Rola śródbłonka, nerwów i czujników, drogi w mikrokrążeniu i powstawanie naczyń.' },
    5: { tytul: 'Gdy serce i naczynia chorują', opis: 'Wady zastawek, zakrzepy, miażdżyca, nadciśnienie i obrzęk.' },
    6: { tytul: 'Szczegóły i wyjątki', opis: 'Liczby, nietypowe miejsca i drobne różnice w budowie.' },
    7: { tytul: 'Serce i błony naczyń bez luk', opis: 'Drobiazgi budowy serca, śródbłonka i trzech błon, które odróżniają odpowiedzi w teście.' },
    8: { tytul: 'Tabela 11-1, żyły i limfa', opis: 'Każda komórka tabeli naczyń, procenty oraz różnice między naczyniami żylnymi i limfatycznymi.' },
  },
  'rozdz-12': {
    1: { tytul: 'Podsumowanie', opis: 'Najważniejsze fakty z podsumowania rozdziału i pojęcia na start.' },
    2: { tytul: 'Krwinki pod mikroskopem', opis: 'Jak wygląda każda krwinka w rozmazie i co ma w środku.' },
    3: { tytul: 'Krew w działaniu', opis: 'Jak krwinki przenoszą gazy, wychodzą do tkanek, bronią przed zakażeniem i tamują krwawienie.' },
    4: { tytul: 'Choroby, liczby i szczegóły', opis: 'Niedokrwistość, alergie, kłopoty neutrofili i płytek oraz ile czego jest i jak długo żyje.' },
    5: { tytul: 'Osocze i erytrocyty bez luk', opis: 'Tabela składu osocza oraz to, czym różnią się białka błony erytrocytu.' },
    6: { tytul: 'Leukocyty i płytki co do szczegółu', opis: 'Tabela leukocytów, pary łatwe do pomylenia i drobne cechy płytek.' },
  },
  'rozdz-13': {
    1: { tytul: 'Podsumowanie', opis: 'Najważniejsze fakty z podsumowania rozdziału i pojęcia na start.' },
    2: { tytul: 'Dojrzewanie krok po kroku', opis: 'Jak zmieniają się komórki szpiku i po czym poznać kolejne stadia.' },
    3: { tytul: 'Zapasy, choroby i liczby', opis: 'Gdzie krwinki czekają w rezerwie, co może się popsuć, ile trwa dojrzewanie i jak powstają płytki.' },
    4: { tytul: 'Cytokiny i szpik', opis: 'Cała tabela cytokin krwiotwórczych, nisza szpikowa i komórki macierzyste.' },
    5: { tytul: 'Pułapki w dojrzewaniu krwinek', opis: 'Sąsiednie stadia, które łatwo pomylić, przyczyny neutrofilii i szczegóły powstawania płytek.' },
  },
  'rozdz-14': {
    1: { tytul: 'Podsumowanie', opis: 'Najważniejsze fakty z podsumowania rozdziału i pojęcia na start.' },
    2: { tytul: 'Narządy limfatyczne pod mikroskopem', opis: 'Z jakich części składają się grasica, MALT, węzeł i śledziona i jak je odróżnić.' },
    3: { tytul: 'Rozpoznać i zniszczyć', opis: 'Jak limfocyty dojrzewają, widzą antygen i co wtedy robią.' },
    4: { tytul: 'Cytokiny, dopełniacz i przeciwciała', opis: 'Każda cytokina z tabeli 14-1, każda klasa z tabeli 14-2, białka obronne i różnice, na których łapie test.' },
    5: { tytul: 'Prezentacja antygenu, limfocyty i przeszczepy', opis: 'MHC, odrzucanie przeszczepów i różnice między typami limfocytów, razem z ich procentami.' },
    6: { tytul: 'Grasica i MALT', opis: 'Jak grasica sprawdza limfocyty T, z czego jest zbudowana i czym różnią się migdałki, kępki Peyera i wyrostek.' },
    7: { tytul: 'Węzły chłonne', opis: 'Zatoki, naczynia i drogi limfocytów, których drobne różnice decydują o dobrej odpowiedzi.' },
    8: { tytul: 'Śledziona i porównania narządów', opis: 'Droga krwi, los erytrocytów i żelaza, procenty oraz cechy wspólne wszystkich narządów limfatycznych.' },
  },
  'rozdz-15': {
    1: { tytul: 'Podsumowanie', opis: 'Najważniejsze fakty z podsumowania rozdziału i pojęcia na start.' },
    2: { tytul: 'Ściana przewodu, język i zęby', opis: 'Jak zmieniają się warstwy, gruczoły i fałdy od przełyku do odbytu oraz z czego zbudowany jest ząb.' },
    3: { tytul: 'Trawienie, ochrona i choroby', opis: 'Jak powstaje kwas i jak wchłaniają się składniki oraz co się psuje, od pleśniawek po raka jelita grubego.' },
    4: { tytul: 'Rozwój zęba i drobne wyjątki', opis: 'Kto wytwarza szkliwo, zębinę i cement, a do tego rzadsze szczegóły budowy żołądka i jelit.' },
    5: { tytul: 'Jama ustna i zęby bez luk', opis: 'Brodawki, kubki smakowe, szkliwo, zębina i przyzębie w parach, które łatwo pomylić.' },
    6: { tytul: 'Żołądek i hormony jelitowe', opis: 'Tabela 15-1, komórki gruczołów żołądkowych, warstwy ściany i choroby żołądka.' },
    7: { tytul: 'Jelita co do szczegółu', opis: 'Tabela 15-2, wchłanianie, komórki krypt i różnice między jelitem cienkim a grubym.' },
  },
  'rozdz-16': {
    1: { tytul: 'Podsumowanie', opis: 'Najważniejsze fakty z podsumowania rozdziału i pojęcia na start.' },
    2: { tytul: 'Narządy z bliska i w pracy', opis: 'Budowa ślinianek, trzustki i płacika wątroby oraz to, jak powstają ślina, sok trzustkowy i żółć.' },
    3: { tytul: 'Choroby i ślinianki co do szczegółu', opis: 'Zapalenie trzustki, żółtaczka i kamienie, a potem procenty, pH, nabłonki przewodów i różnice między śliniankami.' },
    4: { tytul: 'Trzustka i wątroba co do szczegółu', opis: 'Enzymy i hormony trzustki oraz to, co robi każdy organel, komórka i strefa wątroby. Są tu też procenty.' },
    5: { tytul: 'Chora wątroba, żółć i pęcherzyk', opis: 'Stłuszczenie, marskość i nowotwory, skład żółci, ściana dróg żółciowych i powstawanie kamieni.' },
  },
  'rozdz-17': {
    1: { tytul: 'Podsumowanie', opis: 'Najważniejsze fakty z podsumowania rozdziału i pojęcia na start.' },
    2: { tytul: 'Od nosa do pęcherzyków', opis: 'Budowa nosa, krtani, tchawicy i oskrzeli oraz to, jak pracują pęcherzyki i ich naczynia.' },
    3: { tytul: 'Choroby i drobne szczegóły', opis: 'Od zapalenia zatok i astmy po rozedmę, a na koniec kilka cech budowy, które łatwo pominąć.' },
    4: { tytul: 'Drogi oddechowe co do komórki', opis: 'Tabele 17-1 i 17-2 komórka po komórce: nabłonki, gruczoły i chrząstki od nosa do oskrzelików.' },
    5: { tytul: 'Pęcherzyki, naczynia i opłucna do końca', opis: 'Procenty, białka surfaktantu, droga krwi w płucu, odma i wysięk oraz różnice między nowotworami.' },
  },
  'rozdz-18': {
    1: { tytul: 'Podsumowanie', opis: 'Najważniejsze fakty z podsumowania rozdziału i pojęcia na start.' },
    2: { tytul: 'Skóra, receptory i przydatki z bliska', opis: 'Jak dojrzewa komórka naskórka, jak skóra czuje oraz jak rosną włosy i paznokcie i powstają łój i pot.' },
    3: { tytul: 'Gojenie, choroby i wyjątki', opis: 'Jak zamyka się rana, skąd biorą się łuszczyca i czerniak, a do tego melanosomy, rodzaje keratyny i nietypowe miejsca na skórze.' },
    4: { tytul: 'Naskórek, skóra właściwa i receptory co do szczegółu', opis: 'Procenty, liczba warstw z tabeli 18-1, pochodzenie i połączenia komórek naskórka, kolageny i to, który receptor odbiera jaki bodziec.' },
    5: { tytul: 'Włosy, gruczoły i gojenie w liczbach', opis: 'Gęstość włosów i gruczołów, sposoby wydzielania i szczegóły gojenia rany.' },
  },
  'rozdz-19': {
    1: { tytul: 'Podsumowanie', opis: 'Najważniejsze fakty z podsumowania rozdziału i pojęcia na start.' },
    2: { tytul: 'Budowa nefronu i praca nerki', opis: 'Kora i rdzeń, ciałko nerkowe, kolejne kanaliki i nabłonki oraz to, jak nerka zagęszcza mocz.' },
    3: { tytul: 'Choroby, liczby i drobne cechy', opis: 'Co się dzieje, gdy zawodzi filtr lub powstają kamienie, a potem renina, nietypowe komórki i cechy widoczne w preparacie.' },
    4: { tytul: 'Naczynia i filtr co do szczegółu', opis: 'Zadania nerki, unaczynienie, warstwy filtra, mezangium i najważniejsze liczby.' },
    5: { tytul: 'Kanaliki i ich regulacja bez luk', opis: 'Tabela 19-1, aparat przykłębuszkowy, angiotensyna, ADH i układ zbiorczy.' },
    6: { tytul: 'Drogi moczowe i choroby bez luk', opis: 'Urotelium, pęcherz, cewka moczowa i kliniczne drobiazgi rozdziału.' },
  },
  'rozdz-20': {
    1: { tytul: 'Podsumowanie', opis: 'Najważniejsze fakty z podsumowania rozdziału i pojęcia na start.' },
    2: { tytul: 'Przysadka i podwzgórze', opis: 'Jak hormony krążą i działają oraz jak mózg steruje przysadką.' },
    3: { tytul: 'Nadnercza i wyspy trzustkowe', opis: 'Budowa kory, rdzenia i wysp oraz działanie ich hormonów.' },
    4: { tytul: 'Tarczyca, przytarczyce i szyszynka', opis: 'Jak powstają hormony tarczycy, kto pilnuje wapnia i co wydzielamy nocą.' },
    5: { tytul: 'Choroby gruczołów', opis: 'Co się dzieje, gdy hormonu jest za dużo albo za mało.' },
    6: { tytul: 'Szczegóły i wyjątki', opis: 'Rozwój gruczołów, rzadsze hormony i drobne cechy komórek.' },
    7: { tytul: 'Przysadka i podwzgórze bez luk', opis: 'Tabele 20-1, 20-2 i 20-3 komórka po komórce, w obie strony, z procentami i liczbą aminokwasów.' },
    8: { tytul: 'Nadnercza i wyspy bez luk', opis: 'Warstwy kory, katecholaminy, tabela 20-4 i procenty komórek, które łatwo pomylić.' },
    9: { tytul: 'Tarczyca, przytarczyce, szyszynka', opis: 'Synteza T3 i T4, regulacja wapnia, melatonina oraz tabela 20-5 w drugą stronę.' },
  },
  'rozdz-21': {
    1: { tytul: 'Podsumowanie', opis: 'Najważniejsze fakty z podsumowania rozdziału i pojęcia na start.' },
    2: { tytul: 'Jądro z bliska', opis: 'Kolejne stadia plemnika, komórki Sertolego i Leydiga oraz hormony, które nimi kierują.' },
    3: { tytul: 'Drogi, gruczoły i prącie', opis: 'Jak plemnik dojrzewa, co dodają gruczoły i jak dochodzi do wzwodu.' },
    4: { tytul: 'Hormony i choroby', opis: 'Jak steruje testosteron, po co jest bariera krew–jądro i skąd biorą się zaburzenia.' },
    5: { tytul: 'Szczegóły i wyjątki', opis: 'Czasy, liczby i drobne cechy komórek i przewodów.' },
    6: { tytul: 'Jądro i plemniki bez luk', opis: 'Liczby, komórki i etapy powstawania plemnika oraz różnice, o które najłatwiej pytać.' },
    7: { tytul: 'Komórki Sertolego i drogi nasienne', opis: 'Bariera krew–jądro, tabela 21-1 w obie strony, najądrze i nasieniowód.' },
    8: { tytul: 'Gruczoły i prącie bez luk', opis: 'Procenty prostaty i ejakulatu, wydzieliny gruczołów, naczynia prącia i choroby.' },
  },
  'rozdz-22': {
    1: { tytul: 'Podsumowanie', opis: 'Najważniejsze fakty z podsumowania rozdziału i pojęcia na start.' },
    2: { tytul: 'Jajnik i owulacja', opis: 'Jak rośnie pęcherzyk, co wywołuje owulację i co po niej zostaje.' },
    3: { tytul: 'Jajowód, macica i pochwa w cyklu', opis: 'Budowa dróg rodnych i zmiany, które co miesiąc wywołują hormony.' },
    4: { tytul: 'Zapłodnienie, ciąża i karmienie', opis: 'Jak plemnik wnika do oocytu, jak powstaje łożysko i skąd bierze się mleko.' },
    5: { tytul: 'Zaburzenia i choroby', opis: 'Torbiele, endometrioza, ciąża ektopowa, nowotwory i zmiany po menopauzie.' },
    6: { tytul: 'Szczegóły i wyjątki', opis: 'Rozwój jajnika, drobne cechy komórek, liczby i czasy.' },
    7: { tytul: 'Jajnik i ciałko żółte dokładnie', opis: 'Tkanki jajnika, rosnący pęcherzyk, owulacja i dwa rodzaje ciałka żółtego w szczegółach.' },
    8: { tytul: 'Jajowód, macica i cykl', opis: 'Drobne różnice między odcinkami, warstwami, tętnicami i fazami cyklu.' },
    9: { tytul: 'Łożysko, szyjka i piersi', opis: 'Od blastocysty po skład mleka: liczby, tkanki i pary łatwe do pomylenia.' },
  },
  'rozdz-23': {
    1: { tytul: 'Podsumowanie', opis: 'Najważniejsze fakty z podsumowania rozdziału i pojęcia na start.' },
    2: { tytul: 'Oko od przodu do tyłu', opis: 'Warstwy rogówki, tęczówka, soczewka i kolejne piętra siatkówki.' },
    3: { tytul: 'Ucho od małżowiny do ślimaka', opis: 'Jak dźwięk wędruje w głąb i gdzie leżą czujniki słuchu i równowagi.' },
    4: { tytul: 'Jak powstaje sygnał', opis: 'Co dzieje się w pręciku, czopku i komórce włoskowatej, zanim informacja trafi do mózgu.' },
    5: { tytul: 'Choroby i ochrona oka', opis: 'Powieki i łzy, wady wzroku, jaskra, zaćma, niedosłuch i zawroty głowy.' },
    6: { tytul: 'Szczegóły i wyjątki', opis: 'Rozwój oka i ucha oraz rzadziej wspominane komórki i warstwy.' },
    7: { tytul: 'Oko: ściana, soczewka, powieki bez luk', opis: 'Procenty, udziały i drobne różnice w budowie gałki ocznej i jej otoczenia.' },
    8: { tytul: 'Siatkówka i widzenie bez luk', opis: 'Liczby, warstwy, komórki i etapy fototransdukcji, które łatwo pomylić.' },
    9: { tytul: 'Ucho bez luk', opis: 'Płyny, przedziały, komórki włoskowate i droga dźwięku w szczegółach.' },
  },
};

/** Temat, który zawsze liczy się jako karta kliniczna (pliki bez pola „kliniczna”). */
export const TEMAT_KLINICZNY = 'Aspekty kliniczne';
