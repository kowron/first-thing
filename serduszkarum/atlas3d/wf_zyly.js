export const meta = {
  name: 'atlas-3d-zyly',
  description: 'Atlas 3D „Duży człowiek”: żyły – układ w silniku i panelu, regiony, kontrola z Bochenkiem (Opus 5.6, najwyżej 3 naraz)',
  phases: [{ title: 'Silnik, ciało, panel' }, { title: 'Żyły regionami' }, { title: 'Kontrola z Bochenkiem' }],
}
const T3 = '/tmp/claude-0/s/560123589124/scratchpad/t3d', A = '/tmp/claude-0/s/560123589124/scratchpad/atlas56'
const WSP = `Pisz po polsku. Budujemy trójwymiarowy atlas naczyń; tętnice są gotowe, teraz ŻYŁY do nauki anatomii według Bochenka. T3 = ${T3}, A = ${A}.
NAJPIERW: jeśli istnieje T3/dziennik/<TWOJE ZLECENIE>.md, ktoś już zaczął – przejmij od miejsca przerwania. Potem przeczytaj w całości T3/PLAN.md (cel, zasady, kontrakt) i T3/USTALENIA.md (ustalenia są długie: czytaj wpisy skierowane do Ciebie i ostatnie z każdego działu). Trzymaj się kontraktu: inni pracują równolegle na tych samych nazwach. Jeśli musisz coś w nim doprecyzować, dopisz to w T3/USTALENIA.md (krótko, z nazwą zlecenia) i zaglądaj tam co jakiś czas.
Masz pełną swobodę twórczą w obrębie kontraktu; użytkownik ocenił poprzednią wersję słowami „dupy nie urywa” i chce czegoś spektakularnego, a zarazem przejrzystego. Sam oglądaj swoje wyniki na zrzutach i poprawiaj, aż będą naprawdę świetne – ale dawkuj zrzuty rozsądnie i pilnuj czasu. Po każdym kroku 1–3 linie do dziennika.`
const RAP = { type: 'object', additionalProperties: false, required: ['gotowe', 'niegotowe', 'watpliwosci', 'uwagi'], properties: {
  gotowe: { type: 'array', items: { type: 'string' } }, niegotowe: { type: 'array', items: { type: 'string' } },
  watpliwosci: { type: 'array', items: { type: 'string' }, description: 'zgodność z Bochenkiem lub decyzje dla składającego' }, uwagi: { type: 'string', description: 'najwyżej 1200 znaków: pliki, jak uruchomić, ograniczenia' } } }
