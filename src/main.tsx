import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { HashRouter } from 'react-router';
import '@fontsource-variable/fraunces/full.css';
import '@fontsource-variable/plus-jakarta-sans/wght.css';
import './style/podstawy.css';
import './style/elementy.css';
import { Aplikacja } from './Aplikacja';
import { StanProvider } from './stan';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <HashRouter>
      <StanProvider>
        <Aplikacja />
      </StanProvider>
    </HashRouter>
  </StrictMode>,
);
