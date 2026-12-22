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
    2: { tytul: 'Budowa jądra i kontrola podziału', opis: 'Jak upakowane jest DNA, co strzeże cyklu komórkowego i skąd biorą się błędy.' },
    3: { tytul: 'Cząsteczki i szczegóły', opis: 'Białka sterujące cyklem, mitozą i apoptozą oraz drobne fakty.' },
    4: { tytul: 'Pory, chromatyna i liczby', opis: 'Transport przez pory, szczegóły chromatyny i jąderka, czasy faz oraz białka docelowe CDK z tabeli 3-1.' },
    5: { tytul: 'Podziały, nowotwory i śmierć komórki', opis: 'Szczegóły mitozy i mejozy, odnowa tkanek, geny nowotworowe oraz przebieg apoptozy.' },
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
    2: { tytul: 'Magazynowanie, ciepło i otyłość', opis: 'Jak adipocyt gromadzi i oddaje tłuszcz, jak grzeje i co się dzieje przy nadmiarze.' },
    3: { tytul: 'Szczegóły i rozwój', opis: 'Skąd biorą się adipocyty i co jeszcze o nich warto wiedzieć.' },
    4: { tytul: 'Budowa i liczby bez luk', opis: 'Brakujące szczegóły budowy obu rodzajów tkanki tłuszczowej, ich rozwoju i procentów.' },
    5: { tytul: 'Lipoproteiny, hormony i otyłość', opis: 'Drobne fakty o transporcie i uwalnianiu lipidów, wytwarzaniu ciepła i chorobach tkanki tłuszczowej.' },
  },
  'rozdz-7': {
    1: { tytul: 'Podsumowanie', opis: 'Najważniejsze fakty z podsumowania rozdziału i pojęcia na start.' },
    2: { tytul: 'Trzy chrząstki z bliska', opis: 'Jak wyglądają pod mikroskopem, jak rosną i dlaczego trudno się goją.' },
    3: { tytul: 'Szczegóły i choroby', opis: 'Cząsteczki macierzy, odżywianie, hormony i zadania z pacjentem.' },
    4: { tytul: 'Procenty i różnice w chrząstce', opis: 'Procenty, brakujące szczegóły z tabeli 7-1 i fakty, którymi trzy rodzaje chrząstki się różnią.' },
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
    4: { tytul: 'Mózg, rdzeń i ich osłony', opis: 'Jak ułożone są kora i rdzeń, co je chroni i jak goi się tkanka nerwowa.' },
    5: { tytul: 'Neuroprzekaźniki i choroby', opis: 'Które cząsteczki pobudzają, a które hamują, i co psuje się w chorobach nerwów.' },
    6: { tytul: 'Szczegóły i wyjątki', opis: 'Rozwój, metody barwienia i drobne cechy budowy.' },
    7: { tytul: 'Neuron i impuls bez luk', opis: 'Drobne różnice w budowie neuronu, transporcie w aksonie, impulsie i synapsie.' },
    8: { tytul: 'Neuroprzekaźniki co do jednego', opis: 'Cała tabela 9-1 w obie strony: z nazwy na działanie i z działania na nazwę.' },
    9: { tytul: 'Glej, kora i opony bez luk', opis: 'Różnice między komórkami gleju, warstwami kory, oponami i przestrzeniami OUN.' },
    10: { tytul: 'Nerwy, zwoje i regeneracja bez luk', opis: 'Mielina, osłonki nerwu, zwoje i odrastanie aksonu w najdrobniejszych szczegółach.' },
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
    4: { tytul: 'Gdy krew choruje', opis: 'Niedokrwistość, kłopoty neutrofili i płytek, alergie i nowotwory limfocytów.' },
    5: { tytul: 'Liczby i szczegóły', opis: 'Ile czego jest, jak długo żyje i z jakich białek się składa.' },
    6: { tytul: 'Osocze i erytrocyty bez luk', opis: 'Tabela składu osocza w obie strony oraz to, czym różnią się białka błony erytrocytu.' },
    7: { tytul: 'Leukocyty i płytki co do szczegółu', opis: 'Tabela leukocytów w obie strony, pary łatwe do pomylenia i drobne cechy płytek.' },
  },
  'rozdz-13': {
    1: { tytul: 'Podsumowanie', opis: 'Najważniejsze fakty z podsumowania rozdziału i pojęcia na start.' },
    2: { tytul: 'Dojrzewanie krok po kroku', opis: 'Jak zmieniają się komórki szpiku i po czym poznać kolejne stadia.' },
    3: { tytul: 'Regulacja, zapasy i choroby', opis: 'Co przyspiesza produkcję krwinek, gdzie czekają w rezerwie i co się może popsuć.' },
    4: { tytul: 'Szczegóły i wyjątki', opis: 'Interleukiny, liczby i drobne cechy komórek szpiku.' },
    5: { tytul: 'Cytokiny i szpik w obie strony', opis: 'Cała tabela cytokin krwiotwórczych, także od działania do nazwy, oraz nisza i komórki macierzyste.' },
    6: { tytul: 'Pułapki w dojrzewaniu krwinek', opis: 'Sąsiednie stadia, które łatwo pomylić, przyczyny neutrofilii i szczegóły powstawania płytek.' },
  },
  'rozdz-14': {
    1: { tytul: 'Podsumowanie', opis: 'Najważniejsze fakty z podsumowania rozdziału i pojęcia na start.' },
    2: { tytul: 'Narządy limfatyczne pod mikroskopem', opis: 'Z jakich części składają się grasica, MALT, węzeł i śledziona i jak je odróżnić.' },
    3: { tytul: 'Rozpoznać i zniszczyć', opis: 'Jak limfocyty dojrzewają, widzą antygen i co wtedy robią.' },
    4: { tytul: 'Odporność w działaniu i w chorobie', opis: 'Szczegóły selekcji i pracy narządów oraz skutki, gdy obrona zawodzi.' },
    5: { tytul: 'Cytokiny i białka obronne', opis: 'Które cząsteczki przekazują sygnały i które niszczą drobnoustroje.' },
    6: { tytul: 'Szczegóły budowy', opis: 'Drobne cechy grasicy, migdałków, węzłów i śledziony.' },
    7: { tytul: 'Cytokiny i przeciwciała co do jednego', opis: 'Każda cytokina z tabeli 14-1, każda klasa z tabeli 14-2 i różnice, na których łapie test.' },
    8: { tytul: 'Prezentacja antygenu i limfocyty', opis: 'MHC, przeszczepy oraz różnice między typami limfocytów, razem z ich procentami.' },
    9: { tytul: 'Grasica, migdałki i kępki Peyera', opis: 'Jak grasica sprawdza limfocyty T i czym różnią się skupiska MALT.' },
    10: { tytul: 'Węzły chłonne i śledziona', opis: 'Zatoki, naczynia i procenty, których drobne różnice decydują o dobrej odpowiedzi.' },
  },
  'rozdz-15': {
    1: { tytul: 'Podsumowanie', opis: 'Najważniejsze fakty z podsumowania rozdziału i pojęcia na start.' },
    2: { tytul: 'Ściana od przełyku do odbytu', opis: 'Jak zmieniają się warstwy, gruczoły i fałdy w kolejnych odcinkach.' },
    3: { tytul: 'Jama ustna i zęby', opis: 'Brodawki, smak oraz to, z czego zbudowany jest ząb i co go trzyma.' },
    4: { tytul: 'Trawienie, wchłanianie i ochrona', opis: 'Jak powstaje kwas, jak hormony sterują sokami i jak składniki trafiają do krwi i chłonki.' },
    5: { tytul: 'Choroby przewodu pokarmowego', opis: 'Od próchnicy i zgagi po wrzody, celiakię i raka jelita grubego.' },
    6: { tytul: 'Jak powstaje ząb', opis: 'Kto wytwarza szkliwo, zębinę i cement oraz co z tego widać w dorosłym zębie.' },
    7: { tytul: 'Szczegóły i wyjątki', opis: 'Rzadsze hormony jelitowe, czas życia komórek i drobne cechy budowy.' },
  },
  'rozdz-16': {
    1: { tytul: 'Podsumowanie', opis: 'Najważniejsze fakty z podsumowania rozdziału i pojęcia na start.' },
    2: { tytul: 'Budowa z bliska', opis: 'Przewody ślinianek i trzustki, wnętrze płacika wątroby i drogi żółci.' },
    3: { tytul: 'Narządy w pracy', opis: 'Jak powstają ślina, sok trzustkowy i żółć oraz co wątroba robi dla krwi.' },
    4: { tytul: 'Choroby i szczegóły', opis: 'Zapalenie trzustki, żółtaczka, marskość, kamienie i drobne cechy budowy.' },
  },
  'rozdz-17': {
    1: { tytul: 'Podsumowanie', opis: 'Najważniejsze fakty z podsumowania rozdziału i pojęcia na start.' },
    2: { tytul: 'Od nosa do tchawicy', opis: 'Jak zbudowane są nos, narząd węchu, krtań i tchawica.' },
    3: { tytul: 'Płuco od oskrzeli do pęcherzyków', opis: 'Jak zmienia się ściana dróg oddechowych i jak pracują pęcherzyki.' },
    4: { tytul: 'Choroby układu oddechowego', opis: 'Od zapalenia zatok i astmy po rozedmę, odmę i raka płuca.' },
    5: { tytul: 'Szczegóły i wyjątki', opis: 'Liczby, białka ochronne i drobne cechy budowy.' },
  },
  'rozdz-18': {
    1: { tytul: 'Podsumowanie', opis: 'Najważniejsze fakty z podsumowania rozdziału i pojęcia na start.' },
    2: { tytul: 'Naskórek i skóra właściwa z bliska', opis: 'Jak dojrzewa komórka naskórka, skąd bierze się kolor i co leży pod spodem.' },
    3: { tytul: 'Receptory, włosy i gruczoły', opis: 'Jak skóra czuje oraz jak rosną włosy i paznokcie i powstają łój i pot.' },
    4: { tytul: 'Gojenie i choroby skóry', opis: 'Jak zamyka się rana i skąd biorą się pęcherze, łuszczyca, trądzik i nowotwory.' },
    5: { tytul: 'Szczegóły i wyjątki', opis: 'Melanosomy, rodzaje keratyny i nietypowe miejsca na skórze.' },
  },
  'rozdz-19': {
    1: { tytul: 'Podsumowanie', opis: 'Najważniejsze fakty z podsumowania rozdziału i pojęcia na start.' },
    2: { tytul: 'Budowa nefronu i dróg moczowych', opis: 'Naczynia, filtr, kolejne kanaliki i nabłonek, który trzyma mocz.' },
    3: { tytul: 'Jak nerka robi mocz', opis: 'Filtracja, odzyskiwanie, zagęszczanie oraz pilnowanie ciśnienia krwi.' },
    4: { tytul: 'Choroby nerek i dróg moczowych', opis: 'Co się dzieje, gdy zawodzi filtr, powstają kamienie lub wdaje się zakażenie.' },
    5: { tytul: 'Szczegóły i wyjątki', opis: 'Liczby, nietypowe komórki i drobne cechy widoczne w preparacie.' },
  },
  'rozdz-20': {
    1: { tytul: 'Podsumowanie', opis: 'Najważniejsze fakty z podsumowania rozdziału i pojęcia na start.' },
    2: { tytul: 'Przysadka i podwzgórze', opis: 'Jak hormony krążą i działają oraz jak mózg steruje przysadką.' },
    3: { tytul: 'Nadnercza i wyspy trzustkowe', opis: 'Budowa kory, rdzenia i wysp oraz działanie ich hormonów.' },
    4: { tytul: 'Tarczyca, przytarczyce i szyszynka', opis: 'Jak powstają hormony tarczycy, kto pilnuje wapnia i co wydzielamy nocą.' },
    5: { tytul: 'Choroby gruczołów', opis: 'Co się dzieje, gdy hormonu jest za dużo albo za mało.' },
    6: { tytul: 'Szczegóły i wyjątki', opis: 'Rozwój gruczołów, rzadsze hormony i drobne cechy komórek.' },
  },
  'rozdz-21': {
    1: { tytul: 'Podsumowanie', opis: 'Najważniejsze fakty z podsumowania rozdziału i pojęcia na start.' },
    2: { tytul: 'Jądro z bliska', opis: 'Kolejne stadia plemnika, komórki Sertolego i Leydiga oraz hormony, które nimi kierują.' },
    3: { tytul: 'Drogi, gruczoły i prącie', opis: 'Jak plemnik dojrzewa, co dodają gruczoły i jak dochodzi do wzwodu.' },
    4: { tytul: 'Hormony i choroby', opis: 'Jak steruje testosteron, po co jest bariera krew–jądro i skąd biorą się zaburzenia.' },
    5: { tytul: 'Szczegóły i wyjątki', opis: 'Czasy, liczby i drobne cechy komórek i przewodów.' },
  },
  'rozdz-22': {
    1: { tytul: 'Podsumowanie', opis: 'Najważniejsze fakty z podsumowania rozdziału i pojęcia na start.' },
    2: { tytul: 'Jajnik i owulacja', opis: 'Jak rośnie pęcherzyk, co wywołuje owulację i co po niej zostaje.' },
    3: { tytul: 'Jajowód, macica i pochwa w cyklu', opis: 'Budowa dróg rodnych i zmiany, które co miesiąc wywołują hormony.' },
    4: { tytul: 'Zapłodnienie, ciąża i karmienie', opis: 'Jak plemnik wnika do oocytu, jak powstaje łożysko i skąd bierze się mleko.' },
    5: { tytul: 'Zaburzenia i choroby', opis: 'Torbiele, endometrioza, ciąża ektopowa, nowotwory i zmiany po menopauzie.' },
    6: { tytul: 'Szczegóły i wyjątki', opis: 'Rozwój jajnika, drobne cechy komórek, liczby i czasy.' },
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
