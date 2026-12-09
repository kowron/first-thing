import { useEffect } from 'react';
import { NavLink, Route, Routes, useLocation } from 'react-router';
import { IkonaAtlas, IkonaGraj, IkonaPostep } from './komponenty/Ikony';
import { Logo } from './komponenty/Szkielko';
import { Atlas } from './ekrany/Atlas';
import { AtlasSzczegoly } from './ekrany/AtlasSzczegoly';
import { Gra } from './ekrany/Gra';
import { Postep } from './ekrany/Postep';
import { Start } from './ekrany/Start';

const LINKI = [
  { do: '/', tekst: 'Graj', Ikona: IkonaGraj },
  { do: '/atlas', tekst: 'Atlas', Ikona: IkonaAtlas },
  { do: '/postep', tekst: 'Postęp', Ikona: IkonaPostep },
];

const TYTULY: Record<string, string> = {
  '/': 'Szkiełko',
  '/gra': 'Gra · Szkiełko',
  '/atlas': 'Atlas · Szkiełko',
  '/postep': 'Postęp · Szkiełko',
};

export function Aplikacja() {
  const { pathname } = useLocation();
  const wGrze = pathname === '/gra';

  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = TYTULY[pathname] ?? (pathname.startsWith('/atlas/') ? 'Atlas · Szkiełko' : 'Szkiełko');
  }, [pathname]);

  return (
    <div className={`uklad${wGrze ? ' uklad--gra' : ''}`}>
      <a className="pomin" href="#tresc" onClick={(e) => { e.preventDefault(); document.getElementById('tresc')?.focus(); }}>
        Przejdź do treści
      </a>
      {!wGrze && (
        <header className="naglowek">
          <div className="naglowek__wnetrze">
            <NavLink to="/" className="naglowek__logo" aria-label="Szkiełko — strona startowa">
              <Logo />
            </NavLink>
            <p className="naglowek__motto">Atlas preparatów histologicznych do ćwiczeń</p>
            <nav className="nawigacja" aria-label="Główna">
              {LINKI.map(({ do: cel, tekst, Ikona }) => (
                <NavLink key={cel} to={cel} end={cel === '/'} className="nawigacja__link">
                  <Ikona rozmiar={22} className="nawigacja__ikona" />
                  <span>{tekst}</span>
                </NavLink>
              ))}
            </nav>
          </div>
        </header>
      )}
      <main id="tresc" tabIndex={-1} className="tresc">
        <div key={wGrze ? 'gra' : pathname} className="kartka">
        <Routes>
          <Route path="/" element={<Start />} />
          <Route path="/gra" element={<Gra />} />
          <Route path="/atlas" element={<Atlas />} />
          <Route path="/atlas/:id" element={<AtlasSzczegoly />} />
          <Route path="/postep" element={<Postep />} />
          <Route path="*" element={<Start />} />
        </Routes>
        </div>
      </main>
    </div>
  );
}
