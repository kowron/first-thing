import { useEffect, useRef, type ReactNode, type RefObject } from 'react';

type Props = {
  /** Kontener z prawdziwym tytułem; lupa mierzy w nim element oznaczony [data-lupa]. */
  kontener: RefObject<HTMLElement | null>;
  /** Kopia tytułu (bez identyfikatorów), którą lupa pokazuje w powiększeniu. */
  children: ReactNode;
  /** Krotność powiększenia. */
  krotnosc?: number;
};

const PODZIALKA = Array.from({ length: 51 }, (_, i) => i);
/** Grubość złoconej oprawki i odstęp, jaki lupa zostawia tekstowi pod sobą. */
const OBRECZ = 9;
const ODSTEP = 30;

type Prost = { gora: number; lewo: number; prawo: number };

function bezRuchu(): boolean {
  try {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  } catch {
    return true;
  }
}

let plotno: HTMLCanvasElement | null = null;

/**
 * Prostokąt elementu bez przesunięć z trwających animacji wejścia: tytuł i kolumny
 * wsuwają się transformacją, a lupa musi znać ich miejsce docelowe.
 */
function prostokat(el: Element): DOMRect {
  const r = el.getBoundingClientRect();
  let dx = 0;
  let dy = 0;
  for (let e: Element | null = el; e && e !== document.body; e = e.parentElement) {
    const t = getComputedStyle(e).transform;
    if (t && t !== 'none') {
      const m = new DOMMatrixReadOnly(t);
      dx += m.m41;
      dy += m.m42;
    }
  }
  return new DOMRect(r.left - dx, r.top - dy, r.width, r.height);
}

/** Wysokość górnej części kroju (od linii pisma) i wysokość „x” — z metryk fontu. */
function metryka(styl: CSSStyleDeclaration, em: number): { wznios: number; iks: number } {
  try {
    plotno ??= document.createElement('canvas');
    const ctx = plotno.getContext('2d');
    if (ctx) {
      ctx.font = `${styl.fontStyle} ${styl.fontWeight} ${em}px ${styl.fontFamily}`;
      const m = ctx.measureText('x');
      if (m.fontBoundingBoxAscent > 0 && m.actualBoundingBoxAscent > 0) {
        return { wznios: m.fontBoundingBoxAscent, iks: m.actualBoundingBoxAscent };
      }
    }
  } catch {
    /* metryki przybliżone poniżej */
  }
  return { wznios: em * 0.92, iks: em * 0.4 };
}

/**
 * Lupa nad tytułem strony tytułowej: złocona oprawka, szkło i podziałka okularu.
 * Wewnątrz pokazuje ten sam tytuł w powiększeniu — wyłącznie typografia i światło.
 * Spoczywa na wysokości „x” wybranego słowa; na urządzeniach ze wskaźnikiem podąża
 * łagodnie za kursorem nad tytułem. Elementy sekcji oznaczone [data-omin-lupe]
 * odsuwają się w dół tylko o tyle, ile trzeba, żeby lupa ich nie zasłaniała.
 */
