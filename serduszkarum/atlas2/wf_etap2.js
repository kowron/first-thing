export const meta = {
  name: 'atlas-zyly-oddechowy',
  description: 'Atlas 2, etap 2: żyły na podkładach tętnic, układ oddechowy, silnik i sprawdzenie z Bochenkiem (Opus 5.6, najwyżej 6 naraz)',
  phases: [{ title: 'Tablice i silnik' }, { title: 'Sprawdzenie z Bochenkiem' }],
}
const A = '/tmp/claude-0/s/560123589124/scratchpad/atlas56'
const R = '/home/user/first-thing/serduszkarum'
const WSP = `Pisz po polsku. Pracujesz przy nowym atlasie naczyń (dział Serduszkarum strony do nauki anatomii według Bochenka).
A = ${A}, S = /tmp/claude-0/s/560123589124/scratchpad, R = ${R}.
NAJPIERW: jeśli istnieje A/dziennik/<TWOJE ZLECENIE>.md, ktoś już zaczął – przejmij od miejsca przerwania. Potem przeczytaj A/PLAN_2.md (bieżący etap), A/PLAN.md (zasady), A/BRIEF_RYSOWNIK.md (część „Ustalenia po wzorcu” ma pierwszeństwo) i A/KONTRAKT.md. Obejrzyj jeden–dwa arkusze A/podglad/_ark/*.png (gotowe tablice tętnic) – taki ma być poziom. Format żył i obszarów: A/KONTRAKT_2.md; jeśli jeszcze go nie ma, zacznij od faktów i podkładów nowych tablic i zaglądaj co kilka minut.
ZASADY: tylko swoje pliki w A; bez gita, bez publikacji, bez wysyłania czegokolwiek na zewnątrz, bez uruchamiania innych agentów. Nie kopiuj tekstu książki ani skanów do plików atlasu. 100% według Bochenka, nic z pamięci. Rysunek własny. Żadnych twarzy ani stworków z narządów lub przedmiotów (zwykły rysunek człowieka jest w porządku). Po każdym kroku dopisz 1–3 linie do dziennika, bo praca może zostać przerwana przez limit. Pracuj oszczędnie: nie czytaj wielkich plików w całości, nie oglądaj obrazów bez potrzeby, polecenia dłuższe niż minuta dziel. Na maszynie pracuje naraz do 6 osób na 4 rdzeniach: nie uruchamiaj więcej niż jednego malowania naraz.`
const RAP = { type: 'object', additionalProperties: false, required: ['gotowe', 'niegotowe', 'watpliwosci', 'uwagi'], properties: {
  gotowe: { type: 'array', items: { type: 'string' }, description: 'id gotowych tablic lub funkcji (sprawdz.py = 0 błędów)' },
  niegotowe: { type: 'array', items: { type: 'string' } },
  watpliwosci: { type: 'array', items: { type: 'string' }, description: 'zgodność z Bochenkiem: id, strona, co mówi książka, co pokazuje rysunek/dane' },
  uwagi: { type: 'string', description: 'najwyżej 1200 znaków' } } }
