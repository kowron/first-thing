import { useEffect, useRef } from 'react';
import type { Wzor as OpisWzoru } from './katalog';
import { Kalejdoskop, zdjecie } from './silnik';
import { adresZdjecia, gestoscEkranu, mniejRuchu } from './Wzor';

type Props = {
  wzor: OpisWzoru;
  /** Lustra rozsunięte: widać prawdziwe zdjęcie. */
  otwarty: boolean;
  /** Gdzie leży środek rozety i skąd rusza fala (0–1). */
  srodek?: readonly [number, number];
  className?: string;
};

const wygladz = (x: number) => 1 - (1 - x) ** 4;
const wahadlo = (x: number) => (x < 0.5 ? 4 * x ** 3 : 1 - (-2 * x + 2) ** 3 / 2);

const WEJSCIE_MS = 2200;
const OTWARCIE_MS = 1300;

/**
 * Kalejdoskop na Starcie. Po wczytaniu tuba raz się obraca i staje; potem wzór rusza się tylko
 * wtedy, gdy porusza się wskaźnik albo strona (na telefonie). `otwarty` rozsuwa lustra: wzór
 * ustępuje falą od środka i zostaje całe, prawdziwe zdjęcie.
 */
export function ZywyWzor({ wzor, otwarty, srodek = [0.5, 0.5], className = '' }: Props) {
  const ref = useRef<HTMLCanvasElement>(null);
  const spodRef = useRef<HTMLCanvasElement>(null);
  const cel = useRef(otwarty);
  const obudz = useRef<() => void>(() => {});
  const [sx, sy] = srodek;

  useEffect(() => {
    cel.current = otwarty;
    obudz.current();
  }, [otwarty]);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const spokojnie = mniejRuchu();
    let zywy = true;
    let kal: Kalejdoskop | null = null;
    let klatka = 0;
    let poczatek = 0;
    // Otwarcie: skąd, dokąd i od kiedy trwa ruch.
    let faza = cel.current ? 1 : 0;
    let ruch: { z: number; na: number; od: number } | null = null;
    // Obrót tuby: cel wskaźnika i wartość bieżąca, która za nim nadąża.
    const chce = { kat: 0, x: 0, y: 0 };
    const jest = { kat: 0, x: 0, y: 0 };

    const narysuj = (t: number) => {
      klatka = 0;
      if (!zywy || !kal) return;
      const wejscie = spokojnie ? 1 : Math.min(1, (t - poczatek) / WEJSCIE_MS);
      const w = wygladz(wejscie);
      const na = cel.current ? 1 : 0;
      if (ruch ? ruch.na !== na : faza !== na) ruch = { z: faza, na, od: t };
      if (ruch) {
        const p = spokojnie ? 1 : Math.min(1, (t - ruch.od) / OTWARCIE_MS);
        faza = ruch.z + (ruch.na - ruch.z) * wahadlo(p);
        if (p >= 1) ruch = null;
      }
      let dystans = 0;
      for (const k of ['kat', 'x', 'y'] as const) {
        const d = chce[k] - jest[k];
        jest[k] += d * 0.07;
        dystans = Math.max(dystans, Math.abs(d));
      }
      kal.rysuj(el, el.clientWidth, el.clientHeight, gestoscEkranu(), {
        klin: {
          x: wzor.klin.x + jest.x,
          y: wzor.klin.y + jest.y,
          kat: wzor.klin.kat + jest.kat - 70 * (1 - w),
          zasieg: wzor.klin.zasieg,
        },
        okres: wzor.okres * (0.72 + 0.28 * w) * Math.min(1, 0.62 + el.clientWidth / 1900),
        otwarcie: faza,
        srodek: [sx, sy],
        biel: wzor.biel,
      });
      el.dataset.stan = 'gotowy';
      if (wejscie < 1 || ruch || dystans > 0.05) klatka = requestAnimationFrame(narysuj);
    };
    const budz = () => {
      if (!klatka && zywy && kal) klatka = requestAnimationFrame(narysuj);
    };
    obudz.current = budz;

    // Zmiana zdjęcia: stara klatka zostaje na wierzchu i gaśnie, pod nią kręci się nowy wzór.
    const spod = spodRef.current;
    if (spod && el.dataset.stan === 'gotowy' && el.width > 0) {
      spod.width = el.width;
      spod.height = el.height;
      spod.getContext('2d')?.drawImage(el, 0, 0);
      spod.getAnimations().forEach((a) => a.cancel());
      spod.animate([{ opacity: 1 }, { opacity: 0 }], {
        duration: spokojnie ? 1 : 700,
        easing: 'ease-out',
        fill: 'forwards',
      });
    }

    zdjecie(adresZdjecia(wzor.plik)).then(
      (o) => {
        if (!zywy) return;
        kal = new Kalejdoskop(o, wzor.klin, true);
        poczatek = performance.now();
        faza = 0;
        budz();
      },
      () => {
        el.dataset.stan = 'brak';
      },
    );

    const rozmiar = new ResizeObserver(budz);
    rozmiar.observe(el);

    const rusz = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5;
      const py = (e.clientY - r.top) / r.height - 0.5;
      chce.kat = px * 26;
      chce.x = -px * 46;
      chce.y = -py * 46;
      budz();
    };
    const przewin = () => {
      chce.kat = window.scrollY * 0.09;
      budz();
    };
    if (!spokojnie) {
      if (window.matchMedia('(hover: hover)').matches) window.addEventListener('pointermove', rusz, { passive: true });
      else window.addEventListener('scroll', przewin, { passive: true });
    }

    return () => {
      zywy = false;
      cancelAnimationFrame(klatka);
      rozmiar.disconnect();
      window.removeEventListener('pointermove', rusz);
      window.removeEventListener('scroll', przewin);
      kal?.zniszcz();
    };
  }, [wzor, sx, sy]);

  return (
    <span className={`zywy-wzor ${className}`} aria-hidden="true">
      <canvas ref={ref} className="wzor" />
      <canvas ref={spodRef} className="zywy-wzor__poprzedni" />
    </span>
  );
}
