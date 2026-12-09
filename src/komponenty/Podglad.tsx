import {
  type ReactNode,
  useCallback,
  useEffect,
  useRef,
  useState,
  type MouseEvent as ReactMouseEvent,
  type PointerEvent as ReactPointerEvent,
} from 'react';
import { IkonaDopasuj, IkonaMinus, IkonaPlus } from './Ikony';
import { ZdjeciePreparatu } from './ZdjeciePreparatu';

const MIN = 1;
const MAX = 6;
const KROK = 1.5;

type Widok = { s: number; x: number; y: number };
const START: Widok = { s: 1, x: 0, y: 0 };

type Props = {
  src: string;
  alt: string;
  /** Podpis pod zdjęciem (np. źródło); pominięty, gdy undefined. */
  podpis?: ReactNode;
  /** Linia nad oprawą tablicy, np. „Tablica III · Ryc. 4”. */
  naglowek?: ReactNode;
  /** Element nałożony na oprawę (np. pieczęć po odpowiedzi). */
  nakladka?: ReactNode;
};

/**
 * Podgląd preparatu jako oprawiona tablica: podwójna ramka 4:3, zdjęcie „contain”.
 * Powiększanie kółkiem, uszczypnięciem, przyciskami i dwuklikiem; przeciąganie przesuwa.
 */
