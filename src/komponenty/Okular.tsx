import { useId } from 'react';

const NAPIS_PIERSCIENIA = 'Szkiełko · atlas preparatów histologicznych · tablice do ćwiczeń · ';

/**
 * Frontyspis strony startowej: puste, rozświetlone pole widzenia okularu
 * z podziałką kątową, skalą okularu i napisem biegnącym po obwodzie.
 * Czysta geometria przyrządu — bez żadnego obrazu tkanki.
 */
export function Okular() {
  const id = useId().replace(/:/g, '');
  const swiatlo = `swiatlo-${id}`;
  const obwod = `obwod-${id}`;
  const kreski = Array.from({ length: 72 }, (_, i) => i * 5);
  const skala = Array.from({ length: 41 }, (_, i) => i);

  return (
    <svg className="okular" viewBox="0 0 520 520" aria-hidden="true" focusable="false">
      <defs>
        <radialGradient id={swiatlo} cx="46%" cy="42%" r="62%">
          <stop offset="0" stopColor="#fffefa" />
          <stop offset="0.55" stopColor="#fdf6ef" />
          <stop offset="0.86" stopColor="#f7e6e1" />
          <stop offset="1" stopColor="#f0d5d4" />
        </radialGradient>
        <path id={obwod} d="M260 260m-226 0a226 226 0 1 1 452 0a226 226 0 1 1 -452 0" />
      </defs>

      <circle cx="260" cy="260" r="252" fill="var(--papier-jasny)" stroke="var(--tusz)" strokeWidth="1" />
      <circle cx="260" cy="260" r="246" fill="none" stroke="var(--linia-mocna)" strokeWidth="0.75" />

      <g className="okular__pierscien">
        <text className="okular__napis">
          <textPath href={`#${obwod}`} textLength="1405" lengthAdjust="spacing">
            {NAPIS_PIERSCIENIA}
            {NAPIS_PIERSCIENIA}
          </textPath>
        </text>
      </g>

      <circle cx="260" cy="260" r="212" fill="none" stroke="var(--tusz)" strokeWidth="0.75" />
      <g stroke="var(--tusz)">
        {kreski.map((k) => (
          <line
            key={k}
            x1="260"
            y1={48}
            x2="260"
            y2={k % 30 === 0 ? 62 : k % 15 === 0 ? 57 : 53}
            transform={`rotate(${k} 260 260)`}
            strokeWidth={k % 30 === 0 ? 1.2 : 0.6}
          />
        ))}
      </g>

      <circle className="okular__pole" cx="260" cy="260" r="196" fill={`url(#${swiatlo})`} stroke="var(--karmin)" strokeWidth="1.5" />
      <circle cx="260" cy="260" r="189" fill="none" stroke="var(--karmin)" strokeWidth="0.5" opacity="0.6" />

      {/* Nici krzyża i skala okularu. */}
      <g stroke="var(--tusz)" strokeWidth="0.6" opacity="0.55">
        <line x1="260" y1="78" x2="260" y2="442" />
        <line x1="78" y1="260" x2="442" y2="260" />
      </g>
      <g className="okular__skala" stroke="var(--karmin)">
        {skala.map((s) => (
          <line
            key={s}
            x1={160 + s * 5}
            x2={160 + s * 5}
            y1={s % 10 === 0 ? 298 : s % 5 === 0 ? 304 : 308}
            y2="314"
            strokeWidth={s % 10 === 0 ? 1.1 : 0.7}
          />
        ))}
        <line x1="160" x2="360" y1="314" y2="314" strokeWidth="0.9" />
      </g>
      <g className="okular__cyfry">
        {[0, 1, 2, 3, 4].map((n) => (
          <text key={n} x={160 + n * 50} y="332" textAnchor="middle">
            {n}
          </text>
        ))}
      </g>
    </svg>
  );
}
