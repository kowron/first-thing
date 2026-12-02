type Plamka = { kolor: string; kolor2: string; kropki: string };

const PLAMKI: Plamka[] = [
  { kolor: '#F5A9C2', kolor2: '#F0709B', kropki: '#6A52C7' },
  { kolor: '#CFC3F2', kolor2: '#8E7AD8', kropki: '#5641B0' },
  { kolor: '#F8C6D5', kolor2: '#E9849F', kropki: '#7A5CC0' },
];

// Stałe „losowe” położenia jąder w plamce — kompozycja ma być zawsze taka sama.
const KROPKI = [
  [-22, -8, 3.2], [-10, 6, 2.6], [4, -12, 3], [14, 4, 2.4], [24, -4, 3.4], [-28, 8, 2.2],
  [-4, 14, 2.8], [8, 16, 2], [30, 10, 2.6], [-16, -16, 2.2], [18, -16, 2.4], [0, 0, 3.2],
];

function Szkielko({ x, y, kat, plamka, przesun }: { x: number; y: number; kat: number; plamka: Plamka; przesun: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${kat})`}>
      <rect x="-150" y="-50" width="300" height="100" rx="10" fill="#FFFFFF" stroke="#E6DCE6" strokeWidth="2" filter="url(#cien-szkielka)" />
      <rect x="-140" y="-40" width="74" height="80" rx="6" fill="#F3EEF2" />
      <path d="M-130 -20h48M-130 -6h36M-130 8h42" stroke="#DCD2DC" strokeWidth="4" strokeLinecap="round" />
      <rect x="-50" y="-44" width="190" height="88" rx="4" fill="#FCFAFC" stroke="#F0E8EF" strokeWidth="1.5" />
      <g transform={`translate(${45 + przesun} 0)`}>
        <ellipse rx="52" ry="34" fill={plamka.kolor} opacity="0.75" />
        <ellipse cx="6" cy="-3" rx="34" ry="22" fill={plamka.kolor2} opacity="0.45" />
        {KROPKI.map(([kx, ky, r], i) => (
          <circle key={i} cx={kx} cy={ky} r={r} fill={plamka.kropki} opacity="0.55" />
        ))}
      </g>
      <path d="M-40 -38 L-8 -38" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" opacity="0.9" />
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
        <radialGradient id="poswiata" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#F0709B" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#F0709B" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx="240" cy="170" rx="220" ry="150" fill="url(#poswiata)" />
      <Szkielko x={235} y={88} kat={-9} plamka={PLAMKI[1]} przesun={-6} />
      <Szkielko x={215} y={250} kat={6} plamka={PLAMKI[2]} przesun={8} />
      <Szkielko x={250} y={168} kat={-2} plamka={PLAMKI[0]} przesun={0} />
    </svg>
  );
}
