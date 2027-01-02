export const meta = {
  name: 'gra-panel',
  description: 'Gra: obsługa gry od początku do końca (jeden Sonnet): dziennik miejsc, mapa, ustawienia, karty ze zdjęciami, język',
  phases: [{ title: 'Obsługa gry (Sonnet, jeden agent)' }],
}
const T3 = '/tmp/claude-0/s/560123589124/scratchpad/t3d', S = '/tmp/claude-0/s/560123589124/scratchpad'
const WSP = `Pisz po polsku. T3 = ${T3}, S = ${S}. PIERWSZA CZYNNOŚĆ: jeśli istnieje plik T3/STOP_NOWYCH, nie zaczynaj i zakończ z uwagą „nie zaczęte – STOP_NOWYCH”. Potem przeczytaj w całości T3/GRA.md (słowa użytkownika) i T3/BRIEF_GRA.md (kontrakt); jeśli istnieje T3/dziennik/GRA-<TWOJE ZLECENIE>.md, przejmij od miejsca przerwania. Zapisujesz tylko w T3/gra i dziennik; nic nie publikujesz.`
const RAP = { type: 'object', additionalProperties: false, required: ['gotowe', 'niegotowe', 'watpliwosci', 'uwagi'], properties: { gotowe: { type: 'array', items: { type: 'string' } }, niegotowe: { type: 'array', items: { type: 'string' } }, watpliwosci: { type: 'array', items: { type: 'string' } }, uwagi: { type: 'string' } } }

return await agent(`Jesteś „złoty generał”. TWOJE ZLECENIE: PANEL-GRY.\n${WSP}

To jest długa robota jednoosobowa. Jesteś od teraz właścicielem gra/panel.js i gra/panel.css oraz nowych plików gra/panel/*.js. Przeczytaj gra/PROJEKT.md i gra/gra.js (tylko czytasz: gdy potrzebujesz czegoś od gra.js, wpisz prośbę do T3/USTALENIA.md, dział GRA, i zrób po swojej stronie tyle, ile się da; w kopii próbnej wolno Ci dołożyć brakujący uchwyt). Równolegle inni robią krainy gra/swiat (jama ustna, jelita) – ich plików nie ruszasz.
Zrób porządnie i ładnie, w stylu tego, co już jest:
(1) KARTY: krótka, sama się pojawia i sama znika; „Więcej” rozwija pełny tekst z punktami, tabelą, ramką kliniczną i zdjęciem preparatu (gra/preparaty/spis.json, gdy powstanie; podpis autorów i licencji zawsze widoczny). Od pierwszego spojrzenia widać, czy to Junqueira, czy Bochenek (inny kolor, kształt, stały znak ze stroną). Czytelne na telefonie 390×780, nie zasłaniają maskotki; na komputerze z boku. Karty powiązane jako odnośniki. Nie zalewać gracza: naraz jedna, spokojna kolejka.
(2) DZIENNIK ODKRYTYCH MIEJSC: wszystkie 220 kart z gra/tresc/karty15_{A,B,C,D}.json ułożone według drogi przez przewód; odkryte można czytać i powtarzać, nieodkryte pokazują tylko miejsce; licznik odkryć na krainę; wyszukiwarka; osobno filtr Junqueira i Bochenek; przycisk „zabierz mnie tam”. Zapis w przeglądarce pod kluczem brzuszek:gra:* (odporny na brak dostępu do pamięci).
(3) MAPA całego przewodu od ust do odbytu w rogu i na pełnym ekranie: gdzie jestem, co odkryte, skok do krainy. Rysowana z torów (gra/tory, pok/tor_*.json) jako prosty, ładny kształt przewodu; bez postaci człowieka z twarzą.
(4) USTAWIENIA: czułość kamery, odwrócenie osi, jakość (sama / telefon / tablet / komputer), mniej ruchu, wielkość liter, nazwy łacińskie albo angielskie (klucz cialko:lang), pokazywanie podpowiedzi sterowania; pauza, która naprawdę zatrzymuje liczenie; wyjście.
(5) Pierwsze wejście: jedno krótkie zdanie, o co chodzi, i sterowanie pokazane na obrazku kciuków albo klawiszy; żadnych questów, punktów ani presji czasu.
(6) Dostępność: klawiatura, wyraźny fokus, duże pola dotyku (co najmniej 44 px), poziomo i pionowo, bezpieczne marginesy telefonu.
Testy własnym skryptem na 390×780, 820×1180 i 1280×800 (dotyk i klawiatura, bez błędów w konsoli) oraz zrzuty, które sam obejrzysz i poprawisz. Dziennik: T3/dziennik/GRA-PANEL-GRY.md. CZAS: ok. 90 minut.

Na końcu krótki raport.`, { label: 'PANEL-GRY', phase: 'Obsługa gry (Sonnet, jeden agent)', model: 'sonnet', effort: 'xhigh', schema: RAP })
