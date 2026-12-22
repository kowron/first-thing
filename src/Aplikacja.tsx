import { useEffect, useLayoutEffect, type ComponentType } from 'react';
import { NavLink, Route, Routes, useLocation } from 'react-router';
import { IkonaAtlas, IkonaFiszki, IkonaPostep, IkonaRozpoznawanie } from './komponenty/Ikony';
import { Logo } from './komponenty/Znak';
import { Atlas } from './ekrany/Atlas';
import { AtlasSzczegoly } from './ekrany/AtlasSzczegoly';
import { Fiszki } from './ekrany/Fiszki';
import { FiszkiNauka } from './ekrany/FiszkiNauka';
import { FiszkiTalia } from './ekrany/FiszkiTalia';
import { czyAdresNauki } from './fiszki/talie';
import { Gra } from './ekrany/Gra';
import { Postep } from './ekrany/Postep';
import { Rozpoznawanie } from './ekrany/Rozpoznawanie';
import { Start } from './ekrany/Start';
import { useStan } from './stan';

type Link = {
  do: string;
  tekst: string;
  ikona: ComponentType<{ rozmiar?: number }>;
  glowny: boolean;
};

/** Para głównych zajęć zawsze pierwsza i równa; Atlas i Postęp — pomocnicze. */
const LINKI: Link[] = [
  { do: '/rozpoznawanie', tekst: 'Rozpoznawanie', ikona: IkonaRozpoznawanie, glowny: true },
  { do: '/fiszki', tekst: 'Fiszki', ikona: IkonaFiszki, glowny: true },
  { do: '/atlas', tekst: 'Atlas', ikona: IkonaAtlas, glowny: false },
  { do: '/postep', tekst: 'Postęp', ikona: IkonaPostep, glowny: false },
];

function tytulStrony(sciezka: string): string {
  if (sciezka === '/gra' || sciezka.startsWith('/rozpoznawanie')) return 'Rozpoznawanie – Szkiełko';
  if (sciezka.startsWith('/fiszki')) return 'Fiszki – Szkiełko';
  if (sciezka.startsWith('/atlas')) return 'Atlas – Szkiełko';
  if (sciezka.startsWith('/postep')) return 'Postęp – Szkiełko';
  return 'Szkiełko';
}

export function Aplikacja() {
  const { pathname } = useLocation();
  const { runda } = useStan();
  // Trwająca runda i nauka z talii mają własny pasek — bez nawigacji, żeby nic nie rozpraszało.
  // Podsumowanie rundy (ta sama ścieżka /gra) znowu pokazuje nawigację.
  // Widok rozdziału z pytaniami (/fiszki/rozdz-12) to zwykła strona; nauka — tryb skupienia.
  const skupienie = (pathname === '/gra' && !runda?.zakonczona) || czyAdresNauki(pathname);
  // Fiszki leżą na zielonym stole, reszta aplikacji jest biała.
  const naStole = pathname.startsWith('/fiszki');

  useLayoutEffect(() => {
    document.documentElement.classList.toggle('na-stole', naStole);
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', naStole ? '#aee5b8' : '#ffffff');
  }, [naStole]);

  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = tytulStrony(pathname);
  }, [pathname]);

  return (
    <div className={`uklad${skupienie ? ' uklad--skupienie' : ''}`}>
      <a
        className="pomin"
        href="#tresc"
        onClick={(e) => {
          e.preventDefault();
          document.getElementById('tresc')?.focus();
        }}
      >
        Przejdź do treści
      </a>
      {!skupienie && (
        <header className="pasek">
          <div className="pasek__wnetrze">
            <NavLink to="/" end className="pasek__logo" aria-label="Szkiełko, strona startowa">
              <Logo />
            </NavLink>
            <nav className="nawigacja" aria-label="Główna">
              {LINKI.map(({ do: cel, tekst, ikona: Ikona, glowny }) => (
                <NavLink
                  key={cel}
                  to={cel}
                  className={({ isActive }) =>
                    `nawigacja__link nawigacja__link--${glowny ? 'glowny' : 'pomocniczy'}${
                      isActive || (cel === '/rozpoznawanie' && pathname === '/gra') ? ' nawigacja__link--tu' : ''
                    }`
                  }
                >
                  <span className="nawigacja__ikona" aria-hidden="true">
                    <Ikona rozmiar={22} />
                  </span>
                  <span className="nawigacja__tekst">{tekst}</span>
                </NavLink>
              ))}
            </nav>
          </div>
        </header>
      )}
      <main id="tresc" tabIndex={-1} className="tresc">
        <Routes>
          <Route path="/" element={<Start />} />
          <Route path="/rozpoznawanie" element={<Rozpoznawanie />} />
          <Route path="/gra" element={<Gra />} />
          <Route path="/fiszki" element={<Fiszki />} />
          <Route path="/fiszki/:id" element={<FiszkiTalia />} />
          <Route path="/fiszki/:id/nauka" element={<FiszkiNauka />} />
          <Route path="/atlas" element={<Atlas />} />
          <Route path="/atlas/:id" element={<AtlasSzczegoly />} />
          <Route path="/postep" element={<Postep />} />
          <Route path="*" element={<Start />} />
        </Routes>
      </main>
    </div>
  );
}
