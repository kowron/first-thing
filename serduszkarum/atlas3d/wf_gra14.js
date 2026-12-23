export const meta = {
  name: 'gra-karty-zageszczone',
  description: 'Gra: o 35–40% mniej kuleczek i bogatsze karty z Junqueiry (Sonnet scala i kontroluje, Opus rozstrzyga flagi)',
  phases: [{ title: 'Scalanie kart (Sonnet)' }, { title: 'Kontrola (Sonnet)' }, { title: 'Flagi (Opus)' }],
}
const T3 = '/tmp/claude-0/s/560123589124/scratchpad/t3d', S = '/tmp/claude-0/s/560123589124/scratchpad'
const W = `Pisz po polsku. T3 = ${T3}, S = ${S}. OSZCZĘDZAJ LIMIT: czytaj tylko wskazane pliki. Zapisujesz tylko w T3/gra/tresc2, T3/gra/narzedzia i własny dziennik. Nic nie publikujesz.
Decyzja użytkownika: ostatni dział T3/GRA.md („MNIEJ KULECZEK, WIĘCEJ TREŚCI”). Junqueira: tekst S/zrodla_dod/junqueira.txt (strona pdf = kolejny kawałek po znaku \\f; strona książki = pdf minus 11) i skan junqueira.pdf (pdftoppm -r 130, gdy tekst poszarpany).`
const FL = { type: 'object', additionalProperties: false, required: ['kart_przed', 'kart_po', 'pokrycie_proc', 'flagi'], properties: { kart_przed: { type: 'integer' }, kart_po: { type: 'integer' }, pokrycie_proc: { type: 'number' }, flagi: { type: 'array', items: { type: 'object', additionalProperties: false, required: ['id', 'co', 'ksiazka', 'strona'], properties: { id: { type: 'string' }, co: { type: 'string' }, ksiazka: { type: 'string' }, strona: { type: 'string' } } } } } }
const RAP = { type: 'object', additionalProperties: false, required: ['gotowe', 'watpliwosci'], properties: { gotowe: { type: 'array', items: { type: 'string' } }, watpliwosci: { type: 'array', items: { type: 'string' } } } }
const P = { A: ['15_A', 56, 35], B: ['15_B', 51, 32], C: ['15_C', 32, 20], D: ['15_D', 34, 21], E: ['16_E', 33, 21], F: ['16_F oraz 16_W', 32, 20], G: ['16_G', 52, 32], H: ['16_H', 20, 13] }
const wyn = {}
await Promise.all(((args && args.czesci) || Object.keys(P)).map(async c => {
  const [pl, ile, cel] = P[c]
  const t = await agent(`Jesteś „złoty generał”. TWOJE ZLECENIE: KARTY2-${c}.\n${W}

Z kart gra/tresc/karty${pl}.json (część ${c}; ${ile} kart Junqueiry) i listy faktów gra/tresc/lista${pl}.json zrób gra/tresc2/karty_${c}.json: OK. ${cel} kart Junqueiry (o 35–40% mniej), ten sam zapis pól (id, zr, kraina, miejsce, t, la, en, kr, wi, punkty, tab, klin, str, preparat, polacz, swiat) plus "zast": [id wszystkich starych kart, które zastępuje]. Karty Bochenka (zr 'B') przepisz bez zmian.
Zasady: (1) Łącz karty o tym samym lub sąsiednim temacie w tej samej krainie (np. komórka: budowa + wydzielina + pobudzanie w jednej); nie łącz rzeczy z różnych krain. Każda stara karta trafia do dokładnie jednej nowej. (2) Żadne dwie nowe karty nie mówią tego samego; tytuły wyraźnie różne i konkretne. (3) WIĘCEJ informacji: nowa karta zawiera wszystkie fakty kart, które zastępuje, oraz fakty z listy pominięte dotąd (waga 3, jeśli mają sens dla studenta) i brakujące szczegóły z książki (przeczytaj odpowiednie strony jeszcze raz: liczby, nazwy, mechanizmy, związki kliniczne). (4) Czytelność: "kr" 25–45 słów (pojawia się od razu po zebraniu, sama wystarcza, żeby coś zapamiętać), "wi" 130–260 słów podzielone na 2–4 krótkie akapity, do tego "punkty" (3–6 haseł do zapamiętania) i "tab", gdy porównujesz rzeczy. Własnymi słowami, bez zdań z książki, prosto i ciekawie. (5) id: użyj id najważniejszej ze scalonych kart. (6) gra/tresc2/lista_${c}.json: lista faktów z nowym przypisaniem.
Sprawdzian skryptem: każda stara karta J w dokładnie jednym "zast"; 100% faktów wagi 1 i 2 przypisane; długości; 0 ciągów 6 słów wspólnych z książką; brak par kart o podobieństwie słów ponad 40%. Na końcu liczby.`, { label: 'KARTY2-' + c, phase: 'Scalanie kart (Sonnet)', model: 'sonnet', effort: 'xhigh', schema: RAP })
  const k = await agent(`Jesteś „złoty pułkownik”. TWOJE ZLECENIE: KONTROLA-KART2-${c}.\n${W}

Niezależna kontrola gra/tresc2/karty_${c}.json względem książki i starych kart gra/tresc/karty${pl}.json. NICZEGO NIE POPRAWIASZ. Oflaguj: błąd merytoryczny, złą liczbę, nazwę lub stronę, informację zgubioną przy łączeniu, powtórzenie między kartami, zdanie przepisane z książki, tekst niejasny dla studenta 1. roku. Zapisz też gra/tresc2/flagi_${c}.json.`, { label: 'KONTROLA-KART2-' + c, phase: 'Kontrola (Sonnet)', model: 'sonnet', effort: 'high', schema: FL })
  let p = null
  if (k && k.flagi.length) p = await agent(`Jesteś „diamentowy pułkownik”. TWOJE ZLECENIE: FLAGI-KART2-${c}.\n${W}\n\nRozstrzygnij z książką i popraw WYŁĄCZNIE pozycje z gra/tresc2/flagi_${c}.json w gra/tresc2/karty_${c}.json (i w generatorze, jeśli jest). Reszty nie czytaj.`, { label: 'FLAGI-KART2-' + c, phase: 'Flagi (Opus)', model: 'opus', effort: 'high', schema: RAP })
  wyn[c] = { t, k: k && { przed: k.kart_przed, po: k.kart_po, pokrycie: k.pokrycie_proc, flagi: k.flagi.length }, p }
}))
return wyn
