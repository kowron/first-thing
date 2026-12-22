import { useEffect, useRef } from 'react';
import type { Wzor as OpisWzoru } from './katalog';
import { Kalejdoskop, zdjecie, type Lustra } from './silnik';

type Props = {
  wzor: OpisWzoru;
  /** Odległość między rozetami w px CSS. Bez niej: `wzor.okres` razy szerokość okna. */
  okres?: number;
  lustra?: Lustra;
  /** Gdzie w oknie leży środek rozety (0–1). */
  srodek?: readonly [number, number];
  /** Wczytuj dopiero, gdy wzór naprawdę wejdzie na ekran (domyślnie trochę wcześniej). */
  dopieroNaEkranie?: boolean;
  /** Tuba obraca się powoli, gdy wskaźnik jest nad najbliższym przodkiem z `data-kreci`. */
  kreci?: boolean;
  className?: string;
};

export const adresZdjecia = (plik: string) => `${import.meta.env.BASE_URL}preparaty/${plik}`;

export const mniejRuchu = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Wyżej niż 2 piksele na punkt różnicy nie widać, a pamięć rośnie z kwadratem. */
export const gestoscEkranu = () => Math.min(2, window.devicePixelRatio || 1);

// Wzory rysują się po kolei, najwyżej dwa na klatkę, żeby długa lista nie zacięła przewijania.
const kolejka: (() => void)[] = [];
let zaplanowane = false;
function wKolejce(praca: () => void) {
  kolejka.push(praca);
  if (zaplanowane) return;
  zaplanowane = true;
  const klatka = () => {
    for (const p of kolejka.splice(0, 2)) p();
    if (kolejka.length) requestAnimationFrame(klatka);
    else zaplanowane = false;
  };
  requestAnimationFrame(klatka);
}

/**
 * Nieruchomy wzór z kalejdoskopu. Ozdoba, więc niewidoczny dla czytnika ekranu. Zdjęcie pobiera
 * się dopiero, gdy wzór jest blisko ekranu; do tego czasu (i gdy zdjęcia brakuje) widać tło
 * nadane w stylach.
 */
export function Wzor({ wzor: opis, okres, lustra, srodek, dopieroNaEkranie = false, kreci = false, className = '' }: Props) {
  const ref = useRef<HTMLCanvasElement>(null);
  const [sx, sy] = srodek ?? [0.5, 0.5];
  // Opis bywa nowym obiektem przy każdym renderze, więc o przerysowaniu decyduje jego treść.
  const klucz = JSON.stringify(opis);

  useEffect(() => {
    const el = ref.current;
    const wzor = JSON.parse(klucz) as OpisWzoru;
    if (!el || !wzor.plik) return;
    let zywy = true;
    let kal: Kalejdoskop | null = null;
    let odchylenie = 0;
    let klatka = 0;

    // Rozdzielczość, jakiej ten wzór naprawdę potrzebuje: małe szkiełko nie musi trzymać dużego wycinka.
    const potrzebny = () => (1.3 * (okres ?? wzor.okres * el.clientWidth) * gestoscEkranu()) / (2 * wzor.klin.zasieg);

    const rysuj = () => {
      if (!kal || !zywy) return;
      if (kal.teksel < 1 && potrzebny() > kal.teksel * 1.6) {
        wczytaj();
        return;
      }
      const { clientWidth: w, clientHeight: h } = el;
      kal.rysuj(el, w, h, gestoscEkranu(), {
        klin: odchylenie ? { ...wzor.klin, kat: wzor.klin.kat + odchylenie } : wzor.klin,
        okres: okres ?? wzor.okres * w,
        lustra,
        srodek: [sx, sy],
        biel: wzor.biel,
      });
      el.dataset.stan = 'gotowy';
      if (!klatka) kal.zwolnij();
    };

    const wczytaj = () => {
      zdjecie(adresZdjecia(wzor.plik)).then(
        (o) => {
          if (!zywy) return;
          kal?.zniszcz();
          kal = new Kalejdoskop(o, wzor.klin, false, potrzebny());
          wKolejce(rysuj);
        },
        () => {
          if (zywy) el.dataset.stan = 'brak';
        },
      );
    };

    const obserwator = new IntersectionObserver(
      (wpisy) => {
        if (!wpisy.some((w) => w.isIntersecting)) return;
        obserwator.disconnect();
        wczytaj();
      },
      { rootMargin: dopieroNaEkranie ? '-40px 0px' : '300px 0px' },
    );
    obserwator.observe(el);

    const rozmiar = new ResizeObserver(() => {
      if (kal) wKolejce(rysuj);
    });
    rozmiar.observe(el);

    // Obrót tuby pod wskaźnikiem: łagodne wahanie, po zejściu wzór wraca na swoje miejsce.
    const cel = kreci && !mniejRuchu() ? el.closest<HTMLElement>('[data-kreci]') : null;
    let start = 0;
    let nad = false;
    const krok = (t: number) => {
      if (!zywy) return;
      if (nad) odchylenie = 15 * Math.sin((t - start) / 1500);
      else odchylenie *= 0.86;
      if (!nad && Math.abs(odchylenie) < 0.15) odchylenie = 0;
      klatka = nad || odchylenie ? requestAnimationFrame(krok) : 0;
      rysuj();
    };
    const wejdz = (e: Event) => {
      if (e instanceof PointerEvent && e.pointerType === 'touch') return;
      if (!nad) start = performance.now() - 1500 * Math.asin(odchylenie / 15);
      nad = true;
      if (!klatka) klatka = requestAnimationFrame(krok);
    };
    const zejdz = () => {
      nad = false;
    };
    cel?.addEventListener('pointerenter', wejdz);
    cel?.addEventListener('pointerleave', zejdz);
    cel?.addEventListener('focusin', wejdz);
    cel?.addEventListener('focusout', zejdz);

    return () => {
      zywy = false;
      cancelAnimationFrame(klatka);
      obserwator.disconnect();
      rozmiar.disconnect();
      cel?.removeEventListener('pointerenter', wejdz);
      cel?.removeEventListener('pointerleave', zejdz);
      cel?.removeEventListener('focusin', wejdz);
      cel?.removeEventListener('focusout', zejdz);
      kal?.zniszcz();
    };
  }, [klucz, okres, lustra, sx, sy, kreci, dopieroNaEkranie]);

  return <canvas ref={ref} className={`wzor ${className}`} aria-hidden="true" />;
}
