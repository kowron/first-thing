export const meta = {
  name: 'gra-wyzwania',
  description: 'Gra: przegrywanie, punkty zapisu i zagrożenia z Junqueiry (sok żołądkowy, komórki M, makrofag, Panetha) – jeden Opus',
  phases: [{ title: 'Zagrożenia i punkty zapisu (Opus, jeden agent)' }],
}
const T3 = '/tmp/claude-0/s/560123589124/scratchpad/t3d', S = '/tmp/claude-0/s/560123589124/scratchpad'
const WSP = `Pisz po polsku. T3 = ${T3}, S = ${S}. PIERWSZA CZYNNOŚĆ: jeśli istnieje plik T3/STOP_NOWYCH, nie zaczynaj i zakończ z uwagą „nie zaczęte – STOP_NOWYCH”. Potem przeczytaj w całości T3/GRA.md (słowa użytkownika) i T3/BRIEF_GRA.md (kontrakt); jeśli istnieje T3/dziennik/GRA-<TWOJE ZLECENIE>.md, przejmij od miejsca przerwania. Zapisujesz tylko w T3/gra i dziennik; nic nie publikujesz.`
const RAP = { type: 'object', additionalProperties: false, required: ['gotowe', 'niegotowe', 'watpliwosci', 'uwagi'], properties: { gotowe: { type: 'array', items: { type: 'string' } }, niegotowe: { type: 'array', items: { type: 'string' } }, watpliwosci: { type: 'array', items: { type: 'string' } }, uwagi: { type: 'string' } } }

return await agent(`Jesteś „diamentowy generał”. TWOJE ZLECENIE: WYZWANIA.\n${WSP}

Zrób system przegrywania i punktów zapisu. Decyzja użytkownika i pełna lista zagrożeń: koniec T3/GRA.md, dział „PRZEGRYWANIE I PUNKTY ZAPISU”. Zagrożenie ma dawać frajdę i napięcie, a przy okazji uczyć: każde wynika z Junqueiry (fakty z numerami stron w gra/tresc/lista15_*.json, gotowe karty w karty15_*.json).
Twoje pliki: gra/wyzwania.js, gra/wyzwania.css, gra/wrogowie/*.js. W gra/gra.js wolno Ci dołożyć tylko krótkie uchwyty oznaczone // [wyzwania], bez zmiany i przestawiania innych linii (inni nakładają na ten plik własne podmiany). Silnika gra/silnik nie zmieniasz. Panel (mapa, karty, ustawienia) robi PANEL-GRY, krainy ust i jelit robią SWIAT-USTA i SWIAT-JELITA: czytaj ich dzienniki i dział GRA w USTALENIA.md.
(1) OSŁONKA ŚLUZOWA: mały, ładny wskaźnik i widoczna, połyskująca warstewka na maskotce; ubywa w soku, szybciej w strumieniu kwasu, odnawia się przy komórkach śluzowych i w dołeczkach. Ostrzeżenie, zanim się skończy (syczenie w obrazie, maskotka się krzywi i przyspiesza).
(2) PRZEGRANA: 1–2 sekundy, słodka i śmieszna (bąbelek, para, odbicie), jedno zdanie dlaczego, ze znakiem Junqueiry i stroną, i powrót do ostatniego punktu zapisu bez ładowania. Odkryte karty zostają. Kilka różnych zdań na każdy powód.
(3) PUNKTY ZAPISU: wejście do krainy, zejście do gruczołu, bezpieczne miejsca; krótki, dyskretny znak zapisu. Zapis w przeglądarce (brzuszek:gra:zapis), odporny na brak pamięci. Po ponownym wejściu gra pyta: dalej czy od początku.
(4) ZAGROŻENIA teraz, na gotowym odcinku: kwaśne jeziorko i strumienie z komórek okładzinowych pobudzanych rytmem posiłku; zwieracz odźwiernika; komórka M jako pułapka w dwunastnicy lub jelicie (na razie na próbę w dwunastnicy, docelowo grudki w jelicie krętym), z przeniesieniem na drugą stronę nabłonka; MAKROFAG goniący w blaszce właściwej: duża, miękka, pełzająca komórka z nibynóżkami i jądrem (bez twarzy, bez oczu), którą widać i czuć wcześniej, zwinnie omijalna, gubi trop po przeciśnięciu się przez szczelinę; IgA przyklejające się do futra i spowalniające; komórki Panetha tryskające ziarnami na dnie krypty. Każde jako osobny moduł z parametrami, żeby krainy mogły je rozstawiać polem groza.
(5) SPRAWIEDLIWIE: ostrzeżenie zawsze przed zagrożeniem, zawsze jest wyjście, nie da się utknąć ani wpaść w pętlę przegranych (po trzech przegranych w tym samym miejscu gra dyskretnie ułatwia). „Spokojny spacer” (brzuszek:gra:spokojny) wyłącza przegrywanie, zostawia widoki. Pauza zatrzymuje wszystko. „Mniej ruchu” wycisza wstrząsy.
(6) Dostępność i płynność: nic nie miga szybciej niż 3 razy na sekundę, na telefonie dodatkowo najwyżej 6 rysowań i 20 tys. trójkątów.
Sprawdź automatem (gracz próbny, który ucieka, i taki, który stoi) oraz własnymi zrzutami na telefonie i komputerze. Dziennik: T3/dziennik/GRA-WYZWANIA.md, wpis co 20–30 minut. CZAS: ok. 90 minut.

Na końcu krótki raport.`, { label: 'WYZWANIA', phase: 'Zagrożenia i punkty zapisu (Opus, jeden agent)', model: 'opus', effort: 'xhigh', schema: RAP })