const Z = [
 ['SILNIK2', 'xhigh', `Zlecenie SILNIK2. CZĘŚĆ 1 (najwyżej 20 minut, inni na to czekają): rozszerz zgodnie wstecz A/lib (atlaslib.py, sprawdz.py, spis.py, podglad.js) o drzewa mapa_zyl.json i mapa_odd.json, pliki <tablica>.zyly.json na wspólnym podkładzie, nowe tablice z PLAN_2.md i obszary/linie/punkty układu oddechowego; opisz w A/KONTRAKT_2.md (krótko, z wzorem skryptu żył i wzorem tablicy oddechowej) i zrób działającą próbkę (jedna żyła na tablicy reka, jeden obszar). Przydziel w spis.py każde id żył i oddechowego do tablicy głównej. Limit wagi: podkład 250 KB, JSON każdego układu 80 KB. CZĘŚĆ 2: przeglądarka (punkt wyjścia: A/silnik, opis A/silnik/osadz.md): przełącznik Tętnice / Żyły / Oddechowy / Wszystko w nowym atlasie dla wszystkich funkcji (wyszukiwarka po wszystkich układach, okolice i lista tablic zależne od układu, droga krwi żył = od naczynia do serca, ster, schemat, sprawdzian, numerki, legenda, opis, język z angielskim jak dotąd, pamięć stanu ze starego zapisu, _t, karta w notatce, przyciski „W atlasie” także w notatkach o żyłach i oddechowym). Dla żył: „uchodzi do” i „dopływy” zamiast „odchodzi od” i „gałęzie”. Dla oddechowego: „część” / „składa się z”, ponowne dotknięcie schodzi głębiej. Dopóki jakiejś tablicy nie ma, elegancko ją pomijaj. Na końcu przygotuj w zloz_atlas.py i latkach usunięcie starego atlasu z budowy strony (R nie zmieniaj; opisz w osadz.md; osoba składająca uruchomi wstaw_do_R.sh). Drobiazgi zgłoszone wcześniej: na telefonie przyciski ujęć i przejść zasłaniają napisy ujęć i kawałki rysunku (przedramie, pachwina, szyja, glowa-bok) – zarezerwuj na nie miejsce. Rozbuduj A/silnik/testy.js o żyły, oddechowy i Wszystko (4 szerokości, la i en).`],
 ['Z1', 'xhigh', 'Żyły: nowa tablica zatoki, potem mozg, oczodol, rdzen (sploty kręgowe wewnętrzne i zewnętrzne, żż. trzonów, międzykręgowe). Kora i podstawa czaszki: src/_T4_wspolne.py, _T2_wspolne.py.'],
 ['Z3', 'xhigh', 'Żyły: nowe tablice nieparzyste i wrotna (dopływy, gałęzie w wątrobie, zespolenia z żyłami przełyku, odbytnicy i przypępkowymi), potem aorta-brzuszna (ż. główna dolna i dopływy), pien-trzewny, krezkowe. Oraz dwie brakujące tętnice z PLAN_2.md. Wątroba od dołu: S/brz56/ryc/src (wneka-twory, watroba-dolna, zyla-wrotna).'],
 ['O2', 'xhigh', 'Oddechowy: krtan-chrzastki, krtan-wiezadla, krtan-jama, krtan-miesnie. Jedna wspólna geometria krtani (cm) w src/_O2_wspolne.py: przód, tył, bok, przekroje. To najczęściej pytany narząd – wszystkie 124 struktury z danych muszą dać się dotknąć i być rozpoznawalne.'],
 ['O1', 'xhigh', 'Oddechowy: nos, jama-nosowa-sciany, zatoki-nosa (część nosowa i ustna gardła na jama-nosowa-sciany). Wspólna geometria: src tablicy jama-nosowa (T3), glowa-bok (T2). Nos zewnętrzny rysuj jako rzeczową rycinę anatomiczną (okolica nosa, nie cała twarz).'],
 ['O4', 'xhigh', 'Oddechowy: pluco-prawe, pluco-lewe, segmenty, naczynia-pluc. Powierzchnie żebrowa i śródpiersiowa, wnęka z kolejnością tworów po obu stronach, wyciski, szczeliny, segmenty według Bochenka.'],
 ['Z2', 'xhigh', 'Żyły na tablicach: szyja, glowa-bok, szczekowa (splot skrzydłowy, żż. szczękowe), jezyk-gardlo oraz jama-nosowa i ucho (tylko te żyły, które są w danych). Osie tętnic i mięśni bierz ze skryptów tych tablic.'],
 ['Z4', 'xhigh', 'Żyły: serce (zatoka wieńcowa z dopływami, żż. przednie), aorta-piersiowa (ż. główna górna, żż. ramienno-głowowe, ich dopływy śródpiersiowe), klatka-przod, a na końcu calosc (pnie żylne na postaci startowej).'],
 ['Z5', 'high', 'Żyły na tablicach: miednica-meska, miednica-zenska, krocze, pachwina (sploty: odbytniczy, pęcherzowy, sterczowy, maciczny, pochwowy, krzyżowy).'],
 ['Z6', 'high', 'Żyły: nowa tablica zyly-kg (powierzchowne kończyny górnej: odpromieniowa, odłokciowa, pośrodkowa łokcia, łuk grzbietowy…), potem głębokie na pacha, ramie, przedramie, reka. Oraz pięć brakujących tętnic z PLAN_2.md na pacha, ramie, przedramie.'],
 ['Z7', 'high', 'Żyły: nowa tablica zyly-kd (powierzchowne kończyny dolnej: odpiszczelowa, odstrzałkowa, łuk grzbietowy stopy…), potem głębokie na udo, kolano, podudzie, stopa.'],
 ['O3', 'high', 'Oddechowy: odd-calosc (PIERWSZA; ekran startowy tego układu, z polami jak w calosc.json), tchawica, oskrzela (drzewo z segmentowymi prawymi i lewymi, dalej oskrzeliki, przewodziki i pęcherzyki w powiększeniu).'],
 ['O5', 'high', 'Oddechowy: oplucna, granice-oplucnej, srodpiersie. Granice: rzut na klatkę od przodu i z tyłu z liniami orientacyjnymi i poziomami żeber według Bochenka; użyj szkieletu klatki z src/_T1_wspolne.py.'],
]
const K = [
 ['KZ1', ['Z1', 'Z2'], 'ŻYŁY: zatoki, mozg, oczodol, rdzen, szyja, glowa-bok, szczekowa, jezyk-gardlo, jama-nosowa, ucho'],
 ['KZ2', ['Z3', 'Z4', 'Z5'], 'ŻYŁY: nieparzyste, wrotna, aorta-brzuszna, pien-trzewny, krezkowe, serce, aorta-piersiowa, klatka-przod, calosc, miednice, krocze, pachwina (oraz nowe tętnice nadnerczowa dolna i lędźwiowa najniższa)'],
 ['KZ3', ['Z6', 'Z7'], 'ŻYŁY: zyly-kg, pacha, ramie, przedramie, reka, zyly-kd, udo, kolano, podudzie, stopa (oraz pięć nowych tętnic na pacha, ramie, przedramie)'],
 ['KO1', ['O1', 'O2'], 'ODDECHOWY: nos, jama-nosowa-sciany, zatoki-nosa, krtan-chrzastki, krtan-wiezadla, krtan-jama, krtan-miesnie'],
 ['KO2', ['O3', 'O4', 'O5'], 'ODDECHOWY: odd-calosc, tchawica, oskrzela, pluco-prawe, pluco-lewe, segmenty, naczynia-pluc, oplucna, granice-oplucnej, srodpiersie'],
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
  obiet[id] = praca(() => agent(`Jesteś „diamentowy ${eff === 'xhigh' ? 'generał' : 'pułkownik'}”. TWOJE ZLECENIE: ${id}.\n${WSP}\n\n${opis}\n\n${id === 'SILNIK2' ? '' : 'Każdą tablicę doprowadź do końca (sprawdz.py = 0 błędów, zrzuty PC i telefonu obejrzane krytycznie), dopiero potem następna. Struktury i id: A/tablice/spis.json. '}Na końcu krótki raport.`, { label: id, phase: 'Tablice i silnik', effort: eff, model: 'opus', schema: RAP })).then(r => (wynik[id] = r, r))
}
const kontrole = K.filter(([id]) => !only || only.has(id)).map(async ([id, dep, tab]) => {
  await Promise.all(dep.map(d => obiet[d]))
  const r = await praca(() => agent(`Jesteś „diamentowy pułkownik”. TWOJE ZLECENIE: ${id} – sprawdzenie z Bochenkiem tablic: ${tab}.\n${WSP}\n\nNie zakładaj, że rysunki są dobre: szukaj błędów. Dla każdej tablicy: (1) każdą strukturę z tekstem Bochenka (żyły: t. V, oddechowy: t. IV) – położenie, dopływy i ujście albo części i sąsiedztwo, po której stronie, przed/za czym, kształt i liczba, strona ciała, przejścia do właściwych tablic, ciągłość z sąsiednią tablicą, zgodność obszaru dotyku z rysunkiem; (2) opisy tych struktur w R/data/mapa_zyl.json albo mapa_odd.json słowo po słowie (błędy i braki dopisz do A/raporty/${id}_dane.json jako listę {"id","pole","jest","ma_byc","strona"}; danych nie zmieniaj); przejrzyj też A/raporty/<Z…/O…>_dane.json rysowników i potwierdź albo odrzuć ich wpisy (pole "ok": true/false); (3) wygląd na PC i telefonie: czytelność, podpisy, brzydkie lub schematyczne miejsca, przypadkowe twarze. Błędy w rysunkach POPRAW od razu w skryptach A/src/ i złóż tablicę ponownie (sprawdz.py = 0 błędów). Większe upiększanie tylko tam, gdzie rysunek wyraźnie odstaje od reszty.`, { label: id, phase: 'Sprawdzenie z Bochenkiem', effort: 'high', model: 'opus', schema: RAP }))
  wynik[id] = r; return r
})
await Promise.all([...Object.values(obiet), ...kontrole])
return wynik
