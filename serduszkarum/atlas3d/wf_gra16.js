export const meta = {
  name: 'gra-podpisy-struktur',
  description: 'Gra: dyskretne podpisy struktur anatomicznych z Bochenka w świecie gry (jeden Opus)',
  phases: [{ title: 'Podpisy struktur (Opus)' }],
}
const T3 = '/tmp/claude-0/s/560123589124/scratchpad/t3d', S = '/tmp/claude-0/s/560123589124/scratchpad'
const W = `Pisz po polsku. T3 = ${T3}. OSZCZĘDZAJ LIMIT: czytaj tylko własny dziennik, wskazane pliki i wskazane fragmenty; nie czytaj całych briefów ani całego USTALENIA.md; obrazy oglądaj zbiorczo (arkusze), a nie po jednym. Zapisujesz tylko w T3, nic nie publikujesz, gita nie ruszasz, zatrzymujesz tylko własne procesy, polecenia do minuty (dłuższe w tle). Co 15 minut jedna linia w dzienniku: co gotowe, co dalej. Atlas ma być według Bochenka, dla studenta 1. roku.`
const RAP = { type: 'object', additionalProperties: false, required: ['gotowe', 'niegotowe', 'watpliwosci'], properties: { gotowe: { type: 'array', items: { type: 'string' } }, niegotowe: { type: 'array', items: { type: 'string' } }, watpliwosci: { type: 'array', items: { type: 'string' } } } }
return await agent(`Jesteś „diamentowy pułkownik”. TWOJE ZLECENIE: PODPISY-W-GRZE.\n${W}

Użytkownik po grze na tablecie: „Struktury niech będą podpisane, z Bochenka. Bo ja nie wiem, co to wystaje takie i pod czym jest szczelinka” (obok języka). Zrób w grze podpisy struktur, które widać dookoła: jak w atlasie, cienka linia i mała, jasna nazwa.
Właścicielem T3/gra jest teraz PO-TABLECIE (naprawia mechanikę). Ty piszesz tylko nowe pliki: gra/podpisy.js, gra/podpisy.css, gra/tresc/podpisy.json, gra/narzedzia/podpisy_*.mjs, i próbujesz na własnej kopii (np. gra_pd). Wpięcie to najwyżej kilka linii w gra.js – opisz je w T3/USTALENIA.md, dział GRA, i w T3/dziennik/GRA-PO-TABLECIE.md.
(1) DANE: dla każdej krainy i mikroświata lista struktur, które naprawdę są w niej narysowane (przeczytaj gra/swiat/*.js i tory), z miejscem (s, th lub punkt), nazwą polską i łacińską. Makroskopowe nazwy i miejsca TYLKO z Bochenka (T3/pok_dane/*.json – te same id co w atlasie, ze stroną); struktury mikroskopowe tylko z Junqueiry (T3/gra/tresc/karty15_*, karty16_*). W jamie ustnej szczególnie dokładnie: język, brzeg i spód języka, wędzidełko, fałd strzępiasty, okolica podjęzykowa, mięsko podjęzykowe, fałd podjęzykowy, przedsionek, dziąsło, wędzidełka warg, brodawka przyusznicza, łuki językowo- i gardłowo-podniebienny, migdałek, dół migdałkowy, języczek, podniebienie, fałdy poprzeczne, zęby. Wyjaśnij w raporcie, czym jest „szczelina obok języka, z czymś, co wystaje” (kraina jama-ustna) i podpisz ją.
(2) WYGLĄD: naraz najwyżej 3 podpisy na telefonie, 4 na tablecie, 5 na komputerze; pojawiają się, gdy struktura jest blisko i na nią patrzysz, znikają płynnie; nigdy na maskotce, karcie ani przyciskach; kropka tylko na widocznym miejscu tej struktury (sprawdzenie zasłaniania); nazwa jako mały napis z delikatnym cieniem, bez ramek, w kolorze źródła (Bochenek – zielonkawy, Junqueira – fioletowy odcień). Stuknięcie nazwy pokazuje jedno zdanie z tabliczki, jeśli jest. Przełącznik w ustawieniach „Podpisy struktur” (domyślnie włączone), język ŁAC/ANG jak w grze.
(3) PRÓBY: w każdej krainie 6 miejsc × 4 kierunki: 0 podpisów na niewłaściwej strukturze i 0 w pustce, limity zachowane, bez skoków; koszt najwyżej 0,3 ms na klatkę; zrzuty telefon (844×390) i tablet na arkuszach obejrzyj i popraw.
Dziennik T3/dziennik/GRA-PODPISY.md, na końcu „PODPISY GOTOWE”. CZAS: ok. 60 minut.

Na końcu krótki raport.`, { label: 'PODPISY-W-GRZE', phase: 'Podpisy struktur (Opus)', model: 'opus', effort: 'high', schema: RAP })
