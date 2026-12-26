export const meta = {
  name: 'gra-przejscia',
  description: 'Gra: ciągła droga od ust do odbytu, przeciskanie w kulce przez zwieracze, nagłośnia za językiem (jeden Opus)',
  phases: [{ title: 'Przejścia i gardło (Opus)' }],
}
const T3 = '/tmp/claude-0/s/560123589124/scratchpad/t3d', S = '/tmp/claude-0/s/560123589124/scratchpad'
/* użytkownik: naraz najwyżej 10 punktów, Opus = 2, Sonnet = 1 */
const PUNKTY = 10; let zajete = 0; const czeka = []
const rusz = () => { while (czeka.length && zajete + czeka[0].w <= PUNKTY) { const q = czeka.shift(); zajete += q.w; q.r() } }
const praca = async (tresc, o) => { const w = o.model === 'opus' ? 2 : 1; await new Promise(r => { czeka.push({ w, r }); rusz() }); try { return await agent(tresc, o) } finally { zajete -= w; rusz() } }
const W = `Pisz po polsku. T3 = ${T3}, S = ${S}. OSZCZĘDZAJ LIMIT: czytaj tylko wskazane pliki. Nic nie publikujesz, gita nie ruszasz, zatrzymujesz tylko własne procesy, polecenia do minuty (dłuższe w tle). Co 15 minut jedna linia w dzienniku T3/dziennik/GRA-NAUKA.md (ze swoją nazwą).
ZASADA NA NOC (użytkownik): zwykłe rzeczy mają działać normalnie, bez udziwnień i bez wymyślania; wygląd może być spektakularny. Mechaniki NIE sprawdzaj długimi seriami prób (człowiek zrobi to lepiej): jeden krótki przebieg i obejrzane zrzuty; treść sprawdzaj porządnie z książką. Uwagi po ostatniej próbie: T3/GRA.md, dział „UWAGI PO PRÓBIE Z 23:00”.
Decyzje użytkownika: T3/GRA.md, dział „GRA MA NAUCZYĆ ROZDZIAŁÓW 15 I 16” razem z „Jak wygląda kolokwium” – przeczytaj je w całości.`
const RAP = { type: 'object', additionalProperties: false, required: ['gotowe', 'niegotowe', 'watpliwosci'], properties: { gotowe: { type: 'array', items: { type: 'string' } }, niegotowe: { type: 'array', items: { type: 'string' } }, watpliwosci: { type: 'array', items: { type: 'string' } } } }
const przejscia = praca(`Jesteś „diamentowy generał”. TWOJE ZLECENIE: PRZEJŚCIA.\n${W}

Jesteś właścicielem T3/gra (opis: gra/PROJEKT.md działy 0 i 0b; budowa node gra/narzedzia/buduj_gre2.mjs). Użytkownik po próbie na tablecie:
(1) CIĄGŁA DROGA: „przejścia dają uczucie przejścia ze świata do świata zamiast iścia po przewodzie pokarmowym”. Od warg do odbytu gracz ma po prostu IŚĆ: przełyk → wpust → żołądek → odźwiernik → dwunastnica → … → zastawka krętniczo-kątnicza → jelito grube → odbyt, a tak samo wyrostek, brodawka dwunastnicy i ujścia ślinianek. Przy każdym styku oba odcinki są narysowane naraz, dopasowane kształtem, barwą, wielkością i światłem; żadnego lotu po łuku, przeskoku, zasłony, zatrzymania ani zabierania sterowania na dłużej niż chwilę; nazwa odcinka zmienia się cicho.
(2) ZWIERACZE: „postać wylatuje poza świat, zamiast kurczyć się we wpuście, kulić się w kuleczkę; wypada poza ekran”. W zwężeniu maskotka zwija się w kulkę, spłaszcza i przeciska przez prawdziwy, narysowany zwieracz, po drugiej stronie sprężyście się rozwija. Zawsze w kadrze, zawsze wewnątrz narządu; kamera jedzie za nią tą samą drogą.
(3) ZMNIEJSZANIE SIĘ (gruczoły, kosmek, ząb, komórki): ta sama zasada: maskotka zwija się w kulkę i wskakuje do dołka, a ściana wokół rośnie w sposób ciągły; kamera zostaje za nią, nigdy na zewnątrz ściany; powrót tak samo.
(4) NAGŁOŚNIA LEŻY NA JĘZYKU (S/film2/naglosnia.jpg – obejrzyj): według Bochenka i siatki z atlasu (o-naglosnia) to cienki, sprężysty listek stojący ZA nasadą języka, wolnym brzegiem ku górze, z dołkami nagłośniowymi między nią a językiem; przy połykaniu odgina się do tyłu nad wejście do krtani. Popraw grubość, położenie, spoczynek i ruch (gra/narzedzia/usta_*.py, swiat/usta-material.js, gardlo.js). Przy okazji wygładź tępy koniec fałdu nalewkowo-nagłośniowego i sprawdź lot po kaszlu.
(5) DZIURA POD ŁAPAMI (to samo zdjęcie): wycinanie zasłaniających rzeczy dziurawi podłoże, na którym maskotka stoi. Wycinaj tylko to, co jest między kamerą a maskotką, nigdy podłoża.
Po zmianach kształtu: node gra/narzedzia/podpisy_licz.mjs. Sprawdzenie krótkie: jedno przejście całej trasy botem i arkusz klatek z każdego przejścia (co 0,2 s) – obejrzyj, czy maskotka jest w kadrze i czy wygląda to jak jeden przewód. Budowa cache/pt/p1.out.js i linia „DO PRÓBY P1” w T3/dziennik/GRA-PRZEJSCIA.md. CZAS: ok. 80 minut.

Na końcu krótki raport.`, { label: 'PRZEJŚCIA', phase: 'Przejścia i gardło (Opus)', model: 'opus', effort: 'xhigh', schema: RAP }).catch(e => ({ blad: String(e && e.message || e) }))
return await przejscia
