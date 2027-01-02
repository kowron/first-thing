export const meta = {
  name: 'gra-wejscie',
  description: 'Gra: wejście z atlasu – maskotka upuszczana na przewód pokarmowy jak ludzik w mapach (jeden Opus)',
  phases: [{ title: 'Wejście z atlasu (Opus, jeden agent)' }],
}
const T3 = '/tmp/claude-0/s/560123589124/scratchpad/t3d', S = '/tmp/claude-0/s/560123589124/scratchpad'
const WSP = `Pisz po polsku. T3 = ${T3}, S = ${S}. PIERWSZA CZYNNOŚĆ: jeśli istnieje plik T3/STOP_NOWYCH, nie zaczynaj i zakończ z uwagą „nie zaczęte – STOP_NOWYCH”. Potem przeczytaj w całości T3/GRA.md (słowa użytkownika) i T3/BRIEF_GRA.md (kontrakt); jeśli istnieje T3/dziennik/GRA-<TWOJE ZLECENIE>.md, przejmij od miejsca przerwania. Zapisujesz tylko w T3/gra i dziennik; nic nie publikujesz.`
const RAP = { type: 'object', additionalProperties: false, required: ['gotowe', 'niegotowe', 'watpliwosci', 'uwagi'], properties: { gotowe: { type: 'array', items: { type: 'string' } }, niegotowe: { type: 'array', items: { type: 'string' } }, watpliwosci: { type: 'array', items: { type: 'string' } }, uwagi: { type: 'string' } } }

return await agent(`Jesteś „diamentowy pułkownik”. TWOJE ZLECENIE: WEJSCIE.\n${WSP}

Wejście do gry z atlasu układu pokarmowego w Brzuszku, wzorowane na ludziku z map: mała maskotka z podpisem „połącz anatomię z histologią”, którą łapie się i upuszcza na przewód pokarmowy na modelu 3D. Przeczytaj GRA.md (słowa użytkownika o ludziku), silnik/osadz_pok.md i T3/USTALENIA.md, dział GRA.
Twoje pliki: silnik/wejscie_gry.js, silnik/wejscie_gry.css, gra/wejscie/*. Atlas jest opublikowany i wspólny z Serduszkarum, a równolegle ktoś może poprawiać drobiazgi w silnik/app3d.js i atlas3d_src: tam wolno Ci dołożyć tylko krótkie uchwyty oznaczone // [gra], działające WYŁĄCZNIE w Brzuszku w układzie „Pokarmowy” (Serduszkarum ma pozostać bez zmian). gra/gra.js i silnik gry należą do SCALENIE; czego potrzebujesz (start w danym miejscu, wyjście z miejscem), wpisz do USTALENIA.md i użyj kontraktu Gra.otworz(el, {start, na:{wyjdz}}).
(1) Przycisk z maskotką w rogu atlasu (na telefonie nie zasłania ikon i kart; w pierwszych dniach delikatnie zachęca, bez ciągłego ruchu na pełnym ekranie).
(2) Łapanie i przeciąganie palcem albo myszą: maskotka dynda, macha łapkami; przewód pokarmowy się rozświetla, reszta ciała szklista, pod palcem nazwa miejsca („wyląduj: żołądek”), podświetlony odcinek przyciąga. Przeciąganie nie może się mylić z obracaniem modelu jednym palcem. Drugi sposób bez przeciągania (także klawiaturą): stuknięcie w maskotkę, potem w narząd albo wybór z krótkiej listy.
(3) Upuszczenie: spadek, zbliżenie kamery do narządu, wejście przez ścianę w światło przewodu i płynne przejście do gry, w tym miejscu przewodu, na które upuszczono (od ust do odbytu; wątroba, trzustka, ślinianki: „wkrótce”). Upuszczenie obok: maskotka wraca na przycisk, bez komunikatów o błędzie.
(4) Pliki gry pobierane dopiero przy upuszczeniu (z wyprzedzeniem przy złapaniu), z ładnym, krótkim wskaźnikiem; gdy sieć zawiedzie, spokojny powrót do atlasu. Brak WebGL: przycisku nie ma.
(5) Wyjście z gry: powrót do atlasu, wybrany narząd, w którym skończyła maskotka; karta narządu dostaje przycisk „Wejdź do środka”, a przyciski „W atlasie” w notatkach działają jak dotąd.
(6) Osadzenie: gra w brzuszek/gra/ (najwyżej 40 plików), dopisanie do silnik/zloz_pok.py i wstaw_pok_do_B.sh jako osobny krok, który da się wyłączyć (dopóki gra nie jest gotowa, publikowany atlas ma być bez przycisku). Atlas zwalnia kartę graficzną, gdy gra jest otwarta, i wraca po wyjściu (wzór: a.spij()).
Do prób weź obecną grę (gra/narzedzia/buduj_gre.mjs, gra/podglad). Sprawdź na telefonie 390×780 (dotyk), tablecie i komputerze: przeciąganie, stuknięcie, upuszczenie obok, wejście i wyjście 5 razy z rzędu bez wycieku pamięci; testy_pok.js i testy_panel.js --szybko bez nowych błędów.
Dziennik: T3/dziennik/GRA-WEJSCIE.md. CZAS: ok. 75 minut.

Na końcu krótki raport.`, { label: 'WEJSCIE', phase: 'Wejście z atlasu (Opus, jeden agent)', model: 'opus', effort: 'high', schema: RAP })
