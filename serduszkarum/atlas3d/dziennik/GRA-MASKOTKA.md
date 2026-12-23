# GRA-MASKOTKA – dziennik
- start 14:16 UTC. Pliki: `gra/maskotki/maskotka.js` (moduł), `gra/podglad/maskotka_src.js` + `buduj_maskotka.mjs` → `maskotka.html` (jedna strona ze wszystkim w środku), `gra/podglad/zrzut_maskotka.js` (zrzuty).
- Budowa: osobne bryły (głowa, tułów, uszy, ogon, łapki) w JEDNEJ siatce, własne kości w tablicy macierzy, futro = powłoki rysowane instancjami w jednym rysowaniu, reszta (nos, poduszki, chusta) jedna siatka, oczy jedna, buzia jedna. Sprężyny: łańcuchy uszu, ogona i chusty.

## INTERFEJS dla WZOR (kontrakt + rozszerzenia; wszystko poza kontraktem nieobowiązkowe)
`const m = maskotka(THREE, {jakosc:'telefon'|'tablet'|'komputer'})` → `{obj, krok, kolory, cien, predkosc, trojkaty, zwolnij}`; stopy w y=0, wysokość 1, przód −Z.
`const zd = m.krok(dt, {ruch:0–1, bieg:bool, skret:−1…1 (+ = w prawo), skok:bool, spada:bool, plyw:bool, radosc:bool})` – jak w kontrakcie, a do tego:
- `nurk` bool (nurkowanie, gdy plyw), `slizg` bool (zjazd na pupie), `ciasno` 0–1 (przeciskanie), `zdziwienie` bool, `spij` bool, `patrzNa` Vector3 (świat) albo null, `v` (prędkość w wysokościach ciała na s; bez niej liczona z ruch/bieg).
- skok: zbocze `skok` = przysiad ok. 0,11 s, potem `zd.wybij` = 1 (albo 0,6 przy małym hopsie) – w tej klatce gra nadaje prędkość w górę. Gdy gra liczy lot sama, podaje `wPowietrzu:bool` i `vy` (wys. ciała/s). Gdy nie podaje – maskotka skacze sama (podnosi się wewnątrz obj).
- `zd` = {wybij, laduj, krokL, krokP, otrzepuje, wys}.
- 14:31 moduł, strona próbna, bryły, futro, twarz, chód/bieg/skok działają i obejrzane 3 razy; dalej: pozostałe ruchy (zjazd, przeciskanie, pływanie, otrzepywanie, radość, zdziwienie, sen, gesty), potem szlif futra i obrazy końcowe. Sceny do zrzutów: cache/mask/*.js.