export function Okular({ kontener, children, krotnosc = 1.5 }: Props) {
  const lupa = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const k = kontener.current;
    const el = lupa.current;
    if (!k || !el) return;

    let spoczynek = { x: 0, y: 0 };
    let zakres = { x0: 0, x1: 0, y0: 0, y1: 0 };
    let pozycja = { x: 0, y: 0 };
    let cel = { x: 0, y: 0 };
    let zasieg = 0;
    let przeszkody: Prost[] = [];
    let ramka = 0;

    const ustaw = (x: number, y: number) => {
      el.style.setProperty('--lx', `${x}px`);
      el.style.setProperty('--ly', `${y}px`);
    };

    /** Najniższe położenie środka lupy, przy którym nie wchodzi na przeszkody. */
    const granica = (x: number) =>
      przeszkody.reduce((min, p) => {
        const dx = Math.max(0, p.lewo - x, x - p.prawo);
        return dx < zasieg ? Math.min(min, p.gora - Math.sqrt(zasieg * zasieg - dx * dx)) : min;
      }, Infinity);

    const zmierz = () => {
      const rk = prostokat(k);
      const znacznik = k.querySelector<HTMLElement>('[data-lupa]');
      const tytul = k.querySelector<HTMLElement>('h1');
      if (!znacznik || !tytul || rk.width === 0) return;
      const rz = prostokat(znacznik);
      const rt = prostokat(tytul);
      const styl = getComputedStyle(znacznik);
      const em = parseFloat(styl.fontSize) || 100;
      const { wznios, iks } = metryka(styl, em);
      const linia = rz.top - rk.top + wznios;

      const promien = Math.round(Math.min(em * (rk.width < 640 ? 0.98 : 0.8), rk.width * 0.34));
      zasieg = promien + OBRECZ + ODSTEP;
      spoczynek = {
        x: Math.max(promien * 0.6, Math.min(rz.left - rk.left + rz.width / 2, rk.width - promien * 0.45)),
        y: linia - iks / 2,
      };
      // Środek „x” w pierwszym wierszu: ta sama odległość od góry wiersza co w ostatnim.
      const wiersz = parseFloat(getComputedStyle(tytul).lineHeight) || em;
      const odGory = spoczynek.y - (rt.bottom - rk.top - wiersz);
      zakres = {
        x0: promien * 0.6,
        x1: rk.width - promien * 0.45,
        y0: rt.top - rk.top + odGory,
        y1: spoczynek.y,
      };

      // Tekst pod tytułem odsuwa się tylko tam, gdzie lupa naprawdę by na niego weszła.
      const elementy = [...(k.parentElement?.querySelectorAll<HTMLElement>('[data-omin-lupe]') ?? [])];
      for (const p of elementy) {
        const obecny = parseFloat(p.style.getPropertyValue('--lupa-zapas')) || 0;
        const r = prostokat(p);
        const dx = Math.max(0, r.left - rk.left - spoczynek.x, spoczynek.x - (r.right - rk.left));
        const dol = dx < zasieg ? spoczynek.y + Math.sqrt(zasieg * zasieg - dx * dx) : -Infinity;
        const zapas = Math.max(0, Math.ceil(dol - (r.top - rk.top - obecny)));
        p.style.setProperty('--lupa-zapas', `${zapas}px`);
      }
      przeszkody = elementy.map((p) => {
        const r = prostokat(p);
        return { gora: r.top - rk.top, lewo: r.left - rk.left, prawo: r.right - rk.left };
      });

      el.style.setProperty('--r', `${promien}px`);
      el.style.setProperty('--szer', `${rk.width}px`);
      el.style.setProperty('--k', String(krotnosc));
      pozycja = { ...spoczynek };
      cel = { ...spoczynek };
      ustaw(pozycja.x, pozycja.y);
      el.dataset.gotowa = 'tak';
    };

    zmierz();
    const ro = new ResizeObserver(() => zmierz());
    ro.observe(k);
    let aktywny = true;
    document.fonts?.ready.then(() => {
      if (aktywny) zmierz();
    });

    // Lupa za kursorem — tylko precyzyjny wskaźnik i bez ograniczenia ruchu.
    const wskaznik = window.matchMedia('(hover: hover) and (pointer: fine)').matches && !bezRuchu();
    const krok = () => {
      pozycja = { x: pozycja.x + (cel.x - pozycja.x) * 0.14, y: pozycja.y + (cel.y - pozycja.y) * 0.14 };
      ustaw(pozycja.x, pozycja.y);
      if (Math.abs(cel.x - pozycja.x) > 0.3 || Math.abs(cel.y - pozycja.y) > 0.3) {
        ramka = requestAnimationFrame(krok);
      } else {
        ramka = 0;
      }
    };
    const rusz = () => {
      if (!ramka) ramka = requestAnimationFrame(krok);
    };
    const ruch = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      const rk = k.getBoundingClientRect();
      const x = Math.min(zakres.x1, Math.max(zakres.x0, e.clientX - rk.left));
      const y = Math.min(zakres.y1, Math.max(zakres.y0, e.clientY - rk.top));
      cel = { x, y: Math.min(y, Math.max(zakres.y0, granica(x))) };
      rusz();
    };
    const wyjscie = () => {
      cel = { ...spoczynek };
      rusz();
    };
    if (wskaznik) {
      k.addEventListener('pointermove', ruch);
      k.addEventListener('pointerleave', wyjscie);
    }

    return () => {
      aktywny = false;
      ro.disconnect();
      cancelAnimationFrame(ramka);
      k.removeEventListener('pointermove', ruch);
      k.removeEventListener('pointerleave', wyjscie);
    };
  }, [kontener, krotnosc]);

  return (
    <div ref={lupa} className="lupa" aria-hidden="true">
      <div className="lupa__cien" />
      <div className="lupa__pole">
        <div className="lupa__klon">{children}</div>
        <svg className="lupa__podzialka" viewBox="0 0 200 30" focusable="false">
          <g stroke="currentColor">
            {PODZIALKA.map((i) => {
              const h = i % 10 === 0 ? 10 : i % 5 === 0 ? 7 : 4;
              return <line key={i} x1={i * 4} x2={i * 4} y1={14 - h} y2="14" strokeWidth={i % 5 === 0 ? 0.8 : 0.55} />;
            })}
            <line x1="0" x2="200" y1="14" y2="14" strokeWidth="0.7" />
          </g>
          {[0, 1, 2, 3, 4, 5].map((n) => (
            <text key={n} x={n * 40} y="27" textAnchor="middle">
              {n}
            </text>
          ))}
        </svg>
      </div>
      <div className="lupa__szklo" />
      <div className="lupa__obrecz" />
    </div>
  );
}