export function Podglad({ src, alt, podpis, naglowek, nakladka }: Props) {
  const ramka = useRef<HTMLDivElement>(null);
  const [widok, setWidok] = useState<Widok>(START);
  const [ruch, setRuch] = useState(false);
  const [brak, setBrak] = useState(false);
  const wskazniki = useRef(new Map<number, { x: number; y: number }>());
  const gest = useRef<{ dystans: number; widok: Widok; srodek: { x: number; y: number } } | null>(null);
  const przeciaganie = useRef<{ x: number; y: number; widok: Widok } | null>(null);

  useEffect(() => {
    setWidok(START);
  }, [src]);

  /** Ogranicza przesunięcie tak, by zdjęcie nie uciekło z ramki. */
  const ogranicz = useCallback((w: Widok): Widok => {
    const el = ramka.current;
    const s = Math.min(MAX, Math.max(MIN, w.s));
    if (!el || s === 1) return { s, x: 0, y: 0 };
    const mx = ((s - 1) * el.clientWidth) / 2;
    const my = ((s - 1) * el.clientHeight) / 2;
    return { s, x: Math.min(mx, Math.max(-mx, w.x)), y: Math.min(my, Math.max(-my, w.y)) };
  }, []);

  /** Powiększa wokół punktu (współrzędne względem środka ramki). */
  const powieksz = useCallback(
    (w: Widok, nowaSkala: number, px = 0, py = 0): Widok => {
      const s2 = Math.min(MAX, Math.max(MIN, nowaSkala));
      const k = s2 / w.s;
      return ogranicz({ s: s2, x: px - (px - w.x) * k, y: py - (py - w.y) * k });
    },
    [ogranicz],
  );

  const punktWzgledemSrodka = (clientX: number, clientY: number) => {
    const r = ramka.current!.getBoundingClientRect();
    return { x: clientX - r.left - r.width / 2, y: clientY - r.top - r.height / 2 };
  };

  // Kółko myszy — nasłuch nie-pasywny, żeby nie przewijać strony.
  useEffect(() => {
    const el = ramka.current;
    if (!el) return;
    if (brak) return;
    const kolko = (e: WheelEvent) => {
      e.preventDefault();
      const p = punktWzgledemSrodka(e.clientX, e.clientY);
      const czynnik = Math.exp(-e.deltaY * (e.deltaMode === 1 ? 0.05 : 0.0022));
      setRuch(true);
      setWidok((w) => powieksz(w, w.s * czynnik, p.x, p.y));
    };
    el.addEventListener('wheel', kolko, { passive: false });
    return () => el.removeEventListener('wheel', kolko);
  }, [powieksz, brak]);

  const onPointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (brak || (e.pointerType === 'mouse' && e.button !== 0)) return;
    if ((e.target as HTMLElement).closest('button')) return;
    wskazniki.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    e.currentTarget.setPointerCapture(e.pointerId);
    setRuch(true);
    if (wskazniki.current.size === 2) {
      const [a, b] = [...wskazniki.current.values()];
      gest.current = {
        dystans: Math.hypot(a.x - b.x, a.y - b.y),
        widok,
        srodek: punktWzgledemSrodka((a.x + b.x) / 2, (a.y + b.y) / 2),
      };
      przeciaganie.current = null;
    } else if (wskazniki.current.size === 1) {
      przeciaganie.current = { x: e.clientX, y: e.clientY, widok };
    }
  };

  const onPointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!wskazniki.current.has(e.pointerId)) return;
    wskazniki.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (gest.current && wskazniki.current.size >= 2) {
      const [a, b] = [...wskazniki.current.values()];
      const d = Math.hypot(a.x - b.x, a.y - b.y);
      const g = gest.current;
      setWidok(powieksz(g.widok, (g.widok.s * d) / Math.max(1, g.dystans), g.srodek.x, g.srodek.y));
    } else if (przeciaganie.current) {
      const p = przeciaganie.current;
      setWidok(ogranicz({ s: p.widok.s, x: p.widok.x + e.clientX - p.x, y: p.widok.y + e.clientY - p.y }));
    }
  };

  const onPointerUp = (e: ReactPointerEvent<HTMLDivElement>) => {
    wskazniki.current.delete(e.pointerId);
    if (wskazniki.current.size < 2) gest.current = null;
    if (wskazniki.current.size === 1) {
      const [p] = [...wskazniki.current.values()];
      przeciaganie.current = { x: p.x, y: p.y, widok };
    } else if (wskazniki.current.size === 0) {
      przeciaganie.current = null;
      setRuch(false);
    }
  };

  const onDoubleClick = (e: ReactMouseEvent) => {
    if (brak || (e.target as HTMLElement).closest('button')) return;
    setRuch(false);
    const p = punktWzgledemSrodka(e.clientX, e.clientY);
    setWidok((w) => (w.s >= MAX - 0.01 ? START : powieksz(w, w.s * 2, p.x, p.y)));
  };

  const przycisk = (zmiana: (w: Widok) => Widok) => () => {
    setRuch(false);
    setWidok(zmiana);
  };

  const powiekszone = widok.s > 1.001;

  return (
    <figure className="podglad">
      {naglowek !== undefined && <div className="podglad__naglowek">{naglowek}</div>}
      <div className="podglad__oprawa">
      <div
        ref={ramka}
        className={`podglad__ramka${brak ? ' podglad__ramka--pusta' : ''}${powiekszone ? ' podglad__ramka--powiekszone' : ''}${ruch ? ' podglad__ramka--ruch' : ''}`}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        onDoubleClick={onDoubleClick}
      >
        <ZdjeciePreparatu
          className="podglad__obraz"
          src={src}
          alt={alt}
          onBrak={setBrak}
          style={{ transform: `translate3d(${widok.x}px, ${widok.y}px, 0) scale(${widok.s})` }}
        />
        {!brak && (
        <div className="podglad__sterowanie" role="group" aria-label="Powiększenie">
          <button
            type="button"
            className="podglad__przycisk"
            onClick={przycisk((w) => powieksz(w, w.s * KROK))}
            disabled={widok.s >= MAX}
            aria-label="Powiększ"
            title="Powiększ"
          >
            <IkonaPlus />
          </button>
          <button
            type="button"
            className="podglad__przycisk"
            onClick={przycisk((w) => powieksz(w, w.s / KROK))}
            disabled={!powiekszone}
            aria-label="Pomniejsz"
            title="Pomniejsz"
          >
            <IkonaMinus />
          </button>
          <button
            type="button"
            className="podglad__przycisk"
            onClick={przycisk(() => START)}
            disabled={!powiekszone}
            aria-label="Dopasuj do ramki"
            title="Dopasuj"
          >
            <IkonaDopasuj />
          </button>
        </div>
        )}
        {powiekszone && !brak && (
          <span className="podglad__skala" aria-live="polite">
            {Math.round(widok.s * 10) / 10}×
          </span>
        )}
      </div>
      {nakladka}
      </div>
      {podpis !== undefined && <figcaption className="podglad__podpis">{podpis}</figcaption>}
    </figure>
  );
}
