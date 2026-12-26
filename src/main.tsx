import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

// Las fuentes entran sin bloquear el primer pintado (index.html las marca
// media="print"). Va aquí y no en un onload="" porque la CSP lo prohíbe.
document.querySelector<HTMLLinkElement>('link[data-fuentes]')?.setAttribute('media', 'all');

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
