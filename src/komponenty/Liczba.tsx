import { useEffect, useRef, useState } from 'react';

function bezRuchu(): boolean {
  try {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  } catch {
    return true;
  }
}

/** Liczba, która przy pojawieniu się „dolicza” do wartości docelowej. */
export function Liczba({ wartosc, czas = 900, className }: { wartosc: number; czas?: number; className?: string }) {
  const [pokaz, setPokaz] = useState(() => (bezRuchu() ? wartosc : 0));
  const od = useRef(pokaz);

  useEffect(() => {
    if (bezRuchu()) {
      setPokaz(wartosc);
      return;
    }
    const start = performance.now();
    const z = od.current;
    let ramka = 0;
    const krok = (t: number) => {
      const p = Math.min(1, (t - start) / czas);
      const e = 1 - Math.pow(1 - p, 3);
      const v = Math.round(z + (wartosc - z) * e);
      od.current = v;
      setPokaz(v);
      if (p < 1) ramka = requestAnimationFrame(krok);
    };
    ramka = requestAnimationFrame(krok);
    return () => cancelAnimationFrame(ramka);
  }, [wartosc, czas]);

  return (
    <span className={className}>
      <span aria-hidden="true">{pokaz}</span>
      <span className="ukryte">{wartosc}</span>
    </span>
  );
}
