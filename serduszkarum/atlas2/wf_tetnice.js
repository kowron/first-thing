export const meta = {
  name: 'atlas-tetnice',
  description: 'Atlas 2: 27 tablic tętnic, przeglądarka i sprawdzenie z Bochenkiem (Opus 5.6, najwyżej 6 naraz)',
  phases: [{ title: 'Tablice i silnik' }, { title: 'Sprawdzenie z Bochenkiem' }],
}
const A = '/tmp/claude-0/s/560123589124/scratchpad/atlas56'
const R = '/home/user/first-thing/serduszkarum'
const WSP = `Pisz po polsku. Pracujesz przy nowym atlasie naczyń (dział Serduszkarum strony do nauki anatomii według Bochenka).
A = ${A}, S = /tmp/claude-0/s/560123589124/scratchpad, R = ${R}.
NAJPIERW: jeśli istnieje A/dziennik/<TWOJE ZLECENIE>.md, ktoś już zaczął – przejmij od miejsca przerwania. Potem przeczytaj A/PLAN.md, A/BRIEF_RYSOWNIK.md (część „Ustalenia po wzorcu” ma pierwszeństwo) i A/KONTRAKT.md. Obejrzyj A/podglad/_reka.png – taki ma być poziom, a najlepiej wyższy.
ZASADY: tylko swoje pliki w A; bez gita, bez publikacji, bez wysyłania czegokolwiek na zewnątrz, bez uruchamiania innych agentów. Nie kopiuj tekstu książki ani skanów do plików atlasu. 100% według Bochenka, nic z pamięci. Rysunek własny. Żadnych twarzy ani stworków z narządów lub przedmiotów (zwykły rysunek człowieka jest w porządku). Po każdym kroku dopisz 1–3 linie do dziennika, bo praca może zostać przerwana przez limit. Pracuj oszczędnie: nie czytaj wielkich plików w całości, nie oglądaj obrazów bez potrzeby, polecenia dłuższe niż minuta dziel. Na maszynie pracuje naraz do 6 osób na 4 rdzeniach: nie uruchamiaj więcej niż jednego malowania naraz.`
const RAP = { type: 'object', additionalProperties: false, required: ['gotowe', 'niegotowe', 'watpliwosci', 'uwagi'], properties: {
  gotowe: { type: 'array', items: { type: 'string' }, description: 'id gotowych tablic lub funkcji (sprawdz.py = 0 błędów)' },
  niegotowe: { type: 'array', items: { type: 'string' } },
  watpliwosci: { type: 'array', items: { type: 'string' }, description: 'zgodność z Bochenkiem: id, strona, co mówi książka, co pokazuje rysunek/dane' },
  uwagi: { type: 'string', description: 'najwyżej 1200 znaków' } } }
