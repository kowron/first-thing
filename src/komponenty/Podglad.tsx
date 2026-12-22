import {
  type CSSProperties,
  type ReactNode,
  useCallback,
  useEffect,
  useRef,
  useState,
  type MouseEvent as ReactMouseEvent,
  type PointerEvent as ReactPointerEvent,
} from 'react';
import { FalaOtwarcia } from '../wzory/FalaOtwarcia';
import type { Klin } from '../wzory/geometria';
import { IkonaDopasuj, IkonaMinus, IkonaPlus } from './Ikony';
import { ZdjeciePreparatu } from './ZdjeciePreparatu';

const MIN = 1;
const MAX = 6;
const KROK = 1.5;

/** Okno stolika dopasowuje się do proporcji zdjęcia, ale w rozsądnych granicach. */
const PROPORCJA_MIN = 1.2;
const PROPORCJA_MAX = 3.2;

type Widok = { s: number; x: number; y: number };
const START: Widok = { s: 1, x: 0, y: 0 };

type Props = {
  /** Oryginał zdjęcia, z podpisami. */
  src: string;
  /** To samo zdjęcie bez zdradzających podpisów. Zostaje pod spodem, a oryginał nakłada się na nie po odsłonięciu. */
  srcPytania?: string;
  /** Czy wolno już pokazać podpisy. */
  odsloniete?: boolean;
  alt: string;
  /** Podpis pod zdjęciem, po lewej stronie listwy z powiększeniem. */
  podpis?: ReactNode;
  /** Element nałożony na okno (np. werdykt po odpowiedzi). */
  nakladka?: ReactNode;
  /** Pierwsze zdjęcie wchodzi przez kalejdoskop: przez chwilę widać tylko wzór. Klin to miejsce wzoru na zdjęciu. */
  wejscie?: { klin?: Klin };
  className?: string;
};

/** Gdyby wzór nie zdążył się narysować, zdjęcie pokazuje się bez niego. */
const CIERPLIWOSC_MS = 900;

function powiekszenieTekst(s: number): string {
  return `${(Math.round(s * 10) / 10).toLocaleString('pl-PL')}×`;
}

/**
 * Stolik mikroskopu: okno o proporcjach zdjęcia, zawsze widać je całe („contain”).
 * Powiększanie kółkiem, uszczypnięciem, przyciskami i dwuklikiem; przeciąganie przesuwa.
 * Listwa pod oknem: podpis i powiększenie.
 */
