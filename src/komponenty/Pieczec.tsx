import { useId } from 'react';

type Props = {
  rodzaj: 'dobrze' | 'zle';
  /** Krótki dopisek w środku pieczęci, np. „ryc. 4”. */
  dopisek?: string;
};

/**
 * Okrągła pieczęć atramentowa odbijana na tablicy po odpowiedzi.
 * Dekoracyjna — werdykt jest podany tekstem w panelu wyjaśnienia.
 */
export function Pieczec({ rodzaj, dopisek }: Props) {
  const id = useId().replace(/:/g, '');
  const obwod = `p-obwod-${id}`;
  const tusz = `p-tusz-${id}`;
  const dobrze = rodzaj === 'dobrze';
  const napis = dobrze ? 'Rozpoznano · Szkiełko · Rozpoznano · Szkiełko · ' : 'Do powtórki · Szkiełko · Do powtórki · Szkiełko · ';

  return (
    <svg className={`pieczec pieczec--${rodzaj}`} viewBox="0 0 200 200" aria-hidden="true" focusable="false">
      <defs>
        <path id={obwod} d="M100 100m-72 0a72 72 0 1 1 144 0a72 72 0 1 1 -144 0" />
        {/* Nierówne krycie atramentu, jak przy odbiciu ręcznej pieczątki. */}
        <filter id={tusz} x="-10%" y="-10%" width="120%" height="120%">
          <feTurbulence type="fractalNoise" baseFrequency="0.7" numOctaves="2" seed="7" result="szum" />
          <feColorMatrix in="szum" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -2 1.95" result="maska" />
          <feComposite in="SourceGraphic" in2="maska" operator="in" result="krycie" />
          <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="3" result="fala" />
          <feDisplacementMap in="krycie" in2="fala" scale="3" />
        </filter>
      </defs>
      <g filter={`url(#${tusz})`} fill="currentColor" stroke="currentColor">
        <circle cx="100" cy="100" r="92" fill="none" strokeWidth="4" />
        <circle cx="100" cy="100" r="85" fill="none" strokeWidth="1.2" />
        <circle cx="100" cy="100" r="58" fill="none" strokeWidth="1.2" />
        <text className="pieczec__obwod" stroke="none">
          <textPath href={`#${obwod}`} textLength="446" lengthAdjust="spacing">
            {napis}
          </textPath>
        </text>
        {dobrze ? (
          <path d="M72 101l18 18 38-42" fill="none" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
        ) : (
          <path d="M76 76l48 48M124 76l-48 48" fill="none" strokeWidth="9" strokeLinecap="round" />
        )}
        {dopisek && (
          <text className="pieczec__dopisek" x="100" y="146" textAnchor="middle" stroke="none">
            {dopisek}
          </text>
        )}
      </g>
    </svg>
  );
}
