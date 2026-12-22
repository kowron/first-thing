import { useEffect, useRef } from 'react';
import type { Klin } from './geometria';
import { Kalejdoskop, zdjecie } from './silnik';
import { gestoscEkranu, mniejRuchu } from './Wzor';

type Props = {
  src: string;
  /** Bez niego wzór powstaje ze środka zdjęcia. */
  klin?: Klin;
  /** Pierwsza klatka jest już na ekranie: można odsłonić zdjęcie pod spodem. */
  onStart: () => void;
  onKoniec: () => void;
};

const CZAS_MS = 1050;

/**
 * Wejście zdjęcia w grze: przez chwilę widać z niego tylko wzór, potem lustra się rozsuwają
 * i zostaje zwykłe zdjęcie, które leży pod spodem. Sama ozdoba wejścia: odpowiadać można od razu.
 */
export function FalaOtwarcia({ src, klin, onStart, onKoniec }: Props) {
  const ref = useRef<HTMLCanvasElement>(null);
  const wywolania = useRef({ onStart, onKoniec });
  wywolania.current = { onStart, onKoniec };
  const klucz = klin ? JSON.stringify(klin) : '';

  useEffect(() => {
    const el = ref.current;
    const { onStart: start, onKoniec: koniec } = wywolania.current;
    if (!el || mniejRuchu()) {
      start();
      koniec();
      return;
    }
    let zywy = true;
    let klatka = 0;
    let kal: Kalejdoskop | null = null;
    zdjecie(src).then(
      (o) => {
        if (!zywy) return;
        const k: Klin = klucz
          ? (JSON.parse(klucz) as Klin)
          : { x: o.szer * 0.5, y: o.wys * 0.46, kat: 15, zasieg: o.szer * 0.11 };
        kal = new Kalejdoskop(o, k, true);
        let od = 0;
        const rysuj = (t: number) => {
          if (!zywy || !kal) return;
          od ||= t;
          const p = Math.min(1, (t - od) / CZAS_MS);
          kal.rysuj(el, el.clientWidth, el.clientHeight, gestoscEkranu(), {
            klin: { ...k, kat: k.kat + 30 * p },
            okres: Math.max(180, el.clientWidth * 0.34),
            otwarcie: p < 0.12 ? 0 : 1 - (1 - (p - 0.12) / 0.88) ** 2.2,
            kadr: 'zmiesc',
          });
          if (p === 0) wywolania.current.onStart();
          if (p < 1) klatka = requestAnimationFrame(rysuj);
          else wywolania.current.onKoniec();
        };
        klatka = requestAnimationFrame(rysuj);
      },
      () => {
        if (!zywy) return;
        wywolania.current.onStart();
        wywolania.current.onKoniec();
      },
    );
    return () => {
      zywy = false;
      cancelAnimationFrame(klatka);
      kal?.zniszcz();
    };
  }, [src, klucz]);

  return <canvas ref={ref} className="fala-otwarcia" aria-hidden="true" />;
}
