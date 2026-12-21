import { kategoria, type Poziom } from '../logika/postep';

export const OPIS_POZIOMU = { nowy: 'Nowy', nauka: 'W nauce', opanowany: 'Opanowany' } as const;

/**
 * Miernik opanowania: trzy rosnące kreski, jak ikona Postępu.
 * Pełnych kresek tyle, ile poziomów opanowania (0–3).
 */
export function Miernik({ poziom, etykieta = true }: { poziom: Poziom; etykieta?: boolean }) {
  const opis = OPIS_POZIOMU[kategoria(poziom)];
  return (
    <span
      className="miernik"
      role={etykieta ? 'img' : undefined}
      aria-label={etykieta ? `Opanowanie: ${opis.toLocaleLowerCase('pl')}` : undefined}
      aria-hidden={etykieta ? undefined : true}
      title={opis}
    >
      {[1, 2, 3].map((k) => (
        <span key={k} className={`miernik__kreska${poziom >= k ? ' miernik__kreska--pelna' : ''}`} />
      ))}
    </span>
  );
}
