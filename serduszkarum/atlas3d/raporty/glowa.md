# Raport: region „glowa” (t. szyjna zewnętrzna, 71 id, 197 naczyń po stronie lewej; prawa z lustra)
Skrypt `tetnice_src/glowa.py` → `tetnice/glowa.json` (ok. 5 s). Pomocnicze: `_glowa_przekroj.py` (podpisane przekroje siatek), `_glowa_otw*.py` (mapy otworów), `_glowa_kontrola.py` (kolizje naczyń, wyjście poza skórę, prawa strona).

**Z bazy:** nic – baza nie ma żadnej gałęzi t. szyjnej zewnętrznej. **Własne:** wszystkie 71 id.

**Na czym oparte przebiegi (Bochenek s. 280–300)**
- Pień: rozwidlenie (22,5; −101; 1421) na wysokości górnego brzegu chrząstki tarczowatej; najpierw do przodu i przyśrodkowo, pod tylnym brzuścem m. dwubrzuścowego i m. rylcowo-gnykowym, potem na bok, za gałąź i szyjkę żuchwy.
- Twarzowa: pod m. rylcowo-gnykowym, nad ślinianką podżuchwową, przez brzeg żuchwy, kręto do kąta oka; wargowe zamykają koło tętnicze ust.
- Językowa przyśrodkowo od m. gnykowo-językowego; głęboka języka kręta aż do wierzchołka.
- Szczękowa: szyjka żuchwy → dół podskroniowy → szczelina → dół skrzydłowo-podniebienny, wszystkie 13 gałęzi. Prawdziwe otwory siatek: owalny (g. oponowa dodatkowa), żyły szyjnej (oponowa tylna), szczelina oczodołowa dolna, klinowo-podniebienny. Dołki w miejscu otworów: kolcowy, żuchwy, bródkowy, podoczodołowy. Kanały podniebienny, skrzydłowy, n. twarzowego i przysieczny poprowadzone przez kość (`w_kosci`) – siatka ich nie ma.
- Oponowa środkowa: po dnie i ścianie środkowego dołu czaszki, między kością a oponą, podział przed pterionem. Gałęzie zębowe dochodzą do korzeni konkretnych zębów bazy.
- Skroniowa powierzchowna, potyliczna, uszna tylna: rzut między kość a skórę, falowane, z drobnymi rozwidleniami (`cz`).

**Kontrola:** `sprawdz glowa` – zostają tylko 2 uwagi „brak rodzica t-szyjna-wspolna(-prawa)”; znikną, gdy region „klatka” odda szyjne wspólne kończące się w (±22,5; −101; 1421). Drobne pozostałości: prawa t. bródkowa 2 mm w kości przy samym otworze; g. żuchwowo-gnykowa styka się z t. twarzową przy śliniance.

**Ograniczenia bazy:** brak żwacza, m. skroniowego, mm. skrzydłowych, policzkowego, mimicznych, przyusznicy i tarczycy – położenie względem nich jest wyliczone z kości i skóry, nie z siatek.

**Decyzje własne (Bochenek dopuszcza odmiany)**
- t. szczękowa bocznie od m. skrzydłowego bocznego (s. 295: „przeważnie”); t. żwaczowa osobno od t. skroniowej głębokiej tylnej (s. 298: „często” wspólnie).
- g. oponowa dodatkowa od t. oponowej środkowej, jeszcze pod czaszką (s. 297).
- gg. gruczołowe t. tarczowej górnej mają od KONTROLA-1 własne id `t-tarczowa-gorna--gg-gruczolowe` (przednia, tylna, boczna).
- jedna z gg. przyuszniczych (cz 2) odchodzi wprost z t. szyjnej zewnętrznej (s. 295 dopuszcza).
- t. oponowa tylna przez otwór żyły szyjnej (jedna z trzech dróg ze s. 292); g. sutkowa przez otwór sutkowy.

**Poprawki danych:** błędów w `mapa_tetnic.json` nie znalazłem. Propozycja: t-tarczowa-gorna, pole `i` – dopisać „oddaje gg. gruczołowe: przednią, tylną i boczną” (s. 286).