const Z = [
 ['SILNIK', 'xhigh', `Zlecenie SILNIK: pełna przeglądarka atlasu w A/silnik (własny czysty JS + CSS, bez bibliotek). Punkt wyjścia: gotowy szkielet A/silnik/atlas.js, część „Dla SILNIKA” w A/KONTRAKT.md i lista A/FUNKCJE.md – sprawdź ją z kodem starego atlasu (R/atlas/src/*.js, czytaj potrzebne fragmenty) i uzupełnij. Zrób WSZYSTKIE funkcje starego atlasu dla tętnic: wyszukiwarka, okolice, rozwiń wszystko/zwiń, podpisy, numerki, „Sprawdź się” (wszystkie rodzaje pytań), schemat rozgałęzień z poziomami orientacyjnymi, opis, droga krwi, legenda, +/−/dopasuj/pełny ekran, język łacina/angielski (nazwy angielskie: R/data/en_terms.json, jak robi to R/tools/build_site.py), karta-podgląd w notatce, otwieranie na wskazanym naczyniu, pamięć stanu (klucz naczyniarum:mapa-tetnic:v2 – stare zapisy mają działać), interfejs testowy _t. Przełącznik Żyły/Oddechowy/Wszystko otwiera na razie STARY atlas w tym trybie (powrót do Tętnic wraca do nowego). Ekran startowy = tablica calosc z polami okolic; dopóki jej nie ma, użyj zastępczej listy tablic. Tablice innych rysowników pojawiają się w A/tablice w trakcie Twojej pracy – testuj na tych, które są. NAJWAŻNIEJSZE: wygodne, dokładne chodzenie po naczyniach (plan, „Poruszanie się”), panele nigdy nie zasłaniają wybranego naczynia, na telefonie (390 i 320 px) wszystko się mieści i działa palcem. Nic nie rusza się bez przerwy (praca w bezczynności = 0). Osadzenie: A/silnik/osadz.md + skrypt A/silnik/zloz_atlas.py, który z tablic i silnika robi pliki strony: JS/CSS silnika do wstawienia w stronę Serduszkarum w miejsce obecnego atlasu oraz osobne, doczytywane na żądanie pliki tablic (site/atlas/<tablica>.json i .webp; pamiętaj, że strona działa w ramce spod adresu względnego) – oraz próbne złożenie całej strony do A/proba_site (R/tools/build_site.py uruchamiaj z wyjściem do A, repozytorium R nie zmieniaj; zmiany potrzebne w R opisz w osadz.md jako gotowe łatki). Ty jeden możesz poprawiać A/lib/atlaslib.py, wyłącznie zgodnie wstecz (uwagi rysowników: A/dziennik/BIBLIOTEKA.md). Testy: A/silnik/testy.js (PC 1440, tablet 820, telefon 390 i 320; la i en).`],
 ['T1', 'xhigh', 'Tablice: calosc, serce, aorta-piersiowa. `calosc` to ekran startowy: piękna postać człowieka od przodu (sylwetka, dyskretny szkielet, serce i zarys głównych narządów), pnie tętnic, a w JSON pola okolic (dodaj klucz `pola`: [{t: id tablicy, x, y, w, h, n}] – opisz to w A/dziennik/BIBLIOTEKA.md dla SILNIKA) i przejścia do tablic; zrób ją PIERWSZĄ. `serce`: przód i tył, tętnice wieńcowe w bruzdach.'],
 ['T5', 'xhigh', 'Tablice: pacha, ramie, przedramie oraz odbicie wzorca `reka` na stronę LEWĄ (współrzędne odbite, namalowane od nowa) z poprawkami: kanciaste zakończenia mięśni przy przyczepach (zwłaszcza kciuka) zrobić naturalne, kości nadgarstka bliższe prawdzie, mniej tłoku na grzbiecie, wysokość bliżej 1200. Zachowaj ciągłość: naczynie na dole jednej tablicy wygląda i leży tak samo jak na górze następnej. Potwierdź na obrazach stron s. 344–345 i 352–355.'],
 ['T2', 'xhigh', 'Tablice: szyja, glowa-bok, jezyk-gardlo. Wspólna geometria głowy i szyi z boku od lewej (nos po lewej stronie rysunku). Możesz użyć gotowych kształtów z S/brz56/ryc/src (gardlo-tetnice, jezyk-tetnice, gardlo-zwieracze-bok, _*_wspolne.py).'],
 ['T4', 'xhigh', 'Tablice: mozg, oczodol, rdzen. mozg: podstawa mózgowia z kołem tętniczym jako główne ujęcie, do tego powierzchnia boczna i przyśrodkowa półkuli dla trzech tętnic mózgowych (tylko tyle, ile mówi Bochenek). Uważaj, by oczodół i mózg nie wyglądały jak twarz.'],
 ['T7', 'xhigh', 'Tablice: miednica-meska, miednica-zenska, krocze. Możesz użyć gotowych kształtów z S/brz56/ryc/src (miednica-meska/zenska, macica-naczynia, pracie-przekroj, krocze, odbytnica…). W miednicy żeńskiej pokaż jako główne to, co inne (t. maciczna, jej skrzyżowanie z moczowodem); reszta gałęzi jako powtórzenia.'],
 ['T3', 'xhigh', 'Tablice: szczekowa, jama-nosowa, ucho. szczekowa: trzy części t. szczękowej z numerowanym układem gałęzi, t. oponowa środkowa z gałęziami wewnątrz czaszki (drugie ujęcie albo okno w kości). Wspólna geometria głowy z boku: sprawdź, czy T2 zostawił A/src/_T2_wspolne.py i użyj jej.'],
 ['T6', 'high', 'Tablice: aorta-brzuszna, pien-trzewny, krezkowe. Użyj gotowych, zatwierdzonych narządów z S/brz56/ryc/src (pien-trzewny, zoladek-tetnice, trzustka, dwunastnica-tetnice, jelito-cienkie-tetnice, nerka-*, przestrzen-zaotrzewnowa) jako wzoru kształtów, ale namaluj je w stylu atlasu.'],
 ['T8', 'high', 'Tablice: klatka-przod, pachwina. klatka-przod: przednia ściana klatki piersiowej widziana od środka (opisz stronę jasno), t. piersiowa wewnętrzna z gałęziami aż do t. nabrzusznej górnej; pachwina: t. biodrowa zewnętrzna, nabrzuszna dolna i zespolenie z górną, gałęzie powierzchowne t. udowej.'],
 ['T9', 'high', 'Tablice: udo, kolano. Ujęcia od przodu i od tyłu z jednej geometrii; kanał przywodzicieli, rozwór ścięgnisty, sieć stawowa kolana.'],
 ['T10', 'high', 'Tablice: podudzie, stopa. Ujęcia od przodu i od tyłu; błona międzykostna; grzbiet i podeszwa (łuk podeszwowy). Zachowaj ciągłość z tablicą kolano (T9).'],
]
const K = [
 ['K1', ['T1', 'T8'], 'calosc, serce, aorta-piersiowa, klatka-przod, pachwina'],
 ['K2', ['T2', 'T3'], 'szyja, glowa-bok, jezyk-gardlo, szczekowa, jama-nosowa, ucho'],
 ['K3', ['T4', 'T5'], 'mozg, oczodol, rdzen, pacha, ramie, przedramie, reka'],
 ['K4', ['T6', 'T7'], 'aorta-brzuszna, pien-trzewny, krezkowe, miednica-meska, miednica-zenska, krocze'],
 ['K5', ['T9', 'T10'], 'udo, kolano, podudzie, stopa'],
]
const only = args && args.tylko ? new Set(args.tylko) : null
const LIM = (args && args.naraz) || 6
let wolne = LIM; const czeka = []
const bierz = () => wolne > 0 ? (wolne--, Promise.resolve()) : new Promise(r => czeka.push(r))
const oddaj = () => { const n = czeka.shift(); if (n) n(); else wolne++ }
const praca = async (f) => { await bierz(); try { return await f() } finally { oddaj() } }
const wynik = {}
const obiet = {}
for (const [id, eff, opis] of Z) {
  if (only && !only.has(id)) { obiet[id] = Promise.resolve(null); continue }
  obiet[id] = praca(() => agent(`Jesteś „diamentowy ${eff === 'xhigh' ? 'generał' : 'pułkownik'}”. TWOJE ZLECENIE: ${id}.\n${WSP}\n\n${opis}\n\n${id === 'SILNIK' ? '' : 'Każdą tablicę doprowadź do końca (sprawdz.py = 0 błędów, zrzuty PC i telefonu obejrzane krytycznie), dopiero potem następna. Naczynia i id: A/tablice/spis.json. '}Na końcu krótki raport.`, { label: id, phase: 'Tablice i silnik', effort: eff, model: 'opus', schema: RAP })).then(r => (wynik[id] = r, r))
}
const kontrole = K.filter(([id]) => !only || only.has(id)).map(async ([id, dep, tab]) => {
  await Promise.all(dep.map(d => obiet[d]))
  const r = await praca(() => agent(`Jesteś „diamentowy pułkownik”. TWOJE ZLECENIE: ${id} – sprawdzenie z Bochenkiem tablic: ${tab}.\n${WSP}\n\nNie zakładaj, że rysunki są dobre: szukaj błędów. Dla każdej tablicy: (1) każde naczynie ze strony na stronę z tekstem Bochenka t. V – skąd odchodzi, po której stronie, kolejność gałęzi, przed/za czym biegnie, dokąd dochodzi, zespolenia, strona ciała, przejścia do właściwych tablic, ciągłość z sąsiednią tablicą; (2) opisy tych naczyń w R/data/mapa_tetnic.json słowo po słowie (błędy i braki dopisz do A/raporty/${id}_dane.json jako listę {"id","pole","jest","ma_byc","strona"}; danych nie zmieniaj); przejrzyj też A/raporty/<T…>_dane.json rysowników i potwierdź albo odrzuć ich wpisy (pole "ok": true/false); (3) wygląd na PC i telefonie: czytelność, podpisy, brzydkie lub schematyczne miejsca, przypadkowe twarze. Błędy w rysunkach POPRAW od razu w A/src/<tablica>.py i złóż tablicę ponownie (sprawdz.py = 0 błędów). Większe upiększanie tylko tam, gdzie rysunek wyraźnie odstaje od reszty.`, { label: id, phase: 'Sprawdzenie z Bochenkiem', effort: 'high', model: 'opus', schema: RAP }))
  wynik[id] = r; return r
})
await Promise.all([...Object.values(obiet), ...kontrole])
return wynik
