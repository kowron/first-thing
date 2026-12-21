import { Fragment, useMemo, type ReactNode } from 'react';
import { bloki, parsujHtml, type Wezel } from '../fiszki/html';
import { sierotki } from './typografia';

function wezly(lista: Wezel[]): ReactNode[] {
  return lista.map((w, i) => {
    if (typeof w === 'string') return <Fragment key={i}>{sierotki(w)}</Fragment>;
    if (w.z === 'br') return <br key={i} />;
    const Z = w.z;
    return <Z key={i}>{wezly(w.dzieci)}</Z>;
  });
}

/** Tekst z karty w jednym wierszu (pytanie): dozwolone znaczniki, reszta jako tekst. */
export function TekstWiersza({ html }: { html: string }) {
  const drzewo = useMemo(() => parsujHtml(html), [html]);
  return <>{wezly(drzewo)}</>;
}

/** Odpowiedź z karty: akapity i listy (wiersze z „– ”). */
export function TekstOdpowiedzi({ html, className = '' }: { html: string; className?: string }) {
  const b = useMemo(() => bloki(parsujHtml(html)), [html]);
  return (
    <div className={`tekst-karty ${className}`}>
      {b.map((blok, i) =>
        blok.rodzaj === 'lista' ? (
          <ul key={i} className="tekst-karty__lista">
            {blok.punkty.map((p, j) => (
              <li key={j}>{wezly(p)}</li>
            ))}
          </ul>
        ) : (
          <p key={i}>{wezly(blok.wezly)}</p>
        ),
      )}
    </div>
  );
}
