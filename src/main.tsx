import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { HashRouter } from 'react-router';
import './style/pismo.css';
import './style/podstawy.css';
import './style/elementy.css';
import { Aplikacja } from './Aplikacja';
import { StanFiszekProvider } from './fiszki/StanFiszek';
import { StanProvider } from './stan';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <HashRouter>
      <StanProvider>
        <StanFiszekProvider>
          <Aplikacja />
        </StanFiszekProvider>
      </StanProvider>
    </HashRouter>
  </StrictMode>,
);
