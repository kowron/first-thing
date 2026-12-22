/**
 * Znak Szkiełka: rozeta z ciętych szkiełek, sześć luster kalejdoskopu. Każdy płatek ma dwie
 * fasetki, jasną i ciemną, a między płatkami siedzą granatowe romby.
 */
const FASETKI_JASNE =
  'M16 14.3L12.6 7.7L16 0.3ZM17.5 15.2L21.5 8.9L29.6 8.2ZM17.5 16.9L24.9 17.3L29.6 23.8ZM16 17.7L19.4 24.3L16 31.7ZM14.5 16.9L10.5 23.1L2.4 23.8ZM14.5 15.2L7.1 14.7L2.4 8.1Z';
const FASETKI_CIEMNE =
  'M16 14.3L19.4 7.7L16 0.3ZM17.5 15.2L24.9 14.7L29.6 8.2ZM17.5 16.9L21.5 23.1L29.6 23.8ZM16 17.7L12.6 24.3L16 31.7ZM14.5 16.9L7.1 17.3L2.4 23.8ZM14.5 15.2L10.5 8.9L2.4 8.1Z';
const ROMBY =
  'M18.8 11.2L19.9 6.1L23.1 3.7L22.6 7.7ZM21.6 16L26.5 14.5L30.2 16L26.5 17.5ZM18.8 20.8L22.6 24.3L23.1 28.3L19.9 25.9ZM13.2 20.8L12.1 25.9L8.9 28.3L9.4 24.3ZM10.4 16L5.5 17.5L1.8 16L5.5 14.5ZM13.2 11.2L9.4 7.7L8.9 3.7L12.1 6.1Z';

export function Znak({ rozmiar = 34 }: { rozmiar?: number }) {
  return (
    <svg className="znak" width={rozmiar} height={rozmiar} viewBox="0 0 32 32" aria-hidden="true" focusable="false">
      <path fill="#ff8fb4" d={FASETKI_JASNE} />
      <path fill="#d61f63" d={FASETKI_CIEMNE} />
      <path fill="#3340a6" d={ROMBY} />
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
