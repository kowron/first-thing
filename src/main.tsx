import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { HashRouter } from 'react-router';
import '@fontsource-variable/cormorant-garamond/wght.css';
import '@fontsource-variable/cormorant-garamond/wght-italic.css';
import '@fontsource-variable/eb-garamond/wght.css';
import '@fontsource-variable/eb-garamond/wght-italic.css';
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
