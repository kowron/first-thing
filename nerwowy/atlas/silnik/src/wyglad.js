// WYGLĄD ATLASU – jedyne miejsce, w którym ustawia się to, co widać. Zmiana tutaj + „node silnik/zbuduj.mjs” wystarcza.
// Można też stroić na żywo w konsoli próbnej strony: atlas.wyglad({ motywy: { dzien: { nerwy: { barwa: '#D98A12' } } } })
// Barwy: '#RRGGBB'. Moce: 0–1, chyba że napisano inaczej. Grubości: piksele CSS albo mm (podane przy każdej).

export const WYGLAD = {
  motyw: 'dzien',

  // „upieczone” światło (kule materiałowe wizji, wizja/dane/matcap): która kula dla którego materiału i czym ją zabarwić; wlaczone: false – cieniowanie liczone (barwy z „motywy”)
  kule: {
    wlaczone: true, nerwAutonomiczny: '#E9C2A6',
    material: { kosc: 'porcelana', chrzastka: 'porcelana', skora: 'porcelana', oko: 'porcelana', narzad: 'miesien', naczynie: 'miesien', zyla: 'miesien', miesien: 'miesien', sciegno: 'porcelana', mozg: 'ametyst', rdzen: 'ametyst' },
    barwy: { chrzastka: '#E9ECF8', miesien: '#E9A0A4', sciegno: '#F6EFEA', narzad: '#EBC2B4', naczynie: '#D8707C', zyla: '#8FA2D8' },
  },
  // widok wyjściowy: lekko z boku i z góry (mózgowie widziane dokładnie z przodu przypomina maskę)
  kamera: { az: 24, el: 4 },
  // to, co zasłania, tylko po lewej stronie ciała – prawa zostaje odsłonięta (nie dotyczy mięśni unerwianych przez wybrany nerw)
  jednaStrona: ['miesien'],
  // jak mocne jest szkło poszczególnych warstw (mnożnik krycia ducha)
  krycieDucha: { czaszka: .6, klatka: .85, kregoslup: 1, obojczyk: 1, skora: 1, skoraZBliska: .5 /* w okolicy i po wybraniu nerwu skóra słabnie */ },

  motywy: {
    dzien: {
      tlo: { srodek: '#FCFAFE', brzeg: '#DDD4EC', promien: .95, cien: '#8B78AE', cienMoc: .20 },              // tło: poświata od środka ku brzegom; cień pod stopami
      swiatlo: { kier: [-.42, .62, .66], kier2: [.85, .1, .25], niebo: '#FFFFFF', ziemia: '#CDBFE0', jasnosc: .62 },   // kierunki w układzie ekranu: x w prawo, y w górę, z do patrzącego
      nerwy: {
        barwa: '#E6A122', cien: '#C9661A',                                                                       // barwa podstawowa i barwa, w którą przechodzi cień
        wedlug: 'jednolita',                                                                                     // 'jednolita' | 'wlokna' (rodzaj włókien) | 'okolica'
        wlokna: { ruchowe: '#D9634A', czuciowe: '#4D8FC4', mieszane: '#E6A122', wspolczulne: '#3E9C87', przywspolczulne: '#8A63C9', smakowe: '#C77DB0' },
        autonomiczne: '#C98B5E',                                                                                 // pień współczulny i sploty, gdy wedlug: 'jednolita'
        zwoje: '#A183DC',                                                                                       // zwoje (skupiska komórek) – ametyst, jak mózgowie i rdzeń
        polysk: .42, chropowatosc: .35, brzeg: .16,                                                             // połysk 0–1, 0 = ostry blik … 1 = matowo, jasny brzeg
        obrys: .55, obrysPx: 1.1,                                                                                // ciemniejszy kontur rury
        wlokienka: .22, wlokienkaGestosc: 9,                                                                     // drobne pęczki widoczne z bliska
      },
      wybrany: { barwa: '#E08A00', poswiata: '#FFC64D', poswiataMoc: .55, poswiataPx: 9 },
      przygaszone: { barwa: '#CFC4DD', moc: .86, krycie: .55 },                                                  // nerwy niezwiązane z wybranym
      przezKosc: { krycie: .30, kreski: 0 },                                                                     // odcinki schowane za bryłami: prześwit (0 = nie widać) i czy kreskowane
      impuls: { barwa: '#FFF3CF', moc: .9, dlugosc: 26 },                                                        // impuls biegnący po wybranym nerwie; długość w mm
      bryly: {
        kosc: { barwa: '#F3EDE6', cien: '#8D74BE', polysk: .10, chropowatosc: .7 }, chrzastka: { barwa: '#E3E6F2', cien: '#A9A4CC', polysk: .14, chropowatosc: .6 },
        miesien: { barwa: '#D79A94', cien: '#8E5672', polysk: .08, chropowatosc: .7, sciegno: '#EFE6DC' }, sciegno: { barwa: '#EFE6DC', cien: '#B3A2C0', polysk: .12, chropowatosc: .6, sciegno: '#F2EAE0' },
        narzad: { barwa: '#E2B7A9', cien: '#9C6C84', polysk: .14, chropowatosc: .55 }, naczynie: { barwa: '#C9596A', cien: '#7C2F52', polysk: .2, chropowatosc: .5 }, zyla: { barwa: '#7F93CC', cien: '#48508F', polysk: .2, chropowatosc: .5 },
        mozg: { barwa: '#C9B6EE', cien: '#7E5CC6', polysk: .18, chropowatosc: .45 }, rdzen: { barwa: '#C9B6EE', cien: '#7E5CC6', polysk: .18, chropowatosc: .45 }, oko: { barwa: '#F5F2F6', cien: '#A79CC4', polysk: .5, chropowatosc: .2 }, skora: { barwa: '#EBD3C6', cien: '#B08AA0', polysk: .05, chropowatosc: .9 },
      },
      cienWZaglebieniach: .9, krzywizna: .22, brzeg: .10,
      duch: { barwa: '#C9BCDF', brzeg: '#8D78B8', krycieSrodka: .07, krycieBrzegu: .55, ostrosc: 2.1, barwaBryly: .35, swiatlo: .25 },
      duchSkory: { barwa: '#D9CDEA', brzeg: '#A794CC', krycieSrodka: .03, krycieBrzegu: .42, ostrosc: 2.6, barwaBryly: .1, swiatlo: 0 },
      cienNerwu: { barwa: '#7A5A86', moc: .62 },                                                                 // miękki cień, który nerw rzuca na kość
      wyroznionaBryla: { barwa: '#E0607F', moc: .75 }, przygaszonaBryla: { barwa: '#E4DDED', moc: .65 },
      obszarSkory: { barwa: '#4F9ED6', moc: 1, obrysPx: 2.6, krycie: .22 },                                          // skóra unerwiana przez wybrany nerw: równy obrys (px) i lekkie wypełnienie
      napisy: { barwa: '#2A1A47', podpis: '#57467A', linia: '#7B68A3', liniaMoc: .75, kropka: '#6A4BA3', wybrany: '#4B3182', wybranyTlo: '#FFFFFF', halo: '#F6F3FA' },
    },
    noc: {
      tlo: { srodek: '#2C2045', brzeg: '#0E0A1A', promien: 1.0, cien: '#000000', cienMoc: .45 },
      swiatlo: { kier: [-.42, .62, .66], kier2: [.85, .1, .25], niebo: '#D9CFF2', ziemia: '#4A3C6E', jasnosc: .66 },
      nerwy: { barwa: '#F4B63C', cien: '#C85E1E', wedlug: 'jednolita', wlokna: { ruchowe: '#F07B62', czuciowe: '#6CB2EA', mieszane: '#F4B63C', wspolczulne: '#5CC4AB', przywspolczulne: '#B08CF0', smakowe: '#E29BC8' }, autonomiczne: '#D9A06E', zwoje: '#B79CF2', polysk: .55, chropowatosc: .3, brzeg: .3, obrys: .5, obrysPx: 1, wlokienka: .22, wlokienkaGestosc: 9 },
      wybrany: { barwa: '#FFC24A', poswiata: '#FFB52E', poswiataMoc: .6, poswiataPx: 11 }, przygaszone: { barwa: '#5D5080', moc: .82, krycie: .5 }, przezKosc: { krycie: .34, kreski: 0 }, impuls: { barwa: '#FFFFFF', moc: .9, dlugosc: 26 },
      bryly: {
        kosc: { barwa: '#D9D0D6', cien: '#140A2C', polysk: .12, chropowatosc: .65 }, chrzastka: { barwa: '#B9BCD8', cien: '#443F70', polysk: .16, chropowatosc: .55 }, miesien: { barwa: '#A8635F', cien: '#4A2440', polysk: .1, chropowatosc: .65, sciegno: '#CFC3BC' }, sciegno: { barwa: '#CFC3BC', cien: '#5B4A6E', polysk: .14, chropowatosc: .55, sciegno: '#D6CBC4' },
        narzad: { barwa: '#B98577', cien: '#4F2E4C', polysk: .16, chropowatosc: .5 }, naczynie: { barwa: '#C9485A', cien: '#4F1636', polysk: .25, chropowatosc: .45 }, zyla: { barwa: '#6A80C8', cien: '#272C66', polysk: .25, chropowatosc: .45 }, mozg: { barwa: '#B69BEC', cien: '#4B2D86', polysk: .22, chropowatosc: .42 }, rdzen: { barwa: '#B69BEC', cien: '#4B2D86', polysk: .22, chropowatosc: .42 }, oko: { barwa: '#E6E3EE', cien: '#544A7A', polysk: .5, chropowatosc: .2 }, skora: { barwa: '#C9A898', cien: '#5E3F5E', polysk: .06, chropowatosc: .85 },
      },
      cienWZaglebieniach: .95, krzywizna: .25, brzeg: .22,
      duch: { barwa: '#6B5A96', brzeg: '#B7A3EA', krycieSrodka: .06, krycieBrzegu: .55, ostrosc: 2.2, barwaBryly: .25, swiatlo: .2 }, duchSkory: { barwa: '#5B4B86', brzeg: '#9C86D6', krycieSrodka: .03, krycieBrzegu: .45, ostrosc: 2.7, barwaBryly: .1, swiatlo: 0 },
      cienNerwu: { barwa: '#0A0418', moc: .75 },
      wyroznionaBryla: { barwa: '#E8607F', moc: .75 }, przygaszonaBryla: { barwa: '#3A2F58', moc: .6 }, obszarSkory: { barwa: '#6CC0F2', moc: 1, obrysPx: 2.6, krycie: .24 },
      napisy: { barwa: '#F3EDFB', podpis: '#C3B5E0', linia: '#A692D0', liniaMoc: .7, kropka: '#FFC861', wybrany: '#2A1A47', wybranyTlo: '#FFD27A', halo: '#171027' },
    },
  },

  // grubość nerwów na ekranie: z daleka co najmniej minPx, z bliska prawdziwa
  grubosc: { mnoznik: 1, minPx: { telefon: 1.1, tablet: 1.2, komputer: 1.15 }, poziomy: { 1: 1, 2: .82, 3: .64, 4: .55 }, wybrany: 1.25 },

  // kiedy pojawia się struktura o danym poziomie: krotność przybliżenia (1 = cała postać), od której zaczyna wyrastać, i ile razy dalej jest w pełni
  // (poziomy pochodzą z rejestru struktur); wOkolicy – to samo po wejściu w okolicę, licząc od jej kadru: 0 = od razu
  odkrywanie: { progi: { 1: 0, 2: 1.5, 3: 2.5, 4: 4.2 }, wOkolicy: { 1: 0, 2: 0, 3: 1.28, 4: 2.1 }, dorasta: 1.38, odSrodka: .9, samaOkolica: true /* przybliżanie palcami samo wchodzi w najbliższą okolicę */, telefon: 1.12, tablet: 1.08 },

  // ile nazw naraz (cała postać → po przybliżeniu) i jak się zachowują
  napisy: {
    ile: { telefon: [5, 4, 5], tablet: [9, 7, 8], komputer: [9, 10, 14] },                                       // cała postać / wejście do okolicy / po zbliżeniu i po wyborze
    calosc: 'okolice',                                                                                           // na całej postaci: 'okolice' – nazwy, które prowadzą w głąb (lista: dane/nerwy/okolice.json); 'nerwy' – nazwy głównych nerwów (lista z rejestru)
    uklad: 'boki',                                                                                               // 'boki' – dwie kolumny z odnośnikami; 'przy' – nazwa obok nerwu
    odstep: { telefon: 8, tablet: 26, komputer: 34 },                                                            // odstęp kolumny od tego, co oglądane (px)
    kolumny: { telefon: 0, tablet: .19, komputer: .2 },                                                          // po przybliżeniu: kolumny nazw nie bliżej środka niż ta część szerokości od brzegu (0 = tuż przy nerwach)
    rozmiar: { telefon: 13.5, tablet: 15.5, komputer: 15.5 }, szerokosc: { telefon: 116, tablet: 200, komputer: 220 },
    calaKroj: 'Ysabeau, "Gill Sans", sans-serif', calaRozmiar: { telefon: 17.5, tablet: 20, komputer: 20 },             // nazwy na całej postaci: krój tytułów
    wRuchu: 'bledna',                                                                                           // podczas obracania: 'zostaja' | 'bledna' | 'znikaja'
    linia: 1, kropka: 2.4, przejscie: 220,                                                                       // px, px, ms
  },

  // tło na start: co widać i jak (pełny / duch / brak)
  warstwy: { kosc: 'pelny', obojczyk: 'duch' /* można podać też pojedynczą bryłę */, czaszka: 'duch', kregoslup: 'duch', klatka: 'duch', miesien: 'brak', narzad: 'brak', naczynie: 'brak', mozg: 'pelny', oko: 'brak', skora: 'duch' },
// co się dzieje po wybraniu nerwu: unerwiane mięśnie ('duch' – szklane, 'pelny' – pełne; powyżej podanej liczby nie pokazują się wcale, np. dla całego splotu), pozostałe nerwy ('glowne' – tylko główne pnie, blado; 'wszystkie'; 'brak'),
  // kadr ('przebieg' – od splotu do końca, 'nerw' – sam wybrany odcinek)
  poWyborze: { miesnie: 'duch', miesniNajwyzej: 26, reszta: 'glowne', kadr: 'przebieg' },

  // „okno”: to, co zasłania wybrany nerw, zamienia się wokół niego w szkło (wygląd szkła: duch)
  okno: { wlaczone: true, moc: 1, promienPx: { telefon: 22, tablet: 30, komputer: 30 } },
  przekroj: { kreski: .0, kreskiMm: 4 },

  ruch: { wejscie: 2400, lot: 1300, wybor: 420, impuls: 1700, warstwa: 450 },                                               // czasy w ms
  jakosc: { gestosc: 2, gestoscWRuchu: 2, celMs: 21, najmniej: 1, lekkaSiatka: 1.3, cienNerwu: true, cienOd: 1 },                                              // gęstość pikseli: w spoczynku, w ruchu (sama spada, gdy klatka trwa dłużej niż celMs), dolna granica
};

/** zmiany nałożone na ustawienia (rekurencyjnie) */
export function naloz(a, b) { for (const k in b) if (b[k] && typeof b[k] === 'object' && !Array.isArray(b[k]) && a[k] && typeof a[k] === 'object') naloz(a[k], b[k]); else a[k] = b[k]; return a; }

/** rodzaj urządzenia: tablet poznajemy po dotyku i wielkości ekranu, nie po samej szerokości (tablet poziomo ma 1280 px, a nie jest komputerem) */
export function urzadzenie(W, H) {
  const dotyk = matchMedia('(pointer: coarse)').matches || (navigator.maxTouchPoints > 0 && !matchMedia('(any-pointer: fine)').matches), kr = Math.min(W, H), dl = Math.max(W, H);
  if (kr < 520 || W < 620) return 'telefon'; if (dotyk && dl < 1700) return 'tablet'; return W < 900 ? 'tablet' : 'komputer';
}
