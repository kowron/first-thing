# Kontrakt rycin do notatek (Serduszkarum, zakładka Notatki)

Ten plik jest dla osób (i agentów), które rysują rysunki SVG do notatek. Notatka (`data/notatka/<rozdział>.md`) wstawia rycinę linią

    @fig <id> | Podpis rysunku

w dowolnym miejscu wewnątrz podrozdziału (`##` lub `###`), osobno w linii. Build szuka pliku `data/notatka/fig/<id>.svg`, wkleja go
w tym miejscu jako ryc. N (numeracja osobna w każdym rozdziale, w kolejności czytania) z podpisem „Ryc. N. Podpis rysunku”.
Brak pliku nie psuje buildu: build wypisuje ostrzeżenie, a strona pokazuje cichą ramkę „rycina w przygotowaniu” z podpisem.
`<id>`: litery, cyfry, `-`, `_` (np. `serce-przekroj`); każdy id rycin użyty tylko raz we wszystkich rozdziałach.
Podpis może zawierać `**pogrubienie**` i `*łacinę*` (łacina w podpisie przełącza się razem z trybem ŁAC / ANG).

## Wymagania pliku SVG (łamanie któregoś z punktów 1-6 = błąd buildu)

1. Korzeń: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 380 H">`, gdzie H to dowolna wysokość (portret, na telefon:
   np. 380 do 620). **Bez atrybutów `width` i `height`.** Szerokość 380 jest stała.
2. Bez `<script>`, atrybutów `on…`, `<foreignObject>`, `<a>`, `<iframe>`, `<style>` ani `@import`
   (blok `<style>` wyciekłby na całą stronę; używaj atrybutów lub `style="…"`).
3. Bez odwołań zewnętrznych: `href` / `xlink:href` / `url()` tylko do `#id` w tym samym pliku (np. `marker-end="url(#serce-przekroj-strz)"`).
4. Każde `id` w pliku zaczyna się od `<id rycin>-` (np. dla `serce-przekroj`: `serce-przekroj-strz`, `serce-przekroj-cl1`).
   Build sprawdza unikalność id we wszystkich wklejonych SVG, razem z istniejącymi tablicami (`data/gfx/*.svg`).
5. Rozmiar tekstu `font-size` >= 11 (w jednostkach viewBox; przy szerokości 380 na telefonie 1 jednostka = ok. 0,9 px,
   więc 12-14 jest zwykle najlepsze). Podaj liczbę (`font-size="13"` albo `style="font-size:13px"`).
6. Tekst tylko po polsku (to nie przełącza się między ŁAC i ANG). Łacinę i angielski dawaj w podpisie w pliku `.md`, nie w rysunku.
   Nie ustawiaj `font-family` (rysunek dziedziczy czcionkę aplikacji). Tło przezroczyste (nie rysuj prostokąta tła na całą rycinę; rama i białe tło pochodzą z aplikacji).

## Kolory: wyłącznie zmienne CSS z zapasową wartością (ostrzeżenie buildu przy stałych kolorach)

| rola                              | zapis                         |
|-----------------------------------|-------------------------------|
| tętnice, krew utlenowana          | `var(--fig-art,#b5443a)`      |
| żyły, krew odtlenowana            | `var(--fig-ven,#3f6c9c)`      |
| krew mieszana / płodowa           | `var(--fig-mix,#8a5a8c)`      |
| chłonka, inne struktury           | `var(--fig-oth,#6f7f4f)`      |
| miękkie wypełnienia (np. narząd)  | `var(--fig-soft,#f3e7df)`     |
| linie, opisy, strzałki neutralne  | `currentColor`                |

Aplikacja definiuje te zmienne w `:root` (cegła / niebieski / śliwka / oliwka na ciepłym ecru, kontrast >= 3:1 względem tła
notatki). Najpewniej działa zapis w atrybucie stylu: `style="fill:var(--fig-soft,#f3e7df);stroke:currentColor"`;
zapis w atrybucie prezentacyjnym (`stroke="var(--fig-art,#b5443a)"`) działa w przeglądarkach z Chromium, w Safari lepiej unikać.
Nie używaj innych kolorów (poza `none`, `currentColor`, `transparent`) ani przezroczystości, która osłabia kontrast poniżej 3:1.

## Wskazówki

* Rysunek jest wyświetlany na pełną szerokość kolumny tekstu na telefonie, a na komputerze w ramce do ok. 420 px, wyśrodkowany;
  nie ma powiększania po dotknięciu. Projektuj więc tak, by opisy były czytelne przy szerokości ok. 340 px.
* Kreski: grubość >= 1.5 (jednostki viewBox); nie polegaj tylko na kolorze, kierunek przepływu pokazuj też strzałką lub opisem.
* Podpis rysunku dodaje aplikacja; nie umieszczaj w SVG tytułu „Ryc. N”. Dodaj za to `<title>` z krótkim opisem (czytniki ekranu).
* Sprawdzenie: `python3 -I tools/build_site.py --out <katalog>`; raport „NOTATKI” pokazuje, ile rycin jest narysowanych, a ile to
  zaślepki; ostrzeżenia dotyczą kolorów, brakujących plików i plików `fig/*.svg`, do których nie ma `@fig`.

## Minimalny przykład

    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 380 240">
      <title>Przykład: tętnica i żyła</title>
      <rect x="24" y="24" width="332" height="130" rx="14" style="fill:var(--fig-soft,#f3e7df)"/>
      <path id="przyklad-t" d="M40 60h300" style="fill:none;stroke:var(--fig-art,#b5443a);stroke-width:6;stroke-linecap:round"/>
      <path d="M40 120h300" style="fill:none;stroke:var(--fig-ven,#3f6c9c);stroke-width:6;stroke-linecap:round"/>
      <g style="fill:currentColor;font-size:13px">
        <text x="40" y="50">tętnica</text>
        <text x="40" y="110">żyła</text>
      </g>
    </svg>
