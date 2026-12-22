import { ileUmiem, kartyDoPowtorki, type PostepFiszek } from './postep';
import { adresNauki, kartyWyboru, type Karta, type Poziom, type Talia, type TaliaTekstu } from './talie';

/** Następny poziom do nauki w rozdziale albo w całym kolokwium. */
export type NastepnyPoziom = {
  poziom: Poziom;
  /** Na tym poziomie padła już jakaś odpowiedź. */
  zaczety: boolean;
};

/**
 * Pierwszy zaczęty i nieskończony poziom, a gdy takiego nie ma — pierwszy nieskończony. Brak, gdy
 * wszystko umiane albo talia nie ma poziomów.
 */
export function nastepnyPoziom(p: PostepFiszek, t: TaliaTekstu, kliniczne = false): NastepnyPoziom | undefined {
  const niepelne = t.poziomy.flatMap((poziom) => {
    const karty = kartyWyboru(t, { poziom: poziom.kod, kliniczne });
    const umiem = ileUmiem(p, karty);
    if (umiem === karty.length) return [];
    return [{ poziom, zaczety: umiem > 0 || kartyDoPowtorki(p, karty).length > 0 }];
  });
  return niepelne.find((n) => n.zaczety) ?? niepelne[0];
}

export type Krok = {
  do: string;
  /** Napis na głównym przycisku, zawsze z tym, co się zaraz otworzy. */
  tekst: string;
  /** Brak przy taliach zdjęć, rozdziałach bez poziomów i gdy wszystko jest umiane. */
  poziom?: Poziom;
  /** Na tym poziomie padła już jakaś odpowiedź. */
  zaczety?: boolean;
};

/** Co otwiera główny przycisk talii: od razu naukę na właściwym poziomie. */
export function nastepnyKrok(p: PostepFiszek, t: Talia, kliniczne = false): Krok {
  const karty: readonly Karta[] = t.rodzaj === 'tekst' ? kartyWyboru(t, { kliniczne }) : t.karty;
  const zaczeta = ileUmiem(p, karty) > 0 || kartyDoPowtorki(p, karty).length > 0;
  const umiana = ileUmiem(p, karty) === karty.length;
  if (t.rodzaj === 'zdjecia') {
    return { do: `/fiszki/${t.id}`, tekst: umiana ? 'Powtórz zdjęcia' : zaczeta ? 'Ucz się dalej' : 'Zacznij zdjęcia' };
  }
  const n = nastepnyPoziom(p, t, kliniczne);
  if (!n) {
    const co = t.rozdzialy.length > 0 ? 'całe kolokwium' : 'cały rozdział';
    return {
      do: adresNauki(t, { kliniczne }),
      tekst: umiana ? `Powtórz ${co}` : zaczeta ? 'Ucz się dalej' : `Zacznij ${co}`,
    };
  }
  const { poziom, zaczety } = n;
  return {
    do: adresNauki(t, { poziom: poziom.kod, kliniczne }),
    tekst: zaczety ? `Dokończ poziom ${poziom.znak}` : `Zacznij poziom ${poziom.znak}`,
    poziom,
    zaczety,
  };
}
