/**
 * Mały parser HTML z kart: zamienia tekst z <b>, <i>, <sub>, <sup> i <br> w drzewo węzłów,
 * które komponent TekstKarty składa z elementów Reacta (bez innerHTML). Każdy inny znacznik,
 * znacznik z atrybutami i niedomknięty fragment wychodzą jako zwykły tekst. Encje: tylko
 * podstawowe (&lt; &gt; &amp; &quot; &apos; &#39; &nbsp; i liczbowe), reszta zostaje dosłownie.
 */

export type Znacznik = 'b' | 'i' | 'sub' | 'sup';
export type Wezel = string | { z: Znacznik; dzieci: Wezel[] } | { z: 'br' };

const ZNACZNIKI = new Set<string>(['b', 'i', 'sub', 'sup']);
const ENCJE: Record<string, string> = { lt: '<', gt: '>', amp: '&', quot: '"', apos: "'", nbsp: '\u00a0' };

function encja(nazwa: string): string | null {
  if (nazwa[0] === '#') {
    const kod = nazwa[1] === 'x' || nazwa[1] === 'X' ? parseInt(nazwa.slice(2), 16) : parseInt(nazwa.slice(1), 10);
    if (!Number.isFinite(kod) || kod <= 0 || kod > 0x10ffff || (kod >= 0xd800 && kod <= 0xdfff)) return null;
    return String.fromCodePoint(kod);
  }
  return ENCJE[nazwa] ?? null;
}

type Otwarty = { z: Znacznik; dzieci: Wezel[] };

function dopisz(lista: Wezel[], w: Wezel) {
  const ostatni = lista[lista.length - 1];
  if (typeof w === 'string' && typeof ostatni === 'string') lista[lista.length - 1] = ostatni + w;
  else if (w !== '') lista.push(w);
}

// Znacznik bez atrybutów (<b>, </b>, <br>, <br/>, <br />) albo encja.
const TOKEN = /<(\/?)([a-zA-Z]+)\s*(\/?)>|&(#[0-9]{1,7}|#[xX][0-9a-fA-F]{1,6}|[a-zA-Z]{2,8});/g;

export function parsujHtml(html: string): Wezel[] {
  const korzen: Wezel[] = [];
  const stos: Otwarty[] = [];
  const tu = () => (stos.length ? stos[stos.length - 1].dzieci : korzen);
  let poz = 0;
  for (const m of html.matchAll(TOKEN)) {
    const start = m.index ?? 0;
    dopisz(tu(), html.slice(poz, start));
    poz = start + m[0].length;
    const [calosc, zamkniecie, nazwaZ, ukosnik, nazwaE] = m;
    if (nazwaE !== undefined) {
      dopisz(tu(), encja(nazwaE) ?? calosc);
      continue;
    }
    const nazwa = nazwaZ.toLowerCase();
    if (nazwa === 'br' && !zamkniecie) {
      tu().push({ z: 'br' });
    } else if (ZNACZNIKI.has(nazwa) && !zamkniecie && !ukosnik) {
      stos.push({ z: nazwa as Znacznik, dzieci: [] });
    } else if (ZNACZNIKI.has(nazwa) && zamkniecie && !ukosnik && stos.some((o) => o.z === nazwa)) {
      // Domyka też znaczniki otwarte w środku (<b><i>x</b> → <b><i>x</i></b>).
      for (;;) {
        const o = stos.pop()!;
        dopisz(tu(), { z: o.z, dzieci: o.dzieci });
        if (o.z === nazwa) break;
      }
    } else {
      dopisz(tu(), calosc);
    }
  }
  dopisz(tu(), html.slice(poz));
  while (stos.length) {
    const o = stos.pop()!;
    dopisz(tu(), { z: o.z, dzieci: o.dzieci });
  }
  return korzen;
}

/** Sam tekst (dla czytnika ekranu i do mierzenia długości); <br> to spacja. */
export function tekstWezlow(wezly: Wezel[]): string {
  return wezly
    .map((w) => (typeof w === 'string' ? w : w.z === 'br' ? ' ' : tekstWezlow(w.dzieci)))
    .join('')
    .replace(/\s+/g, ' ')
    .trim();
}

export function tekstHtml(html: string): string {
  return tekstWezlow(parsujHtml(html));
}

export type Blok = { rodzaj: 'akapit'; wezly: Wezel[] } | { rodzaj: 'lista'; punkty: Wezel[][] };

const PUNKT = /^\s*[–—•-]\s+/;

function zacznijOdPunktu(wiersz: Wezel[]): Wezel[] | null {
  const [pierwszy, ...reszta] = wiersz;
  if (typeof pierwszy !== 'string' || !PUNKT.test(pierwszy)) return null;
  const bez = pierwszy.replace(PUNKT, '');
  return bez ? [bez, ...reszta] : reszta;
}

/**
 * Dzieli odpowiedź na bloki: wiersze rozdzielone <br> zaczynające się od „– ” albo „• ”
 * (co najmniej dwa pod rząd) stają się listą, pozostałe wiersze — akapitami.
 */
export function bloki(wezly: Wezel[]): Blok[] {
  const wiersze: Wezel[][] = [[]];
  for (const w of wezly) {
    if (typeof w !== 'string' && w.z === 'br') wiersze.push([]);
    else wiersze[wiersze.length - 1].push(w);
  }
  const niepuste = wiersze.filter((w) => tekstWezlow(w) !== '');
  const wynik: Blok[] = [];
  let i = 0;
  while (i < niepuste.length) {
    const punkty: Wezel[][] = [];
    let j = i;
    for (; j < niepuste.length; j++) {
      const p = zacznijOdPunktu(niepuste[j]);
      if (!p) break;
      punkty.push(p);
    }
    if (punkty.length >= 2) {
      wynik.push({ rodzaj: 'lista', punkty });
      i = j;
    } else {
      wynik.push({ rodzaj: 'akapit', wezly: niepuste[i] });
      i++;
    }
  }
  return wynik;
}
