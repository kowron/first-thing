// Który podkład pasuje do którego schematu z kolejki. Szkic (zeszyt.mjs) bierze go stąd sam. Lista = kilka podkładów obok siebie; + = trzeba coś domalować albo dorysować strefy; brak wpisu = rysunek własny (tkanki z BRIEF_SCHEMAT.md, p. 7).
const P = t => Object.fromEntries(t.trim().split('\n').map(w => { const [id, r] = w.trim().split(/\s*:\s*/); return [id, r.replace('+', '').trim().split(/\s+/)]; }));
export const PODKLADY_SCHEMATOW = P(`
  s-przekroj-rdzenia: rdzen-szyjny
  s-drogi-rdzenia-na-przekroju: rdzen-szyjny
  s-jadra-rdzenia: rdzen-szyjny
  s-blaszki-istoty-szarej: rdzen-ledzwiowy
  s-rog-boczny-rdzenia: rdzen-piersiowy +
  s-rdzen-na-czterech-poziomach: rdzen-szyjny rdzen-piersiowy rdzen-ledzwiowy rdzen-krzyzowy
  s-drogi-wlasne: rdzen-szyjny
  s-somatotopia-rdzenia: rdzen-szyjny +
  s-tetnice-rdzenia-przekroj: rdzen-szyjny +
  s-jadra-rogu-przedniego: rdzen-szyjny rdzen-piersiowy rdzen-ledzwiowy
  s-rog-tylny-rdzenia: rdzen-szyjny
  s-drogi-na-poziomach: rdzen-szyjny rdzen-piersiowy rdzen-ledzwiowy rdzen-krzyzowy
  s-wlokna-zstepujace-sznura-tylnego: rdzen-szyjny rdzen-piersiowy rdzen-ledzwiowy rdzen-krzyzowy +
  s-przekroj-skrzyzowanie-piramid: pien-1-piramidy
  s-przekroj-skrzyzowanie-wsteg: pien-2-wstegi
  s-przekroj-oliwki: pien-3-oliwki
  s-oliwka: pien-3-oliwki +
  s-przekroj-mostu-dolny: pien-4-most-dolny
  s-przekroj-mostu-srodkowy: pien-5-most-srodkowy
  s-przekroj-mostu-gorny: pien-6-most-gorny
  s-przekroj-wzgorki-dolne: pien-7-wzgorki-dolne
  s-przekroj-wzgorki-gorne: pien-8-wzgorki-gorne
  s-srodmozgowie-warstwy: pien-8-wzgorki-gorne
  s-odnoga-mozgu: pien-8-wzgorki-gorne +
  s-wodociag: pien-8-wzgorki-gorne
  s-z-rdzenia-do-rdzenia-przedluzonego: rdzen-szyjny pien-1-piramidy pien-2-wstegi pien-3-oliwki
  s-strefy-tetnic-pnia: pien-3-oliwki pien-4-most-dolny pien-8-wzgorki-gorne +
  s-zespoly-uszkodzen-pnia: pien-3-oliwki pien-4-most-dolny pien-8-wzgorki-gorne +
  s-hipokamp-przekroj: hipokamp
  s-rog-przedni: rog-przedni-przekroj
  s-czesc-srodkowa-komory: miedzymozgowie-wzgorze +
  s-rog-dolny: hipokamp-przekroj +
  s-rog-tylny: rog-tylny-przekroj +
  s-przekroj-poziomy: polkule-poziomy-jadra
  s-przekroj-czolowy-ciala-suteczkowate: polkule-suteczkowate
  s-przekroj-czolowy-skrzyzowanie: polkule-skrzyzowanie
  s-przekroj-czolowy-rogi-przednie: polkule-rogi-przednie
  s-przedmurze-i-torebki: miedzymozgowie-suteczkowate
  s-budowa-polkuli: polkule-suteczkowate
  s-trzy-rodzaje-wlokien: polkule-suteczkowate +
  s-torebka-wewnetrzna-drogi: jadra-poziomo +
  s-torebka-somatotopia: jadra-poziomo +
  s-srodek-polowalny: polkule-srodek-polowalny
  s-cialo-migdalowate: cialo-migdalowate-przekroj
  s-unaczynienie-jader-i-torebki: polkule-suteczkowate +
  s-galezie-srodkowe-i-korowe: polkule-suteczkowate +
  s-przekroj-posrodkowy: mozgowie-posrodkowe
  s-miedzymozgowie-podzial: miedzymozgowie-posrodkowe
  s-miedzymozgowie-przekroj-posrodkowy: miedzymozgowie-posrodkowe
  s-podwzgorze-podzial: miedzymozgowie-posrodkowe
  s-komora-trzecia-sciany: miedzymozgowie-posrodkowe +
  s-komora-trzecia-strop: miedzymozgowie-wzgorze +
  s-szyszynka: miedzymozgowie-posrodkowe +
  s-wzgorze-blaszki: miedzymozgowie-wzgorze +
  s-wzgorze-trzy-przekroje: miedzymozgowie-guz miedzymozgowie-wzgorze miedzymozgowie-tyl
  s-wzgorze-srodek: miedzymozgowie-wzgorze +
  s-niskowzgorze: miedzymozgowie-wzgorze +
  s-przekroj-czolowy-miedzymozgowia: miedzymozgowie-suteczkowate
  s-przekroj-czolowy-guz: miedzymozgowie-guz +
  s-przysadka-sasiedztwo: siodlo-tureckie
  s-zatoka-jamista: siodlo-tureckie
  s-zbiorniki: mozgowie-posrodkowe +
  s-odplyw-plynu: mozgowie-posrodkowe +
  s-sploty-naczyniowkowe: mozgowie-posrodkowe +
  s-mozdzek-polozenie: mozgowie-posrodkowe +
  s-robak-przekroj: robak
  s-komora-czwarta-sciany: robak
  s-jadra-mozdzku: mozdzek-jadra
  s-jadro-zebate: mozdzek-jadra
  s-drogi-wlasne-mozdzku: kora-mozdzku-warstwy +
  s-kora-mozdzku-warstwy: kora-mozdzku-warstwy
  s-opony-mozgowia-przekroj: opony-glowa
  s-ziarnistosci: opony-glowa +
  s-przestrzenie-okolonaczyniowe: opony-glowa +
  s-zakret-i-bruzda: opony-glowa +
  s-opony-rdzenia-przekroj: kregoslup-przekroj
  s-nerw-rdzeniowy: kregoslup-przekroj
  s-przekroj-nerwu: nerw-przekroj
  s-oczodol-przekroj-czolowy: oczodol-czolowy
  s-szczelina-oczodolowa: oczodol-gleboki +
  s-przekroje-konczyny-gornej: ramie-przekroj przedramie-przekroj
  s-przekroje-konczyny-dolnej: udo-przekroj podudzie-przekroj
  s-galka-przekroj: galka-oczna
  s-powieka-przekroj: powieka
  s-brzeg-powieki: powieka +
  s-otwieranie-oka: powieka +
  s-spojowka: powieka +
  s-oczodol-powiezie: powieka +
  s-galka-osie: galka-oczna +
  s-siatkowka-czesci: galka-oczna +
  s-cialo-szkliste: galka-oczna +
  s-przedni-odcinek: oko-przod
  s-soczewka: oko-przod +
  s-akomodacja: oko-przod +
  s-cialo-rzeskowe: oko-kat +
  s-kat-teczowkowo-rogowkowy: oko-kat +
  s-teczowka: oko-kat +
  s-siatkowka-warstwy: siatkowka
  s-sciana-galki: siatkowka +
  s-czopki-i-preciki: siatkowka +
  s-plamka-w-przekroju: siatkowka +
  s-ucho-przekroj: ucho-czolowo
  s-ucho: ucho-czolowo +
  s-trabka-sluchowa-miesnie: ucho-czolowo +
  s-blednik-bloniasty: ucho-czolowo +
  s-trabka-sluchowa: ucho-czolowo +
  s-slimak-przekroj: slimak-os
  s-przewod-slimakowy: przewod-slimakowy
  s-narzad-spiralny: przewod-slimakowy
  s-malzowina-uszna: malzowina +
  s-skora-warstwy: skora
  s-skora-naczynia: skora
  s-gruczoly-skory: skora +
  s-wlos-przekroj: skora
  s-receptory-skory: skora +
  s-naskorek-warstwy: skora +
  s-warstwy-kory: kora-mozgu-warstwy
  s-prazki-kory: kora-mozgu-warstwy
  s-brodawki-jezyka: jezyk
  s-jezyk: jezyk
  s-zeby-dziasla-podniebienie: podniebienie +
  s-opona-twarda: podstawa-czaszki +
  s-przepona-oplucna-otrzewna: przepona-gora +
  s-skora-bruzdy-szwy-kaletki: glowa-bok cialo-przod cialo-tyl +
  s-linie-napiecia: tulow-przod +
  s-gruczoly-skory-miejsca: glowa-bok cialo-przod +
  s-wlosy-rodzaje: glowa-bok glowa-tyl cialo-przod
`);
