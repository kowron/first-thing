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
 ['UKŁADY', 'max', 1, `Żyły w silniku, panelu i planszach. Atlas tętnic jest skończony i opublikowany; masz dodać drugi układ na tym samym człowieku (rozdział „Układy” w PLAN.md: zawsze jeden układ naraz). Dane: T3/dane3d_zyly.json (format jak dane3d.json, pierwszy punkt osi = ujście do rodzica; robi się poleceniem python3 lib/zyly.py sklej z tego, co jest w T3/zyly – regiony dochodzą stopniowo, na razie zrób własny skrypt próbny z żył bazy, osobny plik), drzewo R/data/mapa_zyl.json. Zakres: przełącznik Tętnice/Żyły (Oddechowy na razie do atlasu 2D) z płynną zmianą i zachowaną kamerą; wyrastanie żył przy przybliżaniu (z pnia ku obwodowi), kolor i połysk żył (głęboki, chłodny błękit czytelny na obu motywach; żyły płucne czerwone, bo niosą krew utlenowaną; układ wrotny odróżnialny odcieniem), impuls krwi płynie DO serca, droga krwi od wybranej żyły do serca; dwa schematy z właściwym słownictwem („Dopływy: ż. X” i „Uchodzi do: ż. Y” z zaznaczoną X, grubość rosnąca ku ujściu); opis „Uchodzi do / Dopływy”; sploty jako siatki (cała siatka jednego id podświetla się razem); wyszukiwarka, sprawdzian, numerki, ŁAC/ANG, stan, przyciski „W atlasie” z notatek o żyłach, płeć, warstwy; skala przybliżenia, przy której widać żyły skórne. Tętnice można włączyć obok żył jako blade tło jednym małym przełącznikiem „pokaż tętnice obok” (domyślnie wyłączone). Plansze dla żył: użyj tych samych 8 kompozycji z danymi żył, jeśli moduł plansz na to pozwala. Miniatury, testy (rozszerz testy3d.js i testy_panel.js). CZAS: ok. 60 minut.`],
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
  const tresc = eff === 'max' ? opis : `Sprawdzasz i poprawiasz ŻYŁY 3D regionów: ${opis}. Nie zakładaj, że są dobre: szukaj błędów. Dla każdej tętnicy z tych regionów (przydzial_zyly.json, skrypty zyly_src/, dane zyly/) porównaj z tekstem Bochenka (strony w danych): początek i kolejność odejść na rodzicu, strona, co mija przed/za/pod czym, otwory i kanały, zakończenie, liczba gałęzi, ciągłość przedłużeń, zgodność z sąsiednim regionem; obejrzyj w lib/pokaz.py z kośćmi, mięśniami i narządami z kilku stron (grupami, nie po jednej). Oceń też urodę: patyki, kanty, przenikanie się naczyń, sztuczne równoległości, za grube/za cienkie, brzydkie końce. Poprawiaj od razu w T3/tetnice_src/<region>.py (autorzy skończyli). Wymóg: python3 lib/tetnice.py sprawdz <region> bez nieuzasadnionych problemów i sklej bez UWAG dla tych regionów. BRAKI Z WYMIENIANKI: każda tętnica wymieniona w wymieniance musi być narysowana – nowe id Twoich regionów są w przydzial.json i w danych, ale jeszcze bez rysunku (tabela w PLAN.md, rozdział „ZASADA UŻYTKOWNIKA”); dorysuj je według książki, a na końcu uruchom python3 spr_wym.py. Przeczytaj też T3/BRIEF_REGION.md i raporty regionów; propozycje poprawek danych potwierdź lub odrzuć i zapisz w T3/raporty/${id}_dane.json (lista {"id","pole","jest","ma_byc","strona","ok"}). CZAS: ok. 35 minut.`
  const r = await praca(() => agent(`Jesteś „diamentowy ${eff === 'max' ? 'marszałek' : 'generał'}”. TWOJE ZLECENIE: ${id}.\n${WSP}\n\n${tresc}\n\nNa końcu krótki raport.`, { label: id, phase: faza, effort: eff, model: 'opus', schema: RAP }))
  wynik[id] = r; return r
})
await Promise.all([...Object.values(obiet), ...pozniej])
return wynik
