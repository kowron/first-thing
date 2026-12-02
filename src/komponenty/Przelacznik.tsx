import { useId } from 'react';

type Opcja<T> = { wartosc: T; tekst: string };

type Props<T> = {
  etykieta: string;
  wartosc: T;
  opcje: Opcja<T>[];
  onZmiana: (w: T) => void;
};

/** Segmentowany przełącznik (grupa przycisków radiowych). */
export function Przelacznik<T extends string | number>({ etykieta, wartosc, opcje, onZmiana }: Props<T>) {
  const nazwa = useId();
  return (
    <fieldset className="przelacznik">
      <legend className="przelacznik__etykieta">{etykieta}</legend>
      <div className="przelacznik__opcje">
        {opcje.map((o) => (
          <label key={String(o.wartosc)} className="przelacznik__opcja">
            <input
              type="radio"
              name={nazwa}
              checked={o.wartosc === wartosc}
              onChange={() => onZmiana(o.wartosc)}
            />
            <span>{o.tekst}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}
