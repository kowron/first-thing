export const meta = {
  name: 'gra-karty-noc',
  description: 'Gra, nocna merytoryka: kontrola zagęszczonych kart z książką (Sonnet) i poprawa flag (Opus)',
  phases: [{ title: 'Kontrola (Sonnet)' }, { title: 'Flagi (Opus)' }],
}
const T3 = '/tmp/claude-0/s/560123589124/scratchpad/t3d', S = '/tmp/claude-0/s/560123589124/scratchpad'
const W = `Pisz po polsku. T3 = ${T3}, S = ${S}. OSZCZĘDZAJ LIMIT: czytaj tylko wskazane pliki. Zapisujesz tylko w T3/gra/tresc2, T3/gra/narzedzia i własny dziennik. Nic nie publikujesz.
Decyzja użytkownika: ostatni dział T3/GRA.md („MNIEJ KULECZEK, WIĘCEJ TREŚCI”). Junqueira: tekst S/zrodla_dod/junqueira.txt (strona pdf = kolejny kawałek po znaku \\f; strona książki = pdf minus 11) i skan junqueira.pdf (pdftoppm -r 130, gdy tekst poszarpany).`
const FL = { type: 'object', additionalProperties: false, required: ['kart_przed', 'kart_po', 'pokrycie_proc', 'flagi'], properties: { kart_przed: { type: 'integer' }, kart_po: { type: 'integer' }, pokrycie_proc: { type: 'number' }, flagi: { type: 'array', items: { type: 'object', additionalProperties: false, required: ['id', 'co', 'ksiazka', 'strona'], properties: { id: { type: 'string' }, co: { type: 'string' }, ksiazka: { type: 'string' }, strona: { type: 'string' } } } } } }
const RAP = { type: 'object', additionalProperties: false, required: ['gotowe', 'watpliwosci'], properties: { gotowe: { type: 'array', items: { type: 'string' } }, watpliwosci: { type: 'array', items: { type: 'string' } } } }
const P = { A: ['15_A', 56, 35], B: ['15_B', 51, 32], C: ['15_C', 32, 20], D: ['15_D', 34, 21], E: ['16_E', 33, 21], F: ['16_F oraz 16_W', 32, 20], G: ['16_G', 52, 32], H: ['16_H', 20, 13] }
const wyn = {}
const kol = [...((args && args.czesci) || Object.keys(P))]
const jedna = async c => {
  const [pl, ile, cel] = P[c]
  const t = 'napisane wieczorem'
  const k = await agent(`Jesteś „złoty pułkownik”. TWOJE ZLECENIE: KONTROLA-KART2-${c}.\n${W}

Niezależna kontrola gra/tresc2/karty_${c}.json względem książki i starych kart gra/tresc/karty${pl}.json. NICZEGO NIE POPRAWIASZ. Oflaguj: błąd merytoryczny, złą liczbę, nazwę lub stronę, informację zgubioną przy łączeniu, powtórzenie między kartami, zdanie przepisane z książki, tekst niejasny dla studenta 1. roku ORAZ KARTĘ ZBYT PROSTĄ (oczywistość, brak mechanizmu, brak nazw komórek i białek, „kr”, które niczego nie uczy) – w polu ksiazka podaj, co konkretnie z książki dołożyć. Zapisz też gra/tresc2/flagi_${c}.json.`, { label: 'KONTROLA-KART2-' + c, phase: 'Kontrola (Sonnet)', model: 'sonnet', effort: 'high', schema: FL })
  let p = null
  if (k && k.flagi.length) p = await agent(`Jesteś „diamentowy pułkownik”. TWOJE ZLECENIE: FLAGI-KART2-${c}.\n${W}\n\nRozstrzygnij z książką i popraw WYŁĄCZNIE pozycje z gra/tresc2/flagi_${c}.json w gra/tresc2/karty_${c}.json (i w generatorze, jeśli jest). Reszty nie czytaj.`, { label: 'FLAGI-KART2-' + c, phase: 'Flagi (Opus)', model: 'opus', effort: 'high', schema: RAP })
  wyn[c] = { t, k: k && { przed: k.kart_przed, po: k.kart_po, pokrycie: k.pokrycie_proc, flagi: k.flagi.length }, p }
}
await Promise.all(Array.from({ length: (args && args.naraz) || 3 }, async () => { while (kol.length) { const c = kol.shift(); try { await jedna(c) } catch (e) { wyn[c] = { blad: String(e && e.message || e) } } } }))
return wyn