const Z = [
 ['UKŁADY', 'max', 1, `Żyły w silniku, panelu i planszach. Atlas tętnic jest skończony i OPUBLIKOWANY (działa w nim już przełącznik układów, przygotowany na żyły: USTALENIA.md, wpisy SKŁADANIE 22:05 i 22:58; T3/silnik/osadz3d.md); masz doprowadzić drugi układ na tym samym człowieku do tego samego poziomu (rozdział „Układy” w PLAN.md: zawsze jeden układ naraz). Dane: T3/dane3d_zyly.json (format jak dane3d.json, pierwszy punkt osi = ujście do rodzica; robi je python3 lib/zyly.py sklej z tego, co jest w T3/zyly – regiony dochodzą stopniowo; do tego czasu pracuj na próbnych cache/dane3d_zyly_proba.json), drzewo R/data/mapa_zyl.json. Zakres: (1) płynna zmiana układu z zachowaną kamerą, wyrastanie żył z pnia ku obwodowi, kolor i połysk (głęboki, chłodny błękit czytelny na obu motywach; żyły płucne czerwone, bo niosą krew utlenowaną; układ wrotny odróżnialny odcieniem), impuls krwi płynący DO serca, droga krwi od wybranej żyły do serca, sploty podświetlane jako całość, sceny ciała po wyborze (zatoki – otwarta czaszka, układ wrotny – wątroba szklista itd.), najważniejsze podpisy na całej postaci; (2) dwa schematy z właściwym słownictwem („Dopływy: ż. X”, „Uchodzi do: ż. Y” z zaznaczoną X; grubość rośnie ku ujściu); opis, wyszukiwarka, sprawdzian, numerki, ŁAC/ANG, stan, przyciski „W atlasie” z notatek o żyłach, płeć; (3) mały przełącznik „pokaż tętnice obok” (blade tło, domyślnie wyłączony); (4) plansze żył: te same 8 tematów z danymi żył, ujęcia dobrane do żył (np. zatoki opony, żyła wrotna, żyły skórne kończyn), tak samo podpisane w całości; buduj je dopiero, gdy będą regiony, ale przygotuj scenariusz i skrypt wcześniej. (5) LIMIT HOSTINGU: najwyżej 512 plików w całej stronie, dziś jest 495. Gdy żyły są w 3D, atlas 2D potrzebny jest już tylko dla układu oddechowego: przygotuj w silnik/wstaw3d_do_R.sh pominięcie plików 2D tętnic i żył (zostają pliki 17 tablic .odd.json z tłami i miniaturami), a wyjściem awaryjnym bez WebGL dla tętnic i żył zrób Plansze (działają bez WebGL) zamiast atlasu 2D; sprawdź, że żaden przycisk nie prowadzi do usuniętej tablicy. Docelowo razem ≤ 480 plików, żeby zostało miejsce na układ oddechowy. Na końcu przebuduj z kompletem regionów (poczekaj, aż powstaną: zyly/brzuch, klatka, zatoki, glowa, kg, miednica, kd .json; w tym czasie rób resztę) i uruchom wszystkie testy (rozszerz testy3d.js, testy_panel.js, testy_plansz.js o żyły). Niczego nie publikuj. CZAS: zakończ do 02:20 czasu polskiego (01:20 UTC, sprawdzaj poleceniem date).`],
 ['brzuch', 'xhigh', 2, 'Region „brzuch” (38 id): ż. główna dolna z dopływami, nerkowe, nadnerczowe, jądrowe/jajnikowe, wątrobowe, układ wrotny z krezkowymi i śledzionową (gałęzie jelitowe wzdłuż gotowych łuków tętniczych, po jednej żyle), przypępkowe, przeponowe dolne, lędźwiowe.'],
 ['klatka', 'xhigh', 2, 'Region „klatka” (47 id): ż. główna górna, ramienno-głowowe (obie), nieparzysta, nieparzysta krótka i dodatkowa, międzyżebrowe (obie strony), piersiowe wewnętrzne, dopływy śródpiersiowe, żyły serca z zatoką wieńcową w bruzdach serca, żyły płucne (z płuc do lewego przedsionka).'],
 ['zatoki', 'xhigh', 2, 'Region „zatoki” (50 id): zatoki opony twardej, żyły mózgu, śródkościa i wypustowe, oczodołu, czoła, ż. kręgowa z dopływami, sploty kręgowe wewnętrzne i zewnętrzne, międzykręgowe.'],
 ['glowa', 'xhigh', 2, 'Region „glowa” (50 id): ż. szyjna wewnętrzna (obie), twarzowa, zażuchwowa, szczękowe ze splotem skrzydłowym, językowa, gardłowe, tarczowe ze splotem, szyjna zewnętrzna i przednia z łukiem żylnym szyi.'],
 ['kg', 'xhigh', 2, 'Region „kg” (33 id): podobojczykowa (obie), pachowa, ramienne, żyły towarzyszące przedramienia i ręki, żyły skórne (odpromieniowa, odłokciowa, pośrodkowe – typ M według Bochenka, łuk i sieć grzbietowa ręki).'],
 ['miednica-kd', 'xhigh', 2, 'Regiony „miednica” (28 id) i „kd” (33 id) w dwóch plikach zyly/miednica.json i zyly/kd.json: biodrowe, dopływy ścienne i trzewne ze splotami (odbytniczy, pęcherzowy, sterczowy, maciczny, pochwowy – plec), udowa, głęboka uda, podkolanowa, żyły towarzyszące goleni i stopy, żyły skórne (odpiszczelowa, odstrzałkowa, łuk grzbietowy stopy, przeszywające). CZAS: ok. 60 minut.'],
]
const only = args && args.tylko ? new Set(args.tylko) : null
const LIM = (args && args.naraz) || 3
let wolne = LIM; const czeka = []
const bierz = () => wolne > 0 ? (wolne--, Promise.resolve()) : new Promise(r => czeka.push(r))
const oddaj = () => { const n = czeka.shift(); if (n) n(); else wolne++ }
const praca = async (f) => { await bierz(); try { return await f() } finally { oddaj() } }
const wynik = {}, obiet = {}
for (const [id, eff, typ, opis] of Z) {
  if (only && !only.has(id)) { obiet[id] = Promise.resolve(null); continue }
  const kto = eff === 'max' ? 'marszałek' : 'generał'
  obiet[id] = praca(() => agent(`Jesteś „diamentowy ${kto}”. TWOJE ZLECENIE: ${id}.\n${WSP}\n\n${typ === 2 ? 'Przeczytaj też w całości T3/BRIEF_REGION.md i T3/BRIEF_ZYLY.md i działaj według nich (dziennik: T3/dziennik/zyly-<region>.md). CZAS: ok. 45 minut; najpierw pnie i wszystkie id w poprawnym przebiegu, potem ozdobne drobiazgi.\n' : ''}${opis}\n\nNa końcu krótki raport.`, { label: id, phase: typ === 1 ? 'Silnik, ciało, panel' : 'Żyły regionami', effort: eff, model: 'opus', schema: RAP })).then(r => (wynik[id] = r, r))
}
const pozniej = [
 ['KONTROLA-Z1', 'xhigh', ['brzuch', 'klatka', 'miednica-kd'], 'Kontrola z Bochenkiem', 'brzuch, klatka, miednica, kd'],
 ['KONTROLA-Z2', 'xhigh', ['zatoki', 'glowa', 'kg'], 'Kontrola z Bochenkiem', 'zatoki, glowa, kg'],
].filter(([id]) => !only || only.has(id)).map(async ([id, eff, dep, faza, opis]) => {
  await Promise.all(dep.map(d => obiet[d]))
  const tresc = eff === 'max' ? opis : `Sprawdzasz i poprawiasz ŻYŁY 3D regionów: ${opis}. Przeczytaj też T3/BRIEF_REGION.md, T3/BRIEF_ZYLY.md i raporty tych regionów. Nie zakładaj, że żyły są dobre: szukaj błędów. Każdą żyłę z tych regionów (przydzial_zyly.json) porównaj z tekstem Bochenka: gdzie i po której stronie uchodzi, kolejność dopływów, przebieg względem tętnicy, kości i mięśni, otwory i kanały, liczba, ciągłość przedłużeń, styk z sąsiednim regionem i z tętnicami. Obejrzyj w lib/pokaz.py (razem z tętnicami regionu) z kilku stron, grupami. Oceń też urodę: patyki, kanty, przenikanie, kłębki splotów, za grube/za cienkie. Poprawiaj od razu w T3/zyly_src/<region>.py (autorzy skończyli). Wymóg: python3 lib/zyly.py sprawdz <region> bez nieuzasadnionych problemów, sklej bez UWAG, python3 spr_wym.py zyly bez braków w Twoich regionach. Raport w T3/raporty/${id}.md. CZAS: ok. 25 minut.`
  const r = await praca(() => agent(`Jesteś „diamentowy ${eff === 'max' ? 'marszałek' : 'generał'}”. TWOJE ZLECENIE: ${id}.\n${WSP}\n\n${tresc}\n\nNa końcu krótki raport.`, { label: id, phase: faza, effort: eff, model: 'opus', schema: RAP }))
  wynik[id] = r; return r
})
await Promise.all([...Object.values(obiet), ...pozniej])
return wynik