export function Podglad({ src, srcPytania, odsloniete = true, alt, podpis, nakladka, wejscie, className }: Props) {
  const ramka = useRef<HTMLDivElement>(null);
  const [widok, setWidok] = useState<Widok>(START);
  const [ruch, setRuch] = useState(false);
  const [brak, setBrak] = useState(false);
  // Bez pliku z wersją do pytania zostaje oryginał.
  const [bezPytania, setBezPytania] = useState<string | null>(null);
  const spod = srcPytania && bezPytania !== srcPytania ? srcPytania : src;
  const [proporcja, setProporcja] = useState<{ src: string; p: number } | null>(null);
  // Fala otwarcia: „czeka” na pierwszą klatkę wzoru, „trwa” nad gotowym zdjęciem, potem znika.
  const [fala, setFala] = useState<'czeka' | 'trwa' | null>(wejscie ? 'czeka' : null);
  const [ramkaFali, setRamkaFali] = useState<{ width: number; height: number } | null>(null);
  const pierwszeSrc = useRef(src);
  const wskazniki = useRef(new Map<number, { x: number; y: number }>());
  const gest = useRef<{ dystans: number; widok: Widok; srodek: { x: number; y: number } } | null>(null);
  const przeciaganie = useRef<{ x: number; y: number; widok: Widok } | null>(null);

  useEffect(() => {
    setWidok(START);
    if (src !== pierwszeSrc.current) setFala(null);
  }, [src]);

  useEffect(() => {
    if (fala !== 'czeka' || !ramkaFali) return;
    const t = window.setTimeout(() => setFala((f) => (f === 'czeka' ? null : f)), CIERPLIWOSC_MS);
    return () => window.clearTimeout(t);
  }, [fala, ramkaFali]);

  /** Ogranicza przesunięcie tak, by zdjęcie nie uciekło z okna. */
  const ogranicz = useCallback((w: Widok): Widok => {
    const el = ramka.current;
    const s = Math.min(MAX, Math.max(MIN, w.s));
    if (!el || s === 1) return { s, x: 0, y: 0 };
    const mx = ((s - 1) * el.clientWidth) / 2;
    const my = ((s - 1) * el.clientHeight) / 2;
    return { s, x: Math.min(mx, Math.max(-mx, w.x)), y: Math.min(my, Math.max(-my, w.y)) };
  }, []);

  /** Powiększa wokół punktu (współrzędne względem środka okna). */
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

  const onWymiary = useCallback(
    (w: number, h: number) => {
      if (w > 0 && h > 0) setProporcja({ src, p: Math.min(PROPORCJA_MAX, Math.max(PROPORCJA_MIN, w / h)) });
      const el = ramka.current;
      if (el && w > 0 && h > 0) {
        const s = Math.min(el.clientWidth / w, el.clientHeight / h);
        setRamkaFali({ width: w * s, height: h * s });
      }
    },
    [src],
  );

  const onBrak = useCallback(
    (jestBrak: boolean) => {
      if (jestBrak && spod !== src) setBezPytania(spod);
      else setBrak(jestBrak);
    },
    [spod, src],
  );

  // Oryginał pobiera się w tle od razu po zdjęciu z pytania, żeby po odpowiedzi podpisy były natychmiast.
  const wczytane = proporcja?.src === src;
  useEffect(() => {
    if (wczytane && spod !== src) new Image().src = src;
  }, [wczytane, spod, src]);

  const transform = `translate3d(${widok.x}px, ${widok.y}px, 0) scale(${widok.s})`;
  const powiekszone = widok.s > 1.001;
  const p = proporcja?.src === src ? proporcja.p : undefined;
  const stylOkna = p ? ({ '--proporcja': String(p) } as CSSProperties) : undefined;

  return (
    <figure className={`stolik${className ? ` ${className}` : ''}`}>
      <div
        ref={ramka}
        className={`stolik__okno${brak ? ' stolik__okno--puste' : ''}${powiekszone ? ' stolik__okno--powiekszone' : ''}${ruch ? ' stolik__okno--ruch' : ''}${fala === 'czeka' && !brak ? ' stolik__okno--czeka' : ''}`}
        style={stylOkna}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        onDoubleClick={onDoubleClick}
      >
        <ZdjeciePreparatu
          key={spod}
          className="stolik__obraz"
          src={spod}
          alt={alt}
          onBrak={onBrak}
          onWymiary={onWymiary}
          style={{ transform }}
        />
        {odsloniete && spod !== src && !brak && (
          <img
            key={src}
            className="stolik__obraz"
            src={src}
            alt=""
            aria-hidden="true"
            draggable={false}
            style={{ transform }}
            onError={(e) => (e.currentTarget.style.display = 'none')}
          />
        )}
        {fala && ramkaFali && !brak && !powiekszone && (
          <div className="stolik__fala" style={ramkaFali}>
            <FalaOtwarcia src={spod} klin={wejscie?.klin} onStart={() => setFala('trwa')} onKoniec={() => setFala(null)} />
          </div>
        )}
        {nakladka}
      </div>
      {(podpis !== undefined || !brak) && (
        <div className="stolik__listwa">
          {podpis !== undefined ? <figcaption className="stolik__podpis">{podpis}</figcaption> : <span />}
          {!brak && (
            <div className="stolik__sterowanie" role="group" aria-label="Powiększenie">
              <button
                type="button"
                className="stolik__przycisk"
                onClick={przycisk((w) => powieksz(w, w.s / KROK))}
                disabled={!powiekszone}
                aria-label="Pomniejsz"
                title="Pomniejsz"
              >
                <IkonaMinus rozmiar={18} />
              </button>
              <span className={`stolik__skala liczby${powiekszone ? '' : ' stolik__skala--spoczynek'}`} aria-live="polite">
                {powiekszenieTekst(widok.s)}
              </span>
              <button
                type="button"
                className="stolik__przycisk"
                onClick={przycisk((w) => powieksz(w, w.s * KROK))}
                disabled={widok.s >= MAX}
                aria-label="Powiększ"
                title="Powiększ"
              >
                <IkonaPlus rozmiar={18} />
              </button>
              <button
                type="button"
                className="stolik__przycisk"
                onClick={przycisk(() => START)}
                disabled={!powiekszone}
                aria-label="Dopasuj do okna"
                title="Dopasuj"
              >
                <IkonaDopasuj rozmiar={18} />
              </button>
            </div>
          )}
        </div>
      )}
    </figure>
  );
}
