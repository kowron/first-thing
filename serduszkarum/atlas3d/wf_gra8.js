export const meta = {
  name: 'gra-wersja1-wykonczenie',
  description: 'Gra, wersja 1: wykończenie całości przed publikacją – kamera, sterowanie, karty, wejście z atlasu, próby (jeden Opus)',
  phases: [{ title: 'Wykończenie wersji 1 (Opus, jeden agent)' }],
}
const T3 = '/tmp/claude-0/s/560123589124/scratchpad/t3d', S = '/tmp/claude-0/s/560123589124/scratchpad'
const W = `Pisz po polsku. T3 = ${T3}. OSZCZĘDZAJ LIMIT: czytaj tylko własny dziennik, wskazane pliki i wskazane fragmenty; nie czytaj całych briefów ani całego USTALENIA.md; obrazy oglądaj zbiorczo (arkusze), a nie po jednym. Zapisujesz tylko w T3, nic nie publikujesz, gita nie ruszasz, zatrzymujesz tylko własne procesy, polecenia do minuty (dłuższe w tle). Co 15 minut jedna linia w dzienniku: co gotowe, co dalej. Atlas ma być według Bochenka, dla studenta 1. roku.`
const RAP = { type: 'object', additionalProperties: false, required: ['gotowe', 'niegotowe', 'watpliwosci'], properties: { gotowe: { type: 'array', items: { type: 'string' } }, niegotowe: { type: 'array', items: { type: 'string' } }, watpliwosci: { type: 'array', items: { type: 'string' } } } }
return await agent(`Jesteś „diamentowy generał”. TWOJE ZLECENIE: GRA-WYKONCZENIE1.\n${W}

Gra „Spacer po przewodzie pokarmowym”, wersja 1 jest scalona (SCALENIE). Doprowadzasz ją do stanu, w którym można ją publikować i w którym użytkownikowi zostaną tylko drobne błędy z prawdziwego telefonu. Przeczytaj: T3/GRA.md (tylko działy od „PRZEGRYWANIE” do końca), T3/gra/PROJEKT.md dział 0, ostatnie 60 linii T3/dziennik/GRA-SCALENIE.md oraz „niegotowe” i „wątpliwości” z niego. Jesteś właścicielem gra/gra.js, gra/silnik, gra/panel*, gra/wyzwania.js, gra/wrogowie, gra/wejscie i krain rozdziału 15. Plików wątroby i trzustki (wersja 2) nie ruszasz.
Zrób po kolei:
(1) Kamera: resztki skoków (przedsionek między policzkiem a zębami, wejście do krtani, zamykający się odźwiernik, ruch nagłośni). Miara: narzedzia/calosc_kamera.js – skoki i drgania tam–z powrotem poniżej 40 na 64 tys. klatek, nic nie zasłania ponad 35% ekranu przed maskotką (dodaj pomiar).
(2) Droga „na piechotę” w obie strony samymi przyciskami, bez ustawiania maskotki przez skrypt: dojście do wpustu od strony żołądka i do zastawki; nigdzie nie da się utknąć.
(3) 4 karty o migdałku (gra/tresc/karty14_migdalek.json) porównaj ze skanem Junqueiry (${S}/zrodla_dod/junqueira.pdf, strony książki 295 i 299–300 = pdf o 11 dalej) i popraw.
(4) Wejście z atlasu i wyjście: wyjście w innym narządzie niż start wybiera w atlasie właściwy narząd; 5 wejść i wyjść bez wycieku; telefon trzymany pionowo → gra pozioma → atlas pionowy.
(5) Gra na telefonie 844×390 i 780×360: wszystko mieści się i jest czytelne, karta nie zasłania maskotki ani przycisków, pola dotyku min. 44 px, dziennik i mapa wygodne w poziomie; tablet i komputer (WASD, chwytanie myszy z awaryjnym przeciąganiem).
(6) Płynność: pierwszy obraz po starcie możliwie szybko (najpierw kraina, w której się zaczyna, reszta w tle), brak zacięć przy wejściu do mikroświatów, pamięć nie rośnie po trzech pełnych przejściach; automatyczne obniżanie jakości.
(7) Trudność: średnia; przy zwykłym bieganiu z makrofagiem wygrywa się częściej niż przegrywa; pierwsze spotkanie z każdym zagrożeniem jest łagodniejsze.
(8) Pełny zestaw prób na ostatnim pliku na trzech ekranach (droga, zejścia, przegrane, karty 224/224, kamera) i jedno przejście „oczami studenta”: 20 zrzutów z różnych krain obejrzyj na arkuszach i popraw brzydkie miejsca.
Dziennik: T3/dziennik/GRA-WYKONCZENIE1.md. Na końcu wpis „WERSJA 1 GOTOWA DO PUBLIKACJI” z uczciwą listą tego, czego nie sprawdzono. CZAS: ok. 90 minut.

Na końcu krótki raport.`, { label: 'GRA-WYKONCZENIE1', phase: 'Wykończenie wersji 1 (Opus, jeden agent)', model: 'opus', effort: 'xhigh', schema: RAP })
