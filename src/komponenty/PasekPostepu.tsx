import { useEffect, useState, type CSSProperties } from 'react';
import { bilans, type Bilans } from '../fiszki/bilans';
import type { Odsylacz, PostepFiszek } from '../fiszki/postep';
import './PasekPostepu.css';

/** Co ostatnio było widać na pasku. Po nauce pasek rośnie od tego miejsca, a nie od zera. */
const widziane = new Map<string, Bilans>();

/** Jedna część paska, czyli poziom: pełny kolor to „umiem”, cienka kreska za nim „jeszcze nie”, reszta pusta. */
function Czesc({ postep, karty }: { postep: PostepFiszek; karty: readonly Odsylacz[] }) {
  const stan = bilans(postep, karty);
  const { umiem, nie, wszystkie } = stan;
  const klucz = `${karty[0]?.id}|${wszystkie}`;
  const [pokazany, setPokazany] = useState(() => widziane.get(klucz) ?? stan);

  useEffect(() => {
    const nowy = { umiem, nie, wszystkie, zostalo: wszystkie - umiem };
    widziane.set(klucz, nowy);
    const klatka = requestAnimationFrame(() => setPokazany(nowy));
    return () => cancelAnimationFrame(klatka);
  }, [klucz, umiem, nie, wszystkie]);

  // Nawet jedna karta ma być widoczna, a jedna brakująca zostawia przerwę.
  const czesc = (n: number) => (n === 0 ? 0 : n >= wszystkie ? 100 : Math.min(94, Math.max(6, (n / wszystkie) * 100)));
  const zielone = czesc(pokazany.umiem);
  return (
    <span className="pasek-postepu__czesc" style={{ flexGrow: wszystkie }}>
      <span className="pasek-postepu__umiem" style={{ width: `${zielone}%` }} />
      <span
        className="pasek-postepu__nie"
        style={{ left: `${zielone}%`, width: `${Math.min(100 - zielone, czesc(pokazany.nie))}%` }}
      />
    </span>
  );
}

type Props = {
  postep: PostepFiszek;
  /** Karty kolejnych poziomów; każdy poziom jest tak długi, ile ma kart. */
  czesci: readonly (readonly Odsylacz[])[];
  className?: string;
  style?: CSSProperties;
};

/** Pasek postępu w fiszkach. Ozdoba dla oka: liczby stoją zawsze obok. */
export function PasekPostepu({ postep, czesci, className = '', style }: Props) {
  return (
    <span className={`pasek-postepu ${className}`} style={style} aria-hidden="true">
      {czesci
        .filter((karty) => karty.length > 0)
        .map((karty) => (
          <Czesc key={`${karty[0].id}|${karty.length}`} postep={postep} karty={karty} />
        ))}
    </span>
  );
}
