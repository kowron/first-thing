type Uklad = { x: number; y: number; kat: number; plamka: string };

const SZKIELKA: Uklad[] = [
  { x: 235, y: 88, kat: -9, plamka: '#CFC3F2' },
  { x: 215, y: 250, kat: 6, plamka: '#F8C6D5' },
  { x: 250, y: 168, kat: -2, plamka: '#F5A9C2' },
];

/** Jedno szkiełko: prostokąt, matowa etykieta, szkiełko nakrywkowe i płaska plamka. */
function Szkielko({ x, y, kat, plamka }: Uklad) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${kat})`}>
      <rect x="-150" y="-50" width="300" height="100" rx="10" fill="#FFFFFF" stroke="#E6DCE6" strokeWidth="2" filter="url(#cien-szkielka)" />
      <rect x="-140" y="-40" width="74" height="80" rx="6" fill="#F3EEF2" />
      <path d="M-130 -20h48M-130 -6h36M-130 8h42" stroke="#DCD2DC" strokeWidth="4" strokeLinecap="round" />
      <rect x="-50" y="-44" width="190" height="88" rx="4" fill="#FCFAFC" stroke="#F0E8EF" strokeWidth="1.5" />
      <ellipse cx="45" cy="0" rx="40" ry="28" fill={plamka} />
    </g>
  );
}

/** Dekoracyjna kompozycja trzech szkiełek na stronie startowej. */
export function KompozycjaSzkielek() {
  return (
    <svg className="kompozycja" viewBox="0 0 460 340" aria-hidden="true" focusable="false">
      <defs>
        <filter id="cien-szkielka" x="-20%" y="-30%" width="140%" height="170%">
          <feDropShadow dx="0" dy="10" stdDeviation="12" floodColor="#6A52C7" floodOpacity="0.13" />
        </filter>
      </defs>
      {SZKIELKA.map((s, i) => (
        <Szkielko key={i} {...s} />
      ))}
    </svg>
  );
}
