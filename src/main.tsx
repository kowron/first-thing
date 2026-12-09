import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { HashRouter } from 'react-router';
import '@fontsource-variable/cormorant-garamond/wght.css';
import '@fontsource-variable/cormorant-garamond/wght-italic.css';
import '@fontsource-variable/instrument-sans/wght.css';
import '@fontsource/ibm-plex-mono/400.css';
import '@fontsource/ibm-plex-mono/500.css';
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
