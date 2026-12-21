/**
 * Znak Szkiełka: szkiełko podstawowe 3:1 z polem do opisu (w kolorze lampy)
 * i szkiełkiem nakrywkowym, pod którym leży skrawek.
 */
export function Znak({ szerokosc = 40 }: { szerokosc?: number }) {
  return (
    <svg
      className="znak"
      width={szerokosc}
      height={(szerokosc * 14) / 40}
      viewBox="0 0 40 14"
      aria-hidden="true"
      focusable="false"
    >
      <rect x="0.9" y="0.9" width="38.2" height="12.2" rx="1.6" fill="#fff" stroke="var(--tusz)" strokeWidth="1.8" />
      <rect x="2.9" y="2.9" width="10" height="8.2" rx="0.5" fill="var(--lampa)" />
      <rect x="18.4" y="2.9" width="15.6" height="8.2" fill="none" stroke="var(--tusz)" strokeWidth="0.9" />
      <ellipse cx="26.2" cy="7" rx="4.6" ry="2.5" fill="var(--eozyna)" />
    </svg>
  );
}

/** Logo: znak i słowo „Szkiełko”. */
export function Logo() {
  return (
    <span className="logo">
      <Znak />
      <span className="logo__napis">Szkiełko</span>
    </span>
  );
}
